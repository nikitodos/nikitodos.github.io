import numpy as np,cv2,sys,glob,os
D=glob.glob('/tmp/gs/w/**/gshhs_f.dat',recursive=True)[0];M=D.replace('.dat','meta_f.dat') if 0 else os.path.join(os.path.dirname(D),'gshhsmeta_f.dat')
raw=open(D,'rb')
polys=[]
sites={'cape':(28.55,-80.60,80000),'kourou':(5.262,-52.79,80000)}
out={k:[] for k in sites}
for l in open(M):
    s=l.split();t=int(s[0]);n=int(s[2]);lo,la=float(s[3]),float(s[4]) if len(s)>6 else 0
    off,by=int(s[5]),int(s[6])
    raw.seek(off);b=np.frombuffer(raw.read(by),'<f4').reshape(-1,2).astype(float)
    for k,(A,O,R) in sites.items():
        for sh in (0,-360,360):
            x=(b[:,0]+sh-O)*111320*np.cos(np.radians(A));y=(b[:,1]-A)*110900
            if x.min()<R*1.2 and x.max()>-R*1.2 and y.min()<R*1.2 and y.max()>-R*1.2: out[k].append((t,x,y,len(x)))
for k,v in out.items():
    R=sites[k][2];N=6144;im=np.zeros((N,N),np.uint8)
    for t,x,y,n in sorted(v,key=lambda q:q[0]):
        p=np.stack([(x+R)/(2*R)*N,(R-y)/(2*R)*N],1)
        p=np.clip(p,-3e4,3e4);cv2.fillPoly(im,[(p*16).astype(np.int32)],255 if t%2 else 0,cv2.LINE_8,4)
        print(k,'level',t,'pts',n)
    d=cv2.distanceTransform(im,cv2.DIST_L2,5)-cv2.distanceTransform(255-im,cv2.DIST_L2,5)
    d*=2*R/N # metres, + = land
    cv2.imwrite(f'/tmp/gs/{k}_mask.png',cv2.resize(im,(900,900),interpolation=cv2.INTER_AREA))
    s=np.sign(d)*np.sqrt(np.minimum(np.abs(d),4000)/4000);q=np.clip(127.5+127.5*s,0,255)
    # open sea: water that stays connected to the ocean once channels under 1.2 km are closed
    w=(cv2.distanceTransform(255-im,cv2.DIST_L2,5)*2*R/N>600).astype(np.uint8);n,l=cv2.connectedComponents(w);o=(l==l[40,N-40]).astype(np.uint8)
    o=(cv2.distanceTransform(1-o,cv2.DIST_L2,5)*2*R/N<1400).astype(np.float32)*255
    f=lambda a:cv2.resize(a.astype(np.float32),(1536,1536),interpolation=cv2.INTER_AREA).astype(np.uint8)
    cv2.imwrite(f'/home/claude/webwork/site/lantern/assets/{k}.webp',np.dstack([np.zeros((1536,1536),np.uint8),f(o),f(q)]),[cv2.IMWRITE_WEBP_QUALITY,101])
