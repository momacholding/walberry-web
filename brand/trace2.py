from PIL import Image, ImageDraw, ImageChops
import math, os
SRC="/home/brain-cxo-dev/.hermes/cache/documents/native-inputs/2f023ee2b7eb0d4aa1c61daf6781658eede3d630388f54ee51741f003a232132/img_66f24de247d8.jpg"
im=Image.open(SRC).convert("RGB").crop((53,105,1903,478))
W,H=im.size; px=im.load()
mN=Image.new("L",(W,H),0); mG=Image.new("L",(W,H),0)
pN=mN.load(); pG=mG.load()
for y in range(H):
    for x in range(W):
        r,g,b=px[x,y]
        if b>r+18 and r<95 and b>55: pN[x,y]=255
        elif r>135 and g>95 and b<150 and r-b>28: pG[x,y]=255

def loops(mask):
    d=mask.tobytes(); out={}
    def v(x,y):
        if x<0 or y<0 or x>=W or y>=H: return 0
        return 1 if d[y*W+x] else 0
    for y in range(H):
        base=y*W
        for x in range(W):
            if not d[base+x]: continue
            if not v(x,y-1): out.setdefault((x,y),[]).append((x+1,y))
            if not v(x+1,y): out.setdefault((x+1,y),[]).append((x+1,y+1))
            if not v(x,y+1): out.setdefault((x+1,y+1),[]).append((x,y+1))
            if not v(x-1,y): out.setdefault((x,y+1),[]).append((x,y))
    res=[]
    for s in list(out.keys()):
        while out.get(s):
            pts=[s]; cur=s
            while True:
                nx=out.get(cur)
                if not nx: break
                cur=nx.pop(); pts.append(cur)
                if cur==s: break
            if len(pts)>8: res.append(pts)
    return res

def rdp(p,e):
    if len(p)<3: return p
    a,b=p[0],p[-1]; dm=0; k=0
    dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1e-9
    for i in range(1,len(p)-1):
        d=abs(dy*p[i][0]-dx*p[i][1]+b[0]*a[1]-b[1]*a[0])/L
        if d>dm: dm,k=d,i
    return rdp(p[:k+1],e)[:-1]+rdp(p[k:],e) if dm>e else [a,b]

def chaikin(p,it=1):
    for _ in range(it):
        r=[]
        for i in range(len(p)):
            a,b=p[i],p[(i+1)%len(p)]
            r+= [(0.75*a[0]+0.25*b[0],0.75*a[1]+0.25*b[1]),(0.25*a[0]+0.75*b[0],0.25*a[1]+0.75*b[1])]
        p=r
    return p

def poligonos(mask, eps=0.9, corte=None):
    out=[]
    for lp in loops(mask):
        pts=[(float(x),float(y)) for x,y in lp]
        if pts[0]==pts[-1]: pts=pts[:-1]
        if corte is not None and max(p[0] for p in pts) > corte: continue
        if len(pts)<4: continue
        pts=rdp(pts,eps); pts=chaikin(pts,1); pts=rdp(pts,eps*0.5)
        if len(pts)>=3: out.append(pts)
    return out

def svg_de(polysets, w, h, vb=None, rx=None):
    vb = vb or (0,0,w,h)
    def d(ps): return " ".join("M"+" ".join(f"{x:.1f} {y:.1f}" for x,y in g)+"Z" for g in ps)
    body="".join(f'<path fill="{c}" fill-rule="evenodd" d="{d(ps)}"/>' for c,ps in polysets)
    bg=f'<rect x="{vb[0]}" y="{vb[1]}" width="{vb[2]}" height="{vb[3]}" rx="{rx}" fill="#F6F3EC"/>' if rx else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]} {vb[1]} {vb[2]} {vb[3]}">{bg}{body}</svg>'

def raster(polysets, size, vb):
    x0,y0,w,h=vb; S=size/w
    Wp,Hp=int(w*S),int(h*S)
    img=Image.new("RGBA",(Wp,Hp),(0,0,0,0))
    for color,ps in polysets:
        acc=Image.new("L",(Wp,Hp),0)
        for g in ps:
            m=Image.new("L",(Wp,Hp),0)
            ImageDraw.Draw(m).polygon([(( (x-x0)*S),((y-y0)*S)) for x,y in g], fill=255, outline=255)
            acc=ImageChops.difference(acc,m)
        img.paste(Image.new("RGBA",(Wp,Hp),color+(255,)),(0,0),acc)
    return img

AZUL=(14,41,71); ORO=(176,146,94); BLANCO=(255,255,255); NEGRO=(23,23,23)
lockN=poligonos(mN); lockG=poligonos(mG)
print("lockup: navy",len(lockN),"gold",len(lockG))
simN=poligonos(mN,corte=530); simG=poligonos(mG,corte=530)
xs=[p[0] for g in simN+simG for p in g]; ys=[p[1] for g in simN+simG for p in g]
print("símbolo bbox", round(min(xs)),round(min(ys)),round(max(xs)),round(max(ys)))

# SVG lockup
open("brand/logo-walberry.svg","w").write(svg_de([("#0E2947",lockN),("#B0925E",lockG)],W,H))
open("brand/logo-walberry-blanco.svg","w").write(svg_de([("#FFFFFF",lockN),("#B0925E",lockG)],W,H))
# SVG símbolo con lienzo cuadrado
sx0,sy0,sx1,sy1=min(xs),min(ys),max(xs),max(ys)
lado=max(sx1-sx0,sy1-sy0)*1.16; cx,cy=(sx0+sx1)/2,(sy0+sy1)/2
vb=(cx-lado/2,cy-lado/2,lado,lado)
open("brand/simbolo.svg","w").write(svg_de([("#0E2947",simN),("#B0925E",simG)],W,H,vb=vb,rx=lado*0.14))

for size,name in ((640,"logo-640"),(1616,"logo-1616"),(3232,"logo-3232")):
    raster([(AZUL,lockN),(ORO,lockG)], size, (0,0,W,H)).save(f"brand/{name}.png", optimize=True)
for size,name in ((1616,"logo-blanco-1616"),(3232,"logo-blanco-3232")):
    raster([(BLANCO,lockN),(ORO,lockG)], size, (0,0,W,H)).save(f"brand/{name}.png", optimize=True)
for size,name in ((3232,"logo-negro-3232"),):
    raster([(NEGRO,lockN),(NEGRO,lockG)], size, (0,0,W,H)).save(f"brand/{name}.png", optimize=True)
for size,name in ((440,"simbolo-440"),):
    raster([(AZUL,simN),(ORO,simG)], size, vb).save(f"brand/{name}.png", optimize=True)
for size in (32,180,512,1024):
    raster([(AZUL,simN),(ORO,simG)], size, vb).save(f"assets/favicon-{size}.png", optimize=True)
open("assets/favicon.svg","w").write(svg_de([("#0E2947",simN),("#B0925E",simG)],W,H,vb=vb,rx=lado*0.14))
print("exportado")
