for p in skills/{buster/plugins/demo-auth-smoke,nova/plugins/remote-test-gate};do
 d=$(mktemp -d ./probe-XXXXXX)
 echo "$p $d"
 for n in 1 2;do
   timeout 90s node node_modules/typescript/bin/tsc -p "$p/tsconfig.json" --noEmit false --declaration false --declarationMap false --outDir "$d/$n"
   echo status=$?
   (cd "$d/$n" && find . -name '*.js' | sort | xargs -r sha256sum)> "$d/$n.txt"
   cat "$d/$n.txt"
 done
 cmp "$d/1.txt" "$d/2.txt";echo cmp=$?
 for f in "$d/2/src/provider.js" "$d/2/src/adapter.js";do
   test -f "$f" || continue
   timeout 30s node --input-type=module -e 'const m=await import(process.argv[1]);console.log(Object.keys(m))' "$f"
   echo import=$?
 done
done
