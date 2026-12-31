#!/bin/bash
# Usage: REDIS_SRC=/path/to/redis/src ./io.sh   (redis checked out at 048c952b and built)
D=$(cd "$(dirname "$0")" && pwd)
mkdir -p /tmp/redis-exp
cd "${REDIS_SRC:-/Users/daoyu/Documents/arch-repo/redis/src}"
P=6391
for t in 1 4 8; do
  ./redis-server --port $P --save "" --appendonly no --io-threads $t --daemonize yes --logfile /tmp/redis-exp/io$t.log; sleep 1
  for r in 1 2 3; do
    out=$(./redis-benchmark -p $P -t set,get -n 2000000 -c 200 -P 1 --threads 6 -q 2>/dev/null | tr '\r' '\n' | grep -E '^(SET|GET):' | sed 's/ requests per second, /rps p50=/' )
    echo "io-threads=$t run$r: $(echo $out | tr '\n' ' ')"
  done
  ./redis-cli -p $P SHUTDOWN NOSAVE 2>/dev/null
  sleep 1
done
