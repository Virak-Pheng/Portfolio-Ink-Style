/**
 * Which tone the page is, which tone is flooding in, and how far it has spread.
 *
 * Every `[data-ink]` block alternates between paper (0) and ink (1) by its position in the
 * page, so the rhythm survives filtering. The dark theme starts on ink instead of paper.
 */
export type Flood = { from: number; to: number; progress: number; block: number };

export function readFlood(base: number): Flood {
  const blocks = document.querySelectorAll<HTMLElement>("[data-ink]");
  const settled: Flood = { from: base, to: base, progress: 0, block: 0 };
  for (let i = 1; i < blocks.length; i++) {
    const top = blocks[i].getBoundingClientRect().top / window.innerHeight;
    const tone = (base + i) % 2;
    if (top <= 0.3) {
      settled.from = settled.to = tone;
      settled.block = i;
    } else if (top < 1) {
      return { from: settled.from, to: tone, progress: (1 - top) / 0.7, block: i };
    } else break;
  }
  return settled;
}

export const VERTEX = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";

/** r: canvas size, a/b: tones, p: progress, k: block, d: pixel ratio, q: blots (x, y, radius, age). */
export const FRAGMENT = `precision highp float;uniform vec2 r;uniform float a,b,p,k,d;uniform vec4 q[14];
float h(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float m(vec2 v){float s=0.,w=.5;for(int i=0;i<5;i++){s+=w*n(v);v=v*2.03+7.1;w*=.5;}return s;}
void main(){vec2 c=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/d,z=r/d;float s=max(z.x,z.y);vec2 u=c/s;float ink=a;
if(p>0.){vec2 o=vec2(fract(k*.37+.22)*z.x,z.y*1.04)/s;float e=length((u-o)*vec2(.92,1.05))+(m(u*5.+k*9.)-.5)*.62+(m(u*26.+k)-.5)*.09;float g=mix(-.36,1.62,p);ink=mix(a,b,1.-smoothstep(g-.0025,g+.0025,e));
float sp=step(.9,h(floor(u*34.+k)))*step(length(fract(u*34.+k)-.5),.34*h(floor(u*34.+k)+3.));if(e<g+.13&&e>g)ink=mix(ink,b,sp);}
float bl=0.;for(int i=0;i<14;i++){float w=q[i].w;if(w>=0.&&w<1.){float x=length(c-q[i].xy),R=q[i].z*(1.-pow(1.-min(1.,w*6.),3.))*(1.-smoothstep(.45,1.,w));bl+=R*R/(x*x+1.);}}
float bb=smoothstep(.96,1.04,bl+(m(c*.045)-.5)*.75*step(.02,bl));ink=abs(ink-bb);
float g=(h(floor(c*1.4))-.5)*.035;gl_FragColor=vec4(vec3(1.-ink+(ink>.5?abs(g)*.6:-abs(g))),1.);}`;
