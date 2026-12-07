from PIL import Image, ImageDraw, ImageChops
import math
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
            if len(pts)>6: res.append(pts)
    return res

def rdp(p,e):
    if len(p)<3: return p
    a,b=p[0],p[-1]; dm=0; k=0
    dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy) or 1e-9
    for i in range(1,len(p)-1):
        d=abs(dy*p[i][0]-dx*p[i][1]+b[0]*a[1]-b[1]*a[0])/L
        if d>dm: dm,k=d,i
    return rdp(p[:k+1],e)[:-1]+rdp(p[k:],e) if dm>e else [a,b]

def poligonos(mask,eps=0.45,corte=None):
    out=[]
    for lp in loops(mask):
        pts=[(float(x),float(y)) for x,y in lp]
        if pts[0]==pts[-1]: pts=pts[:-1]
        if corte is not None and max(p[0] for p in pts)>corte: continue
        if len(pts)<4: continue
        p=rdp(pts,eps)
        if len(p)>=3: out.append(p)
    return out

def render(polysets, out_w, canv, ss=5):
    """polysets: [(color, polys)] ; canv: (x0,y0,x1,y1)"""
    x0,y0,x1,y1=canv
    cw,ch=x1-x0, y1-y0
    S=ss*out_w/cw
    Wp,Hp=int(cw*S), int(ch*S)
    acc_all=Image.new("RGBA",(Wp,Hp),(0,0,0,0))
    for color,ps in polysets:
        acc=Image.new("L",(Wp,Hp),0)
        for g in ps:
            m=Image.new("L",(Wp,Hp),0)
            ImageDraw.Draw(m).polygon([((x-x0)*S,(y-y0)*S) for x,y in g], fill=255, outline=255)
            acc=ImageChops.difference(acc,m)
        acc_all.paste(Image.new("RGBA",(Wp,Hp),color+(255,)),(0,0),acc)
    return acc_all.resize((out_w, int(ch*out_w/cw)), Image.LANCZOS)

AZUL=(14,41,71); ORO=(176,146,94); BLANCO=(255,255,255); NEGRO=(23,23,23)
lockN=poligonos(mN); lockG=poligonos(mG)
simN=poligonos(mN,corte=530); simG=poligonos(mG,corte=530)
print("polígonos lockup:", len(lockN), len(lockG), "| símbolo:", len(simN), len(simG))

CANV=(0,0,W,H)
for w,name in ((3232,"logo-3232"),(1616,"logo-1616")):
    render([(AZUL,lockN),(ORO,lockG)], w, CANV).save(f"brand/{name}.png", optimize=True)
render([(BLANCO,lockN),(ORO,lockG)], 3232, CANV).save("brand/logo-blanco-3232.png", optimize=True)
render([(BLANCO,lockN),(ORO,lockG)], 1616, CANV).save("brand/logo-blanco-1616.png", optimize=True)
render([(NEGRO,lockN),(NEGRO,lockG)], 3232, CANV).save("brand/logo-negro-3232.png", optimize=True)

xs=[p[0] for g in simN+simG for p in g]; ys=[p[1] for g in simN+simG for p in g]
cx,cy=(min(xs)+max(xs))/2,(min(ys)+max(ys))/2
lado=max(max(xs)-min(xs), max(ys)-min(ys))*1.14
SC=(cx-lado/2, cy-lado/2, cx+lado/2, cy+lado/2)
render([(AZUL,simN),(ORO,simG)], 512, SC).save("brand/simbolo-512.png", optimize=True)
for s in (32,180,512,1024):
    render([(AZUL,simN),(ORO,simG)], s, SC).save(f"assets/favicon-{s}.png", optimize=True)
print("PNG listos")
