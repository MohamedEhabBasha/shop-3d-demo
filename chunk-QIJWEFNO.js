import{a as i}from"./chunk-DR3TL4JH.js";import{E as l,Ga as c,H as a,La as f,Sa as x,T as d,ca as v,fa as m,pa as s,ra as g,ua as p,x as n}from"./chunk-CUJVTNSU.js";import"./chunk-7CGTOI24.js";var S=.03,w=class{renderer;scene=new d;camera=new f(0,i.width,0,-i.height,-10,10);size=i;pixelRatio=1;loader=new c;textures=new Map;flatDepth=new m(new Uint8Array([102,102,102,255]),1,1,n);maskTexture;material;figure;width=0;height=0;constructor(e,t){this.renderer=new x({canvas:e,alpha:!0,antialias:!0}),this.renderer.outputColorSpace=l,this.flatDepth.needsUpdate=!0,this.maskTexture=new s(t),this.material=new p({transparent:!0,depthTest:!1,uniforms:{uPhoto:{value:null},uDepth:{value:this.flatDepth},uMask:{value:this.maskTexture},uMouse:{value:new a},uHole:{value:new a},uStrength:{value:S},uStage:{value:new a(i.width,i.height)}},vertexShader:`
        varying vec2 vUv;
        varying vec2 vStage;
        void main() {
          vUv = uv;
          vec4 world = modelMatrix * vec4(position, 1.0);
          vStage = vec2(world.x, -world.y);
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,fragmentShader:`
        uniform sampler2D uPhoto, uDepth, uMask;
        uniform vec2 uMouse, uHole, uStage;
        uniform float uStrength;
        varying vec2 vUv;
        varying vec2 vStage;
        void main() {
          float depth = texture2D(uDepth, vUv).r;                 // 1 near, 0 far
          vec4 color = texture2D(uPhoto, vUv - uMouse * (depth - 0.4) * uStrength);
          vec2 m = (vStage - uHole) / uStage;
          vec4 mask = texture2D(uMask, vec2(m.x, 1.0 - m.y));    // r: visible, g: how deep
          gl_FragColor = vec4(color.rgb * (1.0 - 0.5 * mask.g), color.a * mask.r);
        }`}),this.figure=new v(new g(1,1),this.material),this.figure.visible=!1,this.scene.add(this.figure)}async setFigure(e,t,r){if(!e)return this.figure.visible=!1,0;let[h,y]=await Promise.all([this.texture(e),t?this.texture(t):this.flatDepth]),o=h.image,u=r*o.width/o.height;return this.material.uniforms.uPhoto.value=h,this.material.uniforms.uDepth.value=y,this.figure.scale.set(u,r,1),this.figure.visible=!0,u}preload(e){e&&this.texture(e)}setStage(e,t){this.size=e,Object.assign(this.camera,{left:0,right:e.width,top:0,bottom:-e.height}),this.camera.updateProjectionMatrix(),this.material.uniforms.uStage.value.set(e.width,e.height),this.maskTexture.dispose(),this.maskTexture=new s(t),this.material.uniforms.uMask.value=this.maskTexture,this.width=this.height=0,this.resize(this.pixelRatio)}resize(e){this.pixelRatio=e;let t=Math.round(this.size.width*e),r=Math.round(this.size.height*e);t===this.width&&r===this.height||(this.width=t,this.height=r,this.renderer.setPixelRatio(e),this.renderer.setSize(this.size.width,this.size.height,!1))}render(e){let{x:t,y:r}=this.figure.scale;this.figure.position.set(e.x+t/2,-(e.y+r/2),0),this.material.uniforms.uMouse.value.set(e.mouseX,-e.mouseY),this.material.uniforms.uHole.value.set(e.holeX,e.holeY),this.renderer.render(this.scene,this.camera)}dispose(){for(let e of this.textures.values())e.then(t=>t.dispose());this.maskTexture.dispose(),this.flatDepth.dispose(),this.material.dispose(),this.figure.geometry.dispose(),this.renderer.dispose()}texture(e){let t=this.textures.get(e);return t||(t=this.loader.loadAsync(e),this.textures.set(e,t)),t}};export{w as HoleStage};
