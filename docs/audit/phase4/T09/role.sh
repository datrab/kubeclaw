p=docs/extend/examples/minimal-stage/plugin.json
id=$(node -p "require('./$p').id")
probe() { echo "$*"; timeout 10s node scripts/check-runtime-role-manifests.mjs "$@"; echo status=$?; }
probe
probe --additional-plugin nova=$p
probe --role-addition nova=$id
probe --additional-plugin nova=$p --role-addition nova=$id
probe --role-addition buster=kubeclaw.project-summary
probe
