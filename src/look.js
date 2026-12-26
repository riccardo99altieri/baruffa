// Materiale unico per personaggi e armi: colore, finitura e fantasia stanno nei vertici.
import * as THREE from 'three';
export const time = { value: 0 };
export const FINISH = { opaco: ['Opaco', .82, 0, 0], lucido: ['Lucido', .22, 0, 0], metallo: ['Metallo', .30, .95, 0], cromo: ['Cromo', .06, 1, 0], velluto: ['Velluto', 1, 0, 0, 200], neon: ['Neon', .6, 0, .85], iride: ['Iridescente', .2, .35, 0, 100] };
export const PATTERNS = ['Tinta unita', 'Mimetico', 'Righe', 'Diagonali', 'Scacchi', 'Pois', 'Esagoni', 'Tigre', 'Leopardo', 'Digitale', 'Galassia', 'Fiocchi', 'Sfumato', 'Fiamme', 'Tartan', 'Circuiti', 'Lava', 'Onde', 'Scaglie', 'Cristallo', 'Arcobaleno'];
export const PAINTS = ['Nessuno', 'Guerriero', 'Mezza faccia', 'Banda', 'Stelle', 'Lacrime', 'Clown', 'Tricolore', 'Graffi', 'Lentiggini'];
const GLSL = `
varying vec3 vBind; varying vec4 vAux; varying vec3 vCol2; uniform float uTime, uPS, uFlash, uIce, uGone; uniform vec3 uTint, uFlashC;
float h31(vec3 p){ p=fract(p*.3183+vec3(.1,.27,.43)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
float aa(float d){ float w=fwidth(d)+1e-4; return clamp(.5-d/w,0.,1.); }
float hexd(vec2 p){ p=abs(p); return max(dot(p,vec2(.5,.8660254)),p.x); }
float starf(vec2 p,float n,float r){ float a=atan(p.x,p.y); return length(p)-r*(.55+.45*cos(a*n)); }
vec4 pat(float id, vec3 p, vec3 c, vec3 d, inout float em){
  vec3 q=p*uPS; float m=0.; vec2 u=vec2(q.x+q.z*.8,q.y);
  if(id<1.5){ float a=n3(q*9.+3.),b=n3(q*14.-7.); vec3 k=c; k=mix(k,d,aa(.52-a)); k=mix(k,mix(c,d,.5)*.7,aa(.60-b)); k=mix(k,d*.35,aa(.70-n3(q*11.+20.))); return vec4(k,1.); }
  else if(id<2.5) m=aa(abs(fract(q.y*9.)-.5)-.25)*1.;
  else if(id<3.5) m=aa(abs(fract((q.x+q.y+q.z*.6)*8.)-.5)-.25);
  else if(id<4.5){ vec3 s=sin(q*3.14159*11.); m=aa(-s.x*s.y*(abs(s.z)+.2)*.6); }
  else if(id<5.5){ vec2 g=fract(u*11.+vec2(floor(u.y*11.)*.5,0.))-.5; m=aa(length(g)-.27); }
  else if(id<6.5){ vec2 r=vec2(1.,1.7320508),v=u*11.; vec2 a=mod(v,r)-r*.5,b=mod(v-r*.5,r)-r*.5; vec2 g=dot(a,a)<dot(b,b)?a:b; m=aa(.43-hexd(g)); }
  else if(id<7.5){ float w=q.y*15.+n3(q*7.)*5.+abs(q.x)*9.; m=aa(.38-abs(fract(w)-.5)-.13*n3(q*16.)); }
  else if(id<8.5){ vec3 v=q*15.,i=floor(v); float a=9.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 o=vec3(x,y,z),g=i+o; vec3 r=vec3(h31(g),h31(g+31.),h31(g+57.)); a=min(a,length(o+r-fract(v))); } m=aa(abs(a-.36)-.10); return vec4(mix(mix(c,d,aa(a-.30)*.45),d*.25,m),1.); }
  else if(id<9.5){ vec3 g=floor(q*36.)/36.; float a=n3(g*10.); vec3 k=mix(c,d,step(.5,a)); return vec4(mix(k,d*.4,step(.62,n3(g*13.+9.))),1.); }
  else if(id<10.5){ float a=n3(q*5.+uTime*.05),b=n3(q*11.-uTime*.03); vec3 k=mix(c*.18,c,a*b*1.8); k=mix(k,d,smoothstep(.55,.9,b)*.8); vec3 g=q*46.; float s=step(.982,h31(floor(g)))*smoothstep(.5,.1,length(fract(g)-.5)); em=max(em,s*2.+a*b*.5); return vec4(k+s*(.6+.4*sin(uTime*3.+h31(floor(g))*40.)),1.); }
  else if(id<11.5){ vec2 g=u*8.,i=floor(g); g=fract(g)-.5; g+=(vec2(h31(i.xyx),h31(i.yxy+3.))-.5)*.35; m=aa(min(starf(g,6.,.32),length(g)-.07)); }
  else if(id<12.5) m=smoothstep(.0,1.,.5+.5*sin(q.y*3.4+.6));
  else if(id<13.5){ float y=fract(p.y*1.6*uPS+.1); float f=n3(vec3(q.x*12.,q.y*6.-uTime*.8,q.z*12.)); m=smoothstep(y-.08,y+.08,f*.95); em=max(em,m*.35); }
  else if(id<14.5){ vec2 a=abs(fract(u*5.)-.5),b=abs(fract(u*5.+.5)-.5); float s=aa(a.x-.16)*.5+aa(a.y-.16)*.5; vec3 k=mix(c,d,s*.8); k=mix(k,vec3(.95),max(aa(b.x-.03),aa(b.y-.03))*.7); return vec4(k,1.); }
  else if(id<15.5){ vec2 g=u*13.,i=floor(g); g=fract(g); float r=h31(i.xyx+5.); float l=r<.4?abs(g.x-.5):r<.75?abs(g.y-.5):min(abs(g.x-.5)+step(.5,g.y)*9.,abs(g.y-.5)+step(g.x,.5)*9.); m=max(aa(l-.06),aa(length(g-.5)-.15)*step(.7,r)); em=max(em,m*(.5+.5*sin(uTime*2.+i.x+i.y))); }
  else if(id<16.5){ float a=n3(q*7.+vec3(0.,uTime*.06,0.))+.5*n3(q*15.); m=smoothstep(.10,.0,abs(a-.75)); em=max(em,m*1.6); }
  else if(id<17.5) m=aa(abs(fract(q.y*8.+sin(u.x*26.)*.18)-.5)-.24);
  else if(id<18.5){ vec2 v=vec2(q.z+q.x*.7,q.y*1.15)*17.; float r=floor(v.y),t=v.y-r,o=mod(r,2.)*.5; float x=abs(fract(v.x+o)-.5)*2.,l=length(vec2(x,t)); m=l<1.?smoothstep(.45,1.,l):.30+.5*(1.-x); return vec4(mix(c*1.1,d,m),1.); }
  else if(id>19.5){ vec3 k=.5+.5*cos(6.28318*(q.z*1.05+q.y*.95+.02-uTime*.05+vec3(0.,.33,.67))); return vec4(mix(k,k*k*(3.-2.*k),.7)*(.35+.65*max(c.r,max(c.g,c.b))),1.); }
  else { vec3 v=q*vec3(9.,9.,6.),i=floor(v),k=i; float a=9.,b=9.; for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){ vec3 g=i+vec3(x,y,z); float l=length(g+vec3(h31(g),h31(g+31.),h31(g+57.))-v); if(l<a){ b=a; a=l; k=g; } else b=min(b,l); } float r=h31(k+9.); return vec4(mix(c,d,r*.85)*(.62+.75*h31(k+4.))+smoothstep(.07,.0,b-a)*.22,1.); }
  return vec4(d,m);
}
float paint(float id, vec3 p){
  float ax=abs(p.x), y=p.y-1.6805; if(p.z<.02||y<-.14) return 0.;
  if(id<1.5) return max(aa(abs(y+.032)-.005),aa(abs(y+.050)-.005))*step(.032,ax);
  if(id<2.5) return aa(p.x); if(id<3.5) return aa(abs(y)-.022);
  if(id<4.5){ vec2 a=vec2(ax-.062,y+.042); return aa(starf(a,5.,.017)); }
  if(id<5.5) return max(aa(max(abs(ax-.042)-.005,abs(y+.055)-.034)),aa(length(vec2(ax-.042,y+.09))-.009));
  if(id<6.5) return max(aa(length(vec2(ax-.0416,y*.62))-.030),aa(length(vec2(ax,(y+.077)*1.9))-.046));
  if(id<7.5) return aa(max(abs(ax-.066)-.017,abs(y+.045)-.011));
  if(id<8.5){ float s=p.x*.9+y*.5; return aa(abs(fract(s*55.)-.5)-.13)*aa(abs(s+.012)-.026)*aa(abs(y-.01)-.075); }
  vec2 g=vec2(ax,y)*95.; return aa(length(fract(g)-.5)-.16)*step(.45,h31(floor(vec3(g,2.))))*aa(abs(y+.034)-.017)*.7;
}`;
export function lookMaterial(opt = {}) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, envMapIntensity: .9, ...opt });
  m.u = { uTime: time, uPS: { value: 1 }, uFlash: { value: 0 }, uFlashC: { value: new THREE.Color(1, 1, 1) }, uIce: { value: 0 }, uGone: { value: 0 }, uTint: { value: new THREE.Color(1, 1, 1) } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, m.u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aAux; attribute vec3 aCol2; varying vec3 vBind; varying vec4 vAux; varying vec3 vCol2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvBind=aBind; vAux=aAux; vCol2=aCol2;').replace('attribute vec4 aAux;', 'attribute vec4 aAux; attribute vec3 aBind;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + GLSL)
      .replace('#include <color_fragment>', `#include <color_fragment>
        if(uGone>0.){ float g=n3(vBind*22.); if(g<uGone) discard; if(g<uGone+.09) diffuseColor.rgb=uFlashC*3.; }
        float em=vAux.z, sp=floor(vAux.w/100.+.001), id=floor(vAux.w-sp*100.+.5);
        if(id>29.5) diffuseColor.rgb=mix(diffuseColor.rgb,vCol2,paint(id-29.,vBind)); else if(id>.5){ vec4 k=pat(id,vBind,diffuseColor.rgb,vCol2,em); diffuseColor.rgb=mix(diffuseColor.rgb,k.rgb,k.a); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=vAux.x;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=vAux.y;')
      .replace('#include <emissivemap_fragment>', `float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.5);
        if(sp>.5&&sp<1.5){ vec3 ir=.5+.5*cos(6.2831*(fr*1.2+vBind.y*1.5+vec3(0.,.33,.67))); diffuseColor.rgb=mix(diffuseColor.rgb,ir,.25+.6*fr); } else if(sp>1.5) diffuseColor.rgb+=diffuseColor.rgb*fr*1.4;
        totalEmissiveRadiance+=diffuseColor.rgb*em+uFlashC*uFlash; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.82,1.),uIce*.75);`)
      .replace('#include <opaque_fragment>', 'outgoingLight=(outgoingLight-totalEmissiveRadiance)*uTint+totalEmissiveRadiance+diffuseColor.rgb*fr*.22*uTint;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'look'; return m;
}
const tmp = new THREE.Color();
export const lin = h => { tmp.set(h); return [tmp.r, tmp.g, tmp.b]; };
const FIX = { DARK: ['#16181c', .55, .1, 0], METAL: ['#9aa3ad', .32, .9, 0], EYE: ['#f4f1ea', .18, 0, .03], PUPIL: ['#08080a', .1, 0, 0], WHITE: ['#f6f4ee', .8, 0, 0], GOLD: ['#e0a63a', .28, .9, 0], R0: ['#f02a2a', .3, 0, .06], R1: ['#ff8a1a', .3, 0, .06], R2: ['#ffe01f', .3, 0, .06], R3: ['#2fc93a', .3, 0, .06], R4: ['#1fb4f0', .3, 0, .06], R5: ['#2f4ce0', .3, 0, .06], R6: ['#8a2ad8', .3, 0, .06] };
/** stile per zona. st = {a,b,c,g,p,pat,fin} ; ch = colori del corpo (opzionale) */
export function zoneStyle(zone, st, ch) {
  const f = FINISH[st.fin] || FINISH.opaco, w = (f[4] || 0) + (st.pat || 0);
  switch (zone) {
    case 'A': return [lin(st.a), f[1], f[2], f[3], w, lin(st.p || st.b)];
    case 'B': return [lin(st.b), f[1], f[2], f[3], f[4] || 0]; case 'C': return [lin(st.c), Math.min(f[1], .5), Math.max(f[2], .2), 0, 0];
    case 'D': { const x = lin(st.a), y = lin(st.b); return [x.map((v, i) => v * .28 + y[i] * .35), f[1], f[2], 0, f[4] || 0]; }
    case 'GEM': { const x = lin(st.g || '#5ff2ff'); return [x.map((v, i) => v * .85 + lin(st.a)[i] * .15), .08, .15, .42, 100]; }
    case 'ORN': return [lin(st.c), .24, .75, .06, 0];
    case 'GLOW': return [lin(st.g || '#5ff2ff'), .4, 0, 1.6, 0];
    case 'SKIN': return [lin(ch.skin), ...skinFin(ch), lin(ch.paintCol || '#c22')]; case 'SKIN2': return [lin(ch.skin2 || '#f0e2d0'), .75, 0, 0, 0];
    case 'HAIR': { const h = FINISH[ch.hairFin] || FINISH.opaco; return [lin(ch.hair), Math.min(h[1], .62), h[2], h[3], (h[4] || 0) + (ch.hairPat || 0), lin(ch.hair2 || ch.hair)]; }
    case 'IRIS': return [lin(ch.iris), .12, 0, .22, 0]; case 'LIP': return [lin(ch.lip), .45, 0, 0, 0]; case 'BROW': return [lin(ch.brow || ch.hair), .8, 0, 0, 0];
    default: { const x = FIX[zone] || FIX.DARK; return [lin(x[0]), x[1], x[2], x[3], 0]; }
  }
}
function skinFin(ch) { const f = FINISH[ch.skinFin] || FINISH.opaco; return [f === FINISH.opaco ? .62 : f[1], f[2], f[3], f[4] || 0]; }
/** riempie colore/aux per i vertici di un pezzo */
export function paintVerts(out, o, d, zones, st, ch, skinPat = 0) {
  const S = {}; for (let i = 0; i < d.n; i++) {
    const z = d.zone[i], s = S[z] ||= zoneStyle(zones[z], st, ch), k = .34 + .66 * d.ao[i] / 255, v = o + i, a = s[3] > 1 ? 1 : k;
    out.col[v * 3] = s[0][0] * a; out.col[v * 3 + 1] = s[0][1] * a; out.col[v * 3 + 2] = s[0][2] * a; const c2 = s[5] || s[0]; out.col2[v * 3] = c2[0] * a; out.col2[v * 3 + 1] = c2[1] * a; out.col2[v * 3 + 2] = c2[2] * a;
    out.aux[v * 4] = s[1]; out.aux[v * 4 + 1] = s[2]; out.aux[v * 4 + 2] = s[3]; out.aux[v * 4 + 3] = s[4] + (zones[z] === 'SKIN' ? skinPat : 0);
  }
}
