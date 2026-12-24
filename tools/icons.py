"""Icone del gioco: stella gialla con dentro una stella rossa. python tools/icons.py icons"""
import math,sys
from PIL import Image, ImageDraw
def star(cx,cy,R,k=.50): return [(cx+(R if i%2==0 else R*k)*math.sin(i*math.pi/5),cy-(R if i%2==0 else R*k)*math.cos(i*math.pi/5)) for i in range(10)]
def rounded(d,p,col,w):
    d.polygon(p,fill=col); w/=2
    for (x,y),(X,Y) in zip(p,p[1:]+p[:1]):
        l=math.hypot(X-x,Y-y); a,b=-(Y-y)/l*w,(X-x)/l*w; d.polygon([(x+a,y+b),(X+a,Y+b),(X-a,Y-b),(x-a,y-b)],fill=col); d.ellipse([x-w,y-w,x+w,y+w],fill=col)
def icon(size,scale,round_=False):
    S=2048; im=Image.new('RGB',(S,S),'#0f2a33'); d=ImageDraw.Draw(im); cy=S*(.5+.045*scale)
    rounded(d,star(S/2,cy,S*.455*scale),'#ffc21a',S*.05*scale); rounded(d,star(S/2,cy,S*.205*scale),'#e0242f',S*.028*scale)
    return im.resize((size,size),Image.LANCZOS)
o=sys.argv[1]
icon(192,.98).save(o+'/stella-192.png',optimize=True); icon(512,.98).save(o+'/stella-512.png',optimize=True); icon(180,.9).save(o+'/stella-apple-180.png',optimize=True); icon(512,.74).save(o+'/stella-maskable-512.png',optimize=True)
