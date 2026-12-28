package main

import (
	"context"
	"crypto/sha256"
	"errors"
	"fmt"
	"net/http"
	"strings"
)

// A lease has one active preview. The public hostname remains the TLS identity.
func previewRouteName(leaseName string) string {
	sum := sha256.Sum256([]byte(leaseName))
	return fmt.Sprintf("preview-%x", sum[:16])
}

func (c *controller) previewRoute(ctx context.Context, item *lease) (string, map[string]interface{}, error) {
	if item.Metadata.UID == "" || item.Metadata.Name == "" || item.Metadata.Namespace != c.namespace {
		return "", nil, errors.New("PREVIEW_LEASE_IDENTITY_INVALID")
	}
	resource := "/api/v1/namespaces/" + c.namespace + "/services/" + previewRouteName(item.Metadata.Name)
	var svc map[string]interface{}
	err := c.kube(ctx, http.MethodGet, resource, nil, "application/json", &svc)
	var apiErr *apiError
	if errors.As(err, &apiErr) && apiErr.statusCode == http.StatusNotFound {
		return resource, nil, nil
	}
	if err != nil {
		return resource, nil, err
	}
	meta := objectValue(svc["metadata"])
	owners := interfaceSlice(meta["ownerReferences"])
	if len(owners) != 1 || objectValue(owners[0])["uid"] != item.Metadata.UID ||
		objectValue(owners[0])["name"] != item.Metadata.Name || objectValue(owners[0])["kind"] != "BusterNamespaceLease" ||
		meta["namespace"] != c.namespace || meta["name"] != previewRouteName(item.Metadata.Name) ||
		verifyNamespaceLabels(item, c.namespace, svc) != nil {
		return resource, nil, errors.New("PREVIEW_ROUTE_OWNERSHIP_MISMATCH")
	}
	return resource, svc, nil
}

func (c *controller) ensurePreviewRoute(ctx context.Context, item *lease, requested, host string) (bool, error) {
	if c.previewDomain == "" || requested == "" || host != requested+"."+c.previewDomain || !strings.HasSuffix(host, ".ts.net") {
		return false, errors.New("PREVIEW_ROUTE_TARGET_MISMATCH")
	}
	_, svc, err := c.previewRoute(ctx, item)
	if err != nil {
		return false, err
	}
	if svc == nil {
		if err := c.assertExposureCurrent(ctx, item); err != nil {
			return false, err
		}
		if err := c.fenceExposureMutation(ctx, item); err != nil {
			return false, err
		}
		desired := map[string]interface{}{
			"apiVersion": "v1", "kind": "Service",
			"metadata": map[string]interface{}{
				"name": previewRouteName(item.Metadata.Name), "namespace": c.namespace,
				"labels": ownerLabels(item, c.namespace),
				"annotations": map[string]string{"tailscale.com/proxy-group": c.previewGroup, "tailscale.com/tailnet-fqdn": host},
				"ownerReferences": []interface{}{map[string]interface{}{
					"apiVersion": c.apiGroup + "/" + c.apiVersion, "kind": "BusterNamespaceLease",
					"name": item.Metadata.Name, "uid": item.Metadata.UID,
				}},
			},
			"spec": map[string]interface{}{
				"type": "ExternalName", "externalName": "placeholder",
				"ports": []interface{}{map[string]interface{}{"name": "https", "protocol": "TCP", "port": 443}},
			},
		}
		return false, c.kube(ctx, http.MethodPost, "/api/v1/namespaces/"+c.namespace+"/services", desired, "application/json", nil)
	}
	return previewRouteReady(svc, c.previewGroup, host)
}

func previewRouteReady(svc map[string]interface{}, group, host string) (bool, error) {
	meta := objectValue(svc["metadata"])
	annotations := stringMap(meta["annotations"])
	spec := objectValue(svc["spec"])
	ports := interfaceSlice(spec["ports"])
	if annotations["tailscale.com/proxy-group"] != group || annotations["tailscale.com/tailnet-fqdn"] != host ||
		spec["type"] != "ExternalName" || len(ports) != 1 || intValue(objectValue(ports[0])["port"], 0) != 443 ||
		objectValue(ports[0])["protocol"] != "TCP" {
		return false, errors.New("PREVIEW_ROUTE_CONTRACT_MISMATCH")
	}
	if meta["deletionTimestamp"] != nil || !strings.HasSuffix(stringValue(spec["externalName"]), ".tailscale.svc.cluster.local") {
		return false, nil
	}
	for _, entry := range interfaceSlice(objectValue(svc["status"])["conditions"]) {
		condition := objectValue(entry)
		if condition["type"] == "TailscaleEgressSvcReady" {
			return condition["status"] == "True", nil
		}
	}
	return false, nil
}

func (c *controller) retirePreviewRoute(ctx context.Context, item *lease, cleanup bool) (bool, error) {
	resource, svc, err := c.previewRoute(ctx, item)
	if err != nil || svc == nil {
		return svc == nil, err
	}
	meta := objectValue(svc["metadata"])
	if meta["deletionTimestamp"] != nil {
		return false, nil
	}
	uid, version := stringValue(meta["uid"]), stringValue(meta["resourceVersion"])
	if uid == "" || version == "" {
		return false, errors.New("PREVIEW_ROUTE_DELETE_IDENTITY_MISSING")
	}
	if cleanup {
		err = c.fenceNamespaceCleanup(ctx, item)
	} else if err = c.assertExposureCurrent(ctx, item); err == nil {
		err = c.fenceExposureMutation(ctx, item)
	}
	if err != nil {
		return false, err
	}
	return false, c.kube(ctx, http.MethodDelete, resource, map[string]interface{}{
		"apiVersion": "v1", "kind": "DeleteOptions", "preconditions": map[string]string{"uid": uid, "resourceVersion": version},
	}, "application/json", nil)
}
