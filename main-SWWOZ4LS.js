var wx=Object.defineProperty,Tx=Object.defineProperties;var Cx=Object.getOwnPropertyDescriptors;var Pm=Object.getOwnPropertySymbols;var Dx=Object.prototype.hasOwnProperty,Ix=Object.prototype.propertyIsEnumerable;var Lm=(n,e,t)=>e in n?wx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Yt=(n,e)=>{for(var t in e||={})Dx.call(e,t)&&Lm(n,t,e[t]);if(Pm)for(var t of Pm(e))Ix.call(e,t)&&Lm(n,t,e[t]);return n},Mn=(n,e)=>Tx(n,Cx(e));function xd(n,e){return Object.is(n,e)}var Zt=null,el=!1,Md=1,mi=Symbol("SIGNAL");function Ye(n){let e=Zt;return Zt=n,e}function Ed(){return Zt}var _o={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function nl(n){if(el)throw new Error("");if(Zt===null)return;Zt.consumerOnSignalRead(n);let e=Zt.nextProducerIndex++;if(sl(Zt),e<Zt.producerNode.length&&Zt.producerNode[e]!==n&&vo(Zt)){let t=Zt.producerNode[e];rl(t,Zt.producerIndexOfThis[e])}Zt.producerNode[e]!==n&&(Zt.producerNode[e]=n,Zt.producerIndexOfThis[e]=vo(Zt)?Om(n,Zt,e):0),Zt.producerLastReadVersion[e]=n.version}function Fm(){Md++}function bd(n){if(!(vo(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===Md)){if(!n.producerMustRecompute(n)&&!Cd(n)){_d(n);return}n.producerRecomputeValue(n),_d(n)}}function Sd(n){if(n.liveConsumerNode===void 0)return;let e=el;el=!0;try{for(let t of n.liveConsumerNode)t.dirty||Ax(t)}finally{el=e}}function wd(){return Zt?.consumerAllowSignalWrites!==!1}function Ax(n){n.dirty=!0,Sd(n),n.consumerMarkedDirty?.(n)}function _d(n){n.dirty=!1,n.lastCleanEpoch=Md}function il(n){return n&&(n.nextProducerIndex=0),Ye(n)}function Td(n,e){if(Ye(e),!(!n||n.producerNode===void 0||n.producerIndexOfThis===void 0||n.producerLastReadVersion===void 0)){if(vo(n))for(let t=n.nextProducerIndex;t<n.producerNode.length;t++)rl(n.producerNode[t],n.producerIndexOfThis[t]);for(;n.producerNode.length>n.nextProducerIndex;)n.producerNode.pop(),n.producerLastReadVersion.pop(),n.producerIndexOfThis.pop()}}function Cd(n){sl(n);for(let e=0;e<n.producerNode.length;e++){let t=n.producerNode[e],i=n.producerLastReadVersion[e];if(i!==t.version||(bd(t),i!==t.version))return!0}return!1}function Dd(n){if(sl(n),vo(n))for(let e=0;e<n.producerNode.length;e++)rl(n.producerNode[e],n.producerIndexOfThis[e]);n.producerNode.length=n.producerLastReadVersion.length=n.producerIndexOfThis.length=0,n.liveConsumerNode&&(n.liveConsumerNode.length=n.liveConsumerIndexOfThis.length=0)}function Om(n,e,t){if(km(n),n.liveConsumerNode.length===0&&Um(n))for(let i=0;i<n.producerNode.length;i++)n.producerIndexOfThis[i]=Om(n.producerNode[i],n,i);return n.liveConsumerIndexOfThis.push(t),n.liveConsumerNode.push(e)-1}function rl(n,e){if(km(n),n.liveConsumerNode.length===1&&Um(n))for(let i=0;i<n.producerNode.length;i++)rl(n.producerNode[i],n.producerIndexOfThis[i]);let t=n.liveConsumerNode.length-1;if(n.liveConsumerNode[e]=n.liveConsumerNode[t],n.liveConsumerIndexOfThis[e]=n.liveConsumerIndexOfThis[t],n.liveConsumerNode.length--,n.liveConsumerIndexOfThis.length--,e<n.liveConsumerNode.length){let i=n.liveConsumerIndexOfThis[e],r=n.liveConsumerNode[e];sl(r),r.producerIndexOfThis[i]=e}}function vo(n){return n.consumerIsAlwaysLive||(n?.liveConsumerNode?.length??0)>0}function sl(n){n.producerNode??=[],n.producerIndexOfThis??=[],n.producerLastReadVersion??=[]}function km(n){n.liveConsumerNode??=[],n.liveConsumerIndexOfThis??=[]}function Um(n){return n.producerNode!==void 0}function Id(n,e){let t=Object.create(Rx);t.computation=n,e!==void 0&&(t.equal=e);let i=()=>{if(bd(t),nl(t),t.value===tl)throw t.error;return t.value};return i[mi]=t,i}var yd=Symbol("UNSET"),vd=Symbol("COMPUTING"),tl=Symbol("ERRORED"),Rx=Mn(Yt({},_o),{value:yd,dirty:!0,error:null,equal:xd,kind:"computed",producerMustRecompute(n){return n.value===yd||n.value===vd},producerRecomputeValue(n){if(n.value===vd)throw new Error("Detected cycle in computations.");let e=n.value;n.value=vd;let t=il(n),i,r=!1;try{i=n.computation(),Ye(null),r=e!==yd&&e!==tl&&i!==tl&&n.equal(e,i)}catch(s){i=tl,n.error=s}finally{Td(n,t)}if(r){n.value=e;return}n.value=i,n.version++}});function Nx(){throw new Error}var Bm=Nx;function Vm(n){Bm(n)}function Ad(n){Bm=n}var Px=null;function Rd(n,e){let t=Object.create(Pd);t.value=n,e!==void 0&&(t.equal=e);let i=()=>(nl(t),t.value);return i[mi]=t,i}function ol(n,e){wd()||Vm(n),n.equal(n.value,e)||(n.value=e,Lx(n))}function Nd(n,e){wd()||Vm(n),ol(n,e(n.value))}var Pd=Mn(Yt({},_o),{equal:xd,value:void 0,kind:"signal"});function Lx(n){n.version++,Fm(),Sd(n),Px?.()}var Ld;function xo(){return Ld}function Li(n){let e=Ld;return Ld=n,e}var al=Symbol("NotFound");function Dn(n){return typeof n=="function"}function ll(n){let t=n(i=>{Error.call(i),i.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var cl=ll(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function Mo(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var En=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let s of t)s.remove(this);else t.remove(this);let{initialTeardown:i}=this;if(Dn(i))try{i()}catch(s){e=s instanceof cl?s.errors:[s]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let s of r)try{Hm(s)}catch(o){e=e??[],o instanceof cl?e=[...e,...o.errors]:e.push(o)}}if(e)throw new cl(e)}}add(e){var t;if(e&&e!==this)if(this.closed)Hm(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&Mo(t,e)}remove(e){let{_finalizers:t}=this;t&&Mo(t,e),e instanceof n&&e._removeParent(this)}};En.EMPTY=(()=>{let n=new En;return n.closed=!0,n})();var Fd=En.EMPTY;function ul(n){return n instanceof En||n&&"closed"in n&&Dn(n.remove)&&Dn(n.add)&&Dn(n.unsubscribe)}function Hm(n){Dn(n)?n():n.unsubscribe()}var ti={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var gs={setTimeout(n,e,...t){let{delegate:i}=gs;return i?.setTimeout?i.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=gs;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function zm(n){gs.setTimeout(()=>{let{onUnhandledError:e}=ti;if(e)e(n);else throw n})}function Od(){}var Gm=kd("C",void 0,void 0);function Wm(n){return kd("E",void 0,n)}function jm(n){return kd("N",n,void 0)}function kd(n,e,t){return{kind:n,value:e,error:t}}var Ir=null;function ys(n){if(ti.useDeprecatedSynchronousErrorHandling){let e=!Ir;if(e&&(Ir={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:i}=Ir;if(Ir=null,t)throw i}}else n()}function $m(n){ti.useDeprecatedSynchronousErrorHandling&&Ir&&(Ir.errorThrown=!0,Ir.error=n)}var Ar=class extends En{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,ul(e)&&e.add(this)):this.destination=Hx}static create(e,t,i){return new vs(e,t,i)}next(e){this.isStopped?Bd(jm(e),this):this._next(e)}error(e){this.isStopped?Bd(Wm(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?Bd(Gm,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},Bx=Function.prototype.bind;function Ud(n,e){return Bx.call(n,e)}var Vd=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(i){dl(i)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(i){dl(i)}else dl(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){dl(t)}}},vs=class extends Ar{constructor(e,t,i){super();let r;if(Dn(e)||!e)r={next:e??void 0,error:t??void 0,complete:i??void 0};else{let s;this&&ti.useDeprecatedNextContext?(s=Object.create(e),s.unsubscribe=()=>this.unsubscribe(),r={next:e.next&&Ud(e.next,s),error:e.error&&Ud(e.error,s),complete:e.complete&&Ud(e.complete,s)}):r=e}this.destination=new Vd(r)}};function dl(n){ti.useDeprecatedSynchronousErrorHandling?$m(n):zm(n)}function Vx(n){throw n}function Bd(n,e){let{onStoppedNotification:t}=ti;t&&gs.setTimeout(()=>t(n,e))}var Hx={closed:!0,next:Od,error:Vx,complete:Od};var qm=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Xm(n){return n}function Ym(n){return n.length===0?Xm:n.length===1?n[0]:function(t){return n.reduce((i,r)=>r(i),t)}}var Hd=(()=>{class n{constructor(t){t&&(this._subscribe=t)}lift(t){let i=new n;return i.source=this,i.operator=t,i}subscribe(t,i,r){let s=Gx(t)?t:new vs(t,i,r);return ys(()=>{let{operator:o,source:a}=this;s.add(o?o.call(s,a):a?this._subscribe(s):this._trySubscribe(s))}),s}_trySubscribe(t){try{return this._subscribe(t)}catch(i){t.error(i)}}forEach(t,i){return i=Zm(i),new i((r,s)=>{let o=new vs({next:a=>{try{t(a)}catch(l){s(l),o.unsubscribe()}},error:s,complete:r});this.subscribe(o)})}_subscribe(t){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(t)}[qm](){return this}pipe(...t){return Ym(t)(this)}toPromise(t){return t=Zm(t),new t((i,r)=>{let s;this.subscribe(o=>s=o,o=>r(o),()=>i(s))})}}return n.create=e=>new n(e),n})();function Zm(n){var e;return(e=n??ti.Promise)!==null&&e!==void 0?e:Promise}function zx(n){return n&&Dn(n.next)&&Dn(n.error)&&Dn(n.complete)}function Gx(n){return n&&n instanceof Ar||zx(n)&&ul(n)}function Wx(n){return Dn(n?.lift)}function Jm(n){return e=>{if(Wx(e))return e.lift(function(t){try{return n(t,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function Qm(n,e,t,i,r){return new zd(n,e,t,i,r)}var zd=class extends Ar{constructor(e,t,i,r,s,o){super(e),this.onFinalize=s,this.shouldUnsubscribe=o,this._next=t?function(a){try{t(a)}catch(l){e.error(l)}}:super._next,this._error=r?function(a){try{r(a)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(a){e.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var Km=ll(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var ir=(()=>{class n extends Hd{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let i=new fl(this,this);return i.operator=t,i}_throwIfClosed(){if(this.closed)throw new Km}next(t){ys(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(t)}})}error(t){ys(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:i}=this;for(;i.length;)i.shift().error(t)}})}complete(){ys(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:i,isStopped:r,observers:s}=this;return i||r?Fd:(this.currentObservers=null,s.push(t),new En(()=>{this.currentObservers=null,Mo(s,t)}))}_checkFinalizedStatuses(t){let{hasError:i,thrownError:r,isStopped:s}=this;i?t.error(r):s&&t.complete()}asObservable(){let t=new Hd;return t.source=this,t}}return n.create=(e,t)=>new fl(e,t),n})(),fl=class extends ir{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.next)===null||i===void 0||i.call(t,e)}error(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.error)===null||i===void 0||i.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,i;return(i=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&i!==void 0?i:Fd}};var Eo=class extends ir{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:i}=this;if(e)throw t;return this._throwIfClosed(),i}next(e){super.next(this._value=e)}};function Gd(n,e){return Jm((t,i)=>{let r=0;t.subscribe(Qm(i,s=>{i.next(n.call(e,s,r++))}))})}var jx="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",st=class extends Error{code;constructor(e,t){super(qx(e,t)),this.code=e}};function $x(n){return`NG0${Math.abs(n)}`}function qx(n,e){return`${$x(n)}${e?": "+e:""}`}function Ug(n){return{toString:n}.toString()}function Ft(n){for(let e in n)if(n[e]===Ft)return e;throw Error("Could not find renamed property on target object.")}function Wn(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(Wn).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let i=t.indexOf(`
`);return i>=0?t.slice(0,i):t}function nf(n,e){return n?e?`${n} ${e}`:n:e||""}var Xx=Ft({__forward_ref__:Ft});function Bg(n){return n.__forward_ref__=Bg,n.toString=function(){return Wn(this())},n}function ri(n){return Yx(n)?n():n}function Yx(n){return typeof n=="function"&&n.hasOwnProperty(Xx)&&n.__forward_ref__===Bg}function Bt(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function Yf(n){return{providers:n.providers||[],imports:n.imports||[]}}function Zf(n){return eg(n,Vg)||eg(n,Hg)}function eg(n,e){return n.hasOwnProperty(e)?n[e]:null}function Zx(n){let e=n&&(n[Vg]||n[Hg]);return e||null}function tg(n){return n&&(n.hasOwnProperty(ng)||n.hasOwnProperty(Jx))?n[ng]:null}var Vg=Ft({\u0275prov:Ft}),ng=Ft({\u0275inj:Ft}),Hg=Ft({ngInjectableDef:Ft}),Jx=Ft({ngInjectorDef:Ft}),pt=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=Bt({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function zg(n){return n&&!!n.\u0275providers}var Qx=Ft({\u0275cmp:Ft}),Kx=Ft({\u0275dir:Ft}),eM=Ft({\u0275pipe:Ft});var ig=Ft({\u0275fac:Ft}),To=Ft({__NG_ELEMENT_ID__:Ft}),rg=Ft({__NG_ENV_ID__:Ft});function Co(n){return typeof n=="string"?n:n==null?"":String(n)}function tM(n){return typeof n=="function"?n.name||n.toString():typeof n=="object"&&n!=null&&typeof n.type=="function"?n.type.name||n.type.toString():Co(n)}function Gg(n,e){throw new st(-200,n)}function Jf(n,e){throw new st(-201,!1)}var Je=(function(n){return n[n.Default=0]="Default",n[n.Host=1]="Host",n[n.Self=2]="Self",n[n.SkipSelf=4]="SkipSelf",n[n.Optional=8]="Optional",n})(Je||{}),rf;function Wg(){return rf}function Gn(n){let e=rf;return rf=n,e}function jg(n,e,t){let i=Zf(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(t&Je.Optional)return null;if(e!==void 0)return e;Jf(n,"Injector")}var nM={},Rr=nM,iM="__NG_DI_FLAG__",xl=class{injector;constructor(e){this.injector=e}retrieve(e,t){let i=t;return this.injector.get(e,i.optional?al:Rr,i)}},Ml="ngTempTokenPath",rM="ngTokenPath",sM=/\n/gm,oM="\u0275",sg="__source";function aM(n,e=Je.Default){if(xo()===void 0)throw new st(-203,!1);if(xo()===null)return jg(n,void 0,e);{let t=xo(),i;return t instanceof xl?i=t.injector:i=t,i.get(n,e&Je.Optional?null:void 0,e)}}function Ct(n,e=Je.Default){return(Wg()||aM)(ri(n),e)}function Ze(n,e=Je.Default){return Ct(n,Gl(e))}function Gl(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function sf(n){let e=[];for(let t=0;t<n.length;t++){let i=ri(n[t]);if(Array.isArray(i)){if(i.length===0)throw new st(900,!1);let r,s=Je.Default;for(let o=0;o<i.length;o++){let a=i[o],l=lM(a);typeof l=="number"?l===-1?r=a.token:s|=l:r=a}e.push(Ct(r,s))}else e.push(Ct(i))}return e}function lM(n){return n[iM]}function cM(n,e,t,i){let r=n[Ml];throw e[sg]&&r.unshift(e[sg]),n.message=uM(`
`+n.message,r,t,i),n[rM]=r,n[Ml]=null,n}function uM(n,e,t,i=null){n=n&&n.charAt(0)===`
`&&n.charAt(1)==oM?n.slice(2):n;let r=Wn(e);if(Array.isArray(e))r=e.map(Wn).join(" -> ");else if(typeof e=="object"){let s=[];for(let o in e)if(e.hasOwnProperty(o)){let a=e[o];s.push(o+":"+(typeof a=="string"?JSON.stringify(a):Wn(a)))}r=`{${s.join(", ")}}`}return`${t}${i?"("+i+")":""}[${r}]: ${n.replace(sM,`
  `)}`}function Do(n,e){let t=n.hasOwnProperty(ig);return t?n[ig]:null}function dM(n,e,t){if(n.length!==e.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],s=e[i];if(t&&(r=t(r),s=t(s)),s!==r)return!1}return!0}function fM(n){return n.flat(Number.POSITIVE_INFINITY)}function Qf(n,e){n.forEach(t=>Array.isArray(t)?Qf(t,e):e(t))}function $g(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function El(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function hM(n,e,t,i){let r=n.length;if(r==e)n.push(t,i);else if(r===1)n.push(i,n[0]),n[0]=t;else{for(r--,n.push(n[r-1],n[r]);r>e;){let s=r-2;n[r]=n[s],r--}n[e]=t,n[e+1]=i}}function Kf(n,e,t){let i=zo(n,e);return i>=0?n[i|1]=t:(i=~i,hM(n,i,e,t)),i}function Wd(n,e){let t=zo(n,e);if(t>=0)return n[t|1]}function zo(n,e){return pM(n,e,1)}function pM(n,e,t){let i=0,r=n.length>>t;for(;r!==i;){let s=i+(r-i>>1),o=n[s<<t];if(e===o)return s<<t;o>e?r=s:i=s+1}return~(r<<t)}var bs={},Ln=[],bl=new pt(""),qg=new pt("",-1),Xg=new pt(""),Sl=class{get(e,t=Rr){if(t===Rr){let i=new Error(`NullInjectorError: No provider for ${Wn(e)}!`);throw i.name="NullInjectorError",i}return t}};function Io(n){return n[Qx]||null}function mM(n){return n[Kx]||null}function gM(n){return n[eM]||null}function yM(n){return{\u0275providers:n}}function vM(...n){return{\u0275providers:Yg(!0,n),\u0275fromNgModule:!0}}function Yg(n,...e){let t=[],i=new Set,r,s=o=>{t.push(o)};return Qf(e,o=>{let a=o;of(a,s,[],i)&&(r||=[],r.push(a))}),r!==void 0&&Zg(r,s),t}function Zg(n,e){for(let t=0;t<n.length;t++){let{ngModule:i,providers:r}=n[t];eh(r,s=>{e(s,i)})}}function of(n,e,t,i){if(n=ri(n),!n)return!1;let r=null,s=tg(n),o=!s&&Io(n);if(!s&&!o){let l=n.ngModule;if(s=tg(l),s)r=l;else return!1}else{if(o&&!o.standalone)return!1;r=n}let a=i.has(r);if(o){if(a)return!1;if(i.add(r),o.dependencies){let l=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let c of l)of(c,e,t,i)}}else if(s){if(s.imports!=null&&!a){i.add(r);let c;Qf(s.imports,u=>{of(u,e,t,i)&&(c||=[],c.push(u))}),c!==void 0&&Zg(c,e)}if(!a){let c=Do(r)||(()=>new r);e({provide:r,useFactory:c,deps:Ln},r),e({provide:Xg,useValue:r,multi:!0},r),e({provide:bl,useValue:()=>Ct(r),multi:!0},r)}let l=s.providers;if(l!=null&&!a){let c=n;eh(l,u=>{e(u,c)})}}else return!1;return r!==n&&n.providers!==void 0}function eh(n,e){for(let t of n)zg(t)&&(t=t.\u0275providers),Array.isArray(t)?eh(t,e):e(t)}var _M=Ft({provide:String,useValue:Ft});function Jg(n){return n!==null&&typeof n=="object"&&_M in n}function xM(n){return!!(n&&n.useExisting)}function MM(n){return!!(n&&n.useFactory)}function af(n){return typeof n=="function"}var Wl=new pt(""),pl={},og={},jd;function th(){return jd===void 0&&(jd=new Sl),jd}var or=class{},Ao=class extends or{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,i,r){super(),this.parent=t,this.source=i,this.scopes=r,cf(e,o=>this.processProvider(o)),this.records.set(qg,_s(void 0,this)),r.has("environment")&&this.records.set(or,_s(void 0,this));let s=this.records.get(Wl);s!=null&&typeof s.value=="string"&&this.scopes.add(s.value),this.injectorDefTypes=new Set(this.get(Xg,Ln,Je.Self))}retrieve(e,t){let i=t;return this.get(e,i.optional?al:Rr,i)}destroy(){So(this),this._destroyed=!0;let e=Ye(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of t)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),Ye(e)}}onDestroy(e){return So(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){So(this);let t=Li(this),i=Gn(void 0),r;try{return e()}finally{Li(t),Gn(i)}}get(e,t=Rr,i=Je.Default){if(So(this),e.hasOwnProperty(rg))return e[rg](this);i=Gl(i);let r,s=Li(this),o=Gn(void 0);try{if(!(i&Je.SkipSelf)){let l=this.records.get(e);if(l===void 0){let c=CM(e)&&Zf(e);c&&this.injectableDefInScope(c)?l=_s(lf(e),pl):l=null,this.records.set(e,l)}if(l!=null)return this.hydrate(e,l,i)}let a=i&Je.Self?th():this.parent;return t=i&Je.Optional&&t===Rr?null:t,a.get(e,t)}catch(a){if(a.name==="NullInjectorError"){if((a[Ml]=a[Ml]||[]).unshift(Wn(e)),s)throw a;return cM(a,e,"R3InjectorError",this.source)}else throw a}finally{Gn(o),Li(s)}}resolveInjectorInitializers(){let e=Ye(null),t=Li(this),i=Gn(void 0),r;try{let s=this.get(bl,Ln,Je.Self);for(let o of s)o()}finally{Li(t),Gn(i),Ye(e)}}toString(){let e=[],t=this.records;for(let i of t.keys())e.push(Wn(i));return`R3Injector[${e.join(", ")}]`}processProvider(e){e=ri(e);let t=af(e)?e:ri(e&&e.provide),i=bM(e);if(!af(e)&&e.multi===!0){let r=this.records.get(t);r||(r=_s(void 0,pl,!0),r.factory=()=>sf(r.multi),this.records.set(t,r)),t=e,r.multi.push(e)}this.records.set(t,i)}hydrate(e,t,i){let r=Ye(null);try{return t.value===og?Gg(Wn(e)):t.value===pl&&(t.value=og,t.value=t.factory(void 0,i)),typeof t.value=="object"&&t.value&&TM(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{Ye(r)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=ri(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function lf(n){let e=Zf(n),t=e!==null?e.factory:Do(n);if(t!==null)return t;if(n instanceof pt)throw new st(204,!1);if(n instanceof Function)return EM(n);throw new st(204,!1)}function EM(n){if(n.length>0)throw new st(204,!1);let t=Zx(n);return t!==null?()=>t.factory(n):()=>new n}function bM(n){if(Jg(n))return _s(void 0,n.useValue);{let e=SM(n);return _s(e,pl)}}function SM(n,e,t){let i;if(af(n)){let r=ri(n);return Do(r)||lf(r)}else if(Jg(n))i=()=>ri(n.useValue);else if(MM(n))i=()=>n.useFactory(...sf(n.deps||[]));else if(xM(n))i=(r,s)=>Ct(ri(n.useExisting),s!==void 0&&s&Je.Optional?Je.Optional:void 0);else{let r=ri(n&&(n.useClass||n.provide));if(wM(n))i=()=>new r(...sf(n.deps));else return Do(r)||lf(r)}return i}function So(n){if(n.destroyed)throw new st(205,!1)}function _s(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function wM(n){return!!n.deps}function TM(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function CM(n){return typeof n=="function"||typeof n=="object"&&n instanceof pt}function cf(n,e){for(let t of n)Array.isArray(t)?cf(t,e):t&&zg(t)?cf(t.\u0275providers,e):e(t)}function Qg(n,e){let t;n instanceof Ao?(So(n),t=n):t=new xl(n);let i,r=Li(t),s=Gn(void 0);try{return e()}finally{Li(r),Gn(s)}}function DM(){return Wg()!==void 0||xo()!=null}function IM(n){return typeof n=="function"}var ki=0,Be=1,Ue=2,pn=3,si=4,ai=5,Ro=6,wl=7,Jt=8,Ss=9,ar=10,ln=11,No=12,ag=13,As=14,yi=15,Lr=16,xs=17,Fi=18,jl=19,Kg=20,sr=21,$d=22,Tl=23,jn=24,qd=25,Fn=26,e0=1;var Fr=7,Cl=8,ws=9,fn=10;function Nr(n){return Array.isArray(n)&&typeof n[e0]=="object"}function Ui(n){return Array.isArray(n)&&n[e0]===!0}function t0(n){return(n.flags&4)!==0}function Go(n){return n.componentOffset>-1}function nh(n){return(n.flags&1)===1}function Br(n){return!!n.template}function Dl(n){return(n[Ue]&512)!==0}function Rs(n){return(n[Ue]&256)===256}var uf=class{previousValue;currentValue;firstChange;constructor(e,t,i){this.previousValue=e,this.currentValue=t,this.firstChange=i}isFirstChange(){return this.firstChange}};function n0(n,e,t,i){e!==null?e.applyValueToInputSignal(e,i):n[t]=i}function AM(n){return n.type.prototype.ngOnChanges&&(n.setInput=NM),RM}function RM(){let n=r0(this),e=n?.current;if(e){let t=n.previous;if(t===bs)n.previous=e;else for(let i in e)t[i]=e[i];n.current=null,this.ngOnChanges(e)}}function NM(n,e,t,i,r){let s=this.declaredInputs[i],o=r0(n)||PM(n,{previous:bs,current:null}),a=o.current||(o.current={}),l=o.previous,c=l[s];a[s]=new uf(c&&c.currentValue,t,l===bs),n0(n,e,r,t)}var i0="__ngSimpleChanges__";function r0(n){return n[i0]||null}function PM(n,e){return n[i0]=e}var lg=null;var Rt=function(n,e=null,t){lg?.(n,e,t)},s0="svg",LM="math";function vi(n){for(;Array.isArray(n);)n=n[ki];return n}function o0(n,e){return vi(e[n])}function xi(n,e){return vi(e[n.index])}function ih(n,e){return n.data[e]}function FM(n,e,t,i){t>=n.data.length&&(n.data[t]=null,n.blueprint[t]=null),e[t]=i}function lr(n,e){let t=e[n];return Nr(t)?t:t[ki]}function OM(n){return(n[Ue]&4)===4}function rh(n){return(n[Ue]&128)===128}function kM(n){return Ui(n[pn])}function Ts(n,e){return e==null?null:n[e]}function a0(n){n[xs]=0}function l0(n){n[Ue]&1024||(n[Ue]|=1024,rh(n)&&ql(n))}function UM(n,e){for(;n>0;)e=e[As],n--;return e}function $l(n){return!!(n[Ue]&9216||n[jn]?.dirty)}function df(n){n[ar].changeDetectionScheduler?.notify(8),n[Ue]&64&&(n[Ue]|=1024),$l(n)&&ql(n)}function ql(n){n[ar].changeDetectionScheduler?.notify(0);let e=Or(n);for(;e!==null&&!(e[Ue]&8192||(e[Ue]|=8192,!rh(e)));)e=Or(e)}function c0(n,e){if(Rs(n))throw new st(911,!1);n[sr]===null&&(n[sr]=[]),n[sr].push(e)}function BM(n,e){if(n[sr]===null)return;let t=n[sr].indexOf(e);t!==-1&&n[sr].splice(t,1)}function Or(n){let e=n[pn];return Ui(e)?e[pn]:e}function sh(n){return n[wl]??=[]}function oh(n){return n.cleanup??=[]}function VM(n,e,t,i){let r=sh(e);r.push(t),n.firstCreatePass&&oh(n).push(i,r.length-1)}var ze={lFrame:y0(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var ff=!1;function HM(){return ze.lFrame.elementDepthCount}function zM(){ze.lFrame.elementDepthCount++}function GM(){ze.lFrame.elementDepthCount--}function u0(){return ze.bindingsEnabled}function WM(){return ze.skipHydrationRootTNode!==null}function jM(n){return ze.skipHydrationRootTNode===n}function $M(){ze.skipHydrationRootTNode=null}function ut(){return ze.lFrame.lView}function In(){return ze.lFrame.tView}function mt(n){return ze.lFrame.contextLView=n,n[Jt]}function gt(n){return ze.lFrame.contextLView=null,n}function ur(){let n=d0();for(;n!==null&&n.type===64;)n=n.parent;return n}function d0(){return ze.lFrame.currentTNode}function qM(){let n=ze.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function Ns(n,e){let t=ze.lFrame;t.currentTNode=n,t.isParent=e}function f0(){return ze.lFrame.isParent}function XM(){ze.lFrame.isParent=!1}function h0(){return ff}function cg(n){let e=ff;return ff=n,e}function Wo(){let n=ze.lFrame,e=n.bindingRootIndex;return e===-1&&(e=n.bindingRootIndex=n.tView.bindingStartIndex),e}function YM(){return ze.lFrame.bindingIndex}function ZM(n){return ze.lFrame.bindingIndex=n}function jo(){return ze.lFrame.bindingIndex++}function ah(n){let e=ze.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function JM(){return ze.lFrame.inI18n}function QM(n,e){let t=ze.lFrame;t.bindingIndex=t.bindingRootIndex=n,hf(e)}function KM(){return ze.lFrame.currentDirectiveIndex}function hf(n){ze.lFrame.currentDirectiveIndex=n}function eE(n){let e=ze.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function p0(){return ze.lFrame.currentQueryIndex}function lh(n){ze.lFrame.currentQueryIndex=n}function tE(n){let e=n[Be];return e.type===2?e.declTNode:e.type===1?n[ai]:null}function m0(n,e,t){if(t&Je.SkipSelf){let r=e,s=n;for(;r=r.parent,r===null&&!(t&Je.Host);)if(r=tE(s),r===null||(s=s[As],r.type&10))break;if(r===null)return!1;e=r,n=s}let i=ze.lFrame=g0();return i.currentTNode=e,i.lView=n,!0}function ch(n){let e=g0(),t=n[Be];ze.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function g0(){let n=ze.lFrame,e=n===null?null:n.child;return e===null?y0(n):e}function y0(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function v0(){let n=ze.lFrame;return ze.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var _0=v0;function uh(){let n=v0();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function nE(n){return(ze.lFrame.contextLView=UM(n,ze.lFrame.contextLView))[Jt]}function Bi(){return ze.lFrame.selectedIndex}function kr(n){ze.lFrame.selectedIndex=n}function x0(){let n=ze.lFrame;return ih(n.tView,n.selectedIndex)}function je(){ze.lFrame.currentNamespace=s0}function M0(){iE()}function iE(){ze.lFrame.currentNamespace=null}function E0(){return ze.lFrame.currentNamespace}var b0=!0;function dh(){return b0}function fh(n){b0=n}function rE(n,e,t){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:s}=e.type.prototype;if(i){let o=AM(e);(t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o)}r&&(t.preOrderHooks??=[]).push(0-n,r),s&&((t.preOrderHooks??=[]).push(n,s),(t.preOrderCheckHooks??=[]).push(n,s))}function S0(n,e){for(let t=e.directiveStart,i=e.directiveEnd;t<i;t++){let s=n.data[t].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:u}=s;o&&(n.contentHooks??=[]).push(-t,o),a&&((n.contentHooks??=[]).push(t,a),(n.contentCheckHooks??=[]).push(t,a)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),u!=null&&(n.destroyHooks??=[]).push(t,u)}}function ml(n,e,t){w0(n,e,3,t)}function gl(n,e,t,i){(n[Ue]&3)===t&&w0(n,e,t,i)}function Xd(n,e){let t=n[Ue];(t&3)===e&&(t&=16383,t+=1,n[Ue]=t)}function w0(n,e,t,i){let r=i!==void 0?n[xs]&65535:0,s=i??-1,o=e.length-1,a=0;for(let l=r;l<o;l++)if(typeof e[l+1]=="number"){if(a=e[l],i!=null&&a>=i)break}else e[l]<0&&(n[xs]+=65536),(a<s||s==-1)&&(sE(n,t,e,l),n[xs]=(n[xs]&4294901760)+l+2),l++}function ug(n,e){Rt(4,n,e);let t=Ye(null);try{e.call(n)}finally{Ye(t),Rt(5,n,e)}}function sE(n,e,t,i){let r=t[i]<0,s=t[i+1],o=r?-t[i]:t[i],a=n[o];r?n[Ue]>>14<n[xs]>>16&&(n[Ue]&3)===e&&(n[Ue]+=16384,ug(a,s)):ug(a,s)}var Es=-1,Po=class{factory;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,i){this.factory=e,this.canSeeViewProviders=t,this.injectImpl=i}};function oE(n){return(n.flags&8)!==0}function aE(n){return(n.flags&16)!==0}function lE(n,e,t){let i=0;for(;i<t.length;){let r=t[i];if(typeof r=="number"){if(r!==0)break;i++;let s=t[i++],o=t[i++],a=t[i++];n.setAttribute(e,o,a,s)}else{let s=r,o=t[++i];uE(s)?n.setProperty(e,s,o):n.setAttribute(e,s,o),i++}}return i}function cE(n){return n===3||n===4||n===6}function uE(n){return n.charCodeAt(0)===64}function hh(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let i=0;i<e.length;i++){let r=e[i];typeof r=="number"?t=r:t===0||(t===-1||t===2?dg(n,t,r,null,e[++i]):dg(n,t,r,null,null))}}return n}function dg(n,e,t,i,r){let s=0,o=n.length;if(e===-1)o=-1;else for(;s<n.length;){let a=n[s++];if(typeof a=="number"){if(a===e){o=-1;break}else if(a>e){o=s-1;break}}}for(;s<n.length;){let a=n[s];if(typeof a=="number")break;if(a===t){r!==null&&(n[s+1]=r);return}s++,r!==null&&s++}o!==-1&&(n.splice(o,0,e),s=o+1),n.splice(s++,0,t),r!==null&&n.splice(s++,0,r)}function T0(n){return n!==Es}function Il(n){return n&32767}function dE(n){return n>>16}function Al(n,e){let t=dE(n),i=e;for(;t>0;)i=i[As],t--;return i}var pf=!0;function fg(n){let e=pf;return pf=n,e}var fE=256,C0=fE-1,D0=5,hE=0,gi={};function pE(n,e,t){let i;typeof t=="string"?i=t.charCodeAt(0)||0:t.hasOwnProperty(To)&&(i=t[To]),i==null&&(i=t[To]=hE++);let r=i&C0,s=1<<r;e.data[n+(r>>D0)]|=s}function I0(n,e){let t=A0(n,e);if(t!==-1)return t;let i=e[Be];i.firstCreatePass&&(n.injectorIndex=e.length,Yd(i.data,n),Yd(e,null),Yd(i.blueprint,null));let r=ph(n,e),s=n.injectorIndex;if(T0(r)){let o=Il(r),a=Al(r,e),l=a[Be].data;for(let c=0;c<8;c++)e[s+c]=a[o+c]|l[o+c]}return e[s+8]=r,s}function Yd(n,e){n.push(0,0,0,0,0,0,0,0,e)}function A0(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function ph(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,i=null,r=e;for(;r!==null;){if(i=F0(r),i===null)return Es;if(t++,r=r[As],i.injectorIndex!==-1)return i.injectorIndex|t<<16}return Es}function mE(n,e,t){pE(n,e,t)}function R0(n,e,t){if(t&Je.Optional||n!==void 0)return n;Jf(e,"NodeInjector")}function N0(n,e,t,i){if(t&Je.Optional&&i===void 0&&(i=null),(t&(Je.Self|Je.Host))===0){let r=n[Ss],s=Gn(void 0);try{return r?r.get(e,i,t&Je.Optional):jg(e,i,t&Je.Optional)}finally{Gn(s)}}return R0(i,e,t)}function P0(n,e,t,i=Je.Default,r){if(n!==null){if(e[Ue]&2048&&!(i&Je.Self)){let o=_E(n,e,t,i,gi);if(o!==gi)return o}let s=L0(n,e,t,i,gi);if(s!==gi)return s}return N0(e,t,i,r)}function L0(n,e,t,i,r){let s=yE(t);if(typeof s=="function"){if(!m0(e,n,i))return i&Je.Host?R0(r,t,i):N0(e,t,i,r);try{let o;if(o=s(i),o==null&&!(i&Je.Optional))Jf(t);else return o}finally{_0()}}else if(typeof s=="number"){let o=null,a=A0(n,e),l=Es,c=i&Je.Host?e[yi][ai]:null;for((a===-1||i&Je.SkipSelf)&&(l=a===-1?ph(n,e):e[a+8],l===Es||!pg(i,!1)?a=-1:(o=e[Be],a=Il(l),e=Al(l,e)));a!==-1;){let u=e[Be];if(hg(s,a,u.data)){let d=gE(a,e,t,o,i,c);if(d!==gi)return d}l=e[a+8],l!==Es&&pg(i,e[Be].data[a+8]===c)&&hg(s,a,e)?(o=u,a=Il(l),e=Al(l,e)):a=-1}}return r}function gE(n,e,t,i,r,s){let o=e[Be],a=o.data[n+8],l=i==null?Go(a)&&pf:i!=o&&(a.type&3)!==0,c=r&Je.Host&&s===a,u=yl(a,o,t,l,c);return u!==null?Rl(e,o,u,a,r):gi}function yl(n,e,t,i,r){let s=n.providerIndexes,o=e.data,a=s&1048575,l=n.directiveStart,c=n.directiveEnd,u=s>>20,d=i?a:a+u,f=r?a+u:c;for(let h=d;h<f;h++){let g=o[h];if(h<l&&t===g||h>=l&&g.type===t)return h}if(r){let h=o[l];if(h&&Br(h)&&h.type===t)return l}return null}function Rl(n,e,t,i,r){let s=n[t],o=e.data;if(s instanceof Po){let a=s;a.resolving&&Gg(tM(o[t]));let l=fg(a.canSeeViewProviders);a.resolving=!0;let c,u=a.injectImpl?Gn(a.injectImpl):null,d=m0(n,i,Je.Default);try{s=n[t]=a.factory(void 0,r,o,n,i),e.firstCreatePass&&t>=i.directiveStart&&rE(t,o[t],e)}finally{u!==null&&Gn(u),fg(l),a.resolving=!1,_0()}}return s}function yE(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=n.hasOwnProperty(To)?n[To]:void 0;return typeof e=="number"?e>=0?e&C0:vE:e}function hg(n,e,t){let i=1<<n;return!!(t[e+(n>>D0)]&i)}function pg(n,e){return!(n&Je.Self)&&!(n&Je.Host&&e)}var Pr=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,i){return P0(this._tNode,this._lView,e,Gl(i),t)}};function vE(){return new Pr(ur(),ut())}function _E(n,e,t,i,r){let s=n,o=e;for(;s!==null&&o!==null&&o[Ue]&2048&&!Dl(o);){let a=L0(s,o,t,i|Je.Self,gi);if(a!==gi)return a;let l=s.parent;if(!l){let c=o[Kg];if(c){let u=c.get(t,gi,i);if(u!==gi)return u}l=F0(o),o=o[As]}s=l}return r}function F0(n){let e=n[Be],t=e.type;return t===2?e.declTNode:t===1?n[ai]:null}function mg(n,e=null,t=null,i){let r=xE(n,e,t,i);return r.resolveInjectorInitializers(),r}function xE(n,e=null,t=null,i,r=new Set){let s=[t||Ln,vM(n)];return i=i||(typeof n=="object"?void 0:Wn(n)),new Ao(s,e||th(),i||null,r)}var Lo=class n{static THROW_IF_NOT_FOUND=Rr;static NULL=new Sl;static create(e,t){if(Array.isArray(e))return mg({name:""},t,e,"");{let i=e.name??"";return mg({name:i},e.parent,e.providers,i)}}static \u0275prov=Bt({token:n,providedIn:"any",factory:()=>Ct(qg)});static __NG_ELEMENT_ID__=-1};var ME=new pt("");ME.__NG_ELEMENT_ID__=n=>{let e=ur();if(e===null)throw new st(204,!1);if(e.type&2)return e.value;if(n&Je.Optional)return null;throw new st(204,!1)};var O0=!1,k0=(()=>{class n{static __NG_ELEMENT_ID__=EE;static __NG_ENV_ID__=t=>t}return n})(),mf=class extends k0{_lView;constructor(e){super(),this._lView=e}onDestroy(e){let t=this._lView;return Rs(t)?(e(),()=>{}):(c0(t,e),()=>BM(t,e))}};function EE(){return new mf(ut())}var Cs=class{},mh=new pt("",{providedIn:"root",factory:()=>!1});var U0=new pt(""),gh=new pt(""),Xl=(()=>{class n{taskId=0;pendingTasks=new Set;get _hasPendingTasks(){return this.hasPendingTasks.value}hasPendingTasks=new Eo(!1);add(){this._hasPendingTasks||this.hasPendingTasks.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.pendingTasks.size===0&&this._hasPendingTasks&&this.hasPendingTasks.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this._hasPendingTasks&&this.hasPendingTasks.next(!1)}static \u0275prov=Bt({token:n,providedIn:"root",factory:()=>new n})}return n})();var gf=class extends ir{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,DM()&&(this.destroyRef=Ze(k0,{optional:!0})??void 0,this.pendingTasks=Ze(Xl,{optional:!0})??void 0)}emit(e){let t=Ye(null);try{super.next(e)}finally{Ye(t)}}subscribe(e,t,i){let r=e,s=t||(()=>null),o=i;if(e&&typeof e=="object"){let l=e;r=l.next?.bind(l),s=l.error?.bind(l),o=l.complete?.bind(l)}this.__isAsync&&(s=this.wrapInTimeout(s),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let a=super.subscribe({next:r,error:s,complete:o});return e instanceof En&&e.add(a),a}wrapInTimeout(e){return t=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},rr=gf;function Nl(...n){}function B0(n){let e,t;function i(){n=Nl;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),i()})),()=>i()}function gg(n){return queueMicrotask(()=>n()),()=>{n=Nl}}var yh="isAngularZone",Pl=yh+"_ID",bE=0,hn=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new rr(!1);onMicrotaskEmpty=new rr(!1);onStable=new rr(!1);onError=new rr(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:s=O0}=e;if(typeof Zone>"u")throw new st(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=s,TE(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(yh)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new st(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new st(909,!1)}run(e,t,i){return this._inner.run(e,t,i)}runTask(e,t,i,r){let s=this._inner,o=s.scheduleEventTask("NgZoneEvent: "+r,e,SE,Nl,Nl);try{return s.runTask(o,t,i)}finally{s.cancelTask(o)}}runGuarded(e,t,i){return this._inner.runGuarded(e,t,i)}runOutsideAngular(e){return this._outer.run(e)}},SE={};function vh(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function wE(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){B0(()=>{n.callbackScheduled=!1,yf(n),n.isCheckStableRunning=!0,vh(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),yf(n)}function TE(n){let e=()=>{wE(n)},t=bE++;n._inner=n._inner.fork({name:"angular",properties:{[yh]:!0,[Pl]:t,[Pl+t]:!0},onInvokeTask:(i,r,s,o,a,l)=>{if(CE(l))return i.invokeTask(s,o,a,l);try{return yg(n),i.invokeTask(s,o,a,l)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),vg(n)}},onInvoke:(i,r,s,o,a,l,c)=>{try{return yg(n),i.invoke(s,o,a,l,c)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!DE(l)&&e(),vg(n)}},onHasTask:(i,r,s,o)=>{i.hasTask(s,o),r===s&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,yf(n),vh(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(i,r,s,o)=>(i.handleError(s,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function yf(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function yg(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function vg(n){n._nesting--,vh(n)}var Ll=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new rr;onMicrotaskEmpty=new rr;onStable=new rr;onError=new rr;run(e,t,i){return e.apply(t,i)}runGuarded(e,t,i){return e.apply(t,i)}runOutsideAngular(e){return e()}runTask(e,t,i,r){return e.apply(t,i)}};function CE(n){return V0(n,"__ignore_ng_zone__")}function DE(n){return V0(n,"__scheduler_tick__")}function V0(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Oi=class{_console=console;handleError(e){this._console.error("ERROR",e)}},IE=new pt("",{providedIn:"root",factory:()=>{let n=Ze(hn),e=Ze(Oi);return t=>n.runOutsideAngular(()=>e.handleError(t))}});function AE(){return Ps(ur(),ut())}function Ps(n,e){return new $o(xi(n,e))}var $o=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=AE}return n})();function RE(n){return n instanceof $o?n.nativeElement:n}function nn(n,e){let t=Rd(n,e?.equal),i=t[mi];return t.set=r=>ol(i,r),t.update=r=>Nd(i,r),t.asReadonly=NE.bind(t),t}function NE(){let n=this[mi];if(n.readonlyFn===void 0){let e=()=>this();e[mi]=n,n.readonlyFn=e}return n.readonlyFn}function PE(){return this._results[Symbol.iterator]()}var vf=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new ir}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let i=fM(e);(this._changesDetected=!dM(this._results,i,t))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=PE};function H0(n){return(n.flags&128)===128}var z0=(function(n){return n[n.OnPush=0]="OnPush",n[n.Default=1]="Default",n})(z0||{}),G0=new Map,LE=0;function FE(){return LE++}function OE(n){G0.set(n[jl],n)}function _f(n){G0.delete(n[jl])}var _g="__ngContext__";function qo(n,e){Nr(e)?(n[_g]=e[jl],OE(e)):n[_g]=e}function W0(n){return $0(n[No])}function j0(n){return $0(n[si])}function $0(n){for(;n!==null&&!Ui(n);)n=n[si];return n}var xf;function q0(n){xf=n}function kE(){if(xf!==void 0)return xf;if(typeof document<"u")return document;throw new st(210,!1)}var _h=new pt("",{providedIn:"root",factory:()=>UE}),UE="ng",xh=new pt(""),Xo=new pt("",{providedIn:"platform",factory:()=>"unknown"});var Mh=new pt("",{providedIn:"root",factory:()=>kE().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var BE="h",VE="b";var X0=!1,HE=new pt("",{providedIn:"root",factory:()=>X0});var Y0=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(Y0||{}),Yl=new pt(""),xg=new Set;function Zl(n){xg.has(n)||(xg.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var zE=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=Bt({token:n,providedIn:"root",factory:()=>new n})}return n})();var GE=(n,e,t,i)=>{};function WE(n,e,t,i){GE(n,e,t,i)}var jE=()=>null;function Z0(n,e,t=!1){return jE(n,e,t)}function J0(n,e){let t=n.contentQueries;if(t!==null){let i=Ye(null);try{for(let r=0;r<t.length;r+=2){let s=t[r],o=t[r+1];if(o!==-1){let a=n.data[o];lh(s),a.contentQueries(2,e[o],o)}}}finally{Ye(i)}}}function Mf(n,e,t){lh(0);let i=Ye(null);try{e(n,t)}finally{Ye(i)}}function Q0(n,e,t){if(t0(e)){let i=Ye(null);try{let r=e.directiveStart,s=e.directiveEnd;for(let o=r;o<s;o++){let a=n.data[o];if(a.contentQueries){let l=t[o];a.contentQueries(1,l,o)}}}finally{Ye(i)}}}var _i=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n})(_i||{});var Ef=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${jx})`}};function K0(n){return n instanceof Ef?n.changingThisBreaksApplicationSecurity:n}function $E(n,e){return n.createText(e)}function qE(n,e,t){n.setValue(e,t)}function ey(n,e,t){return n.createElement(e,t)}function Fl(n,e,t,i,r){n.insertBefore(e,t,i,r)}function ty(n,e,t){n.appendChild(e,t)}function Mg(n,e,t,i,r){i!==null?Fl(n,e,t,i,r):ty(n,e,t)}function XE(n,e,t){n.removeChild(null,e,t)}function YE(n,e,t){n.setAttribute(e,"style",t)}function ZE(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function ny(n,e,t){let{mergedAttrs:i,classes:r,styles:s}=t;i!==null&&lE(n,e,i),r!==null&&ZE(n,e,r),s!==null&&YE(n,e,s)}function JE(n){if(n.toLowerCase().startsWith("on"))throw new st(306,!1)}function iy(n){return n.ownerDocument.defaultView}function QE(n,e,t){let i=n.length;for(;;){let r=n.indexOf(e,t);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let s=e.length;if(r+s===i||n.charCodeAt(r+s)<=32)return r}t=r+1}}var ry="ng-template";function KE(n,e,t,i){let r=0;if(i){for(;r<e.length&&typeof e[r]=="string";r+=2)if(e[r]==="class"&&QE(e[r+1].toLowerCase(),t,0)!==-1)return!0}else if(Eh(n))return!1;if(r=e.indexOf(1,r),r>-1){let s;for(;++r<e.length&&typeof(s=e[r])=="string";)if(s.toLowerCase()===t)return!0}return!1}function Eh(n){return n.type===4&&n.value!==ry}function eb(n,e,t){let i=n.type===4&&!t?ry:n.value;return e===i}function tb(n,e,t){let i=4,r=n.attrs,s=r!==null?rb(r):0,o=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!o&&!ni(i)&&!ni(l))return!1;if(o&&ni(l))continue;o=!1,i=l|i&1;continue}if(!o)if(i&4){if(i=2|i&1,l!==""&&!eb(n,l,t)||l===""&&e.length===1){if(ni(i))return!1;o=!0}}else if(i&8){if(r===null||!KE(n,r,l,t)){if(ni(i))return!1;o=!0}}else{let c=e[++a],u=nb(l,r,Eh(n),t);if(u===-1){if(ni(i))return!1;o=!0;continue}if(c!==""){let d;if(u>s?d="":d=r[u+1].toLowerCase(),i&2&&c!==d){if(ni(i))return!1;o=!0}}}}return ni(i)||o}function ni(n){return(n&1)===0}function nb(n,e,t,i){if(e===null)return-1;let r=0;if(i||!t){let s=!1;for(;r<e.length;){let o=e[r];if(o===n)return r;if(o===3||o===6)s=!0;else if(o===1||o===2){let a=e[++r];for(;typeof a=="string";)a=e[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=s?1:2}return-1}else return sb(e,n)}function ib(n,e,t=!1){for(let i=0;i<e.length;i++)if(tb(n,e[i],t))return!0;return!1}function rb(n){for(let e=0;e<n.length;e++){let t=n[e];if(cE(t))return e}return n.length}function sb(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let i=n[t];if(typeof i=="number")return-1;if(i===e)return t;t++}return-1}function Eg(n,e){return n?":not("+e.trim()+")":e}function ob(n){let e=n[0],t=1,i=2,r="",s=!1;for(;t<n.length;){let o=n[t];if(typeof o=="string")if(i&2){let a=n[++t];r+="["+o+(a.length>0?'="'+a+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!ni(o)&&(e+=Eg(s,r),r=""),i=o,s=s||!ni(i);t++}return r!==""&&(e+=Eg(s,r)),e}function ab(n){return n.map(ob).join(",")}function lb(n){let e=[],t=[],i=1,r=2;for(;i<n.length;){let s=n[i];if(typeof s=="string")r===2?s!==""&&e.push(s,n[++i]):r===8&&t.push(s);else{if(!ni(r))break;r=s}i++}return t.length&&e.push(1,...t),e}var On={};function bh(n,e,t,i,r,s,o,a,l,c,u){let d=Fn+i,f=d+r,h=cb(d,f),g=typeof c=="function"?c():c;return h[Be]={type:n,blueprint:h,template:t,queries:null,viewQuery:a,declTNode:e,data:h.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:f,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof s=="function"?s():s,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:l,consts:g,incompleteFirstPass:!1,ssrId:u}}function cb(n,e){let t=[];for(let i=0;i<e;i++)t.push(i<n?null:On);return t}function ub(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=bh(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function Sh(n,e,t,i,r,s,o,a,l,c,u){let d=e.blueprint.slice();return d[ki]=r,d[Ue]=i|4|128|8|64|1024,(c!==null||n&&n[Ue]&2048)&&(d[Ue]|=2048),a0(d),d[pn]=d[As]=n,d[Jt]=t,d[ar]=o||n&&n[ar],d[ln]=a||n&&n[ln],d[Ss]=l||n&&n[Ss]||null,d[ai]=s,d[jl]=FE(),d[Ro]=u,d[Kg]=c,d[yi]=e.type==2?n[yi]:d,d}function db(n,e,t){let i=xi(e,n),r=ub(t),s=n[ar].rendererFactory,o=wh(n,Sh(n,r,null,sy(t),i,e,null,s.createRenderer(i,t),null,null,null));return n[e.index]=o}function sy(n){let e=16;return n.signals?e=4096:n.onPush&&(e=64),e}function oy(n,e,t,i){if(t===0)return-1;let r=e.length;for(let s=0;s<t;s++)e.push(i),n.blueprint.push(i),n.data.push(null);return r}function wh(n,e){return n[No]?n[ag][si]=e:n[No]=e,n[ag]=e,e}function U(n=1){ay(In(),ut(),Bi()+n,!1)}function ay(n,e,t,i){if(!i)if((e[Ue]&3)===3){let s=n.preOrderCheckHooks;s!==null&&ml(e,s,t)}else{let s=n.preOrderHooks;s!==null&&gl(e,s,0,t)}kr(t)}var Jl=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(Jl||{});function bf(n,e,t,i){let r=Ye(null);try{let[s,o,a]=n.inputs[t],l=null;(o&Jl.SignalBased)!==0&&(l=e[s][mi]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):a!==null&&(i=a.call(e,i)),n.setInput!==null?n.setInput(e,l,i,t,s):n0(e,l,s,i)}finally{Ye(r)}}function ly(n,e,t,i,r){let s=Bi(),o=i&2;try{kr(-1),o&&e.length>Fn&&ay(n,e,Fn,!1),Rt(o?2:0,r),t(i,r)}finally{kr(s),Rt(o?3:1,r)}}function Th(n,e,t){vb(n,e,t),(t.flags&64)===64&&_b(n,e,t)}function cy(n,e,t=xi){let i=e.localNames;if(i!==null){let r=e.index+1;for(let s=0;s<i.length;s+=2){let o=i[s+1],a=o===-1?t(e,n):n[o];n[r++]=a}}}function fb(n,e,t,i){let s=i.get(HE,X0)||t===_i.ShadowDom,o=n.selectRootElement(e,s);if(o?.tagName?.toLowerCase()==="script")throw new st(905,!1);return hb(o),o}function hb(n){pb(n)}var pb=()=>null;function mb(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function gb(n,e,t,i,r,s,o,a){if(!a&&Ch(e,n,t,i,r)){Go(e)&&yb(t,e.index);return}if(e.type&3){let l=xi(e,t);i=mb(i),r=o!=null?o(r,e.value||"",i):r,s.setProperty(l,i,r)}else e.type&12}function yb(n,e){let t=lr(e,n);t[Ue]&16||(t[Ue]|=64)}function vb(n,e,t){let i=t.directiveStart,r=t.directiveEnd;Go(t)&&db(e,t,n.data[i+t.componentOffset]),n.firstCreatePass||I0(t,e);let s=t.initialInputs;for(let o=i;o<r;o++){let a=n.data[o],l=Rl(e,n,o,t);if(qo(l,e),s!==null&&bb(e,o-i,l,a,t,s),Br(a)){let c=lr(t.index,e);c[Jt]=Rl(e,n,o,t)}}}function _b(n,e,t){let i=t.directiveStart,r=t.directiveEnd,s=t.index,o=KM();try{kr(s);for(let a=i;a<r;a++){let l=n.data[a],c=e[a];hf(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&xb(l,c)}}finally{kr(-1),hf(o)}}function xb(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function uy(n,e){let t=n.directiveRegistry,i=null;if(t)for(let r=0;r<t.length;r++){let s=t[r];ib(e,s.selectors,!1)&&(i??=[],Br(s)?i.unshift(s):i.push(s))}return i}function Mb(n,e,t,i,r,s){e[Be].firstUpdatePass&&JE(t);let o=xi(n,e);Eb(e[ln],o,s,n.value,t,i,r)}function Eb(n,e,t,i,r,s,o){if(s==null)n.removeAttribute(e,r,t);else{let a=o==null?Co(s):o(s,i||"",r);n.setAttribute(e,r,a,t)}}function bb(n,e,t,i,r,s){let o=s[e];if(o!==null)for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];bf(i,t,l,c)}}function Sb(n,e){let t=n[Ss],i=t?t.get(Oi,null):null;i&&i.handleError(e)}function Ch(n,e,t,i,r){let s=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],a=!1;if(o)for(let l=0;l<o.length;l+=2){let c=o[l],u=o[l+1],d=e.data[c];bf(d,t[c],u,r),a=!0}if(s)for(let l of s){let c=t[l],u=e.data[l];bf(u,c,i,r),a=!0}return a}function wb(n,e){let t=lr(e,n),i=t[Be];Tb(i,t);let r=t[ki];r!==null&&t[Ro]===null&&(t[Ro]=Z0(r,t[Ss])),Rt(18),Dh(i,t,t[Jt]),Rt(19,t[Jt])}function Tb(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function Dh(n,e,t){ch(e);try{let i=n.viewQuery;i!==null&&Mf(1,i,t);let r=n.template;r!==null&&ly(n,e,r,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[Fi]?.finishViewCreation(n),n.staticContentQueries&&J0(n,e),n.staticViewQueries&&Mf(2,n.viewQuery,t);let s=n.components;s!==null&&Cb(e,s)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{e[Ue]&=-5,uh()}}function Cb(n,e){for(let t=0;t<e.length;t++)wb(n,e[t])}function Ql(n,e,t,i){let r=Ye(null);try{let s=e.tView,a=n[Ue]&4096?4096:16,l=Sh(n,s,t,a,null,e,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=n[e.index];l[Lr]=c;let u=n[Fi];return u!==null&&(l[Fi]=u.createEmbeddedView(s)),Dh(s,l,t),l}finally{Ye(r)}}function Fo(n,e){return!e||e.firstChild===null||H0(n)}var Db;function Ih(n,e){return Db(n,e)}var cr=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(cr||{});function dy(n){return(n.flags&32)===32}function Ms(n,e,t,i,r){if(i!=null){let s,o=!1;Ui(i)?s=i:Nr(i)&&(o=!0,i=i[ki]);let a=vi(i);n===0&&t!==null?r==null?ty(e,t,a):Fl(e,t,a,r||null,!0):n===1&&t!==null?Fl(e,t,a,r||null,!0):n===2?XE(e,a,o):n===3&&e.destroyNode(a),s!=null&&Vb(e,n,s,t,r)}}function Ib(n,e){fy(n,e),e[ki]=null,e[ai]=null}function Ab(n,e,t,i,r,s){i[ki]=r,i[ai]=e,ec(n,i,t,1,r,s)}function fy(n,e){e[ar].changeDetectionScheduler?.notify(9),ec(n,e,e[ln],2,null,null)}function Rb(n){let e=n[No];if(!e)return Zd(n[Be],n);for(;e;){let t=null;if(Nr(e))t=e[No];else{let i=e[fn];i&&(t=i)}if(!t){for(;e&&!e[si]&&e!==n;)Nr(e)&&Zd(e[Be],e),e=e[pn];e===null&&(e=n),Nr(e)&&Zd(e[Be],e),t=e&&e[si]}e=t}}function Ah(n,e){let t=n[ws],i=t.indexOf(e);t.splice(i,1)}function Kl(n,e){if(Rs(e))return;let t=e[ln];t.destroyNode&&ec(n,e,t,3,null,null),Rb(e)}function Zd(n,e){if(Rs(e))return;let t=Ye(null);try{e[Ue]&=-129,e[Ue]|=256,e[jn]&&Dd(e[jn]),Pb(n,e),Nb(n,e),e[Be].type===1&&e[ln].destroy();let i=e[Lr];if(i!==null&&Ui(e[pn])){i!==e[pn]&&Ah(i,e);let r=e[Fi];r!==null&&r.detachView(n)}_f(e)}finally{Ye(t)}}function Nb(n,e){let t=n.cleanup,i=e[wl];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]=="string"){let a=t[o+3];a>=0?i[a]():i[-a].unsubscribe(),o+=2}else{let a=i[t[o+1]];t[o].call(a)}i!==null&&(e[wl]=null);let r=e[sr];if(r!==null){e[sr]=null;for(let o=0;o<r.length;o++){let a=r[o];a()}}let s=e[Tl];if(s!==null){e[Tl]=null;for(let o of s)o.destroy()}}function Pb(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let i=0;i<t.length;i+=2){let r=e[t[i]];if(!(r instanceof Po)){let s=t[i+1];if(Array.isArray(s))for(let o=0;o<s.length;o+=2){let a=r[s[o]],l=s[o+1];Rt(4,a,l);try{l.call(a)}finally{Rt(5,a,l)}}else{Rt(4,r,s);try{s.call(r)}finally{Rt(5,r,s)}}}}}function Lb(n,e,t){return Fb(n,e.parent,t)}function Fb(n,e,t){let i=e;for(;i!==null&&i.type&168;)e=i,i=e.parent;if(i===null)return t[ki];if(Go(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===_i.None||r===_i.Emulated)return null}return xi(i,t)}function Ob(n,e,t){return Ub(n,e,t)}function kb(n,e,t){return n.type&40?xi(n,t):null}var Ub=kb,bg;function Rh(n,e,t,i){let r=Lb(n,i,e),s=e[ln],o=i.parent||e[ai],a=Ob(o,i,e);if(r!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)Mg(s,r,t[l],a,!1);else Mg(s,r,t,a,!1);bg!==void 0&&bg(s,i,e,t,r)}function wo(n,e){if(e!==null){let t=e.type;if(t&3)return xi(e,n);if(t&4)return Sf(-1,n[e.index]);if(t&8){let i=e.child;if(i!==null)return wo(n,i);{let r=n[e.index];return Ui(r)?Sf(-1,r):vi(r)}}else{if(t&128)return wo(n,e.next);if(t&32)return Ih(e,n)()||vi(n[e.index]);{let i=hy(n,e);if(i!==null){if(Array.isArray(i))return i[0];let r=Or(n[yi]);return wo(r,i)}else return wo(n,e.next)}}}return null}function hy(n,e){if(e!==null){let i=n[yi][ai],r=e.projection;return i.projection[r]}return null}function Sf(n,e){let t=fn+n+1;if(t<e.length){let i=e[t],r=i[Be].firstChild;if(r!==null)return wo(i,r)}return e[Fr]}function Nh(n,e,t,i,r,s,o){for(;t!=null;){if(t.type===128){t=t.next;continue}let a=i[t.index],l=t.type;if(o&&e===0&&(a&&qo(vi(a),i),t.flags|=2),!dy(t))if(l&8)Nh(n,e,t.child,i,r,s,!1),Ms(e,n,r,a,s);else if(l&32){let c=Ih(t,i),u;for(;u=c();)Ms(e,n,r,u,s);Ms(e,n,r,a,s)}else l&16?Bb(n,e,i,t,r,s):Ms(e,n,r,a,s);t=o?t.projectionNext:t.next}}function ec(n,e,t,i,r,s){Nh(t,i,n.firstChild,e,r,s,!1)}function Bb(n,e,t,i,r,s){let o=t[yi],l=o[ai].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let u=l[c];Ms(e,n,r,u,s)}else{let c=l,u=o[pn];H0(i)&&(c.flags|=128),Nh(n,e,c,u,r,s,!0)}}function Vb(n,e,t,i,r){let s=t[Fr],o=vi(t);s!==o&&Ms(e,n,i,s,r);for(let a=fn;a<t.length;a++){let l=t[a];ec(l[Be],l,n,e,i,s)}}function Hb(n,e,t,i,r){if(e)r?n.addClass(t,i):n.removeClass(t,i);else{let s=i.indexOf("-")===-1?void 0:cr.DashCase;r==null?n.removeStyle(t,i,s):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),s|=cr.Important),n.setStyle(t,i,r,s))}}function Ol(n,e,t,i,r=!1){for(;t!==null;){if(t.type===128){t=r?t.projectionNext:t.next;continue}let s=e[t.index];s!==null&&i.push(vi(s)),Ui(s)&&zb(s,i);let o=t.type;if(o&8)Ol(n,e,t.child,i);else if(o&32){let a=Ih(t,e),l;for(;l=a();)i.push(l)}else if(o&16){let a=hy(e,t);if(Array.isArray(a))i.push(...a);else{let l=Or(e[yi]);Ol(l[Be],l,a,i,!0)}}t=r?t.projectionNext:t.next}return i}function zb(n,e){for(let t=fn;t<n.length;t++){let i=n[t],r=i[Be].firstChild;r!==null&&Ol(i[Be],i,r,e)}n[Fr]!==n[ki]&&e.push(n[Fr])}function py(n){if(n[qd]!==null){for(let e of n[qd])e.impl.addSequence(e);n[qd].length=0}}var my=[];function Gb(n){return n[jn]??Wb(n)}function Wb(n){let e=my.pop()??Object.create($b);return e.lView=n,e}function jb(n){n.lView[jn]!==n&&(n.lView=null,my.push(n))}var $b=Mn(Yt({},_o),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{ql(n.lView)},consumerOnSignalRead(){this.lView[jn]=this}});function qb(n){let e=n[jn]??Object.create(Xb);return e.lView=n,e}var Xb=Mn(Yt({},_o),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=Or(n.lView);for(;e&&!gy(e[Be]);)e=Or(e);e&&l0(e)},consumerOnSignalRead(){this.lView[jn]=this}});function gy(n){return n.type!==2}function yy(n){if(n[Tl]===null)return;let e=!0;for(;e;){let t=!1;for(let i of n[Tl])i.dirty&&(t=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));e=t&&!!(n[Ue]&8192)}}var Yb=100;function vy(n,e=!0,t=0){let r=n[ar].rendererFactory,s=!1;s||r.begin?.();try{Zb(n,t)}catch(o){throw e&&Sb(n,o),o}finally{s||r.end?.()}}function Zb(n,e){let t=h0();try{cg(!0),wf(n,e);let i=0;for(;$l(n);){if(i===Yb)throw new st(103,!1);i++,wf(n,1)}}finally{cg(t)}}function Jb(n,e,t,i){if(Rs(e))return;let r=e[Ue],s=!1,o=!1;ch(e);let a=!0,l=null,c=null;s||(gy(n)?(c=Gb(e),l=il(c)):Ed()===null?(a=!1,c=qb(e),l=il(c)):e[jn]&&(Dd(e[jn]),e[jn]=null));try{a0(e),ZM(n.bindingStartIndex),t!==null&&ly(n,e,t,2,i);let u=(r&3)===3;if(!s)if(u){let h=n.preOrderCheckHooks;h!==null&&ml(e,h,null)}else{let h=n.preOrderHooks;h!==null&&gl(e,h,0,null),Xd(e,0)}if(o||Qb(e),yy(e),_y(e,0),n.contentQueries!==null&&J0(n,e),!s)if(u){let h=n.contentCheckHooks;h!==null&&ml(e,h)}else{let h=n.contentHooks;h!==null&&gl(e,h,1),Xd(e,1)}eS(n,e);let d=n.components;d!==null&&My(e,d,0);let f=n.viewQuery;if(f!==null&&Mf(2,f,i),!s)if(u){let h=n.viewCheckHooks;h!==null&&ml(e,h)}else{let h=n.viewHooks;h!==null&&gl(e,h,2),Xd(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[$d]){for(let h of e[$d])h();e[$d]=null}s||(py(e),e[Ue]&=-73)}catch(u){throw s||ql(e),u}finally{c!==null&&(Td(c,l),a&&jb(c)),uh()}}function _y(n,e){for(let t=W0(n);t!==null;t=j0(t))for(let i=fn;i<t.length;i++){let r=t[i];xy(r,e)}}function Qb(n){for(let e=W0(n);e!==null;e=j0(e)){if(!(e[Ue]&2))continue;let t=e[ws];for(let i=0;i<t.length;i++){let r=t[i];l0(r)}}}function Kb(n,e,t){Rt(18);let i=lr(e,n);xy(i,t),Rt(19,i[Jt])}function xy(n,e){rh(n)&&wf(n,e)}function wf(n,e){let i=n[Be],r=n[Ue],s=n[jn],o=!!(e===0&&r&16);if(o||=!!(r&64&&e===0),o||=!!(r&1024),o||=!!(s?.dirty&&Cd(s)),o||=!1,s&&(s.dirty=!1),n[Ue]&=-9217,o)Jb(i,n,i.template,n[Jt]);else if(r&8192){yy(n),_y(n,1);let a=i.components;a!==null&&My(n,a,1),py(n)}}function My(n,e,t){for(let i=0;i<e.length;i++)Kb(n,e[i],t)}function eS(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let i=0;i<t.length;i++){let r=t[i];if(r<0)kr(~r);else{let s=r,o=t[++i],a=t[++i];QM(o,s);let l=e[s];Rt(24,l),a(2,l),Rt(25,l)}}}finally{kr(-1)}}function Ph(n,e){let t=h0()?64:1088;for(n[ar].changeDetectionScheduler?.notify(e);n;){n[Ue]|=t;let i=Or(n);if(Dl(n)&&!i)return n;n=i}return null}function Ey(n,e,t,i){return[n,!0,0,e,null,i,null,t,null,null]}function by(n,e){let t=fn+e;if(t<n.length)return n[t]}function tc(n,e,t,i=!0){let r=e[Be];if(tS(r,e,n,t),i){let o=Sf(t,n),a=e[ln],l=a.parentNode(n[Fr]);l!==null&&Ab(r,n[ai],a,e,l,o)}let s=e[Ro];s!==null&&s.firstChild!==null&&(s.firstChild=null)}function Sy(n,e){let t=Oo(n,e);return t!==void 0&&Kl(t[Be],t),t}function Oo(n,e){if(n.length<=fn)return;let t=fn+e,i=n[t];if(i){let r=i[Lr];r!==null&&r!==n&&Ah(r,i),e>0&&(n[t-1][si]=i[si]);let s=El(n,fn+e);Ib(i[Be],i);let o=s[Fi];o!==null&&o.detachView(s[Be]),i[pn]=null,i[si]=null,i[Ue]&=-129}return i}function tS(n,e,t,i){let r=fn+i,s=t.length;i>0&&(t[r-1][si]=e),i<s-fn?(e[si]=t[r],$g(t,fn+i,e)):(t.push(e),e[si]=null),e[pn]=t;let o=e[Lr];o!==null&&t!==o&&wy(o,e);let a=e[Fi];a!==null&&a.insertView(n),df(e),e[Ue]|=128}function wy(n,e){let t=n[ws],i=e[pn];if(Nr(i))n[Ue]|=2;else{let r=i[pn][yi];e[yi]!==r&&(n[Ue]|=2)}t===null?n[ws]=[e]:t.push(e)}var Lh=class{_lView;_cdRefInjectingView;notifyErrorHandler;_appRef=null;_attachedToViewContainer=!1;get rootNodes(){let e=this._lView,t=e[Be];return Ol(t,e,t.firstChild,[])}constructor(e,t,i=!0){this._lView=e,this._cdRefInjectingView=t,this.notifyErrorHandler=i}get context(){return this._lView[Jt]}set context(e){this._lView[Jt]=e}get destroyed(){return Rs(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[pn];if(Ui(e)){let t=e[Cl],i=t?t.indexOf(this):-1;i>-1&&(Oo(e,i),El(t,i))}this._attachedToViewContainer=!1}Kl(this._lView[Be],this._lView)}onDestroy(e){c0(this._lView,e)}markForCheck(){Ph(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Ue]&=-129}reattach(){df(this._lView),this._lView[Ue]|=128}detectChanges(){this._lView[Ue]|=1024,vy(this._lView,this.notifyErrorHandler)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new st(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=Dl(this._lView),t=this._lView[Lr];t!==null&&!e&&Ah(t,this._lView),fy(this._lView[Be],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new st(902,!1);this._appRef=e;let t=Dl(this._lView),i=this._lView[Lr];i!==null&&!t&&wy(i,this._lView),df(this._lView)}};var ko=(()=>{class n{static __NG_ELEMENT_ID__=rS}return n})(),nS=ko,iS=class extends nS{_declarationLView;_declarationTContainer;elementRef;constructor(e,t,i){super(),this._declarationLView=e,this._declarationTContainer=t,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,t){return this.createEmbeddedViewImpl(e,t)}createEmbeddedViewImpl(e,t,i){let r=Ql(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:t,dehydratedView:i});return new Lh(r)}};function rS(){return Fh(ur(),ut())}function Fh(n,e){return n.type&4?new iS(e,n,Ps(n,e)):null}function nc(n,e,t,i,r){let s=n.data[e];if(s===null)s=sS(n,e,t,i,r),JM()&&(s.flags|=32);else if(s.type&64){s.type=t,s.value=i,s.attrs=r;let o=qM();s.injectorIndex=o===null?-1:o.injectorIndex}return Ns(s,!0),s}function sS(n,e,t,i,r){let s=d0(),o=f0(),a=o?s:s&&s.parent,l=n.data[e]=aS(n,a,t,e,i,r);return oS(n,l,s,o),l}function oS(n,e,t,i){n.firstChild===null&&(n.firstChild=e),t!==null&&(i?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function aS(n,e,t,i,r,s){let o=e?e.injectorIndex:-1,a=0;return WM()&&(a|=128),{type:t,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,namespace:E0(),attrs:s,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var OP=new RegExp(`^(\\d+)*(${VE}|${BE})*(.*)`);var lS=()=>null;function Uo(n,e){return lS(n,e)}var cS=class{},Ty=class{},Tf=class{resolveComponentFactory(e){throw Error(`No component factory found for ${Wn(e)}.`)}},Oh=class{static NULL=new Tf},Ds=class{};var uS=(()=>{class n{static \u0275prov=Bt({token:n,providedIn:"root",factory:()=>null})}return n})();var Jd={},Cf=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,i){i=Gl(i);let r=this.injector.get(e,Jd,i);return r!==Jd||t===Jd?r:this.parentInjector.get(e,t,i)}};function Sg(n,e,t){let i=t?n.styles:null,r=t?n.classes:null,s=0;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];if(typeof a=="number")s=a;else if(s==1)r=nf(r,a);else if(s==2){let l=a,c=e[++o];i=nf(i,l+": "+c+";")}}t?n.styles=i:n.stylesWithoutHost=i,t?n.classes=r:n.classesWithoutHost=r}function Cy(n,e=Je.Default){let t=ut();if(t===null)return Ct(n,e);let i=ur();return P0(i,t,ri(n),e)}function Dy(n,e,t,i,r){let s=i===null?null:{"":-1},o=r(n,t);if(o!==null){let a,l=null,c=null,u=fS(o);u===null?a=o:[a,l,c]=u,mS(n,e,t,a,s,l,c)}s!==null&&i!==null&&dS(t,i,s)}function dS(n,e,t){let i=n.localNames=[];for(let r=0;r<e.length;r+=2){let s=t[e[r+1]];if(s==null)throw new st(-301,!1);i.push(e[r],s)}}function fS(n){let e=null,t=!1;for(let o=0;o<n.length;o++){let a=n[o];if(o===0&&Br(a)&&(e=a),a.findHostDirectiveDefs!==null){t=!0;break}}if(!t)return null;let i=null,r=null,s=null;for(let o of n)o.findHostDirectiveDefs!==null&&(i??=[],r??=new Map,s??=new Map,hS(o,i,s,r)),o===e&&(i??=[],i.push(o));return i!==null?(i.push(...e===null?n:n.slice(1)),[i,r,s]):null}function hS(n,e,t,i){let r=e.length;n.findHostDirectiveDefs(n,e,i),t.set(n,[r,e.length-1])}function pS(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function mS(n,e,t,i,r,s,o){let a=i.length,l=!1;for(let f=0;f<a;f++){let h=i[f];!l&&Br(h)&&(l=!0,pS(n,t,f)),mE(I0(t,e),n,h.type)}MS(t,n.data.length,a);for(let f=0;f<a;f++){let h=i[f];h.providersResolver&&h.providersResolver(h)}let c=!1,u=!1,d=oy(n,e,a,null);a>0&&(t.directiveToIndex=new Map);for(let f=0;f<a;f++){let h=i[f];if(t.mergedAttrs=hh(t.mergedAttrs,h.hostAttrs),yS(n,t,e,d,h),xS(d,h,r),o!==null&&o.has(h)){let[y,m]=o.get(h);t.directiveToIndex.set(h.type,[d,y+t.directiveStart,m+t.directiveStart])}else(s===null||!s.has(h))&&t.directiveToIndex.set(h.type,d);h.contentQueries!==null&&(t.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(t.flags|=64);let g=h.type.prototype;!c&&(g.ngOnChanges||g.ngOnInit||g.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!u&&(g.ngOnChanges||g.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),u=!0),d++}gS(n,t,s)}function gS(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++){let r=n.data[i];if(t===null||!t.has(r))wg(0,e,r,i),wg(1,e,r,i),Cg(e,i,!1);else{let s=t.get(r);Tg(0,e,s,i),Tg(1,e,s,i),Cg(e,i,!0)}}}function wg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o;n===0?o=e.inputs??={}:o=e.outputs??={},o[s]??=[],o[s].push(i),Iy(e,s)}}function Tg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o=r[s],a;n===0?a=e.hostDirectiveInputs??={}:a=e.hostDirectiveOutputs??={},a[o]??=[],a[o].push(i,s),Iy(e,o)}}function Iy(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function Cg(n,e,t){let{attrs:i,inputs:r,hostDirectiveInputs:s}=n;if(i===null||!t&&r===null||t&&s===null||Eh(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,a=0;for(;a<i.length;){let l=i[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!t&&r.hasOwnProperty(l)){let c=r[l];for(let u of c)if(u===e){o??=[],o.push(l,i[a+1]);break}}else if(t&&s.hasOwnProperty(l)){let c=s[l];for(let u=0;u<c.length;u+=2)if(c[u]===e){o??=[],o.push(c[u+1],i[a+1]);break}}a+=2}n.initialInputs??=[],n.initialInputs.push(o)}function yS(n,e,t,i,r){n.data[i]=r;let s=r.factory||(r.factory=Do(r.type,!0)),o=new Po(s,Br(r),Cy);n.blueprint[i]=o,t[i]=o,vS(n,e,i,oy(n,t,r.hostVars,On),r)}function vS(n,e,t,i,r){let s=r.hostBindings;if(s){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let a=~e.index;_S(o)!=a&&o.push(a),o.push(t,i,s)}}function _S(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function xS(n,e,t){if(t){if(e.exportAs)for(let i=0;i<e.exportAs.length;i++)t[e.exportAs[i]]=n;Br(e)&&(t[""]=n)}}function MS(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function Ay(n,e,t,i,r,s,o,a){let l=e.consts,c=Ts(l,o),u=nc(e,n,2,i,c);return s&&Dy(e,t,u,Ts(l,a),r),u.mergedAttrs=hh(u.mergedAttrs,u.attrs),u.attrs!==null&&Sg(u,u.attrs,!1),u.mergedAttrs!==null&&Sg(u,u.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,u),u}function Ry(n,e){S0(n,e),t0(e)&&n.queries.elementEnd(e)}var Df=class extends Oh{ngModule;constructor(e){super(),this.ngModule=e}resolveComponentFactory(e){let t=Io(e);return new kl(t,this.ngModule)}};function ES(n){return Object.keys(n).map(e=>{let[t,i,r]=n[e],s={propName:t,templateName:e,isSignal:(i&Jl.SignalBased)!==0};return r&&(s.transform=r),s})}function bS(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function SS(n,e,t){let i=e instanceof or?e:e?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new Cf(t,i):t}function wS(n){let e=n.get(Ds,null);if(e===null)throw new st(407,!1);let t=n.get(uS,null),i=n.get(Cs,null);return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:i}}function TS(n,e){let t=(n.selectors[0][0]||"div").toLowerCase();return ey(e,t,t==="svg"?s0:t==="math"?LM:null)}var kl=class extends Ty{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=ES(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=bS(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){super(),this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=ab(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,i,r){Rt(22);let s=Ye(null);try{let o=this.componentDef,a=i?["ng-version","19.2.25"]:lb(this.componentDef.selectors[0]),l=bh(0,null,null,1,0,null,null,null,null,[a],null),c=SS(o,r||this.ngModule,e),u=wS(c),d=u.rendererFactory.createRenderer(null,o),f=i?fb(d,i,o.encapsulation,c):TS(o,d),h=Sh(null,l,null,512|sy(o),null,null,u,d,c,null,Z0(f,c,!0));h[Fn]=f,ch(h);let g=null;try{let y=Ay(Fn,l,h,"#host",()=>[this.componentDef],!0,0);f&&(ny(d,f,y),qo(f,h)),Th(l,h,y),Q0(l,y,h),Ry(l,y),t!==void 0&&CS(y,this.ngContentSelectors,t),g=lr(y.index,h),h[Jt]=g[Jt],Dh(l,h,null)}catch(y){throw g!==null&&_f(g),_f(h),y}finally{Rt(23),uh()}return new If(this.componentType,h)}finally{Ye(s)}}},If=class extends cS{_rootLView;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t){super(),this._rootLView=t,this._tNode=ih(t[Be],Fn),this.location=Ps(this._tNode,t),this.instance=lr(this._tNode.index,t)[Jt],this.hostView=this.changeDetectorRef=new Lh(t,void 0,!1),this.componentType=e}setInput(e,t){let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let r=this._rootLView,s=Ch(i,r[Be],r,e,t);this.previousInputValues.set(e,t);let o=lr(i.index,r);Ph(o,1)}get injector(){return new Pr(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function CS(n,e,t){let i=n.projection=[];for(let r=0;r<e.length;r++){let s=t[r];i.push(s!=null&&s.length?Array.from(s):null)}}var ic=(()=>{class n{static __NG_ELEMENT_ID__=DS}return n})();function DS(){let n=ur();return Py(n,ut())}var IS=ic,Ny=class extends IS{_lContainer;_hostTNode;_hostLView;constructor(e,t,i){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=i}get element(){return Ps(this._hostTNode,this._hostLView)}get injector(){return new Pr(this._hostTNode,this._hostLView)}get parentInjector(){let e=ph(this._hostTNode,this._hostLView);if(T0(e)){let t=Al(e,this._hostLView),i=Il(e),r=t[Be].data[i+8];return new Pr(r,t)}else return new Pr(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=Dg(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-fn}createEmbeddedView(e,t,i){let r,s;typeof i=="number"?r=i:i!=null&&(r=i.index,s=i.injector);let o=Uo(this._lContainer,e.ssrId),a=e.createEmbeddedViewImpl(t||{},s,o);return this.insertImpl(a,r,Fo(this._hostTNode,o)),a}createComponent(e,t,i,r,s){let o=e&&!IM(e),a;if(o)a=t;else{let g=t||{};a=g.index,i=g.injector,r=g.projectableNodes,s=g.environmentInjector||g.ngModuleRef}let l=o?e:new kl(Io(e)),c=i||this.parentInjector;if(!s&&l.ngModule==null){let y=(o?c:this.parentInjector).get(or,null);y&&(s=y)}let u=Io(l.componentType??{}),d=Uo(this._lContainer,u?.id??null),f=d?.firstChild??null,h=l.create(c,r,f,s);return this.insertImpl(h.hostView,a,Fo(this._hostTNode,d)),h}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,i){let r=e._lView;if(kM(r)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=r[pn],c=new Ny(l,l[ai],l[pn]);c.detach(c.indexOf(e))}}let s=this._adjustIndex(t),o=this._lContainer;return tc(o,r,s,i),e.attachToViewContainerRef(),$g(Qd(o),s,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=Dg(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),i=Oo(this._lContainer,t);i&&(El(Qd(this._lContainer),t),Kl(i[Be],i))}detach(e){let t=this._adjustIndex(e,-1),i=Oo(this._lContainer,t);return i&&El(Qd(this._lContainer),t)!=null?new Lh(i):null}_adjustIndex(e,t=0){return e??this.length+t}};function Dg(n){return n[Cl]}function Qd(n){return n[Cl]||(n[Cl]=[])}function Py(n,e){let t,i=e[n.index];return Ui(i)?t=i:(t=Ey(i,e,null,n),e[n.index]=t,wh(e,t)),RS(t,e,n,i),new Ny(t,n,e)}function AS(n,e){let t=n[ln],i=t.createComment(""),r=xi(e,n),s=t.parentNode(r);return Fl(t,s,i,t.nextSibling(r),!1),i}var RS=LS,NS=()=>!1;function PS(n,e,t){return NS(n,e,t)}function LS(n,e,t,i){if(n[Fr])return;let r;t.type&8?r=vi(i):r=AS(e,t),n[Fr]=r}var Af=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},Rf=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let i=e.contentQueries!==null?e.contentQueries[0]:t.length,r=[];for(let s=0;s<i;s++){let o=t.getByIndex(s),a=this.queries[o.indexInDeclarationView];r.push(a.clone())}return new n(r)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)kh(e,t).matches!==null&&this.queries[t].setDirty()}},Nf=class{flags;read;predicate;constructor(e,t,i=null){this.flags=t,this.read=i,typeof e=="string"?this.predicate=zS(e):this.predicate=e}},Pf=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let i=0;i<this.length;i++){let r=t!==null?t.length:0,s=this.getByIndex(i).embeddedTView(e,r);s&&(s.indexInDeclarationView=i,t!==null?t.push(s):t=[s])}return t!==null?new n(t):null}template(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Lf=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,i=e.parent;for(;i!==null&&i.type&8&&i.index!==t;)i=i.parent;return t===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let s=i[r];this.matchTNodeWithReadOption(e,t,FS(t,s)),this.matchTNodeWithReadOption(e,t,yl(t,e,s,!1,!1))}else i===ko?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,yl(t,e,i,!1,!1))}matchTNodeWithReadOption(e,t,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===$o||r===ic||r===ko&&t.type&4)this.addMatch(t.index,-2);else{let s=yl(t,e,r,!1,!1);s!==null&&this.addMatch(t.index,s)}else this.addMatch(t.index,i)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function FS(n,e){let t=n.localNames;if(t!==null){for(let i=0;i<t.length;i+=2)if(t[i]===e)return t[i+1]}return null}function OS(n,e){return n.type&11?Ps(n,e):n.type&4?Fh(n,e):null}function kS(n,e,t,i){return t===-1?OS(e,n):t===-2?US(n,e,i):Rl(n,n[Be],t,e)}function US(n,e,t){if(t===$o)return Ps(e,n);if(t===ko)return Fh(e,n);if(t===ic)return Py(e,n)}function Ly(n,e,t,i){let r=e[Fi].queries[i];if(r.matches===null){let s=n.data,o=t.matches,a=[];for(let l=0;o!==null&&l<o.length;l+=2){let c=o[l];if(c<0)a.push(null);else{let u=s[c];a.push(kS(e,u,o[l+1],t.metadata.read))}}r.matches=a}return r.matches}function Ff(n,e,t,i){let r=n.queries.getByIndex(t),s=r.matches;if(s!==null){let o=Ly(n,e,r,t);for(let a=0;a<s.length;a+=2){let l=s[a];if(l>0)i.push(o[a/2]);else{let c=s[a+1],u=e[-l];for(let d=fn;d<u.length;d++){let f=u[d];f[Lr]===f[pn]&&Ff(f[Be],f,c,i)}if(u[ws]!==null){let d=u[ws];for(let f=0;f<d.length;f++){let h=d[f];Ff(h[Be],h,c,i)}}}}}return i}function BS(n,e){return n[Fi].queries[e].queryList}function VS(n,e,t){let i=new vf((t&4)===4);return VM(n,e,i,i.destroy),(e[Fi]??=new Rf).queries.push(new Af(i))-1}function HS(n,e,t){let i=In();return i.firstCreatePass&&(GS(i,new Nf(n,e,t),-1),(e&2)===2&&(i.staticViewQueries=!0)),VS(i,ut(),e)}function zS(n){return n.split(",").map(e=>e.trim())}function GS(n,e,t){n.queries===null&&(n.queries=new Pf),n.queries.track(new Lf(e,t))}function kh(n,e){return n.queries.getByIndex(e)}function WS(n,e){let t=n[Be],i=kh(t,e);return i.crossesNgTemplate?Ff(t,n,e,[]):Ly(t,n,i,e)}var Of=class{};var Ul=class extends Of{injector;componentFactoryResolver=new Df(this);instance=null;constructor(e){super();let t=new Ao([...e.providers,{provide:Of,useValue:this},{provide:Oh,useValue:this.componentFactoryResolver}],e.parent||th(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function jS(n,e,t=null){return new Ul({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var $S=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let i=Yg(!1,t.type),r=i.length>0?jS([i],this._injector,`Standalone[${t.type.name}]`):null;this.cachedInjectors.set(t,r)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=Bt({token:n,providedIn:"environment",factory:()=>new n(Ct(or))})}return n})();function $n(n){return Ug(()=>{let e=JS(n),t=Mn(Yt({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection===z0.OnPush,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?r=>r.get($S).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,signals:n.signals??!1,data:n.data||{},encapsulation:n.encapsulation||_i.Emulated,styles:n.styles||Ln,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&Zl("NgStandalone"),QS(t);let i=n.dependencies;return t.directiveDefs=Ig(i,!1),t.pipeDefs=Ig(i,!0),t.id=KS(t),t})}function qS(n){return Io(n)||mM(n)}function XS(n){return n!==null}function Uh(n){return Ug(()=>({type:n.type,bootstrap:n.bootstrap||Ln,declarations:n.declarations||Ln,imports:n.imports||Ln,exports:n.exports||Ln,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function YS(n,e){if(n==null)return bs;let t={};for(let i in n)if(n.hasOwnProperty(i)){let r=n[i],s,o,a,l;Array.isArray(r)?(a=r[0],s=r[1],o=r[2]??s,l=r[3]||null):(s=r,o=r,a=Jl.None,l=null),t[s]=[i,a,l],e[s]=o}return t}function ZS(n){if(n==null)return bs;let e={};for(let t in n)n.hasOwnProperty(t)&&(e[n[t]]=t);return e}function JS(n){let e={};return{type:n.type,providersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||bs,exportAs:n.exportAs||null,standalone:n.standalone??!0,signals:n.signals===!0,selectors:n.selectors||Ln,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,findHostDirectiveDefs:null,hostDirectives:null,inputs:YS(n.inputs,e),outputs:ZS(n.outputs),debugInfo:null}}function QS(n){n.features?.forEach(e=>e(n))}function Ig(n,e){if(!n)return null;let t=e?gM:qS;return()=>(typeof n=="function"?n():n).map(i=>t(i)).filter(XS)}function KS(n){let e=0,t=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.signals,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let s of i.join("|"))e=Math.imul(31,e)+s.charCodeAt(0)<<0;return e+=2147483648,"c"+e}function Yo(n,e,t){return n[e]=t}function Bh(n,e){return n[e]}function oi(n,e,t){let i=n[e];return Object.is(i,t)?!1:(n[e]=t,!0)}function Bo(n,e,t,i){let r=oi(n,e,t);return oi(n,e+1,i)||r}function ew(n,e,t,i,r){let s=Bo(n,e,t,i);return oi(n,e+2,r)||s}function Vh(n,e,t,i,r,s){let o=Bo(n,e,t,i);return Bo(n,e+2,r,s)||o}function tw(n,e,t,i,r,s,o,a,l){let c=e.consts,u=nc(e,n,4,o||null,a||null);u0()&&Dy(e,t,u,Ts(c,l),uy),u.mergedAttrs=hh(u.mergedAttrs,u.attrs),S0(e,u);let d=u.tView=bh(2,u,i,r,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,c,null);return e.queries!==null&&(e.queries.template(e,u),d.queries=e.queries.embeddedTView(u)),u}function kf(n,e,t,i,r,s,o,a,l,c){let u=t+Fn,d=e.firstCreatePass?tw(u,e,n,i,r,s,o,a,l):e.data[u];Ns(d,!1);let f=nw(e,n,d,t);dh()&&Rh(e,n,f,d),qo(f,n);let h=Ey(f,n,f,d);return n[u]=h,wh(n,h),PS(h,d,n),nh(d)&&Th(e,n,d),l!=null&&cy(n,d,c),d}function tt(n,e,t,i,r,s,o,a){let l=ut(),c=In(),u=Ts(c.consts,s);return kf(l,c,n,e,t,i,r,u,o,a),tt}var nw=iw;function iw(n,e,t,i){return fh(!0),e[ln].createComment("")}var Fy=new pt("");var rw=(()=>{class n{static \u0275prov=Bt({token:n,providedIn:"root",factory:()=>new Uf})}return n})(),Uf=class{queuedEffectCount=0;queues=new Map;schedule(e){this.enqueue(e)}remove(e){let t=e.zone,i=this.queues.get(t);i.has(e)&&(i.delete(e),this.queuedEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let i=this.queues.get(t);i.has(e)||(this.queuedEffectCount++,i.add(e))}flush(){for(;this.queuedEffectCount>0;)for(let[e,t]of this.queues)e===null?this.flushQueue(t):e.run(()=>this.flushQueue(t))}flushQueue(e){for(let t of e)e.delete(t),this.queuedEffectCount--,t.run()}};function Oy(n){return!!n&&typeof n.then=="function"}function sw(n){return!!n&&typeof n.subscribe=="function"}var ow=new pt("");var ky=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,i)=>{this.resolve=t,this.reject=i});appInits=Ze(ow,{optional:!0})??[];injector=Ze(Lo);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let r of this.appInits){let s=Qg(this.injector,r);if(Oy(s))t.push(s);else if(sw(s)){let o=new Promise((a,l)=>{s.subscribe({complete:a,error:l})});t.push(o)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{i()}).catch(r=>{this.reject(r)}),t.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),aw=new pt("");function lw(){Ad(()=>{throw new st(600,!1)})}function cw(n){return n.isBoundToModule}var uw=10;var Vo=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=Ze(IE);afterRenderManager=Ze(zE);zonelessEnabled=Ze(mh);rootEffectScheduler=Ze(rw);dirtyFlags=0;tracingSnapshot=null;externalTestViews=new Set;afterTick=new ir;get allViews(){return[...this.externalTestViews.keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];isStable=Ze(Xl).hasPendingTasks.pipe(Gd(t=>!t));constructor(){Ze(Yl,{optional:!0})}whenStable(){let t;return new Promise(i=>{t=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{t.unsubscribe()})}_injector=Ze(or);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,i){return this.bootstrapImpl(t,i)}bootstrapImpl(t,i,r=Lo.NULL){Rt(10);let s=t instanceof Ty;if(!this._injector.get(ky).done){let h="";throw new st(405,h)}let a;s?a=t:a=this._injector.get(Oh).resolveComponentFactory(t),this.componentTypes.push(a.componentType);let l=cw(a)?void 0:this._injector.get(Of),c=i||a.selector,u=a.create(r,[],c,l),d=u.location.nativeElement,f=u.injector.get(Fy,null);return f?.registerApplication(d),u.onDestroy(()=>{this.detachView(u.hostView),vl(this.components,u),f?.unregisterApplication(d)}),this._loadComponent(u),Rt(11,u),u}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){Rt(12),this.tracingSnapshot!==null?this.tracingSnapshot.run(Y0.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw new st(101,!1);let t=Ye(null);try{this._runningTick=!0,this.synchronize()}catch(i){this.internalErrorHandler(i)}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,Ye(t),this.afterTick.next(),Rt(13)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Ds,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<uw;)Rt(14),this.synchronizeOnce(),Rt(15)}synchronizeOnce(){if(this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush()),this.dirtyFlags&7){let t=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i,notifyErrorHandler:r}of this.allViews)dw(i,r,t,this.zonelessEnabled);if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}else this._rendererFactory?.begin?.(),this._rendererFactory?.end?.();this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>$l(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let i=t;this._views.push(i),i.attachToAppRef(this)}detachView(t){let i=t;vl(this._views,i),i.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView),this.tick(),this.components.push(t),this._injector.get(aw,[]).forEach(r=>r(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>vl(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new st(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function vl(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function dw(n,e,t,i){if(!t&&!$l(n))return;vy(n,e,t&&!i?0:1)}function $e(n,e,t,i){let r=ut(),s=jo();if(oi(r,s,e)){let o=In(),a=x0();Mb(a,r,n,e,t,i)}return $e}function fw(n,e,t,i){return oi(n,jo(),t)?e+Co(t)+i:On}function hw(n,e,t,i,r,s){let o=YM(),a=Bo(n,o,t,r);return ah(2),a?e+Co(t)+i+Co(r)+s:On}function hl(n,e){return n<<17|e<<2}function Ur(n){return n>>17&32767}function pw(n){return(n&2)==2}function mw(n,e){return n&131071|e<<17}function Bf(n){return n|2}function Is(n){return(n&131068)>>2}function Kd(n,e){return n&-131069|e<<2}function gw(n){return(n&1)===1}function Vf(n){return n|1}function yw(n,e,t,i,r,s){let o=s?e.classBindings:e.styleBindings,a=Ur(o),l=Is(o);n[i]=t;let c=!1,u;if(Array.isArray(t)){let d=t;u=d[1],(u===null||zo(d,u)>0)&&(c=!0)}else u=t;if(r)if(l!==0){let f=Ur(n[a+1]);n[i+1]=hl(f,a),f!==0&&(n[f+1]=Kd(n[f+1],i)),n[a+1]=mw(n[a+1],i)}else n[i+1]=hl(a,0),a!==0&&(n[a+1]=Kd(n[a+1],i)),a=i;else n[i+1]=hl(l,0),a===0?a=i:n[l+1]=Kd(n[l+1],i),l=i;c&&(n[i+1]=Bf(n[i+1])),Ag(n,u,i,!0),Ag(n,u,i,!1),vw(e,u,n,i,s),o=hl(a,l),s?e.classBindings=o:e.styleBindings=o}function vw(n,e,t,i,r){let s=r?n.residualClasses:n.residualStyles;s!=null&&typeof e=="string"&&zo(s,e)>=0&&(t[i+1]=Vf(t[i+1]))}function Ag(n,e,t,i){let r=n[t+1],s=e===null,o=i?Ur(r):Is(r),a=!1;for(;o!==0&&(a===!1||s);){let l=n[o],c=n[o+1];_w(l,e)&&(a=!0,n[o+1]=i?Vf(c):Bf(c)),o=i?Ur(c):Is(c)}a&&(n[t+1]=i?Bf(r):Vf(r))}function _w(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?zo(n,e)>=0:!1}var ii={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function xw(n){return n.substring(ii.key,ii.keyEnd)}function Mw(n){return Ew(n),Uy(n,By(n,0,ii.textEnd))}function Uy(n,e){let t=ii.textEnd;return t===e?-1:(e=ii.keyEnd=bw(n,ii.key=e,t),By(n,e,t))}function Ew(n){ii.key=0,ii.keyEnd=0,ii.value=0,ii.valueEnd=0,ii.textEnd=n.length}function By(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function bw(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function Hh(n,e,t){let i=ut(),r=jo();if(oi(i,r,e)){let s=In(),o=x0();gb(s,o,i,n,e,i[ln],t,!1)}return Hh}function Hf(n,e,t,i,r){Ch(e,n,t,r?"class":"style",i)}function Vr(n,e,t){return Vy(n,e,t,!1),Vr}function zh(n,e){return Vy(n,e,null,!0),zh}function rn(n){ww(Rw,Sw,n,!0)}function Sw(n,e){for(let t=Mw(e);t>=0;t=Uy(e,t))Kf(n,xw(e),!0)}function Vy(n,e,t,i){let r=ut(),s=In(),o=ah(2);if(s.firstUpdatePass&&zy(s,n,o,i),e!==On&&oi(r,o,e)){let a=s.data[Bi()];Gy(s,a,r,r[ln],n,r[o+1]=Pw(e,t),i,o)}}function ww(n,e,t,i){let r=In(),s=ah(2);r.firstUpdatePass&&zy(r,null,s,i);let o=ut();if(t!==On&&oi(o,s,t)){let a=r.data[Bi()];if(Wy(a,i)&&!Hy(r,s)){let l=i?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(t=nf(l,t||"")),Hf(r,a,o,t,i)}else Nw(r,a,o,o[ln],o[s+1],o[s+1]=Aw(n,e,t),i,s)}}function Hy(n,e){return e>=n.expandoStartIndex}function zy(n,e,t,i){let r=n.data;if(r[t+1]===null){let s=r[Bi()],o=Hy(n,t);Wy(s,i)&&e===null&&!o&&(e=!1),e=Tw(r,s,e,i),yw(r,s,e,t,o,i)}}function Tw(n,e,t,i){let r=eE(n),s=i?e.residualClasses:e.residualStyles;if(r===null)(i?e.classBindings:e.styleBindings)===0&&(t=ef(null,n,e,t,i),t=Ho(t,e.attrs,i),s=null);else{let o=e.directiveStylingLast;if(o===-1||n[o]!==r)if(t=ef(r,n,e,t,i),s===null){let l=Cw(n,e,i);l!==void 0&&Array.isArray(l)&&(l=ef(null,n,e,l[1],i),l=Ho(l,e.attrs,i),Dw(n,e,i,l))}else s=Iw(n,e,i)}return s!==void 0&&(i?e.residualClasses=s:e.residualStyles=s),t}function Cw(n,e,t){let i=t?e.classBindings:e.styleBindings;if(Is(i)!==0)return n[Ur(i)]}function Dw(n,e,t,i){let r=t?e.classBindings:e.styleBindings;n[Ur(r)]=i}function Iw(n,e,t){let i,r=e.directiveEnd;for(let s=1+e.directiveStylingLast;s<r;s++){let o=n[s].hostAttrs;i=Ho(i,o,t)}return Ho(i,e.attrs,t)}function ef(n,e,t,i,r){let s=null,o=t.directiveEnd,a=t.directiveStylingLast;for(a===-1?a=t.directiveStart:a++;a<o&&(s=e[a],i=Ho(i,s.hostAttrs,r),s!==n);)a++;return n!==null&&(t.directiveStylingLast=a),i}function Ho(n,e,t){let i=t?1:2,r=-1;if(e!==null)for(let s=0;s<e.length;s++){let o=e[s];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),Kf(n,o,t?!0:e[++s]))}return n===void 0?null:n}function Aw(n,e,t){if(t==null||t==="")return Ln;let i=[],r=K0(t);if(Array.isArray(r))for(let s=0;s<r.length;s++)n(i,r[s],!0);else if(typeof r=="object")for(let s in r)r.hasOwnProperty(s)&&n(i,s,r[s]);else typeof r=="string"&&e(i,r);return i}function Rw(n,e,t){let i=String(e);i!==""&&!i.includes(" ")&&Kf(n,i,t)}function Nw(n,e,t,i,r,s,o,a){r===On&&(r=Ln);let l=0,c=0,u=0<r.length?r[0]:null,d=0<s.length?s[0]:null;for(;u!==null||d!==null;){let f=l<r.length?r[l+1]:void 0,h=c<s.length?s[c+1]:void 0,g=null,y;u===d?(l+=2,c+=2,f!==h&&(g=d,y=h)):d===null||u!==null&&u<d?(l+=2,g=u):(c+=2,g=d,y=h),g!==null&&Gy(n,e,t,i,g,y,o,a),u=l<r.length?r[l]:null,d=c<s.length?s[c]:null}}function Gy(n,e,t,i,r,s,o,a){if(!(e.type&3))return;let l=n.data,c=l[a+1],u=gw(c)?Rg(l,e,t,r,Is(c),o):void 0;if(!Bl(u)){Bl(s)||pw(c)&&(s=Rg(l,null,t,r,a,o));let d=o0(Bi(),t);Hb(i,o,d,r,s)}}function Rg(n,e,t,i,r,s){let o=e===null,a;for(;r>0;){let l=n[r],c=Array.isArray(l),u=c?l[1]:l,d=u===null,f=t[r+1];f===On&&(f=d?Ln:void 0);let h=d?Wd(f,i):u===i?f:void 0;if(c&&!Bl(h)&&(h=Wd(l,i)),Bl(h)&&(a=h,o))return a;let g=n[r+1];r=o?Ur(g):Is(g)}if(e!==null){let l=s?e.residualClasses:e.residualStyles;l!=null&&(a=Wd(l,i))}return a}function Bl(n){return n!==void 0}function Pw(n,e){return n==null||n===""||(typeof e=="string"?n=n+e:typeof n=="object"&&(n=Wn(K0(n)))),n}function Wy(n,e){return(n.flags&(e?8:16))!==0}var zf=class{destroy(e){}updateValue(e,t){}swap(e,t){let i=Math.min(e,t),r=Math.max(e,t),s=this.detach(r);if(r-i>1){let o=this.detach(i);this.attach(i,s),this.attach(r,o)}else this.attach(i,s)}move(e,t){this.attach(t,this.detach(e))}};function tf(n,e,t,i,r){return n===t&&Object.is(e,i)?1:Object.is(r(n,e),r(t,i))?-1:0}function Lw(n,e,t){let i,r,s=0,o=n.length-1,a=void 0;if(Array.isArray(e)){let l=e.length-1;for(;s<=o&&s<=l;){let c=n.at(s),u=e[s],d=tf(s,c,s,u,t);if(d!==0){d<0&&n.updateValue(s,u),s++;continue}let f=n.at(o),h=e[l],g=tf(o,f,l,h,t);if(g!==0){g<0&&n.updateValue(o,h),o--,l--;continue}let y=t(s,c),m=t(o,f),p=t(s,u);if(Object.is(p,m)){let x=t(l,h);Object.is(x,y)?(n.swap(s,o),n.updateValue(o,h),l--,o--):n.move(o,s),n.updateValue(s,u),s++;continue}if(i??=new Vl,r??=Pg(n,s,o,t),Gf(n,i,s,p))n.updateValue(s,u),s++,o++;else if(r.has(p))i.set(y,n.detach(s)),o--;else{let x=n.create(s,e[s]);n.attach(s,x),s++,o++}}for(;s<=l;)Ng(n,i,t,s,e[s]),s++}else if(e!=null){let l=e[Symbol.iterator](),c=l.next();for(;!c.done&&s<=o;){let u=n.at(s),d=c.value,f=tf(s,u,s,d,t);if(f!==0)f<0&&n.updateValue(s,d),s++,c=l.next();else{i??=new Vl,r??=Pg(n,s,o,t);let h=t(s,d);if(Gf(n,i,s,h))n.updateValue(s,d),s++,o++,c=l.next();else if(!r.has(h))n.attach(s,n.create(s,d)),s++,o++,c=l.next();else{let g=t(s,u);i.set(g,n.detach(s)),o--}}}for(;!c.done;)Ng(n,i,t,n.length,c.value),c=l.next()}for(;s<=o;)n.destroy(n.detach(o--));i?.forEach(l=>{n.destroy(l)})}function Gf(n,e,t,i){return e!==void 0&&e.has(i)?(n.attach(t,e.get(i)),e.delete(i),!0):!1}function Ng(n,e,t,i,r){if(Gf(n,e,i,t(i,r)))n.updateValue(i,r);else{let s=n.create(i,r);n.attach(i,s)}}function Pg(n,e,t,i){let r=new Set;for(let s=e;s<=t;s++)r.add(i(s,n.at(s)));return r}var Vl=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let i=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,i]of this.kvMap)if(e(i,t),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),e(i,t)}}};function Ee(n,e){Zl("NgControlFlow");let t=ut(),i=jo(),r=t[i]!==On?t[i]:-1,s=r!==-1?Hl(t,Fn+r):void 0,o=0;if(oi(t,i,n)){let a=Ye(null);try{if(s!==void 0&&Sy(s,o),n!==-1){let l=Fn+n,c=Hl(t,l),u=qf(t[Be],l),d=Uo(c,u.tView.ssrId),f=Ql(t,u,e,{dehydratedView:d});tc(c,f,o,Fo(u,d))}}finally{Ye(a)}}else if(s!==void 0){let a=by(s,o);a!==void 0&&(a[Jt]=e)}}var Wf=class{lContainer;$implicit;$index;constructor(e,t,i){this.lContainer=e,this.$implicit=t,this.$index=i}get $count(){return this.lContainer.length-fn}};function Vi(n){return n}function Ls(n,e){return e}var jf=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,i){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=i}};function Nt(n,e,t,i,r,s,o,a,l,c,u,d,f){Zl("NgControlFlow");let h=ut(),g=In(),y=l!==void 0,m=ut(),p=a?o.bind(m[yi][Jt]):o,x=new jf(y,p);m[Fn+n]=x,kf(h,g,n+1,e,t,i,r,Ts(g.consts,s)),y&&kf(h,g,n+2,l,c,u,d,Ts(g.consts,f))}var $f=class extends zf{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,i){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=i}get length(){return this.lContainer.length-fn}at(e){return this.getLView(e)[Jt].$implicit}attach(e,t){let i=t[Ro];this.needsIndexUpdate||=e!==this.length,tc(this.lContainer,t,e,Fo(this.templateTNode,i))}detach(e){return this.needsIndexUpdate||=e!==this.length-1,Fw(this.lContainer,e)}create(e,t){let i=Uo(this.lContainer,this.templateTNode.tView.ssrId),r=Ql(this.hostLView,this.templateTNode,new Wf(this.lContainer,t,e),{dehydratedView:i});return this.operationsCounter?.recordCreate(),r}destroy(e){Kl(e[Be],e),this.operationsCounter?.recordDestroy()}updateValue(e,t){this.getLView(e)[Jt].$implicit=t}reset(){this.needsIndexUpdate=!1,this.operationsCounter?.reset()}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[Jt].$index=e}getLView(e){return Ow(this.lContainer,e)}};function Pt(n){let e=Ye(null),t=Bi();try{let i=ut(),r=i[Be],s=i[t],o=t+1,a=Hl(i,o);if(s.liveCollection===void 0){let c=qf(r,o);s.liveCollection=new $f(a,i,c)}else s.liveCollection.reset();let l=s.liveCollection;if(Lw(l,n,s.trackByFn),l.updateIndexes(),s.hasEmptyBlock){let c=jo(),u=l.length===0;if(oi(i,c,u)){let d=t+2,f=Hl(i,d);if(u){let h=qf(r,d),g=Uo(f,h.tView.ssrId),y=Ql(i,h,void 0,{dehydratedView:g});tc(f,y,0,Fo(h,g))}else Sy(f,0)}}}finally{Ye(e)}}function Hl(n,e){return n[e]}function Fw(n,e){return Oo(n,e)}function Ow(n,e){return by(n,e)}function qf(n,e){return ih(n,e)}function O(n,e,t,i){let r=ut(),s=In(),o=Fn+n,a=r[ln],l=s.firstCreatePass?Ay(o,s,r,e,uy,u0(),t,i):s.data[o],c=kw(s,r,l,a,e,n);r[o]=c;let u=nh(l);return Ns(l,!0),ny(a,c,l),!dy(l)&&dh()&&Rh(s,r,c,l),(HM()===0||u)&&qo(c,r),zM(),u&&(Th(s,r,l),Q0(s,l,r)),i!==null&&cy(r,l),O}function F(){let n=ur();f0()?XM():(n=n.parent,Ns(n,!1));let e=n;jM(e)&&$M(),GM();let t=In();return t.firstCreatePass&&Ry(t,e),e.classesWithoutHost!=null&&oE(e)&&Hf(t,e,ut(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&aE(e)&&Hf(t,e,ut(),e.stylesWithoutHost,!1),F}function be(n,e,t,i){return O(n,e,t,i),F(),be}var kw=(n,e,t,i,r,s)=>(fh(!0),ey(i,r,E0()));function Et(){return ut()}var zl="en-US";var Uw=zl;function Bw(n){typeof n=="string"&&(Uw=n.toLowerCase().replace(/_/g,"-"))}function Lg(n,e,t){return function i(r){if(r===Function)return t;let s=Go(n)?lr(n.index,e):e;Ph(s,5);let o=e[Jt],a=Fg(e,o,t,r),l=i.__ngNextListenerFn__;for(;l;)a=Fg(e,o,l,r)&&a,l=l.__ngNextListenerFn__;return a}}function Fg(n,e,t,i){let r=Ye(null);try{return Rt(6,e,t),t(i)!==!1}catch(s){return Vw(n,s),!1}finally{Rt(7,e,t),Ye(r)}}function Vw(n,e){let t=n[Ss],i=t?t.get(Oi,null):null;i&&i.handleError(e)}function Og(n,e,t,i,r,s){let o=e[t],a=e[Be],c=a.data[t].outputs[i],u=o[c],d=a.firstCreatePass?oh(a):null,f=sh(e),h=u.subscribe(s),g=f.length;f.push(s,h),d&&d.push(r,n.index,g,-(g+1))}function et(n,e,t,i){let r=ut(),s=In(),o=ur();return zw(s,r,r[ln],o,n,e,i),et}function Hw(n,e,t,i){let r=n.cleanup;if(r!=null)for(let s=0;s<r.length-1;s+=2){let o=r[s];if(o===t&&r[s+1]===i){let a=e[wl],l=r[s+2];return a.length>l?a[l]:null}typeof o=="string"&&(s+=2)}return null}function zw(n,e,t,i,r,s,o){let a=nh(i),c=n.firstCreatePass?oh(n):null,u=sh(e),d=!0;if(i.type&3||o){let f=xi(i,e),h=o?o(f):f,g=u.length,y=o?p=>o(vi(p[i.index])):i.index,m=null;if(!o&&a&&(m=Hw(n,e,r,i.index)),m!==null){let p=m.__ngLastListenerFn__||m;p.__ngNextListenerFn__=s,m.__ngLastListenerFn__=s,d=!1}else{s=Lg(i,e,s),WE(e,h,r,s);let p=t.listen(h,r,s);u.push(s,p),c&&c.push(r,y,g,g+1)}}else s=Lg(i,e,s);if(d){let f=i.outputs?.[r],h=i.hostDirectiveOutputs?.[r];if(h&&h.length)for(let g=0;g<h.length;g+=2){let y=h[g],m=h[g+1];Og(i,e,y,m,r,s)}if(f&&f.length)for(let g of f)Og(i,e,g,r,r,s)}}function me(n=1){return nE(n)}function jy(n,e,t){HS(n,e,t)}function $y(n){let e=ut(),t=In(),i=p0();lh(i+1);let r=kh(t,i);if(n.dirty&&OM(e)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let s=WS(e,i);n.reset(s,RE),n.notifyOnChanges()}return!0}return!1}function qy(){return BS(ut(),p0())}function W(n,e=""){let t=ut(),i=In(),r=n+Fn,s=i.firstCreatePass?nc(i,r,1,e,null):i.data[r],o=Gw(i,t,s,e,n);t[r]=o,dh()&&Rh(i,t,o,s),Ns(s,!1)}var Gw=(n,e,t,i,r)=>(fh(!0),$E(e[ln],i));function bt(n){return ke("",n,""),bt}function ke(n,e,t){let i=ut(),r=fw(i,n,e,t);return r!==On&&Xy(i,Bi(),r),ke}function dr(n,e,t,i,r){let s=ut(),o=hw(s,n,e,t,i,r);return o!==On&&Xy(s,Bi(),o),dr}function Xy(n,e,t){let i=o0(e,n);qE(n[ln],i,t)}var Ww={};function Hr(n){let e=In(),t=ut(),i=n+Fn,r=nc(e,i,128,null,null);return Ns(r,!1),FM(e,t,i,Ww),Hr}function _t(n,e,t){let i=Wo()+n,r=ut();return r[i]===On?Yo(r,i,t?e.call(t):e()):Bh(r,i)}function Gh(n,e,t,i,r,s){return jw(ut(),Wo(),n,e,t,i,r,s)}function Wh(n,e,t,i,r,s,o){return $w(ut(),Wo(),n,e,t,i,r,s,o)}function Yy(n,e,t,i,r,s,o,a){let l=Wo()+n,c=ut(),u=Vh(c,l,t,i,r,s);return oi(c,l+4,o)||u?Yo(c,l+5,a?e.call(a,t,i,r,s,o):e(t,i,r,s,o)):Bh(c,l+5)}function Zy(n,e,t,i,r,s,o,a,l){let c=Wo()+n,u=ut(),d=Vh(u,c,t,i,r,s);return Bo(u,c+4,o,a)||d?Yo(u,c+6,l?e.call(l,t,i,r,s,o,a):e(t,i,r,s,o,a)):Bh(u,c+6)}function Jy(n,e){let t=n[e];return t===On?void 0:t}function jw(n,e,t,i,r,s,o,a){let l=e+t;return ew(n,l,r,s,o)?Yo(n,l+3,a?i.call(a,r,s,o):i(r,s,o)):Jy(n,l+3)}function $w(n,e,t,i,r,s,o,a,l){let c=e+t;return Vh(n,c,r,s,o,a)?Yo(n,c+4,l?i.call(l,r,s,o,a):i(r,s,o,a)):Jy(n,c+4)}var qw=(()=>{class n{zone=Ze(hn);changeDetectionScheduler=Ze(Cs);applicationRef=Ze(Vo);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.zone.run(()=>{this.applicationRef.tick()})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Xw({ngZoneFactory:n,ignoreChangesOutsideZone:e,scheduleInRootZone:t}){return n??=()=>new hn(Mn(Yt({},Yw()),{scheduleInRootZone:t})),[{provide:hn,useFactory:n},{provide:bl,multi:!0,useFactory:()=>{let i=Ze(qw,{optional:!0});return()=>i.initialize()}},{provide:bl,multi:!0,useFactory:()=>{let i=Ze(Zw);return()=>{i.initialize()}}},e===!0?{provide:U0,useValue:!0}:[],{provide:gh,useValue:t??O0}]}function Yw(n){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:n?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:n?.runCoalescing??!1}}var Zw=(()=>{class n{subscription=new En;initialized=!1;zone=Ze(hn);pendingTasks=Ze(Xl);initialize(){if(this.initialized)return;this.initialized=!0;let t=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(t=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{hn.assertNotInAngularZone(),queueMicrotask(()=>{t!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(t),t=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{hn.assertInAngularZone(),t??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Qy=(()=>{class n{appRef=Ze(Vo);taskService=Ze(Xl);ngZone=Ze(hn);zonelessEnabled=Ze(mh);tracing=Ze(Yl,{optional:!0});disableScheduling=Ze(U0,{optional:!0})??!1;zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new En;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Pl):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(Ze(gh,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{this.runningTick||this.cleanup()})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()})),this.disableScheduling||=!this.zonelessEnabled&&(this.ngZone instanceof Ll||!this.zoneIsDefined)}notify(t){if(!this.zonelessEnabled&&t===5)return;let i=!1;switch(t){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2,i=!0;break}case 12:{this.appRef.dirtyFlags|=16,i=!0;break}case 13:{this.appRef.dirtyFlags|=2,i=!0;break}case 11:{i=!0;break}default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick(i))return;let r=this.useMicrotaskScheduler?gg:B0;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(t){return!(this.disableScheduling&&!t||this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Pl+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){throw this.taskService.remove(t),i}finally{this.cleanup()}this.useMicrotaskScheduler=!0,gg(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Ky(){return Zl("NgZoneless"),yM([{provide:Cs,useExisting:Qy},{provide:hn,useClass:Ll},{provide:mh,useValue:!0},{provide:gh,useValue:!1},[]])}function Jw(){return typeof $localize<"u"&&$localize.locale||zl}var ev=new pt("",{providedIn:"root",factory:()=>Ze(ev,Je.Optional|Je.SkipSelf)||Jw()});var Xf=new pt(""),Qw=new pt("");function bo(n){return!n.moduleRef}function Kw(n){let e=bo(n)?n.r3Injector:n.moduleRef.injector,t=e.get(hn);return t.run(()=>{bo(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=e.get(Oi,null),r;if(t.runOutsideAngular(()=>{r=t.onError.subscribe({next:s=>{i.handleError(s)}})}),bo(n)){let s=()=>e.destroy(),o=n.platformInjector.get(Xf);o.add(s),e.onDestroy(()=>{r.unsubscribe(),o.delete(s)})}else{let s=()=>n.moduleRef.destroy(),o=n.platformInjector.get(Xf);o.add(s),n.moduleRef.onDestroy(()=>{vl(n.allPlatformModules,n.moduleRef),r.unsubscribe(),o.delete(s)})}return tT(i,t,()=>{let s=e.get(ky);return s.runInitializers(),s.donePromise.then(()=>{let o=e.get(ev,zl);if(Bw(o||zl),!e.get(Qw,!0))return bo(n)?e.get(Vo):(n.allPlatformModules.push(n.moduleRef),n.moduleRef);if(bo(n)){let l=e.get(Vo);return n.rootComponent!==void 0&&l.bootstrap(n.rootComponent),l}else return eT(n.moduleRef,n.allPlatformModules),n.moduleRef})})})}function eT(n,e){let t=n.injector.get(Vo);if(n._bootstrapComponents.length>0)n._bootstrapComponents.forEach(i=>t.bootstrap(i));else if(n.instance.ngDoBootstrap)n.instance.ngDoBootstrap(t);else throw new st(-403,!1);e.push(n)}function tT(n,e,t){try{let i=t();return Oy(i)?i.catch(r=>{throw e.runOutsideAngular(()=>n.handleError(r)),r}):i}catch(i){throw e.runOutsideAngular(()=>n.handleError(i)),i}}var _l=null;function nT(n=[],e){return Lo.create({name:e,providers:[{provide:Wl,useValue:"platform"},{provide:Xf,useValue:new Set([()=>_l=null])},...n]})}function iT(n=[]){if(_l)return _l;let e=nT(n);return _l=e,lw(),rT(e),e}function rT(n){let e=n.get(xh,null);Qg(n,()=>{e?.forEach(t=>t())})}function tv(n){let{rootComponent:e,appProviders:t,platformProviders:i,platformRef:r}=n;Rt(8);try{let s=r?.injector??iT(i),o=[Xw({}),{provide:Cs,useExisting:Qy},...t||[]],a=new Ul({providers:o,parent:s,debugName:"",runEnvironmentInitializers:!1});return Kw({r3Injector:a.injector,platformInjector:s,rootComponent:e})}catch(s){return Promise.reject(s)}finally{Rt(9)}}function mn(n,e){return Id(n,e?.equal)}var kg=class{[mi];constructor(e){this[mi]=e}destroy(){this[mi].destroy()}};var Ei=new pt("");var nv=null;function Jo(){return nv}function jh(n){nv??=n}var Zo=class{};var An=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=Uh({type:n});static \u0275inj=Yf({})}return n})();function $h(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let i=t.indexOf("="),[r,s]=i==-1?[t,""]:[t.slice(0,i),t.slice(i+1)];if(r.trim()===e)return decodeURIComponent(s)}return null}var qh="browser",iv="server";function rc(n){return n===iv}var Qo=class{};var ac=new pt(""),Jh=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,i){this._zone=i,t.forEach(r=>{r.manager=this}),this._plugins=t.slice().reverse()}addEventListener(t,i,r,s){return this._findPluginFor(i).addEventListener(t,i,r,s)}getZone(){return this._zone}_findPluginFor(t){let i=this._eventNameToPlugin.get(t);if(i)return i;if(i=this._plugins.find(s=>s.supports(t)),!i)throw new st(5101,!1);return this._eventNameToPlugin.set(t,i),i}static \u0275fac=function(i){return new(i||n)(Ct(ac),Ct(hn))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),Ko=class{_doc;constructor(e){this._doc=e}manager},sc="ng-app-id";function rv(n){for(let e of n)e.remove()}function sv(n,e){let t=e.createElement("style");return t.textContent=n,t}function oT(n,e,t,i){let r=n.head?.querySelectorAll(`style[${sc}="${e}"],link[${sc}="${e}"]`);if(r)for(let s of r)s.removeAttribute(sc),s instanceof HTMLLinkElement?i.set(s.href.slice(s.href.lastIndexOf("/")+1),{usage:0,elements:[s]}):s.textContent&&t.set(s.textContent,{usage:0,elements:[s]})}function Yh(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var Qh=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;isServer;constructor(t,i,r,s={}){this.doc=t,this.appId=i,this.nonce=r,this.isServer=rc(s),oT(t,i,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,i){for(let r of t)this.addUsage(r,this.inline,sv);i?.forEach(r=>this.addUsage(r,this.external,Yh))}removeStyles(t,i){for(let r of t)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(t,i,r){let s=i.get(t);s?s.usage++:i.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(t,this.doc)))})}removeUsage(t,i){let r=i.get(t);r&&(r.usage--,r.usage<=0&&(rv(r.elements),i.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])rv(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(t,sv(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(t,Yh(i,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,i){return this.nonce&&i.setAttribute("nonce",this.nonce),this.isServer&&i.setAttribute(sc,this.appId),t.appendChild(i)}static \u0275fac=function(i){return new(i||n)(Ct(Ei),Ct(_h),Ct(Mh,8),Ct(Xo))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),Xh={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Kh=/%COMP%/g;var av="%COMP%",aT=`_nghost-${av}`,lT=`_ngcontent-${av}`,cT=!0,uT=new pt("",{providedIn:"root",factory:()=>cT});function dT(n){return lT.replace(Kh,n)}function fT(n){return aT.replace(Kh,n)}function lv(n,e){return e.map(t=>t.replace(Kh,n))}var ep=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;platformId;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;platformIsServer;constructor(t,i,r,s,o,a,l,c=null,u=null){this.eventManager=t,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=s,this.doc=o,this.platformId=a,this.ngZone=l,this.nonce=c,this.tracingService=u,this.platformIsServer=rc(a),this.defaultRenderer=new ea(t,o,l,this.platformIsServer,this.tracingService)}createRenderer(t,i){if(!t||!i)return this.defaultRenderer;this.platformIsServer&&i.encapsulation===_i.ShadowDom&&(i=Mn(Yt({},i),{encapsulation:_i.Emulated}));let r=this.getOrCreateRenderer(t,i);return r instanceof oc?r.applyToHost(t):r instanceof ta&&r.applyStyles(),r}getOrCreateRenderer(t,i){let r=this.rendererByCompId,s=r.get(i.id);if(!s){let o=this.doc,a=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.platformIsServer,f=this.tracingService;switch(i.encapsulation){case _i.Emulated:s=new oc(l,c,i,this.appId,u,o,a,d,f);break;case _i.ShadowDom:return new Zh(l,c,t,i,o,a,this.nonce,d,f);default:s=new ta(l,c,i,u,o,a,d,f);break}r.set(i.id,s)}return s}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(i){return new(i||n)(Ct(Jh),Ct(Qh),Ct(_h),Ct(uT),Ct(Ei),Ct(Xo),Ct(hn),Ct(Mh),Ct(Yl,8))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),ea=class{eventManager;doc;ngZone;platformIsServer;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,i,r,s){this.eventManager=e,this.doc=t,this.ngZone=i,this.platformIsServer=r,this.tracingService=s}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(Xh[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(ov(e)?e.content:e).appendChild(t)}insertBefore(e,t,i){e&&(ov(e)?e.content:e).insertBefore(t,i)}removeChild(e,t){t.remove()}selectRootElement(e,t){let i=typeof e=="string"?this.doc.querySelector(e):e;if(!i)throw new st(-5104,!1);return t||(i.textContent=""),i}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,i,r){if(r){t=r+":"+t;let s=Xh[r];s?e.setAttributeNS(s,t,i):e.setAttribute(t,i)}else e.setAttribute(t,i)}removeAttribute(e,t,i){if(i){let r=Xh[i];r?e.removeAttributeNS(r,t):e.removeAttribute(`${i}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,i,r){r&(cr.DashCase|cr.Important)?e.style.setProperty(t,i,r&cr.Important?"important":""):e.style[t]=i}removeStyle(e,t,i){i&cr.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,i){e!=null&&(e[t]=i)}setValue(e,t){e.nodeValue=t}listen(e,t,i,r){if(typeof e=="string"&&(e=Jo().getGlobalEventTarget(this.doc,e),!e))throw new st(5102,!1);let s=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(s=this.tracingService.wrapEventListener(e,t,s)),this.eventManager.addEventListener(e,t,s,r)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;(this.platformIsServer?this.ngZone.runGuarded(()=>e(t)):e(t))===!1&&t.preventDefault()}}};function ov(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var Zh=class extends ea{sharedStylesHost;hostEl;shadowRoot;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,l,c),this.sharedStylesHost=t,this.hostEl=i,this.shadowRoot=i.attachShadow({mode:"open"}),this.sharedStylesHost.addHost(this.shadowRoot);let u=r.styles;u=lv(r.id,u);for(let f of u){let h=document.createElement("style");a&&h.setAttribute("nonce",a),h.textContent=f,this.shadowRoot.appendChild(h)}let d=r.getExternalStyles?.();if(d)for(let f of d){let h=Yh(f,s);a&&h.setAttribute("nonce",a),this.shadowRoot.appendChild(h)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,i){return super.insertBefore(this.nodeOrShadowRoot(e),t,i)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost.removeHost(this.shadowRoot)}},ta=class extends ea{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,a,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=r;let u=i.styles;this.styles=c?lv(c,u):u,this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},oc=class extends ta{contentAttr;hostAttr;constructor(e,t,i,r,s,o,a,l,c){let u=r+"-"+i.id;super(e,t,i,s,o,a,l,c,u),this.contentAttr=dT(u),this.hostAttr=fT(u)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let i=super.createElement(e,t);return super.setAttribute(i,this.contentAttr,""),i}};var lc=class n extends Zo{supportsDOMEvents=!0;static makeCurrent(){jh(new n)}onAndCancel(e,t,i,r){return e.addEventListener(t,i,r),()=>{e.removeEventListener(t,i,r)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=hT();return t==null?null:pT(t)}resetBaseElement(){na=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return $h(document.cookie,e)}},na=null;function hT(){return na=na||document.head.querySelector("base"),na?na.getAttribute("href"):null}function pT(n){return new URL(n,document.baseURI).pathname}var mT=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),uv=(()=>{class n extends Ko{constructor(t){super(t)}supports(t){return!0}addEventListener(t,i,r,s){return t.addEventListener(i,r,s),()=>this.removeEventListener(t,i,r,s)}removeEventListener(t,i,r,s){return t.removeEventListener(i,r,s)}static \u0275fac=function(i){return new(i||n)(Ct(Ei))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})(),cv=["alt","control","meta","shift"],gT={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},yT={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},dv=(()=>{class n extends Ko{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,i,r,s){let o=n.parseEventName(i),a=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Jo().onAndCancel(t,o.domEventName,a,s))}static parseEventName(t){let i=t.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let s=n._normalizeKey(i.pop()),o="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),o="code."),cv.forEach(c=>{let u=i.indexOf(c);u>-1&&(i.splice(u,1),o+=c+".")}),o+=s,i.length!=0||s.length===0)return null;let l={};return l.domEventName=r,l.fullKey=o,l}static matchEventFullKeyCode(t,i){let r=gT[t.key]||t.key,s="";return i.indexOf("code.")>-1&&(r=t.code,s="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),cv.forEach(o=>{if(o!==r){let a=yT[o];a(t)&&(s+=o+".")}}),s+=r,s===i)}static eventCallback(t,i,r){return s=>{n.matchEventFullKeyCode(s,t)&&r.runGuarded(()=>i(s))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(i){return new(i||n)(Ct(Ei))};static \u0275prov=Bt({token:n,factory:n.\u0275fac})}return n})();function tp(n,e,t){return tv(Yt({rootComponent:n,platformRef:t?.platformRef},vT(e)))}function vT(n){return{appProviders:[...bT,...n?.providers??[]],platformProviders:ET}}function _T(){lc.makeCurrent()}function xT(){return new Oi}function MT(){return q0(document),document}var ET=[{provide:Xo,useValue:qh},{provide:xh,useValue:_T,multi:!0},{provide:Ei,useFactory:MT}];var bT=[{provide:Wl,useValue:"root"},{provide:Oi,useFactory:xT},{provide:ac,useClass:uv,multi:!0,deps:[Ei]},{provide:ac,useClass:dv,multi:!0,deps:[Ei]},ep,Qh,Jh,{provide:Ds,useExisting:ep},{provide:Qo,useClass:mT},[]];var Hv=0,Up=1,zv=2;var Bp=1,ou=2,Ci=3,qi=0,wn=1,Tn=2,Ki=0,Xr=1,Vp=2,Hp=3,zp=4,Gv=5,xr=100,Wv=101,jv=102,$v=103,qv=104,Xv=200,Yv=201,Zv=202,Jv=203,Nc=204,Pc=205,Qv=206,Kv=207,e_=208,t_=209,n_=210,i_=211,r_=212,s_=213,o_=214,au=0,lu=1,cu=2,Yr=3,uu=4,du=5,fu=6,hu=7,Gp=0,a_=1,l_=2,er=0,c_=1,u_=2,d_=3,pu=4,f_=5,h_=6,p_=7;var Cp=300,rs=301,ss=302,mu=303,gu=304,Ha=306,Zr=1e3,_r=1001,Lc=1002,Rn=1003,m_=1004;var za=1005;var di=1006,yu=1007;var wr=1008;var Di=1009,Wp=1010,jp=1011,oo=1012,vu=1013,Tr=1014,hi=1015,ao=1016,_u=1017,xu=1018,os=1020,$p=35902,qp=1021,Xp=1022,Jn=1023,Yp=1024,Zp=1025,qr=1026,Jr=1027,Mu=1028,Eu=1029,Jp=1030,bu=1031;var Su=1033,Ga=33776,Wa=33777,ja=33778,$a=33779,wu=35840,Tu=35841,Cu=35842,Du=35843,Iu=36196,Au=37492,Ru=37496,Nu=37808,Pu=37809,Lu=37810,Fu=37811,Ou=37812,ku=37813,Uu=37814,Bu=37815,Vu=37816,Hu=37817,zu=37818,Gu=37819,Wu=37820,ju=37821,qa=36492,$u=36494,qu=36495,Qp=36283,Xu=36284,Yu=36285,Zu=36286;var pa=2300,Fc=2301,Rc=2302,Dp=2400,Ip=2401,Ap=2402;var g_=3200,y_=3201;var Kp=0,v_=1,tr="",Sn="srgb",Qr="srgb-linear",ma="linear",wt="srgb";var $r=7680;var Rp=519,__=512,x_=513,M_=514,em=515,E_=516,b_=517,S_=518,w_=519,Np=35044;var tm="300 es",Si=2e3,ga=2001,Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fv=1234567,ua=Math.PI/180,Zs=180/Math.PI;function lo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function Xe(n,e,t){return Math.max(e,Math.min(t,n))}function nm(n,e){return(n%e+e)%e}function ST(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function wT(n,e,t){return n!==e?(t-n)/(e-n):0}function da(n,e,t){return(1-t)*n+t*e}function TT(n,e,t,i){return da(n,e,1-Math.exp(-t*i))}function CT(n,e=1){return e-Math.abs(nm(n,e*2)-e)}function DT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function IT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function AT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function RT(n,e){return n+Math.random()*(e-n)}function NT(n){return n*(.5-Math.random())}function PT(n){n!==void 0&&(fv=n);let e=fv+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function LT(n){return n*ua}function FT(n){return n*Zs}function OT(n){return(n&n-1)===0&&n!==0}function kT(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function UT(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function BT(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Xs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Xa={DEG2RAD:ua,RAD2DEG:Zs,generateUUID:lo,clamp:Xe,euclideanModulo:nm,mapLinear:ST,inverseLerp:wT,lerp:da,damp:TT,pingpong:CT,smoothstep:DT,smootherstep:IT,randInt:AT,randFloat:RT,randFloatSpread:NT,seededRandom:PT,degToRad:LT,radToDeg:FT,isPowerOfTwo:OT,ceilPowerOfTwo:kT,floorPowerOfTwo:UT,setQuaternionFromProperEuler:BT,normalize:bn,denormalize:Xs},ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],g=i[8],y=r[0],m=r[3],p=r[6],x=r[1],_=r[4],v=r[7],T=r[2],w=r[5],D=r[8];return s[0]=o*y+a*x+l*T,s[3]=o*m+a*_+l*w,s[6]=o*p+a*v+l*D,s[1]=c*y+u*x+d*T,s[4]=c*m+u*_+d*w,s[7]=c*p+u*v+d*D,s[2]=f*y+h*x+g*T,s[5]=f*m+h*_+g*w,s[8]=f*p+h*v+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,g=t*d+i*f+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=h*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(np.makeScale(e,t)),this}rotate(e){return this.premultiply(np.makeRotation(-e)),this}translate(e,t){return this.premultiply(np.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},np=new Ve;function im(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ya(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function T_(){let n=ya("canvas");return n.style.display="block",n}var hv={};function as(n){n in hv||(hv[n]=!0,console.warn(n))}function C_(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function D_(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function I_(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var pv=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mv=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function VT(){let n={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=Ys(r.r),r.g=Ys(r.g),r.b=Ys(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===tr?ma:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qr]:{primaries:e,whitePoint:i,transfer:ma,toXYZ:pv,fromXYZ:mv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:pv,fromXYZ:mv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),n}var dt=VT();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ys(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,Oc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=ya("canvas")),Fs.width=e.width,Fs.height=e.height;let i=Fs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$i(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},HT=0,va=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:HT++}),this.uuid=lo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ip(r[o].image)):s.push(ip(r[o]))}else s=ip(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ip(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Oc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var zT=0,Ii=(()=>{class n extends Xi{constructor(t=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,r=_r,s=_r,o=di,a=wr,l=Jn,c=Di,u=n.DEFAULT_ANISOTROPY,d=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zT++}),this.uuid=lo(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zr:t.x=t.x-Math.floor(t.x);break;case _r:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zr:t.y=t.y-Math.floor(t.y);break;case _r:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}return n.DEFAULT_IMAGE=null,n.DEFAULT_MAPPING=Cp,n.DEFAULT_ANISOTROPY=1,n})(),St=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(h+1)/2,T=(p+1)/2,w=(u+f)/4,D=(d+y)/4,A=(g+m)/4;return _>v&&_>T?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=D/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=A/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=D/s,r=A/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-y)/x,this.z=(f-u)/x,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this.w=Xe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this.w=Xe(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends Xi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new Ii(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new va(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends kc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_a=class extends Ii{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends Ii{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==f||c!==h||u!==g){let m=1-a,p=l*f+c*h+u*g+d*y,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),w=Math.atan2(T,p*x);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let v=a*x;if(l=l*m+f*v,c=c*m+h*v,u=u*m+g*v,d=d*m+y*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*d+l*h-c*f,e[t+1]=l*g+u*f+c*d-a*h,e[t+2]=c*g+u*h+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),h=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"YZX":this._x=f*u*d+c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d-f*h*g;break;case"XZY":this._x=f*u*d-c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Xe(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Xe(this.x,e.x,t.x),this.y=Xe(this.y,e.y,t.y),this.z=Xe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Xe(this.x,e,t),this.y=Xe(this.y,e,t),this.z=Xe(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Xe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rp.copy(this).projectOnVector(e),this.sub(rp)}reflect(e){return this.sub(rp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Xe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rp=new I,gv=new Yi,Ti=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,li):li.fromBufferAttribute(s,o),li.applyMatrix4(e.matrixWorld),this.expandByPoint(li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cc.copy(i.boundingBox)),cc.applyMatrix4(e.matrixWorld),this.union(cc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,li),li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ia),uc.subVectors(this.max,ia),Os.subVectors(e.a,ia),ks.subVectors(e.b,ia),Us.subVectors(e.c,ia),fr.subVectors(ks,Os),hr.subVectors(Us,ks),zr.subVectors(Os,Us);let t=[0,-fr.z,fr.y,0,-hr.z,hr.y,0,-zr.z,zr.y,fr.z,0,-fr.x,hr.z,0,-hr.x,zr.z,0,-zr.x,-fr.y,fr.x,0,-hr.y,hr.x,0,-zr.y,zr.x,0];return!sp(t,Os,ks,Us,uc)||(t=[1,0,0,0,1,0,0,0,1],!sp(t,Os,ks,Us,uc))?!1:(dc.crossVectors(fr,hr),t=[dc.x,dc.y,dc.z],sp(t,Os,ks,Us,uc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Hi=[new I,new I,new I,new I,new I,new I,new I,new I],li=new I,cc=new Ti,Os=new I,ks=new I,Us=new I,fr=new I,hr=new I,zr=new I,ia=new I,uc=new I,dc=new I,Gr=new I;function sp(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Gr.fromArray(n,s);let a=r.x*Math.abs(Gr.x)+r.y*Math.abs(Gr.y)+r.z*Math.abs(Gr.z),l=e.dot(Gr),c=t.dot(Gr),u=i.dot(Gr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var GT=new Ti,ra=new I,op=new I,Zi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):GT.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ra,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(op.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(op)),this.expandByPoint(ra.copy(e.center).sub(op))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new I,ap=new I,fc=new I,pr=new I,lp=new I,hc=new I,cp=new I,Js=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ap.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(ap);let s=e.distanceTo(t)*.5,o=-this.direction.dot(fc),a=pr.dot(this.direction),l=-pr.dot(fc),c=pr.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let y=1/u;d*=y,f*=y,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(ap).addScaledVector(fc,f),h}intersectSphere(e,t){zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,r,s){lp.subVectors(t,e),hc.subVectors(i,e),cp.crossVectors(lp,hc);let o=this.direction.dot(cp),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pr.subVectors(this.origin,e);let l=a*this.direction.dot(hc.crossVectors(pr,hc));if(l<0)return null;let c=a*this.direction.dot(lp.cross(pr));if(c<0||l+c>o)return null;let u=-a*pr.dot(cp);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Tt=class n{constructor(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m)}set(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Bs.setFromMatrixColumn(e,0).length(),s=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,g=c*u,y=c*d;t[0]=f+y*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,g=c*u,y=c*d;t[0]=f-y*a,t[4]=-o*d,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=g*c-h,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*d,t[8]=g*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+g,t[10]=f-y*d}else if(e.order==="XZY"){let f=o*l,h=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+y,t[5]=o*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=a*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WT,e,jT)}lookAt(e,t,i){let r=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),mr.crossVectors(i,kn),mr.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),mr.crossVectors(i,kn)),mr.normalize(),pc.crossVectors(kn,mr),r[0]=mr.x,r[4]=pc.x,r[8]=kn.x,r[1]=mr.y,r[5]=pc.y,r[9]=kn.y,r[2]=mr.z,r[6]=pc.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],g=i[2],y=i[6],m=i[10],p=i[14],x=i[3],_=i[7],v=i[11],T=i[15],w=r[0],D=r[4],A=r[8],S=r[12],E=r[1],R=r[5],G=r[9],z=r[13],X=r[2],K=r[6],q=r[10],te=r[14],$=r[3],ue=r[7],ye=r[11],Ce=r[15];return s[0]=o*w+a*E+l*X+c*$,s[4]=o*D+a*R+l*K+c*ue,s[8]=o*A+a*G+l*q+c*ye,s[12]=o*S+a*z+l*te+c*Ce,s[1]=u*w+d*E+f*X+h*$,s[5]=u*D+d*R+f*K+h*ue,s[9]=u*A+d*G+f*q+h*ye,s[13]=u*S+d*z+f*te+h*Ce,s[2]=g*w+y*E+m*X+p*$,s[6]=g*D+y*R+m*K+p*ue,s[10]=g*A+y*G+m*q+p*ye,s[14]=g*S+y*z+m*te+p*Ce,s[3]=x*w+_*E+v*X+T*$,s[7]=x*D+_*R+v*K+T*ue,s[11]=x*A+_*G+v*q+T*ye,s[15]=x*S+_*z+v*te+T*Ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*h-i*l*h)+y*(+t*l*h-t*c*f+s*o*f-r*o*h+r*c*u-s*l*u)+m*(+t*c*d-t*a*h-s*o*d+i*o*h+s*a*u-i*c*u)+p*(-r*a*u-t*l*d+t*a*f+r*o*d-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],y=e[13],m=e[14],p=e[15],x=d*m*c-y*f*c+y*l*h-a*m*h-d*l*p+a*f*p,_=g*f*c-u*m*c-g*l*h+o*m*h+u*l*p-o*f*p,v=u*y*c-g*d*c+g*a*h-o*y*h-u*a*p+o*d*p,T=g*d*l-u*y*l-g*a*f+o*y*f+u*a*m-o*d*m,w=t*x+i*_+r*v+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return e[0]=x*D,e[1]=(y*f*s-d*m*s-y*r*h+i*m*h+d*r*p-i*f*p)*D,e[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*p+i*l*p)*D,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*h-i*l*h)*D,e[4]=_*D,e[5]=(u*m*s-g*f*s+g*r*h-t*m*h-u*r*p+t*f*p)*D,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*D,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*h+t*l*h)*D,e[8]=v*D,e[9]=(g*d*s-u*y*s-g*i*h+t*y*h+u*i*p-t*d*p)*D,e[10]=(o*y*s-g*a*s+g*i*c-t*y*c-o*i*p+t*a*p)*D,e[11]=(u*a*s-o*d*s-u*i*c+t*d*c+o*i*h-t*a*h)*D,e[12]=T*D,e[13]=(u*y*r-g*d*r+g*i*f-t*y*f-u*i*m+t*d*m)*D,e[14]=(g*a*r-o*y*r-g*i*l+t*y*l+o*i*m-t*a*m)*D,e[15]=(o*d*r-u*a*r+u*i*l-t*d*l-o*i*f+t*a*f)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,g=s*d,y=o*u,m=o*d,p=a*d,x=l*c,_=l*u,v=l*d,T=i.x,w=i.y,D=i.z;return r[0]=(1-(y+p))*T,r[1]=(h+v)*T,r[2]=(g-_)*T,r[3]=0,r[4]=(h-v)*w,r[5]=(1-(f+p))*w,r[6]=(m+x)*w,r[7]=0,r[8]=(g+_)*D,r[9]=(m-x)*D,r[10]=(1-(f+y))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Bs.set(r[0],r[1],r[2]).length(),o=Bs.set(r[4],r[5],r[6]).length(),a=Bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ci.copy(this);let c=1/s,u=1/o,d=1/a;return ci.elements[0]*=c,ci.elements[1]*=c,ci.elements[2]*=c,ci.elements[4]*=u,ci.elements[5]*=u,ci.elements[6]*=u,ci.elements[8]*=d,ci.elements[9]*=d,ci.elements[10]*=d,t.setFromRotationMatrix(ci),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Si){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),h,g;if(a===Si)h=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ga)h=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Si){let l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(o-s),f=(t+e)*c,h=(i+r)*u,g,y;if(a===Si)g=(o+s)*d,y=-2*d;else if(a===ga)g=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Bs=new I,ci=new Tt,WT=new I(0,0,0),jT=new I(1,1,1),mr=new I,pc=new I,kn=new I,yv=new Tt,vv=new Yi,Mr=(()=>{class n{constructor(t=0,i=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,s=this._order){return this._x=t,this._y=i,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let s=t.elements,o=s[0],a=s[4],l=s[8],c=s[1],u=s[5],d=s[9],f=s[2],h=s[6],g=s[10];switch(i){case"XYZ":this._y=Math.asin(Xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return yv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yv,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return vv.setFromEuler(this),this.setFromQuaternion(vv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}return n.DEFAULT_ORDER="XYZ",n})(),Qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$T=0,_v=new I,Vs=new Yi,Gi=new Tt,mc=new I,sa=new I,qT=new I,XT=new Yi,xv=new I(1,0,0),Mv=new I(0,1,0),Ev=new I(0,0,1),bv={type:"added"},YT={type:"removed"},Hs={type:"childadded",child:null},up={type:"childremoved",child:null},Nn=(()=>{class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$T++}),this.uuid=lo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,i=new Mr,r=new Yi,s=new I(1,1,1);function o(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Tt},normalMatrix:{value:new Ve}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Vs.setFromAxisAngle(t,i),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,i){return Vs.setFromAxisAngle(t,i),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(xv,t)}rotateY(t){return this.rotateOnAxis(Mv,t)}rotateZ(t){return this.rotateOnAxis(Ev,t)}translateOnAxis(t,i){return _v.copy(t).applyQuaternion(this.quaternion),this.position.add(_v.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(xv,t)}translateY(t){return this.translateOnAxis(Mv,t)}translateZ(t){return this.translateOnAxis(Ev,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?mc.copy(t):mc.set(t,i,r);let s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gi.lookAt(sa,mc,this.up):Gi.lookAt(mc,sa,this.up),this.quaternion.setFromRotationMatrix(Gi),s&&(Gi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Gi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bv),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(YT),up.child=t,this.dispatchEvent(up),up.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bv),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,s=this.children.length;r<s;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,qT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,XT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let f=c[u];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(o(t.materials,this.material[c]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(o(t.animations,c))}}if(i){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),d=a(t.images),f=a(t.shapes),h=a(t.skeletons),g=a(t.animations),y=a(t.nodes);l.length>0&&(r.geometries=l),c.length>0&&(r.materials=c),u.length>0&&(r.textures=u),d.length>0&&(r.images=d),f.length>0&&(r.shapes=f),h.length>0&&(r.skeletons=h),g.length>0&&(r.animations=g),y.length>0&&(r.nodes=y)}return r.object=s,r;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}}return n.DEFAULT_UP=new I(0,1,0),n.DEFAULT_MATRIX_AUTO_UPDATE=!0,n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,n})(),ui=new I,Wi=new I,dp=new I,ji=new I,zs=new I,Gs=new I,Sv=new I,fp=new I,hp=new I,pp=new I,mp=new St,gp=new St,yp=new St,vr=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ui.subVectors(e,t),r.cross(ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ui.subVectors(r,t),Wi.subVectors(i,t),dp.subVectors(e,t);let o=ui.dot(ui),a=ui.dot(Wi),l=ui.dot(dp),c=Wi.dot(Wi),u=Wi.dot(dp),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(o,ji.y),l.addScaledVector(a,ji.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return mp.setScalar(0),gp.setScalar(0),yp.setScalar(0),mp.fromBufferAttribute(e,t),gp.fromBufferAttribute(e,i),yp.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(mp,s.x),o.addScaledVector(gp,s.y),o.addScaledVector(yp,s.z),o}static isFrontFacing(e,t,i,r){return ui.subVectors(i,t),Wi.subVectors(e,t),ui.cross(Wi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),Wi.subVectors(this.a,this.b),ui.cross(Wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;zs.subVectors(r,i),Gs.subVectors(s,i),fp.subVectors(e,i);let l=zs.dot(fp),c=Gs.dot(fp);if(l<=0&&c<=0)return t.copy(i);hp.subVectors(e,r);let u=zs.dot(hp),d=Gs.dot(hp);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(zs,o);pp.subVectors(e,s);let h=zs.dot(pp),g=Gs.dot(pp);if(g>=0&&h<=g)return t.copy(s);let y=h*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Gs,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return Sv.subVectors(s,r),a=(d-u)/(d-u+(h-g)),t.copy(r).addScaledVector(Sv,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(i).addScaledVector(zs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},A_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},gc={h:0,s:0,l:0};function vp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ge=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=nm(e,1),t=Xe(t,0,1),i=Xe(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=vp(o,s,e+1/3),this.g=vp(o,s,e),this.b=vp(o,s,e-1/3)}return dt.toWorkingColorSpace(this,r),this}setStyle(e,t=Sn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let i=A_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=Ys(e.r),this.g=Ys(e.g),this.b=Ys(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return dt.fromWorkingColorSpace(yn.copy(this),e),Math.round(Xe(yn.r*255,0,255))*65536+Math.round(Xe(yn.g*255,0,255))*256+Math.round(Xe(yn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(yn.copy(this),t);let i=yn.r,r=yn.g,s=yn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Sn){dt.fromWorkingColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,r=yn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(gc);let i=da(gr.h,gc.h,t),r=da(gr.s,gc.s,t),s=da(gr.l,gc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ge;Ge.NAMES=A_;var ZT=0,Ji=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZT++}),this.uuid=lo(),this.name="",this.type="Material",this.blending=Xr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Pc,this.blendEquation=xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$r,this.stencilZFail=$r,this.stencilZPass=$r,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Nc&&(i.blendSrc=this.blendSrc),this.blendDst!==Pc&&(i.blendDst=this.blendDst),this.blendEquation!==xr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$r&&(i.stencilFail=this.stencilFail),this.stencilZFail!==$r&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==$r&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bn=class extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mr,this.combine=Gp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var qt=new I,yc=new ae,vn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Np,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix3(e),this.setXY(t,yc.x,yc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Xs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=bn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array),r=bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=bn(t,this.array),i=bn(i,this.array),r=bn(r,this.array),s=bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Np&&(e.usage=this.usage),e}};var xa=class extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ma=class extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},JT=0,qn=new Tt,_p=new Nn,Ws=new I,Un=new Ti,oa=new Ti,sn=new I,Qt=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:JT++}),this.uuid=lo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(im(e)?Ma:xa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ve().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,i){return qn.makeTranslation(e,t,i),this.applyMatrix4(qn),this}scale(e,t,i){return qn.makeScale(e,t,i),this.applyMatrix4(qn),this}lookAt(e){return _p.lookAt(e),_p.updateMatrix(),this.applyMatrix4(_p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Un.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Un.min,oa.min),Un.expandByPoint(sn),sn.addVectors(Un.max,oa.max),Un.expandByPoint(sn)):(Un.expandByPoint(oa.min),Un.expandByPoint(oa.max))}Un.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(sn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)sn.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),sn.add(Ws)),r=Math.max(r,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new I,l[A]=new I;let c=new I,u=new I,d=new I,f=new ae,h=new ae,g=new ae,y=new I,m=new I;function p(A,S,E){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,E),f.fromBufferAttribute(s,A),h.fromBufferAttribute(s,S),g.fromBufferAttribute(s,E),u.sub(c),d.sub(c),h.sub(f),g.sub(f);let R=1/(h.x*g.y-g.x*h.y);isFinite(R)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(R),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(R),a[A].add(y),a[S].add(y),a[E].add(y),l[A].add(m),l[S].add(m),l[E].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,S=x.length;A<S;++A){let E=x[A],R=E.start,G=E.count;for(let z=R,X=R+G;z<X;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let _=new I,v=new I,T=new I,w=new I;function D(A){T.fromBufferAttribute(r,A),w.copy(T);let S=a[A];_.copy(S),_.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(w,S);let R=v.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,S=x.length;A<S;++A){let E=x[A],R=E.start,G=E.count;for(let z=R,X=R+G;z<X;z+=3)D(e.getX(z+0)),D(e.getX(z+1)),D(e.getX(z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new I,s=new I,o=new I,a=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?h=l[y]*a.data.stride+a.offset:h=l[y]*u;for(let p=0;p<u;p++)f[g++]=c[h++]}return new vn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wv=new Tt,Wr=new Js,vc=new Zi,Tv=new I,_c=new I,xc=new I,Mc=new I,xp=new I,Ec=new I,Cv=new I,bc=new I,ne=class extends Nn{constructor(e=new Qt,t=new Bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ec.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(xp.fromBufferAttribute(d,e),o?Ec.addScaledVector(xp,u):Ec.addScaledVector(xp.sub(t),u))}t.add(Ec)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),Wr.copy(e.ray).recast(e.near),!(vc.containsPoint(Wr.origin)===!1&&(Wr.intersectSphere(vc,Tv)===null||Wr.origin.distanceToSquared(Tv)>(e.far-e.near)**2))&&(wv.copy(s).invert(),Wr.copy(e.ray).applyMatrix4(wv),!(i.boundingBox!==null&&Wr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Wr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,T=_;v<T;v+=3){let w=a.getX(v),D=a.getX(v+1),A=a.getX(v+2);r=Sc(this,p,e,i,c,u,d,w,D,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let x=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);r=Sc(this,o,e,i,c,u,d,x,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),_=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,T=_;v<T;v+=3){let w=v,D=v+1,A=v+2;r=Sc(this,p,e,i,c,u,d,w,D,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let x=m,_=m+1,v=m+2;r=Sc(this,o,e,i,c,u,d,x,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function QT(n,e,t,i,r,s,o,a){let l;if(e.side===wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===qi,a),l===null)return null;bc.copy(a),bc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(bc);return c<t.near||c>t.far?null:{distance:c,point:bc.clone(),object:n}}function Sc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,_c),n.getVertexPosition(l,xc),n.getVertexPosition(c,Mc);let u=QT(n,e,t,i,_c,xc,Mc,Cv);if(u){let d=new I;vr.getBarycoord(Cv,_c,xc,Mc,d),r&&(u.uv=vr.getInterpolatedAttribute(r,a,l,c,d,new ae)),s&&(u.uv1=vr.getInterpolatedAttribute(s,a,l,c,d,new ae)),o&&(u.normal=vr.getInterpolatedAttribute(o,a,l,c,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};vr.getNormal(_c,xc,Mc,f.normal),u.face=f,u.barycoord=d}return u}var Kt=class n extends Qt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function g(y,m,p,x,_,v,T,w,D,A,S){let E=v/D,R=T/A,G=v/2,z=T/2,X=w/2,K=D+1,q=A+1,te=0,$=0,ue=new I;for(let ye=0;ye<q;ye++){let Ce=ye*R-z;for(let Qe=0;Qe<K;Qe++){let Dt=Qe*E-G;ue[y]=Dt*x,ue[m]=Ce*_,ue[p]=X,c.push(ue.x,ue.y,ue.z),ue[y]=0,ue[m]=0,ue[p]=w>0?1:-1,u.push(ue.x,ue.y,ue.z),d.push(Qe/D),d.push(1-ye/A),te+=1}}for(let ye=0;ye<A;ye++)for(let Ce=0;Ce<D;Ce++){let Qe=f+Ce+K*ye,Dt=f+Ce+K*(ye+1),Z=f+(Ce+1)+K*(ye+1),se=f+(Ce+1)+K*ye;l.push(Qe,Dt,se),l.push(Dt,Z,se),$+=6}a.addGroup(h,$,S),h+=$,f+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ls(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function _n(n){let e={};for(let t=0;t<n.length;t++){let i=ls(n[t]);for(let r in i)e[r]=i[r]}return e}function KT(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var R_={clone:ls,merge:_n},e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=t1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=KT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ea=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=Si}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},yr=new I,Dv=new ae,Iv=new ae,cn=class extends Ea{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,t){return this.getViewBounds(e,Dv,Iv),t.subVectors(Iv,Dv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ua*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,$s=1,Bc=class extends Nn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new cn(js,$s,e,t);r.layers=this.layers,this.add(r);let s=new cn(js,$s,e,t);s.layers=this.layers,this.add(s);let o=new cn(js,$s,e,t);o.layers=this.layers,this.add(o);let a=new cn(js,$s,e,t);a.layers=this.layers,this.add(a);let l=new cn(js,$s,e,t);l.layers=this.layers,this.add(l);let c=new cn(js,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Si)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ba=class extends Ii{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:rs,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vc=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ba(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:di}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Kt(5,5,5),s=new fi({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Ki});s.uniforms.tEquirect.value=t;let o=new ne(r,s),a=t.minFilter;return t.minFilter===wr&&(t.minFilter=di),new Bc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Sa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var wa=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mr,this.environmentIntensity=1,this.environmentRotation=new Mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Hc=class extends Ii{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Rn,u=Rn,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ta=class extends vn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qs=new Tt,Av=new Tt,wc=[],Rv=new Ti,n1=new Tt,aa=new ne,la=new Zi,Ks=class extends ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ta(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,n1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),Rv.copy(e.boundingBox).applyMatrix4(qs),this.boundingBox.union(Rv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qs),la.copy(e.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(i),e.ray.intersectsSphere(la)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,qs),Av.multiplyMatrices(i,qs),aa.matrixWorld=Av,aa.raycast(e,wc);for(let o=0,a=wc.length;o<a;o++){let l=wc[o];l.instanceId=s,l.object=this,t.push(l)}wc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hc(new Float32Array(r*this.count),r,this.count,Mu,hi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},Mp=new I,i1=new I,r1=new Ve,bi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Mp.subVectors(i,t).cross(i1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Mp),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||r1.getNormalMatrix(e),r=this.coplanarPoint(Mp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},jr=new Zi,Tc=new I,eo=class{constructor(e=new bi,t=new bi,i=new bi,r=new bi,s=new bi,o=new bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Si){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],h=r[8],g=r[9],y=r[10],m=r[11],p=r[12],x=r[13],_=r[14],v=r[15];if(i[0].setComponents(l-s,f-c,m-h,v-p).normalize(),i[1].setComponents(l+s,f+c,m+h,v+p).normalize(),i[2].setComponents(l+o,f+u,m+g,v+x).normalize(),i[3].setComponents(l-o,f-u,m-g,v-x).normalize(),i[4].setComponents(l-a,f-d,m-y,v-_).normalize(),t===Si)i[5].setComponents(l+a,f+d,m+y,v+_).normalize();else if(t===ga)i[5].setComponents(a,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){return jr.center.set(0,0,0),jr.radius=.7071067811865476,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Tc.x=r.normal.x>0?e.max.x:e.min.x,Tc.y=r.normal.y>0?e.max.y:e.min.y,Tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var to=class extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nv=new Tt,Pp=new Js,Cc=new Zi,Dc=new I,Ca=class extends Nn{constructor(e=new Qt,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(r),Cc.radius+=s,e.ray.intersectsSphere(Cc)===!1)return;Nv.copy(r).invert(),Pp.copy(e.ray).applyMatrix4(Nv);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=f,y=h;g<y;g++){let m=c.getX(g);Dc.fromBufferAttribute(d,m),Pv(Dc,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let g=f,y=h;g<y;g++)Dc.fromBufferAttribute(d,g),Pv(Dc,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Pv(n,e,t,i,r,s,o){let a=Pp.distanceSqToPoint(n);if(a<t){let l=new I;Pp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Vt=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var Da=class extends Ii{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ia=class extends Ii{constructor(e,t,i,r,s,o,a,l,c,u=qr){if(u!==qr&&u!==Jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===qr&&(i=Tr),i===void 0&&u===Jr&&(i=os),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Xn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ae:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],s=[],o=[],a=new I,l=new Tt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Xe(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Xe(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Aa=class extends Xn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zc=class extends Aa{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sm(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Ic=new I,Ep=new sm,bp=new sm,Sp=new sm,Er=class extends Xn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Ic.subVectors(r[0],r[1]).add(r[0]),c=Ic);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Ic.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ic),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),Ep.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,y,m),bp.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,y,m),Sp.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(Ep.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),bp.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Sp.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Ep.calc(l),bp.calc(l),Sp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function s1(n,e){let t=1-n;return t*t*e}function o1(n,e){return 2*(1-n)*n*e}function a1(n,e){return n*n*e}function fa(n,e,t,i){return s1(n,e)+o1(n,t)+a1(n,i)}function l1(n,e){let t=1-n;return t*t*t*e}function c1(n,e){let t=1-n;return 3*t*t*n*e}function u1(n,e){return 3*(1-n)*n*n*e}function d1(n,e){return n*n*n*e}function ha(n,e,t,i,r){return l1(n,e)+c1(n,t)+u1(n,i)+d1(n,r)}var Gc=class extends Xn{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ha(e,r.x,s.x,o.x,a.x),ha(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wc=class extends Xn{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ha(e,r.x,s.x,o.x,a.x),ha(e,r.y,s.y,o.y,a.y),ha(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jc=class extends Xn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends Xn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qc=class extends Xn{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(fa(e,r.x,s.x,o.x),fa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kr=class extends Xn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(fa(e,r.x,s.x,o.x),fa(e,r.y,s.y,o.y),fa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xc=class extends Xn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(Lv(a,l.x,c.x,u.x,d.x),Lv(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},f1=Object.freeze({__proto__:null,ArcCurve:zc,CatmullRomCurve3:Er,CubicBezierCurve:Gc,CubicBezierCurve3:Wc,EllipseCurve:Aa,LineCurve:jc,LineCurve3:$c,QuadraticBezierCurve:qc,QuadraticBezierCurve3:Kr,SplineCurve:Xc});var no=class n extends Qt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Xe(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,d=new I,f=new ae,h=new I,g=new I,y=new I,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,h.x=p*1,h.y=-m,h.z=p*0,y.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),l.push(h.x,h.y,h.z),y.copy(g)}for(let x=0;x<=t;x++){let _=i+x*u*r,v=Math.sin(_),T=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*v,d.y=e[w].y,d.z=e[w].x*T,o.push(d.x,d.y,d.z),f.x=x/t,f.y=w/(e.length-1),a.push(f.x,f.y);let D=l[3*w+0]*v,A=l[3*w+1],S=l[3*w+0]*T;c.push(D,A,S)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let v=_+x*e.length,T=v,w=v+e.length,D=v+e.length+1,A=v+1;s.push(T,w,A),s.push(D,A,w)}this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("uv",new ot(a,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var es=class n extends Qt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new I,u=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=i+d/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new ot(o,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ot=class n extends Qt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],g=0,y=[],m=i/2,p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(h,2));function x(){let v=new I,T=new I,w=0,D=(t-e)/i;for(let A=0;A<=s;A++){let S=[],E=A/s,R=E*(t-e)+e;for(let G=0;G<=r;G++){let z=G/r,X=z*l+a,K=Math.sin(X),q=Math.cos(X);T.x=R*K,T.y=-E*i+m,T.z=R*q,d.push(T.x,T.y,T.z),v.set(K,D,q).normalize(),f.push(v.x,v.y,v.z),h.push(z,1-E),S.push(g++)}y.push(S)}for(let A=0;A<r;A++)for(let S=0;S<s;S++){let E=y[S][A],R=y[S+1][A],G=y[S+1][A+1],z=y[S][A+1];(e>0||S!==0)&&(u.push(E,R,z),w+=3),(t>0||S!==s-1)&&(u.push(R,G,z),w+=3)}c.addGroup(p,w,0),p+=w}function _(v){let T=g,w=new ae,D=new I,A=0,S=v===!0?e:t,E=v===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,m*E,0),f.push(0,E,0),h.push(.5,.5),g++;let R=g;for(let G=0;G<=r;G++){let X=G/r*l+a,K=Math.cos(X),q=Math.sin(X);D.x=S*q,D.y=m*E,D.z=S*K,d.push(D.x,D.y,D.z),f.push(0,E,0),w.x=K*.5+.5,w.y=q*.5*E+.5,h.push(w.x,w.y),g++}for(let G=0;G<r;G++){let z=T+G,X=R+G;v===!0?u.push(X,X+1,z):u.push(X+1,X,z),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yn=class n extends Ot{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},io=class n extends Qt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new ot(s,3)),this.setAttribute("normal",new ot(s.slice(),3)),this.setAttribute("uv",new ot(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new I,v=new I,T=new I;for(let w=0;w<t.length;w+=3)h(t[w+0],_),h(t[w+1],v),h(t[w+2],T),l(_,v,T,x)}function l(x,_,v,T){let w=T+1,D=[];for(let A=0;A<=w;A++){D[A]=[];let S=x.clone().lerp(v,A/w),E=_.clone().lerp(v,A/w),R=w-A;for(let G=0;G<=R;G++)G===0&&A===w?D[A][G]=S:D[A][G]=S.clone().lerp(E,G/R)}for(let A=0;A<w;A++)for(let S=0;S<2*(w-A)-1;S++){let E=Math.floor(S/2);S%2===0?(f(D[A][E+1]),f(D[A+1][E]),f(D[A][E])):(f(D[A][E+1]),f(D[A+1][E+1]),f(D[A+1][E]))}}function c(x){let _=new I;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(x),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function u(){let x=new I;for(let _=0;_<s.length;_+=3){x.x=s[_+0],x.y=s[_+1],x.z=s[_+2];let v=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;o.push(v,1-T)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let _=o[x+0],v=o[x+2],T=o[x+4],w=Math.max(_,v,T),D=Math.min(_,v,T);w>.9&&D<.1&&(_<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function h(x,_){let v=x*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let x=new I,_=new I,v=new I,T=new I,w=new ae,D=new ae,A=new ae;for(let S=0,E=0;S<s.length;S+=9,E+=6){x.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),w.set(o[E+0],o[E+1]),D.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),T.copy(x).add(_).add(v).divideScalar(3);let R=m(T);y(w,E+0,x,R),y(D,E+2,_,R),y(A,E+4,v,R)}}function y(x,_,v,T){T<0&&x.x===1&&(o[_]=x.x-1),v.x===0&&v.z===0&&(o[_]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ra=class n extends io{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Na=class n extends io{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Pa=class n extends io{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},La=class n extends Qt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,h=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let x=p*f-o;for(let _=0;_<c;_++){let v=_*d-s;g.push(v,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let _=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),w=x+1+c*p;h.push(_,v,w),h.push(v,T,w)}this.setIndex(h),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},ts=class n extends Qt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],d=e,f=(t-e)/r,h=new I,g=new ae;for(let y=0;y<=r;y++){for(let m=0;m<=i;m++){let p=s+m/i*o;h.x=d*Math.cos(p),h.y=d*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let y=0;y<r;y++){let m=y*(i+1);for(let p=0;p<i;p++){let x=p+m,_=x,v=x+i+1,T=x+i+2,w=x+1;a.push(_,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var on=class n extends Qt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new I,f=new I,h=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let x=[],_=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let w=T/t;d.x=-e*Math.cos(r+w*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(r+w*s)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(w+v,1-_),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let _=u[p][x+1],v=u[p][x],T=u[p+1][x],w=u[p+1][x+1];(p!==0||o>0)&&h.push(_,v,w),(p!==i-1||l<Math.PI)&&h.push(v,T,w)}this.setIndex(h),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ns=class n extends Qt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new I,d=new I,f=new I;for(let h=0;h<=i;h++)for(let g=0;g<=r;g++){let y=g/r*s,m=h/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=r;g++){let y=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,p=(r+1)*(h-1)+g,x=(r+1)*h+g;o.push(y,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(l,3)),this.setAttribute("uv",new ot(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Qi=class n extends Qt{constructor(e=new Kr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new ae,u=new I,d=[],f=[],h=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(h,2));function y(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),x(),p()}function m(_){u=e.getPointAt(_/t,u);let v=o.normals[_],T=o.binormals[_];for(let w=0;w<=r;w++){let D=w/r*Math.PI*2,A=Math.sin(D),S=-Math.cos(D);l.x=S*v.x+A*T.x,l.y=S*v.y+A*T.y,l.z=S*v.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=r;v++){let T=(r+1)*(_-1)+(v-1),w=(r+1)*_+(v-1),D=(r+1)*_+v,A=(r+1)*(_-1)+v;g.push(T,w,A),g.push(w,D,A)}}function x(){for(let _=0;_<=t;_++)for(let v=0;v<=r;v++)c.x=_/t,c.y=v/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new f1[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var xt=class extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kp,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Yc=class extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zc=class extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ac(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function h1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var is=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends is{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dp,endingEnd:Dp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ip:s=e,a=2*t-i;break;case Ap:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ip:o=e,l=2*i-t;break;case Ap:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-h)*m+(1.5+h)*y+.5*g,v=h*m-h*y;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+x*o[c+T]+_*o[l+T]+v*o[d+T];return s}},Qc=class extends is{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},Kc=class extends is{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Zn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ac(t,this.TimeBufferType),this.values=Ac(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ac(e.times,Array),values:Ac(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pa:t=this.InterpolantFactoryMethodDiscrete;break;case Fc:t=this.InterpolantFactoryMethodLinear;break;case Rc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&h1(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Rc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,h=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[f+g]||y!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Fc;var br=class extends Zn{constructor(e,t,i){super(e,t,i)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=pa;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var eu=class extends Zn{};eu.prototype.ValueTypeName="color";var tu=class extends Zn{};tu.prototype.ValueTypeName="number";var nu=class extends is{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Fa=class extends Zn{InterpolantFactoryMethodLinear(e){return new nu(this.times,this.values,this.getValueSize(),e)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Zn{constructor(e,t,i){super(e,t,i)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=pa;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var iu=class extends Zn{};iu.prototype.ValueTypeName="vector";var ro=class extends Nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Oa=class extends ro{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wp=new Tt,Fv=new I,Ov=new I,ru=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Fv.setFromMatrixPosition(e.matrixWorld),t.position.copy(Fv),Ov.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ov),t.updateMatrixWorld(),wp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wp),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(wp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var kv=new Tt,ca=new I,Tp=new I,Lp=class extends ru{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ae(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ca.setFromMatrixPosition(e.matrixWorld),i.position.copy(ca),Tp.copy(i.position),Tp.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Tp),i.updateMatrixWorld(),r.makeTranslation(-ca.x,-ca.y,-ca.z),kv.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kv)}},ka=class extends ro{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Lp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ua=class extends Ea{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fp=class extends ru{constructor(){super(new Ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},so=class extends ro{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new Fp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var su=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ba=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uv(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Uv();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Uv(){return performance.now()}var om="\\[\\]\\.:\\/",p1=new RegExp("["+om+"]","g"),am="[^"+om+"]",m1="[^"+om.replace("\\.","")+"]",g1=/((?:WC+[\/:])*)/.source.replace("WC",am),y1=/(WCOD+)?/.source.replace("WCOD",m1),v1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",am),_1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",am),x1=new RegExp("^"+g1+y1+v1+_1+"$"),M1=["material","materials","bones","map"],Op=class{constructor(e,t,i){let r=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=(()=>{class n{constructor(t,i,r){this.path=i,this.parsedPath=r||n.parseTrackName(i),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,i,r):new n(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p1,"")}static parseTrackName(t){let i=x1.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=r.nodeName.substring(s+1);M1.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===i||l.uuid===i)return l;let c=r(l.children);if(c)return c}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)t[i++]=r[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,s=i.propertyName,o=i.propertyIndex;if(t||(t=n.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}return n.Composite=Op,n})();Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray];Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var eO=new Float32Array(1);var Bv=new Tt,Va=class{constructor(e,t,i=0,r=1/0){this.ray=new Js(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Bv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bv),this}intersectObject(e,t=!0,i=[]){return kp(e,this,i,t),i.sort(Vv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)kp(e[r],this,i,t);return i.sort(Vv),i}};function Vv(n,e){return n.distance-e.distance}function kp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)kp(s[o],e,t,!0)}}function lm(n,e,t,i){let r=E1(i);switch(t){case qp:return n*e;case Yp:return n*e;case Zp:return n*e*2;case Mu:return n*e/r.components*r.byteLength;case Eu:return n*e/r.components*r.byteLength;case Jp:return n*e*2/r.components*r.byteLength;case bu:return n*e*2/r.components*r.byteLength;case Xp:return n*e*3/r.components*r.byteLength;case Jn:return n*e*4/r.components*r.byteLength;case Su:return n*e*4/r.components*r.byteLength;case Ga:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ja:case $a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tu:case Du:return Math.max(n,16)*Math.max(e,8)/4;case wu:case Cu:return Math.max(n,8)*Math.max(e,8)/2;case Iu:case Au:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ru:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Lu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ku:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qa:case $u:case qu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Qp:case Xu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yu:case Zu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function E1(n){switch(n){case Di:case Wp:return{byteLength:1,components:1};case oo:case jp:case ao:return{byteLength:2,components:1};case _u:case xu:return{byteLength:2,components:4};case Tr:case vu:case hi:return{byteLength:4,components:1};case $p:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function tx(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function S1(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],y=d[h];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let y=d[h];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var w1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,C1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,D1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,N1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,L1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,F1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,U1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,B1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,X1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Y1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Z1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tC="gl_FragColor = linearToOutputTexel( gl_FragColor );",nC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sC=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,oC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aC=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,uC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fC=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mC=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gC=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,yC=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,vC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_C=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MC=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,EC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,bC=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,SC=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,wC=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,TC=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CC=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,DC=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IC=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AC=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,RC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,NC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,LC=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,FC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,BC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,HC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,GC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,WC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$C=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,XC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ZC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,JC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,eD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oD=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,aD=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,cD=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,uD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dD=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,fD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hD=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,pD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yD=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,vD=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_D=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,MD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ED=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,SD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wD=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CD=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ID=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AD=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,RD=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ND=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,PD=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,LD=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,FD=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OD=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kD=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UD=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,BD=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VD=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,HD=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zD=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,GD=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,WD=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,jD=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,$D=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qD=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XD=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,YD=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ZD=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,JD=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QD=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,KD=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,eI=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tI=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nI=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iI=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qe={alphahash_fragment:w1,alphahash_pars_fragment:T1,alphamap_fragment:C1,alphamap_pars_fragment:D1,alphatest_fragment:I1,alphatest_pars_fragment:A1,aomap_fragment:R1,aomap_pars_fragment:N1,batching_pars_vertex:P1,batching_vertex:L1,begin_vertex:F1,beginnormal_vertex:O1,bsdfs:k1,iridescence_fragment:U1,bumpmap_pars_fragment:B1,clipping_planes_fragment:V1,clipping_planes_pars_fragment:H1,clipping_planes_pars_vertex:z1,clipping_planes_vertex:G1,color_fragment:W1,color_pars_fragment:j1,color_pars_vertex:$1,color_vertex:q1,common:X1,cube_uv_reflection_fragment:Y1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:J1,displacementmap_vertex:Q1,emissivemap_fragment:K1,emissivemap_pars_fragment:eC,colorspace_fragment:tC,colorspace_pars_fragment:nC,envmap_fragment:iC,envmap_common_pars_fragment:rC,envmap_pars_fragment:sC,envmap_pars_vertex:oC,envmap_physical_pars_fragment:yC,envmap_vertex:aC,fog_vertex:lC,fog_pars_vertex:cC,fog_fragment:uC,fog_pars_fragment:dC,gradientmap_pars_fragment:fC,lightmap_pars_fragment:hC,lights_lambert_fragment:pC,lights_lambert_pars_fragment:mC,lights_pars_begin:gC,lights_toon_fragment:vC,lights_toon_pars_fragment:_C,lights_phong_fragment:xC,lights_phong_pars_fragment:MC,lights_physical_fragment:EC,lights_physical_pars_fragment:bC,lights_fragment_begin:SC,lights_fragment_maps:wC,lights_fragment_end:TC,logdepthbuf_fragment:CC,logdepthbuf_pars_fragment:DC,logdepthbuf_pars_vertex:IC,logdepthbuf_vertex:AC,map_fragment:RC,map_pars_fragment:NC,map_particle_fragment:PC,map_particle_pars_fragment:LC,metalnessmap_fragment:FC,metalnessmap_pars_fragment:OC,morphinstance_vertex:kC,morphcolor_vertex:UC,morphnormal_vertex:BC,morphtarget_pars_vertex:VC,morphtarget_vertex:HC,normal_fragment_begin:zC,normal_fragment_maps:GC,normal_pars_fragment:WC,normal_pars_vertex:jC,normal_vertex:$C,normalmap_pars_fragment:qC,clearcoat_normal_fragment_begin:XC,clearcoat_normal_fragment_maps:YC,clearcoat_pars_fragment:ZC,iridescence_pars_fragment:JC,opaque_fragment:QC,packing:KC,premultiplied_alpha_fragment:eD,project_vertex:tD,dithering_fragment:nD,dithering_pars_fragment:iD,roughnessmap_fragment:rD,roughnessmap_pars_fragment:sD,shadowmap_pars_fragment:oD,shadowmap_pars_vertex:aD,shadowmap_vertex:lD,shadowmask_pars_fragment:cD,skinbase_vertex:uD,skinning_pars_vertex:dD,skinning_vertex:fD,skinnormal_vertex:hD,specularmap_fragment:pD,specularmap_pars_fragment:mD,tonemapping_fragment:gD,tonemapping_pars_fragment:yD,transmission_fragment:vD,transmission_pars_fragment:_D,uv_pars_fragment:xD,uv_pars_vertex:MD,uv_vertex:ED,worldpos_vertex:bD,background_vert:SD,background_frag:wD,backgroundCube_vert:TD,backgroundCube_frag:CD,cube_vert:DD,cube_frag:ID,depth_vert:AD,depth_frag:RD,distanceRGBA_vert:ND,distanceRGBA_frag:PD,equirect_vert:LD,equirect_frag:FD,linedashed_vert:OD,linedashed_frag:kD,meshbasic_vert:UD,meshbasic_frag:BD,meshlambert_vert:VD,meshlambert_frag:HD,meshmatcap_vert:zD,meshmatcap_frag:GD,meshnormal_vert:WD,meshnormal_frag:jD,meshphong_vert:$D,meshphong_frag:qD,meshphysical_vert:XD,meshphysical_frag:YD,meshtoon_vert:ZD,meshtoon_frag:JD,points_vert:QD,points_frag:KD,shadow_vert:eI,shadow_frag:tI,sprite_vert:nI,sprite_frag:iI},oe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Ai={basic:{uniforms:_n([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:_n([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:_n([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:_n([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:_n([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:_n([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:_n([oe.points,oe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:_n([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:_n([oe.common,oe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:_n([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:_n([oe.sprite,oe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:_n([oe.common,oe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:_n([oe.lights,oe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ai.physical={uniforms:_n([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var Ju={r:0,b:0,g:0},cs=new Mr,rI=new Tt;function sI(n,e,t,i,r,s,o){let a=new Ge(0),l=s===!0?0:1,c,u,d=null,f=0,h=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function y(_){let v=!1,T=g(_);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===Ha)?(u===void 0&&(u=new ne(new Kt(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ls(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),cs.copy(v.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(rI.makeRotationFromEuler(cs)),u.material.toneMapped=dt.getTransfer(T.colorSpace)!==wt,(d!==T||f!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new ne(new La(2,2),new fi({name:"BackgroundMaterial",uniforms:ls(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=dt.getTransfer(T.colorSpace)!==wt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Ju,rm(n)),i.buffers.color.setClear(Ju.r,Ju.g,Ju.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:y,addToRenderList:m,dispose:x}}function oI(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(E,R,G,z,X){let K=!1,q=d(z,G,R);s!==q&&(s=q,c(s.object)),K=h(E,z,G,X),K&&g(E,z,G,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,v(E,R,G,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function d(E,R,G){let z=G.wireframe===!0,X=i[E.id];X===void 0&&(X={},i[E.id]=X);let K=X[R.id];K===void 0&&(K={},X[R.id]=K);let q=K[z];return q===void 0&&(q=f(l()),K[z]=q),q}function f(E){let R=[],G=[],z=[];for(let X=0;X<t;X++)R[X]=0,G[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:z,object:E,attributes:{},index:null}}function h(E,R,G,z){let X=s.attributes,K=R.attributes,q=0,te=G.getAttributes();for(let $ in te)if(te[$].location>=0){let ye=X[$],Ce=K[$];if(Ce===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(Ce=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(Ce=E.instanceColor)),ye===void 0||ye.attribute!==Ce||Ce&&ye.data!==Ce.data)return!0;q++}return s.attributesNum!==q||s.index!==z}function g(E,R,G,z){let X={},K=R.attributes,q=0,te=G.getAttributes();for(let $ in te)if(te[$].location>=0){let ye=K[$];ye===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ye=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ye=E.instanceColor));let Ce={};Ce.attribute=ye,ye&&ye.data&&(Ce.data=ye.data),X[$]=Ce,q++}s.attributes=X,s.attributesNum=q,s.index=z}function y(){let E=s.newAttributes;for(let R=0,G=E.length;R<G;R++)E[R]=0}function m(E){p(E,0)}function p(E,R){let G=s.newAttributes,z=s.enabledAttributes,X=s.attributeDivisors;G[E]=1,z[E]===0&&(n.enableVertexAttribArray(E),z[E]=1),X[E]!==R&&(n.vertexAttribDivisor(E,R),X[E]=R)}function x(){let E=s.newAttributes,R=s.enabledAttributes;for(let G=0,z=R.length;G<z;G++)R[G]!==E[G]&&(n.disableVertexAttribArray(G),R[G]=0)}function _(E,R,G,z,X,K,q){q===!0?n.vertexAttribIPointer(E,R,G,X,K):n.vertexAttribPointer(E,R,G,z,X,K)}function v(E,R,G,z){y();let X=z.attributes,K=G.getAttributes(),q=R.defaultAttributeValues;for(let te in K){let $=K[te];if($.location>=0){let ue=X[te];if(ue===void 0&&(te==="instanceMatrix"&&E.instanceMatrix&&(ue=E.instanceMatrix),te==="instanceColor"&&E.instanceColor&&(ue=E.instanceColor)),ue!==void 0){let ye=ue.normalized,Ce=ue.itemSize,Qe=e.get(ue);if(Qe===void 0)continue;let Dt=Qe.buffer,Z=Qe.type,se=Qe.bytesPerElement,Se=Z===n.INT||Z===n.UNSIGNED_INT||ue.gpuType===vu;if(ue.isInterleavedBufferAttribute){let de=ue.data,Ne=de.stride,Fe=ue.offset;if(de.isInstancedInterleavedBuffer){for(let Ke=0;Ke<$.locationSize;Ke++)p($.location+Ke,de.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ke=0;Ke<$.locationSize;Ke++)m($.location+Ke);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let Ke=0;Ke<$.locationSize;Ke++)_($.location+Ke,Ce/$.locationSize,Z,ye,Ne*se,(Fe+Ce/$.locationSize*Ke)*se,Se)}else{if(ue.isInstancedBufferAttribute){for(let de=0;de<$.locationSize;de++)p($.location+de,ue.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let de=0;de<$.locationSize;de++)m($.location+de);n.bindBuffer(n.ARRAY_BUFFER,Dt);for(let de=0;de<$.locationSize;de++)_($.location+de,Ce/$.locationSize,Z,ye,Ce*se,Ce/$.locationSize*de*se,Se)}}else if(q!==void 0){let ye=q[te];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv($.location,ye);break;case 3:n.vertexAttrib3fv($.location,ye);break;case 4:n.vertexAttrib4fv($.location,ye);break;default:n.vertexAttrib1fv($.location,ye)}}}}x()}function T(){A();for(let E in i){let R=i[E];for(let G in R){let z=R[G];for(let X in z)u(z[X].object),delete z[X];delete R[G]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let R=i[E.id];for(let G in R){let z=R[G];for(let X in z)u(z[X].object),delete z[X];delete R[G]}delete i[E.id]}function D(E){for(let R in i){let G=i[R];if(G[E.id]===void 0)continue;let z=G[E.id];for(let X in z)u(z[X].object),delete z[X];delete G[E.id]}}function A(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function aI(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];t.update(h,i,1)}function l(c,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*f[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function lI(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==Jn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let A=D===ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==Di&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==hi&&!A)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function cI(n){let e=this,t=null,i=0,r=!1,s=!1,o=new bi,a=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let x=s?0:i,_=x*4,v=p.clippingState||null;l.value=v,v=u(g,f,_,h);for(let T=0;T!==_;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=h+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=h;_!==y;++_,v+=4)o.copy(d[_]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function uI(n){let e=new WeakMap;function t(o,a){return a===mu?o.mapping=rs:a===gu&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===mu||a===gu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Vc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var uo=4,N_=[.125,.215,.35,.446,.526,.582],fs=20,cm=new Ua,P_=new Ge,um=null,dm=0,fm=0,hm=!1,ds=(1+Math.sqrt(5))/2,co=1/ds,L_=[new I(-ds,co,0),new I(ds,co,0),new I(-co,0,ds),new I(co,0,ds),new I(0,ds,-co),new I(0,ds,co),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],ed=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){um=this._renderer.getRenderTarget(),dm=this._renderer.getActiveCubeFace(),fm=this._renderer.getActiveMipmapLevel(),hm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(um,dm,fm),this._renderer.xr.enabled=hm,e.scissorTest=!1,Qu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),um=this._renderer.getRenderTarget(),dm=this._renderer.getActiveCubeFace(),fm=this._renderer.getActiveMipmapLevel(),hm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:di,minFilter:di,generateMipmaps:!1,type:ao,format:Jn,colorSpace:Qr,depthBuffer:!1},r=F_(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=F_(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dI(s)),this._blurMaterial=fI(s,e,t)}return r}_compileMaterial(e){let t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,cm)}_sceneToCubeUV(e,t,i,r){let a=new cn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(P_),u.toneMapping=er,u.autoClear=!1;let h=new Bn({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),g=new ne(new Kt,h),y=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,y=!0):(h.color.copy(P_),y=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Qu(r,x*_,p>2?_:0,_,_),u.setRenderTarget(r),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===rs||e.mapping===ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=k_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=O_());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ne(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Qu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,cm)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=L_[(r-s-1)%L_.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ne(this._lodPlanes[r],c),f=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*fs-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):fs;m>fs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let p=[],x=0;for(let D=0;D<fs;++D){let A=D/y,S=Math.exp(-A*A/2);p.push(S),D===0?x+=S:D<m&&(x+=2*S)}for(let D=0;D<p.length;D++)p[D]=p[D]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let v=this._sizeLods[r],T=3*v*(r>_-uo?r-_+uo:0),w=4*(this._cubeSize-v);Qu(t,T,w,3*v,2*v),l.setRenderTarget(t),l.render(d,cm)}};function dI(n){let e=[],t=[],i=[],r=n,s=n-uo+1+N_.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-uo?l=N_[o-n+uo-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,y=3,m=2,p=1,x=new Float32Array(y*g*h),_=new Float32Array(m*g*h),v=new Float32Array(p*g*h);for(let w=0;w<h;w++){let D=w%3*2/3-1,A=w>2?0:-1,S=[D,A,0,D+2/3,A,0,D+2/3,A+1,0,D,A,0,D+2/3,A+1,0,D,A+1,0];x.set(S,y*g*w),_.set(f,m*g*w);let E=[w,w,w,w,w,w];v.set(E,p*g*w)}let T=new Qt;T.setAttribute("position",new vn(x,y)),T.setAttribute("uv",new vn(_,m)),T.setAttribute("faceIndex",new vn(v,p)),e.push(T),r>uo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function F_(n,e,t){let i=new wi(n,e,t);return i.texture.mapping=Ha,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Qu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function fI(n,e,t){let i=new Float32Array(fs),r=new I(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function O_(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function k_(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ki,depthTest:!1,depthWrite:!1})}function bm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hI(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===mu||l===gu,u=l===rs||l===ss;if(c||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new ed(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new ed(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function pI(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&as("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function mI(n,e,t,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let h=s.get(f);h&&(e.remove(h),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let h in f)e.update(f[h],n.ARRAY_BUFFER)}function c(d){let f=[],h=d.index,g=d.attributes.position,y=0;if(h!==null){let x=h.array;y=h.version;for(let _=0,v=x.length;_<v;_+=3){let T=x[_+0],w=x[_+1],D=x[_+2];f.push(T,w,w,D,D,T)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let T=_+0,w=_+1,D=_+2;f.push(T,w,w,D,D,T)}}else return;let m=new(im(f)?Ma:xa)(f,1);m.version=y;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){let f=s.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function gI(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,f*o,g),t.update(h,i,g))}function u(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function d(f,h,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,h[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,f,0,y,0,g);let p=0;for(let x=0;x<g;x++)p+=h[x]*y[x];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function yI(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function vI(n,e,t){let i=new WeakMap,r=new St;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let E=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var h=E;f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;g===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let D=new Float32Array(T*w*4*d),A=new _a(D,T,w,d);A.type=hi,A.needsUpdate=!0;let S=v*4;for(let R=0;R<d;R++){let G=p[R],z=x[R],X=_[R],K=T*w*4*R;for(let q=0;q<G.count;q++){let te=q*S;g===!0&&(r.fromBufferAttribute(G,q),D[K+te+0]=r.x,D[K+te+1]=r.y,D[K+te+2]=r.z,D[K+te+3]=0),y===!0&&(r.fromBufferAttribute(z,q),D[K+te+4]=r.x,D[K+te+5]=r.y,D[K+te+6]=r.z,D[K+te+7]=0),m===!0&&(r.fromBufferAttribute(X,q),D[K+te+8]=r.x,D[K+te+9]=r.y,D[K+te+10]=r.z,D[K+te+11]=X.itemSize===4?r.w:1)}}f={count:d,texture:A,size:new ae(T,w)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];let y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function _I(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var nx=new Ii,U_=new Ia(1,1),ix=new _a,rx=new Uc,sx=new ba,B_=[],V_=[],H_=new Float32Array(16),z_=new Float32Array(9),G_=new Float32Array(4);function ho(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=B_[r];if(s===void 0&&(s=new Float32Array(r),B_[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function nd(n,e){let t=V_[e];t===void 0&&(t=new Int32Array(e),V_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function MI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function EI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function bI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function SI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;G_.set(i),n.uniformMatrix2fv(this.addr,!1,G_),tn(t,i)}}function wI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;z_.set(i),n.uniformMatrix3fv(this.addr,!1,z_),tn(t,i)}}function TI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;H_.set(i),n.uniformMatrix4fv(this.addr,!1,H_),tn(t,i)}}function CI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function DI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function II(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function AI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function RI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function NI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function PI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function LI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function FI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(U_.compareFunction=em,s=U_):s=nx,t.setTexture2D(e||s,r)}function OI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rx,r)}function kI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||sx,r)}function UI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ix,r)}function BI(n){switch(n){case 5126:return xI;case 35664:return MI;case 35665:return EI;case 35666:return bI;case 35674:return SI;case 35675:return wI;case 35676:return TI;case 5124:case 35670:return CI;case 35667:case 35671:return DI;case 35668:case 35672:return II;case 35669:case 35673:return AI;case 5125:return RI;case 36294:return NI;case 36295:return PI;case 36296:return LI;case 35678:case 36198:case 36298:case 36306:case 35682:return FI;case 35679:case 36299:case 36307:return OI;case 35680:case 36300:case 36308:case 36293:return kI;case 36289:case 36303:case 36311:case 36292:return UI}}function VI(n,e){n.uniform1fv(this.addr,e)}function HI(n,e){let t=ho(e,this.size,2);n.uniform2fv(this.addr,t)}function zI(n,e){let t=ho(e,this.size,3);n.uniform3fv(this.addr,t)}function GI(n,e){let t=ho(e,this.size,4);n.uniform4fv(this.addr,t)}function WI(n,e){let t=ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function jI(n,e){let t=ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $I(n,e){let t=ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qI(n,e){n.uniform1iv(this.addr,e)}function XI(n,e){n.uniform2iv(this.addr,e)}function YI(n,e){n.uniform3iv(this.addr,e)}function ZI(n,e){n.uniform4iv(this.addr,e)}function JI(n,e){n.uniform1uiv(this.addr,e)}function QI(n,e){n.uniform2uiv(this.addr,e)}function KI(n,e){n.uniform3uiv(this.addr,e)}function eA(n,e){n.uniform4uiv(this.addr,e)}function tA(n,e,t){let i=this.cache,r=e.length,s=nd(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||nx,s[o])}function nA(n,e,t){let i=this.cache,r=e.length,s=nd(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rx,s[o])}function iA(n,e,t){let i=this.cache,r=e.length,s=nd(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||sx,s[o])}function rA(n,e,t){let i=this.cache,r=e.length,s=nd(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ix,s[o])}function sA(n){switch(n){case 5126:return VI;case 35664:return HI;case 35665:return zI;case 35666:return GI;case 35674:return WI;case 35675:return jI;case 35676:return $I;case 5124:case 35670:return qI;case 35667:case 35671:return XI;case 35668:case 35672:return YI;case 35669:case 35673:return ZI;case 5125:return JI;case 36294:return QI;case 36295:return KI;case 36296:return eA;case 35678:case 36198:case 36298:case 36306:case 35682:return tA;case 35679:case 36299:case 36307:return nA;case 35680:case 36300:case 36308:case 36293:return iA;case 36289:case 36303:case 36311:case 36292:return rA}}var mm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=BI(t.type)}},gm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sA(t.type)}},ym=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},pm=/(\w+)(\])?(\[|\.)?/g;function W_(n,e){n.seq.push(e),n.map[e.id]=e}function oA(n,e,t){let i=n.name,r=i.length;for(pm.lastIndex=0;;){let s=pm.exec(i),o=pm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){W_(t,c===void 0?new mm(a,n,e):new gm(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new ym(a),W_(t,d)),t=d}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);oA(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function j_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var aA=37297,lA=0;function cA(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $_=new Ve;function uA(n){dt._getMatrix($_,dt.workingColorSpace,n);let e=`mat3( ${$_.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case ma:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function q_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+cA(n.getShaderSource(e),o)}else return r}function dA(n,e){let t=uA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fA(n,e){let t;switch(e){case c_:t="Linear";break;case u_:t="Reinhard";break;case d_:t="Cineon";break;case pu:t="ACESFilmic";break;case h_:t="AgX";break;case p_:t="Neutral";break;case f_:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ku=new I;function hA(){dt.getLuminanceCoefficients(Ku);let n=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function mA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function gA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ya(n){return n!==""}function X_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Y_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yA=/^[ \t]*#include +<([\w\d./]+)>/gm;function vm(n){return n.replace(yA,_A)}var vA=new Map;function _A(n,e){let t=qe[e];if(t===void 0){let i=vA.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return vm(t)}var xA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Z_(n){return n.replace(xA,MA)}function MA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function J_(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function EA(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ou?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ci&&(e="SHADOWMAP_TYPE_VSM"),e}function bA(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case ss:e="ENVMAP_TYPE_CUBE";break;case Ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function SA(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ss&&(e="ENVMAP_MODE_REFRACTION"),e}function wA(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gp:e="ENVMAP_BLENDING_MULTIPLY";break;case a_:e="ENVMAP_BLENDING_MIX";break;case l_:e="ENVMAP_BLENDING_ADD";break}return e}function TA(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function CA(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=EA(t),c=bA(t),u=SA(t),d=wA(t),f=TA(t),h=pA(t),g=mA(s),y=r.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ya).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ya).join(`
`),p.length>0&&(p+=`
`)):(m=[J_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),p=[J_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?qe.tonemapping_pars_fragment:"",t.toneMapping!==er?fA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,dA("linearToOutputTexel",t.outputColorSpace),hA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ya).join(`
`)),o=vm(o),o=X_(o,t),o=Y_(o,t),a=vm(a),a=X_(a,t),a=Y_(a,t),o=Z_(o),a=Z_(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+o,v=x+p+a,T=j_(r,r.VERTEX_SHADER,_),w=j_(r,r.FRAGMENT_SHADER,v);r.attachShader(y,T),r.attachShader(y,w),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function D(R){if(n.debug.checkShaderErrors){let G=r.getProgramInfoLog(y).trim(),z=r.getShaderInfoLog(T).trim(),X=r.getShaderInfoLog(w).trim(),K=!0,q=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,T,w);else{let te=q_(r,T,"vertex"),$=q_(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+te+`
`+$)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||X==="")&&(q=!1);q&&(R.diagnostics={runnable:K,programLog:G,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:p}})}r.deleteShader(T),r.deleteShader(w),A=new fo(r,y),S=gA(r,y)}let A;this.getUniforms=function(){return A===void 0&&D(this),A};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(y,aA)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lA++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=w,this}var DA=0,_m=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new xm(e),t.set(e,i)),i}},xm=class{constructor(e){this.id=DA++,this.code=e,this.usedTimes=0}};function IA(n,e,t,i,r,s,o){let a=new Qs,l=new _m,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,E,R,G,z){let X=G.fog,K=z.geometry,q=S.isMeshStandardMaterial?G.environment:null,te=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),$=te&&te.mapping===Ha?te.image.height:null,ue=g[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let ye=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ce=ye!==void 0?ye.length:0,Qe=0;K.morphAttributes.position!==void 0&&(Qe=1),K.morphAttributes.normal!==void 0&&(Qe=2),K.morphAttributes.color!==void 0&&(Qe=3);let Dt,Z,se,Se;if(ue){let Mt=Ai[ue];Dt=Mt.vertexShader,Z=Mt.fragmentShader}else Dt=S.vertexShader,Z=S.fragmentShader,l.update(S),se=l.getVertexShaderID(S),Se=l.getFragmentShaderID(S);let de=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),Fe=z.isInstancedMesh===!0,Ke=z.isBatchedMesh===!0,Ut=!!S.map,at=!!S.matcap,jt=!!te,N=!!S.aoMap,Vn=!!S.lightMap,nt=!!S.bumpMap,it=!!S.normalMap,De=!!S.displacementMap,Lt=!!S.emissiveMap,Te=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,B=S.clearcoat>0,J=S.dispersion>0,ee=S.iridescence>0,Y=S.sheen>0,we=S.transmission>0,fe=M&&!!S.anisotropyMap,ve=B&&!!S.clearcoatMap,lt=B&&!!S.clearcoatNormalMap,re=B&&!!S.clearcoatRoughnessMap,_e=ee&&!!S.iridescenceMap,Re=ee&&!!S.iridescenceThicknessMap,Pe=Y&&!!S.sheenColorMap,xe=Y&&!!S.sheenRoughnessMap,rt=!!S.specularMap,We=!!S.specularColorMap,At=!!S.specularIntensityMap,P=we&&!!S.transmissionMap,le=we&&!!S.thicknessMap,j=!!S.gradientMap,Q=!!S.alphaMap,pe=S.alphaTest>0,he=!!S.alphaHash,He=!!S.extensions,zt=er;S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(zt=n.toneMapping);let dn={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:Dt,fragmentShader:Z,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:Se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Ke,batchingColor:Ke&&z._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&z.instanceColor!==null,instancingMorph:Fe&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Qr,alphaToCoverage:!!S.alphaToCoverage,map:Ut,matcap:at,envMap:jt,envMapMode:jt&&te.mapping,envMapCubeUVHeight:$,aoMap:N,lightMap:Vn,bumpMap:nt,normalMap:it,displacementMap:f&&De,emissiveMap:Lt,normalMapObjectSpace:it&&S.normalMapType===v_,normalMapTangentSpace:it&&S.normalMapType===Kp,metalnessMap:Te,roughnessMap:C,anisotropy:M,anisotropyMap:fe,clearcoat:B,clearcoatMap:ve,clearcoatNormalMap:lt,clearcoatRoughnessMap:re,dispersion:J,iridescence:ee,iridescenceMap:_e,iridescenceThicknessMap:Re,sheen:Y,sheenColorMap:Pe,sheenRoughnessMap:xe,specularMap:rt,specularColorMap:We,specularIntensityMap:At,transmission:we,transmissionMap:P,thicknessMap:le,gradientMap:j,opaque:S.transparent===!1&&S.blending===Xr&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:pe,alphaHash:he,combine:S.combine,mapUv:Ut&&y(S.map.channel),aoMapUv:N&&y(S.aoMap.channel),lightMapUv:Vn&&y(S.lightMap.channel),bumpMapUv:nt&&y(S.bumpMap.channel),normalMapUv:it&&y(S.normalMap.channel),displacementMapUv:De&&y(S.displacementMap.channel),emissiveMapUv:Lt&&y(S.emissiveMap.channel),metalnessMapUv:Te&&y(S.metalnessMap.channel),roughnessMapUv:C&&y(S.roughnessMap.channel),anisotropyMapUv:fe&&y(S.anisotropyMap.channel),clearcoatMapUv:ve&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:lt&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:xe&&y(S.sheenRoughnessMap.channel),specularMapUv:rt&&y(S.specularMap.channel),specularColorMapUv:We&&y(S.specularColorMap.channel),specularIntensityMapUv:At&&y(S.specularIntensityMap.channel),transmissionMapUv:P&&y(S.transmissionMap.channel),thicknessMapUv:le&&y(S.thicknessMap.channel),alphaMapUv:Q&&y(S.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(it||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(Ut||Q),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ne,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ce,morphTextureStride:Qe,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:Ut&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:Lt&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tn,flipSided:S.side===wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return dn.vertexUv1s=c.has(1),dn.vertexUv2s=c.has(2),dn.vertexUv3s=c.has(3),c.clear(),dn}function p(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)E.push(R),E.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(E,S),_(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function x(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let E=g[S.type],R;if(E){let G=Ai[E];R=R_.clone(G.uniforms)}else R=S.uniforms;return R}function T(S,E){let R;for(let G=0,z=u.length;G<z;G++){let X=u[G];if(X.cacheKey===E){R=X,++R.usedTimes;break}}return R===void 0&&(R=new CA(n,E,S,s),u.push(R)),R}function w(S){if(--S.usedTimes===0){let E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),S.destroy()}}function D(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:D,programs:u,dispose:A}}function AA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function RA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Q_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function K_(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,h,g,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function a(d,f,h,g,y,m){let p=o(d,f,h,g,y,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(d,f,h,g,y,m){let p=o(d,f,h,g,y,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||RA),i.length>1&&i.sort(f||Q_),r.length>1&&r.sort(f||Q_)}function u(){for(let d=e,f=n.length;d<f;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function NA(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new K_,n.set(i,[o])):r>=s.length?(o=new K_,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function PA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ge};break;case"SpotLight":t={position:new I,direction:new I,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function LA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var FA=0;function OA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kA(n){let e=new PA,t=LA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let r=new I,s=new Tt,o=new Tt;function a(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,g=0,y=0,m=0,p=0,x=0,_=0,v=0,T=0,w=0,D=0;c.sort(OA);for(let S=0,E=c.length;S<E;S++){let R=c[S],G=R.color,z=R.intensity,X=R.distance,K=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=G.r*z,d+=G.g*z,f+=G.b*z;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],z);D++}else if(R.isDirectionalLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let te=R.shadow,$=t.get(R);$.shadowIntensity=te.intensity,$.shadowBias=te.bias,$.shadowNormalBias=te.normalBias,$.shadowRadius=te.radius,$.shadowMapSize=te.mapSize,i.directionalShadow[h]=$,i.directionalShadowMap[h]=K,i.directionalShadowMatrix[h]=R.shadow.matrix,x++}i.directional[h]=q,h++}else if(R.isSpotLight){let q=e.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(G).multiplyScalar(z),q.distance=X,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[y]=q;let te=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,te.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[y]=te.matrix,R.castShadow){let $=t.get(R);$.shadowIntensity=te.intensity,$.shadowBias=te.bias,$.shadowNormalBias=te.normalBias,$.shadowRadius=te.radius,$.shadowMapSize=te.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=K,v++}y++}else if(R.isRectAreaLight){let q=e.get(R);q.color.copy(G).multiplyScalar(z),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=q,m++}else if(R.isPointLight){let q=e.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let te=R.shadow,$=t.get(R);$.shadowIntensity=te.intensity,$.shadowBias=te.bias,$.shadowNormalBias=te.normalBias,$.shadowRadius=te.radius,$.shadowMapSize=te.mapSize,$.shadowCameraNear=te.camera.near,$.shadowCameraFar=te.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=q,g++}else if(R.isHemisphereLight){let q=e.get(R);q.skyColor.copy(R.color).multiplyScalar(z),q.groundColor.copy(R.groundColor).multiplyScalar(z),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=oe.LTC_FLOAT_1,i.rectAreaLTC2=oe.LTC_FLOAT_2):(i.rectAreaLTC1=oe.LTC_HALF_1,i.rectAreaLTC2=oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==h||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==D)&&(i.directional.length=h,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=D,A.directionalLength=h,A.pointLength=g,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=D,i.version=FA++)}function l(c,u){let d=0,f=0,h=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(_.isSpotLight){let v=i.spot[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function ex(n){let e=new kA(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function UA(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new ex(n),e.set(r,[a])):s>=o.length?(a=new ex(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var BA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function HA(n,e,t){let i=new eo,r=new ae,s=new ae,o=new St,a=new Yc({depthPacking:y_}),l=new Zc,c={},u=t.maxTextureSize,d={[qi]:wn,[wn]:qi,[Tn]:Tn},f=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:BA,fragmentShader:VA}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Qt;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ne(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bp;let p=this.type;this.render=function(w,D,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),E=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Ki),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let z=p!==Ci&&this.type===Ci,X=p===Ci&&this.type!==Ci;for(let K=0,q=w.length;K<q;K++){let te=w[K],$=te.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ue=$.getFrameExtents();if(r.multiply(ue),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ue.x),r.x=s.x*ue.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ue.y),r.y=s.y*ue.y,$.mapSize.y=s.y)),$.map===null||z===!0||X===!0){let Ce=this.type!==Ci?{minFilter:Rn,magFilter:Rn}:{};$.map!==null&&$.map.dispose(),$.map=new wi(r.x,r.y,Ce),$.map.texture.name=te.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();let ye=$.getViewportCount();for(let Ce=0;Ce<ye;Ce++){let Qe=$.getViewport(Ce);o.set(s.x*Qe.x,s.y*Qe.y,s.x*Qe.z,s.y*Qe.w),G.viewport(o),$.updateMatrices(te,Ce),i=$.getFrustum(),v(D,A,$.camera,te,this.type)}$.isPointLightShadow!==!0&&this.type===Ci&&x($,A),$.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,E,R)};function x(w,D){let A=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new wi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(D,null,A,f,y,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(D,null,A,h,y,null)}function _(w,D,A,S){let E=null,R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)E=R;else if(E=A.isPointLight===!0?l:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let G=E.uuid,z=D.uuid,X=c[G];X===void 0&&(X={},c[G]=X);let K=X[z];K===void 0&&(K=E.clone(),X[z]=K,D.addEventListener("dispose",T)),E=K}if(E.visible=D.visible,E.wireframe=D.wireframe,S===Ci?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:d[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let G=n.properties.get(E);G.light=A}return E}function v(w,D,A,S,E){if(w.visible===!1)return;if(w.layers.test(D.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Ci)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let z=e.update(w),X=w.material;if(Array.isArray(X)){let K=z.groups;for(let q=0,te=K.length;q<te;q++){let $=K[q],ue=X[$.materialIndex];if(ue&&ue.visible){let ye=_(w,ue,S,E);w.onBeforeShadow(n,w,D,A,z,ye,$),n.renderBufferDirect(A,null,z,ye,w,$),w.onAfterShadow(n,w,D,A,z,ye,$)}}}else if(X.visible){let K=_(w,X,S,E);w.onBeforeShadow(n,w,D,A,z,K,null),n.renderBufferDirect(A,null,z,K,w,null),w.onAfterShadow(n,w,D,A,z,K,null)}}let G=w.children;for(let z=0,X=G.length;z<X;z++)v(G[z],D,A,S,E)}function T(w){w.target.removeEventListener("dispose",T);for(let A in c){let S=c[A],E=w.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var zA={[au]:lu,[cu]:fu,[uu]:hu,[Yr]:du,[lu]:au,[fu]:cu,[hu]:uu,[du]:Yr};function GA(n,e){function t(){let P=!1,le=new St,j=null,Q=new St(0,0,0,0);return{setMask:function(pe){j!==pe&&!P&&(n.colorMask(pe,pe,pe,pe),j=pe)},setLocked:function(pe){P=pe},setClear:function(pe,he,He,zt,dn){dn===!0&&(pe*=zt,he*=zt,He*=zt),le.set(pe,he,He,zt),Q.equals(le)===!1&&(n.clearColor(pe,he,He,zt),Q.copy(le))},reset:function(){P=!1,j=null,Q.set(-1,0,0,0)}}}function i(){let P=!1,le=!1,j=null,Q=null,pe=null;return{setReversed:function(he){if(le!==he){let He=e.get("EXT_clip_control");le?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);let zt=pe;pe=null,this.setClear(zt)}le=he},getReversed:function(){return le},setTest:function(he){he?de(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(he){j!==he&&!P&&(n.depthMask(he),j=he)},setFunc:function(he){if(le&&(he=zA[he]),Q!==he){switch(he){case au:n.depthFunc(n.NEVER);break;case lu:n.depthFunc(n.ALWAYS);break;case cu:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case uu:n.depthFunc(n.EQUAL);break;case du:n.depthFunc(n.GEQUAL);break;case fu:n.depthFunc(n.GREATER);break;case hu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Q=he}},setLocked:function(he){P=he},setClear:function(he){pe!==he&&(le&&(he=1-he),n.clearDepth(he),pe=he)},reset:function(){P=!1,j=null,Q=null,pe=null,le=!1}}}function r(){let P=!1,le=null,j=null,Q=null,pe=null,he=null,He=null,zt=null,dn=null;return{setTest:function(Mt){P||(Mt?de(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Mt){le!==Mt&&!P&&(n.stencilMask(Mt),le=Mt)},setFunc:function(Mt,Kn,Pi){(j!==Mt||Q!==Kn||pe!==Pi)&&(n.stencilFunc(Mt,Kn,Pi),j=Mt,Q=Kn,pe=Pi)},setOp:function(Mt,Kn,Pi){(he!==Mt||He!==Kn||zt!==Pi)&&(n.stencilOp(Mt,Kn,Pi),he=Mt,He=Kn,zt=Pi)},setLocked:function(Mt){P=Mt},setClear:function(Mt){dn!==Mt&&(n.clearStencil(Mt),dn=Mt)},reset:function(){P=!1,le=null,j=null,Q=null,pe=null,he=null,He=null,zt=null,dn=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,h=[],g=null,y=!1,m=null,p=null,x=null,_=null,v=null,T=null,w=null,D=new Ge(0,0,0),A=0,S=!1,E=null,R=null,G=null,z=null,X=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,te=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec($)[1]),q=te>=1):$.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=te>=2);let ue=null,ye={},Ce=n.getParameter(n.SCISSOR_BOX),Qe=n.getParameter(n.VIEWPORT),Dt=new St().fromArray(Ce),Z=new St().fromArray(Qe);function se(P,le,j,Q){let pe=new Uint8Array(4),he=n.createTexture();n.bindTexture(P,he),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<j;He++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(le,0,n.RGBA,1,1,Q,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(le+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return he}let Se={};Se[n.TEXTURE_2D]=se(n.TEXTURE_2D,n.TEXTURE_2D,1),Se[n.TEXTURE_CUBE_MAP]=se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[n.TEXTURE_2D_ARRAY]=se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Se[n.TEXTURE_3D]=se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),de(n.DEPTH_TEST),o.setFunc(Yr),nt(!1),it(Up),de(n.CULL_FACE),N(Ki);function de(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Ne(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Fe(P,le){return d[P]!==le?(n.bindFramebuffer(P,le),d[P]=le,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=le),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=le),!0):!1}function Ke(P,le){let j=h,Q=!1;if(P){j=f.get(le),j===void 0&&(j=[],f.set(le,j));let pe=P.textures;if(j.length!==pe.length||j[0]!==n.COLOR_ATTACHMENT0){for(let he=0,He=pe.length;he<He;he++)j[he]=n.COLOR_ATTACHMENT0+he;j.length=pe.length,Q=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,Q=!0);Q&&n.drawBuffers(j)}function Ut(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let at={[xr]:n.FUNC_ADD,[Wv]:n.FUNC_SUBTRACT,[jv]:n.FUNC_REVERSE_SUBTRACT};at[$v]=n.MIN,at[qv]=n.MAX;let jt={[Xv]:n.ZERO,[Yv]:n.ONE,[Zv]:n.SRC_COLOR,[Nc]:n.SRC_ALPHA,[n_]:n.SRC_ALPHA_SATURATE,[e_]:n.DST_COLOR,[Qv]:n.DST_ALPHA,[Jv]:n.ONE_MINUS_SRC_COLOR,[Pc]:n.ONE_MINUS_SRC_ALPHA,[t_]:n.ONE_MINUS_DST_COLOR,[Kv]:n.ONE_MINUS_DST_ALPHA,[i_]:n.CONSTANT_COLOR,[r_]:n.ONE_MINUS_CONSTANT_COLOR,[s_]:n.CONSTANT_ALPHA,[o_]:n.ONE_MINUS_CONSTANT_ALPHA};function N(P,le,j,Q,pe,he,He,zt,dn,Mt){if(P===Ki){y===!0&&(Ne(n.BLEND),y=!1);return}if(y===!1&&(de(n.BLEND),y=!0),P!==Gv){if(P!==m||Mt!==S){if((p!==xr||v!==xr)&&(n.blendEquation(n.FUNC_ADD),p=xr,v=xr),Mt)switch(P){case Xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vp:n.blendFunc(n.ONE,n.ONE);break;case Hp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}x=null,_=null,T=null,w=null,D.set(0,0,0),A=0,m=P,S=Mt}return}pe=pe||le,he=he||j,He=He||Q,(le!==p||pe!==v)&&(n.blendEquationSeparate(at[le],at[pe]),p=le,v=pe),(j!==x||Q!==_||he!==T||He!==w)&&(n.blendFuncSeparate(jt[j],jt[Q],jt[he],jt[He]),x=j,_=Q,T=he,w=He),(zt.equals(D)===!1||dn!==A)&&(n.blendColor(zt.r,zt.g,zt.b,dn),D.copy(zt),A=dn),m=P,S=!1}function Vn(P,le){P.side===Tn?Ne(n.CULL_FACE):de(n.CULL_FACE);let j=P.side===wn;le&&(j=!j),nt(j),P.blending===Xr&&P.transparent===!1?N(Ki):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);let Q=P.stencilWrite;a.setTest(Q),Q&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Lt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(P){E!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),E=P)}function it(P){P!==Hv?(de(n.CULL_FACE),P!==R&&(P===Up?n.cullFace(n.BACK):P===zv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),R=P}function De(P){P!==G&&(q&&n.lineWidth(P),G=P)}function Lt(P,le,j){P?(de(n.POLYGON_OFFSET_FILL),(z!==le||X!==j)&&(n.polygonOffset(le,j),z=le,X=j)):Ne(n.POLYGON_OFFSET_FILL)}function Te(P){P?de(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function C(P){P===void 0&&(P=n.TEXTURE0+K-1),ue!==P&&(n.activeTexture(P),ue=P)}function M(P,le,j){j===void 0&&(ue===null?j=n.TEXTURE0+K-1:j=ue);let Q=ye[j];Q===void 0&&(Q={type:void 0,texture:void 0},ye[j]=Q),(Q.type!==P||Q.texture!==le)&&(ue!==j&&(n.activeTexture(j),ue=j),n.bindTexture(P,le||Se[P]),Q.type=P,Q.texture=le)}function B(){let P=ye[ue];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function we(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function fe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function lt(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function _e(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Re(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Pe(P){Dt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Dt.copy(P))}function xe(P){Z.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Z.copy(P))}function rt(P,le){let j=c.get(le);j===void 0&&(j=new WeakMap,c.set(le,j));let Q=j.get(P);Q===void 0&&(Q=n.getUniformBlockIndex(le,P.name),j.set(P,Q))}function We(P,le){let Q=c.get(le).get(P);l.get(le)!==Q&&(n.uniformBlockBinding(le,Q,P.__bindingPointIndex),l.set(le,Q))}function At(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ue=null,ye={},d={},f=new WeakMap,h=[],g=null,y=!1,m=null,p=null,x=null,_=null,v=null,T=null,w=null,D=new Ge(0,0,0),A=0,S=!1,E=null,R=null,G=null,z=null,X=null,Dt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:de,disable:Ne,bindFramebuffer:Fe,drawBuffers:Ke,useProgram:Ut,setBlending:N,setMaterial:Vn,setFlipSided:nt,setCullFace:it,setLineWidth:De,setPolygonOffset:Lt,setScissorTest:Te,activeTexture:C,bindTexture:M,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:ee,texImage2D:_e,texImage3D:Re,updateUBOMapping:rt,uniformBlockBinding:We,texStorage2D:lt,texStorage3D:re,texSubImage2D:Y,texSubImage3D:we,compressedTexSubImage2D:fe,compressedTexSubImage3D:ve,scissor:Pe,viewport:xe,reset:At}}function WA(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return h?new OffscreenCanvas(C,M):ya("canvas")}function y(C,M,B){let J=1,ee=Te(C);if((ee.width>B||ee.height>B)&&(J=B/Math.max(ee.width,ee.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let Y=Math.floor(J*ee.width),we=Math.floor(J*ee.height);d===void 0&&(d=g(Y,we));let fe=M?g(Y,we):d;return fe.width=Y,fe.height=we,fe.getContext("2d").drawImage(C,0,0,Y,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Y+"x"+we+")."),fe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,M,B,J,ee=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=M;if(M===n.RED&&(B===n.FLOAT&&(Y=n.R32F),B===n.HALF_FLOAT&&(Y=n.R16F),B===n.UNSIGNED_BYTE&&(Y=n.R8)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.R8UI),B===n.UNSIGNED_SHORT&&(Y=n.R16UI),B===n.UNSIGNED_INT&&(Y=n.R32UI),B===n.BYTE&&(Y=n.R8I),B===n.SHORT&&(Y=n.R16I),B===n.INT&&(Y=n.R32I)),M===n.RG&&(B===n.FLOAT&&(Y=n.RG32F),B===n.HALF_FLOAT&&(Y=n.RG16F),B===n.UNSIGNED_BYTE&&(Y=n.RG8)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RG8UI),B===n.UNSIGNED_SHORT&&(Y=n.RG16UI),B===n.UNSIGNED_INT&&(Y=n.RG32UI),B===n.BYTE&&(Y=n.RG8I),B===n.SHORT&&(Y=n.RG16I),B===n.INT&&(Y=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),B===n.UNSIGNED_INT&&(Y=n.RGB32UI),B===n.BYTE&&(Y=n.RGB8I),B===n.SHORT&&(Y=n.RGB16I),B===n.INT&&(Y=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),B===n.UNSIGNED_INT&&(Y=n.RGBA32UI),B===n.BYTE&&(Y=n.RGBA8I),B===n.SHORT&&(Y=n.RGBA16I),B===n.INT&&(Y=n.RGBA32I)),M===n.RGB&&B===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),M===n.RGBA){let we=ee?ma:dt.getTransfer(J);B===n.FLOAT&&(Y=n.RGBA32F),B===n.HALF_FLOAT&&(Y=n.RGBA16F),B===n.UNSIGNED_BYTE&&(Y=we===wt?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(C,M){let B;return C?M===null||M===Tr||M===os?B=n.DEPTH24_STENCIL8:M===hi?B=n.DEPTH32F_STENCIL8:M===oo&&(B=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Tr||M===os?B=n.DEPTH_COMPONENT24:M===hi?B=n.DEPTH_COMPONENT32F:M===oo&&(B=n.DEPTH_COMPONENT16),B}function T(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Rn&&C.minFilter!==di?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){let M=C.target;M.removeEventListener("dispose",w),A(M),M.isVideoTexture&&u.delete(M)}function D(C){let M=C.target;M.removeEventListener("dispose",D),E(M)}function A(C){let M=i.get(C);if(M.__webglInit===void 0)return;let B=C.source,J=f.get(B);if(J){let ee=J[M.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&S(C),Object.keys(J).length===0&&f.delete(B)}i.remove(C)}function S(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let B=C.source,J=f.get(B);delete J[M.__cacheKey],o.memory.textures--}function E(C){let M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ee=0;ee<M.__webglFramebuffer[J].length;ee++)n.deleteFramebuffer(M.__webglFramebuffer[J][ee]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let B=C.textures;for(let J=0,ee=B.length;J<ee;J++){let Y=i.get(B[J]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(B[J])}i.remove(C)}let R=0;function G(){R=0}function z(){let C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),R+=1,C}function X(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function K(C,M){let B=i.get(C);if(C.isVideoTexture&&De(C),C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){let J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,C,M);return}}t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function q(C,M){let B=i.get(C);if(C.version>0&&B.__version!==C.version){Z(B,C,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function te(C,M){let B=i.get(C);if(C.version>0&&B.__version!==C.version){Z(B,C,M);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function $(C,M){let B=i.get(C);if(C.version>0&&B.__version!==C.version){se(B,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let ue={[Zr]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},ye={[Rn]:n.NEAREST,[m_]:n.NEAREST_MIPMAP_NEAREST,[za]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[yu]:n.LINEAR_MIPMAP_NEAREST,[wr]:n.LINEAR_MIPMAP_LINEAR},Ce={[__]:n.NEVER,[w_]:n.ALWAYS,[x_]:n.LESS,[em]:n.LEQUAL,[M_]:n.EQUAL,[S_]:n.GEQUAL,[E_]:n.GREATER,[b_]:n.NOTEQUAL};function Qe(C,M){if(M.type===hi&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===di||M.magFilter===yu||M.magFilter===za||M.magFilter===wr||M.minFilter===di||M.minFilter===yu||M.minFilter===za||M.minFilter===wr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ue[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ue[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ue[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ye[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ye[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ce[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Rn||M.minFilter!==za&&M.minFilter!==wr||M.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Dt(C,M){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));let J=M.source,ee=f.get(J);ee===void 0&&(ee={},f.set(J,ee));let Y=X(M);if(Y!==C.__cacheKey){ee[Y]===void 0&&(ee[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,B=!0),ee[Y].usedTimes++;let we=ee[C.__cacheKey];we!==void 0&&(ee[C.__cacheKey].usedTimes--,we.usedTimes===0&&S(M)),C.__cacheKey=Y,C.__webglTexture=ee[Y].texture}return B}function Z(C,M,B){let J=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(J=n.TEXTURE_3D);let ee=Dt(C,M),Y=M.source;t.bindTexture(J,C.__webglTexture,n.TEXTURE0+B);let we=i.get(Y);if(Y.version!==we.__version||ee===!0){t.activeTexture(n.TEXTURE0+B);let fe=dt.getPrimaries(dt.workingColorSpace),ve=M.colorSpace===tr?null:dt.getPrimaries(M.colorSpace),lt=M.colorSpace===tr||fe===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let re=y(M.image,!1,r.maxTextureSize);re=Lt(M,re);let _e=s.convert(M.format,M.colorSpace),Re=s.convert(M.type),Pe=_(M.internalFormat,_e,Re,M.colorSpace,M.isVideoTexture);Qe(J,M);let xe,rt=M.mipmaps,We=M.isVideoTexture!==!0,At=we.__version===void 0||ee===!0,P=Y.dataReady,le=T(M,re);if(M.isDepthTexture)Pe=v(M.format===Jr,M.type),At&&(We?t.texStorage2D(n.TEXTURE_2D,1,Pe,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Pe,re.width,re.height,0,_e,Re,null));else if(M.isDataTexture)if(rt.length>0){We&&At&&t.texStorage2D(n.TEXTURE_2D,le,Pe,rt[0].width,rt[0].height);for(let j=0,Q=rt.length;j<Q;j++)xe=rt[j],We?P&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,xe.width,xe.height,_e,Re,xe.data):t.texImage2D(n.TEXTURE_2D,j,Pe,xe.width,xe.height,0,_e,Re,xe.data);M.generateMipmaps=!1}else We?(At&&t.texStorage2D(n.TEXTURE_2D,le,Pe,re.width,re.height),P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,_e,Re,re.data)):t.texImage2D(n.TEXTURE_2D,0,Pe,re.width,re.height,0,_e,Re,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){We&&At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Pe,rt[0].width,rt[0].height,re.depth);for(let j=0,Q=rt.length;j<Q;j++)if(xe=rt[j],M.format!==Jn)if(_e!==null)if(We){if(P)if(M.layerUpdates.size>0){let pe=lm(xe.width,xe.height,M.format,M.type);for(let he of M.layerUpdates){let He=xe.data.subarray(he*pe/xe.data.BYTES_PER_ELEMENT,(he+1)*pe/xe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,he,xe.width,xe.height,1,_e,He)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,xe.width,xe.height,re.depth,_e,xe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,Pe,xe.width,xe.height,re.depth,0,xe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,xe.width,xe.height,re.depth,_e,Re,xe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,Pe,xe.width,xe.height,re.depth,0,_e,Re,xe.data)}else{We&&At&&t.texStorage2D(n.TEXTURE_2D,le,Pe,rt[0].width,rt[0].height);for(let j=0,Q=rt.length;j<Q;j++)xe=rt[j],M.format!==Jn?_e!==null?We?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,xe.width,xe.height,_e,xe.data):t.compressedTexImage2D(n.TEXTURE_2D,j,Pe,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?P&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,xe.width,xe.height,_e,Re,xe.data):t.texImage2D(n.TEXTURE_2D,j,Pe,xe.width,xe.height,0,_e,Re,xe.data)}else if(M.isDataArrayTexture)if(We){if(At&&t.texStorage3D(n.TEXTURE_2D_ARRAY,le,Pe,re.width,re.height,re.depth),P)if(M.layerUpdates.size>0){let j=lm(re.width,re.height,M.format,M.type);for(let Q of M.layerUpdates){let pe=re.data.subarray(Q*j/re.data.BYTES_PER_ELEMENT,(Q+1)*j/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Q,re.width,re.height,1,_e,Re,pe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Re,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Pe,re.width,re.height,re.depth,0,_e,Re,re.data);else if(M.isData3DTexture)We?(At&&t.texStorage3D(n.TEXTURE_3D,le,Pe,re.width,re.height,re.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Re,re.data)):t.texImage3D(n.TEXTURE_3D,0,Pe,re.width,re.height,re.depth,0,_e,Re,re.data);else if(M.isFramebufferTexture){if(At)if(We)t.texStorage2D(n.TEXTURE_2D,le,Pe,re.width,re.height);else{let j=re.width,Q=re.height;for(let pe=0;pe<le;pe++)t.texImage2D(n.TEXTURE_2D,pe,Pe,j,Q,0,_e,Re,null),j>>=1,Q>>=1}}else if(rt.length>0){if(We&&At){let j=Te(rt[0]);t.texStorage2D(n.TEXTURE_2D,le,Pe,j.width,j.height)}for(let j=0,Q=rt.length;j<Q;j++)xe=rt[j],We?P&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,_e,Re,xe):t.texImage2D(n.TEXTURE_2D,j,Pe,_e,Re,xe);M.generateMipmaps=!1}else if(We){if(At){let j=Te(re);t.texStorage2D(n.TEXTURE_2D,le,Pe,j.width,j.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Re,re)}else t.texImage2D(n.TEXTURE_2D,0,Pe,_e,Re,re);m(M)&&p(J),we.__version=Y.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function se(C,M,B){if(M.image.length!==6)return;let J=Dt(C,M),ee=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let Y=i.get(ee);if(ee.version!==Y.__version||J===!0){t.activeTexture(n.TEXTURE0+B);let we=dt.getPrimaries(dt.workingColorSpace),fe=M.colorSpace===tr?null:dt.getPrimaries(M.colorSpace),ve=M.colorSpace===tr||we===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let lt=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,_e=[];for(let Q=0;Q<6;Q++)!lt&&!re?_e[Q]=y(M.image[Q],!0,r.maxCubemapSize):_e[Q]=re?M.image[Q].image:M.image[Q],_e[Q]=Lt(M,_e[Q]);let Re=_e[0],Pe=s.convert(M.format,M.colorSpace),xe=s.convert(M.type),rt=_(M.internalFormat,Pe,xe,M.colorSpace),We=M.isVideoTexture!==!0,At=Y.__version===void 0||J===!0,P=ee.dataReady,le=T(M,Re);Qe(n.TEXTURE_CUBE_MAP,M);let j;if(lt){We&&At&&t.texStorage2D(n.TEXTURE_CUBE_MAP,le,rt,Re.width,Re.height);for(let Q=0;Q<6;Q++){j=_e[Q].mipmaps;for(let pe=0;pe<j.length;pe++){let he=j[pe];M.format!==Jn?Pe!==null?We?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,he.width,he.height,Pe,he.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,rt,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,0,0,he.width,he.height,Pe,xe,he.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe,rt,he.width,he.height,0,Pe,xe,he.data)}}}else{if(j=M.mipmaps,We&&At){j.length>0&&le++;let Q=Te(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,le,rt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(re){We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,_e[Q].width,_e[Q].height,Pe,xe,_e[Q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,rt,_e[Q].width,_e[Q].height,0,Pe,xe,_e[Q].data);for(let pe=0;pe<j.length;pe++){let He=j[pe].image[Q].image;We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,He.width,He.height,Pe,xe,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,rt,He.width,He.height,0,Pe,xe,He.data)}}else{We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Pe,xe,_e[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,rt,Pe,xe,_e[Q]);for(let pe=0;pe<j.length;pe++){let he=j[pe];We?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,0,0,Pe,xe,he.image[Q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,pe+1,rt,Pe,xe,he.image[Q])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),Y.__version=ee.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Se(C,M,B,J,ee,Y){let we=s.convert(B.format,B.colorSpace),fe=s.convert(B.type),ve=_(B.internalFormat,we,fe,B.colorSpace),lt=i.get(M),re=i.get(B);if(re.__renderTarget=M,!lt.__hasExternalTextures){let _e=Math.max(1,M.width>>Y),Re=Math.max(1,M.height>>Y);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Y,ve,_e,Re,M.depth,0,we,fe,null):t.texImage2D(ee,Y,ve,_e,Re,0,we,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),it(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,ee,re.__webglTexture,0,nt(M)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,ee,re.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(C,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let J=M.depthTexture,ee=J&&J.isDepthTexture?J.type:null,Y=v(M.stencilBuffer,ee),we=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=nt(M);it(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Y,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Y,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Y,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,C)}else{let J=M.textures;for(let ee=0;ee<J.length;ee++){let Y=J[ee],we=s.convert(Y.format,Y.colorSpace),fe=s.convert(Y.type),ve=_(Y.internalFormat,we,fe,Y.colorSpace),lt=nt(M);B&&it(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,ve,M.width,M.height):it(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,ve,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ve,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(M.depthTexture);J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),K(M.depthTexture,0);let ee=J.__webglTexture,Y=nt(M);if(M.depthTexture.format===qr)it(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(M.depthTexture.format===Jr)it(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function Fe(C){let M=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let J=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),J){let ee=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,J.removeEventListener("dispose",ee)};J.addEventListener("dispose",ee),M.__depthDisposeCallback=ee}M.__boundDepthTexture=J}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ne(M.__webglFramebuffer,C)}else if(B){M.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[J]),M.__webglDepthbuffer[J]===void 0)M.__webglDepthbuffer[J]=n.createRenderbuffer(),de(M.__webglDepthbuffer[J],C,!1);else{let ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),de(M.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ke(C,M,B){let J=i.get(C);M!==void 0&&Se(J.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&Fe(C)}function Ut(C){let M=C.texture,B=i.get(C),J=i.get(M);C.addEventListener("dispose",D);let ee=C.textures,Y=C.isWebGLCubeRenderTarget===!0,we=ee.length>1;if(we||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=M.version,o.memory.textures++),Y){B.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer[fe]=[];for(let ve=0;ve<M.mipmaps.length;ve++)B.__webglFramebuffer[fe][ve]=n.createFramebuffer()}else B.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){B.__webglFramebuffer=[];for(let fe=0;fe<M.mipmaps.length;fe++)B.__webglFramebuffer[fe]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(we)for(let fe=0,ve=ee.length;fe<ve;fe++){let lt=i.get(ee[fe]);lt.__webglTexture===void 0&&(lt.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&it(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let fe=0;fe<ee.length;fe++){let ve=ee[fe];B.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[fe]);let lt=s.convert(ve.format,ve.colorSpace),re=s.convert(ve.type),_e=_(ve.internalFormat,lt,re,ve.colorSpace,C.isXRRenderTarget===!0),Re=nt(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,_e,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,B.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),de(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Qe(n.TEXTURE_CUBE_MAP,M);for(let fe=0;fe<6;fe++)if(M.mipmaps&&M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)Se(B.__webglFramebuffer[fe][ve],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ve);else Se(B.__webglFramebuffer[fe],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let fe=0,ve=ee.length;fe<ve;fe++){let lt=ee[fe],re=i.get(lt);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Qe(n.TEXTURE_2D,lt),Se(B.__webglFramebuffer,C,lt,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),m(lt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(fe=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,J.__webglTexture),Qe(fe,M),M.mipmaps&&M.mipmaps.length>0)for(let ve=0;ve<M.mipmaps.length;ve++)Se(B.__webglFramebuffer[ve],C,M,n.COLOR_ATTACHMENT0,fe,ve);else Se(B.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,fe,0);m(M)&&p(fe),t.unbindTexture()}C.depthBuffer&&Fe(C)}function at(C){let M=C.textures;for(let B=0,J=M.length;B<J;B++){let ee=M[B];if(m(ee)){let Y=x(C),we=i.get(ee).__webglTexture;t.bindTexture(Y,we),p(Y),t.unbindTexture()}}}let jt=[],N=[];function Vn(C){if(C.samples>0){if(it(C)===!1){let M=C.textures,B=C.width,J=C.height,ee=n.COLOR_BUFFER_BIT,Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(C),fe=M.length>1;if(fe)for(let ve=0;ve<M.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<M.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let lt=i.get(M[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,lt,0)}n.blitFramebuffer(0,0,B,J,0,0,B,J,ee,n.NEAREST),l===!0&&(jt.length=0,N.length=0,jt.push(n.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.resolveDepthBuffer===!1&&(jt.push(Y),N.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ve=0;ve<M.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let lt=i.get(M[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,lt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function nt(C){return Math.min(r.maxSamples,C.samples)}function it(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Lt(C,M){let B=C.colorSpace,J=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Qr&&B!==tr&&(dt.getTransfer(B)===wt?(J!==Jn||ee!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),M}function Te(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=te,this.setTextureCube=$,this.rebindTextures=Ke,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=Vn,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=it}function jA(n,e){function t(i,r=tr){let s,o=dt.getTransfer(r);if(i===Di)return n.UNSIGNED_BYTE;if(i===_u)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$p)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wp)return n.BYTE;if(i===jp)return n.SHORT;if(i===oo)return n.UNSIGNED_SHORT;if(i===vu)return n.INT;if(i===Tr)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===ao)return n.HALF_FLOAT;if(i===qp)return n.ALPHA;if(i===Xp)return n.RGB;if(i===Jn)return n.RGBA;if(i===Yp)return n.LUMINANCE;if(i===Zp)return n.LUMINANCE_ALPHA;if(i===qr)return n.DEPTH_COMPONENT;if(i===Jr)return n.DEPTH_STENCIL;if(i===Mu)return n.RED;if(i===Eu)return n.RED_INTEGER;if(i===Jp)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===Su)return n.RGBA_INTEGER;if(i===Ga||i===Wa||i===ja||i===$a)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ga)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ga)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===wu||i===Tu||i===Cu||i===Du)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===wu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Du)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Iu||i===Au||i===Ru)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Iu||i===Au)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ru)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Nu||i===Pu||i===Lu||i===Fu||i===Ou||i===ku||i===Uu||i===Bu||i===Vu||i===Hu||i===zu||i===Gu||i===Wu||i===ju)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Nu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Lu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ou)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ku)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ju)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===$u||i===qu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qa)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$u)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qp||i===Xu||i===Yu||i===Zu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===qa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Xu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===os?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $A={type:"move"},Za=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($A)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},qA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,XA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new Ii,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new fi({vertexShader:qA,fragmentShader:XA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new La(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Em=class extends Xi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null,y=new Mm,m=t.getContextAttributes(),p=null,x=null,_=[],v=[],T=new ae,w=null,D=new cn;D.viewport=new St;let A=new cn;A.viewport=new St;let S=[D,A],E=new su,R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=_[Z];return se===void 0&&(se=new Za,_[Z]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=_[Z];return se===void 0&&(se=new Za,_[Z]=se),se.getGripSpace()},this.getHand=function(Z){let se=_[Z];return se===void 0&&(se=new Za,_[Z]=se),se.getHandSpace()};function z(Z){let se=v.indexOf(Z.inputSource);if(se===-1)return;let Se=_[se];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,c||o),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",K);for(let Z=0;Z<_.length;Z++){let se=v[Z];se!==null&&(v[Z]=null,_[Z].disconnect(se))}R=null,G=null,y.reset(),e.setRenderTarget(p),h=null,f=null,d=null,r=null,x=null,Dt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",X),r.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Se=null,de=null,Ne=null;m.depth&&(Ne=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=m.stencil?Jr:qr,de=m.stencil?os:Tr);let Fe={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(Fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new wi(f.textureWidth,f.textureHeight,{format:Jn,type:Di,depthTexture:new Ia(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let Se={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new wi(h.framebufferWidth,h.framebufferHeight,{format:Jn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Dt.setContext(r),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function K(Z){for(let se=0;se<Z.removed.length;se++){let Se=Z.removed[se],de=v.indexOf(Se);de>=0&&(v[de]=null,_[de].disconnect(Se))}for(let se=0;se<Z.added.length;se++){let Se=Z.added[se],de=v.indexOf(Se);if(de===-1){for(let Fe=0;Fe<_.length;Fe++)if(Fe>=v.length){v.push(Se),de=Fe;break}else if(v[Fe]===null){v[Fe]=Se,de=Fe;break}if(de===-1)break}let Ne=_[de];Ne&&Ne.connect(Se)}}let q=new I,te=new I;function $(Z,se,Se){q.setFromMatrixPosition(se.matrixWorld),te.setFromMatrixPosition(Se.matrixWorld);let de=q.distanceTo(te),Ne=se.projectionMatrix.elements,Fe=Se.projectionMatrix.elements,Ke=Ne[14]/(Ne[10]-1),Ut=Ne[14]/(Ne[10]+1),at=(Ne[9]+1)/Ne[5],jt=(Ne[9]-1)/Ne[5],N=(Ne[8]-1)/Ne[0],Vn=(Fe[8]+1)/Fe[0],nt=Ke*N,it=Ke*Vn,De=de/(-N+Vn),Lt=De*-N;if(se.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Lt),Z.translateZ(De),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Ne[10]===-1)Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{let Te=Ke+De,C=Ut+De,M=nt-Lt,B=it+(de-Lt),J=at*Ut/C*Te,ee=jt*Ut/C*Te;Z.projectionMatrix.makePerspective(M,B,J,ee,Te,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ue(Z,se){se===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let se=Z.near,Se=Z.far;y.texture!==null&&(y.depthNear>0&&(se=y.depthNear),y.depthFar>0&&(Se=y.depthFar)),E.near=A.near=D.near=se,E.far=A.far=D.far=Se,(R!==E.near||G!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,G=E.far),D.layers.mask=Z.layers.mask|2,A.layers.mask=Z.layers.mask|4,E.layers.mask=D.layers.mask|A.layers.mask;let de=Z.parent,Ne=E.cameras;ue(E,de);for(let Fe=0;Fe<Ne.length;Fe++)ue(Ne[Fe],de);Ne.length===2?$(E,D,A):E.projectionMatrix.copy(D.projectionMatrix),ye(Z,E,de)};function ye(Z,se,Se){Se===null?Z.matrix.copy(se.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Z)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let Ce=null;function Qe(Z,se){if(u=se.getViewerPose(c||o),g=se,u!==null){let Se=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let de=!1;Se.length!==E.cameras.length&&(E.cameras.length=0,de=!0);for(let Fe=0;Fe<Se.length;Fe++){let Ke=Se[Fe],Ut=null;if(h!==null)Ut=h.getViewport(Ke);else{let jt=d.getViewSubImage(f,Ke);Ut=jt.viewport,Fe===0&&(e.setRenderTargetTextures(x,jt.colorTexture,f.ignoreDepthValues?void 0:jt.depthStencilTexture),e.setRenderTarget(x))}let at=S[Fe];at===void 0&&(at=new cn,at.layers.enable(Fe),at.viewport=new St,S[Fe]=at),at.matrix.fromArray(Ke.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(Ke.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Fe===0&&(E.matrix.copy(at.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),de===!0&&E.cameras.push(at)}let Ne=r.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let Fe=d.getDepthInformation(Se[0]);Fe&&Fe.isValid&&Fe.texture&&y.init(e,Fe,r.renderState)}}for(let Se=0;Se<_.length;Se++){let de=v[Se],Ne=_[Se];de!==null&&Ne!==void 0&&Ne.update(de,se,c||o)}Ce&&Ce(Z,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}let Dt=new tx;Dt.setAnimationLoop(Qe),this.setAnimationLoop=function(Z){Ce=Z},this.dispose=function(){}}},us=new Mr,YA=new Tt;function ZA(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,rm(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,us.copy(v),us.x*=-1,us.y*=-1,us.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),m.envMapRotation.value.setFromMatrix4(YA.makeRotationFromEuler(us)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function JA(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let v=_.program;i.uniformBlockBinding(x,v)}function c(x,_){let v=r[x.id];v===void 0&&(g(x),v=u(x),r[x.id]=v,x.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(x,T);let w=e.render.frame;s[x.id]!==w&&(f(x),s[x.id]=w)}function u(x){let _=d();x.__bindingPointIndex=_;let v=n.createBuffer(),T=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=r[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,D=v.length;w<D;w++){let A=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,E=A.length;S<E;S++){let R=A[S];if(h(R,w,S,T)===!0){let G=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],X=0;for(let K=0;K<z.length;K++){let q=z[K],te=y(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,G+X,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,X),X+=te.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,v,T){let w=x.value,D=_+"_"+v;if(T[D]===void 0)return typeof w=="number"||typeof w=="boolean"?T[D]=w:T[D]=w.clone(),!0;{let A=T[D];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[D]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(x){let _=x.uniforms,v=0,T=16;for(let D=0,A=_.length;D<A;D++){let S=Array.isArray(_[D])?_[D]:[_[D]];for(let E=0,R=S.length;E<R;E++){let G=S[E],z=Array.isArray(G.value)?G.value:[G.value];for(let X=0,K=z.length;X<K;X++){let q=z[X],te=y(q),$=v%T,ue=$%te.boundary,ye=$+ue;v+=ue,ye!==0&&T-ye<te.storage&&(v+=T-ye),G.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=te.storage}}}let w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var td=class{constructor(e={}){let{canvas:t=T_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=er,this.toneMappingExposure=1;let v=this,T=!1,w=0,D=0,A=null,S=-1,E=null,R=new St,G=new St,z=null,X=new Ge(0),K=0,q=t.width,te=t.height,$=1,ue=null,ye=null,Ce=new St(0,0,q,te),Qe=new St(0,0,q,te),Dt=!1,Z=new eo,se=!1,Se=!1;this.transmissionResolutionScale=1;let de=new Tt,Ne=new Tt,Fe=new I,Ke=new St,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function jt(){return A===null?$:1}let N=i;function Vn(b,L){return t.getContext(b,L)}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",he,!1),N===null){let L="webgl2";if(N=Vn(L,b),N===null)throw Vn(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let nt,it,De,Lt,Te,C,M,B,J,ee,Y,we,fe,ve,lt,re,_e,Re,Pe,xe,rt,We,At,P;function le(){nt=new pI(N),nt.init(),We=new jA(N,nt),it=new lI(N,nt,e,We),De=new GA(N,nt),it.reverseDepthBuffer&&f&&De.buffers.depth.setReversed(!0),Lt=new yI(N),Te=new AA,C=new WA(N,nt,De,Te,it,We,Lt),M=new uI(v),B=new hI(v),J=new S1(N),At=new oI(N,J),ee=new mI(N,J,Lt,At),Y=new _I(N,ee,J,Lt),Pe=new vI(N,it,C),re=new cI(Te),we=new IA(v,M,B,nt,it,At,re),fe=new ZA(v,Te),ve=new NA,lt=new UA(nt),Re=new sI(v,M,B,De,Y,h,l),_e=new HA(v,Y,it),P=new JA(N,Lt,it,De),xe=new aI(N,nt,Lt),rt=new gI(N,nt,Lt),Lt.programs=we.programs,v.capabilities=it,v.extensions=nt,v.properties=Te,v.renderLists=ve,v.shadowMap=_e,v.state=De,v.info=Lt}le();let j=new Em(v,N);this.xr=j,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=nt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=nt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(b){b!==void 0&&($=b,this.setSize(q,te,!1))},this.getSize=function(b){return b.set(q,te)},this.setSize=function(b,L,V=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,te=L,t.width=Math.floor(b*$),t.height=Math.floor(L*$),V===!0&&(t.style.width=b+"px",t.style.height=L+"px"),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(q*$,te*$).floor()},this.setDrawingBufferSize=function(b,L,V){q=b,te=L,$=V,t.width=Math.floor(b*V),t.height=Math.floor(L*V),this.setViewport(0,0,b,L)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(Ce)},this.setViewport=function(b,L,V,H){b.isVector4?Ce.set(b.x,b.y,b.z,b.w):Ce.set(b,L,V,H),De.viewport(R.copy(Ce).multiplyScalar($).round())},this.getScissor=function(b){return b.copy(Qe)},this.setScissor=function(b,L,V,H){b.isVector4?Qe.set(b.x,b.y,b.z,b.w):Qe.set(b,L,V,H),De.scissor(G.copy(Qe).multiplyScalar($).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(b){De.setScissorTest(Dt=b)},this.setOpaqueSort=function(b){ue=b},this.setTransparentSort=function(b){ye=b},this.getClearColor=function(b){return b.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(b=!0,L=!0,V=!0){let H=0;if(b){let k=!1;if(A!==null){let ie=A.texture.format;k=ie===Su||ie===bu||ie===Eu}if(k){let ie=A.texture.type,ce=ie===Di||ie===Tr||ie===oo||ie===os||ie===_u||ie===xu,ge=Re.getClearColor(),Me=Re.getClearAlpha(),Le=ge.r,Oe=ge.g,Ie=ge.b;ce?(g[0]=Le,g[1]=Oe,g[2]=Ie,g[3]=Me,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Le,y[1]=Oe,y[2]=Ie,y[3]=Me,N.clearBufferiv(N.COLOR,0,y))}else H|=N.COLOR_BUFFER_BIT}L&&(H|=N.DEPTH_BUFFER_BIT),V&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),Re.dispose(),ve.dispose(),lt.dispose(),Te.dispose(),M.dispose(),B.dispose(),Y.dispose(),At.dispose(),P.dispose(),we.dispose(),j.dispose(),j.removeEventListener("sessionstart",Tm),j.removeEventListener("sessionend",Cm),Cr.stop()};function Q(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=Lt.autoReset,L=_e.enabled,V=_e.autoUpdate,H=_e.needsUpdate,k=_e.type;le(),Lt.autoReset=b,_e.enabled=L,_e.autoUpdate=V,_e.needsUpdate=H,_e.type=k}function he(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function He(b){let L=b.target;L.removeEventListener("dispose",He),zt(L)}function zt(b){dn(b),Te.remove(b)}function dn(b){let L=Te.get(b).programs;L!==void 0&&(L.forEach(function(V){we.releaseProgram(V)}),b.isShaderMaterial&&we.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,V,H,k,ie){L===null&&(L=Ut);let ce=k.isMesh&&k.matrixWorld.determinant()<0,ge=_x(b,L,V,H,k);De.setMaterial(H,ce);let Me=V.index,Le=1;if(H.wireframe===!0){if(Me=ee.getWireframeAttribute(V),Me===void 0)return;Le=2}let Oe=V.drawRange,Ie=V.attributes.position,ct=Oe.start*Le,yt=(Oe.start+Oe.count)*Le;ie!==null&&(ct=Math.max(ct,ie.start*Le),yt=Math.min(yt,(ie.start+ie.count)*Le)),Me!==null?(ct=Math.max(ct,0),yt=Math.min(yt,Me.count)):Ie!=null&&(ct=Math.max(ct,0),yt=Math.min(yt,Ie.count));let $t=yt-ct;if($t<0||$t===1/0)return;At.setup(k,H,ge,V,Me);let Gt,ht=xe;if(Me!==null&&(Gt=J.get(Me),ht=rt,ht.setIndex(Gt)),k.isMesh)H.wireframe===!0?(De.setLineWidth(H.wireframeLinewidth*jt()),ht.setMode(N.LINES)):ht.setMode(N.TRIANGLES);else if(k.isLine){let Ae=H.linewidth;Ae===void 0&&(Ae=1),De.setLineWidth(Ae*jt()),k.isLineSegments?ht.setMode(N.LINES):k.isLineLoop?ht.setMode(N.LINE_LOOP):ht.setMode(N.LINE_STRIP)}else k.isPoints?ht.setMode(N.POINTS):k.isSprite&&ht.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ht.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))ht.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ae=k._multiDrawStarts,an=k._multiDrawCounts,vt=k._multiDrawCount,ei=Me?J.get(Me).bytesPerElement:1,ms=Te.get(H).currentProgram.getUniforms();for(let Pn=0;Pn<vt;Pn++)ms.setValue(N,"_gl_DrawID",Pn),ht.render(Ae[Pn]/ei,an[Pn])}else if(k.isInstancedMesh)ht.renderInstances(ct,$t,k.count);else if(V.isInstancedBufferGeometry){let Ae=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,an=Math.min(V.instanceCount,Ae);ht.renderInstances(ct,$t,an)}else ht.render(ct,$t)};function Mt(b,L,V){b.transparent===!0&&b.side===Tn&&b.forceSinglePass===!1?(b.side=wn,b.needsUpdate=!0,Ka(b,L,V),b.side=qi,b.needsUpdate=!0,Ka(b,L,V),b.side=Tn):Ka(b,L,V)}this.compile=function(b,L,V=null){V===null&&(V=b),p=lt.get(V),p.init(L),_.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==V&&b.traverseVisible(function(k){k.isLight&&k.layers.test(L.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let H=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ie=k.material;if(ie)if(Array.isArray(ie))for(let ce=0;ce<ie.length;ce++){let ge=ie[ce];Mt(ge,V,k),H.add(ge)}else Mt(ie,V,k),H.add(ie)}),_.pop(),p=null,H},this.compileAsync=function(b,L,V=null){let H=this.compile(b,L,V);return new Promise(k=>{function ie(){if(H.forEach(function(ce){Te.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){k(b);return}setTimeout(ie,10)}nt.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Kn=null;function Pi(b){Kn&&Kn(b)}function Tm(){Cr.stop()}function Cm(){Cr.start()}let Cr=new tx;Cr.setAnimationLoop(Pi),typeof self<"u"&&Cr.setContext(self),this.setAnimationLoop=function(b){Kn=b,j.setAnimationLoop(b),b===null?Cr.stop():Cr.start()},j.addEventListener("sessionstart",Tm),j.addEventListener("sessionend",Cm),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(L),L=j.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,L,A),p=lt.get(b,_.length),p.init(L),_.push(p),Ne.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Z.setFromProjectionMatrix(Ne),Se=this.localClippingEnabled,se=re.init(this.clippingPlanes,Se),m=ve.get(b,x.length),m.init(),x.push(m),j.enabled===!0&&j.isPresenting===!0){let ie=v.xr.getDepthSensingMesh();ie!==null&&md(ie,L,-1/0,v.sortObjects)}md(b,L,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ue,ye),at=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,at&&Re.addToRenderList(m,b),this.info.render.frame++,se===!0&&re.beginShadows();let V=p.state.shadowsArray;_e.render(V,b,L),se===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,k=m.transmissive;if(p.setupLights(),L.isArrayCamera){let ie=L.cameras;if(k.length>0)for(let ce=0,ge=ie.length;ce<ge;ce++){let Me=ie[ce];Im(H,k,b,Me)}at&&Re.render(b);for(let ce=0,ge=ie.length;ce<ge;ce++){let Me=ie[ce];Dm(m,b,Me,Me.viewport)}}else k.length>0&&Im(H,k,b,L),at&&Re.render(b),Dm(m,b,L);A!==null&&D===0&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(v,b,L),At.resetDefaultState(),S=-1,E=null,_.pop(),_.length>0?(p=_[_.length-1],se===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function md(b,L,V,H){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)V=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Z.intersectsSprite(b)){H&&Ke.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ne);let ce=Y.update(b),ge=b.material;ge.visible&&m.push(b,ce,ge,V,Ke.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Z.intersectsObject(b))){let ce=Y.update(b),ge=b.material;if(H&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ke.copy(b.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ke.copy(ce.boundingSphere.center)),Ke.applyMatrix4(b.matrixWorld).applyMatrix4(Ne)),Array.isArray(ge)){let Me=ce.groups;for(let Le=0,Oe=Me.length;Le<Oe;Le++){let Ie=Me[Le],ct=ge[Ie.materialIndex];ct&&ct.visible&&m.push(b,ce,ct,V,Ke.z,Ie)}}else ge.visible&&m.push(b,ce,ge,V,Ke.z,null)}}let ie=b.children;for(let ce=0,ge=ie.length;ce<ge;ce++)md(ie[ce],L,V,H)}function Dm(b,L,V,H){let k=b.opaque,ie=b.transmissive,ce=b.transparent;p.setupLightsView(V),se===!0&&re.setGlobalState(v.clippingPlanes,V),H&&De.viewport(R.copy(H)),k.length>0&&Qa(k,L,V),ie.length>0&&Qa(ie,L,V),ce.length>0&&Qa(ce,L,V),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Im(b,L,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new wi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?ao:Di,minFilter:wr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let ie=p.state.transmissionRenderTarget[H.id],ce=H.viewport||R;ie.setSize(ce.z*v.transmissionResolutionScale,ce.w*v.transmissionResolutionScale);let ge=v.getRenderTarget();v.setRenderTarget(ie),v.getClearColor(X),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),at&&Re.render(V);let Me=v.toneMapping;v.toneMapping=er;let Le=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),se===!0&&re.setGlobalState(v.clippingPlanes,H),Qa(b,V,H),C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Ie=0,ct=L.length;Ie<ct;Ie++){let yt=L[Ie],$t=yt.object,Gt=yt.geometry,ht=yt.material,Ae=yt.group;if(ht.side===Tn&&$t.layers.test(H.layers)){let an=ht.side;ht.side=wn,ht.needsUpdate=!0,Am($t,V,H,Gt,ht,Ae),ht.side=an,ht.needsUpdate=!0,Oe=!0}}Oe===!0&&(C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie))}v.setRenderTarget(ge),v.setClearColor(X,K),Le!==void 0&&(H.viewport=Le),v.toneMapping=Me}function Qa(b,L,V){let H=L.isScene===!0?L.overrideMaterial:null;for(let k=0,ie=b.length;k<ie;k++){let ce=b[k],ge=ce.object,Me=ce.geometry,Le=H===null?ce.material:H,Oe=ce.group;ge.layers.test(V.layers)&&Am(ge,L,V,Me,Le,Oe)}}function Am(b,L,V,H,k,ie){b.onBeforeRender(v,L,V,H,k,ie),b.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(v,L,V,H,b,ie),k.transparent===!0&&k.side===Tn&&k.forceSinglePass===!1?(k.side=wn,k.needsUpdate=!0,v.renderBufferDirect(V,L,H,k,b,ie),k.side=qi,k.needsUpdate=!0,v.renderBufferDirect(V,L,H,k,b,ie),k.side=Tn):v.renderBufferDirect(V,L,H,k,b,ie),b.onAfterRender(v,L,V,H,k,ie)}function Ka(b,L,V){L.isScene!==!0&&(L=Ut);let H=Te.get(b),k=p.state.lights,ie=p.state.shadowsArray,ce=k.state.version,ge=we.getParameters(b,k.state,ie,L,V),Me=we.getProgramCacheKey(ge),Le=H.programs;H.environment=b.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(b.isMeshStandardMaterial?B:M).get(b.envMap||H.environment),H.envMapRotation=H.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",He),Le=new Map,H.programs=Le);let Oe=Le.get(Me);if(Oe!==void 0){if(H.currentProgram===Oe&&H.lightsStateVersion===ce)return Nm(b,ge),Oe}else ge.uniforms=we.getUniforms(b),b.onBeforeCompile(ge,v),Oe=we.acquireProgram(ge,Me),Le.set(Me,Oe),H.uniforms=ge.uniforms;let Ie=H.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ie.clippingPlanes=re.uniform),Nm(b,ge),H.needsLights=Mx(b),H.lightsStateVersion=ce,H.needsLights&&(Ie.ambientLightColor.value=k.state.ambient,Ie.lightProbe.value=k.state.probe,Ie.directionalLights.value=k.state.directional,Ie.directionalLightShadows.value=k.state.directionalShadow,Ie.spotLights.value=k.state.spot,Ie.spotLightShadows.value=k.state.spotShadow,Ie.rectAreaLights.value=k.state.rectArea,Ie.ltc_1.value=k.state.rectAreaLTC1,Ie.ltc_2.value=k.state.rectAreaLTC2,Ie.pointLights.value=k.state.point,Ie.pointLightShadows.value=k.state.pointShadow,Ie.hemisphereLights.value=k.state.hemi,Ie.directionalShadowMap.value=k.state.directionalShadowMap,Ie.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ie.spotShadowMap.value=k.state.spotShadowMap,Ie.spotLightMatrix.value=k.state.spotLightMatrix,Ie.spotLightMap.value=k.state.spotLightMap,Ie.pointShadowMap.value=k.state.pointShadowMap,Ie.pointShadowMatrix.value=k.state.pointShadowMatrix),H.currentProgram=Oe,H.uniformsList=null,Oe}function Rm(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=fo.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function Nm(b,L){let V=Te.get(b);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function _x(b,L,V,H,k){L.isScene!==!0&&(L=Ut),C.resetTextureUnits();let ie=L.fog,ce=H.isMeshStandardMaterial?L.environment:null,ge=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Qr,Me=(H.isMeshStandardMaterial?B:M).get(H.envMap||ce),Le=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ie=!!V.morphAttributes.position,ct=!!V.morphAttributes.normal,yt=!!V.morphAttributes.color,$t=er;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&($t=v.toneMapping);let Gt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=Gt!==void 0?Gt.length:0,Ae=Te.get(H),an=p.state.lights;if(se===!0&&(Se===!0||b!==E)){let xn=b===E&&H.id===S;re.setState(H,b,xn)}let vt=!1;H.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==an.state.version||Ae.outputColorSpace!==ge||k.isBatchedMesh&&Ae.batching===!1||!k.isBatchedMesh&&Ae.batching===!0||k.isBatchedMesh&&Ae.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ae.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ae.instancing===!1||!k.isInstancedMesh&&Ae.instancing===!0||k.isSkinnedMesh&&Ae.skinning===!1||!k.isSkinnedMesh&&Ae.skinning===!0||k.isInstancedMesh&&Ae.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ae.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ae.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ae.instancingMorph===!1&&k.morphTexture!==null||Ae.envMap!==Me||H.fog===!0&&Ae.fog!==ie||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==re.numPlanes||Ae.numIntersection!==re.numIntersection)||Ae.vertexAlphas!==Le||Ae.vertexTangents!==Oe||Ae.morphTargets!==Ie||Ae.morphNormals!==ct||Ae.morphColors!==yt||Ae.toneMapping!==$t||Ae.morphTargetsCount!==ht)&&(vt=!0):(vt=!0,Ae.__version=H.version);let ei=Ae.currentProgram;vt===!0&&(ei=Ka(H,L,k));let ms=!1,Pn=!1,yo=!1,kt=ei.getUniforms(),Hn=Ae.uniforms;if(De.useProgram(ei.program)&&(ms=!0,Pn=!0,yo=!0),H.id!==S&&(S=H.id,Pn=!0),ms||E!==b){De.buffers.depth.getReversed()?(de.copy(b.projectionMatrix),D_(de),I_(de),kt.setValue(N,"projectionMatrix",de)):kt.setValue(N,"projectionMatrix",b.projectionMatrix),kt.setValue(N,"viewMatrix",b.matrixWorldInverse);let Cn=kt.map.cameraPosition;Cn!==void 0&&Cn.setValue(N,Fe.setFromMatrixPosition(b.matrixWorld)),it.logarithmicDepthBuffer&&kt.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&kt.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,Pn=!0,yo=!0)}if(k.isSkinnedMesh){kt.setOptional(N,k,"bindMatrix"),kt.setOptional(N,k,"bindMatrixInverse");let xn=k.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),kt.setValue(N,"boneTexture",xn.boneTexture,C))}k.isBatchedMesh&&(kt.setOptional(N,k,"batchingTexture"),kt.setValue(N,"batchingTexture",k._matricesTexture,C),kt.setOptional(N,k,"batchingIdTexture"),kt.setValue(N,"batchingIdTexture",k._indirectTexture,C),kt.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&kt.setValue(N,"batchingColorTexture",k._colorsTexture,C));let zn=V.morphAttributes;if((zn.position!==void 0||zn.normal!==void 0||zn.color!==void 0)&&Pe.update(k,V,ei),(Pn||Ae.receiveShadow!==k.receiveShadow)&&(Ae.receiveShadow=k.receiveShadow,kt.setValue(N,"receiveShadow",k.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Hn.envMap.value=Me,Hn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(Hn.envMapIntensity.value=L.environmentIntensity),Pn&&(kt.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ae.needsLights&&xx(Hn,yo),ie&&H.fog===!0&&fe.refreshFogUniforms(Hn,ie),fe.refreshMaterialUniforms(Hn,H,$,te,p.state.transmissionRenderTarget[b.id]),fo.upload(N,Rm(Ae),Hn,C)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(fo.upload(N,Rm(Ae),Hn,C),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&kt.setValue(N,"center",k.center),kt.setValue(N,"modelViewMatrix",k.modelViewMatrix),kt.setValue(N,"normalMatrix",k.normalMatrix),kt.setValue(N,"modelMatrix",k.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let xn=H.uniformsGroups;for(let Cn=0,gd=xn.length;Cn<gd;Cn++){let Dr=xn[Cn];P.update(Dr,ei),P.bind(Dr,ei)}}return ei}function xx(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function Mx(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,L,V){Te.get(b.texture).__webglTexture=L,Te.get(b.depthTexture).__webglTexture=V;let H=Te.get(b);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,L){let V=Te.get(b);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0};let Ex=N.createFramebuffer();this.setRenderTarget=function(b,L=0,V=0){A=b,w=L,D=V;let H=!0,k=null,ie=!1,ce=!1;if(b){let Me=Te.get(b);if(Me.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(Me.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(Me.__hasExternalTextures)C.rebindTextures(b,Te.get(b.texture).__webglTexture,Te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ie=b.depthTexture;if(Me.__boundDepthTexture!==Ie){if(Ie!==null&&Te.has(Ie)&&(b.width!==Ie.image.width||b.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}let Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ce=!0);let Oe=Te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Oe[L])?k=Oe[L][V]:k=Oe[L],ie=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?k=Te.get(b).__webglMultisampledFramebuffer:Array.isArray(Oe)?k=Oe[V]:k=Oe,R.copy(b.viewport),G.copy(b.scissor),z=b.scissorTest}else R.copy(Ce).multiplyScalar($).floor(),G.copy(Qe).multiplyScalar($).floor(),z=Dt;if(V!==0&&(k=Ex),De.bindFramebuffer(N.FRAMEBUFFER,k)&&H&&De.drawBuffers(b,k),De.viewport(R),De.scissor(G),De.setScissorTest(z),ie){let Me=Te.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,Me.__webglTexture,V)}else if(ce){let Me=Te.get(b.texture),Le=L;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Me.__webglTexture,V,Le)}else if(b!==null&&V!==0){let Me=Te.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(b,L,V,H,k,ie,ce){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ce!==void 0&&(ge=ge[ce]),ge){De.bindFramebuffer(N.FRAMEBUFFER,ge);try{let Me=b.texture,Le=Me.format,Oe=Me.type;if(!it.textureFormatReadable(Le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-H&&V>=0&&V<=b.height-k&&N.readPixels(L,V,H,k,We.convert(Le),We.convert(Oe),ie)}finally{let Me=A!==null?Te.get(A).__webglFramebuffer:null;De.bindFramebuffer(N.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(b,L,V,H,k,ie,ce){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ce!==void 0&&(ge=ge[ce]),ge){let Me=b.texture,Le=Me.format,Oe=Me.type;if(!it.textureFormatReadable(Le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=b.width-H&&V>=0&&V<=b.height-k){De.bindFramebuffer(N.FRAMEBUFFER,ge);let Ie=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.bufferData(N.PIXEL_PACK_BUFFER,ie.byteLength,N.STREAM_READ),N.readPixels(L,V,H,k,We.convert(Le),We.convert(Oe),0);let ct=A!==null?Te.get(A).__webglFramebuffer:null;De.bindFramebuffer(N.FRAMEBUFFER,ct);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await C_(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ie),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ie),N.deleteBuffer(Ie),N.deleteSync(yt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,L=null,V=0){b.isTexture!==!0&&(as("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,b=arguments[1]);let H=Math.pow(2,-V),k=Math.floor(b.image.width*H),ie=Math.floor(b.image.height*H),ce=L!==null?L.x:0,ge=L!==null?L.y:0;C.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,ce,ge,k,ie),De.unbindTexture()};let bx=N.createFramebuffer(),Sx=N.createFramebuffer();this.copyTextureToTexture=function(b,L,V=null,H=null,k=0,ie=null){b.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,b=arguments[1],L=arguments[2],ie=arguments[3]||0,V=null),ie===null&&(k!==0?(as("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=k,k=0):ie=0);let ce,ge,Me,Le,Oe,Ie,ct,yt,$t,Gt=b.isCompressedTexture?b.mipmaps[ie]:b.image;if(V!==null)ce=V.max.x-V.min.x,ge=V.max.y-V.min.y,Me=V.isBox3?V.max.z-V.min.z:1,Le=V.min.x,Oe=V.min.y,Ie=V.isBox3?V.min.z:0;else{let zn=Math.pow(2,-k);ce=Math.floor(Gt.width*zn),ge=Math.floor(Gt.height*zn),b.isDataArrayTexture?Me=Gt.depth:b.isData3DTexture?Me=Math.floor(Gt.depth*zn):Me=1,Le=0,Oe=0,Ie=0}H!==null?(ct=H.x,yt=H.y,$t=H.z):(ct=0,yt=0,$t=0);let ht=We.convert(L.format),Ae=We.convert(L.type),an;L.isData3DTexture?(C.setTexture3D(L,0),an=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(C.setTexture2DArray(L,0),an=N.TEXTURE_2D_ARRAY):(C.setTexture2D(L,0),an=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let vt=N.getParameter(N.UNPACK_ROW_LENGTH),ei=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ms=N.getParameter(N.UNPACK_SKIP_PIXELS),Pn=N.getParameter(N.UNPACK_SKIP_ROWS),yo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Gt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Gt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),N.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ie);let kt=b.isDataArrayTexture||b.isData3DTexture,Hn=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let zn=Te.get(b),xn=Te.get(L),Cn=Te.get(zn.__renderTarget),gd=Te.get(xn.__renderTarget);De.bindFramebuffer(N.READ_FRAMEBUFFER,Cn.__webglFramebuffer),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,gd.__webglFramebuffer);for(let Dr=0;Dr<Me;Dr++)kt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(b).__webglTexture,k,Ie+Dr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Te.get(L).__webglTexture,ie,$t+Dr)),N.blitFramebuffer(Le,Oe,ce,ge,ct,yt,ce,ge,N.DEPTH_BUFFER_BIT,N.NEAREST);De.bindFramebuffer(N.READ_FRAMEBUFFER,null),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Te.has(b)){let zn=Te.get(b),xn=Te.get(L);De.bindFramebuffer(N.READ_FRAMEBUFFER,bx),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,Sx);for(let Cn=0;Cn<Me;Cn++)kt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,zn.__webglTexture,k,Ie+Cn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zn.__webglTexture,k),Hn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xn.__webglTexture,ie,$t+Cn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xn.__webglTexture,ie),k!==0?N.blitFramebuffer(Le,Oe,ce,ge,ct,yt,ce,ge,N.COLOR_BUFFER_BIT,N.NEAREST):Hn?N.copyTexSubImage3D(an,ie,ct,yt,$t+Cn,Le,Oe,ce,ge):N.copyTexSubImage2D(an,ie,ct,yt,Le,Oe,ce,ge);De.bindFramebuffer(N.READ_FRAMEBUFFER,null),De.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Hn?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(an,ie,ct,yt,$t,ce,ge,Me,ht,Ae,Gt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(an,ie,ct,yt,$t,ce,ge,Me,ht,Gt.data):N.texSubImage3D(an,ie,ct,yt,$t,ce,ge,Me,ht,Ae,Gt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ie,ct,yt,ce,ge,ht,Ae,Gt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ie,ct,yt,Gt.width,Gt.height,ht,Gt.data):N.texSubImage2D(N.TEXTURE_2D,ie,ct,yt,ce,ge,ht,Ae,Gt);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ei),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ms),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,yo),ie===0&&L.generateMipmaps&&N.generateMipmap(an),De.unbindTexture()},this.copyTextureToTexture3D=function(b,L,V=null,H=null,k=0){return b.isTexture!==!0&&(as("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,b=arguments[2],L=arguments[3],k=arguments[4]||0),as('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,L,V,H,k)},this.initRenderTarget=function(b){Te.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),De.unbindTexture()},this.resetState=function(){w=0,D=0,A=null,De.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var po={canopy:{label:"Canopy",order:1,description:"Tall fruit & nut trees that anchor the guild and cast dappled shade."},subcanopy:{label:"Sub-Canopy",order:2,description:"Smaller trees that fill mid-level light gaps and shelter wildlife."},shrub:{label:"Shrub",order:3,description:"Woody berry bushes thriving at the sunny edges of taller trees."},herbaceous:{label:"Herbaceous",order:4,description:"Soft-stemmed healers, mineral miners, and pollinator magnets."},groundcover:{label:"Groundcover",order:5,description:"Living mulch that shades soil, holds moisture, and fixes nitrogen."},root:{label:"Root & Shade",order:6,description:"Underground & shade-loving edibles that thrive beneath the canopy."},vine:{label:"Vine",order:7,description:"Vertical climbers that use tree trunks to reach sunlight."}},nr=[{id:"apple",name:"Heritage Apple",scientificName:"Malus domestica",layer:"canopy",layerOrder:1,roleLabel:"Canopy Fruit Tree",sunPreference:"full",harvestSeasons:["autumn"],harvestYield:18,castsShadeRadius:4.8,nitrogenBoost:0,mineralBoost:0,moistureRetention:5,pollinatorBoost:10,accentColor:"#c94a4a",shortTip:"Anchors a guild; loves Nitrogen Fixers & Pollinators nearby.",fieldNote:"In a food forest, an apple tree never stands alone on mowed grass. Surround its root zone with clover, comfrey, and flowers so the guild feeds and protects it naturally.",toddlerQuestion:"Why does the apple tree have so many little friends around its feet?",toddlerAnswer:"Because they share food and water underground\u2014just like our village!"},{id:"hazelnut",name:"Hazelnut",scientificName:"Corylus avellana",layer:"subcanopy",layerOrder:2,roleLabel:"Nut & Windbreak",sunPreference:"partial",harvestSeasons:["autumn"],harvestYield:14,castsShadeRadius:3.4,nitrogenBoost:0,mineralBoost:0,moistureRetention:6,pollinatorBoost:5,accentColor:"#9b7142",shortTip:"Protein-rich autumn nuts; buffers wind and shelters songbirds.",fieldNote:"Hazelnuts are staple perennial food crops that store through winter. Their dense multi-stemmed branches create cozy microclimates for tender herbs.",toddlerQuestion:"Do squirrels like hazelnuts as much as we do?",toddlerAnswer:"Yes! And the ones they bury and forget grow into brand new trees."},{id:"elderberry",name:"Elderberry",scientificName:"Sambucus nigra",layer:"shrub",layerOrder:3,roleLabel:"Berry Shrub",sunPreference:"partial",harvestSeasons:["summer","autumn"],harvestYield:12,castsShadeRadius:1.5,nitrogenBoost:0,mineralBoost:0,moistureRetention:4,pollinatorBoost:12,accentColor:"#6b3fa0",shortTip:"Prolific late-summer berries; leave some for birds so it returns stronger.",fieldNote:"Elderberries flower in early summer and fruit abundantly in late summer. Practicing the Honorable Harvest\u2014taking only half\u2014keeps birds fed and the shrub vigorous.",toddlerQuestion:"Can we pick EVERY single berry on the bush?",toddlerAnswer:"We always leave plenty for the birds and next year\u2014that is the Honorable Harvest!"},{id:"comfrey",name:"Comfrey",scientificName:"Symphytum officinale",layer:"herbaceous",layerOrder:4,roleLabel:"Dynamic Accumulator",sunPreference:"partial",harvestSeasons:["spring","summer"],harvestYield:4,castsShadeRadius:0,nitrogenBoost:8,mineralBoost:24,moistureRetention:10,pollinatorBoost:14,accentColor:"#7d62a8",shortTip:"Deep taproots pull up minerals from subsoil to feed neighboring fruit trees.",fieldNote:'Known as a "dynamic accumulator," comfrey sends deep roots down into clay subsoil to mine potassium, calcium, and trace minerals. When its leaves die back, they feed the whole guild.',toddlerQuestion:"Why does Elder Rowan call comfrey a miner?",toddlerAnswer:"Its deep roots dig up hidden treasures of minerals for the apple trees!"},{id:"lavender",name:"Lavender",scientificName:"Lavandula angustifolia",layer:"herbaceous",layerOrder:4,roleLabel:"Pollinator Magnet",sunPreference:"full",harvestSeasons:["summer"],harvestYield:6,castsShadeRadius:0,nitrogenBoost:0,mineralBoost:0,moistureRetention:2,pollinatorBoost:28,accentColor:"#9174c9",shortTip:"Attracts bees & beneficial insects, boosting nearby fruit and berry yields.",fieldNote:"Aromatic herbs confuse garden pests and summon bumblebees and hoverflies. Planting lavender near fruit trees and berry shrubs dramatically increases pollination.",toddlerQuestion:"Ooh, listen! Why are so many bees humming here?",toddlerAnswer:"Lavender invites the bees\u2014and those same bees help our apples grow!"},{id:"clover",name:"White Clover",scientificName:"Trifolium repens",layer:"groundcover",layerOrder:5,roleLabel:"Nitrogen Fixer & Mulch",sunPreference:"full",harvestSeasons:["spring","summer"],harvestYield:3,castsShadeRadius:0,nitrogenBoost:26,mineralBoost:4,moistureRetention:18,pollinatorBoost:15,accentColor:"#e8eee3",shortTip:"Pulls nitrogen from the air into the soil and acts as living mulch.",fieldNote:"Clover partners with friendly root bacteria to turn atmospheric nitrogen into plant-available fertility\u2014eliminating the need for synthetic fertilizers while keeping soil cool and damp.",toddlerQuestion:"Why is clover hugging the ground under the tree?",toddlerAnswer:"It is a cozy blanket that holds in rain and feeds the soil nitrogen!"},{id:"wild_garlic",name:"Wild Garlic",scientificName:"Allium ursinum",layer:"root",layerOrder:6,roleLabel:"Shade-Loving Edible",sunPreference:"shade",harvestSeasons:["spring"],harvestYield:10,castsShadeRadius:0,nitrogenBoost:0,mineralBoost:4,moistureRetention:8,pollinatorBoost:6,accentColor:"#5ea152",shortTip:"Loves cool dappled shade & moist soil under canopy trees; early spring greens.",fieldNote:"Also called B\xE4rlauch across Austria and Europe! Wild garlic carpets shady, moist woodland floors in early spring\u2014providing vital fresh greens long before summer crops ripen.",toddlerQuestion:"Whoa, it smells like garlic bread in the woods!",toddlerAnswer:"That is wild garlic\u2014it loves the cool shade right under the big trees."},{id:"runner_bean",name:"Scarlet Runner Bean",scientificName:"Phaseolus coccineus",layer:"vine",layerOrder:7,roleLabel:"Climbing Nitrogen Fixer",sunPreference:"full",harvestSeasons:["summer","autumn"],harvestYield:13,castsShadeRadius:0,nitrogenBoost:20,mineralBoost:0,moistureRetention:4,pollinatorBoost:12,accentColor:"#d9534f",shortTip:"Climbs upward for light, fixes nitrogen, and produces abundant summer pods.",fieldNote:"Vines use vertical space that would otherwise go unused. Scarlet runner beans spiral up sturdy woody stems while enriching the soil with nitrogen and dazzling pollinators with red blooms.",toddlerQuestion:"How does the bean know how to climb up toward the sun?",toddlerAnswer:"It reaches out gentle tendrils and borrows a lift from its tall neighbors!"}],It=Object.fromEntries(nr.map(n=>[n.id,n]));var Sm=["spring","summer","autumn","winter"],rd=class{season="spring";year=1;villageBasket=24;plots=[];synergies=[];unlockedSpeciesIds=new Set(["apple","hazelnut","elderberry","comfrey","lavender","clover","wild_garlic","runner_bean"]);quests={rowanGuildComplete:!1,marenHarvestComplete:!1,taroShadeComplete:!1,toddlerWalkCount:0};toddlerWalkActive=!1;toddlerChatter=null;toastMessage=null;hasForagedOnce=!1;hasAdvancedSeason=!1;uidCounter=1;constructor(){this.initWorldPlots(),this.recomputeEcology()}createPlant(e,t,i=4){return{uid:`p_${this.uidCounter++}`,speciesId:e,plotId:t,ageSeasons:i,harvestedThisSeason:!1,overharvested:!1,health:85}}initWorldPlots(){this.plots=[{id:"sunlit_guild",label:"Sunlit Guild Clearing",x:-7.5,z:-4.2,radius:2.5,baseMoisture:52,baseNitrogen:46,sunlight:90,moisture:52,nitrogen:46,plants:[]},{id:"berry_edge",label:"Sunny Berry Edge",x:7.4,z:-5.4,radius:2.4,baseMoisture:58,baseNitrogen:54,sunlight:85,moisture:58,nitrogen:54,plants:[]},{id:"creekside_shade",label:"Shady Creekside",x:-5.8,z:6.2,radius:2.5,baseMoisture:84,baseNitrogen:62,sunlight:45,moisture:84,nitrogen:62,plants:[]},{id:"hearth_meadow",label:"Hearthside Meadow",x:5.8,z:5.5,radius:2.4,baseMoisture:66,baseNitrogen:52,sunlight:82,moisture:66,nitrogen:52,plants:[]},{id:"north_grove",label:"Elder Grove",x:.4,z:-8.8,radius:2.6,baseMoisture:60,baseNitrogen:68,sunlight:70,moisture:60,nitrogen:68,plants:[]}],this.plots[0].plants.push(this.createPlant("apple","sunlit_guild",8)),this.plots[1].plants.push(this.createPlant("elderberry","berry_edge",6),this.createPlant("lavender","berry_edge",4)),this.plots[2].plants.push(this.createPlant("hazelnut","creekside_shade",10)),this.plots[3].plants.push(this.createPlant("clover","hearth_meadow",4)),this.plots[4].plants.push(this.createPlant("apple","north_grove",12),this.createPlant("clover","north_grove",8),this.createPlant("comfrey","north_grove",8),this.createPlant("runner_bean","north_grove",4))}canPlantInPlot(e,t){let i=this.plots.find(l=>l.id===e),r=It[t];if(!i||!r)return{ok:!1,reason:"Invalid plot or species."};if(i.plants.some(l=>l.speciesId===t))return{ok:!1,reason:`${r.name} is already growing in this patch.`};let o=i.plants.filter(l=>It[l.speciesId].layer===r.layer).length,a=r.layer==="herbaceous"?2:1;return o>=a?{ok:!1,reason:`This patch's ${r.layer} layer is already full\u2014try another layer or plot!`}:{ok:!0}}plantSpecies(e,t){let i=this.canPlantInPlot(e,t);if(!i.ok)return{ok:!1,message:i.reason||"Cannot plant here."};let r=this.plots.find(o=>o.id===e),s=It[t];return r.plants.push(this.createPlant(t,e,1)),this.recomputeEcology(),this.evaluateQuests(),this.toastMessage=`Planted ${s.name} in ${r.label}!`,{ok:!0,message:this.toastMessage}}getRipePlants(e){let t=this.plots.find(i=>i.id===e);return t?t.plants.filter(i=>It[i.speciesId].harvestSeasons.includes(this.season)&&!i.harvestedThisSeason):[]}foragePlot(e){let t=this.plots.find(o=>o.id===e);if(!t)return{ok:!1,gathered:0,message:"Plot not found."};let i=this.getRipePlants(e);if(i.length===0)return{ok:!1,gathered:0,message:`Nothing ripe to forage in ${t.label} during ${this.season}.`};let r=0,s=[];for(let o of i){let a=It[o.speciesId],l=.6+o.health/100*.6,c=Math.max(2,Math.round(a.harvestYield*l));r+=c,o.harvestedThisSeason=!0,s.push(a.name)}return this.villageBasket=Math.min(200,this.villageBasket+r),this.hasForagedOnce=!0,this.recomputeEcology(),this.evaluateQuests(),this.toastMessage=`Honorable Harvest: gathered +${r} abundance (${s.join(", ")}).`,{ok:!0,gathered:r,message:this.toastMessage}}advanceSeason(){let t=(Sm.indexOf(this.season)+1)%Sm.length;this.season=Sm[t],t===0&&(this.year+=1);let i=this.season==="winter"?14:8;this.villageBasket=Math.max(0,this.villageBasket-i);for(let s of this.plots)for(let o of s.plants)o.ageSeasons+=1,o.harvestedThisSeason=!1;this.hasAdvancedSeason=!0,this.recomputeEcology(),this.evaluateQuests();let r={spring:"Spring arrives\u2014Wild Garlic & blossoms awaken!",summer:"Summer warmth\u2014berries, herbs, and pollinators hum!",autumn:"Autumn harvest\u2014apples and hazelnuts ripen!",winter:"Winter rest\u2014mulch and roots shelter life beneath the frost."};this.toastMessage=`Year ${this.year}: ${r[this.season]}`}recomputeEcology(){this.synergies=[];for(let e of this.plots){let t=0,i=0,r=0,s=0,o=0;for(let l of e.plants){let c=It[l.speciesId];c.castsShadeRadius>0&&(t+=c.castsShadeRadius*7.5),i+=c.nitrogenBoost,r+=c.mineralBoost,s+=c.moistureRetention,o+=c.pollinatorBoost}for(let l of this.plots){if(l.id===e.id)continue;if(Math.hypot(e.x-l.x,e.z-l.z)<10)for(let u of l.plants)It[u.speciesId].pollinatorBoost>15&&(o+=8)}e.sunlight=Math.max(20,Math.min(100,Math.round(95-t))),e.nitrogen=Math.max(15,Math.min(100,Math.round(e.baseNitrogen+i+r*.4))),e.moisture=Math.max(20,Math.min(100,Math.round(e.baseMoisture+s)));for(let l of e.plants){let c=It[l.speciesId],u=70;c.sunPreference==="shade"?u+=e.sunlight<=65?18:-10:c.sunPreference==="full"?u+=e.sunlight>=55?10:-8:u+=10,u+=(e.nitrogen-50)*.25,u+=(e.moisture-45)*.2,(c.layer==="canopy"||c.layer==="shrub")&&(u+=Math.min(12,o*.25)),l.health=Math.max(35,Math.min(100,Math.round(u)))}let a=e.plants.find(l=>{let c=It[l.speciesId].layer;return c==="canopy"||c==="subcanopy"||c==="shrub"});for(let l of e.plants){let c=It[l.speciesId];a&&l.uid!==a.uid&&(c.nitrogenBoost>=18&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"nitrogen",label:`${c.name} fixes nitrogen for ${It[a.speciesId].name}`}),c.mineralBoost>=18&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"minerals",label:`${c.name} mines deep minerals for ${It[a.speciesId].name}`}),c.pollinatorBoost>=20&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"pollinators",label:`${c.name} draws pollinators to ${It[a.speciesId].name}`}),c.sunPreference==="shade"&&e.sunlight<=68&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:a.speciesId,toSpeciesId:l.speciesId,type:"shade",label:`${It[a.speciesId].name} shelters ${c.name} in cool shade`}))}}}evaluateQuests(){let e=this.plots.find(i=>i.id==="sunlit_guild");if(e){let i=new Set(e.plants.map(r=>r.speciesId));i.has("apple")&&i.has("clover")&&i.has("comfrey")&&(this.quests.rowanGuildComplete=!0)}this.hasForagedOnce&&this.hasAdvancedSeason&&(this.quests.marenHarvestComplete=!0);let t=this.plots.find(i=>i.id==="creekside_shade");t&&t.plants.some(i=>i.speciesId==="wild_garlic")&&(this.quests.taroShadeComplete=!0)}getSnapshot(e=null){let t=this.plots.flatMap(a=>a.plants),i=new Set(t.map(a=>a.speciesId)).size,r=t.length>0?t.reduce((a,l)=>a+l.health,0)/t.length:50,s=Math.min(100,Math.round(r*.6+i*4+this.synergies.length*3)),o=Math.max(6,Math.round(6+i*1.5+this.synergies.length*1.2));return{season:this.season,year:this.year,villageBasket:this.villageBasket,carryingCapacity:o,forestVitality:s,speciesDiversity:i,synergyCount:this.synergies.length,unlockedSpeciesIds:Array.from(this.unlockedSpeciesIds),plots:this.plots.map(a=>Mn(Yt({},a),{plants:a.plants.map(l=>Yt({},l))})),synergies:[...this.synergies],quests:Yt({},this.quests),toddlerWalkActive:this.toddlerWalkActive,toddlerChatter:this.toddlerChatter,toastMessage:this.toastMessage,nearbyTarget:e}}};var hs=[{id:"rowan",name:"Elder Rowan",title:"Keeper of Canopy & Guilds",x:-4.2,z:-1.8,cloakColor:3893572,hatColor:7229234,introLines:["Good morning, little wanderer! Look closely at the young Apple Tree in the Sunlit Guild patch nearby.","In the old cities, people planted single trees on bare grass and wondered why the soil grew tired. Here, we plant in guilds\u2014communities of plants that care for one another.","Try planting White Clover (a nitrogen fixer) and Comfrey (a deep-rooted mineral miner) in the Sunlit Guild plot beside the Apple Tree. Toggle Forest Sense (Tab) to watch their roots and leaves begin to cooperate!"],questTitle:"Complete the Apple Guild",questObjective:"Plant White Clover and Comfrey in the Sunlit Guild plot with the Apple Tree.",completedLines:["Marvelous! Turn on Forest Sense and see those glowing threads? The clover is feeding nitrogen into the soil while comfrey draws up deep minerals.","Every layer has a gift to share. When you are ready, Pip and Milo by the hearth would love for you to show them around!"],wisdomQuote:"A forest is not a collection of competing individuals\u2014it is a neighborhood of mutual gifts."},{id:"maren",name:"Elder Maren",title:"Forager & Hearth Keeper",x:4.5,z:-3.2,cloakColor:9389881,hatColor:12753761,introLines:["Welcome by the hearth, child! Our village does not try to conquer the valley or grow without end\u2014we live within what the forest freely offers.","Walk over to a ripe Elderberry or Apple patch and gather from it. Notice how we practice the Honorable Harvest: we take what nourishes us and leave plenty for birds, insects, and next season.","Try foraging from a ripe plant, then advance the season to see how diverse, perennial harvests keep our village thriving year-round!"],questTitle:"Practice the Honorable Harvest",questObjective:"Forage a ripe harvest from any food forest plot and advance a season.",completedLines:["Well done! Look at the Village Basket and Forest Vitality above\u2014when we plant across Spring, Summer, and Autumn, no single plant carries the whole burden.","That is the secret of living in balance: abundance comes from diversity, not from taking everything."],wisdomQuote:"Take only what is given, leave enough for the rest of the community of life, and the garden will feed your grandchildren."},{id:"taro",name:"Elder Taro",title:"Water & Shade Tender",x:-1.6,z:6.4,cloakColor:3497085,hatColor:4943448,introLines:["Listen to the stream, little one. Water and shade are the quiet architects of a food forest.","Switch on Forest Sense and check the Sunlight and Moisture lenses. Under our tall Hazelnut and near the stream bank, the ground stays cool and damp.","Try planting Wild Garlic (B\xE4rlauch) in the Shady Creekside plot\u2014it loves dappled shade and rewards the village with fresh greens every Spring!"],questTitle:"Plant for Shade & Moisture",questObjective:"Plant Wild Garlic in the Shady Creekside plot near the stream.",completedLines:["Ha! You already smell it on the breeze, don\u2019t you? Wild garlic turns cool, shady ground that lawn-dwellers ignore into an early spring feast.","Once you learn to read sun, shade, and water, every corner of the land has a purpose."],wisdomQuote:"In nature there is no wasted corner\u2014only a microclimate waiting for the right neighbor."}],wm=['Pip: "Look! A bumblebee!"','Milo: "Can we smell the leaves?"','Pip: "The big tree is like an umbrella!"','Milo: "I found a really good stick!"','Pip: "Wait for me, my legs are tiny!"'];var QA={nitrogen:5759881,minerals:12616956,pollinators:16436245,shade:6333946,mulch:3462041},sd=class{group=new Vt;pulseMeshes=[];rebuild(e,t,i,r){if(this.clear(),e!=="off"){if(e==="synergies"){for(let s of i){let o=`${s.fromPlotId}:${s.fromSpeciesId}`,a=`${s.toPlotId}:${s.toSpeciesId}`,l=r.get(o),c=r.get(a);if(!l||!c)continue;let u=l.clone().lerp(c,.5);u.y+=1.45;let d=new Kr(l.clone().add(new I(0,.45,0)),u,c.clone().add(new I(0,.85,0))),f=new Qi(d,20,.055,6,!1),h=new Bn({color:QA[s.type],transparent:!0,opacity:.88}),g=new ne(f,h);this.group.add(g),this.pulseMeshes.push(g)}for(let s of t){if(i.filter(l=>l.fromPlotId===s.id).length===0)continue;let a=new ne(new ts(s.radius-.12,s.radius+.08,32),new Bn({color:8320946,side:Tn,transparent:!0,opacity:.55}));a.rotation.x=-Math.PI/2,a.position.set(s.x,.07,s.z),this.group.add(a)}return}for(let s of t){let o=50,a=16777215;e==="sunlight"?(o=s.sunlight,a=o>=70?16498468:o>=50?9684477:3900150):e==="nitrogen"?(o=s.nitrogen,a=o>=75?2278750:o>=55?8702998:16096779):e==="moisture"&&(o=s.moisture,a=o>=75?959977:o>=55?3718648:14251782);let l=new ne(new es(s.radius+.35,32),new Bn({color:a,transparent:!0,opacity:.36+o/100*.25,side:Tn}));l.rotation.x=-Math.PI/2,l.position.set(s.x,.08,s.z),this.group.add(l),this.pulseMeshes.push(l)}}}animate(e){let t=.72+Math.sin(e*3.2)*.2;for(let i of this.pulseMeshes){let r=i.material;r.transparent&&(r.opacity=Math.min(.95,t*.78))}}clear(){for(;this.group.children.length>0;){let e=this.group.children[0];this.group.remove(e),e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}this.pulseMeshes=[]}};function ps(n,e,t=1337){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,((i^i>>>16)>>>0)/4294967295}function ft(n,e,t){return n+(e-n)*t}function ox(n){return n*n*(3-2*n)}function KA(n,e,t,i){let r=Math.floor(n),s=Math.floor(e),o=ox(n-r),a=ox(e-s),l=(r%t+t)%t,c=(s%t+t)%t,u=(l+1)%t,d=(c+1)%t,f=ps(l,c,i),h=ps(u,c,i),g=ps(l,d,i),y=ps(u,d,i);return ft(ft(f,h,o),ft(g,y,o),a)}function Xt(n,e,t,i,r){let s=0,o=.5,a=t,l=0;for(let c=0;c<i;c++)s+=o*KA(n*a,e*a,a,r+c*97),l+=o,o*=.5,a*=2;return s/l}function mo(n,e,t,i){let r=n*t,s=e*t,o=Math.floor(r),a=Math.floor(s),l=10,c=10;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){let f=((o+d)%t+t)%t,h=((a+u)%t+t)%t,g=o+d+.15+ps(f,h,i)*.7,y=a+u+.15+ps(f,h,i+53)*.7,m=Math.hypot(r-g,s-y);m<l?(c=l,l=m):m<c&&(c=m)}return{f1:l,edge:c-l}}function un(n,e,t=1,i=1,r=!0){let s=document.createElement("canvas");s.width=n,s.height=n;let o=s.getContext("2d"),a=o.createImageData(n,n),l=a.data;for(let u=0;u<n;u++){let d=u/n;for(let f=0;f<n;f++){let h=f/n,[g,y,m]=e(h,d),p=(u*n+f)*4;l[p]=Math.max(0,Math.min(255,Math.round(g))),l[p+1]=Math.max(0,Math.min(255,Math.round(y))),l[p+2]=Math.max(0,Math.min(255,Math.round(m))),l[p+3]=255}}o.putImageData(a,0,0);let c=new Da(s);return c.wrapS=Zr,c.wrapT=Zr,c.repeat.set(t,i),r&&(c.colorSpace=Sn),c.anisotropy=4,c.needsUpdate=!0,c}var od=null;function Ri(){if(od)return od;let n=un(256,(p,x)=>{let _=Xt(p,x,4,4,11),v=Xt(p*2.5,x*.9,16,2,23),T=Xt(p,x,8,3,37),w=_*.55+v*.25+T*.2,D=ft(74,134,w),A=ft(124,178,w),S=ft(62,92,w);return[D,A,S]},10,10),e=un(128,(p,x)=>{let _=Xt(p,x,12,3,41)*255;return[_,_,_]},10,10,!1),t=un(128,(p,x)=>{let _=Xt(p,x,8,4,59),v=ps(Math.floor(p*128),Math.floor(x*128),61)*.14,T=_*.85+v;return[ft(66,114,T),ft(48,84,T),ft(34,60,T)]},2,2),i=un(128,(p,x)=>{let _=Xt(p,x,14,3,67)*255;return[_,_,_]},2,2,!1),r=un(128,(p,x)=>{let _=Xt(p,x,6,4,73),T=mo(p,x,10,79).f1<.14?.16:0,w=Math.min(1,_+T);return[ft(168,212,w),ft(142,184,w),ft(104,140,w)]},4,4),s=un(256,(p,x)=>{let _=Xt(p,x,4,3,83)*.12,v=Xt(p+_,x*.35,16,4,89),T=Math.max(0,Xt(p,x,5,3,97)-.62)*2.2,w=ft(68,126,v),D=ft(49,92,v),A=ft(35,64,v);return T>0&&(w=ft(w,86,Math.min(.65,T)),D=ft(D,128,Math.min(.65,T)),A=ft(A,68,Math.min(.65,T))),[w,D,A]},2,2),o=un(128,(p,x)=>{let _=Xt(p,x,4,2,83)*.12,v=Xt(p+_,x*.35,16,4,89)*255;return[v,v,v]},2,2,!1),a=un(256,(p,x)=>{let _=mo(p,x,12,101),v=1-Math.min(1,_.f1*1.45),T=Xt(p,x,5,3,107),w=v*.45+T*.55,D=ft(168,255,w);return[D*.98,D,D*.93]},2,2),l=un(128,(p,x)=>{let _=mo(p,x,12,101),v=(1-Math.min(1,_.f1*1.4))*255;return[v,v,v]},2,2,!1),c=un(256,(p,x)=>{let _=Xt(p*3.5,x*.7,16,3,113),v=Math.abs(Math.sin(x*Math.PI*7))*.25,T=_*.75+v;return[ft(132,198,T),ft(102,158,T),ft(58,96,T)]},3,2),u=un(128,(p,x)=>{let _=Xt(p*3.5,x*.7,16,3,113),v=Math.abs(Math.sin(x*Math.PI*7))*.35,T=(_*.65+v)*255;return[T,T,T]},3,2,!1),d=un(128,(p,x)=>{let _=Xt(p,x,6,4,127);return[ft(212,240,_),ft(198,226,_),ft(172,200,_)]},2,1),f=un(128,(p,x)=>{let _=Xt(p,x,8,3,131)*255;return[_,_,_]},2,1,!1),h=un(256,(p,x)=>{if(mo(p,x,8,139).edge<.08)return[84,98,76];let T=Xt(p,x,8,3,149),w=ft(118,178,T);return[w*.98,w*.97,w*.92]},2,1),g=un(128,(p,x)=>{let _=mo(p,x,8,139),v=_.edge<.08?40:ft(170,245,Math.min(1,_.edge*4));return[v,v,v]},2,1,!1),y=un(256,(p,x)=>{let _=mo(p,x,7,157),v=Math.pow(Math.max(0,1-_.edge*3.8),2.2),T=Xt(p*2,x,6,3,163),w=ft(42,135,T*.45+v*.7),D=ft(136,224,T*.45+v*.7),A=ft(176,238,T*.45+v*.7);return[w,D,A]},6,1),m=un(128,(p,x)=>{let _=Xt(p*.5,x*4,8,3,173),v=p*5%1<.06?.55:1,T=ft(96,148,_)*v,w=ft(68,108,_)*v,D=ft(44,72,_)*v;return[T,w,D]},1,1);return od={grassMap:n,grassBump:e,soilMap:t,soilBump:i,pathMap:r,barkMap:s,barkBump:o,foliageMap:a,foliageBump:l,thatchMap:c,thatchBump:u,plasterMap:d,plasterBump:f,stoneMap:h,stoneBump:g,waterMap:y,woodPlankMap:m},od}function go(){let n=Ri();return new xt({map:n.barkMap,bumpMap:n.barkBump,bumpScale:.08,roughness:.92,metalness:.02})}function Ni(n){let e=Ri();return new xt({color:n,map:e.foliageMap,bumpMap:e.foliageBump,bumpScale:.06,roughness:.78,metalness:.02})}function Ht(n,e=.78,t=.04){return new xt({color:n,roughness:e,metalness:t})}function pi(n,e){let t=new Na(n,2),i=t.attributes.position,r=new I;for(let s=0;s<i.count;s++){r.fromBufferAttribute(i,s);let o=r.clone().normalize(),a=Math.sin(o.x*4.3+e)*.11+Math.cos(o.y*5.1-e*1.3)*.09+Math.sin(o.z*4.7+e*.7)*.1;r.multiplyScalar(1+a),i.setXYZ(s,r.x,r.y,r.z)}return t.computeVertexNormals(),t}function ax(n,e,t){let i=[new ae(n*1.45,0),new ae(n*1.05,t*.14),new ae(n*.85,t*.45),new ae(e*1.05,t*.8),new ae(e,t)];return new no(i,10)}function lx(){let n=Ri(),e=new Vt,t=new ne(new Ot(1.72,1.88,.48,12),new xt({map:n.stoneMap,bumpMap:n.stoneBump,bumpScale:.09,roughness:.92}));t.position.y=.24,t.castShadow=!0,t.receiveShadow=!0,e.add(t);let i=new ne(new Ot(1.56,1.66,1.45,12),new xt({map:n.plasterMap,bumpMap:n.plasterBump,bumpScale:.04,roughness:.88}));i.position.y=1.15,i.castShadow=!0,i.receiveShadow=!0,e.add(i);let r=new xt({map:n.woodPlankMap,color:9135941,roughness:.85});for(let h=0;h<6;h++){let g=h/6*Math.PI*2+.35,y=new ne(new Kt(.14,1.5,.14),r);y.position.set(Math.cos(g)*1.6,1.16,Math.sin(g)*1.6),y.rotation.y=-g,y.castShadow=!0,e.add(y)}let s=[new ae(2.42,0),new ae(2.12,.36),new ae(1.62,.88),new ae(.95,1.42),new ae(.28,1.82),new ae(0,1.98)],o=new ne(new no(s,16),new xt({map:n.thatchMap,bumpMap:n.thatchBump,bumpScale:.11,roughness:.94}));o.position.y=1.72,o.castShadow=!0,o.receiveShadow=!0,e.add(o);let a=new ne(new Ot(.12,.22,.28,8),r);a.position.y=3.68,e.add(a);let l=new ne(new Kt(.42,1.25,.42),new xt({map:n.stoneMap,bumpMap:n.stoneBump,bumpScale:.06,roughness:.92}));l.position.set(-.95,2.75,-.65),l.castShadow=!0,e.add(l);let c=new ne(new Kt(.76,1.22,.22),r);c.position.set(0,.85,1.56),e.add(c);let u=new ne(new Kt(.6,1.1,.25),new xt({map:n.woodPlankMap,color:8147248,roughness:.8}));u.position.set(0,.82,1.58),e.add(u);let d=new ne(new on(.045,8,8),Ht(14461252,.3,.7));d.position.set(.19,.82,1.73),e.add(d);let f=new xt({color:16770208,emissive:15771194,emissiveIntensity:.65,roughness:.35});for(let h of[Math.PI*.34,-Math.PI*.34]){let g=new Vt,y=new ne(new Kt(.56,.56,.14),r);g.add(y);let m=new ne(new Kt(.42,.42,.16),f);g.add(m);let p=new ne(new Kt(.04,.44,.18),r),x=new ne(new Kt(.44,.04,.18),r);g.add(p,x);let _=new ne(new Kt(.62,.14,.22),r);_.position.set(0,-.32,.08),g.add(_);let v=new ne(pi(.14,2.1),Ni(5413196));v.scale.set(2.1,.7,.8),v.position.set(0,-.22,.1),g.add(v),g.position.set(Math.sin(h)*1.62,1.18,Math.cos(h)*1.62),g.rotation.y=h,e.add(g)}return e}function cx(){let n=Ri(),e=new Vt,t=new xt({map:n.woodPlankMap,color:10910802,roughness:.85}),i=new xt({map:n.woodPlankMap,color:7229234,roughness:.88}),r=11;for(let s=0;s<r;s++){let o=s/(r-1)-.5,a=o*3.4,l=Math.cos(o*Math.PI)*.34+.08,c=new ne(new Kt(2.05,.1,.27),t);c.position.set(0,l,a),c.rotation.x=Math.sin(o*Math.PI)*.16,c.castShadow=!0,c.receiveShadow=!0,e.add(c)}for(let s of[-.96,.96]){let o=[];for(let c=0;c<5;c++){let u=c/4-.5,d=u*3.2,f=Math.cos(u*Math.PI)*.34+.08,h=new ne(new Ot(.065,.075,.95,7),i);h.position.set(s,f+.42,d),h.castShadow=!0,e.add(h),o.push(new I(s,f+.82,d))}let a=new Er(o),l=new ne(new Qi(a,16,.055,6,!1),i);l.castShadow=!0,e.add(l)}return e}function ux(){let n=Ri(),e=new Vt,t=new xt({map:n.stoneMap,bumpMap:n.stoneBump,bumpScale:.08,roughness:.92});for(let l=0;l<11;l++){let c=l/11*Math.PI*2,u=new ne(pi(.24,l*1.7),t);u.position.set(Math.cos(c)*.9,.13,Math.sin(c)*.9),u.scale.set(1.15,.65,.95),u.castShadow=!0,u.receiveShadow=!0,e.add(u)}let i=new ne(new Ot(.68,.72,.08,12),new xt({color:3875865,emissive:11154958,emissiveIntensity:.5,roughness:.95}));i.position.y=.05,e.add(i);let r=go();for(let l=0;l<4;l++){let c=new ne(new Ot(.08,.1,1.15,7),r);c.position.y=.16,c.rotation.z=Math.PI/2-.12,c.rotation.y=l*Math.PI/4,c.castShadow=!0,e.add(c)}let s=new ne(new Yn(.32,.78,8),new xt({color:16743204,emissive:16734738,emissiveIntensity:.95,transparent:!0,opacity:.92}));s.position.y=.48,s.name="hearth_flame",e.add(s);let o=new ne(new Yn(.16,.46,8),new xt({color:16770170,emissive:16762419,emissiveIntensity:1.2}));o.position.y=.38,s.add(o);let a=new ka(16753741,3.2,13,1.7);a.position.y=1.05,a.name="hearth_light",e.add(a);for(let[l,c,u]of[[-1.75,.95,.6],[1.65,-1.15,-.7]]){let d=new ne(new Ot(.22,.24,1.55,8),r);d.position.set(l,.21,c),d.rotation.z=Math.PI/2,d.rotation.y=u,d.castShadow=!0,d.receiveShadow=!0,e.add(d)}return e}function ad(n){let{scale:e=1,tunicColor:t,hatColor:i,hasStaff:r=!1,isChild:s=!1}=n,o=new Vt,a=Ht(16042662,.7),l=Ht(t,.82),c=Ht(5387808,.85),u=Ht(4598808,.78),d=Ht(s?13079100:i!==void 0?14276044:7030571,.75);for(let _ of[-.14,.14]){let v=new ne(new Ot(.08,.07,.34,8),Ht(15195848,.85));v.position.set(_,.22,0),o.add(v);let T=new ne(new Kt(.15,.14,.24),c);T.position.set(_,.07,.04),T.castShadow=!0,o.add(T)}let f=new ne(new Ot(.22,.36,.68,10),l);f.position.y=.64,f.castShadow=!0,o.add(f);let h=new ne(new Ot(.295,.305,.1,10),u);h.position.y=.56,o.add(h);let g=new ne(new Kt(.11,.09,.05),Ht(14856771,.3,.7));g.position.set(0,.56,.29),o.add(g);let y=new ne(new ns(.2,.045,6,12),Ht(15261640,.85));y.rotation.x=Math.PI/2,y.position.y=.96,o.add(y);for(let[_,v]of[["arm_left",-.3],["arm_right",.3]]){let T=new Vt;T.name=_,T.position.set(v,.88,0);let w=new ne(new Ot(.075,.065,.38,8),l);w.position.y=-.18,w.castShadow=!0,T.add(w);let D=new ne(new on(.065,8,8),a);D.position.y=-.39,T.add(D),o.add(T)}let m=new ne(new on(.25,14,12),a);m.position.y=1.18,m.scale.set(1,1.04,.98),m.castShadow=!0,o.add(m);let p=Ht(1976867,.2),x=new Bn({color:16777215});for(let _ of[-.09,.09]){let v=new ne(new on(.036,8,8),p);v.position.set(_,1.2,.22),o.add(v);let T=new ne(new on(.012,6,6),x);T.position.set(_+.01,1.215,.25),o.add(T)}if(s){let _=new ne(new on(.255,12,10,0,Math.PI*2,0,Math.PI*.55),d);_.position.set(0,1.21,0),o.add(_);let v=new ne(new Yn(.27,.62,10),Ht(2652222,.8));v.position.set(0,1.38,-.15),v.rotation.x=-.78,v.castShadow=!0,o.add(v);let T=new ne(new ns(.25,.04,6,14),Ht(15063478,.85));T.rotation.x=Math.PI/2-.15,T.position.set(0,1.32,-.02),o.add(T);let w=new ne(new Ot(.18,.14,.34,10),Ht(11961932,.85));w.position.set(0,.72,-.28),w.castShadow=!0,o.add(w);let D=new ne(new ns(.18,.025,6,12),Ht(9200178,.85));D.rotation.x=Math.PI/2,D.position.set(0,.89,-.28),o.add(D)}else if(i!==void 0){let _=new ne(new on(.255,10,8),d);_.position.set(0,1.19,-.04),o.add(_);let v=new ne(new Ot(.46,.49,.055,14),Ht(i,.85));v.position.y=1.36,v.castShadow=!0,o.add(v);let T=new ne(new Yn(.25,.42,12),Ht(i,.85));T.position.y=1.56,T.rotation.x=-.12,T.castShadow=!0,o.add(T)}else{let _=new ne(pi(.23,3.1),d);_.position.set(0,1.28,-.04),o.add(_)}if(r){let _=new ne(new Ot(.032,.042,1.75,8),go());_.position.set(.42,.88,.14),_.rotation.z=-.08,_.castShadow=!0,o.add(_);let v=new ne(new Pa(.09,0),new xt({color:12056514,emissive:5756557,emissiveIntensity:.85,roughness:.2}));v.position.set(.48,1.78,.14),o.add(v)}return o.scale.setScalar(e),o}function dx(n,e){let t=new Vt,i=2.9+n%3*.65,r=new ne(ax(.28,.13,i*.58),go());r.castShadow=!0,r.receiveShadow=!0,t.add(r);let o={spring:[5017931,6400856,3898434],summer:[3043130,4162887,2382383],autumn:[12872236,13931055,4944960],winter:[3956556,5206880,7047802]}[e];return[[0,i*.66,0,1.18],[.65,i*.6,.35,.82],[-.62,i*.62,-.3,.86],[.15,i*.92,-.25,.84],[-.25,i*.82,.52,.72]].forEach(([l,c,u,d],f)=>{let h=Ni(o[(n+f)%o.length]),g=new ne(pi(d,n+f*1.9),h);g.position.set(l,c,u),g.castShadow=!0,g.receiveShadow=!0,t.add(g)}),t}function fx(n,e,t,i){let r=new Vt,s=Math.min(1.18,.68+t*.08),o=e==="winter";switch(n){case"apple":{let a=go(),l=new ne(ax(.24,.12,1.65),a);l.castShadow=!0,l.receiveShadow=!0,r.add(l);for(let[f,h]of[[.4,.5],[2.5,.45],[4.6,.52]]){let g=new ne(new Ot(.05,.09,.9,6),a);g.position.set(Math.cos(f)*.25,1.55,Math.sin(f)*.25),g.rotation.z=-Math.cos(f)*h,g.rotation.x=Math.sin(f)*h,g.castShadow=!0,r.add(g)}let u=Ni(e==="spring"?7257176:e==="autumn"?13731378:o?8293503:4098374);if([[0,2.35,0,.95],[.65,2.08,.32,.72],[-.62,2.12,.28,.74],[.12,2.1,-.64,.7],[.05,2.68,-.1,.62]].forEach(([f,h,g,y],m)=>{let p=new ne(pi(y,m*2.3),u);p.position.set(f,h,g),p.castShadow=!0,p.receiveShadow=!0,r.add(p)}),e==="spring"||i){let h=Ht(e==="spring"?16770287:14235190,.35);for(let g=0;g<8;g++){let y=g/8*Math.PI*2,m=new ne(new on(.11,8,8),h);m.position.set(Math.cos(y)*.95,1.9+g%3*.22,Math.sin(y)*.95),m.castShadow=!0,r.add(m)}}break}case"hazelnut":{let a=go();for(let u=0;u<4;u++){let d=u/4*Math.PI*2,f=new ne(new Ot(.055,.09,1.35,6),a);f.position.set(Math.cos(d)*.2,.65,Math.sin(d)*.2),f.rotation.z=-Math.cos(d)*.22,f.rotation.x=Math.sin(d)*.22,f.castShadow=!0,r.add(f)}let c=Ni(e==="autumn"?13607222:o?7305319:5014850);for(let u=0;u<4;u++){let d=u/4*Math.PI*2+.3,f=new ne(pi(.62,u*1.4),c);f.position.set(Math.cos(d)*.42,1.48+u%2*.22,Math.sin(d)*.42),f.castShadow=!0,r.add(f)}break}case"elderberry":{let l=Ni(e==="autumn"?11827256:o?6975076:3898690);for(let c=0;c<5;c++){let u=c/5*Math.PI*2,d=new ne(pi(.42,c*2.1),l);d.position.set(Math.cos(u)*.34,.5+c%2*.24,Math.sin(u)*.34),d.castShadow=!0,r.add(d)}if(e==="spring"||i){let u=Ht(e==="spring"?16446930:5382768,.35);for(let d=0;d<6;d++){let f=d/6*Math.PI*2,h=new ne(new on(.11,8,8),u);h.position.set(Math.cos(f)*.54,.72,Math.sin(f)*.54),r.add(h)}}break}case"comfrey":{let a=Ni(o?7304538:4753986);for(let l=0;l<8;l++){let c=l/8*Math.PI*2,u=new ne(new Yn(.18,.72,6),a);u.position.set(Math.cos(c)*.24,.22,Math.sin(c)*.24),u.rotation.z=-Math.cos(c)*.92,u.rotation.x=Math.sin(c)*.92,u.castShadow=!0,r.add(u)}if(!o)for(let l=0;l<3;l++){let c=new ne(new on(.08,8,8),Ht(9464770,.5));c.position.set(Math.cos(l*2.1)*.14,.5+l*.05,Math.sin(l*2.1)*.14),r.add(c)}break}case"lavender":{let a=new ne(pi(.32,4.2),Ni(6260075));if(a.position.y=.22,a.scale.y=.72,a.castShadow=!0,r.add(a),!o){let l=Ht(9465312,.55);for(let c=0;c<9;c++){let u=c/9*Math.PI*2,d=.14+c%2*.1,f=new ne(new Yn(.045,.48,6),l);f.position.set(Math.cos(u)*d,.48,Math.sin(u)*d),f.rotation.z=-Math.cos(u)*.22,f.rotation.x=Math.sin(u)*.22,r.add(f)}}break}case"clover":{let a=Ni(o?6651230:6073680);for(let l=0;l<9;l++){let c=l/9*Math.PI*2,u=.42+l%3*.24,d=new ne(pi(.24,l*1.1),a);if(d.position.set(Math.cos(c)*u,.08,Math.sin(c)*u),d.scale.y=.36,r.add(d),!o&&l%2===0){let f=new ne(new on(.055,7,7),Ht(16316656,.6));f.position.set(Math.cos(c)*u,.19,Math.sin(c)*u),r.add(f)}}break}case"wild_garlic":{let a=Ni(o?7240546:4496202);for(let l=0;l<8;l++){let c=l/8*Math.PI*2,u=new ne(new Yn(.11,.5,5),a);u.position.set(Math.cos(c)*.26,.2,Math.sin(c)*.26),u.rotation.z=-Math.cos(c)*.48,u.rotation.x=Math.sin(c)*.48,r.add(u)}if(e==="spring")for(let l=0;l<3;l++){let c=new ne(new on(.075,8,8),Ht(16777215,.4));c.position.set(Math.cos(l*2.1)*.16,.46,Math.sin(l*2.1)*.16),r.add(c)}break}case"runner_bean":{let a=new ne(new Ot(.04,.055,2,7),go());a.position.y=1,a.castShadow=!0,r.add(a);let l=Ni(o?8091740:4887619);for(let c=0;c<8;c++){let u=.28+c*.22,d=c*1.15,f=new ne(pi(.14,c),l);if(f.position.set(Math.cos(d)*.16,u,Math.sin(d)*.16),r.add(f),!o&&c%2===1){let h=new ne(new on(.065,7,7),Ht(15025477,.45));h.position.set(Math.cos(d+.5)*.22,u+.05,Math.sin(d+.5)*.22),r.add(h)}}break}}return r.scale.setScalar(s),r}function hx(n){let e=Ri(),t=new ne(pi(.55+n%3*.18,n*2.7),new xt({map:e.stoneMap,bumpMap:e.stoneBump,bumpScale:.1,roughness:.9}));return t.scale.set(1.2,.65,1),t.castShadow=!0,t.receiveShadow=!0,t}function px(n,e){let t=new Vt,i=650,r=new Yn(.055,.36,3);r.translate(0,.18,0);let s=e==="autumn"?10063940:e==="winter"?9282456:5674568,o=new xt({color:s,roughness:.85}),a=new Ks(r,o,i),l=new Nn,c=new Ge,u=0,d=0;for(;u<i&&d<i*5;){d++;let f=d*2.399963%(Math.PI*2),h=3.2+Math.sqrt(d%400/400)*14.5,g=Math.cos(f)*h,y=Math.sin(f)*h;if(y>7.4&&y<11.4||n.some(p=>Math.hypot(g-p.x,y-p.z)<p.radius+.5))continue;l.position.set(g,0,y),l.rotation.set(Math.sin(d)*.18,d*1.7%(Math.PI*2),Math.cos(d)*.18);let m=.75+d*17%10*.08;l.scale.set(m,m,m),l.updateMatrix(),a.setMatrixAt(u,l.matrix),c.setHex(s).offsetHSL(0,0,(d*13%10-5)*.015),a.setColorAt(u,c),u++}if(a.count=u,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),t.add(a),e==="spring"||e==="summer"){let h=new on(.065,6,6),g=new xt({roughness:.5}),y=new Ks(h,g,90),m=[16774840,16777215,16762070,12113151],p=0;for(let x=0;x<270&&p<90;x++){let _=(x*2.399963+1.1)%(Math.PI*2),v=4.2+x*37%100*.12,T=Math.cos(_)*v,w=Math.sin(_)*v;w>7.4&&w<11.4||n.some(D=>Math.hypot(T-D.x,w-D.z)<D.radius+.5)||(l.position.set(T,.24,w),l.rotation.set(0,0,0),l.scale.setScalar(1),l.updateMatrix(),y.setMatrixAt(p,l.matrix),y.setColorAt(p,c.setHex(m[p%m.length])),p++)}y.count=p,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),t.add(y)}return t}var ld=class{sim=new rd;container;callbacks;scene=new wa;camera;renderer;clock=new Ba;rafId=0;sunLight;fillLight;hemiLight;groundMesh;hearthGroup;playerMesh;toddlerMeshes=[];elderMeshes=new Map;plotPlantsGroup=new Vt;perimeterGroup=new Vt;meadowGroup=new Vt;particlePoints;forestSense=new sd;plantPositions=new Map;activeLens="off";keys=new Set;moveTarget=null;clickMarker;raycaster=new Va;pointer=new ae;cameraDistance=16.5;lastNearbyKey="";chatterTimer=0;disposed=!1;constructor(e,t){this.container=e,this.callbacks=t;let i=e.clientWidth||window.innerWidth,r=e.clientHeight||window.innerHeight;this.camera=new cn(40,i/r,.1,180),this.camera.position.set(0,13.5,14.5),this.renderer=new td({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(i,r),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ou,this.renderer.toneMapping=pu,this.renderer.toneMappingExposure=1.12,e.appendChild(this.renderer.domElement),this.buildLights(),this.buildEnvironment(),this.buildVillageAndCharacters(),this.rebuildPlantsAndPerimeter(),this.scene.add(this.plotPlantsGroup),this.scene.add(this.perimeterGroup),this.scene.add(this.meadowGroup),this.scene.add(this.forestSense.group),this.buildParticles(),this.applySeasonAtmosphere(this.sim.season),this.bindEvents(),this.emitSnapshot(),this.loop()}buildLights(){this.hemiLight=new Oa(16774876,3101751,.95),this.scene.add(this.hemiLight),this.sunLight=new so(16773320,1.85),this.sunLight.position.set(15,24,13),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=2048,this.sunLight.shadow.mapSize.height=2048,this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=68;let e=22;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-4e-4,this.scene.add(this.sunLight),this.fillLight=new so(10343664,.45),this.fillLight.position.set(-16,10,-14),this.scene.add(this.fillLight)}buildEnvironment(){let e=Ri(),t=new Ot(24.5,22.5,1.6,56),i=new xt({map:e.grassMap,bumpMap:e.grassBump,bumpScale:.06,roughness:.92,metalness:.02});this.groundMesh=new ne(t,i),this.groundMesh.position.y=-.8,this.groundMesh.receiveShadow=!0,this.scene.add(this.groundMesh);let r=[new I(-18,.025,9.6),new I(-10,.025,8.9),new I(-3.5,.025,9.5),new I(3.5,.025,9),new I(12,.025,10.1),new I(19,.025,9.2)],s=new Er(r),o=new Qi(s,56,1.38,8,!1);o.scale(1,.07,1);let a=new xt({map:e.waterMap,roughness:.16,metalness:.22,transparent:!0,opacity:.92}),l=new ne(o,a);l.receiveShadow=!0,this.scene.add(l);let c=cx();c.position.set(1.2,0,9.25),c.rotation.y=.08,this.scene.add(c),[[-12.2,7.8],[-7.8,10.4],[-3.4,8.1],[4.5,10.3],[8.6,8.2],[12.5,11.2]].forEach(([y,m],p)=>{let x=hx(p+1);x.position.set(y,.16,m),this.scene.add(x)});let d=new xt({map:e.pathMap,roughness:.95}),f=new ne(new es(4.1,28),d);f.rotation.x=-Math.PI/2,f.position.set(.3,.018,-.2),f.receiveShadow=!0,this.scene.add(f);let h=new xt({map:e.soilMap,bumpMap:e.soilBump,bumpScale:.08,roughness:.96}),g=new xt({map:e.stoneMap,bumpMap:e.stoneBump,bumpScale:.06,roughness:.9});for(let y of this.sim.plots){let m=new ne(new Ot(y.radius,y.radius+.3,.15,24),h);m.position.set(y.x,.04,y.z),m.receiveShadow=!0,m.userData={plotId:y.id},this.scene.add(m);let p=16;for(let x=0;x<p;x++){let _=x/p*Math.PI*2,v=new ne(new Ra(.18,1),g);v.position.set(y.x+Math.cos(_)*(y.radius+.16),.07,y.z+Math.sin(_)*(y.radius+.16)),v.scale.set(1.2,.55,.9),v.rotation.y=_,v.receiveShadow=!0,this.scene.add(v)}}this.clickMarker=new ne(new ts(.24,.38,24),new Bn({color:16770180,side:Tn,transparent:!0,opacity:.9})),this.clickMarker.rotation.x=-Math.PI/2,this.clickMarker.position.y=.07,this.clickMarker.visible=!1,this.scene.add(this.clickMarker)}buildVillageAndCharacters(){let e=[[-2.4,-6,.42],[4.2,-6.4,-.52],[9.6,.8,-1.55]];for(let[i,r,s]of e){let o=lx();o.position.set(i,0,r),o.rotation.y=s,this.scene.add(o)}this.hearthGroup=ux(),this.hearthGroup.position.set(.5,0,-.5),this.scene.add(this.hearthGroup),this.playerMesh=ad({scale:.86,tunicColor:3048772,isChild:!0}),this.playerMesh.position.set(0,0,2.3),this.scene.add(this.playerMesh);for(let i of hs){let r=ad({scale:1.04,tunicColor:i.cloakColor,hatColor:i.hatColor,hasStaff:!0});r.position.set(i.x,0,i.z),r.lookAt(0,0,0),r.userData={elderId:i.id},this.elderMeshes.set(i.id,r),this.scene.add(r)}let t=[{x:2.1,z:1.3,color:14256700},{x:2.85,z:.6,color:12737390}];for(let i of t){let r=ad({scale:.58,tunicColor:i.color});r.position.set(i.x,0,i.z),r.userData={isToddler:!0},this.toddlerMeshes.push(r),this.scene.add(r)}}buildParticles(){let t=new Float32Array(360);for(let s=0;s<120;s++)t[s*3]=(Math.random()-.5)*32,t[s*3+1]=.5+Math.random()*4.8,t[s*3+2]=(Math.random()-.5)*32;let i=new Qt;i.setAttribute("position",new vn(t,3));let r=new to({color:16774064,size:.16,transparent:!0,opacity:.78});this.particlePoints=new Ca(i,r),this.scene.add(this.particlePoints)}rebuildPlantsAndPerimeter(){this.disposeGroup(this.plotPlantsGroup),this.disposeGroup(this.perimeterGroup),this.disposeGroup(this.meadowGroup),this.plantPositions.clear();for(let t=0;t<32;t++){let i=t/32*Math.PI*2,r=16.4+t%3*1.85,s=dx(t,this.sim.season);s.position.set(Math.cos(i)*r,0,Math.sin(i)*r),s.rotation.y=t*.7,this.perimeterGroup.add(s)}let e=px(this.sim.plots,this.sim.season);this.meadowGroup.add(e);for(let t of this.sim.plots){let i=new Set(this.sim.getRipePlants(t.id).map(o=>o.uid)),r=t.plants.filter(o=>{let a=It[o.speciesId].layer;return a!=="canopy"&&a!=="subcanopy"}),s=0;for(let o of t.plants){let a=It[o.speciesId],l=fx(o.speciesId,this.sim.season,o.ageSeasons,i.has(o.uid)),c=t.x,u=t.z;if(a.layer==="canopy")c=t.x,u=t.z;else if(a.layer==="subcanopy")c=t.x+.55,u=t.z-.45;else{let d=s/Math.max(1,r.length)*Math.PI*2+.5,f=a.layer==="groundcover"?1:1.48;c=t.x+Math.cos(d)*f,u=t.z+Math.sin(d)*f,s++}l.position.set(c,.09,u),l.userData={swaySeed:c*.7+u*.4},this.plotPlantsGroup.add(l),this.plantPositions.set(`${t.id}:${o.speciesId}`,new I(c,.12,u))}}this.forestSense.rebuild(this.activeLens,this.sim.plots,this.sim.synergies,this.plantPositions)}applySeasonAtmosphere(e){let i={spring:{sky:12575695,groundTint:16777215,sun:16774095,sunIntensity:1.8,particle:16774064},summer:{sky:10934506,groundTint:15792872,sun:16773056,sunIntensity:1.95,particle:16769126},autumn:{sky:15123350,groundTint:14600330,sun:16762498,sunIntensity:1.6,particle:16032353},winter:{sky:13360104,groundTint:14280931,sun:14938367,sunIntensity:1.3,particle:16777215}}[e];this.scene.background=new Ge(i.sky),this.scene.fog=new Sa(i.sky,.0155),this.groundMesh.material.color.setHex(i.groundTint),this.sunLight.color.setHex(i.sun),this.sunLight.intensity=i.sunIntensity,this.particlePoints&&this.particlePoints.material.color.setHex(i.particle)}setForestSense(e){this.activeLens=e,this.forestSense.rebuild(this.activeLens,this.sim.plots,this.sim.synergies,this.plantPositions)}plantInPlot(e,t){let i=this.sim.plantSpecies(e,t);return i.ok&&(this.rebuildPlantsAndPerimeter(),this.emitSnapshot()),i}foragePlot(e){let t=this.sim.foragePlot(e);return t.ok&&(this.rebuildPlantsAndPerimeter(),this.emitSnapshot()),t}advanceSeason(){this.sim.advanceSeason(),this.applySeasonAtmosphere(this.sim.season),this.rebuildPlantsAndPerimeter(),this.emitSnapshot()}setToddlerWalk(e){this.sim.toddlerWalkActive=e,e?(this.sim.quests.toddlerWalkCount+=1,this.sim.toddlerChatter='Pip & Milo: "Yay! Lead the way into the forest!"',this.sim.toastMessage="Pip & Milo are following you! Walk near plants to teach them."):(this.sim.toddlerChatter=null,this.sim.toastMessage="Pip & Milo headed back to play by the village hearth."),this.emitSnapshot()}triggerNearbyInteraction(){let e=this.findNearbyTarget();e&&(e.type==="elder"?this.callbacks.onInteractElder(e.id):e.type==="plot"?this.callbacks.onInteractPlot(e.id):e.type==="toddler"&&this.callbacks.onInteractToddlers())}findNearbyTarget(){let e=this.playerMesh.position;for(let t of hs)if(Math.hypot(e.x-t.x,e.z-t.z)<2.6)return{type:"elder",id:t.id,label:`Talk to ${t.name}`};for(let t of this.toddlerMeshes)if(Math.hypot(e.x-t.position.x,e.z-t.position.z)<2.3)return{type:"toddler",id:"toddlers",label:this.sim.toddlerWalkActive?"Chat with Pip & Milo":"Invite Pip & Milo on a Walk"};for(let t of this.sim.plots)if(Math.hypot(e.x-t.x,e.z-t.z)<t.radius+1.4)return{type:"plot",id:t.id,label:`Tend ${t.label}`};return null}emitSnapshot(){this.callbacks.onSnapshot(this.sim.getSnapshot(this.findNearbyTarget()))}onKeyDown=e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;let t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(t)?(this.keys.add(t),this.moveTarget=null,this.clickMarker.visible=!1):(t==="e"||t===" ")&&(e.preventDefault(),this.triggerNearbyInteraction())};onKeyUp=e=>{this.keys.delete(e.key.toLowerCase())};onPointerDown=e=>{if(e.button!==0)return;let t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let i=this.raycaster.intersectObjects(Array.from(this.elderMeshes.values()),!0);if(i.length>0){let o=i[0].object;for(;o&&!o.userData.elderId;)o=o.parent;if(o?.userData.elderId){this.callbacks.onInteractElder(o.userData.elderId);return}}if(this.raycaster.intersectObjects(this.toddlerMeshes,!0).length>0){this.callbacks.onInteractToddlers();return}let s=this.raycaster.intersectObject(this.groundMesh);if(s.length>0){let o=s[0].point;if(Math.hypot(o.x,o.z)<15.5){this.moveTarget=new I(o.x,0,o.z),this.clickMarker.position.set(o.x,.07,o.z),this.clickMarker.visible=!0;for(let a of this.sim.plots)Math.hypot(o.x-a.x,o.z-a.z)<a.radius+.4&&Math.hypot(this.playerMesh.position.x-a.x,this.playerMesh.position.z-a.z)<a.radius+2.2&&this.callbacks.onInteractPlot(a.id)}}};onWheel=e=>{this.cameraDistance=Math.max(9.5,Math.min(25,this.cameraDistance+e.deltaY*.01))};onResize=()=>{if(!this.container)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("resize",this.onResize),this.renderer.domElement.addEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.addEventListener("wheel",this.onWheel,{passive:!0})}loop=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.updatePlayer(e,t),this.updateToddlers(e,t),this.animateWorld(e,t);let i=new I(this.playerMesh.position.x,this.cameraDistance*.76,this.playerMesh.position.z+this.cameraDistance*.85);this.camera.position.lerp(i,1-Math.exp(-5*e)),this.camera.lookAt(this.playerMesh.position.x,.55,this.playerMesh.position.z-.5),this.renderer.render(this.scene,this.camera)};animateCharacterWalk(e,t,i,r=0){let s=e.getObjectByName("arm_left"),o=e.getObjectByName("arm_right");if(t){let a=Math.sin(i*12+r)*.55;s&&(s.rotation.x=a),o&&(o.rotation.x=-a),e.position.y=Math.abs(Math.sin(i*12+r))*.13}else s&&(s.rotation.x=Xa.lerp(s.rotation.x,0,.2)),o&&(o.rotation.x=Xa.lerp(o.rotation.x,0,.2)),e.position.y=Xa.lerp(e.position.y,0,.2)}updatePlayer(e,t){let r=0,s=0;if((this.keys.has("w")||this.keys.has("arrowup"))&&(s-=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(s+=1),(this.keys.has("a")||this.keys.has("arrowleft"))&&(r-=1),(this.keys.has("d")||this.keys.has("arrowright"))&&(r+=1),r!==0||s!==0){let c=Math.hypot(r,s);r/=c,s/=c}else if(this.moveTarget){let c=this.moveTarget.x-this.playerMesh.position.x,u=this.moveTarget.z-this.playerMesh.position.z,d=Math.hypot(c,u);d<.25?(this.moveTarget=null,this.clickMarker.visible=!1):(r=c/d,s=u/d)}let o=r!==0||s!==0;if(o){let c=this.playerMesh.position.x+r*6.2*e,u=this.playerMesh.position.z+s*6.2*e;Math.hypot(c,u)<15.2&&(this.playerMesh.position.x=c,this.playerMesh.position.z=u),this.playerMesh.rotation.y=Math.atan2(r,s)}this.animateCharacterWalk(this.playerMesh,o,t);let a=this.findNearbyTarget(),l=a?`${a.type}:${a.id}:${a.label}`:"";l!==this.lastNearbyKey&&(this.lastNearbyKey=l,this.emitSnapshot())}updateToddlers(e,t){let i=[new I(2.1,0,1.3),new I(2.85,0,.6)];if(this.toddlerMeshes.forEach((r,s)=>{let o=this.sim.toddlerWalkActive?s===0?this.playerMesh.position:this.toddlerMeshes[0].position:i[s],a=this.sim.toddlerWalkActive?1.35:.2,l=o.x-r.position.x,c=o.z-r.position.z,u=Math.hypot(l,c),d=u>a;d&&(r.position.x+=l/u*4.6*e,r.position.z+=c/u*4.6*e,r.rotation.y=Math.atan2(l,c)),this.animateCharacterWalk(r,d,t,s*1.4)}),this.sim.toddlerWalkActive&&(this.chatterTimer+=e,this.chatterTimer>6.5)){this.chatterTimer=0;let r=this.findNearbyTarget();if(r?.type==="plot"){let o=this.sim.plots.find(a=>a.id===r.id);if(o&&o.plants.length>0){let a=It[o.plants[o.plants.length-1].speciesId];this.sim.toddlerChatter=`Pip: "${a.toddlerQuestion}" \u2014 You: "${a.toddlerAnswer}"`,this.emitSnapshot();return}}let s=wm[Math.floor(Math.random()*wm.length)];this.sim.toddlerChatter=s,this.emitSnapshot()}}animateWorld(e,t){let i=Ri();i.waterMap.offset.x-=e*.22;let r=this.hearthGroup?.getObjectByName("hearth_flame");r&&(r.scale.y=.92+Math.sin(t*11)*.14,r.scale.x=.95+Math.cos(t*9)*.08);let s=this.hearthGroup?.getObjectByName("hearth_light");s&&(s.intensity=3+Math.sin(t*10)*.4);for(let o of this.plotPlantsGroup.children){let a=o.userData.swaySeed||0;o.rotation.z=Math.sin(t*1.4+a)*.025}this.particlePoints&&(this.particlePoints.rotation.y=t*.022,this.particlePoints.position.y=Math.sin(t*.7)*.25),this.forestSense.animate(t)}disposeGroup(e){for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.traverse(i=>{i.geometry&&i.geometry.dispose();let r=i.material;r&&(Array.isArray(r)?r.forEach(s=>s.dispose()):r.dispose())})}}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("resize",this.onResize),this.renderer.domElement.removeEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.removeEventListener("wheel",this.onWheel),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}};var Qn=class n{engine=null;snapshot=nn(null);activeLens=nn("off");activeDialogue=nn(null);selectedPlotId=nn(null);journalOpen=nn(!1);showWelcome=nn(!0);feedbackBanner=nn(null);selectedPlot=mn(()=>{let e=this.selectedPlotId(),t=this.snapshot();return!e||!t?null:t.plots.find(i=>i.id===e)??null});completedQuestCount=mn(()=>{let e=this.snapshot()?.quests;return e?(e.rowanGuildComplete?1:0)+(e.marenHarvestComplete?1:0)+(e.taroShadeComplete?1:0):0});toastTimer=null;mountEngine(e){this.engine||(this.engine=new ld(e,{onSnapshot:t=>{this.snapshot.set(t),t.toastMessage&&(this.showToast(t.toastMessage),this.engine&&(this.engine.sim.toastMessage=null))},onInteractElder:t=>this.openElderDialogue(t),onInteractPlot:t=>{this.activeDialogue.set(null),this.journalOpen.set(!1),this.selectedPlotId.set(t)},onInteractToddlers:()=>this.openToddlerDialogue()}))}destroyEngine(){this.engine?.dispose(),this.engine=null}dismissWelcome(){this.showWelcome.set(!1)}setForestSense(e){this.activeLens.set(e),this.engine?.setForestSense(e)}cycleForestSense(){let e=["off","synergies","sunlight","nitrogen","moisture"],t=e.indexOf(this.activeLens());this.setForestSense(e[(t+1)%e.length])}advanceSeason(){this.engine?.advanceSeason()}triggerNearby(){this.engine?.triggerNearbyInteraction()}plantSpecies(e,t){let i=this.engine?.plantInPlot(e,t);i&&!i.ok&&this.showToast(i.message)}foragePlot(e){let t=this.engine?.foragePlot(e);t&&!t.ok&&this.showToast(t.message)}toggleToddlerWalk(e){this.engine?.setToddlerWalk(e),this.activeDialogue.set(null)}closePanels(){this.activeDialogue.set(null),this.selectedPlotId.set(null),this.journalOpen.set(!1)}toggleJournal(){let e=!this.journalOpen();this.closePanels(),this.journalOpen.set(e)}openElderDialogue(e){let t=hs.find(s=>s.id===e),i=this.snapshot();if(!t||!i)return;let r=e==="rowan"&&i.quests.rowanGuildComplete||e==="maren"&&i.quests.marenHarvestComplete||e==="taro"&&i.quests.taroShadeComplete;this.selectedPlotId.set(null),this.journalOpen.set(!1),this.activeDialogue.set({speakerName:t.name,speakerTitle:t.title,lines:r?t.completedLines:t.introLines,wisdomQuote:t.wisdomQuote,questHint:`${t.questTitle}: ${t.questObjective}`,isComplete:r,actionType:"none"})}openToddlerDialogue(){let e=this.snapshot()?.toddlerWalkActive??!1;this.selectedPlotId.set(null),this.journalOpen.set(!1),this.activeDialogue.set({speakerName:"Pip & Milo",speakerTitle:"Curious Village Toddlers",lines:e?['Pip: "We love exploring the food forest with you! Look at all the leaves and bugs!"','Milo: "Should we keep walking, or head back to the warm hearth?"']:['Pip: "Hey! The Elders say you are learning the secrets of the food forest!"','Milo: "Can you take us on a little foraging walk and show us the trees and berries?"'],actionLabel:e?"Return Pip & Milo to Hearth":"Lead Pip & Milo on a Forest Walk",actionType:e?"end-walk":"start-walk"})}showToast(e){this.feedbackBanner.set(e),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.feedbackBanner.set(null),4200)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Bt({token:n,factory:n.\u0275fac,providedIn:"root"})};var eR=(n,e)=>e.id;function tR(n,e){if(n&1){let t=Et();O(0,"button",22),et("click",function(){let r=mt(t).$implicit,s=me(2);return gt(s.state.setForestSense(r.id))}),W(1),F()}if(n&2){let t=e.$implicit,i=me(2);rn(i.state.activeLens()===t.id?"bg-[#6ac9a2] text-[#112418] font-semibold":"text-[#e7dec8]/85 hover:bg-white/10"),U(),ke(" ",t.label," ")}}function nR(n,e){if(n&1){let t=Et();O(0,"div",0)(1,"div",1)(2,"div")(3,"div",2),W(4," Lost Gardens "),F(),O(5,"div",3),W(6),O(7,"span",4),W(8),F()()(),be(9,"div",5),O(10,"div",6)(11,"div",7)(12,"div",8),W(13,"Vitality"),F(),O(14,"div",9),W(15),F()(),O(16,"div",10)(17,"div",8),W(18,"Basket"),F(),O(19,"div",11),W(20),F()(),O(21,"div",12)(22,"div",8),W(23,"Village"),F(),O(24,"div",13),W(25),F()(),O(26,"div",14)(27,"div",8),W(28,"Lessons"),F(),O(29,"div",15),W(30),F()()()(),O(31,"div",16)(32,"div",17)(33,"span",18),W(34," Forest Sense "),F(),Nt(35,tR,2,3,"button",19,eR),F(),O(37,"button",20),et("click",function(){mt(t);let r=me();return gt(r.state.advanceSeason())}),W(38," Next Season \u2192 "),F(),O(39,"button",21),et("click",function(){mt(t);let r=me();return gt(r.state.toggleJournal())}),W(40," Field Journal "),F()()()}if(n&2){let t=e,i=me();U(6),ke(" Year ",t.year," \xB7 "),U(2),bt(t.season),U(7),ke("",t.forestVitality,"%"),U(5),bt(t.villageBasket),U(5),ke("",t.carryingCapacity," kin"),U(5),ke("",i.state.completedQuestCount(),"/3"),U(5),Pt(i.lenses)}}var cd=class n{state=Ze(Qn);lenses=[{id:"off",label:"Off"},{id:"synergies",label:"Guilds"},{id:"sunlight",label:"Sun"},{id:"nitrogen",label:"Nitrogen"},{id:"moisture",label:"Moisture"}];static \u0275fac=function(t){return new(t||n)};static \u0275cmp=$n({type:n,selectors:[["app-hud-bar"]],decls:1,vars:1,consts:[[1,"pointer-events-none","fixed","top-0","left-0","right-0","z-20","p-3","sm:p-4","flex","flex-wrap","items-start","justify-between","gap-3"],[1,"pointer-events-auto","hud-pill","px-4","py-2.5","flex","flex-wrap","items-center","gap-4"],[1,"font-display","font-bold","text-base","tracking-tight","text-[#f6f1e7]","leading-none"],[1,"font-mono","text-[11px]","text-[#a9d5b2]","mt-1"],[1,"capitalize"],[1,"h-7","w-px","bg-white/15","hidden","sm:block"],[1,"flex","items-center","gap-4","text-xs"],["title","Overall ecological health and guild synergy"],[1,"text-[#c8d8c5]","text-[10px]","uppercase","tracking-wider"],[1,"font-mono","font-medium","text-sm","text-[#8ce09d]"],["title","Food gathered mindfully for the village hearth"],[1,"font-mono","font-medium","text-sm","text-[#f4c97a]"],["title","Villagers sustained in balance by current forest diversity"],[1,"font-mono","font-medium","text-sm","text-[#f6f1e7]"],["title","Elder mentorship lessons completed"],[1,"font-mono","font-medium","text-sm","text-[#9bd4f5]"],[1,"pointer-events-auto","flex","flex-wrap","items-center","gap-2"],["role","group","aria-label","Forest Sense Lenses",1,"hud-pill","p-1","flex","items-center","gap-1"],[1,"px-2","text-[10px]","font-mono","uppercase","tracking-wider","text-[#a9d5b2]","hidden","md:inline"],["type","button",1,"px-2.5","py-1.5","rounded-lg","text-xs","font-medium","transition-colors",3,"class"],["type","button","title","Advance to the next season to watch plants grow and fruit",1,"hud-pill","px-3.5","py-2","text-xs","font-semibold","text-[#f4c97a]","hover:bg-[#2a3f30]","transition-colors",3,"click"],["type","button",1,"hud-pill","px-3.5","py-2","text-xs","font-semibold","text-[#f6f1e7]","hover:bg-[#2a3f30]","transition-colors",3,"click"],["type","button",1,"px-2.5","py-1.5","rounded-lg","text-xs","font-medium","transition-colors",3,"click"]],template:function(t,i){if(t&1&&tt(0,nR,41,6,"div",0),t&2){let r;Ee((r=i.state.snapshot())?0:-1,r)}},dependencies:[An],encapsulation:2})};function iR(n,e){if(n&1&&(O(0,"p"),W(1),F()),n&2){let t=e.$implicit;U(),bt(t)}}function rR(n,e){if(n&1&&(O(0,"div",10)(1,"span",11),W(2),F(),W(3),F()),n&2){let t=me();rn(t.isComplete?"bg-[#e2f2e5] border-[#9fd1aa] text-[#1f512b]":"bg-[#efe6d4] border-[#d6c6a8] text-[#554229]"),U(2),bt(t.isComplete?"Lesson Complete \u2713 \u2014 ":"Elder Lesson: "),U(),ke(" ",t.questHint," ")}}function sR(n,e){if(n&1&&(O(0,"blockquote",8),W(1),F()),n&2){let t=me();U(),ke(" \u201C",t.wisdomQuote,"\u201D ")}}function oR(n,e){if(n&1){let t=Et();O(0,"div",9)(1,"button",12),et("click",function(){mt(t);let r=me(),s=me();return gt(s.state.toggleToddlerWalk(r.actionType==="start-walk"))}),W(2),F()()}if(n&2){let t=me();U(2),ke(" ",t.actionLabel," ")}}function aR(n,e){if(n&1){let t=Et();O(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"h2",3),W(5),F(),O(6,"p",4),W(7),F()(),O(8,"button",5),et("click",function(){mt(t);let r=me();return gt(r.state.closePanels())}),W(9," Close "),F()(),O(10,"div",6),Nt(11,iR,2,1,"p",null,Vi),F(),tt(13,rR,4,4,"div",7)(14,sR,2,1,"blockquote",8)(15,oR,3,1,"div",9),F()()}if(n&2){let t=e;U(5),bt(t.speakerName),U(2),bt(t.speakerTitle),U(4),Pt(t.lines),U(2),Ee(t.questHint?13:-1),U(),Ee(t.wisdomQuote?14:-1),U(),Ee(t.actionType==="start-walk"||t.actionType==="end-walk"?15:-1)}}var ud=class n{state=Ze(Qn);static \u0275fac=function(t){return new(t||n)};static \u0275cmp=$n({type:n,selectors:[["app-dialogue-box"]],decls:1,vars:1,consts:[[1,"fixed","inset-x-0","bottom-5","z-30","flex","justify-center","px-4","pointer-events-none"],[1,"pointer-events-auto","parchment-panel","max-w-xl","w-full","p-5","sm:p-6"],[1,"flex","items-start","justify-between","gap-4"],[1,"font-display","text-xl","font-bold","text-[#22442c]"],[1,"font-mono","text-xs","text-[#6b5a45]"],["type","button",1,"text-xs","font-medium","px-2.5","py-1","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-[#2c241b]","transition-colors",3,"click"],[1,"mt-3.5","space-y-2.5","text-sm","leading-relaxed","text-[#362c22]"],[1,"mt-4","px-3.5","py-2.5","rounded-xl","text-xs","border",3,"class"],[1,"mt-3","pt-3","border-t","border-[#e0d4be]","italic","text-xs","text-[#5d4f3d]"],[1,"mt-4","flex","justify-end"],[1,"mt-4","px-3.5","py-2.5","rounded-xl","text-xs","border"],[1,"font-semibold"],["type","button",1,"px-4","py-2","rounded-xl","bg-[#22442c]","text-[#f6f1e7]","text-xs","font-semibold","hover:bg-[#2e5a3b]","transition-colors",3,"click"]],template:function(t,i){if(t&1&&tt(0,aR,16,5,"div",0),t&2){let r;Ee((r=i.state.activeDialogue())?0:-1,r)}},dependencies:[An],encapsulation:2})};var lR=(n,e)=>e.id,cR=(n,e)=>e.uid,uR=(n,e)=>e.label;function dR(n,e){if(n&1){let t=Et();O(0,"button",21),et("click",function(){mt(t);let r=me(),s=me();return gt(s.state.foragePlot(r.id))}),W(1," Honorable Harvest "),F()}}function fR(n,e){n&1&&(O(0,"p",15),W(1,"Open soil waiting for its first guild members."),F())}function hR(n,e){if(n&1&&(O(0,"span",22),be(1,"span",23),O(2,"span",24),W(3),F(),O(4,"span",25),W(5),F()()),n&2){let t=e.$implicit,i=me(3);U(),Vr("background-color",i.speciesMap[t.speciesId].accentColor),U(2),bt(i.speciesMap[t.speciesId].name),U(2),ke("",t.health,"%")}}function pR(n,e){if(n&1&&(O(0,"div",16),Nt(1,hR,6,4,"span",22,cR),F()),n&2){let t=me();U(),Pt(t.plants)}}function mR(n,e){if(n&1&&(O(0,"p",27),W(1),F()),n&2){let t=e.$implicit;U(),ke("\u2022 ",t.label,"")}}function gR(n,e){if(n&1&&(O(0,"div",17)(1,"div",26),W(2," Active Guild Synergies "),F(),Nt(3,mR,2,1,"p",27,uR),F()),n&2){let t=me(2);U(3),Pt(t.plotSynergies())}}function yR(n,e){if(n&1){let t=Et();Hr(0),O(1,"button",28),et("click",function(){let r=mt(t).$implicit,s=me(),o=me();return gt(o.state.plantSpecies(s.id,r.id))}),O(2,"div",29)(3,"span",30),W(4),F(),O(5,"span",31),W(6),F()(),O(7,"p",32),W(8),F(),O(9,"p",33),W(10),F()()}if(n&2){let t=e.$implicit,i=me(),r=me(),s=r.isPlanted(i,t.id);U(),rn(s?"bg-[#ebe3d3]/60 border-[#ded3be] opacity-55 cursor-not-allowed":"bg-white/80 border-[#d6c9b2] hover:border-[#3f6a45] hover:bg-white"),Hh("disabled",s),U(3),bt(t.name),U(2),dr(" L",t.layerOrder," \xB7 ",r.layerMeta[t.layer].label," "),U(2),bt(t.shortTip),U(2),ke(" ",r.getSuitabilityHint(i,t)," ")}}function vR(n,e){if(n&1){let t=Et();O(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"p",3),W(5," Garden Patch "),F(),O(6,"h2",4),W(7),F()(),O(8,"button",5),et("click",function(){mt(t);let r=me();return gt(r.state.closePanels())}),W(9," Close "),F()(),O(10,"div",6)(11,"div",7)(12,"div",8),W(13,"Sunlight"),F(),O(14,"div",9),W(15),F()(),O(16,"div",7)(17,"div",8),W(18,"Nitrogen"),F(),O(19,"div",10),W(20),F()(),O(21,"div",7)(22,"div",8),W(23,"Moisture"),F(),O(24,"div",11),W(25),F()()(),O(26,"div")(27,"div",12)(28,"h3",13),W(29),F(),tt(30,dR,2,0,"button",14),F(),tt(31,fR,2,0,"p",15)(32,pR,3,0,"div",16),F(),tt(33,gR,5,0,"div",17),O(34,"div")(35,"h3",18),W(36," Plant a Guild Neighbor "),F(),O(37,"div",19),Nt(38,yR,11,8,"button",20,lR),F()()()()}if(n&2){let t=e,i=me();U(7),bt(t.label),U(8),ke("",t.sunlight,"%"),U(5),ke("",t.nitrogen,"%"),U(5),ke("",t.moisture,"%"),U(4),ke(" Growing Here (",t.plants.length,") "),U(),Ee(i.hasRipePlants()?30:-1),U(),Ee(t.plants.length===0?31:32),U(2),Ee(i.plotSynergies().length>0?33:-1),U(5),Pt(i.speciesList)}}var dd=class n{state=Ze(Qn);speciesList=nr;speciesMap=It;layerMeta=po;hasRipePlants=mn(()=>{let e=this.state.selectedPlot(),t=this.state.snapshot()?.season;return!e||!t?!1:e.plants.some(i=>It[i.speciesId].harvestSeasons.includes(t)&&!i.harvestedThisSeason)});plotSynergies=mn(()=>{let e=this.state.selectedPlot(),t=this.state.snapshot();return!e||!t?[]:t.synergies.filter(i=>i.fromPlotId===e.id)});isPlanted(e,t){return e.plants.some(i=>i.speciesId===t)}getSuitabilityHint(e,t){return t.sunPreference==="shade"?e.sunlight<=65?"\u2713 Loves this cool dappled shade!":"Tip: prefers shadier ground under tall trees.":t.nitrogenBoost>0&&e.plants.some(i=>It[i.speciesId].layer==="canopy")?"\u2713 Will feed nitrogen to the canopy tree here!":t.mineralBoost>0&&e.plants.some(i=>It[i.speciesId].layer==="canopy")?"\u2713 Will mine deep minerals for this guild!":t.pollinatorBoost>=20?"\u2713 Summons bees to boost fruit & berry yields.":`Harvests in: ${t.harvestSeasons.join(", ")}`}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=$n({type:n,selectors:[["app-planting-menu"]],decls:1,vars:1,consts:[[1,"fixed","right-4","top-20","bottom-5","z-30","w-[calc(100vw-2rem)]","max-w-sm","pointer-events-none","flex","flex-col","justify-end","sm:justify-start"],[1,"pointer-events-auto","parchment-panel","p-5","max-h-full","overflow-y-auto","flex","flex-col","gap-4"],[1,"flex","items-start","justify-between","gap-2"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#3f6a45]","font-semibold"],[1,"font-display","text-xl","font-bold","text-[#22442c]"],["type","button",1,"text-xs","font-medium","px-2.5","py-1","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-[#2c241b]",3,"click"],[1,"grid","grid-cols-3","gap-2","text-center"],[1,"rounded-xl","bg-[#efe7d8]","p-2","border","border-[#dfd2bc]"],[1,"text-[10px]","font-mono","uppercase","text-[#6b5a45]"],[1,"font-mono","font-semibold","text-sm","text-[#a66d1b]"],[1,"font-mono","font-semibold","text-sm","text-[#2c703c]"],[1,"font-mono","font-semibold","text-sm","text-[#266b8c]"],[1,"flex","items-center","justify-between","mb-2"],[1,"text-xs","font-mono","uppercase","tracking-wider","text-[#5c4e3c]","font-semibold"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#9d3f58]","text-[#f6f1e7]","text-xs","font-semibold","hover:opacity-90","transition-opacity"],[1,"text-xs","text-[#6b5a45]","italic"],[1,"flex","flex-wrap","gap-1.5"],[1,"rounded-xl","bg-[#e3f2e6]","border","border-[#a8d5b3]","p-3","space-y-1"],[1,"text-xs","font-mono","uppercase","tracking-wider","text-[#5c4e3c]","font-semibold","mb-2"],[1,"space-y-2"],["type","button",1,"w-full","text-left","p-2.5","rounded-xl","border","transition-colors",3,"disabled","class"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#9d3f58]","text-[#f6f1e7]","text-xs","font-semibold","hover:opacity-90","transition-opacity",3,"click"],[1,"inline-flex","items-center","gap-1.5","px-2.5","py-1","rounded-lg","bg-white/80","border","border-[#d6c9b2]","text-xs"],[1,"w-2","h-2","rounded-full"],[1,"font-medium"],[1,"font-mono","text-[10px]","text-[#5c4e3c]"],[1,"text-[10px]","font-mono","uppercase","tracking-wider","text-[#1f512b]","font-semibold"],[1,"text-xs","text-[#244c2d]"],["type","button",1,"w-full","text-left","p-2.5","rounded-xl","border","transition-colors",3,"click","disabled"],[1,"flex","items-center","justify-between","gap-2"],[1,"font-semibold","text-xs","text-[#22442c]"],[1,"font-mono","text-[10px]","px-1.5","py-0.5","rounded","bg-[#efe7d8]","text-[#5c4e3c]"],[1,"text-[11px]","text-[#5d4f3d]","mt-1","leading-snug"],[1,"text-[10px]","font-mono","text-[#3f6a45]","mt-1"]],template:function(t,i){if(t&1&&tt(0,vR,40,8,"div",0),t&2){let r;Ee((r=i.state.selectedPlot())?0:-1,r)}},dependencies:[An],encapsulation:2})};var _R=(n,e)=>e.order,mx=(n,e)=>e.id;function xR(n,e){if(n&1&&(Hr(0),O(1,"div",16)(2,"div",17),W(3),F(),O(4,"div",18),W(5),F(),O(6,"p",19),W(7),F(),O(8,"div",20),W(9),F()()),n&2){let t=e.$implicit,i=me(),r=t.id==="rowan"&&i.quests.rowanGuildComplete||t.id==="maren"&&i.quests.marenHarvestComplete||t.id==="taro"&&i.quests.taroShadeComplete;U(),rn(r?"bg-[#e3f2e6] border-[#9fd1aa] text-[#1f512b]":"bg-white/75 border-[#d6c9b2] text-[#362c22]"),U(2),bt(t.name),U(2),bt(t.questTitle),U(2),bt(t.questObjective),U(2),ke(" ",r?"\u2713 Completed":"In Progress"," ")}}function MR(n,e){if(n&1&&(O(0,"div")(1,"h3",11),W(2,"Elder Mentorship"),F(),O(3,"div",14),Nt(4,xR,10,6,"div",15,mx),F()()),n&2){let t=me(2);U(4),Pt(t.elders)}}function ER(n,e){if(n&1&&(O(0,"div",10)(1,"div",21),W(2),F(),O(3,"p",22),W(4),F()()),n&2){let t=e.$implicit;U(2),dr(" Layer ",t.order," \xB7 ",t.label," "),U(2),bt(t.description)}}function bR(n,e){if(n&1&&(O(0,"div",13)(1,"div",23)(2,"span",24),W(3),F(),O(4,"span",25),W(5),F()(),O(6,"div",26),W(7),F(),O(8,"p",27),W(9),F()()),n&2){let t=e.$implicit;U(3),bt(t.name),U(2),bt(t.roleLabel),U(2),bt(t.scientificName),U(2),bt(t.fieldNote)}}function SR(n,e){if(n&1){let t=Et();O(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"p",3),W(5," Permaculture Field Journal "),F(),O(6,"h2",4),W(7," Notes from the Lost Gardens "),F()(),O(8,"button",5),et("click",function(){mt(t);let r=me();return gt(r.state.closePanels())}),W(9," Close "),F()(),O(10,"div",6),tt(11,MR,6,0,"div"),O(12,"div")(13,"h3",7),W(14," The 7 Layers of a Food Forest "),F(),O(15,"p",8),W(16," Instead of flat rows of a single crop, a food forest mimics a natural woodland\u2014stacking edible and helpful plants vertically so sunlight, water, and nutrients are shared. "),F(),O(17,"div",9),Nt(18,ER,5,3,"div",10,_R),F()(),O(20,"div")(21,"h3",11),W(22," Forest Neighbors Almanac "),F(),O(23,"div",12),Nt(24,bR,10,4,"div",13,mx),F()()()()()}if(n&2){let t,i=me();U(11),Ee((t=i.state.snapshot())?11:-1,t),U(7),Pt(i.layers),U(6),Pt(i.speciesList)}}var fd=class n{state=Ze(Qn);speciesList=nr;elders=hs;layers=Object.values(po).sort((e,t)=>e.order-t.order);static \u0275fac=function(t){return new(t||n)};static \u0275cmp=$n({type:n,selectors:[["app-field-journal"]],decls:1,vars:1,consts:[[1,"fixed","inset-0","z-40","bg-[#121f16]/60","backdrop-blur-sm","flex","items-center","justify-center","p-4"],[1,"parchment-panel","max-w-3xl","w-full","max-h-[85vh]","flex","flex-col","overflow-hidden"],[1,"p-5","sm:p-6","border-b","border-[#dfd2bc]","flex","items-center","justify-between","gap-4"],[1,"font-mono","text-[10px]","uppercase","tracking-widest","text-[#3f6a45]","font-semibold"],[1,"font-display","text-2xl","font-bold","text-[#22442c]"],["type","button",1,"px-3","py-1.5","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-xs","font-semibold","text-[#2c241b]",3,"click"],[1,"p-5","sm:p-6","overflow-y-auto","space-y-6"],[1,"font-display","text-lg","font-bold","text-[#22442c]","mb-2"],[1,"text-xs","text-[#5d4f3d]","mb-3"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-2.5"],[1,"rounded-xl","bg-[#efe7d8]","border","border-[#dfd2bc]","p-3"],[1,"font-display","text-lg","font-bold","text-[#22442c]","mb-3"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-3"],[1,"rounded-xl","bg-white/80","border","border-[#d6c9b2]","p-3.5"],[1,"grid","grid-cols-1","sm:grid-cols-3","gap-3"],[1,"rounded-xl","p-3.5","border","text-xs",3,"class"],[1,"rounded-xl","p-3.5","border","text-xs"],[1,"font-semibold","text-sm"],[1,"font-mono","text-[10px]","opacity-80","mb-1.5"],[1,"leading-snug"],[1,"mt-2","font-mono","text-[10px]","font-semibold"],[1,"font-mono","text-[11px]","font-semibold","text-[#22442c]"],[1,"text-xs","text-[#4f4334]","mt-1"],[1,"flex","items-center","justify-between","gap-2"],[1,"font-display","font-bold","text-sm","text-[#22442c]"],[1,"font-mono","text-[10px]","text-[#3f6a45]"],[1,"italic","text-[11px]","text-[#7a6852]"],[1,"text-xs","text-[#362c22]","mt-2","leading-relaxed"]],template:function(t,i){t&1&&tt(0,SR,26,1,"div",0),t&2&&Ee(i.state.journalOpen()?0:-1)},dependencies:[An],encapsulation:2})};var wR=()=>[358,392,438,474],TR=()=>[365,150],CR=()=>[410,110],DR=()=>[455,148],IR=()=>[390,170],AR=()=>[440,175],RR=(n,e,t,i,r)=>[n,e,t,i,r],NR=()=>[360,162],PR=()=>[408,125],LR=()=>[462,162],FR=()=>[392,182],OR=()=>[442,180],kR=()=>[425,148],UR=(n,e,t,i,r,s)=>[n,e,t,i,r,s],BR=()=>[434,316],VR=()=>[404,284],HR=()=>[426,246],zR=()=>[416,210],gx=(n,e,t,i)=>[n,e,t,i],GR=()=>[168,244],WR=()=>[198,225],jR=()=>[212,248],yx=(n,e,t)=>[n,e,t],$R=()=>[554,314],qR=()=>[580,290],XR=()=>[606,312],YR=()=>[572,320],ZR=()=>[554,312],JR=()=>[580,286],QR=()=>[605,310],KR=()=>[492,500,508,516,524],e2=()=>[345,372,400,428,456,480],t2=()=>[242,256,270],vx=(n,e)=>e.id;function n2(n,e){if(n&1){let t=Et();O(0,"button",89),et("click",function(){let r=mt(t).$implicit,s=me();return gt(s.season.set(r))}),W(1),F()}if(n&2){let t=e.$implicit,i=me();rn(i.season()===t?"bg-[#22442c] text-[#f6f1e7] shadow-sm":"text-[#4e4131] hover:bg-[#d5c8b0]"),U(),ke(" ",t," ")}}function i2(n,e){n&1&&(je(),be(0,"ellipse",55))}function r2(n,e){n&1&&(je(),O(0,"g",90),be(1,"path",91)(2,"path",92)(3,"path",93)(4,"path",94),F(),O(5,"text",95),W(6," MYCELIAL NETWORK \xB7 SHARING NUTRIENTS & WATER UNDERGROUND "),F())}function s2(n,e){n&1&&(je(),O(0,"g",56),be(1,"path",96)(2,"path",97)(3,"path",98)(4,"path",99)(5,"path",100),F())}function o2(n,e){n&1&&(je(),be(0,"circle",104),O(1,"text",105),W(2," Mineral Taproot "),F())}function a2(n,e){if(n&1&&(je(),O(0,"g",57),be(1,"path",101)(2,"path",102)(3,"path",103),tt(4,o2,3,0),F()),n&2){let t=me();U(4),Ee(t.showSynergies()?4:-1)}}function l2(n,e){if(n&1&&(je(),be(0,"path",107)(1,"circle",108)(2,"circle",109)),n&2){let t=e.$implicit;$e("d","M"+t+" 348 Q"+(t-4)+" 370 "+(t+3)+" 388"),U(),$e("cx",t+1),U(),$e("cx",t-3)}}function c2(n,e){n&1&&(je(),O(0,"text",106),W(1," N\u2082 Nodules "),F())}function u2(n,e){if(n&1&&(je(),O(0,"g",57),Nt(1,l2,3,3,null,null,Ls),tt(3,c2,2,0,":svg:text",106),F()),n&2){let t=me();U(),Pt(_t(1,wR)),U(2),Ee(t.showSynergies()?3:-1)}}function d2(n,e){n&1&&(je(),be(0,"path",58))}function f2(n,e){n&1&&(je(),be(0,"path",59))}function h2(n,e){n&1&&(je(),O(0,"g",57),be(1,"ellipse",110)(2,"ellipse",111),F())}function p2(n,e){if(n&1&&(je(),be(0,"circle",118)),n&2){let t=e.$implicit;$e("cx",t[0])("cy",t[1])}}function m2(n,e){n&1&&Nt(0,p2,1,2,":svg:circle",118,Vi),n&2&&Pt(Yy(5,RR,_t(0,TR),_t(1,CR),_t(2,DR),_t(3,IR),_t(4,AR)))}function g2(n,e){if(n&1&&(je(),be(0,"circle",119)(1,"circle",120)),n&2){let t=e.$implicit;$e("cx",t[0])("cy",t[1]),U(),$e("cx",t[0]-2)("cy",t[1]-2)}}function y2(n,e){n&1&&Nt(0,g2,2,4,null,null,Vi),n&2&&Pt(Zy(6,UR,_t(0,NR),_t(1,PR),_t(2,LR),_t(3,FR),_t(4,OR),_t(5,kR)))}function v2(n,e){if(n&1){let t=Et();je(),O(0,"g",112),et("click",function(){mt(t);let r=me();return gt(r.inspectSpecies("apple"))}),be(1,"path",113)(2,"circle",114)(3,"circle",115)(4,"circle",116)(5,"circle",117),tt(6,m2,2,11)(7,y2,2,13),F()}if(n&2){let t=me();U(2),$e("fill",t.foliageColor("apple",0)),U(),$e("fill",t.foliageColor("apple",1)),U(),$e("fill",t.foliageColor("apple",2)),U(),$e("fill",t.foliageColor("apple",0)),U(),Ee(t.season()==="spring"?6:-1),U(),Ee(t.season()==="autumn"?7:-1)}}function _2(n,e){if(n&1&&(je(),be(0,"circle",122)),n&2){let t=e.$implicit;$e("cx",t[0])("cy",t[1])}}function x2(n,e){n&1&&Nt(0,_2,1,2,":svg:circle",122,Vi),n&2&&Pt(Wh(4,gx,_t(0,BR),_t(1,VR),_t(2,HR),_t(3,zR)))}function M2(n,e){if(n&1){let t=Et();je(),O(0,"g",112),et("click",function(){mt(t);let r=me();return gt(r.inspectSpecies("runner_bean"))}),be(1,"path",121),tt(2,x2,2,9),F()}if(n&2){let t=me();U(2),Ee(t.season()!=="winter"?2:-1)}}function E2(n,e){if(n&1&&(je(),be(0,"circle",127)),n&2){let t=e.$implicit;$e("cx",t[0])("cy",t[1])}}function b2(n,e){n&1&&Nt(0,E2,1,2,":svg:circle",127,Vi),n&2&&Pt(Gh(3,yx,_t(0,GR),_t(1,WR),_t(2,jR)))}function S2(n,e){if(n&1){let t=Et();je(),O(0,"g",112),et("click",function(){mt(t);let r=me();return gt(r.inspectSpecies("hazelnut"))}),be(1,"path",123)(2,"circle",124)(3,"circle",125)(4,"circle",126),tt(5,b2,2,7),F()}if(n&2){let t=me();U(2),$e("fill",t.foliageColor("hazelnut",0)),U(),$e("fill",t.foliageColor("hazelnut",1)),U(),$e("fill",t.foliageColor("hazelnut",2)),U(),Ee(t.season()==="autumn"?5:-1)}}function w2(n,e){if(n&1&&(je(),be(0,"circle",131)),n&2){let t=e.$implicit;$e("cx",t[0])("cy",t[1])}}function T2(n,e){n&1&&Nt(0,w2,1,2,":svg:circle",131,Vi),n&2&&Pt(Wh(4,gx,_t(0,$R),_t(1,qR),_t(2,XR),_t(3,YR)))}function C2(n,e){if(n&1&&(je(),be(0,"circle",132)),n&2){let t=e.$implicit;$e("cx",t[0])("cy",t[1])}}function D2(n,e){n&1&&Nt(0,C2,1,2,":svg:circle",132,Vi),n&2&&Pt(Gh(3,yx,_t(0,ZR),_t(1,JR),_t(2,QR)))}function I2(n,e){if(n&1){let t=Et();je(),O(0,"g",112),et("click",function(){mt(t);let r=me();return gt(r.inspectSpecies("elderberry"))}),be(1,"circle",128)(2,"circle",129)(3,"circle",130),tt(4,T2,2,9)(5,D2,2,7),F()}if(n&2){let t=me();U(),$e("fill",t.foliageColor("elderberry",0)),U(),$e("fill",t.foliageColor("elderberry",1)),U(),$e("fill",t.foliageColor("elderberry",2)),U(),Ee(t.season()==="summer"||t.season()==="autumn"?4:-1),U(),Ee(t.season()==="spring"?5:-1)}}function A2(n,e){n&1&&(je(),be(0,"circle",136)(1,"circle",137))}function R2(n,e){if(n&1){let t=Et();je(),O(0,"g",112),et("click",function(){mt(t);let r=me();return gt(r.inspectSpecies("comfrey"))}),be(1,"ellipse",133)(2,"ellipse",134)(3,"ellipse",135),tt(4,A2,2,0),F()}if(n&2){let t=me();U(4),Ee(t.season()!=="winter"?4:-1)}}function N2(n,e){if(n&1&&(je(),be(0,"line",143)(1,"ellipse",144)),n&2){let t=e.$implicit;$e("x1",t)("x2",t),U(),$e("cx",t)}}function P2(n,e){n&1&&(Nt(0,N2,2,3,null,null,Ls),je(),O(2,"g",139),be(3,"ellipse",140)(4,"line",141)(5,"ellipse",142),F()),n&2&&Pt(_t(0,KR))}function L2(n,e){if(n&1){let t=Et();je(),O(0,"g",112),et("click",function(){mt(t);let r=me();return gt(r.inspectSpecies("lavender"))}),be(1,"ellipse",138),tt(2,P2,6,1),F()}if(n&2){let t=me();U(2),Ee(t.season()!=="winter"?2:-1)}}function F2(n,e){if(n&1&&(je(),be(0,"circle",146)),n&2){let t=me().$implicit;$e("cx",t+3)}}function O2(n,e){if(n&1&&(je(),be(0,"ellipse",145),tt(1,F2,1,1,":svg:circle",146)),n&2){let t=e.$implicit,i=me(2);$e("cx",t),U(),Ee(i.season()!=="winter"?1:-1)}}function k2(n,e){if(n&1){let t=Et();je(),O(0,"g",112),et("click",function(){mt(t);let r=me();return gt(r.inspectSpecies("clover"))}),Nt(1,O2,2,2,null,null,Ls),F()}n&2&&(U(),Pt(_t(0,e2)))}function U2(n,e){if(n&1&&(je(),be(0,"circle",148)),n&2){let t=me().$implicit;$e("cx",t)}}function B2(n,e){if(n&1&&(je(),be(0,"path",147),tt(1,U2,1,1,":svg:circle",148)),n&2){let t=e.$implicit,i=me(2);$e("d","M"+t+" 348 Q"+(t-8)+" 322 "+(t-2)+" 312 Q"+(t+8)+" 324 "+t+" 348 Z"),U(),Ee(i.season()==="spring"?1:-1)}}function V2(n,e){if(n&1){let t=Et();je(),O(0,"g",112),et("click",function(){mt(t);let r=me();return gt(r.inspectSpecies("wild_garlic"))}),Nt(1,B2,2,2,null,null,Ls),F()}n&2&&(U(),Pt(_t(0,t2)))}function H2(n,e){n&1&&(je(),be(0,"path",149))}function z2(n,e){n&1&&(je(),be(0,"path",150))}function G2(n,e){n&1&&(je(),be(0,"path",151))}function W2(n,e){n&1&&(je(),be(0,"path",152))}function j2(n,e){if(n&1&&(je(),O(0,"g",63),tt(1,H2,1,0,":svg:path",149)(2,z2,1,0,":svg:path",150)(3,G2,1,0,":svg:path",151)(4,W2,1,0,":svg:path",152),F()),n&2){let t=me();U(),Ee(t.hasSpecies("clover")&&t.hasSpecies("apple")?1:-1),U(),Ee(t.hasSpecies("comfrey")&&t.hasSpecies("apple")?2:-1),U(),Ee(t.hasSpecies("lavender")&&(t.hasSpecies("apple")||t.hasSpecies("elderberry"))?3:-1),U(),Ee(t.hasSpecies("hazelnut")&&t.hasSpecies("wild_garlic")?4:-1)}}function $2(n,e){n&1&&(je(),O(0,"g"),be(1,"rect",153),O(2,"text",154),W(3," A Bare Suburban Lawn "),F(),O(4,"text",155),W(5," Click botanical cards below to pop up a living 7-layer food forest! "),F()())}function q2(n,e){if(n&1){let t=Et();O(0,"button",168),et("click",function(){let r=mt(t).$implicit,s=me(2);return gt(s.activeTab.set(r.id))}),W(1),F()}if(n&2){let t=e.$implicit,i=me(2);rn(i.activeTab()===t.id?"bg-white text-[#1f3b26] shadow-sm":"text-[#5b4d3c] hover:text-[#1f3b26]"),U(),ke(" ",t.label," ")}}function X2(n,e){if(n&1&&(O(0,"div",164)(1,"p"),W(2),F(),O(3,"div",169)(4,"div",170)(5,"span",171),W(6,"Sun Needs"),F(),O(7,"span",172),W(8),F()(),O(9,"div",170)(10,"span",171),W(11,"Harvest"),F(),O(12,"span",172),W(13),F()()()()),n&2){let t=me();U(2),bt(t.fieldNote),U(6),ke("",t.sunPreference," Sun"),U(5),bt(t.harvestSeasons.join(", "))}}function Y2(n,e){if(n&1&&(O(0,"div",165)(1,"p",173),W(2," Every plant contributes invisibly below the soil line\u2014trading sugars, water, and minerals through roots and friendly fungi. "),F(),O(3,"div",174)(4,"div",175)(5,"span"),W(6,"Nitrogen Fixation"),F(),O(7,"span",176),W(8),F()(),O(9,"div",175)(10,"span"),W(11,"Deep Mineral Mining"),F(),O(12,"span",177),W(13),F()(),O(14,"div",175)(15,"span"),W(16,"Moisture Retention"),F(),O(17,"span",178),W(18),F()(),O(19,"div",175)(20,"span"),W(21,"Pollinator Magnetism"),F(),O(22,"span",179),W(23),F()()()()),n&2){let t=me();U(8),ke("+",t.nitrogenBoost,""),U(5),ke("+",t.mineralBoost,""),U(5),ke("+",t.moistureRetention,""),U(5),ke("+",t.pollinatorBoost,"")}}function Z2(n,e){if(n&1&&(O(0,"div",166)(1,"div",180)(2,"span",181),W(3," On a Walk with Pip & Milo "),F(),O(4,"p",182),W(5),F(),O(6,"p",183),W(7),F()(),O(8,"p",184),W(9," In a living village, children learn ecological relationships not from textbooks, but by walking the garden with elders and younger kin. "),F()()),n&2){let t=me();U(5),ke("\u201C",t.toddlerQuestion,"\u201D"),U(2),ke("\u201C",t.toddlerAnswer,"\u201D")}}function J2(n,e){if(n&1){let t=Et();O(0,"div",83)(1,"div",156)(2,"div",157)(3,"div")(4,"span",158),W(5),F(),O(6,"h2",159),W(7),F(),O(8,"p",160),W(9),F()(),be(10,"span",161),F(),O(11,"div",162),Nt(12,q2,2,3,"button",163,vx),F(),tt(14,X2,14,3,"div",164)(15,Y2,24,4,"div",165)(16,Z2,10,2,"div",166),F(),O(17,"button",167),et("click",function(){let r=mt(t),s=me();return gt(s.toggleSpecies(r.id))}),W(18),F()()}if(n&2){let t=e,i=me();U(5),dr(" Layer ",t.layerOrder," \xB7 ",i.layerMeta[t.layer].label," "),U(2),ke(" ",t.name," "),U(2),dr("",t.scientificName," \xB7 ",t.roleLabel,""),U(),Vr("background-color",t.accentColor),U(2),Pt(i.detailTabs),U(2),Ee(i.activeTab()==="above"?14:-1),U(),Ee(i.activeTab()==="below"?15:-1),U(),Ee(i.activeTab()==="story"?16:-1),U(),rn(i.hasSpecies(t.id)?"bg-[#e6ddd0] text-[#4b3e30] hover:bg-[#dad0c0]":"bg-[#22442c] text-[#f6f1e7] hover:bg-[#2d5a3b]"),U(),ke(" ",i.hasSpecies(t.id)?"Remove from Pop-Up Page":"Pop Up into Food Forest"," ")}}function Q2(n,e){if(n&1){let t=Et();Hr(0)(1),O(2,"button",185),et("click",function(){let r=mt(t).$implicit,s=me();return gt(s.onCardClick(r.id))}),O(3,"div",186)(4,"span",187),W(5),F(),be(6,"span",188),F(),O(7,"div")(8,"div",189),W(9),F(),O(10,"div",190),W(11),F()(),O(12,"div",191),W(13),F()()}if(n&2){let t=e.$implicit,i=me(),r=i.hasSpecies(t.id),s=i.selectedSpeciesId()===t.id;U(2),rn(s?"bg-white border-[#22442c] ring-2 ring-[#6ac9a2] -translate-y-1 shadow-md":r?"bg-[#f6f1e7] border-[#4e8559] shadow-sm hover:-translate-y-0.5":"bg-[#f6f1e7]/70 border-[#d6c9b2] hover:bg-white hover:-translate-y-0.5"),U(3),ke("L",t.layerOrder,""),U(),Vr("background-color",r?t.accentColor:"#cfc4b2"),U(3),ke(" ",t.name," "),U(2),ke(" ",t.roleLabel," "),U(),rn(r?"text-[#28683a]":"text-[#8c7b65]"),U(),ke(" ",r?"\u2713 Planted":"+ Add"," ")}}var hd=class n{speciesList=nr;layerMeta=po;seasons=["spring","summer","autumn","winter"];detailTabs=[{id:"above",label:"Above"},{id:"below",label:"Roots"},{id:"story",label:"Story"}];season=nn("spring");showSynergies=nn(!0);plantedIds=nn(["apple","clover","comfrey","lavender"]);selectedSpeciesId=nn("apple");activeTab=nn("above");pointerX=nn(0);pointerY=nn(0);selectedSpecies=mn(()=>It[this.selectedSpeciesId()]??nr[0]);activeLayerCount=mn(()=>new Set(this.plantedIds().map(t=>It[t]?.layer).filter(Boolean)).size);synergyCount=mn(()=>{let e=new Set(this.plantedIds()),t=0;return e.has("clover")&&e.has("apple")&&t++,e.has("comfrey")&&e.has("apple")&&t++,e.has("lavender")&&(e.has("apple")||e.has("elderberry"))&&t++,e.has("hazelnut")&&e.has("wild_garlic")&&t++,e.has("runner_bean")&&e.has("apple")&&t++,e.size>=3&&t++,t});soilVitality=mn(()=>{let e=this.plantedIds().length;return e===0?22:Math.min(100,35+e*7+this.synergyCount()*5)});stageTransform=mn(()=>{let e=this.pointerY()*-3.5,t=this.pointerX()*4.5;return`rotateX(${e.toFixed(2)}deg) rotateY(${t.toFixed(2)}deg)`});skyColors=mn(()=>({spring:{top:"#8ecae6",bottom:"#e9f5db"},summer:{top:"#6cb8e6",bottom:"#d9f0ff"},autumn:{top:"#d99b66",bottom:"#f7e1b5"},winter:{top:"#94adc4",bottom:"#e1ebf2"}})[this.season()]);hillColors=mn(()=>({spring:{far:"#7cb584",near:"#609c64"},summer:{far:"#5c9e68",near:"#478552"},autumn:{far:"#b38b59",near:"#8c7a45"},winter:{far:"#8ea8a0",near:"#a9bfb8"}})[this.season()]);soilRichnessColors=mn(()=>this.plantedIds().length>=3?{top:"#4a3321",mid:"#5c402a"}:{top:"#7a6349",mid:"#6b533b"});turfColor=mn(()=>{let e=this.season();return e==="winter"?"#b8cbc4":e==="autumn"?"#918c44":this.plantedIds().length===0?"#9ab366":"#539448"});parallaxOffset(e){let t=this.pointerX()*-14*e,i=this.pointerY()*-6*e;return`translate(${t.toFixed(1)}, ${i.toFixed(1)})`}onStageMove(e){let i=e.currentTarget.getBoundingClientRect(),r=((e.clientX-i.left)/i.width-.5)*2,s=((e.clientY-i.top)/i.height-.5)*2;this.pointerX.set(r),this.pointerY.set(s)}resetParallax(){this.pointerX.set(0),this.pointerY.set(0)}hasSpecies(e){return this.plantedIds().includes(e)}inspectSpecies(e){this.selectedSpeciesId.set(e)}onCardClick(e){this.selectedSpeciesId.set(e),this.hasSpecies(e)||this.plantedIds.update(t=>[...t,e])}toggleSpecies(e){this.plantedIds.update(t=>t.includes(e)?t.filter(i=>i!==e):[...t,e])}resetToLawn(){this.plantedIds.set([])}plantFullGuild(){this.plantedIds.set(nr.map(e=>e.id))}foliageColor(e,t){let i=this.season();return i==="winter"?["#7b8c82","#6a7c73","#8ca095"][t%3]:i==="autumn"?e==="apple"?["#cf7b2d","#de9a35","#b86227"][t%3]:["#c49234","#ad7d2c","#d1a843"][t%3]:i==="spring"?["#5fa852","#70ba5e","#4c9445"][t%3]:["#3b8244","#4a944e","#2f6e39"][t%3]}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=$n({type:n,selectors:[["app-storybook-view"]],decls:128,vars:39,consts:[[1,"w-full","h-full","overflow-y-auto","bg-[#ece5d5]","text-[#2c241b]","pt-16","pb-10","px-4","sm:px-6"],[1,"max-w-6xl","mx-auto","space-y-5"],[1,"flex","flex-wrap","items-end","justify-between","gap-4"],[1,"font-mono","text-[11px]","uppercase","tracking-[0.2em]","text-[#3f6a45]","font-semibold"],[1,"font-display","text-2xl","sm:text-3xl","font-bold","text-[#1f3b26]"],[1,"flex","flex-wrap","items-center","gap-2"],[1,"inline-flex","items-center","rounded-xl","bg-[#e0d6c2]","p-1","border","border-[#cfc2a8]"],["type","button",1,"px-2.5","py-1","rounded-lg","text-xs","font-semibold","capitalize","transition-colors",3,"class"],["type","button",1,"px-3","py-1.5","rounded-xl","text-xs","font-semibold","border","transition-colors",3,"click"],["type","button","title","Reset to a bare suburban lawn to compare",1,"px-3","py-1.5","rounded-xl","text-xs","font-medium","bg-[#f6f1e7]","text-[#5c4a35]","border","border-[#cfc2a8]","hover:bg-white","transition-colors",3,"click"],["type","button","title","Pop up a complete 7-layer food forest guild",1,"px-3","py-1.5","rounded-xl","text-xs","font-semibold","bg-[#c77d2b]","text-white","hover:bg-[#b56f22]","transition-colors",3,"click"],[1,"grid","grid-cols-1","lg:grid-cols-12","gap-5","items-stretch"],[1,"lg:col-span-8","flex","flex-col"],[1,"storybook-stage","relative","rounded-3xl","overflow-hidden","border-2","border-[#c8b99d]","shadow-2xl","bg-[#d6e9dc]","min-h-[420px]","sm:min-h-[470px]","flex-1",3,"mousemove","mouseleave"],[1,"stage-scene","relative","w-full","h-full","min-h-[420px]","sm:min-h-[470px]"],["viewBox","0 0 900 540","preserveAspectRatio","xMidYMid slice","role","img","aria-label","2.5D Food Forest Pop-Up Cross-Section",1,"w-full","h-full","block"],["id","skyGrad","x1","0","y1","0","x2","0","y2","1"],["offset","0%"],["offset","100%"],["id","soilGrad","x1","0","y1","0","x2","0","y2","1"],["offset","42%"],["offset","100%","stop-color","#362619"],["id","sunGlow","x1","0","y1","0","x2","1","y2","1"],["offset","0%","stop-color","#fff7c2","stop-opacity","0.95"],["offset","100%","stop-color","#f7c86a","stop-opacity","0.2"],["id","paperShadow","x","-15%","y","-15%","width","130%","height","130%"],["dx","0","dy","6","stdDeviation","5","flood-color","#1b2618","flood-opacity","0.22"],["x","0","y","0","width","900","height","350","fill","url(#skyGrad)"],["cx","760","cy","84","r","56","fill","url(#sunGlow)"],["cx","760","cy","84","r","28","fill","#fff4b8"],["opacity","0.82"],["d","M110 88 Q125 65 152 72 Q170 52 198 68 Q222 65 232 88 Z","fill","#ffffff"],["d","M520 66 Q536 48 560 56 Q580 40 604 58 Q622 58 628 74 L515 74 Z","fill","#ffffff"],["d","M0 325 Q180 240 380 285 Q620 225 900 290 L900 355 L0 355 Z"],["d","M0 340 Q240 282 510 318 Q740 275 900 322 L900 360 L0 360 Z"],["transform","translate(690, 232)","filter","url(#paperShadow)"],["x","66","y","4","width","14","height","32","rx","2","fill","#8b7d6b"],["cx","76","cy","-8","r","7","fill","#ffffff","opacity","0.55"],["cx","84","cy","-22","r","10","fill","#ffffff","opacity","0.38"],["x","12","y","42","width","76","height","54","rx","4","fill","#efe3cd","stroke","#b9a789","stroke-width","2"],["x","10","y","82","width","80","height","14","rx","3","fill","#8f8c7f"],["d","M0 48 Q50 -10 100 48 Q50 56 0 48 Z","fill","#b48a4e","stroke","#7d5d30","stroke-width","2"],["d","M40 96 L40 64 Q50 56 60 64 L60 96 Z","fill","#78502e"],["cx","55","cy","80","r","2.2","fill","#e5b84b"],["x","19","y","57","width","15","height","15","rx","2","fill","#ffe08a","stroke","#6c4b2b","stroke-width","2"],["x1","26.5","y1","57","x2","26.5","y2","72","stroke","#6c4b2b","stroke-width","1.5"],["x1","19","y1","64.5","x2","34","y2","64.5","stroke","#6c4b2b","stroke-width","1.5"],["x","0","y","345","width","900","height","195","fill","url(#soilGrad)"],["d","M0 485 Q220 468 450 486 Q680 502 900 478 L900 540 L0 540 Z","fill","#473324","opacity","0.7"],["fill","#a68a64","opacity","0.35"],["cx","130","cy","498","r","4"],["cx","290","cy","512","r","5"],["cx","440","cy","494","r","3.5"],["cx","560","cy","518","r","4.5"],["cx","720","cy","502","r","4"],["cx","410","cy","374","rx","290","ry","26","fill","#42a5c5","opacity","0.22"],["stroke","#966c45","fill","none","stroke-linecap","round",1,"root-grow"],[1,"root-grow"],["d","M188 348 Q182 388 152 414 M188 348 Q198 386 226 410","stroke","#8c6742","stroke-width","3.5","fill","none",1,"root-grow"],["d","M582 348 Q572 382 548 402 M582 348 Q592 384 616 404","stroke","#7d5d40","stroke-width","3","fill","none",1,"root-grow"],["d","M0 346 Q220 338 450 346 Q680 354 900 344 L900 356 L0 356 Z"],["filter","url(#paperShadow)"],[1,"popup-plant","cursor-pointer"],["fill","none","stroke-width","2.5","stroke-linecap","round"],["transform","translate(88, 294)"],["cx","14","cy","54","rx","14","ry","4","fill","#1e2b1d","opacity","0.25"],["d","M5 50 L10 26 L18 26 L23 50 Z","fill","#2e8544"],["cx","14","cy","18","r","8","fill","#f3c8a4"],["d","M5 14 Q14 2 24 14 L29 18 L18 14 Z","fill","#246e38"],["transform","translate(124, 312)"],["d","M4 34 L7 18 L13 18 L16 34 Z","fill","#d98a3c"],["cx","10","cy","12","r","5.5","fill","#f3c8a4"],["transform","translate(144, 315)"],["d","M4 31 L7 17 L13 17 L16 31 Z","fill","#c25b6e"],["cx","10","cy","11","r","5","fill","#f3c8a4"],[1,"absolute","top-3","left-3","right-3","flex","flex-wrap","items-center","justify-between","gap-2","pointer-events-none"],[1,"pointer-events-auto","bg-[#1b2b20]/82","backdrop-blur-md","text-[#f6f1e7]","px-3.5","py-2","rounded-xl","border","border-white/15","flex","items-center","gap-4","text-xs"],[1,"text-[#a9d5b2]","font-mono","text-[10px]","uppercase","block"],[1,"font-mono","font-semibold"],[1,"h-5","w-px","bg-white/15"],[1,"font-mono","font-semibold","text-[#8ce09d]"],[1,"font-mono","font-semibold","text-[#f4c97a]"],[1,"lg:col-span-4","flex","flex-col"],[1,"parchment-panel","p-5","sm:p-6","flex-1","flex","flex-col","justify-between","gap-4"],[1,"flex","items-center","justify-between","mb-2.5"],[1,"font-display","text-lg","font-bold","text-[#1f3b26]"],[1,"font-sans","text-xs","font-normal","text-[#5f503e]"],[1,"grid","grid-cols-2","sm:grid-cols-4","lg:grid-cols-8","gap-2.5"],["type","button",1,"text-left","rounded-2xl","p-3","border","transition-all","duration-150","flex","flex-col","justify-between","gap-2",3,"class"],["type","button",1,"px-2.5","py-1","rounded-lg","text-xs","font-semibold","capitalize","transition-colors",3,"click"],["fill","none","stroke","#a8f0c6","stroke-width","2","opacity","0.72"],["d","M235 405 Q320 445 415 412",1,"synergy-arc"],["d","M415 412 Q495 452 575 405",1,"synergy-arc"],["d","M165 400 Q280 468 415 412",1,"synergy-arc"],["d","M350 418 Q440 482 520 420",1,"synergy-arc"],["x","450","y","526","text-anchor","middle","fill","#a8f0c6","font-size","11","font-family","JetBrains Mono, monospace"],["d","M415 348 Q405 385 355 418","stroke-width","5"],["d","M415 348 Q420 392 470 422","stroke-width","5"],["d","M415 348 Q414 398 410 436","stroke-width","4"],["d","M375 396 Q340 412 318 426","stroke-width","2.5"],["d","M452 404 Q488 415 512 430","stroke-width","2.5"],["d","M312 348 Q308 420 318 506","stroke","#c09be8","stroke-width","4.5","fill","none","stroke-linecap","round"],["d","M313 442 Q294 460 286 474","stroke","#c09be8","stroke-width","2","fill","none"],["d","M315 468 Q336 484 344 498","stroke","#c09be8","stroke-width","2","fill","none"],["cx","318","cy","506","r","5","fill","#d8b4fe"],["x","328","y","502","fill","#e9d5ff","font-size","10","font-family","JetBrains Mono, monospace"],["x","415","y","402","text-anchor","middle","fill","#fef08a","font-size","10","font-family","JetBrains Mono, monospace"],["stroke","#8ee3a1","stroke-width","2","fill","none"],["cy","374","r","3.5","fill","#fde047"],["cy","384","r","2.8","fill","#fde047"],["cx","255","cy","368","rx","7","ry","10","fill","#f3ebd8"],["cx","272","cy","370","rx","6","ry","9","fill","#f3ebd8"],[1,"popup-plant","cursor-pointer",3,"click"],["d","M398 348 Q404 280 402 225 L368 185 L376 178 L406 208 L422 208 L452 178 L460 185 L428 225 Q426 280 434 348 Z","fill","#6e4b30"],["cx","355","cy","165","r","56"],["cx","475","cy","168","r","54"],["cx","415","cy","128","r","68"],["cx","415","cy","176","r","52"],["r","6","fill","#ffe4ef"],["r","7.5","fill","#d93b3b"],["r","2","fill","#ff9e9e"],["d","M428 348 Q444 316 410 292 Q388 268 424 242 Q442 222 414 202","fill","none","stroke","#3f8f43","stroke-width","4","stroke-linecap","round"],["r","5","fill","#e54848"],["d","M180 348 L170 250 M188 348 L192 240 M196 348 L210 258","stroke","#6f5035","stroke-width","6","stroke-linecap","round"],["cx","162","cy","238","r","38"],["cx","212","cy","240","r","36"],["cx","188","cy","210","r","42"],["r","5","fill","#a6743c"],["cx","556","cy","312","r","34"],["cx","604","cy","310","r","32"],["cx","580","cy","284","r","36"],["r","6","fill","#4f226d"],["r","6","fill","#faf4cf"],["cx","294","cy","338","rx","22","ry","10","transform","rotate(-24 294 338)","fill","#4b8c44"],["cx","330","cy","338","rx","22","ry","10","transform","rotate(24 330 338)","fill","#3f7c3a"],["cx","312","cy","326","rx","14","ry","22","fill","#5aa150"],["cx","308","cy","306","r","4.5","fill","#9a72d4"],["cx","317","cy","309","r","4.5","fill","#885fc4"],["cx","508","cy","340","rx","26","ry","12","fill","#5e876d"],[1,"bee-float"],["cx","496","cy","284","rx","5","ry","3.5","fill","#facc15"],["x1","496","y1","280.5","x2","496","y2","287.5","stroke","#2c241b","stroke-width","1.5"],["cx","526","cy","274","rx","4.5","ry","3","fill","#facc15"],["y1","336","y2","306","stroke","#4f735c","stroke-width","2"],["cy","304","rx","3.5","ry","9","fill","#8f6ce0"],["cy","346","rx","18","ry","7","fill","#5ca84f"],["cy","339","r","3.5","fill","#fbfbf2"],["fill","#409446"],["cy","309","r","4","fill","#ffffff"],["d","M405 336 Q370 280 408 232","stroke","#57e389",1,"synergy-arc"],["d","M315 310 Q345 245 398 225","stroke","#c084fc",1,"synergy-arc"],["d","M510 296 Q485 225 445 188","stroke","#facc15",1,"synergy-arc"],["d","M214 252 Q248 274 258 310","stroke","#60a5fa",1,"synergy-arc"],["x","265","y","175","width","370","height","72","rx","16","fill","#f6f1e7","fill-opacity","0.92","stroke","#c8b99d","stroke-width","2"],["x","450","y","206","text-anchor","middle","fill","#22442c","font-size","16","font-weight","700","font-family","Fraunces, serif"],["x","450","y","229","text-anchor","middle","fill","#5a4b3a","font-size","12","font-family","Plus Jakarta Sans, sans-serif"],[1,"space-y-4"],[1,"flex","items-start","justify-between","gap-3"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","px-2","py-0.5","rounded","bg-[#e3efe5]","text-[#265c34]","font-semibold"],[1,"font-display","text-2xl","font-bold","text-[#1f3b26]","mt-1.5"],[1,"italic","text-xs","text-[#73624d]"],[1,"w-5","h-5","rounded-full","border-2","border-white","shadow","shrink-0","mt-1"],[1,"grid","grid-cols-3","gap-1","bg-[#e8dfd0]","p-1","rounded-xl","border","border-[#d6c9b2]"],["type","button",1,"py-1.5","rounded-lg","text-[11px]","font-semibold","transition-colors",3,"class"],[1,"space-y-3","text-sm","text-[#3c3226]","leading-relaxed"],[1,"space-y-2.5","text-xs","text-[#3c3226]"],[1,"space-y-3","text-sm","leading-relaxed"],["type","button",1,"w-full","py-2.5","px-4","rounded-xl","font-semibold","text-sm","transition-colors","shadow-sm",3,"click"],["type","button",1,"py-1.5","rounded-lg","text-[11px]","font-semibold","transition-colors",3,"click"],[1,"grid","grid-cols-2","gap-2","text-xs"],[1,"rounded-xl","bg-[#efe7d8]","p-2.5","border","border-[#dfd2bc]"],[1,"font-mono","text-[10px]","uppercase","text-[#6e5d47]","block"],[1,"font-semibold","capitalize"],[1,"text-sm","leading-relaxed"],[1,"space-y-1.5","pt-1"],[1,"flex","justify-between","rounded-lg","bg-[#efe7d8]","px-3","py-2"],[1,"font-mono","font-semibold","text-[#266b38]"],[1,"font-mono","font-semibold","text-[#6b429c]"],[1,"font-mono","font-semibold","text-[#236b8c]"],[1,"font-mono","font-semibold","text-[#a87018]"],[1,"rounded-xl","bg-[#efe7d8]","border","border-[#dfd2bc]","p-3.5"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#9d3f58]","font-semibold","block","mb-1"],[1,"italic","text-[#3b2f24]"],[1,"mt-2","font-medium","text-[#1f442a]"],[1,"text-xs","text-[#5d4f3d]"],["type","button",1,"text-left","rounded-2xl","p-3","border","transition-all","duration-150","flex","flex-col","justify-between","gap-2",3,"click"],[1,"flex","items-center","justify-between","gap-1"],[1,"font-mono","text-[10px]","font-semibold","text-[#3f6a45]"],[1,"w-2.5","h-2.5","rounded-full"],[1,"font-display","font-bold","text-xs","text-[#1f3b26]","leading-tight"],[1,"text-[10px]","text-[#665642]","mt-0.5","leading-tight"],[1,"font-mono","text-[10px]","font-semibold","pt-1","border-t","border-[#e5dbc8]"]],template:function(t,i){if(t&1&&(O(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"p",3),W(5," Interactive 2.5D Pop-Up Field Guide "),F(),O(6,"h1",4),W(7," Lost Gardens \u2014 Above & Below the Soil "),F()(),O(8,"div",5)(9,"div",6),Nt(10,n2,2,3,"button",7,Ls),F(),O(12,"button",8),et("click",function(){return i.showSynergies.set(!i.showSynergies())}),W(13),F(),O(14,"button",9),et("click",function(){return i.resetToLawn()}),W(15," Bare Lawn "),F(),O(16,"button",10),et("click",function(){return i.plantFullGuild()}),W(17," Full 7-Layer Guild "),F()()(),O(18,"div",11)(19,"div",12)(20,"div",13),et("mousemove",function(s){return i.onStageMove(s)})("mouseleave",function(){return i.resetParallax()}),O(21,"div",14),je(),O(22,"svg",15)(23,"defs")(24,"linearGradient",16),be(25,"stop",17)(26,"stop",18),F(),O(27,"linearGradient",19),be(28,"stop",17)(29,"stop",20)(30,"stop",21),F(),O(31,"linearGradient",22),be(32,"stop",23)(33,"stop",24),F(),O(34,"filter",25),be(35,"feDropShadow",26),F()(),be(36,"rect",27)(37,"circle",28)(38,"circle",29),O(39,"g",30),be(40,"path",31)(41,"path",32),F(),O(42,"g"),be(43,"path",33)(44,"path",34),O(45,"g",35),be(46,"rect",36)(47,"circle",37)(48,"circle",38)(49,"rect",39)(50,"rect",40)(51,"path",41)(52,"path",42)(53,"circle",43)(54,"rect",44)(55,"line",45)(56,"line",46),F()(),be(57,"rect",47)(58,"path",48),O(59,"g",49),be(60,"circle",50)(61,"circle",51)(62,"circle",52)(63,"circle",53)(64,"circle",54),F(),tt(65,i2,1,0,":svg:ellipse",55)(66,r2,7,0),O(67,"g"),tt(68,s2,6,0,":svg:g",56)(69,a2,5,1,":svg:g",57)(70,u2,4,2,":svg:g",57)(71,d2,1,0,":svg:path",58)(72,f2,1,0,":svg:path",59)(73,h2,3,0,":svg:g",57),F(),be(74,"path",60),O(75,"g",61),tt(76,v2,8,6,":svg:g",62)(77,M2,3,1,":svg:g",62)(78,S2,6,4,":svg:g",62)(79,I2,6,5,":svg:g",62)(80,R2,5,1,":svg:g",62)(81,L2,3,1,":svg:g",62)(82,k2,3,1,":svg:g",62)(83,V2,3,1,":svg:g",62)(84,j2,5,4,":svg:g",63)(85,$2,6,0,":svg:g"),F(),O(86,"g",61)(87,"g",64),be(88,"ellipse",65)(89,"path",66)(90,"circle",67)(91,"path",68),F(),O(92,"g",69),be(93,"path",70)(94,"circle",71),F(),O(95,"g",72),be(96,"path",73)(97,"circle",74),F()()(),M0(),O(98,"div",75)(99,"div",76)(100,"div")(101,"span",77),W(102,"Layers"),F(),O(103,"span",78),W(104),F()(),be(105,"div",79),O(106,"div")(107,"span",77),W(108,"Guild Links"),F(),O(109,"span",80),W(110),F()(),be(111,"div",79),O(112,"div")(113,"span",77),W(114,"Soil Life"),F(),O(115,"span",81),W(116),F()()()()()()(),O(117,"div",82),tt(118,J2,19,13,"div",83),F()(),O(119,"div")(120,"div",84)(121,"h2",85),W(122," Botanical Guild Cards "),O(123,"span",86),W(124,"\u2014 click to inspect or pop up onto the 2.5D page"),F()()(),O(125,"div",87),Nt(126,Q2,14,10,"button",88,vx),F()()()()),t&2){let r;U(10),Pt(i.seasons),U(2),rn(i.showSynergies()?"bg-[#2e6b43] text-[#f6f1e7] border-[#2e6b43]":"bg-[#f6f1e7] text-[#3a3024] border-[#cfc2a8] hover:bg-white"),U(),ke(" ",i.showSynergies()?"Synergies: On":"Synergies: Off"," "),U(8),Vr("transform",i.stageTransform()),U(4),$e("stop-color",i.skyColors().top),U(),$e("stop-color",i.skyColors().bottom),U(2),$e("stop-color",i.soilRichnessColors().top),U(),$e("stop-color",i.soilRichnessColors().mid),U(10),$e("transform",i.parallaxOffset(.35)),U(3),$e("transform",i.parallaxOffset(.55)),U(),$e("fill",i.hillColors().far),U(),$e("fill",i.hillColors().near),U(21),Ee(i.hasSpecies("clover")||i.hasSpecies("comfrey")?65:-1),U(),Ee(i.plantedIds().length>=3&&i.showSynergies()?66:-1),U(),$e("transform",i.parallaxOffset(.85)),U(),Ee(i.hasSpecies("apple")?68:-1),U(),Ee(i.hasSpecies("comfrey")?69:-1),U(),Ee(i.hasSpecies("clover")?70:-1),U(),Ee(i.hasSpecies("hazelnut")?71:-1),U(),Ee(i.hasSpecies("elderberry")?72:-1),U(),Ee(i.hasSpecies("wild_garlic")?73:-1),U(),$e("fill",i.turfColor()),U(),$e("transform",i.parallaxOffset(1)),U(),Ee(i.hasSpecies("apple")?76:-1),U(),Ee(i.hasSpecies("runner_bean")?77:-1),U(),Ee(i.hasSpecies("hazelnut")?78:-1),U(),Ee(i.hasSpecies("elderberry")?79:-1),U(),Ee(i.hasSpecies("comfrey")?80:-1),U(),Ee(i.hasSpecies("lavender")?81:-1),U(),Ee(i.hasSpecies("clover")?82:-1),U(),Ee(i.hasSpecies("wild_garlic")?83:-1),U(),Ee(i.showSynergies()?84:-1),U(),Ee(i.plantedIds().length===0?85:-1),U(),$e("transform",i.parallaxOffset(1.2)),U(18),ke("",i.activeLayerCount()," / 7"),U(6),bt(i.synergyCount()),U(6),ke("",i.soilVitality(),"%"),U(2),Ee((r=i.selectedSpecies())?118:-1,r),U(8),Pt(i.speciesList)}},dependencies:[An],styles:[".storybook-stage[_ngcontent-%COMP%]{perspective:1200px;transform-style:preserve-3d}.stage-scene[_ngcontent-%COMP%]{transform-style:preserve-3d;transition:transform .18s ease-out}@keyframes _ngcontent-%COMP%_popupSpring{0%{opacity:0;transform:perspective(600px) rotateX(-78deg) scaleY(.4)}65%{opacity:1;transform:perspective(600px) rotateX(10deg) scaleY(1.04)}to{opacity:1;transform:perspective(600px) rotateX(0) scaleY(1)}}.popup-plant[_ngcontent-%COMP%]{transform-origin:bottom center;animation:_ngcontent-%COMP%_popupSpring .56s cubic-bezier(.22,1,.36,1) forwards}@keyframes _ngcontent-%COMP%_rootGrow{0%{opacity:0;transform:scaleY(.15)}to{opacity:1;transform:scaleY(1)}}.root-grow[_ngcontent-%COMP%]{transform-origin:top center;animation:_ngcontent-%COMP%_rootGrow .52s ease-out forwards}@keyframes _ngcontent-%COMP%_floatSlow{0%,to{transform:translateY(0)}50%{transform:translateY(-6px)}}.bee-float[_ngcontent-%COMP%]{animation:_ngcontent-%COMP%_floatSlow 2.6s ease-in-out infinite}@keyframes _ngcontent-%COMP%_pulseDash{to{stroke-dashoffset:-28}}.synergy-arc[_ngcontent-%COMP%]{stroke-dasharray:7 7;animation:_ngcontent-%COMP%_pulseDash 1.4s linear infinite}"]})};var K2=["canvasHost"];function eN(n,e){n&1&&be(0,"app-storybook-view")}function tN(n,e){n&1&&(O(0,"div",7)(1,"div",12),W(2),F()()),n&2&&(U(2),ke(" ",e," "))}function nN(n,e){n&1&&(O(0,"div",8)(1,"div",13)(2,"span",14),W(3," Forest Walk "),F(),W(4),F()()),n&2&&(U(4),ke(" ",e," "))}function iN(n,e){if(n&1){let t=Et();O(0,"div",9)(1,"button",15),et("click",function(){mt(t);let r=me();return gt(r.state.triggerNearby())}),O(2,"span",16),W(3,"E"),F(),O(4,"span"),W(5),F()()()}n&2&&(U(5),bt(e.label))}function rN(n,e){n&1&&(O(0,"div",10)(1,"div",17),W(2," WASD / Click to walk \xB7 E to interact \xB7 Tab for Forest Sense \xB7 Scroll to zoom "),F()())}function sN(n,e){if(n&1){let t=Et();O(0,"div",11)(1,"div",18)(2,"p",19),W(3," 3D Food Forest Glade "),F(),O(4,"h2",20),W(5,"Explore the Village"),F(),O(6,"p",21),W(7," Walk through the sunlit clearing as a young villager, talk with the three Elders, toggle Forest Sense to see guild synergies in 3D, and lead toddlers Pip & Milo on a foraging walk. "),F(),O(8,"div",22)(9,"div",23)(10,"strong",24),W(11,"Move"),F(),W(12," WASD or Click ground "),F(),O(13,"div",23)(14,"strong",24),W(15,"Interact"),F(),W(16," Press E or click Elders/Plots "),F(),O(17,"div",23)(18,"strong",24),W(19,"Forest Sense"),F(),W(20," Press Tab to see guilds "),F()(),O(21,"div",25)(22,"button",26),et("click",function(){mt(t);let r=me();return gt(r.state.dismissWelcome())}),W(23," Enter the 3D Glade "),F()()()()}}var pd=class n{canvasHost;state=Ze(Qn);mode=nn("storybook");mounted3d=!1;setMode(e){this.mode.set(e),e==="glade3d"&&!this.mounted3d&&(this.mounted3d=!0,setTimeout(()=>{this.state.mountEngine(this.canvasHost.nativeElement)},0))}ngOnDestroy(){this.state.destroyEngine()}onKeyDown(e){this.mode()==="glade3d"&&(e.key==="Tab"?(e.preventDefault(),this.state.cycleForestSense()):e.key==="Escape"&&this.state.closePanels())}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=$n({type:n,selectors:[["app-root"]],viewQuery:function(t,i){if(t&1&&jy(K2,7),t&2){let r;$y(r=qy())&&(i.canvasHost=r.first)}},hostBindings:function(t,i){t&1&&et("keydown",function(s){return i.onKeyDown(s)},!1,iy)},decls:20,vars:12,consts:[["canvasHost",""],[1,"relative","w-screen","h-screen","overflow-hidden"],[1,"fixed","top-3","left-1/2","-translate-x-1/2","z-50"],[1,"hud-pill","p-1","flex","items-center","gap-1","shadow-xl"],["type","button",1,"px-3.5","py-1.5","rounded-lg","text-xs","font-semibold","transition-colors",3,"click"],[1,"relative","w-full","h-full"],[1,"w-full","h-full","cursor-pointer"],[1,"fixed","top-20","left-1/2","-translate-x-1/2","z-30","pointer-events-none","px-4"],[1,"fixed","left-4","bottom-20","z-20","max-w-sm","pointer-events-none"],[1,"fixed","bottom-6","left-1/2","-translate-x-1/2","z-20"],[1,"fixed","bottom-4","left-4","z-10","hidden","md:block","pointer-events-none"],[1,"fixed","inset-0","z-40","bg-[#112117]/70","backdrop-blur-sm","flex","items-center","justify-center","p-4"],[1,"hud-pill","px-4","py-2","text-xs","sm:text-sm","font-medium","text-[#f6f1e7]","text-center"],[1,"parchment-panel","px-4","py-2.5","text-xs","text-[#2c241b]"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#9d3f58]","font-semibold","block","mb-0.5"],["type","button",1,"hud-pill","px-5","py-2.5","text-sm","font-semibold","text-[#f6f1e7]","hover:bg-[#2a4232]","transition-colors","flex","items-center","gap-2.5",3,"click"],[1,"font-mono","text-xs","px-1.5","py-0.5","rounded","bg-[#6ac9a2]","text-[#102418]"],[1,"hud-pill","px-3","py-1.5","font-mono","text-[11px]","text-[#d5e3d3]/85"],[1,"parchment-panel","max-w-lg","w-full","p-7","sm:p-8","text-center","space-y-4"],[1,"font-mono","text-xs","uppercase","tracking-[0.2em]","text-[#3f6a45]","font-semibold"],[1,"font-display","text-3xl","font-bold","text-[#22442c]"],[1,"text-sm","text-[#4a3e30]","leading-relaxed"],[1,"grid","grid-cols-3","gap-2","pt-2","text-left","text-[11px]","font-mono","text-[#4f4334]"],[1,"rounded-xl","bg-[#efe7d8]","p-2.5","border","border-[#dfd2bc]"],[1,"block","text-[#22442c]"],[1,"pt-3"],["type","button",1,"px-7","py-3","rounded-xl","bg-[#22442c]","text-[#f6f1e7]","font-semibold","text-sm","hover:bg-[#2f5b3c]","transition-colors","shadow-md",3,"click"]],template:function(t,i){if(t&1){let r=Et();O(0,"div",1)(1,"div",2)(2,"div",3)(3,"button",4),et("click",function(){return mt(r),gt(i.setMode("storybook"))}),W(4," 2.5D Pop-Up Storybook "),F(),O(5,"button",4),et("click",function(){return mt(r),gt(i.setMode("glade3d"))}),W(6," 3D Glade "),F()()(),tt(7,eN,1,0,"app-storybook-view"),O(8,"div",5),be(9,"div",6,0)(11,"app-hud-bar"),tt(12,tN,3,1,"div",7)(13,nN,5,1,"div",8)(14,iN,6,1,"div",9)(15,rN,3,0,"div",10),be(16,"app-dialogue-box")(17,"app-planting-menu")(18,"app-field-journal"),tt(19,sN,24,0,"div",11),F()()}if(t&2){let r,s,o;U(3),rn(i.mode()==="storybook"?"bg-[#6ac9a2] text-[#102418]":"text-[#e7dec8]/85 hover:bg-white/10"),U(2),rn(i.mode()==="glade3d"?"bg-[#6ac9a2] text-[#102418]":"text-[#e7dec8]/85 hover:bg-white/10"),U(2),Ee(i.mode()==="storybook"?7:-1),U(),zh("hidden",i.mode()!=="glade3d"),U(4),Ee((r=i.state.feedbackBanner())?12:-1,r),U(),Ee((s=((s=i.state.snapshot())==null?null:s.toddlerWalkActive)&&((s=i.state.snapshot())==null?null:s.toddlerChatter))?13:-1,s),U(),Ee((o=!i.state.showWelcome()&&!i.state.activeDialogue()&&!i.state.selectedPlot()&&!i.state.journalOpen()&&((o=i.state.snapshot())==null?null:o.nearbyTarget))?14:-1,o),U(),Ee(i.state.showWelcome()?-1:15),U(4),Ee(i.state.showWelcome()?19:-1)}},dependencies:[An,cd,ud,dd,fd,hd],encapsulation:2})};tp(pd,{providers:[Ky()]}).catch(n=>console.error(n));
