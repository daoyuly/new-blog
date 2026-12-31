# Ping redis every 1ms on a raw socket; print max/p99/p999 latency (ms) until killed via duration arg.
import socket,time,sys
port,dur=int(sys.argv[1]),float(sys.argv[2])
s=socket.create_connection(("127.0.0.1",port)); s.setsockopt(socket.IPPROTO_TCP,socket.TCP_NODELAY,1)
lat=[];end=time.time()+dur
while time.time()<end:
    t=time.perf_counter(); s.sendall(b"PING\r\n"); s.recv(64); lat.append((time.perf_counter()-t)*1000); time.sleep(0.001)
lat.sort(); n=len(lat)
print(f"samples={n} p50={lat[n//2]:.3f} p99={lat[int(n*.99)]:.3f} p999={lat[int(n*.999)]:.3f} max={lat[-1]:.1f}")
