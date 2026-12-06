from PIL import Image, ImageChops
import math, json

SRC="/home/brain-cxo-dev/.hermes/cache/documents/native-inputs/568ca562e39f970d841fde179eee4c11d3f0f6fb4e0462f34d559b8b1b38210b/img_1d50a7d9b002.jpg"
im=Image.open(SRC).convert("RGB").crop((109,432,917,592))
import os
W,H=im.size; S=int(os.environ.get('SS','4')); EPS=float(os.environ.get('EPS','1.6'))
big=im.resize((W*S,H*S), Image.LANCZOS)
w,h=big.size
r,g,b=big.split()
# navy: b - r > 20 and r < 95
navy=ImageChops.multiply(ImageChops.subtract(b,r).point(lambda v:255 if v>20 else 0),
                         r.point(lambda v:255 if v<95 else 0))
# gold: r - b > 25 and r > 120
gold=ImageChops.multiply(ImageChops.subtract(r,b).point(lambda v:255 if v>25 else 0),
                         r.point(lambda v:255 if v>120 else 0))
gold=ImageChops.multiply(gold, b.point(lambda v:255 if v<200 else 0))
print("navy px", sum(1 for v in navy.getdata() if v), "gold px", sum(1 for v in gold.getdata() if v))

def edges(mask):
    data=mask.tobytes(); stride=w
    def on(x,y):
        if x<0 or y<0 or x>=w or y>=h: return 0
        return 1 if data[y*stride+x] else 0
    segs=[]
    for y in range(h):
        row=y*stride
        prev=0
        for x in range(w):
            v=1 if data[row+x] else 0
            if v!=prev: segs.append((x,y,x,y-1 if prev else y+1))
            prev=v
        if prev: segs.append((w,y,w,y-1))
    return segs

def loops_from(mask):
    data=mask.tobytes()
    def val(x,y):
        if x<0 or y<0 or x>=w or y>=h: return 0
        return 1 if data[y*w+x] else 0
    out={}
    for y in range(h):
        base=y*w
        for x in range(w):
            v=data[base+x]
            if not v: continue
            if not val(x,y-1): out.setdefault((x,y),[]).append((x+1,y))
            if not val(x+1,y): out.setdefault((x+1,y),[]).append((x+1,y+1))
            if not val(x,y+1): out.setdefault((x+1,y+1),[]).append((x,y+1))
            if not val(x-1,y): out.setdefault((x,y+1),[]).append((x,y))
    loops=[]
    for start in list(out.keys()):
        while out.get(start):
            pts=[start]; cur=start
            while True:
                nxts=out.get(cur)
                if not nxts: break
                nxt=nxts.pop()
                pts.append(nxt); cur=nxt
                if cur==start: break
            if len(pts)>12: loops.append(pts)
    return loops

def rdp(pts,eps):
    if len(pts)<3: return pts
    a,bp=pts[0],pts[-1]
    dmax,idx=0,0
    dx,dy=bp[0]-a[0],bp[1]-a[1]
    L=math.hypot(dx,dy) or 1e-9
    for i in range(1,len(pts)-1):
        px,py=pts[i]
        d=abs(dy*px-dx*py+bp[0]*a[1]-bp[1]*a[0])/L
        if d>dmax: dmax,idx=d,i
    if dmax>eps:
        return rdp(pts[:idx+1],eps)[:-1]+rdp(pts[idx:],eps)
    return [a,bp]

def chaikin(pts,it=1):
    for _ in range(it):
        res=[]
        n=len(pts)
        for i in range(n):
            p,q=pts[i],pts[(i+1)%n]
            res.append((0.75*p[0]+0.25*q[0],0.75*p[1]+0.25*q[1]))
            res.append((0.25*p[0]+0.75*q[0],0.25*p[1]+0.75*q[1]))
        pts=res
    return pts

def path_for(mask,eps=None):
    eps=EPS if eps is None else eps
    ds=[]
    for loop in loops_from(mask):
        pts=[(float(x),float(y)) for x,y in loop]
        if pts and pts[0]==pts[-1]: pts=pts[:-1]
        if len(pts)<4: continue
        pts=rdp(pts,eps)
        pts=chaikin(pts,1)
        pts=rdp(pts,eps*0.5)
        if len(pts)<3: continue
        d="M"+" ".join(f"{x/S:.1f} {y/S:.1f}" for x,y in pts)+"Z"
        ds.append(d)
    return " ".join(ds)

dN=path_for(navy); dG=path_for(gold)
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W*4}" height="{H*4}">
<title>Walberry Holding Group</title>
<path fill="#102B49" fill-rule="evenodd" d="{dN}"/>
<path fill="#A8894F" fill-rule="evenodd" d="{dG}"/>
</svg>'''
open("brand/logo-walberry.svg","w").write(svg)
print("svg KB", round(len(svg)/1024), "| navy paths", dN.count("M"), "| gold paths", dG.count("M"))

# ---------- rasterizado de control y exportación ----------
from PIL import ImageDraw
def polys(mask,eps=None):
    eps=EPS if eps is None else eps
    out=[]
    for loop in loops_from(mask):
        pts=[(float(x),float(y)) for x,y in loop]
        if pts and pts[0]==pts[-1]: pts=pts[:-1]
        if len(pts)<4: continue
        pts=rdp(pts,eps); pts=chaikin(pts,1); pts=rdp(pts,eps*0.5)
        if len(pts)>=3: out.append(pts)
    return out

def _acc(polys_list, size, scale=1.0, off=0):
    acc=Image.new("L", size, 0)
    for pts in polys_list:
        m=Image.new("L", size, 0)
        ImageDraw.Draw(m).polygon([((x*scale)/S+off,(y*scale)/S+off) for x,y in pts], fill=255, outline=255)
        acc=ImageChops.difference(acc,m)   # XOR: los contornos interiores restan
    return acc

def raster(polysets, scale, W, H):
    canvas=Image.new("RGBA",(int(W*scale),int(H*scale)),(0,0,0,0))
    for pts_list,color in polysets:
        acc=_acc(pts_list, canvas.size, scale)
        canvas.paste(Image.new("RGBA",canvas.size,color),(0,0),acc)
    return canvas

def iou(polysets, mask):
    acc=_acc(polysets,(w,h),scale=S)
    a=acc.tobytes(); bm=mask.tobytes()
    inter=sum(1 for i in range(len(a)) if a[i] and bm[i])
    uni=sum(1 for i in range(len(a)) if a[i] or bm[i])
    return inter/uni if uni else 0

pN=polys(navy); pG=polys(gold)
# control: IoU contra las máscaras originales
print("IoU navy %.4f  gold %.4f" % (iou(pN,navy), iou(pG,gold)))

for scale,name in ((4,"brand/logo-walberry@4x.png"),(2,"brand/logo-walberry@2x.png")):
    img=raster([(pN,(16,43,73,255)),(pG,(168,137,79,255))], scale, W, H)
    img.save(name, optimize=True); print(name, img.size)
    imgw=raster([(pN,(255,255,255,255)),(pG,(168,137,79,255))], scale, W, H)
    imgw.save(name.replace(".png","-blanco.png"), optimize=True)

svgw=svg.replace('fill="#102B49"','fill="#FFFFFF"')
open("brand/logo-walberry-blanco.svg","w").write(svgw)
print("variantes listas")
