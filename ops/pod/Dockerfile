# Version defaults are generated from versions.json; run npm run versions:sync.
ARG OPS_NODE_BASE=node:26.14.0-alpine3.24@sha256:0b8e30cad39525bc7475b098af04fae90f37a981945a51bc129288087ec9129f
ARG OPS_TOOLS_GO_BASE=golang:1.27.5-alpine3.24@sha256:b06f2e2c1335c73a9a528db388690cf5190e2d93d1352bfe962ddd2cfc21b968

FROM ${OPS_TOOLS_GO_BASE} AS gh-build
ARG TARGETARCH=amd64
ARG GH_VERSION=2.106.1
ARG GH_SOURCE_SHA256=d466990f0fd150049e82d780b4144f950bc40c1e163945f42909a26d7a882544
ENV GOTOOLCHAIN=local
WORKDIR /src
RUN wget -O source.tar.gz "https://codeload.github.com/cli/cli/tar.gz/refs/tags/v${GH_VERSION}" \
    && printf '%s  source.tar.gz\n' "$GH_SOURCE_SHA256" | sha256sum -c - \
    && tar -xzf source.tar.gz --strip-components=1 && rm source.tar.gz
COPY ops/pod/gh-build/go.mod ops/pod/gh-build/go.sum ./
# Retry bounded module transfers over HTTP/1.1 after observed proxy HTTP/2 stream failures.
RUN attempt=1; until GODEBUG=http2client=0 timeout 180 go mod download; do \
      if [ "$attempt" -ge 3 ]; then exit 1; fi; \
      sleep "$((attempt * 5))"; attempt="$((attempt + 1))"; \
    done
RUN GOPROXY=off CGO_ENABLED=0 GOOS=linux GOARCH=${TARGETARCH} go build -mod=readonly -trimpath \
    -ldflags "-X github.com/cli/cli/v2/internal/build.Version=${GH_VERSION}" -o /out/gh ./cmd/gh

FROM ${OPS_TOOLS_GO_BASE} AS kubectl-build
ARG TARGETARCH=amd64
ARG KUBECTL_VERSION=v1.34.13
ENV GOTOOLCHAIN=local
WORKDIR /src
COPY ops/pod/kubectl-build/ ./
# Retry bounded module transfers over HTTP/1.1 after observed proxy HTTP/2 stream failures.
RUN attempt=1; until GODEBUG=http2client=0 timeout 180 go mod download all; do \
      if [ "$attempt" -ge 3 ]; then exit 1; fi; \
      sleep "$((attempt * 5))"; attempt="$((attempt + 1))"; \
    done
RUN GOPROXY=off sh verify-version.sh "${KUBECTL_VERSION}"
RUN GOPROXY=off CGO_ENABLED=0 GOOS=linux GOARCH=${TARGETARCH} go build -mod=readonly -trimpath \
    -ldflags "-X k8s.io/client-go/pkg/version.gitVersion=${KUBECTL_VERSION} -X k8s.io/component-base/version.gitVersion=${KUBECTL_VERSION}" \
    -o /out/kubectl .

FROM ${OPS_TOOLS_GO_BASE} AS helm-build
ARG TARGETARCH=amd64
ARG HELM_VERSION=v3.22.2
ARG OPS_HELM_SOURCE_SHA256=2a8b5d8ae8a947e149a7fdc8fdd16e02666710c4f17e59d830e50d492f0833f8
ARG OPS_HELM_GIT_COMMIT=408a02119ceab973b89c93f17bd2b00400dc9ae5
ENV GOTOOLCHAIN=local
WORKDIR /src
RUN wget -O source.tar.gz "https://codeload.github.com/helm/helm/tar.gz/refs/tags/${HELM_VERSION}" \
    && printf '%s  source.tar.gz\n' "$OPS_HELM_SOURCE_SHA256" | sha256sum -c - \
    && tar -xzf source.tar.gz --strip-components=1 && rm source.tar.gz
COPY ops/pod/helm-build/go.mod ops/pod/helm-build/go.sum ./
RUN attempt=1; until GODEBUG=http2client=0 timeout 180 go mod download; do \
      if [ "$attempt" -ge 3 ]; then exit 1; fi; \
      sleep "$((attempt * 5))"; attempt="$((attempt + 1))"; \
    done
RUN k8s_version="$(GOPROXY=off go list -f '{{.Version}}' -m k8s.io/client-go)" \
    && k8s_minor="${k8s_version#v0.}" && k8s_minor="${k8s_minor%%.*}" \
    && GOPROXY=off CGO_ENABLED=0 GOOS=linux GOARCH=${TARGETARCH} go build -mod=readonly -trimpath \
      -ldflags "-w -s -X helm.sh/helm/v3/internal/version.version=${HELM_VERSION} -X helm.sh/helm/v3/internal/version.gitCommit=${OPS_HELM_GIT_COMMIT} -X helm.sh/helm/v3/internal/version.gitTreeState=clean -X helm.sh/helm/v3/pkg/lint/rules.k8sVersionMajor=1 -X helm.sh/helm/v3/pkg/lint/rules.k8sVersionMinor=${k8s_minor} -X helm.sh/helm/v3/pkg/chartutil.k8sVersionMajor=1 -X helm.sh/helm/v3/pkg/chartutil.k8sVersionMinor=${k8s_minor}" \
      -o /out/helm ./cmd/helm

FROM ${OPS_NODE_BASE}
RUN apk upgrade --no-cache \
    && apk add --no-cache bash ca-certificates git openssh-client jq curl python3 tini ripgrep netcat-openbsd
# Share one integrity-locked npm distribution and the same qualified tar migration.
COPY docker/npm-tools/ /opt/kubeclaw-npm/
RUN sh /opt/kubeclaw-npm/install.sh \
    && rm -rf /usr/local/lib/node_modules/npm \
    && cp -a /opt/kubeclaw-npm/node_modules/npm /usr/local/lib/node_modules/npm \
    && npm --version
WORKDIR /opt/codex
COPY ops/pod/package.json ops/pod/package-lock.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force \
    && ln -s /opt/codex/node_modules/.bin/codex /usr/local/bin/codex \
    && codex --version && codex remote-control --help
COPY --from=helm-build /out/helm /usr/local/bin/helm
COPY --from=kubectl-build /out/kubectl /usr/local/bin/kubectl
COPY --from=gh-build /out/gh /usr/local/bin/gh
COPY --from=gh-build /src/LICENSE /usr/local/share/licenses/gh/LICENSE
COPY ops/pod/kubectl-build/LICENSE /usr/local/share/licenses/kubectl/LICENSE
COPY ops/pod/supervisor.py ops/pod/config.toml ops/pod/shell.sh /opt/codex/
RUN mkdir -p /workspace /home/node/.codex && chown node:node /workspace /home/node/.codex
ENV HOME=/home/node
USER 1000:1000
WORKDIR /workspace
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["python3", "/opt/codex/supervisor.py"]
