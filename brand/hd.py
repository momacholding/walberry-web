from PIL import Image
import math, os
SRC="/home/brain-cxo-dev/.hermes/cache/documents/native-inputs/2f023ee2b7eb0d4aa1c61daf6781658eede3d630388f54ee51741f003a232132/img_66f24de247d8.jpg"
im=Image.open(SRC).convert("RGB").crop((53,105,1903,478))
W,H=im.size
px=im.load()
AZUL=(14,41,71); ORO=(176,146,94)
BG=[(255,255,255),(221,221,221)]
def d2(c,t): return sum((c[i]-t[i])**2 for i in range(3))
out=Image.new("RGBA",(W,H),(0,0,0,0)); op=out.load()
aa=0
for y in range(H):
    for x in range(W):
        c=px[x,y]
        dz=d2(c,AZUL); do=d2(c,ORO); dbg=min(d2(c,b) for b in BG)
        # a qué pertenece
        dfg=min(dz,do)
        if dbg<=dfg:
            op[x,y]=(0,0,0,0)
        else:
            total=math.sqrt(dbg)+math.sqrt(dfg)
            a=math.sqrt(dbg)/total if total else 1.0
            a=max(0.0,min(1.0,a))
            col=AZUL if dz<do else ORO
            op[x,y]=(col[0],col[1],col[2],int(round(a*255)))
            if 20<a<235: aa+=1
out.save("brand/logo-hd.png", optimize=True)
print("tamaño", out.size, "| px con antialias:", aa, "| KB", round(os.path.getsize("brand/logo-hd.png")/1024))
# variantes
for name,col in (("logo-hd-blanco.png",(255,255,255)),("logo-hd-negro.png",(23,23,23))):
    v=Image.new("RGBA",out.size,col+(0,)); v.putalpha(out.getchannel("A")); v.save("brand/"+name, optimize=True)
# símbolo (mitad izquierda)
sim=out.crop((0,0,530,H)); sim.save("brand/simbolo-hd.png", optimize=True)
sb=Image.new("RGBA",sim.size,(255,255,255,0)); sb.putalpha(sim.getchannel("A")); sb.save("brand/simbolo-hd-blanco.png", optimize=True)
print("símbolo", sim.size)
