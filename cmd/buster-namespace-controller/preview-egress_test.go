package main

import (
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestLeasePreviewEgressLifecycle(t *testing.T) {
	ctrl := testController(t)
	ctrl.previewGroup, ctrl.previewDomain = "test-pool", "unit.ts.net"
	item := &lease{Metadata: metadata{Name: "test-a", UID: "test-uid", Namespace: ctrl.namespace, ResourceVersion: "1"}, Spec: map[string]interface{}{}}
	if previewRouteName("test-a") != "preview-d7ef9a39720870db13b85251d2f81938" || previewRouteName("test-a") == previewRouteName("test-b") {
		t.Fatal("route naming differs from worker")
	}
	host := "test-a-app.unit.ts.net"
	var svc map[string]interface{}
	var creates, deletes int
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if serveVersionedLease(t, ctrl, item, w, r) {
			return
		}
		base := "/api/v1/namespaces/kubeclaw/services"
		switch {
		case r.URL.Path == base && r.Method == "POST":
			creates++
			if err := json.NewDecoder(r.Body).Decode(&svc); err != nil {
				t.Error(err)
			}
			meta := objectValue(svc["metadata"])
			meta["uid"], meta["resourceVersion"] = "svc-uid", "4"
		case r.URL.Path == base+"/"+previewRouteName("test-a") && r.Method == "GET":
			if svc == nil {
				http.NotFound(w, r)
				return
			}
		case r.URL.Path == base+"/"+previewRouteName("test-a") && r.Method == "DELETE":
			var body map[string]interface{}
			_ = json.NewDecoder(r.Body).Decode(&body)
			pre := objectValue(body["preconditions"])
			if pre["uid"] != "svc-uid" || pre["resourceVersion"] != "4" {
				t.Error("missing delete preconditions")
			}
			deletes++
			svc = nil
		default:
			t.Errorf("unexpected %s %s", r.Method, r.URL.Path)
			http.Error(w, "unexpected", 400)
			return
		}
		_ = json.NewEncoder(w).Encode(svc)
	}))
	defer server.Close()
	ctrl.apiURL, ctrl.httpClient = server.URL, server.Client()
	ctx := context.Background()
	if _, err := ctrl.ensurePreviewRoute(ctx, item, "test-a-app", "test-a-app.other.ts.net"); err == nil || creates != 0 {
		t.Fatal("wrong tailnet accepted")
	}
	ensure := func(want bool) {
		t.Helper()
		if ready, err := ctrl.ensurePreviewRoute(ctx, item, "test-a-app", host); err != nil || ready != want {
			t.Fatalf("ready = %v, error = %v", ready, err)
		}
	}
	ensure(false)
	ensure(false)
	objectValue(svc["spec"])["externalName"] = "egress.tailscale.svc.cluster.local"
	ensure(false)
	svc["status"] = map[string]interface{}{"conditions": []interface{}{map[string]interface{}{"type": "TailscaleEgressSvcReady", "status": "True"}}}
	ensure(true)
	foreign := *item
	foreign.Metadata.UID = "other"
	if _, err := ctrl.retirePreviewRoute(ctx, &foreign, false); err == nil || deletes != 0 {
		t.Fatal("foreign lease could retire service")
	}
	if _, err := ctrl.retirePreviewRoute(ctx, item, false); err != nil {
		t.Fatal(err)
	}
	if gone, err := ctrl.retirePreviewRoute(ctx, item, false); err != nil || !gone || creates != 1 || deletes != 1 {
		t.Fatalf("cleanup: %v, %v, %d, %d", gone, err, creates, deletes)
	}
}
