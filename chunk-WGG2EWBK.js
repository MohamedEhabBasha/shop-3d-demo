import{a as Ve,b as he}from"./chunk-3GUEVQZG.js";import{b as He}from"./chunk-DQYVWXLK.js";import{$ as ze,D as K,F as _e,G as M,Ga as De,H as w,Ha as Le,Ia as Oe,J as c,Ja as Be,K as Se,Ka as Z,La as Ne,M as re,Ma as ke,N as E,O as ae,Pa as Ie,Q as Pe,R as l,Ra as Ge,S as q,Sa as We,T as Re,U as Ee,W as oe,Y as Fe,a as pe,ba as L,ca as C,e as me,f as ge,g as ve,h as we,i as be,j as xe,k as Me,l as ye,m as Y,n as se,o as Ce,p as Te,pa as ne,ra as U,sa as Ae,ta as P,ua as T,va as Ue,w as R,wa as le}from"./chunk-CUJVTNSU.js";import"./chunk-7CGTOI24.js";var O={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var x=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$e=new Ne(-1,1,1,-1,0,1),fe=class extends Fe{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},Je=new fe,F=class{constructor(e){this._mesh=new C(Je,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$e)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var $=class extends x{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof T?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=P.clone(e.uniforms),this.material=new T({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new F(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var W=class extends x{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,n;this.inverse?(a=0,n=1):(a=1,n=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(n),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},J=class extends x{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ee=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new w);this._width=i.width,this._height=i.height,t=new E(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:R}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new $(O),this.copyPass.material.blending=me,this.timer=new Ie}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,s=this.passes.length;r<s;r++){let a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let n=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}W!==void 0&&(a instanceof W?i=!0:a instanceof J&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new w);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var te=class extends x{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new l}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}};var Qe={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new l(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var B=class h extends x{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new w(e.x,e.y):new w(256,256),this.clearColor=new l(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new E(s,a,{type:R,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){let p=new E(s,a,{type:R,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+g,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let v=new E(s,a,{type:R,depthBuffer:!1});v.texture.name="UnrealBloomPass.v"+g,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),s=Math.round(s/2),a=Math.round(a/2)}let n=Qe;this.highPassUniforms=P.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new T({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new w(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new c(1,1,1),new c(1,1,1),new c(1,1,1),new c(1,1,1),new c(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=P.clone(O.uniforms),this.blendMaterial=new T({uniforms:this.copyUniforms,vertexShader:O.vertexShader,fragmentShader:O.fragmentShader,premultipliedAlpha:!0,blending:ge,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new l,this._oldClearAlpha=1,this._basic=new L,this._fsQuad=new F(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new w(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[o].uniforms.direction.value=h.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=h.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[o];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let r=[],s=[];for(let a=1;a<e;a+=2){let n=t[a],o=a+1<e?t[a+1]:0,f=n+o;r.push((a*n+(a+1)*o)/f),s.push(f)}return new T({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new w(.5,.5)},direction:{value:new w(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new T({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};B.BlurDirectionX=new w(1,0);B.BlurDirectionY=new w(0,1);var H={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var ie=class extends x{constructor(){super(),this.isOutputPass=!0,this.uniforms=P.clone(H.uniforms),this.material=new Ue({name:H.name,uniforms:this.uniforms,vertexShader:H.vertexShader,fragmentShader:H.fragmentShader}),this._fsQuad=new F(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Se.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ve?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===we?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===be?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xe?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ye?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Y?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Me&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var je=(()=>{class h extends C{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,s=i.color!==void 0?new l(i.color):new l(8355711),a=i.textureWidth||512,n=i.textureHeight||512,o=i.clipBias||0,f=i.shader||h.ReflectorShader,g=i.multisample!==void 0?i.multisample:4,p=new ze,v=new c,_=new c,k=new c,z=new ae,V=new c(0,0,-1),b=new re,I=new c,Q=new c,S=new re,G=new ae,j=new E(a,n,{samples:g,type:R}),X=new T({name:f.name!==void 0?f.name:"unspecified",uniforms:P.clone(f.uniforms),fragmentShader:f.fragmentShader,vertexShader:f.vertexShader});X.uniforms.tDiffuse.value=j.texture,X.uniforms.color.value=s,X.uniforms.textureMatrix.value=G,this.material=X,this.onBeforeRender=function(u,D,A){let d=this.getReflectionCamera(A);if(_.setFromMatrixPosition(r.matrixWorld),k.setFromMatrixPosition(A.matrixWorld),z.extractRotation(r.matrixWorld),v.set(0,0,1),v.applyMatrix4(z),I.subVectors(_,k),I.dot(v)>0===!0&&this.forceUpdate===!1)return;I.reflect(v).negate(),I.add(_),z.extractRotation(A.matrixWorld),V.set(0,0,-1),V.applyMatrix4(z),V.add(k),Q.subVectors(_,V),Q.reflect(v).negate(),Q.add(_),d.position.copy(I),d.up.set(0,1,0),d.up.applyMatrix4(z),d.up.reflect(v),d.lookAt(Q),d.far=A.far,d.updateMatrixWorld(),d.projectionMatrix.copy(A.projectionMatrix),d.projectionMatrix.elements[8]*=-1,d.projectionMatrix.elements[12]*=-1,G.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),G.multiply(d.projectionMatrix),G.multiply(d.matrixWorldInverse),G.multiply(r.matrixWorld),p.setFromNormalAndCoplanarPoint(v,_),p.applyMatrix4(d.matrixWorldInverse),b.set(p.normal.x,p.normal.y,p.normal.z,p.constant);let m=d.projectionMatrix;d.isOrthographicCamera?(S.x=(Math.sign(b.x)+m.elements[8])/m.elements[0],S.y=(Math.sign(b.y)+m.elements[9])/m.elements[5],S.z=-A.far,S.w=1):(S.x=(Math.sign(b.x)+m.elements[8])/m.elements[0],S.y=(Math.sign(b.y)+m.elements[9])/m.elements[5],S.z=-1,S.w=(1+m.elements[10])/m.elements[14]),b.multiplyScalar(2/b.dot(S)),m.elements[2]=b.x,m.elements[6]=b.y,d.isOrthographicCamera?(m.elements[10]=b.z-o,m.elements[14]=b.w-1):(m.elements[10]=b.z+1-o,m.elements[14]=b.w),r.visible=!1;let Ke=u.getRenderTarget(),qe=u.xr.enabled,Ze=u.shadowMap.autoUpdate;u.xr.enabled=!1,u.shadowMap.autoUpdate=!1,u.setRenderTarget(j),u.state.buffers.depth.setMask(!0),u.autoClear===!1&&u.clear(),u.render(D,d),u.xr.enabled=qe,u.shadowMap.autoUpdate=Ze,u.setRenderTarget(Ke);let de=A.viewport;de!==void 0&&u.state.viewport(de),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return j},this.dispose=function(){j.dispose(),r.material.dispose()},this.getReflectionCamera=function(u){let D=this._reflectionCameras.get(u);return D===void 0&&(D=u.clone(),this._reflectionCameras.set(u,D)),D}}}return h.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`},h})();var Xe=M.degToRad(-28),ce=M.degToRad(12),et=1.25,tt=1.2,it=2.2,st=1.8,y=40,ue={x:.03,y:.015},rt={from:[-2,4,3],color:"#ffffff"},at=.9,N={sky:new l("#2a3a60"),ground:new l("#0a0a0a"),dimWall:new l("#4a5677"),backdrop:new l("#0d1018")},ot=2,nt=3,lt={warm:{side:new l("#ffb366"),front:new l("#fff3e2"),power:3},neutral:{side:new l("#ffe6cc"),front:new l("#ffffff"),power:2.2}},Ye=class{constructor(e,t){this.canvas=e;this.library=t;this.renderer=new We({canvas:e,antialias:!0});let i=matchMedia("(pointer: coarse)").matches;this.handheld=i,this.renderer.setPixelRatio(Math.min(devicePixelRatio,i?1.5:2)),this.renderer.outputColorSpace=K,this.renderer.toneMapping=Y,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=pe,this.pmrem=new Ge(this.renderer),this.scene.environment=this.pmrem.fromScene(new Ve,.04).texture,this.scene.environmentIntensity=.45,this.key.castShadow=!0,this.key.shadow.mapSize.setScalar(i?1024:2048),this.key.shadow.radius=6,this.key.shadow.bias=-4e-4,this.scene.add(this.key,this.key.target,this.fill),this.scene.add(...this.lamps,this.window,this.window.target,this.glowLight),this.floor=new C(new U(y,y),new le({roughness:.6,transparent:!0})),this.floor.rotation.x=-Math.PI/2,this.floor.receiveShadow=!0,this.scene.add(this.floor),this.shadowCatcher=new C(new U(y,y),new Ae({opacity:.4})),this.shadowCatcher.rotation.x=-Math.PI/2,this.shadowCatcher.position.y=.001,this.shadowCatcher.receiveShadow=!0,this.scene.add(this.shadowCatcher),this.wall=new C(new U(1,1),new L({toneMapped:!1})),this.scene.add(this.wall),this.wallFoot=new C(new U(y,1),new L({map:ct(.35),transparent:!0,depthWrite:!1})),this.wallFoot.rotation.x=-Math.PI/2,this.wallFoot.position.y=.002,this.scene.add(this.wallFoot),this.contact=new C(new U(1,1),new L({map:ut(),transparent:!0,depthWrite:!1})),this.contact.rotation.x=-Math.PI/2,this.contact.position.y=.003,this.turntable.add(this.contact),this.scene.add(this.turntable),e.style.cursor="grab",e.addEventListener("pointerdown",this.onPointerDown),e.addEventListener("pointermove",this.onPointerMove),e.addEventListener("pointerup",this.onPointerUp),e.addEventListener("pointercancel",this.onPointerUp),e.addEventListener("pointerleave",this.onPointerLeave),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(e)}canvas;library;renderer;scene=new Re;camera=new Oe(he,1,.05,200);pmrem;key=new ke(16777215,2);fill=new Le(16777215,14208964,.5);floor;shadowCatcher;wall;wallFoot;turntable=new Pe;contact;loader=new De;textures=new Map;resizeObserver;loaded=null;model=null;size=new c(1,1,1);backdropColor=new l("#e9e2d8");room=null;wallFit={aspect:1,height:0,z:0,continues:!1,floor:null};spin={angle:Xe,target:Xe,touched:!1,dragging:!1,lastX:0};mouse={x:0,y:0,targetX:0,targetY:0};rest={position:new c,target:new c,distance:1};frame=0;width=0;height=0;lamps=[new Z("#ffffff",0,0,1.6),new Z("#ffffff",0,0,1.6)];window=new Be("#ffffff",0,0,.7,.7,1.4);warmth=1;glowLight=new Z("#ffc27a",0,0,2);lampPower={side:0,front:0,glow:0};day={key:2,fill:.5,fillColor:new l("#ffffff"),fillGround:new l("#cfc8bf"),floorRoughness:.6,floorColor:new l("#ffffff"),background:null};glowing=[];night={target:0,mix:0,applied:-1};nightPhoto=!1;composer=null;bloom=null;reflector=null;handheld;lastTime=0;nightReady=!1;disposed=!1;async show(e,t,i){this.backdropColor.set(i),this.loaded=await this.library.loadWithVariants(e),this.model=this.loaded.model.clone(),this.model.scale.multiplyScalar(this.model.userData.realRadius??1),this.turntable.add(this.model),t&&await this.setVariant(t),this.findGlowing(),this.size=new Ee().setFromObject(this.model).getSize(new c),this.contact.scale.set(this.size.x*1.15,this.size.z*1.15,1),this.resize(!0),this.start(),this.warmUpNight()}async setVariant(e){this.loaded&&this.model&&await He(this.model,this.loaded,e),this.findGlowing()}setTone(e){let t=e?ht(new l(e)):1;this.warmth=M.smoothstep(t,.04,.2),this.night.applied=-1}setNight(e){this.night.target=e?1:0,e&&this.prepareNight()}async setBackground(e){let[t,i]=await Promise.all([this.texture(e.floor.texture,!0),e.wall?this.texture(e.wall.image,!1):Promise.resolve(null)]);this.room=e;let r=t.image;if(t.repeat.set(y/e.floor.tileSize,y/(e.floor.tileSize*(r.height/r.width))),e.floor.continuesWall?(t.wrapS=Te,t.wrapT=Ce):t.wrapS=t.wrapT=se,t.needsUpdate=!0,t.offset.set(0,0),this.floor.material.map=t,this.floor.material.roughness=e.floor.roughness??.6,this.day.floorColor.set(e.floor.tint??"#ffffff"),this.floor.material.color.copy(this.day.floorColor),this.floor.material.needsUpdate=!0,this.wall.visible=this.wallFoot.visible=!!i,i&&e.wall){let s=i.image;this.wall.material.map=i,this.wall.material.needsUpdate=!0,Object.assign(this.wallFit,{aspect:s.width/s.height,height:e.wall.height,z:-(this.size.z/2+(e.wall.gap??tt)),continues:!!e.floor.continuesWall,floor:t}),this.wallFoot.visible=!e.floor.continuesWall,this.placeWall(e.wall.height),this.scene.background=ft(i),this.scene.fog=null}else this.scene.background=this.backdropColor.clone(),this.scene.fog=new q(this.backdropColor,1,2);this.nightPhoto=!!e.night,this.light(e.light??rt,!!i),this.day.floorRoughness=e.floor.roughness??.6,this.day.background=this.scene.background instanceof l?this.scene.background.clone():null,this.night.applied=-1,this.resize(!0)}placeWall(e){let{aspect:t,z:i,continues:r,floor:s}=this.wallFit;this.wall.scale.set(e*t,e,1),this.wall.position.set(0,e/2,i),this.wallFoot.position.z=i+.5,r&&s&&(s.repeat.y=-y/(nt*(e/this.wallFit.height)),s.offset.set(.5-.5*s.repeat.x,-(.5-i/y)*s.repeat.y))}dispose(){this.disposed=!0,cancelAnimationFrame(this.frame),this.resizeObserver.disconnect(),this.canvas.removeEventListener("pointerdown",this.onPointerDown),this.canvas.removeEventListener("pointermove",this.onPointerMove),this.canvas.removeEventListener("pointerup",this.onPointerUp),this.canvas.removeEventListener("pointercancel",this.onPointerUp),this.canvas.removeEventListener("pointerleave",this.onPointerLeave);for(let e of this.textures.values())e.then(t=>t.dispose());this.scene.environment?.dispose(),this.pmrem.dispose(),this.reflector?.dispose(),this.composer?.dispose(),this.renderer.dispose()}light(e,t){let i=Math.max(this.size.x,this.size.z,this.size.y),r=new c(...e.from).normalize();this.key.color.set(e.color),this.key.intensity=t?2.6:2,this.key.position.copy(r).multiplyScalar(i*4+2);let s=i*1.6;Object.assign(this.key.shadow.camera,{left:-s,right:s,top:s,bottom:-s,near:.1,far:i*10+6}),this.key.shadow.camera.updateProjectionMatrix(),this.fill.color.set(t?"#fff1e0":"#ffffff"),this.fill.groundColor.set(t?"#b08a62":"#cfc8bf"),this.fill.intensity=t?.35:.5,this.shadowCatcher.material.opacity=t?.42:.3,this.shadowCatcher.material.color.set(t?"#3a2412":"#000000"),this.contact.material.opacity=t?.9:.6,Object.assign(this.day,{key:this.key.intensity,fill:this.fill.intensity,fillColor:this.fill.color.clone(),fillGround:this.fill.groundColor.clone()});let a=new c(i*1.4+.6,i*1.2+.8,i*.3);this.lamps[0].position.set(-a.x,a.y,a.z),this.lamps[1].position.copy(a),this.lampPower.side=(a.length()/1.8)**2,this.window.position.set(i*.3,i*1.1+.6,i*2.2+1.4),this.window.target.position.set(0,this.size.y*.45,0),this.lampPower.front=7*(this.window.position.length()/3.3)**2,Object.assign(this.window.shadow.camera,{near:.1,far:i*10+8}),this.glowLight.position.set(0,this.size.y*.55,0),this.lampPower.glow=.25*Math.max(this.size.y,.5)**2}findGlowing(){let e=new Set;this.model?.traverse(t=>{let i=t.material;for(let r of Array.isArray(i)?i:i?[i]:[])r instanceof le&&r.emissive.getHex()!==0&&r.emissiveIntensity>0&&e.add(r)}),this.glowing=[...e].map(t=>(t.userData.dayEmissive??=t.emissiveIntensity,{material:t,base:t.userData.dayEmissive})),this.night.applied=-1}warmUpNight(){if(this.nightReady)return;this.nightReady=!0;let e=()=>{this.disposed||(this.prepareNight(),this.reflector&&(this.reflector.visible=!0),this.renderer.compile(this.scene,this.camera),this.composer?.render(),this.reflector&&(this.reflector.visible=this.night.mix>0))};"requestIdleCallback"in window?requestIdleCallback(e,{timeout:3e3}):setTimeout(e,500)}prepareNight(){if(this.composer||(this.composer=new ee(this.renderer),this.composer.addPass(new te(this.scene,this.camera)),this.bloom=new B(new w(this.width||1,this.height||1),0,.5,1.6),this.composer.addPass(this.bloom),this.composer.addPass(new ie),this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.width&&this.composer.setSize(this.width,this.height)),!this.reflector&&!this.handheld){let e=.5*this.renderer.getPixelRatio();this.reflector=new je(new U(y,y),{textureWidth:Math.max(256,Math.round((this.width||512)*e)),textureHeight:Math.max(256,Math.round((this.height||512)*e)),color:8026746}),this.reflector.rotation.x=-Math.PI/2,this.reflector.position.y=-.002,this.reflector.visible=!1,this.scene.add(this.reflector)}}applyNight(e){let t=this.day;this.key.intensity=M.lerp(t.key,0,e),this.fill.intensity=M.lerp(t.fill,.5,e),this.fill.color.copy(t.fillColor).lerp(N.sky,e),this.fill.groundColor.copy(t.fillGround).lerp(N.ground,e),this.scene.environmentIntensity=M.lerp(.45,.16,e);let{warm:i,neutral:r}=lt,s=M.lerp(r.power,i.power,this.warmth);for(let o of this.lamps)o.color.copy(r.side).lerp(i.side,this.warmth),o.intensity=this.lampPower.side*s*e;this.window.color.copy(r.front).lerp(i.front,this.warmth),this.window.intensity=this.lampPower.front*e;for(let o of this.glowing)o.material.emissiveIntensity=o.base*(1+ot*e);this.glowLight.intensity=this.glowing.length?this.lampPower.glow*e:0;let a=this.floor.material,n=this.nightPhoto&&!!this.room?.floor.continuesWall;if(a.color.copy(t.floorColor),n||a.color.lerp(new l("#4a4e58"),e),a.roughness=M.lerp(t.floorRoughness,.25,e),a.opacity=this.reflector?M.lerp(1,n?.9:.78,e):1,this.reflector&&(this.reflector.visible=e>0),this.wall.material.color.setScalar(1),this.nightPhoto||this.wall.material.color.lerp(N.dimWall,e),t.background&&this.scene.background instanceof l){let o=this.wall.visible?this.nightPhoto?t.background:N.dimWall.clone().multiply(t.background):N.backdrop;this.scene.background.copy(t.background).lerp(o,e)}this.scene.fog instanceof q&&this.scene.fog.color.copy(this.backdropColor).lerp(N.backdrop,e),this.bloom&&(this.bloom.strength=.3*e)}onPointerDown=e=>{this.spin.dragging=!0,this.spin.touched=!0,this.spin.lastX=e.clientX,this.canvas.setPointerCapture(e.pointerId),this.canvas.style.cursor="grabbing"};onPointerMove=e=>{let t=this.canvas.getBoundingClientRect();this.mouse.targetX=(e.clientX-t.left)/t.width*2-1,this.mouse.targetY=(e.clientY-t.top)/t.height*2-1,this.spin.dragging&&(this.spin.target+=(e.clientX-this.spin.lastX)*.01,this.spin.lastX=e.clientX)};onPointerUp=()=>{this.spin.dragging=!1,this.canvas.style.cursor="grab"};onPointerLeave=()=>{this.mouse.targetX=this.mouse.targetY=0};start(){if(this.frame)return;let e=matchMedia("(prefers-reduced-motion: reduce)").matches,t=i=>{this.frame=requestAnimationFrame(t);let r=this.lastTime?Math.min((i-this.lastTime)/1e3,.1):0;this.lastTime=i;let s=this.night;if(e)s.mix=s.target;else if(s.mix!==s.target){let f=r/at;s.mix=s.target>s.mix?Math.min(s.mix+f,1):Math.max(s.mix-f,0)}s.mix!==s.applied&&(this.applyNight(s.mix),s.applied=s.mix);let a=e?1:.07;this.mouse.x+=(this.mouse.targetX-this.mouse.x)*a,this.mouse.y+=(this.mouse.targetY-this.mouse.y)*a,!this.spin.touched&&!e&&(this.spin.target+=.0016),this.spin.angle+=(this.spin.target-this.spin.angle)*.12,this.turntable.rotation.y=this.spin.angle;let n=e?0:1,o=this.rest.distance;this.camera.position.copy(this.rest.position),this.camera.position.x+=this.mouse.x*ue.x*o*n,this.camera.position.y-=this.mouse.y*ue.y*o*n,this.camera.lookAt(this.rest.target),this.composer&&s.mix>0?this.composer.render():this.renderer.render(this.scene,this.camera)};this.frame=requestAnimationFrame(t)}resize(e=!1){let t=this.canvas.clientWidth,i=this.canvas.clientHeight;if(!t||!i||((t!==this.width||i!==this.height)&&(this.width=t,this.height=i,this.renderer.setSize(t,i,!1),this.composer?.setSize(t,i),e=!0),!e))return;let r=t/i;this.camera.aspect=r,this.camera.updateProjectionMatrix();let s=Math.max(Math.hypot(this.size.x,this.size.z)/2,this.size.y/2),a=this.room?.wall,n=a?Math.min((a.minView??it)/2,s*st):0,o=Math.max(s,n),f=M.degToRad(he),g=2*Math.atan(Math.tan(f/2)*r),p=o*et/Math.sin(Math.min(f,g)/2);if(this.rest.distance=p,this.rest.target.set(0,Math.max(this.size.y,o)*.45,0),this.rest.position.set(0,this.rest.target.y+Math.sin(ce)*p,Math.cos(ce)*p),a&&this.wall.visible){let v=this.rest.position.z-this.wallFit.z,_=1.05+ue.x*2,k=2*Math.tan(g/2)*v*_/this.wallFit.aspect,z=(this.rest.position.y+v*Math.tan(f/2-ce))*_;this.placeWall(Math.max(this.wallFit.height,k,z))}this.scene.fog instanceof q&&(this.scene.fog.near=p+o,this.scene.fog.far=p+o*6)}release(e){this.textures.get(e)?.then(t=>t.dispose()),this.textures.delete(e)}texture(e,t){let i=this.textures.get(e);return i||(i=this.loader.loadAsync(e).then(r=>(r.colorSpace=K,r.anisotropy=this.renderer.capabilities.getMaxAnisotropy(),t&&(r.wrapS=r.wrapT=se),r)),i.catch(()=>this.textures.delete(e)),this.textures.set(e,i)),i}};function ht(h){return .2126*h.r+.7152*h.g+.0722*h.b}function ft(h){let e=h.image,t=document.createElement("canvas");t.width=t.height=8;let i=t.getContext("2d");i.drawImage(e,0,0,8,8);let r=i.getImageData(0,0,8,8).data,s=0,a=0,n=0;for(let f=0;f<r.length;f+=4)s+=r[f],a+=r[f+1],n+=r[f+2];let o=r.length/4;return new l().setRGB(s/o/255,a/o/255,n/o/255,K)}function ct(h){let e=document.createElement("canvas");e.width=4,e.height=128;let t=e.getContext("2d"),i=t.createLinearGradient(0,0,0,128);return i.addColorStop(0,`rgba(60, 35, 15, ${h})`),i.addColorStop(1,"rgba(60, 35, 15, 0)"),t.fillStyle=i,t.fillRect(0,0,4,128),new ne(e)}function ut(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d"),i=t.createRadialGradient(128/2,128/2,0,128/2,128/2,128/2);return i.addColorStop(0,"rgba(40, 22, 10, 0.75)"),i.addColorStop(.5,"rgba(40, 22, 10, 0.35)"),i.addColorStop(1,"rgba(40, 22, 10, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128),new ne(e)}export{Ye as ProductViewer};
