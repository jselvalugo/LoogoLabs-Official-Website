import React from 'react';

// The Loogo Labs monogram behind drops of liquid glass. The drops merge, bend the
// mark at their edges and follow the pointer. WebGL, so phones get it too; without
// WebGL (or before it loads) the plain monogram shows. Stops drawing off screen and
// holds still for reduced motion.
/* eslint-disable */
const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}',F=`precision highp float;uniform vec2 r;uniform vec3 b[4];uniform sampler2D t;
float sm(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float D(vec2 p){float d=length(p-b[0].xy)-b[0].z;for(int i=1;i<4;i++)d=sm(d,length(p-b[i].xy)-b[i].z,.13);return d;}
float A(vec2 p){vec2 u=(p-.17)/.66;if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return texture2D(t,u).a;}
void main(){vec2 p=vec2(gl_FragCoord.x,r.y-gl_FragCoord.y)/r.x;float px=1.5/r.x,d=D(p);vec3 ink=vec3(.165,.227,.11);
float a=A(p);vec4 o=vec4(ink*a,a);
float sh=.2*smoothstep(.07,0.,D(p-vec2(.0,.03)))*smoothstep(-px,px,d);o=o*(1.-sh)+vec4(vec3(.1,.16,.07)*sh,sh);
float e=.002;vec2 n=normalize(vec2(D(p+vec2(e,0.))-D(p-vec2(e,0.)),D(p+vec2(0.,e))-D(p-vec2(0.,e)))+1e-6);
float q=clamp(-d/.085,0.,1.),k=pow(1.-q,2.2);vec2 f=n*k*.15;
float ar=A(p-f*.88),ag=A(p-f),ab=A(p-f*1.14);vec3 film=mix(vec3(.985,.985,.965),vec3(.82,.89,.75),k*.55+.12*p.y);
vec3 gi=mix(ink,vec3(.66,.76,.55),.3+.35*k);vec3 g=vec3(mix(film.r,gi.r,ar),mix(film.g,gi.g,ag),mix(film.b,gi.b,ab));
float l=dot(n,normalize(vec2(-.6,-.8)));float rim=smoothstep(.014,0.,-d);
g+=rim*(.75*pow(max(l,0.),2.)+.45*pow(max(-l,0.),3.));g+=.16*k*max(l,0.);g-=.1*k*max(-l,0.)*(1.-rim);
float m=smoothstep(px,-px,d),al=max(max(ar,ag),max(ab,mix(.5,.86,k)));vec4 G=vec4(clamp(g,0.,1.)*al,al);gl_FragColor=mix(o,G,m);}`;

function start(gl, cv, im, calm) {
  const tex = document.createElement('canvas'); tex.width = tex.height = 1024;
  tex.getContext('2d').drawImage(im, 0, 0, 1024, 1024);
  const P=gl.createProgram();for(const [k,s] of [[gl.VERTEX_SHADER,V],[gl.FRAGMENT_SHADER,F]]){const h=gl.createShader(k);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))return undefined;gl.attachShader(P,h)}
gl.linkProgram(P);gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const at=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,2,gl.FLOAT,false,0,0);
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,tex);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);
const uR=gl.getUniformLocation(P,'r'),uB=gl.getUniformLocation(P,'b');let m=null,x=.62,y=.4,vx=0,vy=0,vis=true,raf=0;

  const maxDpr = window.innerWidth < 768 ? 1.5 : 2;
  const move = (e) => { const r = cv.getBoundingClientRect(); m = [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  const leave = () => { m = null; };
  for (const [n, f] of [['pointermove', move], ['pointerdown', move], ['pointerleave', leave], ['pointerup', leave], ['pointercancel', leave]]) cv.addEventListener(n, f);
  const frame = (ms) => {
    raf = 0; const s = ms / 1000, w = Math.round(cv.clientWidth * Math.min(window.devicePixelRatio || 1, maxDpr));
    if (cv.width !== w) { cv.width = w; cv.height = w; }
    const tx = m ? m[0] : 0.55 + 0.17 * Math.cos(s * 0.45), ty = m ? m[1] : 0.43 + 0.15 * Math.sin(s * 0.6);
    if (!calm) { vx = (vx + (tx - x) * 0.035) * 0.84; vy = (vy + (ty - y) * 0.035) * 0.84; x += vx; y += vy; }
    gl.viewport(0, 0, w, w); gl.uniform2f(uR, w, w);
    gl.uniform3fv(uB, [x, y, 0.19, 0.26 + 0.05 * Math.sin(s * 0.5), 0.72 + 0.05 * Math.cos(s * 0.4), 0.12, 0.8 + 0.04 * Math.cos(s * 0.55), 0.74 + 0.07 * Math.sin(s * 0.45), 0.085, 0.2 + 0.06 * Math.cos(s * 0.35), 0.26 + 0.05 * Math.sin(s * 0.5), 0.06]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (vis && !calm) raf = requestAnimationFrame(frame);
  };
  const io = new IntersectionObserver((e) => { vis = e[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(frame); });
  io.observe(cv);
  return () => { vis = false; cancelAnimationFrame(raf); io.disconnect(); };
}
/* eslint-enable */

export default function LiquidMonogram() {
  const box = React.useRef(null);
  const [live, setLive] = React.useState(false);
  React.useEffect(() => {
    const cv = document.createElement('canvas');
    const gl = cv.getContext('webgl', { premultipliedAlpha: true });
    if (!gl) return undefined;
    let stop, gone = false;
    cv.setAttribute('aria-hidden', 'true');
    const im = new Image();
    im.onload = () => {
      if (gone) return;
      box.current.append(cv);
      stop = start(gl, cv, im, window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (stop) setLive(true); else cv.remove();
    };
    im.src = '/monogram.png';
    return () => { gone = true; if (stop) stop(); cv.remove(); const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
  }, []);
  return <div ref={box} className={`hg-stage${live ? ' is-live' : ''}`}><img src="/monogram.png" alt="Loogo Labs monogram" width="1000" height="1000" /></div>;
}
