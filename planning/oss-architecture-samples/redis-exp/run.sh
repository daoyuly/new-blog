#!/bin/bash
# Usage: REDIS_SRC=/path/to/redis/src ./run.sh   (redis checked out at 048c952b and built)
D=$(cd "$(dirname "$0")" && pwd)
mkdir -p /tmp/redis-exp
cd "${REDIS_SRC:-/Users/daoyu/Documents/arch-repo/redis/src}"
P=6390; C=(./redis-cli -p $P)
./redis-server --port $P --save "" --appendonly no --daemonize yes --logfile /tmp/redis-exp/r.log; sleep 1
fill(){ "${C[@]}" EVAL "for i=1,5000000,5000 do local t={} for j=i,i+4999 do t[#t+1]=j end redis.call('SADD','big',unpack(t)) end return redis.call('SCARD','big')" 0 >/dev/null; }
mem(){ "${C[@]}" INFO memory | grep -E '^used_memory_human' | tr -d '\r'; }
run(){
  fill; echo "  before: $(mem)  SCARD=$("${C[@]}" SCARD big)"
  python3 -I "$D/probe.py" $P 4 > /tmp/redis-exp/probe.txt & pp=$!
  sleep 1.5
  s=$(python3 -c 'import time;print(time.perf_counter_ns())'); "${C[@]}" $1 big >/dev/null; e=$(python3 -c 'import time;print(time.perf_counter_ns())')
  echo "  $1 client wall: $(( (e-s)/1000000 )) ms (incl. ~2 python startups)"
  echo "  right after: $(mem)  lazyfree_pending=$("${C[@]}" INFO memory | grep lazyfree_pending_objects | cut -d: -f2 | tr -d '\r')"
  wait $pp; echo "  probe: $(cat /tmp/redis-exp/probe.txt)"
  echo "  slowlog us: $("${C[@]}" SLOWLOG GET 1 | sed -n 3p)  cmd: $("${C[@]}" SLOWLOG GET 1 | sed -n 5p)"; "${C[@]}" SLOWLOG RESET >/dev/null
  sleep 1; echo "  1s later: $(mem)"
}
"${C[@]}" CONFIG SET slowlog-log-slower-than 1000 >/dev/null
echo "baseline probe (idle): $(python3 -I "$D/probe.py" $P 3)"
for i in 1 2 3; do echo "=== run $i DEL ==="; run DEL; echo "=== run $i UNLINK ==="; run UNLINK; done
"${C[@]}" CONFIG GET lazyfree-lazy-user-del | tr '\n' ' '; echo
"${C[@]}" SHUTDOWN NOSAVE 2>/dev/null; true
