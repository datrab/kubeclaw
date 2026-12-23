#!/bin/sh
set -eu
here=$(cd "$(dirname "$0")" && pwd)
. "$here/../versions.env"
export GOTOOLCHAIN=local GOWORK=off CGO_ENABLED=0 GOOS=linux
export GOARCH="${TARGETARCH:-$(go env GOARCH)}" GOMAXPROCS="${GOMAXPROCS:-2}"
test "$(go version | awk '{print $3}')" = "go${GO_VERSION}"
out=${RUNTIME_BINARY_OUTPUT_DIR:-/out}
mkdir -p "$out"
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cd "$tmp"
# The release uses local replace directives for its nested backend modules.
curl -fsSL --retry 3 "https://codeload.github.com/hashicorp/terraform/tar.gz/refs/tags/v${TERRAFORM_VERSION}" -o source.tgz
printf '%s  source.tgz\n' "$TERRAFORM_SOURCE_SHA256" | sha256sum -c -
tar -xzf source.tgz --strip-components=1 --no-same-owner
test "$(cat version/VERSION)" = "$TERRAFORM_VERSION"
git apply --unidiff-zero "$here/dependencies.patch"
locks=$(sha256sum go.mod go.sum)
go build -p=2 -mod=readonly -buildvcs=false -trimpath \
  -ldflags='-s -w -X github.com/hashicorp/terraform/version.dev=no' -o "$out/terraform" .
go mod verify
test "$locks" = "$(sha256sum go.mod go.sum)"
cp LICENSE "$out/terraform-LICENSE"
