var nx=Object.defineProperty,ix=Object.defineProperties;var rx=Object.getOwnPropertyDescriptors;var _m=Object.getOwnPropertySymbols;var sx=Object.prototype.hasOwnProperty,ox=Object.prototype.propertyIsEnumerable;var xm=(n,e,t)=>e in n?nx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Ut=(n,e)=>{for(var t in e||={})sx.call(e,t)&&xm(n,t,e[t]);if(_m)for(var t of _m(e))ox.call(e,t)&&xm(n,t,e[t]);return n},dn=(n,e)=>ix(n,rx(e));function ud(n,e){return Object.is(n,e)}var Bt=null,Va=!1,dd=1,oi=Symbol("SIGNAL");function ze(n){let e=Bt;return Bt=n,e}function fd(){return Bt}var lo={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Ga(n){if(Va)throw new Error("");if(Bt===null)return;Bt.consumerOnSignalRead(n);let e=Bt.nextProducerIndex++;if($a(Bt),e<Bt.producerNode.length&&Bt.producerNode[e]!==n&&ao(Bt)){let t=Bt.producerNode[e];ja(t,Bt.producerIndexOfThis[e])}Bt.producerNode[e]!==n&&(Bt.producerNode[e]=n,Bt.producerIndexOfThis[e]=ao(Bt)?Em(n,Bt,e):0),Bt.producerLastReadVersion[e]=n.version}function Mm(){dd++}function hd(n){if(!(ao(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===dd)){if(!n.producerMustRecompute(n)&&!yd(n)){cd(n);return}n.producerRecomputeValue(n),cd(n)}}function pd(n){if(n.liveConsumerNode===void 0)return;let e=Va;Va=!0;try{for(let t of n.liveConsumerNode)t.dirty||ax(t)}finally{Va=e}}function md(){return Bt?.consumerAllowSignalWrites!==!1}function ax(n){n.dirty=!0,pd(n),n.consumerMarkedDirty?.(n)}function cd(n){n.dirty=!1,n.lastCleanEpoch=dd}function Wa(n){return n&&(n.nextProducerIndex=0),ze(n)}function gd(n,e){if(ze(e),!(!n||n.producerNode===void 0||n.producerIndexOfThis===void 0||n.producerLastReadVersion===void 0)){if(ao(n))for(let t=n.nextProducerIndex;t<n.producerNode.length;t++)ja(n.producerNode[t],n.producerIndexOfThis[t]);for(;n.producerNode.length>n.nextProducerIndex;)n.producerNode.pop(),n.producerLastReadVersion.pop(),n.producerIndexOfThis.pop()}}function yd(n){$a(n);for(let e=0;e<n.producerNode.length;e++){let t=n.producerNode[e],i=n.producerLastReadVersion[e];if(i!==t.version||(hd(t),i!==t.version))return!0}return!1}function vd(n){if($a(n),ao(n))for(let e=0;e<n.producerNode.length;e++)ja(n.producerNode[e],n.producerIndexOfThis[e]);n.producerNode.length=n.producerLastReadVersion.length=n.producerIndexOfThis.length=0,n.liveConsumerNode&&(n.liveConsumerNode.length=n.liveConsumerIndexOfThis.length=0)}function Em(n,e,t){if(bm(n),n.liveConsumerNode.length===0&&Sm(n))for(let i=0;i<n.producerNode.length;i++)n.producerIndexOfThis[i]=Em(n.producerNode[i],n,i);return n.liveConsumerIndexOfThis.push(t),n.liveConsumerNode.push(e)-1}function ja(n,e){if(bm(n),n.liveConsumerNode.length===1&&Sm(n))for(let i=0;i<n.producerNode.length;i++)ja(n.producerNode[i],n.producerIndexOfThis[i]);let t=n.liveConsumerNode.length-1;if(n.liveConsumerNode[e]=n.liveConsumerNode[t],n.liveConsumerIndexOfThis[e]=n.liveConsumerIndexOfThis[t],n.liveConsumerNode.length--,n.liveConsumerIndexOfThis.length--,e<n.liveConsumerNode.length){let i=n.liveConsumerIndexOfThis[e],r=n.liveConsumerNode[e];$a(r),r.producerIndexOfThis[i]=e}}function ao(n){return n.consumerIsAlwaysLive||(n?.liveConsumerNode?.length??0)>0}function $a(n){n.producerNode??=[],n.producerIndexOfThis??=[],n.producerLastReadVersion??=[]}function bm(n){n.liveConsumerNode??=[],n.liveConsumerIndexOfThis??=[]}function Sm(n){return n.producerNode!==void 0}function _d(n,e){let t=Object.create(lx);t.computation=n,e!==void 0&&(t.equal=e);let i=()=>{if(hd(t),Ga(t),t.value===za)throw t.error;return t.value};return i[oi]=t,i}var ad=Symbol("UNSET"),ld=Symbol("COMPUTING"),za=Symbol("ERRORED"),lx=dn(Ut({},lo),{value:ad,dirty:!0,error:null,equal:ud,kind:"computed",producerMustRecompute(n){return n.value===ad||n.value===ld},producerRecomputeValue(n){if(n.value===ld)throw new Error("Detected cycle in computations.");let e=n.value;n.value=ld;let t=Wa(n),i,r=!1;try{i=n.computation(),ze(null),r=e!==ad&&e!==za&&i!==za&&n.equal(e,i)}catch(s){i=za,n.error=s}finally{gd(n,t)}if(r){n.value=e;return}n.value=i,n.version++}});function cx(){throw new Error}var wm=cx;function Tm(n){wm(n)}function xd(n){wm=n}var ux=null;function Md(n,e){let t=Object.create(bd);t.value=n,e!==void 0&&(t.equal=e);let i=()=>(Ga(t),t.value);return i[oi]=t,i}function qa(n,e){md()||Tm(n),n.equal(n.value,e)||(n.value=e,dx(n))}function Ed(n,e){md()||Tm(n),qa(n,e(n.value))}var bd=dn(Ut({},lo),{equal:ud,value:void 0,kind:"signal"});function dx(n){n.version++,Mm(),pd(n),ux?.()}var Sd;function co(){return Sd}function Si(n){let e=Sd;return Sd=n,e}var Xa=Symbol("NotFound");function _n(n){return typeof n=="function"}function Ya(n){let t=n(i=>{Error.call(i),i.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var Za=Ya(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function uo(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var fn=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let s of t)s.remove(this);else t.remove(this);let{initialTeardown:i}=this;if(_n(i))try{i()}catch(s){e=s instanceof Za?s.errors:[s]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let s of r)try{Cm(s)}catch(o){e=e??[],o instanceof Za?e=[...e,...o.errors]:e.push(o)}}if(e)throw new Za(e)}}add(e){var t;if(e&&e!==this)if(this.closed)Cm(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&uo(t,e)}remove(e){let{_finalizers:t}=this;t&&uo(t,e),e instanceof n&&e._removeParent(this)}};fn.EMPTY=(()=>{let n=new fn;return n.closed=!0,n})();var wd=fn.EMPTY;function Ja(n){return n instanceof fn||n&&"closed"in n&&_n(n.remove)&&_n(n.add)&&_n(n.unsubscribe)}function Cm(n){_n(n)?n():n.unsubscribe()}var $n={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var as={setTimeout(n,e,...t){let{delegate:i}=as;return i?.setTimeout?i.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=as;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function Dm(n){as.setTimeout(()=>{let{onUnhandledError:e}=$n;if(e)e(n);else throw n})}function Td(){}var Im=Cd("C",void 0,void 0);function Am(n){return Cd("E",void 0,n)}function Rm(n){return Cd("N",n,void 0)}function Cd(n,e,t){return{kind:n,value:e,error:t}}var Er=null;function ls(n){if($n.useDeprecatedSynchronousErrorHandling){let e=!Er;if(e&&(Er={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:i}=Er;if(Er=null,t)throw i}}else n()}function Nm(n){$n.useDeprecatedSynchronousErrorHandling&&Er&&(Er.errorThrown=!0,Er.error=n)}var br=class extends fn{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,Ja(e)&&e.add(this)):this.destination=vx}static create(e,t,i){return new cs(e,t,i)}next(e){this.isStopped?Id(Rm(e),this):this._next(e)}error(e){this.isStopped?Id(Am(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?Id(Im,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},gx=Function.prototype.bind;function Dd(n,e){return gx.call(n,e)}var Ad=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(i){Ka(i)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(i){Ka(i)}else Ka(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){Ka(t)}}},cs=class extends br{constructor(e,t,i){super();let r;if(_n(e)||!e)r={next:e??void 0,error:t??void 0,complete:i??void 0};else{let s;this&&$n.useDeprecatedNextContext?(s=Object.create(e),s.unsubscribe=()=>this.unsubscribe(),r={next:e.next&&Dd(e.next,s),error:e.error&&Dd(e.error,s),complete:e.complete&&Dd(e.complete,s)}):r=e}this.destination=new Ad(r)}};function Ka(n){$n.useDeprecatedSynchronousErrorHandling?Nm(n):Dm(n)}function yx(n){throw n}function Id(n,e){let{onStoppedNotification:t}=$n;t&&as.setTimeout(()=>t(n,e))}var vx={closed:!0,next:Td,error:yx,complete:Td};var Pm=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Lm(n){return n}function Fm(n){return n.length===0?Lm:n.length===1?n[0]:function(t){return n.reduce((i,r)=>r(i),t)}}var Rd=(()=>{class n{constructor(t){t&&(this._subscribe=t)}lift(t){let i=new n;return i.source=this,i.operator=t,i}subscribe(t,i,r){let s=xx(t)?t:new cs(t,i,r);return ls(()=>{let{operator:o,source:a}=this;s.add(o?o.call(s,a):a?this._subscribe(s):this._trySubscribe(s))}),s}_trySubscribe(t){try{return this._subscribe(t)}catch(i){t.error(i)}}forEach(t,i){return i=Om(i),new i((r,s)=>{let o=new cs({next:a=>{try{t(a)}catch(l){s(l),o.unsubscribe()}},error:s,complete:r});this.subscribe(o)})}_subscribe(t){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(t)}[Pm](){return this}pipe(...t){return Fm(t)(this)}toPromise(t){return t=Om(t),new t((i,r)=>{let s;this.subscribe(o=>s=o,o=>r(o),()=>i(s))})}}return n.create=e=>new n(e),n})();function Om(n){var e;return(e=n??$n.Promise)!==null&&e!==void 0?e:Promise}function _x(n){return n&&_n(n.next)&&_n(n.error)&&_n(n.complete)}function xx(n){return n&&n instanceof br||_x(n)&&Ja(n)}function Mx(n){return _n(n?.lift)}function km(n){return e=>{if(Mx(e))return e.lift(function(t){try{return n(t,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function Um(n,e,t,i,r){return new Nd(n,e,t,i,r)}var Nd=class extends br{constructor(e,t,i,r,s,o){super(e),this.onFinalize=s,this.shouldUnsubscribe=o,this._next=t?function(a){try{t(a)}catch(l){e.error(l)}}:super._next,this._error=r?function(a){try{r(a)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(a){e.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var Bm=Ya(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var qi=(()=>{class n extends Rd{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let i=new Qa(this,this);return i.operator=t,i}_throwIfClosed(){if(this.closed)throw new Bm}next(t){ls(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(t)}})}error(t){ls(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:i}=this;for(;i.length;)i.shift().error(t)}})}complete(){ls(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:i,isStopped:r,observers:s}=this;return i||r?wd:(this.currentObservers=null,s.push(t),new fn(()=>{this.currentObservers=null,uo(s,t)}))}_checkFinalizedStatuses(t){let{hasError:i,thrownError:r,isStopped:s}=this;i?t.error(r):s&&t.complete()}asObservable(){let t=new Rd;return t.source=this,t}}return n.create=(e,t)=>new Qa(e,t),n})(),Qa=class extends qi{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.next)===null||i===void 0||i.call(t,e)}error(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.error)===null||i===void 0||i.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,i;return(i=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&i!==void 0?i:wd}};var fo=class extends qi{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:i}=this;if(e)throw t;return this._throwIfClosed(),i}next(e){super.next(this._value=e)}};function Pd(n,e){return km((t,i)=>{let r=0;t.subscribe(Um(i,s=>{i.next(n.call(e,s,r++))}))})}var Ex="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",tt=class extends Error{code;constructor(e,t){super(Sx(e,t)),this.code=e}};function bx(n){return`NG0${Math.abs(n)}`}function Sx(n,e){return`${bx(n)}${e?": "+e:""}`}function Sg(n){return{toString:n}.toString()}function xt(n){for(let e in n)if(n[e]===xt)return e;throw Error("Could not find renamed property on target object.")}function Pn(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map(Pn).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let i=t.indexOf(`
`);return i>=0?t.slice(0,i):t}function $d(n,e){return n?e?`${n} ${e}`:n:e||""}var wx=xt({__forward_ref__:xt});function wg(n){return n.__forward_ref__=wg,n.toString=function(){return Pn(this())},n}function Yn(n){return Tx(n)?n():n}function Tx(n){return typeof n=="function"&&n.hasOwnProperty(wx)&&n.__forward_ref__===wg}function Ct(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function Bf(n){return{providers:n.providers||[],imports:n.imports||[]}}function Hf(n){return Hm(n,Tg)||Hm(n,Cg)}function Hm(n,e){return n.hasOwnProperty(e)?n[e]:null}function Cx(n){let e=n&&(n[Tg]||n[Cg]);return e||null}function Vm(n){return n&&(n.hasOwnProperty(zm)||n.hasOwnProperty(Dx))?n[zm]:null}var Tg=xt({\u0275prov:xt}),zm=xt({\u0275inj:xt}),Cg=xt({ngInjectableDef:xt}),Dx=xt({ngInjectorDef:xt}),ot=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=Ct({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Dg(n){return n&&!!n.\u0275providers}var Ix=xt({\u0275cmp:xt}),Ax=xt({\u0275dir:xt}),Rx=xt({\u0275pipe:xt});var Gm=xt({\u0275fac:xt}),go=xt({__NG_ELEMENT_ID__:xt}),Wm=xt({__NG_ENV_ID__:xt});function al(n){return typeof n=="string"?n:n==null?"":String(n)}function Nx(n){return typeof n=="function"?n.name||n.toString():typeof n=="object"&&n!=null&&typeof n.type=="function"?n.type.name||n.type.toString():al(n)}function Ig(n,e){throw new tt(-200,n)}function Vf(n,e){throw new tt(-201,!1)}var We=(function(n){return n[n.Default=0]="Default",n[n.Host=1]="Host",n[n.Self=2]="Self",n[n.SkipSelf=4]="SkipSelf",n[n.Optional=8]="Optional",n})(We||{}),qd;function Ag(){return qd}function Nn(n){let e=qd;return qd=n,e}function Rg(n,e,t){let i=Hf(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(t&We.Optional)return null;if(e!==void 0)return e;Vf(n,"Injector")}var Px={},Sr=Px,Lx="__NG_DI_FLAG__",ll=class{injector;constructor(e){this.injector=e}retrieve(e,t){let i=t;return this.injector.get(e,i.optional?Xa:Sr,i)}},cl="ngTempTokenPath",Fx="ngTokenPath",Ox=/\n/gm,kx="\u0275",jm="__source";function Ux(n,e=We.Default){if(co()===void 0)throw new tt(-203,!1);if(co()===null)return Rg(n,void 0,e);{let t=co(),i;return t instanceof ll?i=t.injector:i=t,i.get(n,e&We.Optional?null:void 0,e)}}function pt(n,e=We.Default){return(Ag()||Ux)(Yn(n),e)}function Ge(n,e=We.Default){return pt(n,Rl(e))}function Rl(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function Xd(n){let e=[];for(let t=0;t<n.length;t++){let i=Yn(n[t]);if(Array.isArray(i)){if(i.length===0)throw new tt(900,!1);let r,s=We.Default;for(let o=0;o<i.length;o++){let a=i[o],l=Bx(a);typeof l=="number"?l===-1?r=a.token:s|=l:r=a}e.push(pt(r,s))}else e.push(pt(i))}return e}function Bx(n){return n[Lx]}function Hx(n,e,t,i){let r=n[cl];throw e[jm]&&r.unshift(e[jm]),n.message=Vx(`
`+n.message,r,t,i),n[Fx]=r,n[cl]=null,n}function Vx(n,e,t,i=null){n=n&&n.charAt(0)===`
`&&n.charAt(1)==kx?n.slice(2):n;let r=Pn(e);if(Array.isArray(e))r=e.map(Pn).join(" -> ");else if(typeof e=="object"){let s=[];for(let o in e)if(e.hasOwnProperty(o)){let a=e[o];s.push(o+":"+(typeof a=="string"?JSON.stringify(a):Pn(a)))}r=`{${s.join(", ")}}`}return`${t}${i?"("+i+")":""}[${r}]: ${n.replace(Ox,`
  `)}`}function yo(n,e){let t=n.hasOwnProperty(Gm);return t?n[Gm]:null}function zx(n,e,t){if(n.length!==e.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],s=e[i];if(t&&(r=t(r),s=t(s)),s!==r)return!1}return!0}function Gx(n){return n.flat(Number.POSITIVE_INFINITY)}function zf(n,e){n.forEach(t=>Array.isArray(t)?zf(t,e):e(t))}function Ng(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function ul(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function Wx(n,e,t,i){let r=n.length;if(r==e)n.push(t,i);else if(r===1)n.push(i,n[0]),n[0]=t;else{for(r--,n.push(n[r-1],n[r]);r>e;){let s=r-2;n[r]=n[s],r--}n[e]=t,n[e+1]=i}}function Gf(n,e,t){let i=Ao(n,e);return i>=0?n[i|1]=t:(i=~i,Wx(n,i,e,t)),i}function Ld(n,e){let t=Ao(n,e);if(t>=0)return n[t|1]}function Ao(n,e){return jx(n,e,1)}function jx(n,e,t){let i=0,r=n.length>>t;for(;r!==i;){let s=i+(r-i>>1),o=n[s<<t];if(e===o)return s<<t;o>e?r=s:i=s+1}return~(r<<t)}var ps={},bn=[],dl=new ot(""),Pg=new ot("",-1),Lg=new ot(""),fl=class{get(e,t=Sr){if(t===Sr){let i=new Error(`NullInjectorError: No provider for ${Pn(e)}!`);throw i.name="NullInjectorError",i}return t}};function vo(n){return n[Ix]||null}function $x(n){return n[Ax]||null}function qx(n){return n[Rx]||null}function Xx(n){return{\u0275providers:n}}function Yx(...n){return{\u0275providers:Fg(!0,n),\u0275fromNgModule:!0}}function Fg(n,...e){let t=[],i=new Set,r,s=o=>{t.push(o)};return zf(e,o=>{let a=o;Yd(a,s,[],i)&&(r||=[],r.push(a))}),r!==void 0&&Og(r,s),t}function Og(n,e){for(let t=0;t<n.length;t++){let{ngModule:i,providers:r}=n[t];Wf(r,s=>{e(s,i)})}}function Yd(n,e,t,i){if(n=Yn(n),!n)return!1;let r=null,s=Vm(n),o=!s&&vo(n);if(!s&&!o){let l=n.ngModule;if(s=Vm(l),s)r=l;else return!1}else{if(o&&!o.standalone)return!1;r=n}let a=i.has(r);if(o){if(a)return!1;if(i.add(r),o.dependencies){let l=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let c of l)Yd(c,e,t,i)}}else if(s){if(s.imports!=null&&!a){i.add(r);let c;zf(s.imports,u=>{Yd(u,e,t,i)&&(c||=[],c.push(u))}),c!==void 0&&Og(c,e)}if(!a){let c=yo(r)||(()=>new r);e({provide:r,useFactory:c,deps:bn},r),e({provide:Lg,useValue:r,multi:!0},r),e({provide:dl,useValue:()=>pt(r),multi:!0},r)}let l=s.providers;if(l!=null&&!a){let c=n;Wf(l,u=>{e(u,c)})}}else return!1;return r!==n&&n.providers!==void 0}function Wf(n,e){for(let t of n)Dg(t)&&(t=t.\u0275providers),Array.isArray(t)?Wf(t,e):e(t)}var Zx=xt({provide:String,useValue:xt});function kg(n){return n!==null&&typeof n=="object"&&Zx in n}function Jx(n){return!!(n&&n.useExisting)}function Kx(n){return!!(n&&n.useFactory)}function Zd(n){return typeof n=="function"}var Nl=new ot(""),tl={},$m={},Fd;function jf(){return Fd===void 0&&(Fd=new fl),Fd}var Zi=class{},_o=class extends Zi{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,i,r){super(),this.parent=t,this.source=i,this.scopes=r,Kd(e,o=>this.processProvider(o)),this.records.set(Pg,us(void 0,this)),r.has("environment")&&this.records.set(Zi,us(void 0,this));let s=this.records.get(Nl);s!=null&&typeof s.value=="string"&&this.scopes.add(s.value),this.injectorDefTypes=new Set(this.get(Lg,bn,We.Self))}retrieve(e,t){let i=t;return this.get(e,i.optional?Xa:Sr,i)}destroy(){po(this),this._destroyed=!0;let e=ze(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of t)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),ze(e)}}onDestroy(e){return po(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){po(this);let t=Si(this),i=Nn(void 0),r;try{return e()}finally{Si(t),Nn(i)}}get(e,t=Sr,i=We.Default){if(po(this),e.hasOwnProperty(Wm))return e[Wm](this);i=Rl(i);let r,s=Si(this),o=Nn(void 0);try{if(!(i&We.SkipSelf)){let l=this.records.get(e);if(l===void 0){let c=rM(e)&&Hf(e);c&&this.injectableDefInScope(c)?l=us(Jd(e),tl):l=null,this.records.set(e,l)}if(l!=null)return this.hydrate(e,l,i)}let a=i&We.Self?jf():this.parent;return t=i&We.Optional&&t===Sr?null:t,a.get(e,t)}catch(a){if(a.name==="NullInjectorError"){if((a[cl]=a[cl]||[]).unshift(Pn(e)),s)throw a;return Hx(a,e,"R3InjectorError",this.source)}else throw a}finally{Nn(o),Si(s)}}resolveInjectorInitializers(){let e=ze(null),t=Si(this),i=Nn(void 0),r;try{let s=this.get(dl,bn,We.Self);for(let o of s)o()}finally{Si(t),Nn(i),ze(e)}}toString(){let e=[],t=this.records;for(let i of t.keys())e.push(Pn(i));return`R3Injector[${e.join(", ")}]`}processProvider(e){e=Yn(e);let t=Zd(e)?e:Yn(e&&e.provide),i=eM(e);if(!Zd(e)&&e.multi===!0){let r=this.records.get(t);r||(r=us(void 0,tl,!0),r.factory=()=>Xd(r.multi),this.records.set(t,r)),t=e,r.multi.push(e)}this.records.set(t,i)}hydrate(e,t,i){let r=ze(null);try{return t.value===$m?Ig(Pn(e)):t.value===tl&&(t.value=$m,t.value=t.factory(void 0,i)),typeof t.value=="object"&&t.value&&iM(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{ze(r)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=Yn(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function Jd(n){let e=Hf(n),t=e!==null?e.factory:yo(n);if(t!==null)return t;if(n instanceof ot)throw new tt(204,!1);if(n instanceof Function)return Qx(n);throw new tt(204,!1)}function Qx(n){if(n.length>0)throw new tt(204,!1);let t=Cx(n);return t!==null?()=>t.factory(n):()=>new n}function eM(n){if(kg(n))return us(void 0,n.useValue);{let e=tM(n);return us(e,tl)}}function tM(n,e,t){let i;if(Zd(n)){let r=Yn(n);return yo(r)||Jd(r)}else if(kg(n))i=()=>Yn(n.useValue);else if(Kx(n))i=()=>n.useFactory(...Xd(n.deps||[]));else if(Jx(n))i=(r,s)=>pt(Yn(n.useExisting),s!==void 0&&s&We.Optional?We.Optional:void 0);else{let r=Yn(n&&(n.useClass||n.provide));if(nM(n))i=()=>new r(...Xd(n.deps));else return yo(r)||Jd(r)}return i}function po(n){if(n.destroyed)throw new tt(205,!1)}function us(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function nM(n){return!!n.deps}function iM(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function rM(n){return typeof n=="function"||typeof n=="object"&&n instanceof ot}function Kd(n,e){for(let t of n)Array.isArray(t)?Kd(t,e):t&&Dg(t)?Kd(t.\u0275providers,e):e(t)}function Ug(n,e){let t;n instanceof _o?(po(n),t=n):t=new ll(n);let i,r=Si(t),s=Nn(void 0);try{return e()}finally{Si(r),Nn(s)}}function sM(){return Ag()!==void 0||co()!=null}function oM(n){return typeof n=="function"}var Ci=0,ke=1,Le=2,tn=3,Zn=4,Jn=5,xo=6,hl=7,Ht=8,ms=9,Ji=10,nn=11,Mo=12,qm=13,Ms=14,li=15,Cr=16,ds=17,wi=18,Pl=19,Bg=20,Yi=21,Od=22,pl=23,Ln=24,kd=25,Sn=26,Hg=1;var Dr=7,ml=8,gs=9,Qt=10;function wr(n){return Array.isArray(n)&&typeof n[Hg]=="object"}function Di(n){return Array.isArray(n)&&n[Hg]===!0}function Vg(n){return(n.flags&4)!==0}function Ro(n){return n.componentOffset>-1}function $f(n){return(n.flags&1)===1}function Nr(n){return!!n.template}function gl(n){return(n[Le]&512)!==0}function Es(n){return(n[Le]&256)===256}var Qd=class{previousValue;currentValue;firstChange;constructor(e,t,i){this.previousValue=e,this.currentValue=t,this.firstChange=i}isFirstChange(){return this.firstChange}};function zg(n,e,t,i){e!==null?e.applyValueToInputSignal(e,i):n[t]=i}function aM(n){return n.type.prototype.ngOnChanges&&(n.setInput=cM),lM}function lM(){let n=Wg(this),e=n?.current;if(e){let t=n.previous;if(t===ps)n.previous=e;else for(let i in e)t[i]=e[i];n.current=null,this.ngOnChanges(e)}}function cM(n,e,t,i,r){let s=this.declaredInputs[i],o=Wg(n)||uM(n,{previous:ps,current:null}),a=o.current||(o.current={}),l=o.previous,c=l[s];a[s]=new Qd(c&&c.currentValue,t,l===ps),zg(n,e,r,t)}var Gg="__ngSimpleChanges__";function Wg(n){return n[Gg]||null}function uM(n,e){return n[Gg]=e}var Xm=null;var vt=function(n,e=null,t){Xm?.(n,e,t)},dM="svg",fM="math";function ci(n){for(;Array.isArray(n);)n=n[Ci];return n}function jg(n,e){return ci(e[n])}function Ii(n,e){return ci(e[n.index])}function qf(n,e){return n.data[e]}function hM(n,e,t,i){t>=n.data.length&&(n.data[t]=null,n.blueprint[t]=null),e[t]=i}function Ki(n,e){let t=e[n];return wr(t)?t:t[Ci]}function pM(n){return(n[Le]&4)===4}function Xf(n){return(n[Le]&128)===128}function mM(n){return Di(n[tn])}function ys(n,e){return e==null?null:n[e]}function $g(n){n[ds]=0}function qg(n){n[Le]&1024||(n[Le]|=1024,Xf(n)&&Fl(n))}function gM(n,e){for(;n>0;)e=e[Ms],n--;return e}function Ll(n){return!!(n[Le]&9216||n[Ln]?.dirty)}function ef(n){n[Ji].changeDetectionScheduler?.notify(8),n[Le]&64&&(n[Le]|=1024),Ll(n)&&Fl(n)}function Fl(n){n[Ji].changeDetectionScheduler?.notify(0);let e=Ir(n);for(;e!==null&&!(e[Le]&8192||(e[Le]|=8192,!Xf(e)));)e=Ir(e)}function Xg(n,e){if(Es(n))throw new tt(911,!1);n[Yi]===null&&(n[Yi]=[]),n[Yi].push(e)}function yM(n,e){if(n[Yi]===null)return;let t=n[Yi].indexOf(e);t!==-1&&n[Yi].splice(t,1)}function Ir(n){let e=n[tn];return Di(e)?e[tn]:e}function Yf(n){return n[hl]??=[]}function Zf(n){return n.cleanup??=[]}function vM(n,e,t,i){let r=Yf(e);r.push(t),n.firstCreatePass&&Zf(n).push(i,r.length-1)}var je={lFrame:ny(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var tf=!1;function _M(){return je.lFrame.elementDepthCount}function xM(){je.lFrame.elementDepthCount++}function MM(){je.lFrame.elementDepthCount--}function Yg(){return je.bindingsEnabled}function EM(){return je.skipHydrationRootTNode!==null}function bM(n){return je.skipHydrationRootTNode===n}function SM(){je.skipHydrationRootTNode=null}function gt(){return je.lFrame.lView}function wn(){return je.lFrame.tView}function rn(n){return je.lFrame.contextLView=n,n[Ht]}function sn(n){return je.lFrame.contextLView=null,n}function tr(){let n=Zg();for(;n!==null&&n.type===64;)n=n.parent;return n}function Zg(){return je.lFrame.currentTNode}function wM(){let n=je.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function bs(n,e){let t=je.lFrame;t.currentTNode=n,t.isParent=e}function Jg(){return je.lFrame.isParent}function TM(){je.lFrame.isParent=!1}function Kg(){return tf}function Ym(n){let e=tf;return tf=n,e}function CM(){return je.lFrame.bindingIndex}function DM(n){return je.lFrame.bindingIndex=n}function Ol(){return je.lFrame.bindingIndex++}function Jf(n){let e=je.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function IM(){return je.lFrame.inI18n}function AM(n,e){let t=je.lFrame;t.bindingIndex=t.bindingRootIndex=n,nf(e)}function RM(){return je.lFrame.currentDirectiveIndex}function nf(n){je.lFrame.currentDirectiveIndex=n}function NM(n){let e=je.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function Qg(){return je.lFrame.currentQueryIndex}function Kf(n){je.lFrame.currentQueryIndex=n}function PM(n){let e=n[ke];return e.type===2?e.declTNode:e.type===1?n[Jn]:null}function ey(n,e,t){if(t&We.SkipSelf){let r=e,s=n;for(;r=r.parent,r===null&&!(t&We.Host);)if(r=PM(s),r===null||(s=s[Ms],r.type&10))break;if(r===null)return!1;e=r,n=s}let i=je.lFrame=ty();return i.currentTNode=e,i.lView=n,!0}function Qf(n){let e=ty(),t=n[ke];je.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function ty(){let n=je.lFrame,e=n===null?null:n.child;return e===null?ny(n):e}function ny(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function iy(){let n=je.lFrame;return je.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var ry=iy;function eh(){let n=iy();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function LM(n){return(je.lFrame.contextLView=gM(n,je.lFrame.contextLView))[Ht]}function Ai(){return je.lFrame.selectedIndex}function Ar(n){je.lFrame.selectedIndex=n}function FM(){let n=je.lFrame;return qf(n.tView,n.selectedIndex)}function sy(){return je.lFrame.currentNamespace}var oy=!0;function th(){return oy}function nh(n){oy=n}function OM(n,e,t){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:s}=e.type.prototype;if(i){let o=aM(e);(t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o)}r&&(t.preOrderHooks??=[]).push(0-n,r),s&&((t.preOrderHooks??=[]).push(n,s),(t.preOrderCheckHooks??=[]).push(n,s))}function ay(n,e){for(let t=e.directiveStart,i=e.directiveEnd;t<i;t++){let s=n.data[t].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:u}=s;o&&(n.contentHooks??=[]).push(-t,o),a&&((n.contentHooks??=[]).push(t,a),(n.contentCheckHooks??=[]).push(t,a)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),u!=null&&(n.destroyHooks??=[]).push(t,u)}}function nl(n,e,t){ly(n,e,3,t)}function il(n,e,t,i){(n[Le]&3)===t&&ly(n,e,t,i)}function Ud(n,e){let t=n[Le];(t&3)===e&&(t&=16383,t+=1,n[Le]=t)}function ly(n,e,t,i){let r=i!==void 0?n[ds]&65535:0,s=i??-1,o=e.length-1,a=0;for(let l=r;l<o;l++)if(typeof e[l+1]=="number"){if(a=e[l],i!=null&&a>=i)break}else e[l]<0&&(n[ds]+=65536),(a<s||s==-1)&&(kM(n,t,e,l),n[ds]=(n[ds]&4294901760)+l+2),l++}function Zm(n,e){vt(4,n,e);let t=ze(null);try{e.call(n)}finally{ze(t),vt(5,n,e)}}function kM(n,e,t,i){let r=t[i]<0,s=t[i+1],o=r?-t[i]:t[i],a=n[o];r?n[Le]>>14<n[ds]>>16&&(n[Le]&3)===e&&(n[Le]+=16384,Zm(a,s)):Zm(a,s)}var hs=-1,Eo=class{factory;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,i){this.factory=e,this.canSeeViewProviders=t,this.injectImpl=i}};function UM(n){return(n.flags&8)!==0}function BM(n){return(n.flags&16)!==0}function HM(n,e,t){let i=0;for(;i<t.length;){let r=t[i];if(typeof r=="number"){if(r!==0)break;i++;let s=t[i++],o=t[i++],a=t[i++];n.setAttribute(e,o,a,s)}else{let s=r,o=t[++i];zM(s)?n.setProperty(e,s,o):n.setAttribute(e,s,o),i++}}return i}function VM(n){return n===3||n===4||n===6}function zM(n){return n.charCodeAt(0)===64}function ih(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let i=0;i<e.length;i++){let r=e[i];typeof r=="number"?t=r:t===0||(t===-1||t===2?Jm(n,t,r,null,e[++i]):Jm(n,t,r,null,null))}}return n}function Jm(n,e,t,i,r){let s=0,o=n.length;if(e===-1)o=-1;else for(;s<n.length;){let a=n[s++];if(typeof a=="number"){if(a===e){o=-1;break}else if(a>e){o=s-1;break}}}for(;s<n.length;){let a=n[s];if(typeof a=="number")break;if(a===t){r!==null&&(n[s+1]=r);return}s++,r!==null&&s++}o!==-1&&(n.splice(o,0,e),s=o+1),n.splice(s++,0,t),r!==null&&n.splice(s++,0,r)}function cy(n){return n!==hs}function yl(n){return n&32767}function GM(n){return n>>16}function vl(n,e){let t=GM(n),i=e;for(;t>0;)i=i[Ms],t--;return i}var rf=!0;function Km(n){let e=rf;return rf=n,e}var WM=256,uy=WM-1,dy=5,jM=0,ai={};function $M(n,e,t){let i;typeof t=="string"?i=t.charCodeAt(0)||0:t.hasOwnProperty(go)&&(i=t[go]),i==null&&(i=t[go]=jM++);let r=i&uy,s=1<<r;e.data[n+(r>>dy)]|=s}function fy(n,e){let t=hy(n,e);if(t!==-1)return t;let i=e[ke];i.firstCreatePass&&(n.injectorIndex=e.length,Bd(i.data,n),Bd(e,null),Bd(i.blueprint,null));let r=rh(n,e),s=n.injectorIndex;if(cy(r)){let o=yl(r),a=vl(r,e),l=a[ke].data;for(let c=0;c<8;c++)e[s+c]=a[o+c]|l[o+c]}return e[s+8]=r,s}function Bd(n,e){n.push(0,0,0,0,0,0,0,0,e)}function hy(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function rh(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,i=null,r=e;for(;r!==null;){if(i=vy(r),i===null)return hs;if(t++,r=r[Ms],i.injectorIndex!==-1)return i.injectorIndex|t<<16}return hs}function qM(n,e,t){$M(n,e,t)}function py(n,e,t){if(t&We.Optional||n!==void 0)return n;Vf(e,"NodeInjector")}function my(n,e,t,i){if(t&We.Optional&&i===void 0&&(i=null),(t&(We.Self|We.Host))===0){let r=n[ms],s=Nn(void 0);try{return r?r.get(e,i,t&We.Optional):Rg(e,i,t&We.Optional)}finally{Nn(s)}}return py(i,e,t)}function gy(n,e,t,i=We.Default,r){if(n!==null){if(e[Le]&2048&&!(i&We.Self)){let o=JM(n,e,t,i,ai);if(o!==ai)return o}let s=yy(n,e,t,i,ai);if(s!==ai)return s}return my(e,t,i,r)}function yy(n,e,t,i,r){let s=YM(t);if(typeof s=="function"){if(!ey(e,n,i))return i&We.Host?py(r,t,i):my(e,t,i,r);try{let o;if(o=s(i),o==null&&!(i&We.Optional))Vf(t);else return o}finally{ry()}}else if(typeof s=="number"){let o=null,a=hy(n,e),l=hs,c=i&We.Host?e[li][Jn]:null;for((a===-1||i&We.SkipSelf)&&(l=a===-1?rh(n,e):e[a+8],l===hs||!eg(i,!1)?a=-1:(o=e[ke],a=yl(l),e=vl(l,e)));a!==-1;){let u=e[ke];if(Qm(s,a,u.data)){let d=XM(a,e,t,o,i,c);if(d!==ai)return d}l=e[a+8],l!==hs&&eg(i,e[ke].data[a+8]===c)&&Qm(s,a,e)?(o=u,a=yl(l),e=vl(l,e)):a=-1}}return r}function XM(n,e,t,i,r,s){let o=e[ke],a=o.data[n+8],l=i==null?Ro(a)&&rf:i!=o&&(a.type&3)!==0,c=r&We.Host&&s===a,u=rl(a,o,t,l,c);return u!==null?_l(e,o,u,a,r):ai}function rl(n,e,t,i,r){let s=n.providerIndexes,o=e.data,a=s&1048575,l=n.directiveStart,c=n.directiveEnd,u=s>>20,d=i?a:a+u,f=r?a+u:c;for(let h=d;h<f;h++){let g=o[h];if(h<l&&t===g||h>=l&&g.type===t)return h}if(r){let h=o[l];if(h&&Nr(h)&&h.type===t)return l}return null}function _l(n,e,t,i,r){let s=n[t],o=e.data;if(s instanceof Eo){let a=s;a.resolving&&Ig(Nx(o[t]));let l=Km(a.canSeeViewProviders);a.resolving=!0;let c,u=a.injectImpl?Nn(a.injectImpl):null,d=ey(n,i,We.Default);try{s=n[t]=a.factory(void 0,r,o,n,i),e.firstCreatePass&&t>=i.directiveStart&&OM(t,o[t],e)}finally{u!==null&&Nn(u),Km(l),a.resolving=!1,ry()}}return s}function YM(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=n.hasOwnProperty(go)?n[go]:void 0;return typeof e=="number"?e>=0?e&uy:ZM:e}function Qm(n,e,t){let i=1<<n;return!!(t[e+(n>>dy)]&i)}function eg(n,e){return!(n&We.Self)&&!(n&We.Host&&e)}var Tr=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,i){return gy(this._tNode,this._lView,e,Rl(i),t)}};function ZM(){return new Tr(tr(),gt())}function JM(n,e,t,i,r){let s=n,o=e;for(;s!==null&&o!==null&&o[Le]&2048&&!gl(o);){let a=yy(s,o,t,i|We.Self,ai);if(a!==ai)return a;let l=s.parent;if(!l){let c=o[Bg];if(c){let u=c.get(t,ai,i);if(u!==ai)return u}l=vy(o),o=o[Ms]}s=l}return r}function vy(n){let e=n[ke],t=e.type;return t===2?e.declTNode:t===1?n[Jn]:null}function tg(n,e=null,t=null,i){let r=KM(n,e,t,i);return r.resolveInjectorInitializers(),r}function KM(n,e=null,t=null,i,r=new Set){let s=[t||bn,Yx(n)];return i=i||(typeof n=="object"?void 0:Pn(n)),new _o(s,e||jf(),i||null,r)}var bo=class n{static THROW_IF_NOT_FOUND=Sr;static NULL=new fl;static create(e,t){if(Array.isArray(e))return tg({name:""},t,e,"");{let i=e.name??"";return tg({name:i},e.parent,e.providers,i)}}static \u0275prov=Ct({token:n,providedIn:"any",factory:()=>pt(Pg)});static __NG_ELEMENT_ID__=-1};var QM=new ot("");QM.__NG_ELEMENT_ID__=n=>{let e=tr();if(e===null)throw new tt(204,!1);if(e.type&2)return e.value;if(n&We.Optional)return null;throw new tt(204,!1)};var _y=!1,xy=(()=>{class n{static __NG_ELEMENT_ID__=eE;static __NG_ENV_ID__=t=>t}return n})(),sf=class extends xy{_lView;constructor(e){super(),this._lView=e}onDestroy(e){let t=this._lView;return Es(t)?(e(),()=>{}):(Xg(t,e),()=>yM(t,e))}};function eE(){return new sf(gt())}var vs=class{},sh=new ot("",{providedIn:"root",factory:()=>!1});var My=new ot(""),oh=new ot(""),kl=(()=>{class n{taskId=0;pendingTasks=new Set;get _hasPendingTasks(){return this.hasPendingTasks.value}hasPendingTasks=new fo(!1);add(){this._hasPendingTasks||this.hasPendingTasks.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.pendingTasks.size===0&&this._hasPendingTasks&&this.hasPendingTasks.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this._hasPendingTasks&&this.hasPendingTasks.next(!1)}static \u0275prov=Ct({token:n,providedIn:"root",factory:()=>new n})}return n})();var of=class extends qi{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,sM()&&(this.destroyRef=Ge(xy,{optional:!0})??void 0,this.pendingTasks=Ge(kl,{optional:!0})??void 0)}emit(e){let t=ze(null);try{super.next(e)}finally{ze(t)}}subscribe(e,t,i){let r=e,s=t||(()=>null),o=i;if(e&&typeof e=="object"){let l=e;r=l.next?.bind(l),s=l.error?.bind(l),o=l.complete?.bind(l)}this.__isAsync&&(s=this.wrapInTimeout(s),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let a=super.subscribe({next:r,error:s,complete:o});return e instanceof fn&&e.add(a),a}wrapInTimeout(e){return t=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},Xi=of;function xl(...n){}function Ey(n){let e,t;function i(){n=xl;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),i()})),()=>i()}function ng(n){return queueMicrotask(()=>n()),()=>{n=xl}}var ah="isAngularZone",Ml=ah+"_ID",tE=0,en=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new Xi(!1);onMicrotaskEmpty=new Xi(!1);onStable=new Xi(!1);onError=new Xi(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:s=_y}=e;if(typeof Zone>"u")throw new tt(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=s,rE(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(ah)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new tt(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new tt(909,!1)}run(e,t,i){return this._inner.run(e,t,i)}runTask(e,t,i,r){let s=this._inner,o=s.scheduleEventTask("NgZoneEvent: "+r,e,nE,xl,xl);try{return s.runTask(o,t,i)}finally{s.cancelTask(o)}}runGuarded(e,t,i){return this._inner.runGuarded(e,t,i)}runOutsideAngular(e){return this._outer.run(e)}},nE={};function lh(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function iE(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){Ey(()=>{n.callbackScheduled=!1,af(n),n.isCheckStableRunning=!0,lh(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),af(n)}function rE(n){let e=()=>{iE(n)},t=tE++;n._inner=n._inner.fork({name:"angular",properties:{[ah]:!0,[Ml]:t,[Ml+t]:!0},onInvokeTask:(i,r,s,o,a,l)=>{if(sE(l))return i.invokeTask(s,o,a,l);try{return ig(n),i.invokeTask(s,o,a,l)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),rg(n)}},onInvoke:(i,r,s,o,a,l,c)=>{try{return ig(n),i.invoke(s,o,a,l,c)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!oE(l)&&e(),rg(n)}},onHasTask:(i,r,s,o)=>{i.hasTask(s,o),r===s&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,af(n),lh(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(i,r,s,o)=>(i.handleError(s,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function af(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function ig(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function rg(n){n._nesting--,lh(n)}var El=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new Xi;onMicrotaskEmpty=new Xi;onStable=new Xi;onError=new Xi;run(e,t,i){return e.apply(t,i)}runGuarded(e,t,i){return e.apply(t,i)}runOutsideAngular(e){return e()}runTask(e,t,i,r){return e.apply(t,i)}};function sE(n){return by(n,"__ignore_ng_zone__")}function oE(n){return by(n,"__scheduler_tick__")}function by(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Ti=class{_console=console;handleError(e){this._console.error("ERROR",e)}},aE=new ot("",{providedIn:"root",factory:()=>{let n=Ge(en),e=Ge(Ti);return t=>n.runOutsideAngular(()=>e.handleError(t))}});function lE(){return Ss(tr(),gt())}function Ss(n,e){return new No(Ii(n,e))}var No=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=lE}return n})();function cE(n){return n instanceof No?n.nativeElement:n}function nr(n,e){let t=Md(n,e?.equal),i=t[oi];return t.set=r=>qa(i,r),t.update=r=>Ed(i,r),t.asReadonly=uE.bind(t),t}function uE(){let n=this[oi];if(n.readonlyFn===void 0){let e=()=>this();e[oi]=n,n.readonlyFn=e}return n.readonlyFn}function dE(){return this._results[Symbol.iterator]()}var lf=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new qi}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let i=Gx(e);(this._changesDetected=!zx(this._results,i,t))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=dE};function Sy(n){return(n.flags&128)===128}var wy=(function(n){return n[n.OnPush=0]="OnPush",n[n.Default=1]="Default",n})(wy||{}),Ty=new Map,fE=0;function hE(){return fE++}function pE(n){Ty.set(n[Pl],n)}function cf(n){Ty.delete(n[Pl])}var sg="__ngContext__";function Po(n,e){wr(e)?(n[sg]=e[Pl],pE(e)):n[sg]=e}function Cy(n){return Iy(n[Mo])}function Dy(n){return Iy(n[Zn])}function Iy(n){for(;n!==null&&!Di(n);)n=n[Zn];return n}var uf;function Ay(n){uf=n}function mE(){if(uf!==void 0)return uf;if(typeof document<"u")return document;throw new tt(210,!1)}var ch=new ot("",{providedIn:"root",factory:()=>gE}),gE="ng",uh=new ot(""),Lo=new ot("",{providedIn:"platform",factory:()=>"unknown"});var dh=new ot("",{providedIn:"root",factory:()=>mE().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var yE="h",vE="b";var Ry=!1,_E=new ot("",{providedIn:"root",factory:()=>Ry});var Ny=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(Ny||{}),Ul=new ot(""),og=new Set;function Bl(n){og.has(n)||(og.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var xE=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=Ct({token:n,providedIn:"root",factory:()=>new n})}return n})();var ME=(n,e,t,i)=>{};function EE(n,e,t,i){ME(n,e,t,i)}var bE=()=>null;function Py(n,e,t=!1){return bE(n,e,t)}function Ly(n,e){let t=n.contentQueries;if(t!==null){let i=ze(null);try{for(let r=0;r<t.length;r+=2){let s=t[r],o=t[r+1];if(o!==-1){let a=n.data[o];Kf(s),a.contentQueries(2,e[o],o)}}}finally{ze(i)}}}function df(n,e,t){Kf(0);let i=ze(null);try{e(n,t)}finally{ze(i)}}function Fy(n,e,t){if(Vg(e)){let i=ze(null);try{let r=e.directiveStart,s=e.directiveEnd;for(let o=r;o<s;o++){let a=n.data[o];if(a.contentQueries){let l=t[o];a.contentQueries(1,l,o)}}}finally{ze(i)}}}var ui=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n})(ui||{});var ff=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${Ex})`}};function Oy(n){return n instanceof ff?n.changingThisBreaksApplicationSecurity:n}function SE(n,e){return n.createText(e)}function wE(n,e,t){n.setValue(e,t)}function ky(n,e,t){return n.createElement(e,t)}function bl(n,e,t,i,r){n.insertBefore(e,t,i,r)}function Uy(n,e,t){n.appendChild(e,t)}function ag(n,e,t,i,r){i!==null?bl(n,e,t,i,r):Uy(n,e,t)}function TE(n,e,t){n.removeChild(null,e,t)}function CE(n,e,t){n.setAttribute(e,"style",t)}function DE(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function By(n,e,t){let{mergedAttrs:i,classes:r,styles:s}=t;i!==null&&HM(n,e,i),r!==null&&DE(n,e,r),s!==null&&CE(n,e,s)}function Hy(n){return n.ownerDocument.defaultView}function IE(n,e,t){let i=n.length;for(;;){let r=n.indexOf(e,t);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let s=e.length;if(r+s===i||n.charCodeAt(r+s)<=32)return r}t=r+1}}var Vy="ng-template";function AE(n,e,t,i){let r=0;if(i){for(;r<e.length&&typeof e[r]=="string";r+=2)if(e[r]==="class"&&IE(e[r+1].toLowerCase(),t,0)!==-1)return!0}else if(fh(n))return!1;if(r=e.indexOf(1,r),r>-1){let s;for(;++r<e.length&&typeof(s=e[r])=="string";)if(s.toLowerCase()===t)return!0}return!1}function fh(n){return n.type===4&&n.value!==Vy}function RE(n,e,t){let i=n.type===4&&!t?Vy:n.value;return e===i}function NE(n,e,t){let i=4,r=n.attrs,s=r!==null?FE(r):0,o=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!o&&!qn(i)&&!qn(l))return!1;if(o&&qn(l))continue;o=!1,i=l|i&1;continue}if(!o)if(i&4){if(i=2|i&1,l!==""&&!RE(n,l,t)||l===""&&e.length===1){if(qn(i))return!1;o=!0}}else if(i&8){if(r===null||!AE(n,r,l,t)){if(qn(i))return!1;o=!0}}else{let c=e[++a],u=PE(l,r,fh(n),t);if(u===-1){if(qn(i))return!1;o=!0;continue}if(c!==""){let d;if(u>s?d="":d=r[u+1].toLowerCase(),i&2&&c!==d){if(qn(i))return!1;o=!0}}}}return qn(i)||o}function qn(n){return(n&1)===0}function PE(n,e,t,i){if(e===null)return-1;let r=0;if(i||!t){let s=!1;for(;r<e.length;){let o=e[r];if(o===n)return r;if(o===3||o===6)s=!0;else if(o===1||o===2){let a=e[++r];for(;typeof a=="string";)a=e[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=s?1:2}return-1}else return OE(e,n)}function LE(n,e,t=!1){for(let i=0;i<e.length;i++)if(NE(n,e[i],t))return!0;return!1}function FE(n){for(let e=0;e<n.length;e++){let t=n[e];if(VM(t))return e}return n.length}function OE(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let i=n[t];if(typeof i=="number")return-1;if(i===e)return t;t++}return-1}function lg(n,e){return n?":not("+e.trim()+")":e}function kE(n){let e=n[0],t=1,i=2,r="",s=!1;for(;t<n.length;){let o=n[t];if(typeof o=="string")if(i&2){let a=n[++t];r+="["+o+(a.length>0?'="'+a+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!qn(o)&&(e+=lg(s,r),r=""),i=o,s=s||!qn(i);t++}return r!==""&&(e+=lg(s,r)),e}function UE(n){return n.map(kE).join(",")}function BE(n){let e=[],t=[],i=1,r=2;for(;i<n.length;){let s=n[i];if(typeof s=="string")r===2?s!==""&&e.push(s,n[++i]):r===8&&t.push(s);else{if(!qn(r))break;r=s}i++}return t.length&&e.push(1,...t),e}var Kn={};function hh(n,e,t,i,r,s,o,a,l,c,u){let d=Sn+i,f=d+r,h=HE(d,f),g=typeof c=="function"?c():c;return h[ke]={type:n,blueprint:h,template:t,queries:null,viewQuery:a,declTNode:e,data:h.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:f,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof s=="function"?s():s,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:l,consts:g,incompleteFirstPass:!1,ssrId:u}}function HE(n,e){let t=[];for(let i=0;i<e;i++)t.push(i<n?null:Kn);return t}function VE(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=hh(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function ph(n,e,t,i,r,s,o,a,l,c,u){let d=e.blueprint.slice();return d[Ci]=r,d[Le]=i|4|128|8|64|1024,(c!==null||n&&n[Le]&2048)&&(d[Le]|=2048),$g(d),d[tn]=d[Ms]=n,d[Ht]=t,d[Ji]=o||n&&n[Ji],d[nn]=a||n&&n[nn],d[ms]=l||n&&n[ms]||null,d[Jn]=s,d[Pl]=hE(),d[xo]=u,d[Bg]=c,d[li]=e.type==2?n[li]:d,d}function zE(n,e,t){let i=Ii(e,n),r=VE(t),s=n[Ji].rendererFactory,o=mh(n,ph(n,r,null,zy(t),i,e,null,s.createRenderer(i,t),null,null,null));return n[e.index]=o}function zy(n){let e=16;return n.signals?e=4096:n.onPush&&(e=64),e}function Gy(n,e,t,i){if(t===0)return-1;let r=e.length;for(let s=0;s<t;s++)e.push(i),n.blueprint.push(i),n.data.push(null);return r}function mh(n,e){return n[Mo]?n[qm][Zn]=e:n[Mo]=e,n[qm]=e,e}function pe(n=1){Wy(wn(),gt(),Ai()+n,!1)}function Wy(n,e,t,i){if(!i)if((e[Le]&3)===3){let s=n.preOrderCheckHooks;s!==null&&nl(e,s,t)}else{let s=n.preOrderHooks;s!==null&&il(e,s,0,t)}Ar(t)}var Hl=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(Hl||{});function hf(n,e,t,i){let r=ze(null);try{let[s,o,a]=n.inputs[t],l=null;(o&Hl.SignalBased)!==0&&(l=e[s][oi]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):a!==null&&(i=a.call(e,i)),n.setInput!==null?n.setInput(e,l,i,t,s):zg(e,l,s,i)}finally{ze(r)}}function jy(n,e,t,i,r){let s=Ai(),o=i&2;try{Ar(-1),o&&e.length>Sn&&Wy(n,e,Sn,!1),vt(o?2:0,r),t(i,r)}finally{Ar(s),vt(o?3:1,r)}}function gh(n,e,t){YE(n,e,t),(t.flags&64)===64&&ZE(n,e,t)}function $y(n,e,t=Ii){let i=e.localNames;if(i!==null){let r=e.index+1;for(let s=0;s<i.length;s+=2){let o=i[s+1],a=o===-1?t(e,n):n[o];n[r++]=a}}}function GE(n,e,t,i){let s=i.get(_E,Ry)||t===ui.ShadowDom,o=n.selectRootElement(e,s);if(o?.tagName?.toLowerCase()==="script")throw new tt(905,!1);return WE(o),o}function WE(n){jE(n)}var jE=()=>null;function $E(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function qE(n,e,t,i,r,s,o,a){if(!a&&yh(e,n,t,i,r)){Ro(e)&&XE(t,e.index);return}if(e.type&3){let l=Ii(e,t);i=$E(i),r=o!=null?o(r,e.value||"",i):r,s.setProperty(l,i,r)}else e.type&12}function XE(n,e){let t=Ki(e,n);t[Le]&16||(t[Le]|=64)}function YE(n,e,t){let i=t.directiveStart,r=t.directiveEnd;Ro(t)&&zE(e,t,n.data[i+t.componentOffset]),n.firstCreatePass||fy(t,e);let s=t.initialInputs;for(let o=i;o<r;o++){let a=n.data[o],l=_l(e,n,o,t);if(Po(l,e),s!==null&&KE(e,o-i,l,a,t,s),Nr(a)){let c=Ki(t.index,e);c[Ht]=_l(e,n,o,t)}}}function ZE(n,e,t){let i=t.directiveStart,r=t.directiveEnd,s=t.index,o=RM();try{Ar(s);for(let a=i;a<r;a++){let l=n.data[a],c=e[a];nf(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&JE(l,c)}}finally{Ar(-1),nf(o)}}function JE(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function qy(n,e){let t=n.directiveRegistry,i=null;if(t)for(let r=0;r<t.length;r++){let s=t[r];LE(e,s.selectors,!1)&&(i??=[],Nr(s)?i.unshift(s):i.push(s))}return i}function KE(n,e,t,i,r,s){let o=s[e];if(o!==null)for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];hf(i,t,l,c)}}function QE(n,e){let t=n[ms],i=t?t.get(Ti,null):null;i&&i.handleError(e)}function yh(n,e,t,i,r){let s=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],a=!1;if(o)for(let l=0;l<o.length;l+=2){let c=o[l],u=o[l+1],d=e.data[c];hf(d,t[c],u,r),a=!0}if(s)for(let l of s){let c=t[l],u=e.data[l];hf(u,c,i,r),a=!0}return a}function eb(n,e){let t=Ki(e,n),i=t[ke];tb(i,t);let r=t[Ci];r!==null&&t[xo]===null&&(t[xo]=Py(r,t[ms])),vt(18),vh(i,t,t[Ht]),vt(19,t[Ht])}function tb(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function vh(n,e,t){Qf(e);try{let i=n.viewQuery;i!==null&&df(1,i,t);let r=n.template;r!==null&&jy(n,e,r,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[wi]?.finishViewCreation(n),n.staticContentQueries&&Ly(n,e),n.staticViewQueries&&df(2,n.viewQuery,t);let s=n.components;s!==null&&nb(e,s)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{e[Le]&=-5,eh()}}function nb(n,e){for(let t=0;t<e.length;t++)eb(n,e[t])}function Vl(n,e,t,i){let r=ze(null);try{let s=e.tView,a=n[Le]&4096?4096:16,l=ph(n,s,t,a,null,e,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=n[e.index];l[Cr]=c;let u=n[wi];return u!==null&&(l[wi]=u.createEmbeddedView(s)),vh(s,l,t),l}finally{ze(r)}}function So(n,e){return!e||e.firstChild===null||Sy(n)}var ib;function _h(n,e){return ib(n,e)}var Qi=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(Qi||{});function Xy(n){return(n.flags&32)===32}function fs(n,e,t,i,r){if(i!=null){let s,o=!1;Di(i)?s=i:wr(i)&&(o=!0,i=i[Ci]);let a=ci(i);n===0&&t!==null?r==null?Uy(e,t,a):bl(e,t,a,r||null,!0):n===1&&t!==null?bl(e,t,a,r||null,!0):n===2?TE(e,a,o):n===3&&e.destroyNode(a),s!=null&&mb(e,n,s,t,r)}}function rb(n,e){Yy(n,e),e[Ci]=null,e[Jn]=null}function sb(n,e,t,i,r,s){i[Ci]=r,i[Jn]=e,Gl(n,i,t,1,r,s)}function Yy(n,e){e[Ji].changeDetectionScheduler?.notify(9),Gl(n,e,e[nn],2,null,null)}function ob(n){let e=n[Mo];if(!e)return Hd(n[ke],n);for(;e;){let t=null;if(wr(e))t=e[Mo];else{let i=e[Qt];i&&(t=i)}if(!t){for(;e&&!e[Zn]&&e!==n;)wr(e)&&Hd(e[ke],e),e=e[tn];e===null&&(e=n),wr(e)&&Hd(e[ke],e),t=e&&e[Zn]}e=t}}function xh(n,e){let t=n[gs],i=t.indexOf(e);t.splice(i,1)}function zl(n,e){if(Es(e))return;let t=e[nn];t.destroyNode&&Gl(n,e,t,3,null,null),ob(e)}function Hd(n,e){if(Es(e))return;let t=ze(null);try{e[Le]&=-129,e[Le]|=256,e[Ln]&&vd(e[Ln]),lb(n,e),ab(n,e),e[ke].type===1&&e[nn].destroy();let i=e[Cr];if(i!==null&&Di(e[tn])){i!==e[tn]&&xh(i,e);let r=e[wi];r!==null&&r.detachView(n)}cf(e)}finally{ze(t)}}function ab(n,e){let t=n.cleanup,i=e[hl];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]=="string"){let a=t[o+3];a>=0?i[a]():i[-a].unsubscribe(),o+=2}else{let a=i[t[o+1]];t[o].call(a)}i!==null&&(e[hl]=null);let r=e[Yi];if(r!==null){e[Yi]=null;for(let o=0;o<r.length;o++){let a=r[o];a()}}let s=e[pl];if(s!==null){e[pl]=null;for(let o of s)o.destroy()}}function lb(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let i=0;i<t.length;i+=2){let r=e[t[i]];if(!(r instanceof Eo)){let s=t[i+1];if(Array.isArray(s))for(let o=0;o<s.length;o+=2){let a=r[s[o]],l=s[o+1];vt(4,a,l);try{l.call(a)}finally{vt(5,a,l)}}else{vt(4,r,s);try{s.call(r)}finally{vt(5,r,s)}}}}}function cb(n,e,t){return ub(n,e.parent,t)}function ub(n,e,t){let i=e;for(;i!==null&&i.type&168;)e=i,i=e.parent;if(i===null)return t[Ci];if(Ro(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===ui.None||r===ui.Emulated)return null}return Ii(i,t)}function db(n,e,t){return hb(n,e,t)}function fb(n,e,t){return n.type&40?Ii(n,t):null}var hb=fb,cg;function Mh(n,e,t,i){let r=cb(n,i,e),s=e[nn],o=i.parent||e[Jn],a=db(o,i,e);if(r!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)ag(s,r,t[l],a,!1);else ag(s,r,t,a,!1);cg!==void 0&&cg(s,i,e,t,r)}function mo(n,e){if(e!==null){let t=e.type;if(t&3)return Ii(e,n);if(t&4)return pf(-1,n[e.index]);if(t&8){let i=e.child;if(i!==null)return mo(n,i);{let r=n[e.index];return Di(r)?pf(-1,r):ci(r)}}else{if(t&128)return mo(n,e.next);if(t&32)return _h(e,n)()||ci(n[e.index]);{let i=Zy(n,e);if(i!==null){if(Array.isArray(i))return i[0];let r=Ir(n[li]);return mo(r,i)}else return mo(n,e.next)}}}return null}function Zy(n,e){if(e!==null){let i=n[li][Jn],r=e.projection;return i.projection[r]}return null}function pf(n,e){let t=Qt+n+1;if(t<e.length){let i=e[t],r=i[ke].firstChild;if(r!==null)return mo(i,r)}return e[Dr]}function Eh(n,e,t,i,r,s,o){for(;t!=null;){if(t.type===128){t=t.next;continue}let a=i[t.index],l=t.type;if(o&&e===0&&(a&&Po(ci(a),i),t.flags|=2),!Xy(t))if(l&8)Eh(n,e,t.child,i,r,s,!1),fs(e,n,r,a,s);else if(l&32){let c=_h(t,i),u;for(;u=c();)fs(e,n,r,u,s);fs(e,n,r,a,s)}else l&16?pb(n,e,i,t,r,s):fs(e,n,r,a,s);t=o?t.projectionNext:t.next}}function Gl(n,e,t,i,r,s){Eh(t,i,n.firstChild,e,r,s,!1)}function pb(n,e,t,i,r,s){let o=t[li],l=o[Jn].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let u=l[c];fs(e,n,r,u,s)}else{let c=l,u=o[tn];Sy(i)&&(c.flags|=128),Eh(n,e,c,u,r,s,!0)}}function mb(n,e,t,i,r){let s=t[Dr],o=ci(t);s!==o&&fs(e,n,i,s,r);for(let a=Qt;a<t.length;a++){let l=t[a];Gl(l[ke],l,n,e,i,s)}}function gb(n,e,t,i,r){if(e)r?n.addClass(t,i):n.removeClass(t,i);else{let s=i.indexOf("-")===-1?void 0:Qi.DashCase;r==null?n.removeStyle(t,i,s):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),s|=Qi.Important),n.setStyle(t,i,r,s))}}function Sl(n,e,t,i,r=!1){for(;t!==null;){if(t.type===128){t=r?t.projectionNext:t.next;continue}let s=e[t.index];s!==null&&i.push(ci(s)),Di(s)&&yb(s,i);let o=t.type;if(o&8)Sl(n,e,t.child,i);else if(o&32){let a=_h(t,e),l;for(;l=a();)i.push(l)}else if(o&16){let a=Zy(e,t);if(Array.isArray(a))i.push(...a);else{let l=Ir(e[li]);Sl(l[ke],l,a,i,!0)}}t=r?t.projectionNext:t.next}return i}function yb(n,e){for(let t=Qt;t<n.length;t++){let i=n[t],r=i[ke].firstChild;r!==null&&Sl(i[ke],i,r,e)}n[Dr]!==n[Ci]&&e.push(n[Dr])}function Jy(n){if(n[kd]!==null){for(let e of n[kd])e.impl.addSequence(e);n[kd].length=0}}var Ky=[];function vb(n){return n[Ln]??_b(n)}function _b(n){let e=Ky.pop()??Object.create(Mb);return e.lView=n,e}function xb(n){n.lView[Ln]!==n&&(n.lView=null,Ky.push(n))}var Mb=dn(Ut({},lo),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{Fl(n.lView)},consumerOnSignalRead(){this.lView[Ln]=this}});function Eb(n){let e=n[Ln]??Object.create(bb);return e.lView=n,e}var bb=dn(Ut({},lo),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=Ir(n.lView);for(;e&&!Qy(e[ke]);)e=Ir(e);e&&qg(e)},consumerOnSignalRead(){this.lView[Ln]=this}});function Qy(n){return n.type!==2}function ev(n){if(n[pl]===null)return;let e=!0;for(;e;){let t=!1;for(let i of n[pl])i.dirty&&(t=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));e=t&&!!(n[Le]&8192)}}var Sb=100;function tv(n,e=!0,t=0){let r=n[Ji].rendererFactory,s=!1;s||r.begin?.();try{wb(n,t)}catch(o){throw e&&QE(n,o),o}finally{s||r.end?.()}}function wb(n,e){let t=Kg();try{Ym(!0),mf(n,e);let i=0;for(;Ll(n);){if(i===Sb)throw new tt(103,!1);i++,mf(n,1)}}finally{Ym(t)}}function Tb(n,e,t,i){if(Es(e))return;let r=e[Le],s=!1,o=!1;Qf(e);let a=!0,l=null,c=null;s||(Qy(n)?(c=vb(e),l=Wa(c)):fd()===null?(a=!1,c=Eb(e),l=Wa(c)):e[Ln]&&(vd(e[Ln]),e[Ln]=null));try{$g(e),DM(n.bindingStartIndex),t!==null&&jy(n,e,t,2,i);let u=(r&3)===3;if(!s)if(u){let h=n.preOrderCheckHooks;h!==null&&nl(e,h,null)}else{let h=n.preOrderHooks;h!==null&&il(e,h,0,null),Ud(e,0)}if(o||Cb(e),ev(e),nv(e,0),n.contentQueries!==null&&Ly(n,e),!s)if(u){let h=n.contentCheckHooks;h!==null&&nl(e,h)}else{let h=n.contentHooks;h!==null&&il(e,h,1),Ud(e,1)}Ib(n,e);let d=n.components;d!==null&&rv(e,d,0);let f=n.viewQuery;if(f!==null&&df(2,f,i),!s)if(u){let h=n.viewCheckHooks;h!==null&&nl(e,h)}else{let h=n.viewHooks;h!==null&&il(e,h,2),Ud(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[Od]){for(let h of e[Od])h();e[Od]=null}s||(Jy(e),e[Le]&=-73)}catch(u){throw s||Fl(e),u}finally{c!==null&&(gd(c,l),a&&xb(c)),eh()}}function nv(n,e){for(let t=Cy(n);t!==null;t=Dy(t))for(let i=Qt;i<t.length;i++){let r=t[i];iv(r,e)}}function Cb(n){for(let e=Cy(n);e!==null;e=Dy(e)){if(!(e[Le]&2))continue;let t=e[gs];for(let i=0;i<t.length;i++){let r=t[i];qg(r)}}}function Db(n,e,t){vt(18);let i=Ki(e,n);iv(i,t),vt(19,i[Ht])}function iv(n,e){Xf(n)&&mf(n,e)}function mf(n,e){let i=n[ke],r=n[Le],s=n[Ln],o=!!(e===0&&r&16);if(o||=!!(r&64&&e===0),o||=!!(r&1024),o||=!!(s?.dirty&&yd(s)),o||=!1,s&&(s.dirty=!1),n[Le]&=-9217,o)Tb(i,n,i.template,n[Ht]);else if(r&8192){ev(n),nv(n,1);let a=i.components;a!==null&&rv(n,a,1),Jy(n)}}function rv(n,e,t){for(let i=0;i<e.length;i++)Db(n,e[i],t)}function Ib(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let i=0;i<t.length;i++){let r=t[i];if(r<0)Ar(~r);else{let s=r,o=t[++i],a=t[++i];AM(o,s);let l=e[s];vt(24,l),a(2,l),vt(25,l)}}}finally{Ar(-1)}}function bh(n,e){let t=Kg()?64:1088;for(n[Ji].changeDetectionScheduler?.notify(e);n;){n[Le]|=t;let i=Ir(n);if(gl(n)&&!i)return n;n=i}return null}function sv(n,e,t,i){return[n,!0,0,e,null,i,null,t,null,null]}function ov(n,e){let t=Qt+e;if(t<n.length)return n[t]}function Wl(n,e,t,i=!0){let r=e[ke];if(Ab(r,e,n,t),i){let o=pf(t,n),a=e[nn],l=a.parentNode(n[Dr]);l!==null&&sb(r,n[Jn],a,e,l,o)}let s=e[xo];s!==null&&s.firstChild!==null&&(s.firstChild=null)}function av(n,e){let t=wo(n,e);return t!==void 0&&zl(t[ke],t),t}function wo(n,e){if(n.length<=Qt)return;let t=Qt+e,i=n[t];if(i){let r=i[Cr];r!==null&&r!==n&&xh(r,i),e>0&&(n[t-1][Zn]=i[Zn]);let s=ul(n,Qt+e);rb(i[ke],i);let o=s[wi];o!==null&&o.detachView(s[ke]),i[tn]=null,i[Zn]=null,i[Le]&=-129}return i}function Ab(n,e,t,i){let r=Qt+i,s=t.length;i>0&&(t[r-1][Zn]=e),i<s-Qt?(e[Zn]=t[r],Ng(t,Qt+i,e)):(t.push(e),e[Zn]=null),e[tn]=t;let o=e[Cr];o!==null&&t!==o&&lv(o,e);let a=e[wi];a!==null&&a.insertView(n),ef(e),e[Le]|=128}function lv(n,e){let t=n[gs],i=e[tn];if(wr(i))n[Le]|=2;else{let r=i[tn][li];e[li]!==r&&(n[Le]|=2)}t===null?n[gs]=[e]:t.push(e)}var Sh=class{_lView;_cdRefInjectingView;notifyErrorHandler;_appRef=null;_attachedToViewContainer=!1;get rootNodes(){let e=this._lView,t=e[ke];return Sl(t,e,t.firstChild,[])}constructor(e,t,i=!0){this._lView=e,this._cdRefInjectingView=t,this.notifyErrorHandler=i}get context(){return this._lView[Ht]}set context(e){this._lView[Ht]=e}get destroyed(){return Es(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[tn];if(Di(e)){let t=e[ml],i=t?t.indexOf(this):-1;i>-1&&(wo(e,i),ul(t,i))}this._attachedToViewContainer=!1}zl(this._lView[ke],this._lView)}onDestroy(e){Xg(this._lView,e)}markForCheck(){bh(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Le]&=-129}reattach(){ef(this._lView),this._lView[Le]|=128}detectChanges(){this._lView[Le]|=1024,tv(this._lView,this.notifyErrorHandler)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new tt(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=gl(this._lView),t=this._lView[Cr];t!==null&&!e&&xh(t,this._lView),Yy(this._lView[ke],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new tt(902,!1);this._appRef=e;let t=gl(this._lView),i=this._lView[Cr];i!==null&&!t&&lv(i,this._lView),ef(this._lView)}};var To=(()=>{class n{static __NG_ELEMENT_ID__=Pb}return n})(),Rb=To,Nb=class extends Rb{_declarationLView;_declarationTContainer;elementRef;constructor(e,t,i){super(),this._declarationLView=e,this._declarationTContainer=t,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,t){return this.createEmbeddedViewImpl(e,t)}createEmbeddedViewImpl(e,t,i){let r=Vl(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:t,dehydratedView:i});return new Sh(r)}};function Pb(){return wh(tr(),gt())}function wh(n,e){return n.type&4?new Nb(e,n,Ss(n,e)):null}function jl(n,e,t,i,r){let s=n.data[e];if(s===null)s=Lb(n,e,t,i,r),IM()&&(s.flags|=32);else if(s.type&64){s.type=t,s.value=i,s.attrs=r;let o=wM();s.injectorIndex=o===null?-1:o.injectorIndex}return bs(s,!0),s}function Lb(n,e,t,i,r){let s=Zg(),o=Jg(),a=o?s:s&&s.parent,l=n.data[e]=Ob(n,a,t,e,i,r);return Fb(n,l,s,o),l}function Fb(n,e,t,i){n.firstChild===null&&(n.firstChild=e),t!==null&&(i?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function Ob(n,e,t,i,r,s){let o=e?e.injectorIndex:-1,a=0;return EM()&&(a|=128),{type:t,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,namespace:sy(),attrs:s,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var FN=new RegExp(`^(\\d+)*(${vE}|${yE})*(.*)`);var kb=()=>null;function Co(n,e){return kb(n,e)}var Ub=class{},cv=class{},gf=class{resolveComponentFactory(e){throw Error(`No component factory found for ${Pn(e)}.`)}},Th=class{static NULL=new gf},_s=class{};var Bb=(()=>{class n{static \u0275prov=Ct({token:n,providedIn:"root",factory:()=>null})}return n})();var Vd={},yf=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,i){i=Rl(i);let r=this.injector.get(e,Vd,i);return r!==Vd||t===Vd?r:this.parentInjector.get(e,t,i)}};function ug(n,e,t){let i=t?n.styles:null,r=t?n.classes:null,s=0;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];if(typeof a=="number")s=a;else if(s==1)r=$d(r,a);else if(s==2){let l=a,c=e[++o];i=$d(i,l+": "+c+";")}}t?n.styles=i:n.stylesWithoutHost=i,t?n.classes=r:n.classesWithoutHost=r}function uv(n,e=We.Default){let t=gt();if(t===null)return pt(n,e);let i=tr();return gy(i,t,Yn(n),e)}function dv(n,e,t,i,r){let s=i===null?null:{"":-1},o=r(n,t);if(o!==null){let a,l=null,c=null,u=Vb(o);u===null?a=o:[a,l,c]=u,Wb(n,e,t,a,s,l,c)}s!==null&&i!==null&&Hb(t,i,s)}function Hb(n,e,t){let i=n.localNames=[];for(let r=0;r<e.length;r+=2){let s=t[e[r+1]];if(s==null)throw new tt(-301,!1);i.push(e[r],s)}}function Vb(n){let e=null,t=!1;for(let o=0;o<n.length;o++){let a=n[o];if(o===0&&Nr(a)&&(e=a),a.findHostDirectiveDefs!==null){t=!0;break}}if(!t)return null;let i=null,r=null,s=null;for(let o of n)o.findHostDirectiveDefs!==null&&(i??=[],r??=new Map,s??=new Map,zb(o,i,s,r)),o===e&&(i??=[],i.push(o));return i!==null?(i.push(...e===null?n:n.slice(1)),[i,r,s]):null}function zb(n,e,t,i){let r=e.length;n.findHostDirectiveDefs(n,e,i),t.set(n,[r,e.length-1])}function Gb(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function Wb(n,e,t,i,r,s,o){let a=i.length,l=!1;for(let f=0;f<a;f++){let h=i[f];!l&&Nr(h)&&(l=!0,Gb(n,t,f)),qM(fy(t,e),n,h.type)}Zb(t,n.data.length,a);for(let f=0;f<a;f++){let h=i[f];h.providersResolver&&h.providersResolver(h)}let c=!1,u=!1,d=Gy(n,e,a,null);a>0&&(t.directiveToIndex=new Map);for(let f=0;f<a;f++){let h=i[f];if(t.mergedAttrs=ih(t.mergedAttrs,h.hostAttrs),$b(n,t,e,d,h),Yb(d,h,r),o!==null&&o.has(h)){let[y,m]=o.get(h);t.directiveToIndex.set(h.type,[d,y+t.directiveStart,m+t.directiveStart])}else(s===null||!s.has(h))&&t.directiveToIndex.set(h.type,d);h.contentQueries!==null&&(t.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(t.flags|=64);let g=h.type.prototype;!c&&(g.ngOnChanges||g.ngOnInit||g.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!u&&(g.ngOnChanges||g.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),u=!0),d++}jb(n,t,s)}function jb(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++){let r=n.data[i];if(t===null||!t.has(r))dg(0,e,r,i),dg(1,e,r,i),hg(e,i,!1);else{let s=t.get(r);fg(0,e,s,i),fg(1,e,s,i),hg(e,i,!0)}}}function dg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o;n===0?o=e.inputs??={}:o=e.outputs??={},o[s]??=[],o[s].push(i),fv(e,s)}}function fg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o=r[s],a;n===0?a=e.hostDirectiveInputs??={}:a=e.hostDirectiveOutputs??={},a[o]??=[],a[o].push(i,s),fv(e,o)}}function fv(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function hg(n,e,t){let{attrs:i,inputs:r,hostDirectiveInputs:s}=n;if(i===null||!t&&r===null||t&&s===null||fh(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,a=0;for(;a<i.length;){let l=i[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!t&&r.hasOwnProperty(l)){let c=r[l];for(let u of c)if(u===e){o??=[],o.push(l,i[a+1]);break}}else if(t&&s.hasOwnProperty(l)){let c=s[l];for(let u=0;u<c.length;u+=2)if(c[u]===e){o??=[],o.push(c[u+1],i[a+1]);break}}a+=2}n.initialInputs??=[],n.initialInputs.push(o)}function $b(n,e,t,i,r){n.data[i]=r;let s=r.factory||(r.factory=yo(r.type,!0)),o=new Eo(s,Nr(r),uv);n.blueprint[i]=o,t[i]=o,qb(n,e,i,Gy(n,t,r.hostVars,Kn),r)}function qb(n,e,t,i,r){let s=r.hostBindings;if(s){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let a=~e.index;Xb(o)!=a&&o.push(a),o.push(t,i,s)}}function Xb(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function Yb(n,e,t){if(t){if(e.exportAs)for(let i=0;i<e.exportAs.length;i++)t[e.exportAs[i]]=n;Nr(e)&&(t[""]=n)}}function Zb(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function hv(n,e,t,i,r,s,o,a){let l=e.consts,c=ys(l,o),u=jl(e,n,2,i,c);return s&&dv(e,t,u,ys(l,a),r),u.mergedAttrs=ih(u.mergedAttrs,u.attrs),u.attrs!==null&&ug(u,u.attrs,!1),u.mergedAttrs!==null&&ug(u,u.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,u),u}function pv(n,e){ay(n,e),Vg(e)&&n.queries.elementEnd(e)}var vf=class extends Th{ngModule;constructor(e){super(),this.ngModule=e}resolveComponentFactory(e){let t=vo(e);return new wl(t,this.ngModule)}};function Jb(n){return Object.keys(n).map(e=>{let[t,i,r]=n[e],s={propName:t,templateName:e,isSignal:(i&Hl.SignalBased)!==0};return r&&(s.transform=r),s})}function Kb(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function Qb(n,e,t){let i=e instanceof Zi?e:e?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new yf(t,i):t}function eS(n){let e=n.get(_s,null);if(e===null)throw new tt(407,!1);let t=n.get(Bb,null),i=n.get(vs,null);return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:i}}function tS(n,e){let t=(n.selectors[0][0]||"div").toLowerCase();return ky(e,t,t==="svg"?dM:t==="math"?fM:null)}var wl=class extends cv{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=Jb(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=Kb(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){super(),this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=UE(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,i,r){vt(22);let s=ze(null);try{let o=this.componentDef,a=i?["ng-version","19.2.25"]:BE(this.componentDef.selectors[0]),l=hh(0,null,null,1,0,null,null,null,null,[a],null),c=Qb(o,r||this.ngModule,e),u=eS(c),d=u.rendererFactory.createRenderer(null,o),f=i?GE(d,i,o.encapsulation,c):tS(o,d),h=ph(null,l,null,512|zy(o),null,null,u,d,c,null,Py(f,c,!0));h[Sn]=f,Qf(h);let g=null;try{let y=hv(Sn,l,h,"#host",()=>[this.componentDef],!0,0);f&&(By(d,f,y),Po(f,h)),gh(l,h,y),Fy(l,y,h),pv(l,y),t!==void 0&&nS(y,this.ngContentSelectors,t),g=Ki(y.index,h),h[Ht]=g[Ht],vh(l,h,null)}catch(y){throw g!==null&&cf(g),cf(h),y}finally{vt(23),eh()}return new _f(this.componentType,h)}finally{ze(s)}}},_f=class extends Ub{_rootLView;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t){super(),this._rootLView=t,this._tNode=qf(t[ke],Sn),this.location=Ss(this._tNode,t),this.instance=Ki(this._tNode.index,t)[Ht],this.hostView=this.changeDetectorRef=new Sh(t,void 0,!1),this.componentType=e}setInput(e,t){let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let r=this._rootLView,s=yh(i,r[ke],r,e,t);this.previousInputValues.set(e,t);let o=Ki(i.index,r);bh(o,1)}get injector(){return new Tr(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function nS(n,e,t){let i=n.projection=[];for(let r=0;r<e.length;r++){let s=t[r];i.push(s!=null&&s.length?Array.from(s):null)}}var $l=(()=>{class n{static __NG_ELEMENT_ID__=iS}return n})();function iS(){let n=tr();return gv(n,gt())}var rS=$l,mv=class extends rS{_lContainer;_hostTNode;_hostLView;constructor(e,t,i){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=i}get element(){return Ss(this._hostTNode,this._hostLView)}get injector(){return new Tr(this._hostTNode,this._hostLView)}get parentInjector(){let e=rh(this._hostTNode,this._hostLView);if(cy(e)){let t=vl(e,this._hostLView),i=yl(e),r=t[ke].data[i+8];return new Tr(r,t)}else return new Tr(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=pg(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-Qt}createEmbeddedView(e,t,i){let r,s;typeof i=="number"?r=i:i!=null&&(r=i.index,s=i.injector);let o=Co(this._lContainer,e.ssrId),a=e.createEmbeddedViewImpl(t||{},s,o);return this.insertImpl(a,r,So(this._hostTNode,o)),a}createComponent(e,t,i,r,s){let o=e&&!oM(e),a;if(o)a=t;else{let g=t||{};a=g.index,i=g.injector,r=g.projectableNodes,s=g.environmentInjector||g.ngModuleRef}let l=o?e:new wl(vo(e)),c=i||this.parentInjector;if(!s&&l.ngModule==null){let y=(o?c:this.parentInjector).get(Zi,null);y&&(s=y)}let u=vo(l.componentType??{}),d=Co(this._lContainer,u?.id??null),f=d?.firstChild??null,h=l.create(c,r,f,s);return this.insertImpl(h.hostView,a,So(this._hostTNode,d)),h}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,i){let r=e._lView;if(mM(r)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=r[tn],c=new mv(l,l[Jn],l[tn]);c.detach(c.indexOf(e))}}let s=this._adjustIndex(t),o=this._lContainer;return Wl(o,r,s,i),e.attachToViewContainerRef(),Ng(zd(o),s,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=pg(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),i=wo(this._lContainer,t);i&&(ul(zd(this._lContainer),t),zl(i[ke],i))}detach(e){let t=this._adjustIndex(e,-1),i=wo(this._lContainer,t);return i&&ul(zd(this._lContainer),t)!=null?new Sh(i):null}_adjustIndex(e,t=0){return e??this.length+t}};function pg(n){return n[ml]}function zd(n){return n[ml]||(n[ml]=[])}function gv(n,e){let t,i=e[n.index];return Di(i)?t=i:(t=sv(i,e,null,n),e[n.index]=t,mh(e,t)),oS(t,e,n,i),new mv(t,n,e)}function sS(n,e){let t=n[nn],i=t.createComment(""),r=Ii(e,n),s=t.parentNode(r);return bl(t,s,i,t.nextSibling(r),!1),i}var oS=cS,aS=()=>!1;function lS(n,e,t){return aS(n,e,t)}function cS(n,e,t,i){if(n[Dr])return;let r;t.type&8?r=ci(i):r=sS(e,t),n[Dr]=r}var xf=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},Mf=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let i=e.contentQueries!==null?e.contentQueries[0]:t.length,r=[];for(let s=0;s<i;s++){let o=t.getByIndex(s),a=this.queries[o.indexInDeclarationView];r.push(a.clone())}return new n(r)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)Ch(e,t).matches!==null&&this.queries[t].setDirty()}},Ef=class{flags;read;predicate;constructor(e,t,i=null){this.flags=t,this.read=i,typeof e=="string"?this.predicate=yS(e):this.predicate=e}},bf=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let i=0;i<this.length;i++){let r=t!==null?t.length:0,s=this.getByIndex(i).embeddedTView(e,r);s&&(s.indexInDeclarationView=i,t!==null?t.push(s):t=[s])}return t!==null?new n(t):null}template(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Sf=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,i=e.parent;for(;i!==null&&i.type&8&&i.index!==t;)i=i.parent;return t===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let s=i[r];this.matchTNodeWithReadOption(e,t,uS(t,s)),this.matchTNodeWithReadOption(e,t,rl(t,e,s,!1,!1))}else i===To?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,rl(t,e,i,!1,!1))}matchTNodeWithReadOption(e,t,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===No||r===$l||r===To&&t.type&4)this.addMatch(t.index,-2);else{let s=rl(t,e,r,!1,!1);s!==null&&this.addMatch(t.index,s)}else this.addMatch(t.index,i)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function uS(n,e){let t=n.localNames;if(t!==null){for(let i=0;i<t.length;i+=2)if(t[i]===e)return t[i+1]}return null}function dS(n,e){return n.type&11?Ss(n,e):n.type&4?wh(n,e):null}function fS(n,e,t,i){return t===-1?dS(e,n):t===-2?hS(n,e,i):_l(n,n[ke],t,e)}function hS(n,e,t){if(t===No)return Ss(e,n);if(t===To)return wh(e,n);if(t===$l)return gv(e,n)}function yv(n,e,t,i){let r=e[wi].queries[i];if(r.matches===null){let s=n.data,o=t.matches,a=[];for(let l=0;o!==null&&l<o.length;l+=2){let c=o[l];if(c<0)a.push(null);else{let u=s[c];a.push(fS(e,u,o[l+1],t.metadata.read))}}r.matches=a}return r.matches}function wf(n,e,t,i){let r=n.queries.getByIndex(t),s=r.matches;if(s!==null){let o=yv(n,e,r,t);for(let a=0;a<s.length;a+=2){let l=s[a];if(l>0)i.push(o[a/2]);else{let c=s[a+1],u=e[-l];for(let d=Qt;d<u.length;d++){let f=u[d];f[Cr]===f[tn]&&wf(f[ke],f,c,i)}if(u[gs]!==null){let d=u[gs];for(let f=0;f<d.length;f++){let h=d[f];wf(h[ke],h,c,i)}}}}}return i}function pS(n,e){return n[wi].queries[e].queryList}function mS(n,e,t){let i=new lf((t&4)===4);return vM(n,e,i,i.destroy),(e[wi]??=new Mf).queries.push(new xf(i))-1}function gS(n,e,t){let i=wn();return i.firstCreatePass&&(vS(i,new Ef(n,e,t),-1),(e&2)===2&&(i.staticViewQueries=!0)),mS(i,gt(),e)}function yS(n){return n.split(",").map(e=>e.trim())}function vS(n,e,t){n.queries===null&&(n.queries=new bf),n.queries.track(new Sf(e,t))}function Ch(n,e){return n.queries.getByIndex(e)}function _S(n,e){let t=n[ke],i=Ch(t,e);return i.crossesNgTemplate?wf(t,n,e,[]):yv(t,n,i,e)}var Tf=class{};var Tl=class extends Tf{injector;componentFactoryResolver=new vf(this);instance=null;constructor(e){super();let t=new _o([...e.providers,{provide:Tf,useValue:this},{provide:Th,useValue:this.componentFactoryResolver}],e.parent||jf(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function xS(n,e,t=null){return new Tl({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var MS=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let i=Fg(!1,t.type),r=i.length>0?xS([i],this._injector,`Standalone[${t.type.name}]`):null;this.cachedInjectors.set(t,r)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=Ct({token:n,providedIn:"environment",factory:()=>new n(pt(Zi))})}return n})();function di(n){return Sg(()=>{let e=TS(n),t=dn(Ut({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection===wy.OnPush,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?r=>r.get(MS).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,signals:n.signals??!1,data:n.data||{},encapsulation:n.encapsulation||ui.Emulated,styles:n.styles||bn,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&Bl("NgStandalone"),CS(t);let i=n.dependencies;return t.directiveDefs=mg(i,!1),t.pipeDefs=mg(i,!0),t.id=DS(t),t})}function ES(n){return vo(n)||$x(n)}function bS(n){return n!==null}function Dh(n){return Sg(()=>({type:n.type,bootstrap:n.bootstrap||bn,declarations:n.declarations||bn,imports:n.imports||bn,exports:n.exports||bn,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function SS(n,e){if(n==null)return ps;let t={};for(let i in n)if(n.hasOwnProperty(i)){let r=n[i],s,o,a,l;Array.isArray(r)?(a=r[0],s=r[1],o=r[2]??s,l=r[3]||null):(s=r,o=r,a=Hl.None,l=null),t[s]=[i,a,l],e[s]=o}return t}function wS(n){if(n==null)return ps;let e={};for(let t in n)n.hasOwnProperty(t)&&(e[n[t]]=t);return e}function TS(n){let e={};return{type:n.type,providersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||ps,exportAs:n.exportAs||null,standalone:n.standalone??!0,signals:n.signals===!0,selectors:n.selectors||bn,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,findHostDirectiveDefs:null,hostDirectives:null,inputs:SS(n.inputs,e),outputs:wS(n.outputs),debugInfo:null}}function CS(n){n.features?.forEach(e=>e(n))}function mg(n,e){if(!n)return null;let t=e?qx:ES;return()=>(typeof n=="function"?n():n).map(i=>t(i)).filter(bS)}function DS(n){let e=0,t=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.signals,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let s of i.join("|"))e=Math.imul(31,e)+s.charCodeAt(0)<<0;return e+=2147483648,"c"+e}function er(n,e,t){let i=n[e];return Object.is(i,t)?!1:(n[e]=t,!0)}function IS(n,e,t,i){let r=er(n,e,t);return er(n,e+1,i)||r}function AS(n,e,t,i,r,s,o,a,l){let c=e.consts,u=jl(e,n,4,o||null,a||null);Yg()&&dv(e,t,u,ys(c,l),qy),u.mergedAttrs=ih(u.mergedAttrs,u.attrs),ay(e,u);let d=u.tView=hh(2,u,i,r,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,c,null);return e.queries!==null&&(e.queries.template(e,u),d.queries=e.queries.embeddedTView(u)),u}function Cf(n,e,t,i,r,s,o,a,l,c){let u=t+Sn,d=e.firstCreatePass?AS(u,e,n,i,r,s,o,a,l):e.data[u];bs(d,!1);let f=RS(e,n,d,t);th()&&Mh(e,n,f,d),Po(f,n);let h=sv(f,n,f,d);return n[u]=h,mh(n,h),lS(h,d,n),$f(d)&&gh(e,n,d),l!=null&&$y(n,d,c),d}function Yt(n,e,t,i,r,s,o,a){let l=gt(),c=wn(),u=ys(c.consts,s);return Cf(l,c,n,e,t,i,r,u,o,a),Yt}var RS=NS;function NS(n,e,t,i){return nh(!0),e[nn].createComment("")}var vv=new ot("");var PS=(()=>{class n{static \u0275prov=Ct({token:n,providedIn:"root",factory:()=>new Df})}return n})(),Df=class{queuedEffectCount=0;queues=new Map;schedule(e){this.enqueue(e)}remove(e){let t=e.zone,i=this.queues.get(t);i.has(e)&&(i.delete(e),this.queuedEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let i=this.queues.get(t);i.has(e)||(this.queuedEffectCount++,i.add(e))}flush(){for(;this.queuedEffectCount>0;)for(let[e,t]of this.queues)e===null?this.flushQueue(t):e.run(()=>this.flushQueue(t))}flushQueue(e){for(let t of e)e.delete(t),this.queuedEffectCount--,t.run()}};function _v(n){return!!n&&typeof n.then=="function"}function LS(n){return!!n&&typeof n.subscribe=="function"}var FS=new ot("");var xv=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,i)=>{this.resolve=t,this.reject=i});appInits=Ge(FS,{optional:!0})??[];injector=Ge(bo);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let r of this.appInits){let s=Ug(this.injector,r);if(_v(s))t.push(s);else if(LS(s)){let o=new Promise((a,l)=>{s.subscribe({complete:a,error:l})});t.push(o)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{i()}).catch(r=>{this.reject(r)}),t.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ct({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),OS=new ot("");function kS(){xd(()=>{throw new tt(600,!1)})}function US(n){return n.isBoundToModule}var BS=10;var Do=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=Ge(aE);afterRenderManager=Ge(xE);zonelessEnabled=Ge(sh);rootEffectScheduler=Ge(PS);dirtyFlags=0;tracingSnapshot=null;externalTestViews=new Set;afterTick=new qi;get allViews(){return[...this.externalTestViews.keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];isStable=Ge(kl).hasPendingTasks.pipe(Pd(t=>!t));constructor(){Ge(Ul,{optional:!0})}whenStable(){let t;return new Promise(i=>{t=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{t.unsubscribe()})}_injector=Ge(Zi);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,i){return this.bootstrapImpl(t,i)}bootstrapImpl(t,i,r=bo.NULL){vt(10);let s=t instanceof cv;if(!this._injector.get(xv).done){let h="";throw new tt(405,h)}let a;s?a=t:a=this._injector.get(Th).resolveComponentFactory(t),this.componentTypes.push(a.componentType);let l=US(a)?void 0:this._injector.get(Tf),c=i||a.selector,u=a.create(r,[],c,l),d=u.location.nativeElement,f=u.injector.get(vv,null);return f?.registerApplication(d),u.onDestroy(()=>{this.detachView(u.hostView),sl(this.components,u),f?.unregisterApplication(d)}),this._loadComponent(u),vt(11,u),u}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){vt(12),this.tracingSnapshot!==null?this.tracingSnapshot.run(Ny.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw new tt(101,!1);let t=ze(null);try{this._runningTick=!0,this.synchronize()}catch(i){this.internalErrorHandler(i)}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,ze(t),this.afterTick.next(),vt(13)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(_s,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<BS;)vt(14),this.synchronizeOnce(),vt(15)}synchronizeOnce(){if(this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush()),this.dirtyFlags&7){let t=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i,notifyErrorHandler:r}of this.allViews)HS(i,r,t,this.zonelessEnabled);if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}else this._rendererFactory?.begin?.(),this._rendererFactory?.end?.();this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>Ll(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let i=t;this._views.push(i),i.attachToAppRef(this)}detachView(t){let i=t;sl(this._views,i),i.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView),this.tick(),this.components.push(t),this._injector.get(OS,[]).forEach(r=>r(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>sl(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new tt(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ct({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function sl(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function HS(n,e,t,i){if(!t&&!Ll(n))return;tv(n,e,t&&!i?0:1)}function VS(n,e,t,i){return er(n,Ol(),t)?e+al(t)+i:Kn}function zS(n,e,t,i,r,s){let o=CM(),a=IS(n,o,t,r);return Jf(2),a?e+al(t)+i+al(r)+s:Kn}function el(n,e){return n<<17|e<<2}function Rr(n){return n>>17&32767}function GS(n){return(n&2)==2}function WS(n,e){return n&131071|e<<17}function If(n){return n|2}function xs(n){return(n&131068)>>2}function Gd(n,e){return n&-131069|e<<2}function jS(n){return(n&1)===1}function Af(n){return n|1}function $S(n,e,t,i,r,s){let o=s?e.classBindings:e.styleBindings,a=Rr(o),l=xs(o);n[i]=t;let c=!1,u;if(Array.isArray(t)){let d=t;u=d[1],(u===null||Ao(d,u)>0)&&(c=!0)}else u=t;if(r)if(l!==0){let f=Rr(n[a+1]);n[i+1]=el(f,a),f!==0&&(n[f+1]=Gd(n[f+1],i)),n[a+1]=WS(n[a+1],i)}else n[i+1]=el(a,0),a!==0&&(n[a+1]=Gd(n[a+1],i)),a=i;else n[i+1]=el(l,0),a===0?a=i:n[l+1]=Gd(n[l+1],i),l=i;c&&(n[i+1]=If(n[i+1])),gg(n,u,i,!0),gg(n,u,i,!1),qS(e,u,n,i,s),o=el(a,l),s?e.classBindings=o:e.styleBindings=o}function qS(n,e,t,i,r){let s=r?n.residualClasses:n.residualStyles;s!=null&&typeof e=="string"&&Ao(s,e)>=0&&(t[i+1]=Af(t[i+1]))}function gg(n,e,t,i){let r=n[t+1],s=e===null,o=i?Rr(r):xs(r),a=!1;for(;o!==0&&(a===!1||s);){let l=n[o],c=n[o+1];XS(l,e)&&(a=!0,n[o+1]=i?Af(c):If(c)),o=i?Rr(c):xs(c)}a&&(n[t+1]=i?If(r):Af(r))}function XS(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?Ao(n,e)>=0:!1}var Xn={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function YS(n){return n.substring(Xn.key,Xn.keyEnd)}function ZS(n){return JS(n),Mv(n,Ev(n,0,Xn.textEnd))}function Mv(n,e){let t=Xn.textEnd;return t===e?-1:(e=Xn.keyEnd=KS(n,Xn.key=e,t),Ev(n,e,t))}function JS(n){Xn.key=0,Xn.keyEnd=0,Xn.value=0,Xn.valueEnd=0,Xn.textEnd=n.length}function Ev(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function KS(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function Ih(n,e,t){let i=gt(),r=Ol();if(er(i,r,e)){let s=wn(),o=FM();qE(s,o,i,n,e,i[nn],t,!1)}return Ih}function Rf(n,e,t,i,r){yh(e,n,t,r?"class":"style",i)}function Ah(n,e,t){return ew(n,e,t,!1),Ah}function ir(n){tw(aw,QS,n,!0)}function QS(n,e){for(let t=ZS(e);t>=0;t=Mv(e,t))Gf(n,YS(e),!0)}function ew(n,e,t,i){let r=gt(),s=wn(),o=Jf(2);if(s.firstUpdatePass&&Sv(s,n,o,i),e!==Kn&&er(r,o,e)){let a=s.data[Ai()];wv(s,a,r,r[nn],n,r[o+1]=cw(e,t),i,o)}}function tw(n,e,t,i){let r=wn(),s=Jf(2);r.firstUpdatePass&&Sv(r,null,s,i);let o=gt();if(t!==Kn&&er(o,s,t)){let a=r.data[Ai()];if(Tv(a,i)&&!bv(r,s)){let l=i?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(t=$d(l,t||"")),Rf(r,a,o,t,i)}else lw(r,a,o,o[nn],o[s+1],o[s+1]=ow(n,e,t),i,s)}}function bv(n,e){return e>=n.expandoStartIndex}function Sv(n,e,t,i){let r=n.data;if(r[t+1]===null){let s=r[Ai()],o=bv(n,t);Tv(s,i)&&e===null&&!o&&(e=!1),e=nw(r,s,e,i),$S(r,s,e,t,o,i)}}function nw(n,e,t,i){let r=NM(n),s=i?e.residualClasses:e.residualStyles;if(r===null)(i?e.classBindings:e.styleBindings)===0&&(t=Wd(null,n,e,t,i),t=Io(t,e.attrs,i),s=null);else{let o=e.directiveStylingLast;if(o===-1||n[o]!==r)if(t=Wd(r,n,e,t,i),s===null){let l=iw(n,e,i);l!==void 0&&Array.isArray(l)&&(l=Wd(null,n,e,l[1],i),l=Io(l,e.attrs,i),rw(n,e,i,l))}else s=sw(n,e,i)}return s!==void 0&&(i?e.residualClasses=s:e.residualStyles=s),t}function iw(n,e,t){let i=t?e.classBindings:e.styleBindings;if(xs(i)!==0)return n[Rr(i)]}function rw(n,e,t,i){let r=t?e.classBindings:e.styleBindings;n[Rr(r)]=i}function sw(n,e,t){let i,r=e.directiveEnd;for(let s=1+e.directiveStylingLast;s<r;s++){let o=n[s].hostAttrs;i=Io(i,o,t)}return Io(i,e.attrs,t)}function Wd(n,e,t,i,r){let s=null,o=t.directiveEnd,a=t.directiveStylingLast;for(a===-1?a=t.directiveStart:a++;a<o&&(s=e[a],i=Io(i,s.hostAttrs,r),s!==n);)a++;return n!==null&&(t.directiveStylingLast=a),i}function Io(n,e,t){let i=t?1:2,r=-1;if(e!==null)for(let s=0;s<e.length;s++){let o=e[s];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),Gf(n,o,t?!0:e[++s]))}return n===void 0?null:n}function ow(n,e,t){if(t==null||t==="")return bn;let i=[],r=Oy(t);if(Array.isArray(r))for(let s=0;s<r.length;s++)n(i,r[s],!0);else if(typeof r=="object")for(let s in r)r.hasOwnProperty(s)&&n(i,s,r[s]);else typeof r=="string"&&e(i,r);return i}function aw(n,e,t){let i=String(e);i!==""&&!i.includes(" ")&&Gf(n,i,t)}function lw(n,e,t,i,r,s,o,a){r===Kn&&(r=bn);let l=0,c=0,u=0<r.length?r[0]:null,d=0<s.length?s[0]:null;for(;u!==null||d!==null;){let f=l<r.length?r[l+1]:void 0,h=c<s.length?s[c+1]:void 0,g=null,y;u===d?(l+=2,c+=2,f!==h&&(g=d,y=h)):d===null||u!==null&&u<d?(l+=2,g=u):(c+=2,g=d,y=h),g!==null&&wv(n,e,t,i,g,y,o,a),u=l<r.length?r[l]:null,d=c<s.length?s[c]:null}}function wv(n,e,t,i,r,s,o,a){if(!(e.type&3))return;let l=n.data,c=l[a+1],u=jS(c)?yg(l,e,t,r,xs(c),o):void 0;if(!Cl(u)){Cl(s)||GS(c)&&(s=yg(l,null,t,r,a,o));let d=jg(Ai(),t);gb(i,o,d,r,s)}}function yg(n,e,t,i,r,s){let o=e===null,a;for(;r>0;){let l=n[r],c=Array.isArray(l),u=c?l[1]:l,d=u===null,f=t[r+1];f===Kn&&(f=d?bn:void 0);let h=d?Ld(f,i):u===i?f:void 0;if(c&&!Cl(h)&&(h=Ld(l,i)),Cl(h)&&(a=h,o))return a;let g=n[r+1];r=o?Rr(g):xs(g)}if(e!==null){let l=s?e.residualClasses:e.residualStyles;l!=null&&(a=Ld(l,i))}return a}function Cl(n){return n!==void 0}function cw(n,e){return n==null||n===""||(typeof e=="string"?n=n+e:typeof n=="object"&&(n=Pn(Oy(n)))),n}function Tv(n,e){return(n.flags&(e?8:16))!==0}var Nf=class{destroy(e){}updateValue(e,t){}swap(e,t){let i=Math.min(e,t),r=Math.max(e,t),s=this.detach(r);if(r-i>1){let o=this.detach(i);this.attach(i,s),this.attach(r,o)}else this.attach(i,s)}move(e,t){this.attach(t,this.detach(e))}};function jd(n,e,t,i,r){return n===t&&Object.is(e,i)?1:Object.is(r(n,e),r(t,i))?-1:0}function uw(n,e,t){let i,r,s=0,o=n.length-1,a=void 0;if(Array.isArray(e)){let l=e.length-1;for(;s<=o&&s<=l;){let c=n.at(s),u=e[s],d=jd(s,c,s,u,t);if(d!==0){d<0&&n.updateValue(s,u),s++;continue}let f=n.at(o),h=e[l],g=jd(o,f,l,h,t);if(g!==0){g<0&&n.updateValue(o,h),o--,l--;continue}let y=t(s,c),m=t(o,f),p=t(s,u);if(Object.is(p,m)){let x=t(l,h);Object.is(x,y)?(n.swap(s,o),n.updateValue(o,h),l--,o--):n.move(o,s),n.updateValue(s,u),s++;continue}if(i??=new Dl,r??=_g(n,s,o,t),Pf(n,i,s,p))n.updateValue(s,u),s++,o++;else if(r.has(p))i.set(y,n.detach(s)),o--;else{let x=n.create(s,e[s]);n.attach(s,x),s++,o++}}for(;s<=l;)vg(n,i,t,s,e[s]),s++}else if(e!=null){let l=e[Symbol.iterator](),c=l.next();for(;!c.done&&s<=o;){let u=n.at(s),d=c.value,f=jd(s,u,s,d,t);if(f!==0)f<0&&n.updateValue(s,d),s++,c=l.next();else{i??=new Dl,r??=_g(n,s,o,t);let h=t(s,d);if(Pf(n,i,s,h))n.updateValue(s,d),s++,o++,c=l.next();else if(!r.has(h))n.attach(s,n.create(s,d)),s++,o++,c=l.next();else{let g=t(s,u);i.set(g,n.detach(s)),o--}}}for(;!c.done;)vg(n,i,t,n.length,c.value),c=l.next()}for(;s<=o;)n.destroy(n.detach(o--));i?.forEach(l=>{n.destroy(l)})}function Pf(n,e,t,i){return e!==void 0&&e.has(i)?(n.attach(t,e.get(i)),e.delete(i),!0):!1}function vg(n,e,t,i,r){if(Pf(n,e,i,t(i,r)))n.updateValue(i,r);else{let s=n.create(i,r);n.attach(i,s)}}function _g(n,e,t,i){let r=new Set;for(let s=e;s<=t;s++)r.add(i(s,n.at(s)));return r}var Dl=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let i=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,i]of this.kvMap)if(e(i,t),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),e(i,t)}}};function Lt(n,e){Bl("NgControlFlow");let t=gt(),i=Ol(),r=t[i]!==Kn?t[i]:-1,s=r!==-1?Il(t,Sn+r):void 0,o=0;if(er(t,i,n)){let a=ze(null);try{if(s!==void 0&&av(s,o),n!==-1){let l=Sn+n,c=Il(t,l),u=kf(t[ke],l),d=Co(c,u.tView.ssrId),f=Vl(t,u,e,{dehydratedView:d});Wl(c,f,o,So(u,d))}}finally{ze(a)}}else if(s!==void 0){let a=ov(s,o);a!==void 0&&(a[Ht]=e)}}var Lf=class{lContainer;$implicit;$index;constructor(e,t,i){this.lContainer=e,this.$implicit=t,this.$index=i}get $count(){return this.lContainer.length-Qt}};function Cv(n){return n}var Ff=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,i){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=i}};function Fn(n,e,t,i,r,s,o,a,l,c,u,d,f){Bl("NgControlFlow");let h=gt(),g=wn(),y=l!==void 0,m=gt(),p=a?o.bind(m[li][Ht]):o,x=new Ff(y,p);m[Sn+n]=x,Cf(h,g,n+1,e,t,i,r,ys(g.consts,s)),y&&Cf(h,g,n+2,l,c,u,d,ys(g.consts,f))}var Of=class extends Nf{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,i){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=i}get length(){return this.lContainer.length-Qt}at(e){return this.getLView(e)[Ht].$implicit}attach(e,t){let i=t[xo];this.needsIndexUpdate||=e!==this.length,Wl(this.lContainer,t,e,So(this.templateTNode,i))}detach(e){return this.needsIndexUpdate||=e!==this.length-1,dw(this.lContainer,e)}create(e,t){let i=Co(this.lContainer,this.templateTNode.tView.ssrId),r=Vl(this.hostLView,this.templateTNode,new Lf(this.lContainer,t,e),{dehydratedView:i});return this.operationsCounter?.recordCreate(),r}destroy(e){zl(e[ke],e),this.operationsCounter?.recordDestroy()}updateValue(e,t){this.getLView(e)[Ht].$implicit=t}reset(){this.needsIndexUpdate=!1,this.operationsCounter?.reset()}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[Ht].$index=e}getLView(e){return fw(this.lContainer,e)}};function On(n){let e=ze(null),t=Ai();try{let i=gt(),r=i[ke],s=i[t],o=t+1,a=Il(i,o);if(s.liveCollection===void 0){let c=kf(r,o);s.liveCollection=new Of(a,i,c)}else s.liveCollection.reset();let l=s.liveCollection;if(uw(l,n,s.trackByFn),l.updateIndexes(),s.hasEmptyBlock){let c=Ol(),u=l.length===0;if(er(i,c,u)){let d=t+2,f=Il(i,d);if(u){let h=kf(r,d),g=Co(f,h.tView.ssrId),y=Vl(i,h,void 0,{dehydratedView:g});Wl(f,y,0,So(h,g))}else av(f,0)}}}finally{ze(e)}}function Il(n,e){return n[e]}function dw(n,e){return wo(n,e)}function fw(n,e){return ov(n,e)}function kf(n,e){return qf(n,e)}function te(n,e,t,i){let r=gt(),s=wn(),o=Sn+n,a=r[nn],l=s.firstCreatePass?hv(o,s,r,e,qy,Yg(),t,i):s.data[o],c=hw(s,r,l,a,e,n);r[o]=c;let u=$f(l);return bs(l,!0),By(a,c,l),!Xy(l)&&th()&&Mh(s,r,c,l),(_M()===0||u)&&Po(c,r),xM(),u&&(gh(s,r,l),Fy(s,l,r)),i!==null&&$y(r,l),te}function K(){let n=tr();Jg()?TM():(n=n.parent,bs(n,!1));let e=n;bM(e)&&SM(),MM();let t=wn();return t.firstCreatePass&&pv(t,e),e.classesWithoutHost!=null&&UM(e)&&Rf(t,e,gt(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&BM(e)&&Rf(t,e,gt(),e.stylesWithoutHost,!1),K}function rr(n,e,t,i){return te(n,e,t,i),K(),rr}var hw=(n,e,t,i,r,s)=>(nh(!0),ky(i,r,sy()));function hn(){return gt()}var Al="en-US";var pw=Al;function mw(n){typeof n=="string"&&(pw=n.toLowerCase().replace(/_/g,"-"))}function xg(n,e,t){return function i(r){if(r===Function)return t;let s=Ro(n)?Ki(n.index,e):e;bh(s,5);let o=e[Ht],a=Mg(e,o,t,r),l=i.__ngNextListenerFn__;for(;l;)a=Mg(e,o,l,r)&&a,l=l.__ngNextListenerFn__;return a}}function Mg(n,e,t,i){let r=ze(null);try{return vt(6,e,t),t(i)!==!1}catch(s){return gw(n,s),!1}finally{vt(7,e,t),ze(r)}}function gw(n,e){let t=n[ms],i=t?t.get(Ti,null):null;i&&i.handleError(e)}function Eg(n,e,t,i,r,s){let o=e[t],a=e[ke],c=a.data[t].outputs[i],u=o[c],d=a.firstCreatePass?Zf(a):null,f=Yf(e),h=u.subscribe(s),g=f.length;f.push(s,h),d&&d.push(r,n.index,g,-(g+1))}function jt(n,e,t,i){let r=gt(),s=wn(),o=tr();return vw(s,r,r[nn],o,n,e,i),jt}function yw(n,e,t,i){let r=n.cleanup;if(r!=null)for(let s=0;s<r.length-1;s+=2){let o=r[s];if(o===t&&r[s+1]===i){let a=e[hl],l=r[s+2];return a.length>l?a[l]:null}typeof o=="string"&&(s+=2)}return null}function vw(n,e,t,i,r,s,o){let a=$f(i),c=n.firstCreatePass?Zf(n):null,u=Yf(e),d=!0;if(i.type&3||o){let f=Ii(i,e),h=o?o(f):f,g=u.length,y=o?p=>o(ci(p[i.index])):i.index,m=null;if(!o&&a&&(m=yw(n,e,r,i.index)),m!==null){let p=m.__ngLastListenerFn__||m;p.__ngNextListenerFn__=s,m.__ngLastListenerFn__=s,d=!1}else{s=xg(i,e,s),EE(e,h,r,s);let p=t.listen(h,r,s);u.push(s,p),c&&c.push(r,y,g,g+1)}}else s=xg(i,e,s);if(d){let f=i.outputs?.[r],h=i.hostDirectiveOutputs?.[r];if(h&&h.length)for(let g=0;g<h.length;g+=2){let y=h[g],m=h[g+1];Eg(i,e,y,m,r,s)}if(f&&f.length)for(let g of f)Eg(i,e,g,r,r,s)}}function nt(n=1){return LM(n)}function Dv(n,e,t){gS(n,e,t)}function Iv(n){let e=gt(),t=wn(),i=Qg();Kf(i+1);let r=Ch(t,i);if(n.dirty&&pM(e)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let s=_S(e,i);n.reset(s,cE),n.notifyOnChanges()}return!0}return!1}function Av(){return pS(gt(),Qg())}function ie(n,e=""){let t=gt(),i=wn(),r=n+Sn,s=i.firstCreatePass?jl(i,r,1,e,null):i.data[r],o=_w(i,t,s,e,n);t[r]=o,th()&&Mh(i,t,o,s),bs(s,!1)}var _w=(n,e,t,i,r)=>(nh(!0),SE(e[nn],i));function Mt(n){return Et("",n,""),Mt}function Et(n,e,t){let i=gt(),r=VS(i,n,e,t);return r!==Kn&&Rv(i,Ai(),r),Et}function Fo(n,e,t,i,r){let s=gt(),o=zS(s,n,e,t,i,r);return o!==Kn&&Rv(s,Ai(),o),Fo}function Rv(n,e,t){let i=jg(e,n);wE(n[nn],i,t)}var xw={};function Oo(n){let e=wn(),t=gt(),i=n+Sn,r=jl(e,i,128,null,null);return bs(r,!1),hM(e,t,i,xw),Oo}var Mw=(()=>{class n{zone=Ge(en);changeDetectionScheduler=Ge(vs);applicationRef=Ge(Do);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.zone.run(()=>{this.applicationRef.tick()})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ct({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Ew({ngZoneFactory:n,ignoreChangesOutsideZone:e,scheduleInRootZone:t}){return n??=()=>new en(dn(Ut({},bw()),{scheduleInRootZone:t})),[{provide:en,useFactory:n},{provide:dl,multi:!0,useFactory:()=>{let i=Ge(Mw,{optional:!0});return()=>i.initialize()}},{provide:dl,multi:!0,useFactory:()=>{let i=Ge(Sw);return()=>{i.initialize()}}},e===!0?{provide:My,useValue:!0}:[],{provide:oh,useValue:t??_y}]}function bw(n){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:n?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:n?.runCoalescing??!1}}var Sw=(()=>{class n{subscription=new fn;initialized=!1;zone=Ge(en);pendingTasks=Ge(kl);initialize(){if(this.initialized)return;this.initialized=!0;let t=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(t=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{en.assertNotInAngularZone(),queueMicrotask(()=>{t!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(t),t=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{en.assertInAngularZone(),t??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ct({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var Nv=(()=>{class n{appRef=Ge(Do);taskService=Ge(kl);ngZone=Ge(en);zonelessEnabled=Ge(sh);tracing=Ge(Ul,{optional:!0});disableScheduling=Ge(My,{optional:!0})??!1;zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new fn;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Ml):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(Ge(oh,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{this.runningTick||this.cleanup()})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()})),this.disableScheduling||=!this.zonelessEnabled&&(this.ngZone instanceof El||!this.zoneIsDefined)}notify(t){if(!this.zonelessEnabled&&t===5)return;let i=!1;switch(t){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2,i=!0;break}case 12:{this.appRef.dirtyFlags|=16,i=!0;break}case 13:{this.appRef.dirtyFlags|=2,i=!0;break}case 11:{i=!0;break}default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick(i))return;let r=this.useMicrotaskScheduler?ng:Ey;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(t){return!(this.disableScheduling&&!t||this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Ml+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){throw this.taskService.remove(t),i}finally{this.cleanup()}this.useMicrotaskScheduler=!0,ng(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ct({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Pv(){return Bl("NgZoneless"),Xx([{provide:vs,useExisting:Nv},{provide:en,useClass:El},{provide:sh,useValue:!0},{provide:oh,useValue:!1},[]])}function ww(){return typeof $localize<"u"&&$localize.locale||Al}var Lv=new ot("",{providedIn:"root",factory:()=>Ge(Lv,We.Optional|We.SkipSelf)||ww()});var Uf=new ot(""),Tw=new ot("");function ho(n){return!n.moduleRef}function Cw(n){let e=ho(n)?n.r3Injector:n.moduleRef.injector,t=e.get(en);return t.run(()=>{ho(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=e.get(Ti,null),r;if(t.runOutsideAngular(()=>{r=t.onError.subscribe({next:s=>{i.handleError(s)}})}),ho(n)){let s=()=>e.destroy(),o=n.platformInjector.get(Uf);o.add(s),e.onDestroy(()=>{r.unsubscribe(),o.delete(s)})}else{let s=()=>n.moduleRef.destroy(),o=n.platformInjector.get(Uf);o.add(s),n.moduleRef.onDestroy(()=>{sl(n.allPlatformModules,n.moduleRef),r.unsubscribe(),o.delete(s)})}return Iw(i,t,()=>{let s=e.get(xv);return s.runInitializers(),s.donePromise.then(()=>{let o=e.get(Lv,Al);if(mw(o||Al),!e.get(Tw,!0))return ho(n)?e.get(Do):(n.allPlatformModules.push(n.moduleRef),n.moduleRef);if(ho(n)){let l=e.get(Do);return n.rootComponent!==void 0&&l.bootstrap(n.rootComponent),l}else return Dw(n.moduleRef,n.allPlatformModules),n.moduleRef})})})}function Dw(n,e){let t=n.injector.get(Do);if(n._bootstrapComponents.length>0)n._bootstrapComponents.forEach(i=>t.bootstrap(i));else if(n.instance.ngDoBootstrap)n.instance.ngDoBootstrap(t);else throw new tt(-403,!1);e.push(n)}function Iw(n,e,t){try{let i=t();return _v(i)?i.catch(r=>{throw e.runOutsideAngular(()=>n.handleError(r)),r}):i}catch(i){throw e.runOutsideAngular(()=>n.handleError(i)),i}}var ol=null;function Aw(n=[],e){return bo.create({name:e,providers:[{provide:Nl,useValue:"platform"},{provide:Uf,useValue:new Set([()=>ol=null])},...n]})}function Rw(n=[]){if(ol)return ol;let e=Aw(n);return ol=e,kS(),Nw(e),e}function Nw(n){let e=n.get(uh,null);Ug(n,()=>{e?.forEach(t=>t())})}function Fv(n){let{rootComponent:e,appProviders:t,platformProviders:i,platformRef:r}=n;vt(8);try{let s=r?.injector??Rw(i),o=[Ew({}),{provide:vs,useExisting:Nv},...t||[]],a=new Tl({providers:o,parent:s,debugName:"",runEnvironmentInitializers:!1});return Cw({r3Injector:a.injector,platformInjector:s,rootComponent:e})}catch(s){return Promise.reject(s)}finally{vt(9)}}function ws(n,e){return _d(n,e?.equal)}var bg=class{[oi];constructor(e){this[oi]=e}destroy(){this[oi].destroy()}};var fi=new ot("");var Ov=null;function Uo(){return Ov}function Rh(n){Ov??=n}var ko=class{};var kn=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=Dh({type:n});static \u0275inj=Bf({})}return n})();function Nh(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let i=t.indexOf("="),[r,s]=i==-1?[t,""]:[t.slice(0,i),t.slice(i+1)];if(r.trim()===e)return decodeURIComponent(s)}return null}var Ph="browser",kv="server";function ql(n){return n===kv}var Bo=class{};var Zl=new ot(""),kh=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,i){this._zone=i,t.forEach(r=>{r.manager=this}),this._plugins=t.slice().reverse()}addEventListener(t,i,r,s){return this._findPluginFor(i).addEventListener(t,i,r,s)}getZone(){return this._zone}_findPluginFor(t){let i=this._eventNameToPlugin.get(t);if(i)return i;if(i=this._plugins.find(s=>s.supports(t)),!i)throw new tt(5101,!1);return this._eventNameToPlugin.set(t,i),i}static \u0275fac=function(i){return new(i||n)(pt(Zl),pt(en))};static \u0275prov=Ct({token:n,factory:n.\u0275fac})}return n})(),Ho=class{_doc;constructor(e){this._doc=e}manager},Xl="ng-app-id";function Uv(n){for(let e of n)e.remove()}function Bv(n,e){let t=e.createElement("style");return t.textContent=n,t}function Lw(n,e,t,i){let r=n.head?.querySelectorAll(`style[${Xl}="${e}"],link[${Xl}="${e}"]`);if(r)for(let s of r)s.removeAttribute(Xl),s instanceof HTMLLinkElement?i.set(s.href.slice(s.href.lastIndexOf("/")+1),{usage:0,elements:[s]}):s.textContent&&t.set(s.textContent,{usage:0,elements:[s]})}function Fh(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var Uh=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;isServer;constructor(t,i,r,s={}){this.doc=t,this.appId=i,this.nonce=r,this.isServer=ql(s),Lw(t,i,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,i){for(let r of t)this.addUsage(r,this.inline,Bv);i?.forEach(r=>this.addUsage(r,this.external,Fh))}removeStyles(t,i){for(let r of t)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(t,i,r){let s=i.get(t);s?s.usage++:i.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(t,this.doc)))})}removeUsage(t,i){let r=i.get(t);r&&(r.usage--,r.usage<=0&&(Uv(r.elements),i.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])Uv(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(t,Bv(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(t,Fh(i,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,i){return this.nonce&&i.setAttribute("nonce",this.nonce),this.isServer&&i.setAttribute(Xl,this.appId),t.appendChild(i)}static \u0275fac=function(i){return new(i||n)(pt(fi),pt(ch),pt(dh,8),pt(Lo))};static \u0275prov=Ct({token:n,factory:n.\u0275fac})}return n})(),Lh={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Bh=/%COMP%/g;var Vv="%COMP%",Fw=`_nghost-${Vv}`,Ow=`_ngcontent-${Vv}`,kw=!0,Uw=new ot("",{providedIn:"root",factory:()=>kw});function Bw(n){return Ow.replace(Bh,n)}function Hw(n){return Fw.replace(Bh,n)}function zv(n,e){return e.map(t=>t.replace(Bh,n))}var Hh=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;platformId;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;platformIsServer;constructor(t,i,r,s,o,a,l,c=null,u=null){this.eventManager=t,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=s,this.doc=o,this.platformId=a,this.ngZone=l,this.nonce=c,this.tracingService=u,this.platformIsServer=ql(a),this.defaultRenderer=new Vo(t,o,l,this.platformIsServer,this.tracingService)}createRenderer(t,i){if(!t||!i)return this.defaultRenderer;this.platformIsServer&&i.encapsulation===ui.ShadowDom&&(i=dn(Ut({},i),{encapsulation:ui.Emulated}));let r=this.getOrCreateRenderer(t,i);return r instanceof Yl?r.applyToHost(t):r instanceof zo&&r.applyStyles(),r}getOrCreateRenderer(t,i){let r=this.rendererByCompId,s=r.get(i.id);if(!s){let o=this.doc,a=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.platformIsServer,f=this.tracingService;switch(i.encapsulation){case ui.Emulated:s=new Yl(l,c,i,this.appId,u,o,a,d,f);break;case ui.ShadowDom:return new Oh(l,c,t,i,o,a,this.nonce,d,f);default:s=new zo(l,c,i,u,o,a,d,f);break}r.set(i.id,s)}return s}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(i){return new(i||n)(pt(kh),pt(Uh),pt(ch),pt(Uw),pt(fi),pt(Lo),pt(en),pt(dh),pt(Ul,8))};static \u0275prov=Ct({token:n,factory:n.\u0275fac})}return n})(),Vo=class{eventManager;doc;ngZone;platformIsServer;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,i,r,s){this.eventManager=e,this.doc=t,this.ngZone=i,this.platformIsServer=r,this.tracingService=s}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(Lh[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(Hv(e)?e.content:e).appendChild(t)}insertBefore(e,t,i){e&&(Hv(e)?e.content:e).insertBefore(t,i)}removeChild(e,t){t.remove()}selectRootElement(e,t){let i=typeof e=="string"?this.doc.querySelector(e):e;if(!i)throw new tt(-5104,!1);return t||(i.textContent=""),i}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,i,r){if(r){t=r+":"+t;let s=Lh[r];s?e.setAttributeNS(s,t,i):e.setAttribute(t,i)}else e.setAttribute(t,i)}removeAttribute(e,t,i){if(i){let r=Lh[i];r?e.removeAttributeNS(r,t):e.removeAttribute(`${i}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,i,r){r&(Qi.DashCase|Qi.Important)?e.style.setProperty(t,i,r&Qi.Important?"important":""):e.style[t]=i}removeStyle(e,t,i){i&Qi.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,i){e!=null&&(e[t]=i)}setValue(e,t){e.nodeValue=t}listen(e,t,i,r){if(typeof e=="string"&&(e=Uo().getGlobalEventTarget(this.doc,e),!e))throw new tt(5102,!1);let s=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(s=this.tracingService.wrapEventListener(e,t,s)),this.eventManager.addEventListener(e,t,s,r)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;(this.platformIsServer?this.ngZone.runGuarded(()=>e(t)):e(t))===!1&&t.preventDefault()}}};function Hv(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var Oh=class extends Vo{sharedStylesHost;hostEl;shadowRoot;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,l,c),this.sharedStylesHost=t,this.hostEl=i,this.shadowRoot=i.attachShadow({mode:"open"}),this.sharedStylesHost.addHost(this.shadowRoot);let u=r.styles;u=zv(r.id,u);for(let f of u){let h=document.createElement("style");a&&h.setAttribute("nonce",a),h.textContent=f,this.shadowRoot.appendChild(h)}let d=r.getExternalStyles?.();if(d)for(let f of d){let h=Fh(f,s);a&&h.setAttribute("nonce",a),this.shadowRoot.appendChild(h)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,i){return super.insertBefore(this.nodeOrShadowRoot(e),t,i)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost.removeHost(this.shadowRoot)}},zo=class extends Vo{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,a,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=r;let u=i.styles;this.styles=c?zv(c,u):u,this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Yl=class extends zo{contentAttr;hostAttr;constructor(e,t,i,r,s,o,a,l,c){let u=r+"-"+i.id;super(e,t,i,s,o,a,l,c,u),this.contentAttr=Bw(u),this.hostAttr=Hw(u)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let i=super.createElement(e,t);return super.setAttribute(i,this.contentAttr,""),i}};var Jl=class n extends ko{supportsDOMEvents=!0;static makeCurrent(){Rh(new n)}onAndCancel(e,t,i,r){return e.addEventListener(t,i,r),()=>{e.removeEventListener(t,i,r)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=Vw();return t==null?null:zw(t)}resetBaseElement(){Go=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return Nh(document.cookie,e)}},Go=null;function Vw(){return Go=Go||document.head.querySelector("base"),Go?Go.getAttribute("href"):null}function zw(n){return new URL(n,document.baseURI).pathname}var Gw=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Ct({token:n,factory:n.\u0275fac})}return n})(),Wv=(()=>{class n extends Ho{constructor(t){super(t)}supports(t){return!0}addEventListener(t,i,r,s){return t.addEventListener(i,r,s),()=>this.removeEventListener(t,i,r,s)}removeEventListener(t,i,r,s){return t.removeEventListener(i,r,s)}static \u0275fac=function(i){return new(i||n)(pt(fi))};static \u0275prov=Ct({token:n,factory:n.\u0275fac})}return n})(),Gv=["alt","control","meta","shift"],Ww={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},jw={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},jv=(()=>{class n extends Ho{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,i,r,s){let o=n.parseEventName(i),a=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Uo().onAndCancel(t,o.domEventName,a,s))}static parseEventName(t){let i=t.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let s=n._normalizeKey(i.pop()),o="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),o="code."),Gv.forEach(c=>{let u=i.indexOf(c);u>-1&&(i.splice(u,1),o+=c+".")}),o+=s,i.length!=0||s.length===0)return null;let l={};return l.domEventName=r,l.fullKey=o,l}static matchEventFullKeyCode(t,i){let r=Ww[t.key]||t.key,s="";return i.indexOf("code.")>-1&&(r=t.code,s="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),Gv.forEach(o=>{if(o!==r){let a=jw[o];a(t)&&(s+=o+".")}}),s+=r,s===i)}static eventCallback(t,i,r){return s=>{n.matchEventFullKeyCode(s,t)&&r.runGuarded(()=>i(s))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(i){return new(i||n)(pt(fi))};static \u0275prov=Ct({token:n,factory:n.\u0275fac})}return n})();function Vh(n,e,t){return Fv(Ut({rootComponent:n,platformRef:t?.platformRef},$w(e)))}function $w(n){return{appProviders:[...Jw,...n?.providers??[]],platformProviders:Zw}}function qw(){Jl.makeCurrent()}function Xw(){return new Ti}function Yw(){return Ay(document),document}var Zw=[{provide:Lo,useValue:Ph},{provide:uh,useValue:qw,multi:!0},{provide:fi,useFactory:Yw}];var Jw=[{provide:Nl,useValue:"root"},{provide:Ti,useFactory:Xw},{provide:Zl,useClass:Wv,multi:!0,deps:[fi]},{provide:Zl,useClass:jv,multi:!0,deps:[fi]},Hh,Uh,kh,{provide:_s,useExisting:Hh},{provide:Bo,useClass:Gw},[]];var M0=0,Sp=1,E0=2;var wp=1,Yc=2,yi=3,Ui=0,gn=1,yn=2,Wi=0,Br=1,Tp=2,Cp=3,Dp=4,b0=5,hr=100,S0=101,w0=102,T0=103,C0=104,D0=200,I0=201,A0=202,R0=203,Mc=204,Ec=205,N0=206,P0=207,L0=208,F0=209,O0=210,k0=211,U0=212,B0=213,H0=214,Zc=0,Jc=1,Kc=2,Hr=3,Qc=4,eu=5,tu=6,nu=7,Ip=0,V0=1,z0=2,ji=0,G0=1,W0=2,j0=3,iu=4,$0=5,q0=6,X0=7;var hp=300,Yr=301,Zr=302,ru=303,su=304,Da=306,Vr=1e3,fr=1001,bc=1002,xn=1003,Y0=1004;var Ia=1005;var ni=1006,ou=1007;var vr=1008;var vi=1009,Ap=1010,Rp=1011,Js=1012,au=1013,_r=1014,ri=1015,Ks=1016,lu=1017,cu=1018,Jr=1020,Np=35902,Pp=1021,Lp=1022,zn=1023,Fp=1024,Op=1025,Ur=1026,zr=1027,uu=1028,du=1029,kp=1030,fu=1031;var hu=1033,Aa=33776,Ra=33777,Na=33778,Pa=33779,pu=35840,mu=35841,gu=35842,yu=35843,vu=36196,_u=37492,xu=37496,Mu=37808,Eu=37809,bu=37810,Su=37811,wu=37812,Tu=37813,Cu=37814,Du=37815,Iu=37816,Au=37817,Ru=37818,Nu=37819,Pu=37820,Lu=37821,La=36492,Fu=36494,Ou=36495,Up=36283,ku=36284,Uu=36285,Bu=36286;var ta=2300,Sc=2301,xc=2302,pp=2400,mp=2401,gp=2402;var Z0=3200,J0=3201;var Bp=0,K0=1,$i="",mn="srgb",Gr="srgb-linear",na="linear",ft="srgb";var kr=7680;var yp=519,Q0=512,e_=513,t_=514,Hp=515,n_=516,i_=517,r_=518,s_=519,vp=35044;var Vp="300 es",pi=2e3,ia=2001,Bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$v=1234567,Jo=Math.PI/180,Vs=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[e&255]+on[e>>8&255]+"-"+on[e>>16&15|64]+on[e>>24&255]+"-"+on[t&63|128]+on[t>>8&255]+"-"+on[t>>16&255]+on[t>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function Ve(n,e,t){return Math.max(e,Math.min(t,n))}function zp(n,e){return(n%e+e)%e}function Kw(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Qw(n,e,t){return n!==e?(t-n)/(e-n):0}function Ko(n,e,t){return(1-t)*n+t*e}function eT(n,e,t,i){return Ko(n,e,1-Math.exp(-t*i))}function tT(n,e=1){return e-Math.abs(zp(n,e*2)-e)}function nT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function iT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function rT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function sT(n,e){return n+Math.random()*(e-n)}function oT(n){return n*(.5-Math.random())}function aT(n){n!==void 0&&($v=n);let e=$v+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lT(n){return n*Jo}function cT(n){return n*Vs}function uT(n){return(n&n-1)===0&&n!==0}function dT(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function fT(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hT(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Bs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function pn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Fa={DEG2RAD:Jo,RAD2DEG:Vs,generateUUID:Qs,clamp:Ve,euclideanModulo:zp,mapLinear:Kw,inverseLerp:Qw,lerp:Ko,damp:eT,pingpong:tT,smoothstep:nT,smootherstep:iT,randInt:rT,randFloat:sT,randFloatSpread:oT,seededRandom:aT,degToRad:lT,radToDeg:cT,isPowerOfTwo:uT,ceilPowerOfTwo:dT,floorPowerOfTwo:fT,setQuaternionFromProperEuler:hT,normalize:pn,denormalize:Bs},oe=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fe=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],g=i[8],y=r[0],m=r[3],p=r[6],x=r[1],_=r[4],v=r[7],T=r[2],w=r[5],D=r[8];return s[0]=o*y+a*x+l*T,s[3]=o*m+a*_+l*w,s[6]=o*p+a*v+l*D,s[1]=c*y+u*x+d*T,s[4]=c*m+u*_+d*w,s[7]=c*p+u*v+d*D,s[2]=f*y+h*x+g*T,s[5]=f*m+h*_+g*w,s[8]=f*p+h*v+g*D,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,g=t*d+i*f+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=h*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(zh.makeScale(e,t)),this}rotate(e){return this.premultiply(zh.makeRotation(-e)),this}translate(e,t){return this.premultiply(zh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zh=new Fe;function Gp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function o_(){let n=ra("canvas");return n.style.display="block",n}var qv={};function Kr(n){n in qv||(qv[n]=!0,console.warn(n))}function a_(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function l_(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function c_(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Xv=new Fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yv=new Fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pT(){let n={enabled:!0,workingColorSpace:Gr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===ft&&(r.r=ki(r.r),r.g=ki(r.g),r.b=ki(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ft&&(r.r=Hs(r.r),r.g=Hs(r.g),r.b=Hs(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===$i?na:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Gr]:{primaries:e,whitePoint:i,transfer:na,toXYZ:Xv,fromXYZ:Yv,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:Xv,fromXYZ:Yv,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}var it=pT();function ki(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Hs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ts,wc=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ts===void 0&&(Ts=ra("canvas")),Ts.width=e.width,Ts.height=e.height;let i=Ts.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ra("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ki(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ki(t[i]/255)*255):t[i]=ki(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mT=0,sa=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:mT++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Gh(r[o].image)):s.push(Gh(r[o]))}else s=Gh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?wc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gT=0,_i=(()=>{class n extends Bi{constructor(t=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,r=fr,s=fr,o=ni,a=vr,l=zn,c=vi,u=n.DEFAULT_ANISOTROPY,d=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gT++}),this.uuid=Qs(),this.name="",this.source=new sa(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case fr:t.x=t.x<0?0:1;break;case bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case fr:t.y=t.y<0?0:1;break;case bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}return n.DEFAULT_IMAGE=null,n.DEFAULT_MAPPING=hp,n.DEFAULT_ANISOTROPY=1,n})(),dt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(h+1)/2,T=(p+1)/2,w=(u+f)/4,D=(d+y)/4,A=(g+m)/4;return _>v&&_>T?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=w/i,s=D/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=A/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=D/s,r=A/s),this.set(i,r,s,t),this}let x=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-y)/x,this.z=(f-u)/x,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this.w=Ve(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this.w=Ve(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Tc=class extends Bi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new _i(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new sa(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Tc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},oa=class extends _i{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cc=class extends _i{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=fr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==f||c!==h||u!==g){let m=1-a,p=l*f+c*h+u*g+d*y,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),w=Math.atan2(T,p*x);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}let v=a*x;if(l=l*m+f*v,c=c*m+h*v,u=u*m+g*v,d=d*m+y*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*d+l*h-c*f,e[t+1]=l*g+u*f+c*d-a*h,e[t+2]=c*g+u*h+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),h=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"YZX":this._x=f*u*d+c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d-f*h*g;break;case"XZY":this._x=f*u*d-c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ve(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Zv.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Zv.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ve(this.x,e.x,t.x),this.y=Ve(this.y,e.y,t.y),this.z=Ve(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ve(this.x,e,t),this.y=Ve(this.y,e,t),this.z=Ve(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ve(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Wh.copy(this).projectOnVector(e),this.sub(Wh)}reflect(e){return this.sub(Wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Ve(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wh=new I,Zv=new Hi,gi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kl.copy(i.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wo),Ql.subVectors(this.max,Wo),Cs.subVectors(e.a,Wo),Ds.subVectors(e.b,Wo),Is.subVectors(e.c,Wo),sr.subVectors(Ds,Cs),or.subVectors(Is,Ds),Pr.subVectors(Cs,Is);let t=[0,-sr.z,sr.y,0,-or.z,or.y,0,-Pr.z,Pr.y,sr.z,0,-sr.x,or.z,0,-or.x,Pr.z,0,-Pr.x,-sr.y,sr.x,0,-or.y,or.x,0,-Pr.y,Pr.x,0];return!jh(t,Cs,Ds,Is,Ql)||(t=[1,0,0,0,1,0,0,0,1],!jh(t,Cs,Ds,Is,Ql))?!1:(ec.crossVectors(sr,or),t=[ec.x,ec.y,ec.z],jh(t,Cs,Ds,Is,Ql))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ni=[new I,new I,new I,new I,new I,new I,new I,new I],Qn=new I,Kl=new gi,Cs=new I,Ds=new I,Is=new I,sr=new I,or=new I,Pr=new I,Wo=new I,Ql=new I,ec=new I,Lr=new I;function jh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Lr.fromArray(n,s);let a=r.x*Math.abs(Lr.x)+r.y*Math.abs(Lr.y)+r.z*Math.abs(Lr.z),l=e.dot(Lr),c=t.dot(Lr),u=i.dot(Lr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var yT=new gi,jo=new I,$h=new I,Vi=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):yT.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;jo.subVectors(e,this.center);let t=jo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(jo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($h.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(jo.copy(e.center).add($h)),this.expandByPoint(jo.copy(e.center).sub($h))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pi=new I,qh=new I,tc=new I,ar=new I,Xh=new I,nc=new I,Yh=new I,zs=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Pi.copy(this.origin).addScaledVector(this.direction,t),Pi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){qh.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),ar.copy(this.origin).sub(qh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(tc),a=ar.dot(this.direction),l=-ar.dot(tc),c=ar.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let y=1/u;d*=y,f*=y,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(qh).addScaledVector(tc,f),h}intersectSphere(e,t){Pi.subVectors(e.center,this.origin);let i=Pi.dot(this.direction),r=Pi.dot(Pi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Pi)!==null}intersectTriangle(e,t,i,r,s){Xh.subVectors(t,e),nc.subVectors(i,e),Yh.crossVectors(Xh,nc);let o=this.direction.dot(Yh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ar.subVectors(this.origin,e);let l=a*this.direction.dot(nc.crossVectors(ar,nc));if(l<0)return null;let c=a*this.direction.dot(Xh.cross(ar));if(c<0||l+c>o)return null;let u=-a*ar.dot(Yh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ht=class n{constructor(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m)}set(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/As.setFromMatrixColumn(e,0).length(),s=1/As.setFromMatrixColumn(e,1).length(),o=1/As.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,g=c*u,y=c*d;t[0]=f+y*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,g=c*u,y=c*d;t[0]=f-y*a,t[4]=-o*d,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=g*c-h,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*d,t[8]=g*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+g,t[10]=f-y*d}else if(e.order==="XZY"){let f=o*l,h=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+y,t[5]=o*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=a*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vT,e,_T)}lookAt(e,t,i){let r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),lr.crossVectors(i,Tn),lr.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),lr.crossVectors(i,Tn)),lr.normalize(),ic.crossVectors(Tn,lr),r[0]=lr.x,r[4]=ic.x,r[8]=Tn.x,r[1]=lr.y,r[5]=ic.y,r[9]=Tn.y,r[2]=lr.z,r[6]=ic.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],g=i[2],y=i[6],m=i[10],p=i[14],x=i[3],_=i[7],v=i[11],T=i[15],w=r[0],D=r[4],A=r[8],S=r[12],E=r[1],R=r[5],H=r[9],B=r[13],W=r[2],Y=r[6],G=r[10],J=r[14],z=r[3],ce=r[7],ge=r[11],Se=r[15];return s[0]=o*w+a*E+l*W+c*z,s[4]=o*D+a*R+l*Y+c*ce,s[8]=o*A+a*H+l*G+c*ge,s[12]=o*S+a*B+l*J+c*Se,s[1]=u*w+d*E+f*W+h*z,s[5]=u*D+d*R+f*Y+h*ce,s[9]=u*A+d*H+f*G+h*ge,s[13]=u*S+d*B+f*J+h*Se,s[2]=g*w+y*E+m*W+p*z,s[6]=g*D+y*R+m*Y+p*ce,s[10]=g*A+y*H+m*G+p*ge,s[14]=g*S+y*B+m*J+p*Se,s[3]=x*w+_*E+v*W+T*z,s[7]=x*D+_*R+v*Y+T*ce,s[11]=x*A+_*H+v*G+T*ge,s[15]=x*S+_*B+v*J+T*Se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*h-i*l*h)+y*(+t*l*h-t*c*f+s*o*f-r*o*h+r*c*u-s*l*u)+m*(+t*c*d-t*a*h-s*o*d+i*o*h+s*a*u-i*c*u)+p*(-r*a*u-t*l*d+t*a*f+r*o*d-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],y=e[13],m=e[14],p=e[15],x=d*m*c-y*f*c+y*l*h-a*m*h-d*l*p+a*f*p,_=g*f*c-u*m*c-g*l*h+o*m*h+u*l*p-o*f*p,v=u*y*c-g*d*c+g*a*h-o*y*h-u*a*p+o*d*p,T=g*d*l-u*y*l-g*a*f+o*y*f+u*a*m-o*d*m,w=t*x+i*_+r*v+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/w;return e[0]=x*D,e[1]=(y*f*s-d*m*s-y*r*h+i*m*h+d*r*p-i*f*p)*D,e[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*p+i*l*p)*D,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*h-i*l*h)*D,e[4]=_*D,e[5]=(u*m*s-g*f*s+g*r*h-t*m*h-u*r*p+t*f*p)*D,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*D,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*h+t*l*h)*D,e[8]=v*D,e[9]=(g*d*s-u*y*s-g*i*h+t*y*h+u*i*p-t*d*p)*D,e[10]=(o*y*s-g*a*s+g*i*c-t*y*c-o*i*p+t*a*p)*D,e[11]=(u*a*s-o*d*s-u*i*c+t*d*c+o*i*h-t*a*h)*D,e[12]=T*D,e[13]=(u*y*r-g*d*r+g*i*f-t*y*f-u*i*m+t*d*m)*D,e[14]=(g*a*r-o*y*r-g*i*l+t*y*l+o*i*m-t*a*m)*D,e[15]=(o*d*r-u*a*r+u*i*l-t*d*l-o*i*f+t*a*f)*D,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,g=s*d,y=o*u,m=o*d,p=a*d,x=l*c,_=l*u,v=l*d,T=i.x,w=i.y,D=i.z;return r[0]=(1-(y+p))*T,r[1]=(h+v)*T,r[2]=(g-_)*T,r[3]=0,r[4]=(h-v)*w,r[5]=(1-(f+p))*w,r[6]=(m+x)*w,r[7]=0,r[8]=(g+_)*D,r[9]=(m-x)*D,r[10]=(1-(f+y))*D,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=As.set(r[0],r[1],r[2]).length(),o=As.set(r[4],r[5],r[6]).length(),a=As.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);let c=1/s,u=1/o,d=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=pi){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),h,g;if(a===pi)h=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===ia)h=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=pi){let l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(o-s),f=(t+e)*c,h=(i+r)*u,g,y;if(a===pi)g=(o+s)*d,y=-2*d;else if(a===ia)g=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},As=new I,ei=new ht,vT=new I(0,0,0),_T=new I(1,1,1),lr=new I,ic=new I,Tn=new I,Jv=new ht,Kv=new Hi,pr=(()=>{class n{constructor(t=0,i=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,s=this._order){return this._x=t,this._y=i,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let s=t.elements,o=s[0],a=s[4],l=s[8],c=s[1],u=s[5],d=s[9],f=s[2],h=s[6],g=s[10];switch(i){case"XYZ":this._y=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Jv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jv,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Kv.setFromEuler(this),this.setFromQuaternion(Kv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}return n.DEFAULT_ORDER="XYZ",n})(),Gs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xT=0,Qv=new I,Rs=new Hi,Li=new ht,rc=new I,$o=new I,MT=new I,ET=new Hi,e0=new I(1,0,0),t0=new I(0,1,0),n0=new I(0,0,1),i0={type:"added"},bT={type:"removed"},Ns={type:"childadded",child:null},Zh={type:"childremoved",child:null},Mn=(()=>{class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xT++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,i=new pr,r=new Hi,s=new I(1,1,1);function o(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Fe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Rs.setFromAxisAngle(t,i),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,i){return Rs.setFromAxisAngle(t,i),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(e0,t)}rotateY(t){return this.rotateOnAxis(t0,t)}rotateZ(t){return this.rotateOnAxis(n0,t)}translateOnAxis(t,i){return Qv.copy(t).applyQuaternion(this.quaternion),this.position.add(Qv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(e0,t)}translateY(t){return this.translateOnAxis(t0,t)}translateZ(t){return this.translateOnAxis(n0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?rc.copy(t):rc.set(t,i,r);let s=this.parent;this.updateWorldMatrix(!0,!1),$o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt($o,rc,this.up):Li.lookAt(rc,$o,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Li),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(i0),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(bT),Zh.child=t,this.dispatchEvent(Zh),Zh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(i0),Ns.child=t,this.dispatchEvent(Ns),Ns.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,s=this.children.length;r<s;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,t,MT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($o,ET,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let f=c[u];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(o(t.materials,this.material[c]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(o(t.animations,c))}}if(i){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),d=a(t.images),f=a(t.shapes),h=a(t.skeletons),g=a(t.animations),y=a(t.nodes);l.length>0&&(r.geometries=l),c.length>0&&(r.materials=c),u.length>0&&(r.textures=u),d.length>0&&(r.images=d),f.length>0&&(r.shapes=f),h.length>0&&(r.skeletons=h),g.length>0&&(r.animations=g),y.length>0&&(r.nodes=y)}return r.object=s,r;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}}return n.DEFAULT_UP=new I(0,1,0),n.DEFAULT_MATRIX_AUTO_UPDATE=!0,n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,n})(),ti=new I,Fi=new I,Jh=new I,Oi=new I,Ps=new I,Ls=new I,r0=new I,Kh=new I,Qh=new I,ep=new I,tp=new dt,np=new dt,ip=new dt,dr=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ti.subVectors(e,t),r.cross(ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ti.subVectors(r,t),Fi.subVectors(i,t),Jh.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Fi),l=ti.dot(Jh),c=Fi.dot(Fi),u=Fi.dot(Jh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Oi)===null?!1:Oi.x>=0&&Oi.y>=0&&Oi.x+Oi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Oi.x),l.addScaledVector(o,Oi.y),l.addScaledVector(a,Oi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return tp.setScalar(0),np.setScalar(0),ip.setScalar(0),tp.fromBufferAttribute(e,t),np.fromBufferAttribute(e,i),ip.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(tp,s.x),o.addScaledVector(np,s.y),o.addScaledVector(ip,s.z),o}static isFrontFacing(e,t,i,r){return ti.subVectors(i,t),Fi.subVectors(e,t),ti.cross(Fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ti.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ps.subVectors(r,i),Ls.subVectors(s,i),Kh.subVectors(e,i);let l=Ps.dot(Kh),c=Ls.dot(Kh);if(l<=0&&c<=0)return t.copy(i);Qh.subVectors(e,r);let u=Ps.dot(Qh),d=Ls.dot(Qh);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ps,o);ep.subVectors(e,s);let h=Ps.dot(ep),g=Ls.dot(ep);if(g>=0&&h<=g)return t.copy(s);let y=h*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ls,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return r0.subVectors(s,r),a=(d-u)/(d-u+(h-g)),t.copy(r).addScaledVector(r0,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},u_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},sc={h:0,s:0,l:0};function rp(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=zp(e,1),t=Ve(t,0,1),i=Ve(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=rp(o,s,e+1/3),this.g=rp(o,s,e),this.b=rp(o,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,t=mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let i=u_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Hs(e.r),this.g=Hs(e.g),this.b=Hs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return it.fromWorkingColorSpace(an.copy(this),e),Math.round(Ve(an.r*255,0,255))*65536+Math.round(Ve(an.g*255,0,255))*256+Math.round(Ve(an.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(an.copy(this),t);let i=an.r,r=an.g,s=an.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=mn){it.fromWorkingColorSpace(an.copy(this),e);let t=an.r,i=an.g,r=an.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(sc);let i=Ko(cr.h,sc.h,t),r=Ko(cr.s,sc.s,t),s=Ko(cr.l,sc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new Ue;Ue.NAMES=u_;var ST=0,zi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ST++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Br,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mc,this.blendDst=Ec,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Br&&(i.blending=this.blending),this.side!==Ui&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mc&&(i.blendSrc=this.blendSrc),this.blendDst!==Ec&&(i.blendDst=this.blendDst),this.blendEquation!==hr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Hr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dn=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.combine=Ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ot=new I,oc=new oe,ln=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=vp,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXY(t,oc.x,oc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Bs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=pn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),i=pn(i,this.array),r=pn(r,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vp&&(e.usage=this.usage),e}};var aa=class extends ln{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var la=class extends ln{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Je=class extends ln{constructor(e,t,i){super(new Float32Array(e),t,i)}},wT=0,Un=new ht,sp=new Mn,Fs=new I,Cn=new gi,qo=new gi,$t=new I,Vt=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wT++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gp(e)?la:aa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Fe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return sp.lookAt(e),sp.updateMatrix(),this.applyMatrix4(sp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Je(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];qo.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Cn.min,qo.min),Cn.expandByPoint($t),$t.addVectors(Cn.max,qo.max),Cn.expandByPoint($t)):(Cn.expandByPoint(qo.min),Cn.expandByPoint(qo.max))}Cn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)$t.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared($t));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)$t.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(e,c),$t.add(Fs)),r=Math.max(r,i.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ln(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new I,l[A]=new I;let c=new I,u=new I,d=new I,f=new oe,h=new oe,g=new oe,y=new I,m=new I;function p(A,S,E){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,E),f.fromBufferAttribute(s,A),h.fromBufferAttribute(s,S),g.fromBufferAttribute(s,E),u.sub(c),d.sub(c),h.sub(f),g.sub(f);let R=1/(h.x*g.y-g.x*h.y);isFinite(R)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(R),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(R),a[A].add(y),a[S].add(y),a[E].add(y),l[A].add(m),l[S].add(m),l[E].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let A=0,S=x.length;A<S;++A){let E=x[A],R=E.start,H=E.count;for(let B=R,W=R+H;B<W;B+=3)p(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let _=new I,v=new I,T=new I,w=new I;function D(A){T.fromBufferAttribute(r,A),w.copy(T);let S=a[A];_.copy(S),_.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(w,S);let R=v.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,R)}for(let A=0,S=x.length;A<S;++A){let E=x[A],R=E.start,H=E.count;for(let B=R,W=R+H;B<W;B+=3)D(e.getX(B+0)),D(e.getX(B+1)),D(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ln(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new I,s=new I,o=new I,a=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?h=l[y]*a.data.stride+a.offset:h=l[y]*u;for(let p=0;p<u;p++)f[g++]=c[h++]}return new ln(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},s0=new ht,Fr=new zs,ac=new Vi,o0=new I,lc=new I,cc=new I,uc=new I,op=new I,dc=new I,a0=new I,fc=new I,Q=class extends Mn{constructor(e=new Vt,t=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){dc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(op.fromBufferAttribute(d,e),o?dc.addScaledVector(op,u):dc.addScaledVector(op.sub(t),u))}t.add(dc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ac.copy(i.boundingSphere),ac.applyMatrix4(s),Fr.copy(e.ray).recast(e.near),!(ac.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(ac,o0)===null||Fr.origin.distanceToSquared(o0)>(e.far-e.near)**2))&&(s0.copy(s).invert(),Fr.copy(e.ray).applyMatrix4(s0),!(i.boundingBox!==null&&Fr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Fr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),_=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,T=_;v<T;v+=3){let w=a.getX(v),D=a.getX(v+1),A=a.getX(v+2);r=hc(this,p,e,i,c,u,d,w,D,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let x=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);r=hc(this,o,e,i,c,u,d,x,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],x=Math.max(m.start,h.start),_=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=x,T=_;v<T;v+=3){let w=v,D=v+1,A=v+2;r=hc(this,p,e,i,c,u,d,w,D,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let x=m,_=m+1,v=m+2;r=hc(this,o,e,i,c,u,d,x,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function TT(n,e,t,i,r,s,o,a){let l;if(e.side===gn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Ui,a),l===null)return null;fc.copy(a),fc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(fc);return c<t.near||c>t.far?null:{distance:c,point:fc.clone(),object:n}}function hc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,lc),n.getVertexPosition(l,cc),n.getVertexPosition(c,uc);let u=TT(n,e,t,i,lc,cc,uc,a0);if(u){let d=new I;dr.getBarycoord(a0,lc,cc,uc,d),r&&(u.uv=dr.getInterpolatedAttribute(r,a,l,c,d,new oe)),s&&(u.uv1=dr.getInterpolatedAttribute(s,a,l,c,d,new oe)),o&&(u.normal=dr.getInterpolatedAttribute(o,a,l,c,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};dr.getNormal(lc,cc,uc,f.normal),u.face=f,u.barycoord=d}return u}var zt=class n extends Vt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(d,2));function g(y,m,p,x,_,v,T,w,D,A,S){let E=v/D,R=T/A,H=v/2,B=T/2,W=w/2,Y=D+1,G=A+1,J=0,z=0,ce=new I;for(let ge=0;ge<G;ge++){let Se=ge*R-B;for(let $e=0;$e<Y;$e++){let mt=$e*E-H;ce[y]=mt*x,ce[m]=Se*_,ce[p]=W,c.push(ce.x,ce.y,ce.z),ce[y]=0,ce[m]=0,ce[p]=w>0?1:-1,u.push(ce.x,ce.y,ce.z),d.push($e/D),d.push(1-ge/A),J+=1}}for(let ge=0;ge<A;ge++)for(let Se=0;Se<D;Se++){let $e=f+Se+Y*ge,mt=f+Se+Y*(ge+1),$=f+(Se+1)+Y*(ge+1),re=f+(Se+1)+Y*ge;l.push($e,mt,re),l.push(mt,$,re),z+=6}a.addGroup(h,z,S),h+=z,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Qr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function cn(n){let e={};for(let t=0;t<n.length;t++){let i=Qr(n[t]);for(let r in i)e[r]=i[r]}return e}function CT(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var d_={clone:Qr,merge:cn},DT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,IT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DT,this.fragmentShader=IT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qr(e.uniforms),this.uniformsGroups=CT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ca=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=pi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ur=new I,l0=new oe,c0=new oe,Zt=class extends ca{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ur.x,ur.y).multiplyScalar(-e/ur.z),ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ur.x,ur.y).multiplyScalar(-e/ur.z)}getViewSize(e,t){return this.getViewBounds(e,l0,c0),t.subVectors(c0,l0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,ks=1,Dc=class extends Mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(Os,ks,e,t);r.layers=this.layers,this.add(r);let s=new Zt(Os,ks,e,t);s.layers=this.layers,this.add(s);let o=new Zt(Os,ks,e,t);o.layers=this.layers,this.add(o);let a=new Zt(Os,ks,e,t);a.layers=this.layers,this.add(a);let l=new Zt(Os,ks,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Os,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ua=class extends _i{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Yr,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ic=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ua(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ni}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zt(5,5,5),s=new ii({name:"CubemapFromEquirect",uniforms:Qr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Wi});s.uniforms.tEquirect.value=t;let o=new Q(r,s),a=t.minFilter;return t.minFilter===vr&&(t.minFilter=ni),new Dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},da=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ue(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fa=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pr,this.environmentIntensity=1,this.environmentRotation=new pr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ac=class extends _i{constructor(e=null,t=1,i=1,r,s,o,a,l,c=xn,u=xn,d,f){super(null,o,a,l,c,u,r,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ha=class extends ln{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new ht,u0=new ht,pc=[],d0=new gi,AT=new ht,Xo=new Q,Yo=new Vi,Ws=class extends Q{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ha(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,AT)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),d0.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(d0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),Yo.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yo.copy(this.boundingSphere),Yo.applyMatrix4(i),e.ray.intersectsSphere(Yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Us),u0.multiplyMatrices(i,Us),Xo.matrixWorld=u0,Xo.raycast(e,pc);for(let o=0,a=pc.length;o<a;o++){let l=pc[o];l.instanceId=s,l.object=this,t.push(l)}pc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ha(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ac(new Float32Array(r*this.count),r,this.count,uu,ri));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},ap=new I,RT=new I,NT=new Fe,hi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ap.subVectors(i,t).cross(RT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ap),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||NT.getNormalMatrix(e),r=this.coplanarPoint(ap).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Or=new Vi,mc=new I,js=class{constructor(e=new hi,t=new hi,i=new hi,r=new hi,s=new hi,o=new hi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=pi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],h=r[8],g=r[9],y=r[10],m=r[11],p=r[12],x=r[13],_=r[14],v=r[15];if(i[0].setComponents(l-s,f-c,m-h,v-p).normalize(),i[1].setComponents(l+s,f+c,m+h,v+p).normalize(),i[2].setComponents(l+o,f+u,m+g,v+x).normalize(),i[3].setComponents(l-o,f-u,m-g,v-x).normalize(),i[4].setComponents(l-a,f-d,m-y,v-_).normalize(),t===pi)i[5].setComponents(l+a,f+d,m+y,v+_).normalize();else if(t===ia)i[5].setComponents(a,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(e){return Or.center.set(0,0,0),Or.radius=.7071067811865476,Or.applyMatrix4(e.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(mc.x=r.normal.x>0?e.max.x:e.min.x,mc.y=r.normal.y>0?e.max.y:e.min.y,mc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $s=class extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},f0=new ht,_p=new zs,gc=new Vi,yc=new I,pa=class extends Mn{constructor(e=new Vt,t=new $s){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gc.copy(i.boundingSphere),gc.applyMatrix4(r),gc.radius+=s,e.ray.intersectsSphere(gc)===!1)return;f0.copy(r).invert(),_p.copy(e.ray).applyMatrix4(f0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=f,y=h;g<y;g++){let m=c.getX(g);yc.fromBufferAttribute(d,m),h0(yc,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let g=f,y=h;g<y;g++)yc.fromBufferAttribute(d,g),h0(yc,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function h0(n,e,t,i,r,s,o){let a=_p.distanceSqToPoint(n);if(a<t){let l=new I;_p.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Dt=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var ma=class extends _i{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ga=class extends _i{constructor(e,t,i,r,s,o,a,l,c,u=Ur){if(u!==Ur&&u!==zr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ur&&(i=_r),i===void 0&&u===zr&&(i=Jr),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new oe:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],s=[],o=[],a=new I,l=new ht;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ve(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(Ve(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ya=class extends Bn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new oe){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rc=class extends ya{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function jp(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var vc=new I,lp=new jp,cp=new jp,up=new jp,mr=class extends Bn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(vc.subVectors(r[0],r[1]).add(r[0]),c=vc);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(vc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=vc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),lp.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,y,m),cp.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,y,m),up.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(lp.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),cp.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),up.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(lp.calc(l),cp.calc(l),up.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function p0(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function PT(n,e){let t=1-n;return t*t*e}function LT(n,e){return 2*(1-n)*n*e}function FT(n,e){return n*n*e}function Qo(n,e,t,i){return PT(n,e)+LT(n,t)+FT(n,i)}function OT(n,e){let t=1-n;return t*t*t*e}function kT(n,e){let t=1-n;return 3*t*t*n*e}function UT(n,e){return 3*(1-n)*n*n*e}function BT(n,e){return n*n*n*e}function ea(n,e,t,i,r){return OT(n,e)+kT(n,t)+UT(n,i)+BT(n,r)}var Nc=class extends Bn{constructor(e=new oe,t=new oe,i=new oe,r=new oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new oe){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ea(e,r.x,s.x,o.x,a.x),ea(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pc=class extends Bn{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(ea(e,r.x,s.x,o.x,a.x),ea(e,r.y,s.y,o.y,a.y),ea(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends Bn{constructor(e=new oe,t=new oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new oe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends Bn{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oc=class extends Bn{constructor(e=new oe,t=new oe,i=new oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new oe){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Qo(e,r.x,s.x,o.x),Qo(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wr=class extends Bn{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Qo(e,r.x,s.x,o.x),Qo(e,r.y,s.y,o.y),Qo(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kc=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new oe){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(p0(a,l.x,c.x,u.x,d.x),p0(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this}},HT=Object.freeze({__proto__:null,ArcCurve:Rc,CatmullRomCurve3:mr,CubicBezierCurve:Nc,CubicBezierCurve3:Pc,EllipseCurve:ya,LineCurve:Lc,LineCurve3:Fc,QuadraticBezierCurve:Oc,QuadraticBezierCurve3:Wr,SplineCurve:kc});var qs=class n extends Vt{constructor(e=[new oe(0,-.5),new oe(.5,0),new oe(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Ve(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,d=new I,f=new oe,h=new I,g=new I,y=new I,m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,h.x=p*1,h.y=-m,h.z=p*0,y.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),l.push(h.x,h.y,h.z),y.copy(g)}for(let x=0;x<=t;x++){let _=i+x*u*r,v=Math.sin(_),T=Math.cos(_);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*v,d.y=e[w].y,d.z=e[w].x*T,o.push(d.x,d.y,d.z),f.x=x/t,f.y=w/(e.length-1),a.push(f.x,f.y);let D=l[3*w+0]*v,A=l[3*w+1],S=l[3*w+0]*T;c.push(D,A,S)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let v=_+x*e.length,T=v,w=v+e.length,D=v+e.length+1,A=v+1;s.push(T,w,A),s.push(D,A,w)}this.setIndex(s),this.setAttribute("position",new Je(o,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var jr=class n extends Vt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new I,u=new oe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=i+d/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bt=class n extends Vt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],g=0,y=[],m=i/2,p=0;x(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(h,2));function x(){let v=new I,T=new I,w=0,D=(t-e)/i;for(let A=0;A<=s;A++){let S=[],E=A/s,R=E*(t-e)+e;for(let H=0;H<=r;H++){let B=H/r,W=B*l+a,Y=Math.sin(W),G=Math.cos(W);T.x=R*Y,T.y=-E*i+m,T.z=R*G,d.push(T.x,T.y,T.z),v.set(Y,D,G).normalize(),f.push(v.x,v.y,v.z),h.push(B,1-E),S.push(g++)}y.push(S)}for(let A=0;A<r;A++)for(let S=0;S<s;S++){let E=y[S][A],R=y[S+1][A],H=y[S+1][A+1],B=y[S][A+1];(e>0||S!==0)&&(u.push(E,R,B),w+=3),(t>0||S!==s-1)&&(u.push(R,H,B),w+=3)}c.addGroup(p,w,0),p+=w}function _(v){let T=g,w=new oe,D=new I,A=0,S=v===!0?e:t,E=v===!0?1:-1;for(let H=1;H<=r;H++)d.push(0,m*E,0),f.push(0,E,0),h.push(.5,.5),g++;let R=g;for(let H=0;H<=r;H++){let W=H/r*l+a,Y=Math.cos(W),G=Math.sin(W);D.x=S*G,D.y=m*E,D.z=S*Y,d.push(D.x,D.y,D.z),f.push(0,E,0),w.x=Y*.5+.5,w.y=G*.5*E+.5,h.push(w.x,w.y),g++}for(let H=0;H<r;H++){let B=T+H,W=R+H;v===!0?u.push(W,W+1,B):u.push(W+1,W,B),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hn=class n extends bt{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xs=class n extends Vt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let _=new I,v=new I,T=new I;for(let w=0;w<t.length;w+=3)h(t[w+0],_),h(t[w+1],v),h(t[w+2],T),l(_,v,T,x)}function l(x,_,v,T){let w=T+1,D=[];for(let A=0;A<=w;A++){D[A]=[];let S=x.clone().lerp(v,A/w),E=_.clone().lerp(v,A/w),R=w-A;for(let H=0;H<=R;H++)H===0&&A===w?D[A][H]=S:D[A][H]=S.clone().lerp(E,H/R)}for(let A=0;A<w;A++)for(let S=0;S<2*(w-A)-1;S++){let E=Math.floor(S/2);S%2===0?(f(D[A][E+1]),f(D[A+1][E]),f(D[A][E])):(f(D[A][E+1]),f(D[A+1][E+1]),f(D[A+1][E]))}}function c(x){let _=new I;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(x),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function u(){let x=new I;for(let _=0;_<s.length;_+=3){x.x=s[_+0],x.y=s[_+1],x.z=s[_+2];let v=m(x)/2/Math.PI+.5,T=p(x)/Math.PI+.5;o.push(v,1-T)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){let _=o[x+0],v=o[x+2],T=o[x+4],w=Math.max(_,v,T),D=Math.min(_,v,T);w>.9&&D<.1&&(_<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),T<.2&&(o[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function h(x,_){let v=x*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function g(){let x=new I,_=new I,v=new I,T=new I,w=new oe,D=new oe,A=new oe;for(let S=0,E=0;S<s.length;S+=9,E+=6){x.set(s[S+0],s[S+1],s[S+2]),_.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),w.set(o[E+0],o[E+1]),D.set(o[E+2],o[E+3]),A.set(o[E+4],o[E+5]),T.copy(x).add(_).add(v).divideScalar(3);let R=m(T);y(w,E+0,x,R),y(D,E+2,_,R),y(A,E+4,v,R)}}function y(x,_,v,T){T<0&&x.x===1&&(o[_]=x.x-1),v.x===0&&v.z===0&&(o[_]=T/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},va=class n extends Xs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var _a=class n extends Xs{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},xa=class n extends Xs{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ma=class n extends Vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,h=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let x=p*f-o;for(let _=0;_<c;_++){let v=_*d-s;g.push(v,-x,0),y.push(0,0,1),m.push(_/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let _=x+c*p,v=x+c*(p+1),T=x+1+c*(p+1),w=x+1+c*p;h.push(_,v,w),h.push(v,T,w)}this.setIndex(h),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},$r=class n extends Vt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],d=e,f=(t-e)/r,h=new I,g=new oe;for(let y=0;y<=r;y++){for(let m=0;m<=i;m++){let p=s+m/i*o;h.x=d*Math.cos(p),h.y=d*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let y=0;y<r;y++){let m=y*(i+1);for(let p=0;p<i;p++){let x=p+m,_=x,v=x+i+1,T=x+i+2,w=x+1;a.push(_,v,w),a.push(v,T,w)}}this.setIndex(a),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qt=class n extends Vt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new I,f=new I,h=[],g=[],y=[],m=[];for(let p=0;p<=i;p++){let x=[],_=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let w=T/t;d.x=-e*Math.cos(r+w*s)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(r+w*s)*Math.sin(o+_*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),m.push(w+v,1-_),x.push(c++)}u.push(x)}for(let p=0;p<i;p++)for(let x=0;x<t;x++){let _=u[p][x+1],v=u[p][x],T=u[p+1][x],w=u[p+1][x+1];(p!==0||o>0)&&h.push(_,v,w),(p!==i-1||l<Math.PI)&&h.push(v,T,w)}this.setIndex(h),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(y,3)),this.setAttribute("uv",new Je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qr=class n extends Vt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new I,d=new I,f=new I;for(let h=0;h<=i;h++)for(let g=0;g<=r;g++){let y=g/r*s,m=h/i*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(d,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/r),c.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=r;g++){let y=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,p=(r+1)*(h-1)+g,x=(r+1)*h+g;o.push(y,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Gi=class n extends Vt{constructor(e=new Wr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new oe,u=new I,d=[],f=[],h=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Je(d,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(h,2));function y(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),x(),p()}function m(_){u=e.getPointAt(_/t,u);let v=o.normals[_],T=o.binormals[_];for(let w=0;w<=r;w++){let D=w/r*Math.PI*2,A=Math.sin(D),S=-Math.cos(D);l.x=S*v.x+A*T.x,l.y=S*v.y+A*T.y,l.z=S*v.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=r;v++){let T=(r+1)*(_-1)+(v-1),w=(r+1)*_+(v-1),D=(r+1)*_+v,A=(r+1)*(_-1)+v;g.push(T,w,A),g.push(w,D,A)}}function x(){for(let _=0;_<=t;_++)for(let v=0;v<=r;v++)c.x=_/t,c.y=v/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new HT[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ct=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bp,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Uc=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bc=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _c(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function VT(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Xr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Hc=class extends Xr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pp,endingEnd:pp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case mp:s=e,a=2*t-i;break;case gp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mp:o=e,l=2*i-t;break;case gp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,x=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,_=(-1-h)*m+(1.5+h)*y+.5*g,v=h*m-h*y;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+x*o[c+T]+_*o[l+T]+v*o[d+T];return s}},Vc=class extends Xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},zc=class extends Xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Vn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_c(t,this.TimeBufferType),this.values=_c(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:_c(e.times,Array),values:_c(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new zc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ta:t=this.InterpolantFactoryMethodDiscrete;break;case Sc:t=this.InterpolantFactoryMethodLinear;break;case xc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return Sc;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&VT(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===xc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,h=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[f+g]||y!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Sc;var gr=class extends Vn{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=ta;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Vn{};Gc.prototype.ValueTypeName="color";var Wc=class extends Vn{};Wc.prototype.ValueTypeName="number";var jc=class extends Xr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Hi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ea=class extends Vn{InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;var yr=class extends Vn{constructor(e,t,i){super(e,t,i)}};yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=ta;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Vn{};$c.prototype.ValueTypeName="vector";var Ys=class extends Mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ba=class extends Ys{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dp=new ht,m0=new I,g0=new I,qc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;m0.setFromMatrixPosition(e.matrixWorld),t.position.copy(m0),g0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(g0),t.updateMatrixWorld(),dp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var y0=new ht,Zo=new I,fp=new I,xp=class extends qc{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new oe(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Zo.setFromMatrixPosition(e.matrixWorld),i.position.copy(Zo),fp.copy(i.position),fp.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fp),i.updateMatrixWorld(),r.makeTranslation(-Zo.x,-Zo.y,-Zo.z),y0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(y0)}},Sa=class extends Ys{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},wa=class extends ca{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mp=class extends qc{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Ys{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Mp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Xc=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ta=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=v0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=v0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function v0(){return performance.now()}var $p="\\[\\]\\.:\\/",zT=new RegExp("["+$p+"]","g"),qp="[^"+$p+"]",GT="[^"+$p.replace("\\.","")+"]",WT=/((?:WC+[\/:])*)/.source.replace("WC",qp),jT=/(WCOD+)?/.source.replace("WCOD",GT),$T=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qp),qT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qp),XT=new RegExp("^"+WT+jT+$T+qT+"$"),YT=["material","materials","bones","map"],Ep=class{constructor(e,t,i){let r=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=(()=>{class n{constructor(t,i,r){this.path=i,this.parsedPath=r||n.parseTrackName(i),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,i,r):new n(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zT,"")}static parseTrackName(t){let i=XT.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=r.nodeName.substring(s+1);YT.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===i||l.uuid===i)return l;let c=r(l.children);if(c)return c}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)t[i++]=r[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,s=i.propertyName,o=i.propertyIndex;if(t||(t=n.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}return n.Composite=Ep,n})();Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q2=new Float32Array(1);var _0=new ht,Ca=class{constructor(e,t,i=0,r=1/0){this.ray=new zs(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Gs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return _0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_0),this}intersectObject(e,t=!0,i=[]){return bp(e,this,i,t),i.sort(x0),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)bp(e[r],this,i,t);return i.sort(x0),i}};function x0(n,e){return n.distance-e.distance}function bp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)bp(s[o],e,t,!0)}}function Xp(n,e,t,i){let r=ZT(i);switch(t){case Pp:return n*e;case Fp:return n*e;case Op:return n*e*2;case uu:return n*e/r.components*r.byteLength;case du:return n*e/r.components*r.byteLength;case kp:return n*e*2/r.components*r.byteLength;case fu:return n*e*2/r.components*r.byteLength;case Lp:return n*e*3/r.components*r.byteLength;case zn:return n*e*4/r.components*r.byteLength;case hu:return n*e*4/r.components*r.byteLength;case Aa:case Ra:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Na:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:case yu:return Math.max(n,16)*Math.max(e,8)/4;case pu:case gu:return Math.max(n,8)*Math.max(e,8)/2;case vu:case _u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case bu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Tu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Du:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Iu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Pu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Lu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case La:case Fu:case Ou:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Up:case ku:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Uu:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ZT(n){switch(n){case vi:case Ap:return{byteLength:1,components:1};case Js:case Rp:case Ks:return{byteLength:2,components:1};case lu:case cu:return{byteLength:2,components:4};case _r:case au:case ri:return{byteLength:4,components:1};case Np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function F_(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function KT(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],y=d[h];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let y=d[h];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var QT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eC=`#ifdef USE_ALPHAHASH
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
#endif`,tC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,iC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sC=`#ifdef USE_AOMAP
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
#endif`,oC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aC=`#ifdef USE_BATCHING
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
#endif`,lC=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fC=`#ifdef USE_IRIDESCENCE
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
#endif`,hC=`#ifdef USE_BUMPMAP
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
#endif`,pC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vC=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_C=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,MC=`#if defined( USE_COLOR_ALPHA )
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
#endif`,EC=`#define PI 3.141592653589793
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
} // validated`,bC=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,SC=`vec3 transformedNormal = objectNormal;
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
#endif`,wC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,TC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,CC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,DC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,IC="gl_FragColor = linearToOutputTexel( gl_FragColor );",AC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RC=`#ifdef USE_ENVMAP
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
#endif`,NC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,PC=`#ifdef USE_ENVMAP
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
#endif`,LC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FC=`#ifdef USE_ENVMAP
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
#endif`,OC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,UC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,BC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,HC=`#ifdef USE_GRADIENTMAP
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
}`,VC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WC=`uniform bool receiveShadow;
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
#endif`,jC=`#ifdef USE_ENVMAP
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
#endif`,$C=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,XC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,YC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ZC=`PhysicalMaterial material;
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
#endif`,JC=`struct PhysicalMaterial {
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
}`,KC=`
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
#endif`,QC=`#if defined( RE_IndirectDiffuse )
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
#endif`,eD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tD=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nD=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iD=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rD=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lD=`#if defined( USE_POINTS_UV )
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
#endif`,cD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fD=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pD=`#ifdef USE_MORPHTARGETS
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
#endif`,mD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_D=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,MD=`#ifdef USE_NORMALMAP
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
#endif`,ED=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,TD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,DD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ID=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,RD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ND=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,LD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,FD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,OD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kD=`float getShadowMask() {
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
}`,UD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BD=`#ifdef USE_SKINNING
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
#endif`,HD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VD=`#ifdef USE_SKINNING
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
#endif`,zD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,GD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,WD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$D=`#ifdef USE_TRANSMISSION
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
#endif`,qD=`#ifdef USE_TRANSMISSION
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
#endif`,XD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,KD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QD=`uniform sampler2D t2D;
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
}`,e1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r1=`#include <common>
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
}`,s1=`#if DEPTH_PACKING == 3200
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
}`,o1=`#define DISTANCE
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
}`,a1=`#define DISTANCE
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
}`,l1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u1=`uniform float scale;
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
}`,d1=`uniform vec3 diffuse;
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
}`,f1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,p1=`#define LAMBERT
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
}`,m1=`#define LAMBERT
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
}`,g1=`#define MATCAP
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
}`,y1=`#define MATCAP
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
}`,v1=`#define NORMAL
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
}`,_1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,M1=`#define PHONG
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
}`,E1=`#define STANDARD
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
}`,b1=`#define STANDARD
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
}`,S1=`#define TOON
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
}`,w1=`#define TOON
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
}`,T1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,I1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,He={alphahash_fragment:QT,alphahash_pars_fragment:eC,alphamap_fragment:tC,alphamap_pars_fragment:nC,alphatest_fragment:iC,alphatest_pars_fragment:rC,aomap_fragment:sC,aomap_pars_fragment:oC,batching_pars_vertex:aC,batching_vertex:lC,begin_vertex:cC,beginnormal_vertex:uC,bsdfs:dC,iridescence_fragment:fC,bumpmap_pars_fragment:hC,clipping_planes_fragment:pC,clipping_planes_pars_fragment:mC,clipping_planes_pars_vertex:gC,clipping_planes_vertex:yC,color_fragment:vC,color_pars_fragment:_C,color_pars_vertex:xC,color_vertex:MC,common:EC,cube_uv_reflection_fragment:bC,defaultnormal_vertex:SC,displacementmap_pars_vertex:wC,displacementmap_vertex:TC,emissivemap_fragment:CC,emissivemap_pars_fragment:DC,colorspace_fragment:IC,colorspace_pars_fragment:AC,envmap_fragment:RC,envmap_common_pars_fragment:NC,envmap_pars_fragment:PC,envmap_pars_vertex:LC,envmap_physical_pars_fragment:jC,envmap_vertex:FC,fog_vertex:OC,fog_pars_vertex:kC,fog_fragment:UC,fog_pars_fragment:BC,gradientmap_pars_fragment:HC,lightmap_pars_fragment:VC,lights_lambert_fragment:zC,lights_lambert_pars_fragment:GC,lights_pars_begin:WC,lights_toon_fragment:$C,lights_toon_pars_fragment:qC,lights_phong_fragment:XC,lights_phong_pars_fragment:YC,lights_physical_fragment:ZC,lights_physical_pars_fragment:JC,lights_fragment_begin:KC,lights_fragment_maps:QC,lights_fragment_end:eD,logdepthbuf_fragment:tD,logdepthbuf_pars_fragment:nD,logdepthbuf_pars_vertex:iD,logdepthbuf_vertex:rD,map_fragment:sD,map_pars_fragment:oD,map_particle_fragment:aD,map_particle_pars_fragment:lD,metalnessmap_fragment:cD,metalnessmap_pars_fragment:uD,morphinstance_vertex:dD,morphcolor_vertex:fD,morphnormal_vertex:hD,morphtarget_pars_vertex:pD,morphtarget_vertex:mD,normal_fragment_begin:gD,normal_fragment_maps:yD,normal_pars_fragment:vD,normal_pars_vertex:_D,normal_vertex:xD,normalmap_pars_fragment:MD,clearcoat_normal_fragment_begin:ED,clearcoat_normal_fragment_maps:bD,clearcoat_pars_fragment:SD,iridescence_pars_fragment:wD,opaque_fragment:TD,packing:CD,premultiplied_alpha_fragment:DD,project_vertex:ID,dithering_fragment:AD,dithering_pars_fragment:RD,roughnessmap_fragment:ND,roughnessmap_pars_fragment:PD,shadowmap_pars_fragment:LD,shadowmap_pars_vertex:FD,shadowmap_vertex:OD,shadowmask_pars_fragment:kD,skinbase_vertex:UD,skinning_pars_vertex:BD,skinning_vertex:HD,skinnormal_vertex:VD,specularmap_fragment:zD,specularmap_pars_fragment:GD,tonemapping_fragment:WD,tonemapping_pars_fragment:jD,transmission_fragment:$D,transmission_pars_fragment:qD,uv_pars_fragment:XD,uv_pars_vertex:YD,uv_vertex:ZD,worldpos_vertex:JD,background_vert:KD,background_frag:QD,backgroundCube_vert:e1,backgroundCube_frag:t1,cube_vert:n1,cube_frag:i1,depth_vert:r1,depth_frag:s1,distanceRGBA_vert:o1,distanceRGBA_frag:a1,equirect_vert:l1,equirect_frag:c1,linedashed_vert:u1,linedashed_frag:d1,meshbasic_vert:f1,meshbasic_frag:h1,meshlambert_vert:p1,meshlambert_frag:m1,meshmatcap_vert:g1,meshmatcap_frag:y1,meshnormal_vert:v1,meshnormal_frag:_1,meshphong_vert:x1,meshphong_frag:M1,meshphysical_vert:E1,meshphysical_frag:b1,meshtoon_vert:S1,meshtoon_frag:w1,points_vert:T1,points_frag:C1,shadow_vert:D1,shadow_frag:I1,sprite_vert:A1,sprite_frag:R1},se={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Fe}},envmap:{envMap:{value:null},envMapRotation:{value:new Fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Fe},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0},uvTransform:{value:new Fe}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Fe},alphaMap:{value:null},alphaMapTransform:{value:new Fe},alphaTest:{value:0}}},xi={basic:{uniforms:cn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:cn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:cn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:cn([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:cn([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ue(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:cn([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:cn([se.points,se.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:cn([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:cn([se.common,se.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:cn([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:cn([se.sprite,se.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Fe}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:cn([se.common,se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:cn([se.lights,se.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};xi.physical={uniforms:cn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Fe},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Fe},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Fe},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Fe},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Fe},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Fe}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};var Hu={r:0,b:0,g:0},es=new pr,N1=new ht;function P1(n,e,t,i,r,s,o){let a=new Ue(0),l=s===!0?0:1,c,u,d=null,f=0,h=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function y(_){let v=!1,T=g(_);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===Da)?(u===void 0&&(u=new Q(new zt(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Qr(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,D,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),es.copy(v.backgroundRotation),es.x*=-1,es.y*=-1,es.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(es)),u.material.toneMapped=it.getTransfer(T.colorSpace)!==ft,(d!==T||f!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Q(new Ma(2,2),new ii({name:"BackgroundMaterial",uniforms:Qr(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=it.getTransfer(T.colorSpace)!==ft,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,v){_.getRGB(Hu,Wp(n)),i.buffers.color.setClear(Hu.r,Hu.g,Hu.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,p(a,l)},render:y,addToRenderList:m,dispose:x}}function L1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(E,R,H,B,W){let Y=!1,G=d(B,H,R);s!==G&&(s=G,c(s.object)),Y=h(E,B,H,W),Y&&g(E,B,H,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(E,R,H,B),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function d(E,R,H){let B=H.wireframe===!0,W=i[E.id];W===void 0&&(W={},i[E.id]=W);let Y=W[R.id];Y===void 0&&(Y={},W[R.id]=Y);let G=Y[B];return G===void 0&&(G=f(l()),Y[B]=G),G}function f(E){let R=[],H=[],B=[];for(let W=0;W<t;W++)R[W]=0,H[W]=0,B[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:H,attributeDivisors:B,object:E,attributes:{},index:null}}function h(E,R,H,B){let W=s.attributes,Y=R.attributes,G=0,J=H.getAttributes();for(let z in J)if(J[z].location>=0){let ge=W[z],Se=Y[z];if(Se===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(Se=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(Se=E.instanceColor)),ge===void 0||ge.attribute!==Se||Se&&ge.data!==Se.data)return!0;G++}return s.attributesNum!==G||s.index!==B}function g(E,R,H,B){let W={},Y=R.attributes,G=0,J=H.getAttributes();for(let z in J)if(J[z].location>=0){let ge=Y[z];ge===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(ge=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(ge=E.instanceColor));let Se={};Se.attribute=ge,ge&&ge.data&&(Se.data=ge.data),W[z]=Se,G++}s.attributes=W,s.attributesNum=G,s.index=B}function y(){let E=s.newAttributes;for(let R=0,H=E.length;R<H;R++)E[R]=0}function m(E){p(E,0)}function p(E,R){let H=s.newAttributes,B=s.enabledAttributes,W=s.attributeDivisors;H[E]=1,B[E]===0&&(n.enableVertexAttribArray(E),B[E]=1),W[E]!==R&&(n.vertexAttribDivisor(E,R),W[E]=R)}function x(){let E=s.newAttributes,R=s.enabledAttributes;for(let H=0,B=R.length;H<B;H++)R[H]!==E[H]&&(n.disableVertexAttribArray(H),R[H]=0)}function _(E,R,H,B,W,Y,G){G===!0?n.vertexAttribIPointer(E,R,H,W,Y):n.vertexAttribPointer(E,R,H,B,W,Y)}function v(E,R,H,B){y();let W=B.attributes,Y=H.getAttributes(),G=R.defaultAttributeValues;for(let J in Y){let z=Y[J];if(z.location>=0){let ce=W[J];if(ce===void 0&&(J==="instanceMatrix"&&E.instanceMatrix&&(ce=E.instanceMatrix),J==="instanceColor"&&E.instanceColor&&(ce=E.instanceColor)),ce!==void 0){let ge=ce.normalized,Se=ce.itemSize,$e=e.get(ce);if($e===void 0)continue;let mt=$e.buffer,$=$e.type,re=$e.bytesPerElement,Me=$===n.INT||$===n.UNSIGNED_INT||ce.gpuType===au;if(ce.isInterleavedBufferAttribute){let ue=ce.data,Ie=ue.stride,Ne=ce.offset;if(ue.isInstancedInterleavedBuffer){for(let qe=0;qe<z.locationSize;qe++)p(z.location+qe,ue.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let qe=0;qe<z.locationSize;qe++)m(z.location+qe);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let qe=0;qe<z.locationSize;qe++)_(z.location+qe,Se/z.locationSize,$,ge,Ie*re,(Ne+Se/z.locationSize*qe)*re,Me)}else{if(ce.isInstancedBufferAttribute){for(let ue=0;ue<z.locationSize;ue++)p(z.location+ue,ce.meshPerAttribute);E.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ue=0;ue<z.locationSize;ue++)m(z.location+ue);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let ue=0;ue<z.locationSize;ue++)_(z.location+ue,Se/z.locationSize,$,ge,Se*re,Se/z.locationSize*ue*re,Me)}}else if(G!==void 0){let ge=G[J];if(ge!==void 0)switch(ge.length){case 2:n.vertexAttrib2fv(z.location,ge);break;case 3:n.vertexAttrib3fv(z.location,ge);break;case 4:n.vertexAttrib4fv(z.location,ge);break;default:n.vertexAttrib1fv(z.location,ge)}}}}x()}function T(){A();for(let E in i){let R=i[E];for(let H in R){let B=R[H];for(let W in B)u(B[W].object),delete B[W];delete R[H]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;let R=i[E.id];for(let H in R){let B=R[H];for(let W in B)u(B[W].object),delete B[W];delete R[H]}delete i[E.id]}function D(E){for(let R in i){let H=i[R];if(H[E.id]===void 0)continue;let B=H[E.id];for(let W in B)u(B[W].object),delete B[W];delete H[E.id]}}function A(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:y,enableAttribute:m,disableUnusedAttributes:x}}function F1(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];t.update(h,i,1)}function l(c,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*f[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let D=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(D){return!(D!==zn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){let A=D===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(D!==vi&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==ri&&!A)}function l(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:T,maxSamples:w}}function k1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new hi,a=new Fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let x=s?0:i,_=x*4,v=p.clippingState||null;l.value=v,v=u(g,f,_,h);for(let T=0;T!==_;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=h+y*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,v=h;_!==y;++_,v+=4)o.copy(d[_]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function U1(n){let e=new WeakMap;function t(o,a){return a===ru?o.mapping=Yr:a===su&&(o.mapping=Zr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ru||a===su)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ic(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var to=4,f_=[.125,.215,.35,.446,.526,.582],is=20,Yp=new wa,h_=new Ue,Zp=null,Jp=0,Kp=0,Qp=!1,ns=(1+Math.sqrt(5))/2,eo=1/ns,p_=[new I(-ns,eo,0),new I(ns,eo,0),new I(-eo,0,ns),new I(eo,0,ns),new I(0,ns,-eo),new I(0,ns,eo),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Gu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Zp=this._renderer.getRenderTarget(),Jp=this._renderer.getActiveCubeFace(),Kp=this._renderer.getActiveMipmapLevel(),Qp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zp,Jp,Kp),this._renderer.xr.enabled=Qp,e.scissorTest=!1,Vu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Yr||e.mapping===Zr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zp=this._renderer.getRenderTarget(),Jp=this._renderer.getActiveCubeFace(),Kp=this._renderer.getActiveMipmapLevel(),Qp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:Ks,format:zn,colorSpace:Gr,depthBuffer:!1},r=m_(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=m_(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=B1(s)),this._blurMaterial=H1(s,e,t)}return r}_compileMaterial(e){let t=new Q(this._lodPlanes[0],e);this._renderer.compile(t,Yp)}_sceneToCubeUV(e,t,i,r){let a=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(h_),u.toneMapping=ji,u.autoClear=!1;let h=new Dn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new Q(new zt,h),y=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,y=!0):(h.color.copy(h_),y=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Vu(r,x*_,p>2?_:0,_,_),u.setRenderTarget(r),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Yr||e.mapping===Zr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=y_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=g_());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Q(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Vu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Yp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=p_[(r-s-1)%p_.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Q(this._lodPlanes[r],c),f=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*is-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):is;m>is&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);let p=[],x=0;for(let D=0;D<is;++D){let A=D/y,S=Math.exp(-A*A/2);p.push(S),D===0?x+=S:D<m&&(x+=2*S)}for(let D=0;D<p.length;D++)p[D]=p[D]/x;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-i;let v=this._sizeLods[r],T=3*v*(r>_-to?r-_+to:0),w=4*(this._cubeSize-v);Vu(t,T,w,3*v,2*v),l.setRenderTarget(t),l.render(d,Yp)}};function B1(n){let e=[],t=[],i=[],r=n,s=n-to+1+f_.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-to?l=f_[o-n+to-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,y=3,m=2,p=1,x=new Float32Array(y*g*h),_=new Float32Array(m*g*h),v=new Float32Array(p*g*h);for(let w=0;w<h;w++){let D=w%3*2/3-1,A=w>2?0:-1,S=[D,A,0,D+2/3,A,0,D+2/3,A+1,0,D,A,0,D+2/3,A+1,0,D,A+1,0];x.set(S,y*g*w),_.set(f,m*g*w);let E=[w,w,w,w,w,w];v.set(E,p*g*w)}let T=new Vt;T.setAttribute("position",new ln(x,y)),T.setAttribute("uv",new ln(_,m)),T.setAttribute("faceIndex",new ln(v,p)),e.push(T),r>to&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function m_(n,e,t){let i=new mi(n,e,t);return i.texture.mapping=Da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Vu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function H1(n,e,t){let i=new Float32Array(is),r=new I(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:cm(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function g_(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function y_(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function cm(){return`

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
	`}function V1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ru||l===su,u=l===Yr||l===Zr;if(c||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Gu(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Gu(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function z1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Kr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function G1(n,e,t,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let h=s.get(f);h&&(e.remove(h),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let h in f)e.update(f[h],n.ARRAY_BUFFER)}function c(d){let f=[],h=d.index,g=d.attributes.position,y=0;if(h!==null){let x=h.array;y=h.version;for(let _=0,v=x.length;_<v;_+=3){let T=x[_+0],w=x[_+1],D=x[_+2];f.push(T,w,w,D,D,T)}}else if(g!==void 0){let x=g.array;y=g.version;for(let _=0,v=x.length/3-1;_<v;_+=3){let T=_+0,w=_+1,D=_+2;f.push(T,w,w,D,D,T)}}else return;let m=new(Gp(f)?la:aa)(f,1);m.version=y;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){let f=s.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function W1(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,f*o,g),t.update(h,i,g))}function u(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function d(f,h,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,h[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,f,0,y,0,g);let p=0;for(let x=0;x<g;x++)p+=h[x]*y[x];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function j1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $1(n,e,t){let i=new WeakMap,r=new dt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let E=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var h=E;f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],v=0;g===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,w=1;T>e.maxTextureSize&&(w=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let D=new Float32Array(T*w*4*d),A=new oa(D,T,w,d);A.type=ri,A.needsUpdate=!0;let S=v*4;for(let R=0;R<d;R++){let H=p[R],B=x[R],W=_[R],Y=T*w*4*R;for(let G=0;G<H.count;G++){let J=G*S;g===!0&&(r.fromBufferAttribute(H,G),D[Y+J+0]=r.x,D[Y+J+1]=r.y,D[Y+J+2]=r.z,D[Y+J+3]=0),y===!0&&(r.fromBufferAttribute(B,G),D[Y+J+4]=r.x,D[Y+J+5]=r.y,D[Y+J+6]=r.z,D[Y+J+7]=0),m===!0&&(r.fromBufferAttribute(W,G),D[Y+J+8]=r.x,D[Y+J+9]=r.y,D[Y+J+10]=r.z,D[Y+J+11]=W.itemSize===4?r.w:1)}}f={count:d,texture:A,size:new oe(T,w)},i.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];let y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function q1(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var O_=new _i,v_=new ga(1,1),k_=new oa,U_=new Cc,B_=new ua,__=[],x_=[],M_=new Float32Array(16),E_=new Float32Array(9),b_=new Float32Array(4);function io(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=__[r];if(s===void 0&&(s=new Float32Array(r),__[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ju(n,e){let t=x_[e];t===void 0&&(t=new Int32Array(e),x_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function X1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function K1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;b_.set(i),n.uniformMatrix2fv(this.addr,!1,b_),Wt(t,i)}}function Q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;E_.set(i),n.uniformMatrix3fv(this.addr,!1,E_),Wt(t,i)}}function eI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;M_.set(i),n.uniformMatrix4fv(this.addr,!1,M_),Wt(t,i)}}function tI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function nI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function iI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function rI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function sI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function oI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function aI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function lI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function cI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(v_.compareFunction=Hp,s=v_):s=O_,t.setTexture2D(e||s,r)}function uI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||U_,r)}function dI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||B_,r)}function fI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||k_,r)}function hI(n){switch(n){case 5126:return X1;case 35664:return Y1;case 35665:return Z1;case 35666:return J1;case 35674:return K1;case 35675:return Q1;case 35676:return eI;case 5124:case 35670:return tI;case 35667:case 35671:return nI;case 35668:case 35672:return iI;case 35669:case 35673:return rI;case 5125:return sI;case 36294:return oI;case 36295:return aI;case 36296:return lI;case 35678:case 36198:case 36298:case 36306:case 35682:return cI;case 35679:case 36299:case 36307:return uI;case 35680:case 36300:case 36308:case 36293:return dI;case 36289:case 36303:case 36311:case 36292:return fI}}function pI(n,e){n.uniform1fv(this.addr,e)}function mI(n,e){let t=io(e,this.size,2);n.uniform2fv(this.addr,t)}function gI(n,e){let t=io(e,this.size,3);n.uniform3fv(this.addr,t)}function yI(n,e){let t=io(e,this.size,4);n.uniform4fv(this.addr,t)}function vI(n,e){let t=io(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _I(n,e){let t=io(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xI(n,e){let t=io(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function MI(n,e){n.uniform1iv(this.addr,e)}function EI(n,e){n.uniform2iv(this.addr,e)}function bI(n,e){n.uniform3iv(this.addr,e)}function SI(n,e){n.uniform4iv(this.addr,e)}function wI(n,e){n.uniform1uiv(this.addr,e)}function TI(n,e){n.uniform2uiv(this.addr,e)}function CI(n,e){n.uniform3uiv(this.addr,e)}function DI(n,e){n.uniform4uiv(this.addr,e)}function II(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||O_,s[o])}function AI(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||U_,s[o])}function RI(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||B_,s[o])}function NI(n,e,t){let i=this.cache,r=e.length,s=ju(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||k_,s[o])}function PI(n){switch(n){case 5126:return pI;case 35664:return mI;case 35665:return gI;case 35666:return yI;case 35674:return vI;case 35675:return _I;case 35676:return xI;case 5124:case 35670:return MI;case 35667:case 35671:return EI;case 35668:case 35672:return bI;case 35669:case 35673:return SI;case 5125:return wI;case 36294:return TI;case 36295:return CI;case 36296:return DI;case 35678:case 36198:case 36298:case 36306:case 35682:return II;case 35679:case 36299:case 36307:return AI;case 35680:case 36300:case 36308:case 36293:return RI;case 36289:case 36303:case 36311:case 36292:return NI}}var tm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hI(t.type)}},nm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PI(t.type)}},im=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},em=/(\w+)(\])?(\[|\.)?/g;function S_(n,e){n.seq.push(e),n.map[e.id]=e}function LI(n,e,t){let i=n.name,r=i.length;for(em.lastIndex=0;;){let s=em.exec(i),o=em.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){S_(t,c===void 0?new tm(a,n,e):new nm(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new im(a),S_(t,d)),t=d}}}var no=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);LI(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function w_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var FI=37297,OI=0;function kI(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var T_=new Fe;function UI(n){it._getMatrix(T_,it.workingColorSpace,n);let e=`mat3( ${T_.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case na:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function C_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+kI(n.getShaderSource(e),o)}else return r}function BI(n,e){let t=UI(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function HI(n,e){let t;switch(e){case G0:t="Linear";break;case W0:t="Reinhard";break;case j0:t="Cineon";break;case iu:t="ACESFilmic";break;case q0:t="AgX";break;case X0:t="Neutral";break;case $0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zu=new I;function VI(){it.getLuminanceCoefficients(zu);let n=zu.x.toFixed(4),e=zu.y.toFixed(4),t=zu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zI(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oa).join(`
`)}function GI(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function WI(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Oa(n){return n!==""}function D_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function I_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jI=/^[ \t]*#include +<([\w\d./]+)>/gm;function rm(n){return n.replace(jI,qI)}var $I=new Map;function qI(n,e){let t=He[e];if(t===void 0){let i=$I.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return rm(t)}var XI=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function A_(n){return n.replace(XI,YI)}function YI(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function R_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function ZI(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Yc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===yi&&(e="SHADOWMAP_TYPE_VSM"),e}function JI(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Yr:case Zr:e="ENVMAP_TYPE_CUBE";break;case Da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function KI(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Zr&&(e="ENVMAP_MODE_REFRACTION"),e}function QI(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ip:e="ENVMAP_BLENDING_MULTIPLY";break;case V0:e="ENVMAP_BLENDING_MIX";break;case z0:e="ENVMAP_BLENDING_ADD";break}return e}function eA(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function tA(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ZI(t),c=JI(t),u=KI(t),d=QI(t),f=eA(t),h=zI(t),g=GI(s),y=r.createProgram(),m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Oa).join(`
`),p.length>0&&(p+=`
`)):(m=[R_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oa).join(`
`),p=[R_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ji?"#define TONE_MAPPING":"",t.toneMapping!==ji?He.tonemapping_pars_fragment:"",t.toneMapping!==ji?HI("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,BI("linearToOutputTexel",t.outputColorSpace),VI(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Oa).join(`
`)),o=rm(o),o=D_(o,t),o=I_(o,t),a=rm(a),a=D_(a,t),a=I_(a,t),o=A_(o),a=A_(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+o,v=x+p+a,T=w_(r,r.VERTEX_SHADER,_),w=w_(r,r.FRAGMENT_SHADER,v);r.attachShader(y,T),r.attachShader(y,w),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function D(R){if(n.debug.checkShaderErrors){let H=r.getProgramInfoLog(y).trim(),B=r.getShaderInfoLog(T).trim(),W=r.getShaderInfoLog(w).trim(),Y=!0,G=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,T,w);else{let J=C_(r,T,"vertex"),z=C_(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+J+`
`+z)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||W==="")&&(G=!1);G&&(R.diagnostics={runnable:Y,programLog:H,vertexShader:{log:B,prefix:m},fragmentShader:{log:W,prefix:p}})}r.deleteShader(T),r.deleteShader(w),A=new no(r,y),S=WI(r,y)}let A;this.getUniforms=function(){return A===void 0&&D(this),A};let S;this.getAttributes=function(){return S===void 0&&D(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(y,FI)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=OI++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=w,this}var nA=0,sm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new om(e),t.set(e,i)),i}},om=class{constructor(e){this.id=nA++,this.code=e,this.usedTimes=0}};function iA(n,e,t,i,r,s,o){let a=new Gs,l=new sm,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,E,R,H,B){let W=H.fog,Y=B.geometry,G=S.isMeshStandardMaterial?H.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||G),z=J&&J.mapping===Da?J.image.height:null,ce=g[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let ge=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Se=ge!==void 0?ge.length:0,$e=0;Y.morphAttributes.position!==void 0&&($e=1),Y.morphAttributes.normal!==void 0&&($e=2),Y.morphAttributes.color!==void 0&&($e=3);let mt,$,re,Me;if(ce){let ut=xi[ce];mt=ut.vertexShader,$=ut.fragmentShader}else mt=S.vertexShader,$=S.fragmentShader,l.update(S),re=l.getVertexShaderID(S),Me=l.getFragmentShaderID(S);let ue=n.getRenderTarget(),Ie=n.state.buffers.depth.getReversed(),Ne=B.isInstancedMesh===!0,qe=B.isBatchedMesh===!0,Tt=!!S.map,Ke=!!S.matcap,Pt=!!J,N=!!S.aoMap,In=!!S.lightMap,Xe=!!S.bumpMap,Ye=!!S.normalMap,we=!!S.displacementMap,_t=!!S.emissiveMap,be=!!S.metalnessMap,C=!!S.roughnessMap,M=S.anisotropy>0,O=S.clearcoat>0,q=S.dispersion>0,Z=S.iridescence>0,j=S.sheen>0,Ee=S.transmission>0,de=M&&!!S.anisotropyMap,ye=O&&!!S.clearcoatMap,Qe=O&&!!S.clearcoatNormalMap,ne=O&&!!S.clearcoatRoughnessMap,ve=Z&&!!S.iridescenceMap,De=Z&&!!S.iridescenceThicknessMap,Ae=j&&!!S.sheenColorMap,_e=j&&!!S.sheenRoughnessMap,Ze=!!S.specularMap,Be=!!S.specularColorMap,yt=!!S.specularIntensityMap,P=Ee&&!!S.transmissionMap,ae=Ee&&!!S.thicknessMap,V=!!S.gradientMap,X=!!S.alphaMap,he=S.alphaTest>0,fe=!!S.alphaHash,Oe=!!S.extensions,At=ji;S.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(At=n.toneMapping);let Kt={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:mt,fragmentShader:$,defines:S.defines,customVertexShaderID:re,customFragmentShaderID:Me,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:qe,batchingColor:qe&&B._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&B.instanceColor!==null,instancingMorph:Ne&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ue===null?n.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Gr,alphaToCoverage:!!S.alphaToCoverage,map:Tt,matcap:Ke,envMap:Pt,envMapMode:Pt&&J.mapping,envMapCubeUVHeight:z,aoMap:N,lightMap:In,bumpMap:Xe,normalMap:Ye,displacementMap:f&&we,emissiveMap:_t,normalMapObjectSpace:Ye&&S.normalMapType===K0,normalMapTangentSpace:Ye&&S.normalMapType===Bp,metalnessMap:be,roughnessMap:C,anisotropy:M,anisotropyMap:de,clearcoat:O,clearcoatMap:ye,clearcoatNormalMap:Qe,clearcoatRoughnessMap:ne,dispersion:q,iridescence:Z,iridescenceMap:ve,iridescenceThicknessMap:De,sheen:j,sheenColorMap:Ae,sheenRoughnessMap:_e,specularMap:Ze,specularColorMap:Be,specularIntensityMap:yt,transmission:Ee,transmissionMap:P,thicknessMap:ae,gradientMap:V,opaque:S.transparent===!1&&S.blending===Br&&S.alphaToCoverage===!1,alphaMap:X,alphaTest:he,alphaHash:fe,combine:S.combine,mapUv:Tt&&y(S.map.channel),aoMapUv:N&&y(S.aoMap.channel),lightMapUv:In&&y(S.lightMap.channel),bumpMapUv:Xe&&y(S.bumpMap.channel),normalMapUv:Ye&&y(S.normalMap.channel),displacementMapUv:we&&y(S.displacementMap.channel),emissiveMapUv:_t&&y(S.emissiveMap.channel),metalnessMapUv:be&&y(S.metalnessMap.channel),roughnessMapUv:C&&y(S.roughnessMap.channel),anisotropyMapUv:de&&y(S.anisotropyMap.channel),clearcoatMapUv:ye&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Qe&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ve&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:De&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:_e&&y(S.sheenRoughnessMap.channel),specularMapUv:Ze&&y(S.specularMap.channel),specularColorMapUv:Be&&y(S.specularColorMap.channel),specularIntensityMapUv:yt&&y(S.specularIntensityMap.channel),transmissionMapUv:P&&y(S.transmissionMap.channel),thicknessMapUv:ae&&y(S.thicknessMap.channel),alphaMapUv:X&&y(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(Ye||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Y.attributes.uv&&(Tt||X),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ie,skinning:B.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:$e,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:At,decodeVideoTexture:Tt&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===ft,decodeVideoTextureEmissive:_t&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===ft,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===yn,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||qe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function p(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)E.push(R),E.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(E,S),_(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function x(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let E=g[S.type],R;if(E){let H=xi[E];R=d_.clone(H.uniforms)}else R=S.uniforms;return R}function T(S,E){let R;for(let H=0,B=u.length;H<B;H++){let W=u[H];if(W.cacheKey===E){R=W,++R.usedTimes;break}}return R===void 0&&(R=new tA(n,E,S,s),u.push(R)),R}function w(S){if(--S.usedTimes===0){let E=u.indexOf(S);u[E]=u[u.length-1],u.pop(),S.destroy()}}function D(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:w,releaseShaderCache:D,programs:u,dispose:A}}function rA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function sA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function N_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function P_(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,h,g,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function a(d,f,h,g,y,m){let p=o(d,f,h,g,y,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(d,f,h,g,y,m){let p=o(d,f,h,g,y,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||sA),i.length>1&&i.sort(f||N_),r.length>1&&r.sort(f||N_)}function u(){for(let d=e,f=n.length;d<f;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function oA(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new P_,n.set(i,[o])):r>=s.length?(o=new P_,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function aA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function lA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var cA=0;function uA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function dA(n){let e=new aA,t=lA(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let r=new I,s=new ht,o=new ht;function a(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,g=0,y=0,m=0,p=0,x=0,_=0,v=0,T=0,w=0,D=0;c.sort(uA);for(let S=0,E=c.length;S<E;S++){let R=c[S],H=R.color,B=R.intensity,W=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=H.r*B,d+=H.g*B,f+=H.b*B;else if(R.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(R.sh.coefficients[G],B);D++}else if(R.isDirectionalLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,z=t.get(R);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.directionalShadow[h]=z,i.directionalShadowMap[h]=Y,i.directionalShadowMatrix[h]=R.shadow.matrix,x++}i.directional[h]=G,h++}else if(R.isSpotLight){let G=e.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(H).multiplyScalar(B),G.distance=W,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,i.spot[y]=G;let J=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,J.updateMatrices(R),R.castShadow&&w++),i.spotLightMatrix[y]=J.matrix,R.castShadow){let z=t.get(R);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,i.spotShadow[y]=z,i.spotShadowMap[y]=Y,v++}y++}else if(R.isRectAreaLight){let G=e.get(R);G.color.copy(H).multiplyScalar(B),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=G,m++}else if(R.isPointLight){let G=e.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let J=R.shadow,z=t.get(R);z.shadowIntensity=J.intensity,z.shadowBias=J.bias,z.shadowNormalBias=J.normalBias,z.shadowRadius=J.radius,z.shadowMapSize=J.mapSize,z.shadowCameraNear=J.camera.near,z.shadowCameraFar=J.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=R.shadow.matrix,_++}i.point[g]=G,g++}else if(R.isHemisphereLight){let G=e.get(R);G.skyColor.copy(R.color).multiplyScalar(B),G.groundColor.copy(R.groundColor).multiplyScalar(B),i.hemi[p]=G,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==h||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==D)&&(i.directional.length=h,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=D,A.directionalLength=h,A.pointLength=g,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=D,i.version=cA++)}function l(c,u){let d=0,f=0,h=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let _=c[p];if(_.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(_.isSpotLight){let v=i.spot[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function L_(n){let e=new dA(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function fA(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new L_(n),e.set(r,[a])):s>=o.length?(a=new L_(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var hA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pA=`uniform sampler2D shadow_pass;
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
}`;function mA(n,e,t){let i=new js,r=new oe,s=new oe,o=new dt,a=new Uc({depthPacking:J0}),l=new Bc,c={},u=t.maxTextureSize,d={[Ui]:gn,[gn]:Ui,[yn]:yn},f=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:hA,fragmentShader:pA}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new Vt;g.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Q(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wp;let p=this.type;this.render=function(w,D,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=n.getRenderTarget(),E=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Wi),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=p!==yi&&this.type===yi,W=p===yi&&this.type!==yi;for(let Y=0,G=w.length;Y<G;Y++){let J=w[Y],z=J.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let ce=z.getFrameExtents();if(r.multiply(ce),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ce.x),r.x=s.x*ce.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ce.y),r.y=s.y*ce.y,z.mapSize.y=s.y)),z.map===null||B===!0||W===!0){let Se=this.type!==yi?{minFilter:xn,magFilter:xn}:{};z.map!==null&&z.map.dispose(),z.map=new mi(r.x,r.y,Se),z.map.texture.name=J.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();let ge=z.getViewportCount();for(let Se=0;Se<ge;Se++){let $e=z.getViewport(Se);o.set(s.x*$e.x,s.y*$e.y,s.x*$e.z,s.y*$e.w),H.viewport(o),z.updateMatrices(J,Se),i=z.getFrustum(),v(D,A,z.camera,J,this.type)}z.isPointLightShadow!==!0&&this.type===yi&&x(z,A),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,E,R)};function x(w,D){let A=e.update(y);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new mi(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(D,null,A,f,y,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(D,null,A,h,y,null)}function _(w,D,A,S){let E=null,R=A.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)E=R;else if(E=A.isPointLight===!0?l:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let H=E.uuid,B=D.uuid,W=c[H];W===void 0&&(W={},c[H]=W);let Y=W[B];Y===void 0&&(Y=E.clone(),W[B]=Y,D.addEventListener("dispose",T)),E=Y}if(E.visible=D.visible,E.wireframe=D.wireframe,S===yi?E.side=D.shadowSide!==null?D.shadowSide:D.side:E.side=D.shadowSide!==null?D.shadowSide:d[D.side],E.alphaMap=D.alphaMap,E.alphaTest=D.alphaTest,E.map=D.map,E.clipShadows=D.clipShadows,E.clippingPlanes=D.clippingPlanes,E.clipIntersection=D.clipIntersection,E.displacementMap=D.displacementMap,E.displacementScale=D.displacementScale,E.displacementBias=D.displacementBias,E.wireframeLinewidth=D.wireframeLinewidth,E.linewidth=D.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=n.properties.get(E);H.light=A}return E}function v(w,D,A,S,E){if(w.visible===!1)return;if(w.layers.test(D.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===yi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,w.matrixWorld);let B=e.update(w),W=w.material;if(Array.isArray(W)){let Y=B.groups;for(let G=0,J=Y.length;G<J;G++){let z=Y[G],ce=W[z.materialIndex];if(ce&&ce.visible){let ge=_(w,ce,S,E);w.onBeforeShadow(n,w,D,A,B,ge,z),n.renderBufferDirect(A,null,B,ge,w,z),w.onAfterShadow(n,w,D,A,B,ge,z)}}}else if(W.visible){let Y=_(w,W,S,E);w.onBeforeShadow(n,w,D,A,B,Y,null),n.renderBufferDirect(A,null,B,Y,w,null),w.onAfterShadow(n,w,D,A,B,Y,null)}}let H=w.children;for(let B=0,W=H.length;B<W;B++)v(H[B],D,A,S,E)}function T(w){w.target.removeEventListener("dispose",T);for(let A in c){let S=c[A],E=w.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var gA={[Zc]:Jc,[Kc]:tu,[Qc]:nu,[Hr]:eu,[Jc]:Zc,[tu]:Kc,[nu]:Qc,[eu]:Hr};function yA(n,e){function t(){let P=!1,ae=new dt,V=null,X=new dt(0,0,0,0);return{setMask:function(he){V!==he&&!P&&(n.colorMask(he,he,he,he),V=he)},setLocked:function(he){P=he},setClear:function(he,fe,Oe,At,Kt){Kt===!0&&(he*=At,fe*=At,Oe*=At),ae.set(he,fe,Oe,At),X.equals(ae)===!1&&(n.clearColor(he,fe,Oe,At),X.copy(ae))},reset:function(){P=!1,V=null,X.set(-1,0,0,0)}}}function i(){let P=!1,ae=!1,V=null,X=null,he=null;return{setReversed:function(fe){if(ae!==fe){let Oe=e.get("EXT_clip_control");ae?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let At=he;he=null,this.setClear(At)}ae=fe},getReversed:function(){return ae},setTest:function(fe){fe?ue(n.DEPTH_TEST):Ie(n.DEPTH_TEST)},setMask:function(fe){V!==fe&&!P&&(n.depthMask(fe),V=fe)},setFunc:function(fe){if(ae&&(fe=gA[fe]),X!==fe){switch(fe){case Zc:n.depthFunc(n.NEVER);break;case Jc:n.depthFunc(n.ALWAYS);break;case Kc:n.depthFunc(n.LESS);break;case Hr:n.depthFunc(n.LEQUAL);break;case Qc:n.depthFunc(n.EQUAL);break;case eu:n.depthFunc(n.GEQUAL);break;case tu:n.depthFunc(n.GREATER);break;case nu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}X=fe}},setLocked:function(fe){P=fe},setClear:function(fe){he!==fe&&(ae&&(fe=1-fe),n.clearDepth(fe),he=fe)},reset:function(){P=!1,V=null,X=null,he=null,ae=!1}}}function r(){let P=!1,ae=null,V=null,X=null,he=null,fe=null,Oe=null,At=null,Kt=null;return{setTest:function(ut){P||(ut?ue(n.STENCIL_TEST):Ie(n.STENCIL_TEST))},setMask:function(ut){ae!==ut&&!P&&(n.stencilMask(ut),ae=ut)},setFunc:function(ut,Wn,bi){(V!==ut||X!==Wn||he!==bi)&&(n.stencilFunc(ut,Wn,bi),V=ut,X=Wn,he=bi)},setOp:function(ut,Wn,bi){(fe!==ut||Oe!==Wn||At!==bi)&&(n.stencilOp(ut,Wn,bi),fe=ut,Oe=Wn,At=bi)},setLocked:function(ut){P=ut},setClear:function(ut){Kt!==ut&&(n.clearStencil(ut),Kt=ut)},reset:function(){P=!1,ae=null,V=null,X=null,he=null,fe=null,Oe=null,At=null,Kt=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,h=[],g=null,y=!1,m=null,p=null,x=null,_=null,v=null,T=null,w=null,D=new Ue(0,0,0),A=0,S=!1,E=null,R=null,H=null,B=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,J=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=J>=1):z.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=J>=2);let ce=null,ge={},Se=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),mt=new dt().fromArray(Se),$=new dt().fromArray($e);function re(P,ae,V,X){let he=new Uint8Array(4),fe=n.createTexture();n.bindTexture(P,fe),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Oe=0;Oe<V;Oe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,X,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ae+Oe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return fe}let Me={};Me[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),Me[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Me[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(n.DEPTH_TEST),o.setFunc(Hr),Xe(!1),Ye(Sp),ue(n.CULL_FACE),N(Wi);function ue(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Ie(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Ne(P,ae){return d[P]!==ae?(n.bindFramebuffer(P,ae),d[P]=ae,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=ae),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function qe(P,ae){let V=h,X=!1;if(P){V=f.get(ae),V===void 0&&(V=[],f.set(ae,V));let he=P.textures;if(V.length!==he.length||V[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Oe=he.length;fe<Oe;fe++)V[fe]=n.COLOR_ATTACHMENT0+fe;V.length=he.length,X=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,X=!0);X&&n.drawBuffers(V)}function Tt(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let Ke={[hr]:n.FUNC_ADD,[S0]:n.FUNC_SUBTRACT,[w0]:n.FUNC_REVERSE_SUBTRACT};Ke[T0]=n.MIN,Ke[C0]=n.MAX;let Pt={[D0]:n.ZERO,[I0]:n.ONE,[A0]:n.SRC_COLOR,[Mc]:n.SRC_ALPHA,[O0]:n.SRC_ALPHA_SATURATE,[L0]:n.DST_COLOR,[N0]:n.DST_ALPHA,[R0]:n.ONE_MINUS_SRC_COLOR,[Ec]:n.ONE_MINUS_SRC_ALPHA,[F0]:n.ONE_MINUS_DST_COLOR,[P0]:n.ONE_MINUS_DST_ALPHA,[k0]:n.CONSTANT_COLOR,[U0]:n.ONE_MINUS_CONSTANT_COLOR,[B0]:n.CONSTANT_ALPHA,[H0]:n.ONE_MINUS_CONSTANT_ALPHA};function N(P,ae,V,X,he,fe,Oe,At,Kt,ut){if(P===Wi){y===!0&&(Ie(n.BLEND),y=!1);return}if(y===!1&&(ue(n.BLEND),y=!0),P!==b0){if(P!==m||ut!==S){if((p!==hr||v!==hr)&&(n.blendEquation(n.FUNC_ADD),p=hr,v=hr),ut)switch(P){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tp:n.blendFunc(n.ONE,n.ONE);break;case Cp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}x=null,_=null,T=null,w=null,D.set(0,0,0),A=0,m=P,S=ut}return}he=he||ae,fe=fe||V,Oe=Oe||X,(ae!==p||he!==v)&&(n.blendEquationSeparate(Ke[ae],Ke[he]),p=ae,v=he),(V!==x||X!==_||fe!==T||Oe!==w)&&(n.blendFuncSeparate(Pt[V],Pt[X],Pt[fe],Pt[Oe]),x=V,_=X,T=fe,w=Oe),(At.equals(D)===!1||Kt!==A)&&(n.blendColor(At.r,At.g,At.b,Kt),D.copy(At),A=Kt),m=P,S=!1}function In(P,ae){P.side===yn?Ie(n.CULL_FACE):ue(n.CULL_FACE);let V=P.side===gn;ae&&(V=!V),Xe(V),P.blending===Br&&P.transparent===!1?N(Wi):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);let X=P.stencilWrite;a.setTest(X),X&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(P){E!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),E=P)}function Ye(P){P!==M0?(ue(n.CULL_FACE),P!==R&&(P===Sp?n.cullFace(n.BACK):P===E0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ie(n.CULL_FACE),R=P}function we(P){P!==H&&(G&&n.lineWidth(P),H=P)}function _t(P,ae,V){P?(ue(n.POLYGON_OFFSET_FILL),(B!==ae||W!==V)&&(n.polygonOffset(ae,V),B=ae,W=V)):Ie(n.POLYGON_OFFSET_FILL)}function be(P){P?ue(n.SCISSOR_TEST):Ie(n.SCISSOR_TEST)}function C(P){P===void 0&&(P=n.TEXTURE0+Y-1),ce!==P&&(n.activeTexture(P),ce=P)}function M(P,ae,V){V===void 0&&(ce===null?V=n.TEXTURE0+Y-1:V=ce);let X=ge[V];X===void 0&&(X={type:void 0,texture:void 0},ge[V]=X),(X.type!==P||X.texture!==ae)&&(ce!==V&&(n.activeTexture(V),ce=V),n.bindTexture(P,ae||Me[P]),X.type=P,X.texture=ae)}function O(){let P=ge[ce];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Z(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Qe(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ne(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ve(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function De(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ae(P){mt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),mt.copy(P))}function _e(P){$.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),$.copy(P))}function Ze(P,ae){let V=c.get(ae);V===void 0&&(V=new WeakMap,c.set(ae,V));let X=V.get(P);X===void 0&&(X=n.getUniformBlockIndex(ae,P.name),V.set(P,X))}function Be(P,ae){let X=c.get(ae).get(P);l.get(ae)!==X&&(n.uniformBlockBinding(ae,X,P.__bindingPointIndex),l.set(ae,X))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ce=null,ge={},d={},f=new WeakMap,h=[],g=null,y=!1,m=null,p=null,x=null,_=null,v=null,T=null,w=null,D=new Ue(0,0,0),A=0,S=!1,E=null,R=null,H=null,B=null,W=null,mt.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ue,disable:Ie,bindFramebuffer:Ne,drawBuffers:qe,useProgram:Tt,setBlending:N,setMaterial:In,setFlipSided:Xe,setCullFace:Ye,setLineWidth:we,setPolygonOffset:_t,setScissorTest:be,activeTexture:C,bindTexture:M,unbindTexture:O,compressedTexImage2D:q,compressedTexImage3D:Z,texImage2D:ve,texImage3D:De,updateUBOMapping:Ze,uniformBlockBinding:Be,texStorage2D:Qe,texStorage3D:ne,texSubImage2D:j,texSubImage3D:Ee,compressedTexSubImage2D:de,compressedTexSubImage3D:ye,scissor:Ae,viewport:_e,reset:yt}}function vA(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return h?new OffscreenCanvas(C,M):ra("canvas")}function y(C,M,O){let q=1,Z=be(C);if((Z.width>O||Z.height>O)&&(q=O/Math.max(Z.width,Z.height)),q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let j=Math.floor(q*Z.width),Ee=Math.floor(q*Z.height);d===void 0&&(d=g(j,Ee));let de=M?g(j,Ee):d;return de.width=j,de.height=Ee,de.getContext("2d").drawImage(C,0,0,j,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+j+"x"+Ee+")."),de}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(C,M,O,q,Z=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let j=M;if(M===n.RED&&(O===n.FLOAT&&(j=n.R32F),O===n.HALF_FLOAT&&(j=n.R16F),O===n.UNSIGNED_BYTE&&(j=n.R8)),M===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.R8UI),O===n.UNSIGNED_SHORT&&(j=n.R16UI),O===n.UNSIGNED_INT&&(j=n.R32UI),O===n.BYTE&&(j=n.R8I),O===n.SHORT&&(j=n.R16I),O===n.INT&&(j=n.R32I)),M===n.RG&&(O===n.FLOAT&&(j=n.RG32F),O===n.HALF_FLOAT&&(j=n.RG16F),O===n.UNSIGNED_BYTE&&(j=n.RG8)),M===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RG8UI),O===n.UNSIGNED_SHORT&&(j=n.RG16UI),O===n.UNSIGNED_INT&&(j=n.RG32UI),O===n.BYTE&&(j=n.RG8I),O===n.SHORT&&(j=n.RG16I),O===n.INT&&(j=n.RG32I)),M===n.RGB_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGB8UI),O===n.UNSIGNED_SHORT&&(j=n.RGB16UI),O===n.UNSIGNED_INT&&(j=n.RGB32UI),O===n.BYTE&&(j=n.RGB8I),O===n.SHORT&&(j=n.RGB16I),O===n.INT&&(j=n.RGB32I)),M===n.RGBA_INTEGER&&(O===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),O===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),O===n.UNSIGNED_INT&&(j=n.RGBA32UI),O===n.BYTE&&(j=n.RGBA8I),O===n.SHORT&&(j=n.RGBA16I),O===n.INT&&(j=n.RGBA32I)),M===n.RGB&&O===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),M===n.RGBA){let Ee=Z?na:it.getTransfer(q);O===n.FLOAT&&(j=n.RGBA32F),O===n.HALF_FLOAT&&(j=n.RGBA16F),O===n.UNSIGNED_BYTE&&(j=Ee===ft?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(C,M){let O;return C?M===null||M===_r||M===Jr?O=n.DEPTH24_STENCIL8:M===ri?O=n.DEPTH32F_STENCIL8:M===Js&&(O=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===_r||M===Jr?O=n.DEPTH_COMPONENT24:M===ri?O=n.DEPTH_COMPONENT32F:M===Js&&(O=n.DEPTH_COMPONENT16),O}function T(C,M){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==xn&&C.minFilter!==ni?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){let M=C.target;M.removeEventListener("dispose",w),A(M),M.isVideoTexture&&u.delete(M)}function D(C){let M=C.target;M.removeEventListener("dispose",D),E(M)}function A(C){let M=i.get(C);if(M.__webglInit===void 0)return;let O=C.source,q=f.get(O);if(q){let Z=q[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&S(C),Object.keys(q).length===0&&f.delete(O)}i.remove(C)}function S(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let O=C.source,q=f.get(O);delete q[M.__cacheKey],o.memory.textures--}function E(C){let M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let Z=0;Z<M.__webglFramebuffer[q].length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[q][Z]);else n.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)n.deleteFramebuffer(M.__webglFramebuffer[q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=C.textures;for(let q=0,Z=O.length;q<Z;q++){let j=i.get(O[q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(O[q])}i.remove(C)}let R=0;function H(){R=0}function B(){let C=R;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),R+=1,C}function W(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function Y(C,M){let O=i.get(C);if(C.isVideoTexture&&we(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){let q=C.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(O,C,M);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+M)}function G(C,M){let O=i.get(C);if(C.version>0&&O.__version!==C.version){$(O,C,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+M)}function J(C,M){let O=i.get(C);if(C.version>0&&O.__version!==C.version){$(O,C,M);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+M)}function z(C,M){let O=i.get(C);if(C.version>0&&O.__version!==C.version){re(O,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+M)}let ce={[Vr]:n.REPEAT,[fr]:n.CLAMP_TO_EDGE,[bc]:n.MIRRORED_REPEAT},ge={[xn]:n.NEAREST,[Y0]:n.NEAREST_MIPMAP_NEAREST,[Ia]:n.NEAREST_MIPMAP_LINEAR,[ni]:n.LINEAR,[ou]:n.LINEAR_MIPMAP_NEAREST,[vr]:n.LINEAR_MIPMAP_LINEAR},Se={[Q0]:n.NEVER,[s_]:n.ALWAYS,[e_]:n.LESS,[Hp]:n.LEQUAL,[t_]:n.EQUAL,[r_]:n.GEQUAL,[n_]:n.GREATER,[i_]:n.NOTEQUAL};function $e(C,M){if(M.type===ri&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===ni||M.magFilter===ou||M.magFilter===Ia||M.magFilter===vr||M.minFilter===ni||M.minFilter===ou||M.minFilter===Ia||M.minFilter===vr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,ce[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,ce[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,ce[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,ge[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,ge[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===xn||M.minFilter!==Ia&&M.minFilter!==vr||M.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function mt(C,M){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));let q=M.source,Z=f.get(q);Z===void 0&&(Z={},f.set(q,Z));let j=W(M);if(j!==C.__cacheKey){Z[j]===void 0&&(Z[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,O=!0),Z[j].usedTimes++;let Ee=Z[C.__cacheKey];Ee!==void 0&&(Z[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&S(M)),C.__cacheKey=j,C.__webglTexture=Z[j].texture}return O}function $(C,M,O){let q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=n.TEXTURE_3D);let Z=mt(C,M),j=M.source;t.bindTexture(q,C.__webglTexture,n.TEXTURE0+O);let Ee=i.get(j);if(j.version!==Ee.__version||Z===!0){t.activeTexture(n.TEXTURE0+O);let de=it.getPrimaries(it.workingColorSpace),ye=M.colorSpace===$i?null:it.getPrimaries(M.colorSpace),Qe=M.colorSpace===$i||de===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe);let ne=y(M.image,!1,r.maxTextureSize);ne=_t(M,ne);let ve=s.convert(M.format,M.colorSpace),De=s.convert(M.type),Ae=_(M.internalFormat,ve,De,M.colorSpace,M.isVideoTexture);$e(q,M);let _e,Ze=M.mipmaps,Be=M.isVideoTexture!==!0,yt=Ee.__version===void 0||Z===!0,P=j.dataReady,ae=T(M,ne);if(M.isDepthTexture)Ae=v(M.format===zr,M.type),yt&&(Be?t.texStorage2D(n.TEXTURE_2D,1,Ae,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Ae,ne.width,ne.height,0,ve,De,null));else if(M.isDataTexture)if(Ze.length>0){Be&&yt&&t.texStorage2D(n.TEXTURE_2D,ae,Ae,Ze[0].width,Ze[0].height);for(let V=0,X=Ze.length;V<X;V++)_e=Ze[V],Be?P&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,_e.width,_e.height,ve,De,_e.data):t.texImage2D(n.TEXTURE_2D,V,Ae,_e.width,_e.height,0,ve,De,_e.data);M.generateMipmaps=!1}else Be?(yt&&t.texStorage2D(n.TEXTURE_2D,ae,Ae,ne.width,ne.height),P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne.width,ne.height,ve,De,ne.data)):t.texImage2D(n.TEXTURE_2D,0,Ae,ne.width,ne.height,0,ve,De,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Be&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Ae,Ze[0].width,Ze[0].height,ne.depth);for(let V=0,X=Ze.length;V<X;V++)if(_e=Ze[V],M.format!==zn)if(ve!==null)if(Be){if(P)if(M.layerUpdates.size>0){let he=Xp(_e.width,_e.height,M.format,M.type);for(let fe of M.layerUpdates){let Oe=_e.data.subarray(fe*he/_e.data.BYTES_PER_ELEMENT,(fe+1)*he/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,fe,_e.width,_e.height,1,ve,Oe)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,_e.width,_e.height,ne.depth,ve,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Ae,_e.width,_e.height,ne.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,_e.width,_e.height,ne.depth,ve,De,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Ae,_e.width,_e.height,ne.depth,0,ve,De,_e.data)}else{Be&&yt&&t.texStorage2D(n.TEXTURE_2D,ae,Ae,Ze[0].width,Ze[0].height);for(let V=0,X=Ze.length;V<X;V++)_e=Ze[V],M.format!==zn?ve!==null?Be?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,_e.width,_e.height,ve,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Ae,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?P&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,_e.width,_e.height,ve,De,_e.data):t.texImage2D(n.TEXTURE_2D,V,Ae,_e.width,_e.height,0,ve,De,_e.data)}else if(M.isDataArrayTexture)if(Be){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ae,Ae,ne.width,ne.height,ne.depth),P)if(M.layerUpdates.size>0){let V=Xp(ne.width,ne.height,M.format,M.type);for(let X of M.layerUpdates){let he=ne.data.subarray(X*V/ne.data.BYTES_PER_ELEMENT,(X+1)*V/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,X,ne.width,ne.height,1,ve,De,he)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,ve,De,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,ne.width,ne.height,ne.depth,0,ve,De,ne.data);else if(M.isData3DTexture)Be?(yt&&t.texStorage3D(n.TEXTURE_3D,ae,Ae,ne.width,ne.height,ne.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,ve,De,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,ne.width,ne.height,ne.depth,0,ve,De,ne.data);else if(M.isFramebufferTexture){if(yt)if(Be)t.texStorage2D(n.TEXTURE_2D,ae,Ae,ne.width,ne.height);else{let V=ne.width,X=ne.height;for(let he=0;he<ae;he++)t.texImage2D(n.TEXTURE_2D,he,Ae,V,X,0,ve,De,null),V>>=1,X>>=1}}else if(Ze.length>0){if(Be&&yt){let V=be(Ze[0]);t.texStorage2D(n.TEXTURE_2D,ae,Ae,V.width,V.height)}for(let V=0,X=Ze.length;V<X;V++)_e=Ze[V],Be?P&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,ve,De,_e):t.texImage2D(n.TEXTURE_2D,V,Ae,ve,De,_e);M.generateMipmaps=!1}else if(Be){if(yt){let V=be(ne);t.texStorage2D(n.TEXTURE_2D,ae,Ae,V.width,V.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,De,ne)}else t.texImage2D(n.TEXTURE_2D,0,Ae,ve,De,ne);m(M)&&p(q),Ee.__version=j.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function re(C,M,O){if(M.image.length!==6)return;let q=mt(C,M),Z=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+O);let j=i.get(Z);if(Z.version!==j.__version||q===!0){t.activeTexture(n.TEXTURE0+O);let Ee=it.getPrimaries(it.workingColorSpace),de=M.colorSpace===$i?null:it.getPrimaries(M.colorSpace),ye=M.colorSpace===$i||Ee===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Qe=M.isCompressedTexture||M.image[0].isCompressedTexture,ne=M.image[0]&&M.image[0].isDataTexture,ve=[];for(let X=0;X<6;X++)!Qe&&!ne?ve[X]=y(M.image[X],!0,r.maxCubemapSize):ve[X]=ne?M.image[X].image:M.image[X],ve[X]=_t(M,ve[X]);let De=ve[0],Ae=s.convert(M.format,M.colorSpace),_e=s.convert(M.type),Ze=_(M.internalFormat,Ae,_e,M.colorSpace),Be=M.isVideoTexture!==!0,yt=j.__version===void 0||q===!0,P=Z.dataReady,ae=T(M,De);$e(n.TEXTURE_CUBE_MAP,M);let V;if(Qe){Be&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Ze,De.width,De.height);for(let X=0;X<6;X++){V=ve[X].mipmaps;for(let he=0;he<V.length;he++){let fe=V[he];M.format!==zn?Ae!==null?Be?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,he,0,0,fe.width,fe.height,Ae,fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,he,Ze,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,he,0,0,fe.width,fe.height,Ae,_e,fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,he,Ze,fe.width,fe.height,0,Ae,_e,fe.data)}}}else{if(V=M.mipmaps,Be&&yt){V.length>0&&ae++;let X=be(ve[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ae,Ze,X.width,X.height)}for(let X=0;X<6;X++)if(ne){Be?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ve[X].width,ve[X].height,Ae,_e,ve[X].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ze,ve[X].width,ve[X].height,0,Ae,_e,ve[X].data);for(let he=0;he<V.length;he++){let Oe=V[he].image[X].image;Be?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,he+1,0,0,Oe.width,Oe.height,Ae,_e,Oe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,he+1,Ze,Oe.width,Oe.height,0,Ae,_e,Oe.data)}}else{Be?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ae,_e,ve[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ze,Ae,_e,ve[X]);for(let he=0;he<V.length;he++){let fe=V[he];Be?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,he+1,0,0,Ae,_e,fe.image[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,he+1,Ze,Ae,_e,fe.image[X])}}}m(M)&&p(n.TEXTURE_CUBE_MAP),j.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Me(C,M,O,q,Z,j){let Ee=s.convert(O.format,O.colorSpace),de=s.convert(O.type),ye=_(O.internalFormat,Ee,de,O.colorSpace),Qe=i.get(M),ne=i.get(O);if(ne.__renderTarget=M,!Qe.__hasExternalTextures){let ve=Math.max(1,M.width>>j),De=Math.max(1,M.height>>j);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,j,ye,ve,De,M.depth,0,Ee,de,null):t.texImage2D(Z,j,ye,ve,De,0,Ee,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,q,Z,ne.__webglTexture,0,Xe(M)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,q,Z,ne.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ue(C,M,O){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let q=M.depthTexture,Z=q&&q.isDepthTexture?q.type:null,j=v(M.stencilBuffer,Z),Ee=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=Xe(M);Ye(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,j,M.width,M.height):O?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,j,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,j,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,C)}else{let q=M.textures;for(let Z=0;Z<q.length;Z++){let j=q[Z],Ee=s.convert(j.format,j.colorSpace),de=s.convert(j.type),ye=_(j.internalFormat,Ee,de,j.colorSpace),Qe=Xe(M);O&&Ye(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qe,ye,M.width,M.height):Ye(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qe,ye,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ye,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ie(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(M.depthTexture);q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),Y(M.depthTexture,0);let Z=q.__webglTexture,j=Xe(M);if(M.depthTexture.format===Ur)Ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Z,0);else if(M.depthTexture.format===zr)Ye(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function Ne(C){let M=i.get(C),O=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let q=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",Z)};q.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=q}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ie(M.__webglFramebuffer,C)}else if(O){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=n.createRenderbuffer(),ue(M.__webglDepthbuffer[q],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=M.__webglDepthbuffer[q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,j)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),ue(M.__webglDepthbuffer,C,!1);else{let q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,q,n.RENDERBUFFER,Z)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qe(C,M,O){let q=i.get(C);M!==void 0&&Me(q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ne(C)}function Tt(C){let M=C.texture,O=i.get(C),q=i.get(M);C.addEventListener("dispose",D);let Z=C.textures,j=C.isWebGLCubeRenderTarget===!0,Ee=Z.length>1;if(Ee||(q.__webglTexture===void 0&&(q.__webglTexture=n.createTexture()),q.__version=M.version,o.memory.textures++),j){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let ye=0;ye<M.mipmaps.length;ye++)O.__webglFramebuffer[de][ye]=n.createFramebuffer()}else O.__webglFramebuffer[de]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<M.mipmaps.length;de++)O.__webglFramebuffer[de]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let de=0,ye=Z.length;de<ye;de++){let Qe=i.get(Z[de]);Qe.__webglTexture===void 0&&(Qe.__webglTexture=n.createTexture(),o.memory.textures++)}if(C.samples>0&&Ye(C)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<Z.length;de++){let ye=Z[de];O.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[de]);let Qe=s.convert(ye.format,ye.colorSpace),ne=s.convert(ye.type),ve=_(ye.internalFormat,Qe,ne,ye.colorSpace,C.isXRRenderTarget===!0),De=Xe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,De,ve,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,O.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),ue(O.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture),$e(n.TEXTURE_CUBE_MAP,M);for(let de=0;de<6;de++)if(M.mipmaps&&M.mipmaps.length>0)for(let ye=0;ye<M.mipmaps.length;ye++)Me(O.__webglFramebuffer[de][ye],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,ye);else Me(O.__webglFramebuffer[de],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(M)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let de=0,ye=Z.length;de<ye;de++){let Qe=Z[de],ne=i.get(Qe);t.bindTexture(n.TEXTURE_2D,ne.__webglTexture),$e(n.TEXTURE_2D,Qe),Me(O.__webglFramebuffer,C,Qe,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),m(Qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(de=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,q.__webglTexture),$e(de,M),M.mipmaps&&M.mipmaps.length>0)for(let ye=0;ye<M.mipmaps.length;ye++)Me(O.__webglFramebuffer[ye],C,M,n.COLOR_ATTACHMENT0,de,ye);else Me(O.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,de,0);m(M)&&p(de),t.unbindTexture()}C.depthBuffer&&Ne(C)}function Ke(C){let M=C.textures;for(let O=0,q=M.length;O<q;O++){let Z=M[O];if(m(Z)){let j=x(C),Ee=i.get(Z).__webglTexture;t.bindTexture(j,Ee),p(j),t.unbindTexture()}}}let Pt=[],N=[];function In(C){if(C.samples>0){if(Ye(C)===!1){let M=C.textures,O=C.width,q=C.height,Z=n.COLOR_BUFFER_BIT,j=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(C),de=M.length>1;if(de)for(let ye=0;ye<M.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ye=0;ye<M.length;ye++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);let Qe=i.get(M[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,O,q,0,0,O,q,Z,n.NEAREST),l===!0&&(Pt.length=0,N.length=0,Pt.push(n.COLOR_ATTACHMENT0+ye),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Pt.push(j),N.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let ye=0;ye<M.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ye]);let Qe=i.get(M[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Xe(C){return Math.min(r.maxSamples,C.samples)}function Ye(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function we(C){let M=o.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function _t(C,M){let O=C.colorSpace,q=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Gr&&O!==$i&&(it.getTransfer(O)===ft?(q!==zn||Z!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function be(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=Y,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=z,this.rebindTextures=qe,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=In,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Ye}function _A(n,e){function t(i,r=$i){let s,o=it.getTransfer(r);if(i===vi)return n.UNSIGNED_BYTE;if(i===lu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ap)return n.BYTE;if(i===Rp)return n.SHORT;if(i===Js)return n.UNSIGNED_SHORT;if(i===au)return n.INT;if(i===_r)return n.UNSIGNED_INT;if(i===ri)return n.FLOAT;if(i===Ks)return n.HALF_FLOAT;if(i===Pp)return n.ALPHA;if(i===Lp)return n.RGB;if(i===zn)return n.RGBA;if(i===Fp)return n.LUMINANCE;if(i===Op)return n.LUMINANCE_ALPHA;if(i===Ur)return n.DEPTH_COMPONENT;if(i===zr)return n.DEPTH_STENCIL;if(i===uu)return n.RED;if(i===du)return n.RED_INTEGER;if(i===kp)return n.RG;if(i===fu)return n.RG_INTEGER;if(i===hu)return n.RGBA_INTEGER;if(i===Aa||i===Ra||i===Na||i===Pa)if(o===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ra)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Pa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pu||i===mu||i===gu||i===yu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===pu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vu||i===_u||i===xu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===vu||i===_u)return o===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===xu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mu||i===Eu||i===bu||i===Su||i===wu||i===Tu||i===Cu||i===Du||i===Iu||i===Au||i===Ru||i===Nu||i===Pu||i===Lu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Mu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===bu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Su)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Tu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Du)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Iu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Au)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ru)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Pu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lu)return o===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===La||i===Fu||i===Ou)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===La)return o===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ou)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Up||i===ku||i===Uu||i===Bu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===La)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ku)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Jr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var xA={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xA)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},MA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,EA=`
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

}`,am=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new _i,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ii({vertexShader:MA,fragmentShader:EA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new Ma(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lm=class extends Bi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null,y=new am,m=t.getContextAttributes(),p=null,x=null,_=[],v=[],T=new oe,w=null,D=new Zt;D.viewport=new dt;let A=new Zt;A.viewport=new dt;let S=[D,A],E=new Xc,R=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let re=_[$];return re===void 0&&(re=new ka,_[$]=re),re.getTargetRaySpace()},this.getControllerGrip=function($){let re=_[$];return re===void 0&&(re=new ka,_[$]=re),re.getGripSpace()},this.getHand=function($){let re=_[$];return re===void 0&&(re=new ka,_[$]=re),re.getHandSpace()};function B($){let re=v.indexOf($.inputSource);if(re===-1)return;let Me=_[re];Me!==void 0&&(Me.update($.inputSource,$.frame,c||o),Me.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",Y);for(let $=0;$<_.length;$++){let re=v[$];re!==null&&(v[$]=null,_[$].disconnect(re))}R=null,H=null,y.reset(),e.setRenderTarget(p),h=null,f=null,d=null,r=null,x=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",W),r.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let Me=null,ue=null,Ie=null;m.depth&&(Ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=m.stencil?zr:Ur,ue=m.stencil?Jr:_r);let Ne={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(Ne),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new mi(f.textureWidth,f.textureHeight,{format:zn,type:vi,depthTexture:new ga(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let Me={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new mi(h.framebufferWidth,h.framebufferHeight,{format:zn,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),mt.setContext(r),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Y($){for(let re=0;re<$.removed.length;re++){let Me=$.removed[re],ue=v.indexOf(Me);ue>=0&&(v[ue]=null,_[ue].disconnect(Me))}for(let re=0;re<$.added.length;re++){let Me=$.added[re],ue=v.indexOf(Me);if(ue===-1){for(let Ne=0;Ne<_.length;Ne++)if(Ne>=v.length){v.push(Me),ue=Ne;break}else if(v[Ne]===null){v[Ne]=Me,ue=Ne;break}if(ue===-1)break}let Ie=_[ue];Ie&&Ie.connect(Me)}}let G=new I,J=new I;function z($,re,Me){G.setFromMatrixPosition(re.matrixWorld),J.setFromMatrixPosition(Me.matrixWorld);let ue=G.distanceTo(J),Ie=re.projectionMatrix.elements,Ne=Me.projectionMatrix.elements,qe=Ie[14]/(Ie[10]-1),Tt=Ie[14]/(Ie[10]+1),Ke=(Ie[9]+1)/Ie[5],Pt=(Ie[9]-1)/Ie[5],N=(Ie[8]-1)/Ie[0],In=(Ne[8]+1)/Ne[0],Xe=qe*N,Ye=qe*In,we=ue/(-N+In),_t=we*-N;if(re.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(_t),$.translateZ(we),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Ie[10]===-1)$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let be=qe+we,C=Tt+we,M=Xe-_t,O=Ye+(ue-_t),q=Ke*Tt/C*be,Z=Pt*Tt/C*be;$.projectionMatrix.makePerspective(M,O,q,Z,be,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function ce($,re){re===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(re.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let re=$.near,Me=$.far;y.texture!==null&&(y.depthNear>0&&(re=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),E.near=A.near=D.near=re,E.far=A.far=D.far=Me,(R!==E.near||H!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),R=E.near,H=E.far),D.layers.mask=$.layers.mask|2,A.layers.mask=$.layers.mask|4,E.layers.mask=D.layers.mask|A.layers.mask;let ue=$.parent,Ie=E.cameras;ce(E,ue);for(let Ne=0;Ne<Ie.length;Ne++)ce(Ie[Ne],ue);Ie.length===2?z(E,D,A):E.projectionMatrix.copy(D.projectionMatrix),ge($,E,ue)};function ge($,re,Me){Me===null?$.matrix.copy(re.matrixWorld):($.matrix.copy(Me.matrixWorld),$.matrix.invert(),$.matrix.multiply(re.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(re.projectionMatrix),$.projectionMatrixInverse.copy(re.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Vs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let Se=null;function $e($,re){if(u=re.getViewerPose(c||o),g=re,u!==null){let Me=u.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let ue=!1;Me.length!==E.cameras.length&&(E.cameras.length=0,ue=!0);for(let Ne=0;Ne<Me.length;Ne++){let qe=Me[Ne],Tt=null;if(h!==null)Tt=h.getViewport(qe);else{let Pt=d.getViewSubImage(f,qe);Tt=Pt.viewport,Ne===0&&(e.setRenderTargetTextures(x,Pt.colorTexture,f.ignoreDepthValues?void 0:Pt.depthStencilTexture),e.setRenderTarget(x))}let Ke=S[Ne];Ke===void 0&&(Ke=new Zt,Ke.layers.enable(Ne),Ke.viewport=new dt,S[Ne]=Ke),Ke.matrix.fromArray(qe.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(qe.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),Ne===0&&(E.matrix.copy(Ke.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ue===!0&&E.cameras.push(Ke)}let Ie=r.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Ne=d.getDepthInformation(Me[0]);Ne&&Ne.isValid&&Ne.texture&&y.init(e,Ne,r.renderState)}}for(let Me=0;Me<_.length;Me++){let ue=v[Me],Ie=_[Me];ue!==null&&Ie!==void 0&&Ie.update(ue,re,c||o)}Se&&Se($,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}let mt=new F_;mt.setAnimationLoop($e),this.setAnimationLoop=function($){Se=$},this.dispose=function(){}}},ts=new pr,bA=new ht;function SA(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Wp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,x,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===gn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===gn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=e.get(p),_=x.envMap,v=x.envMapRotation;_&&(m.envMap.value=_,ts.copy(v),ts.x*=-1,ts.y*=-1,ts.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),m.envMapRotation.value.setFromMatrix4(bA.makeRotationFromEuler(ts)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===gn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function wA(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let v=_.program;i.uniformBlockBinding(x,v)}function c(x,_){let v=r[x.id];v===void 0&&(g(x),v=u(x),r[x.id]=v,x.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(x,T);let w=e.render.frame;s[x.id]!==w&&(f(x),s[x.id]=w)}function u(x){let _=d();x.__bindingPointIndex=_;let v=n.createBuffer(),T=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=r[x.id],v=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let w=0,D=v.length;w<D;w++){let A=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,E=A.length;S<E;S++){let R=A[S];if(h(R,w,S,T)===!0){let H=R.__offset,B=Array.isArray(R.value)?R.value:[R.value],W=0;for(let Y=0;Y<B.length;Y++){let G=B[Y],J=y(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,H+W,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,_,v,T){let w=x.value,D=_+"_"+v;if(T[D]===void 0)return typeof w=="number"||typeof w=="boolean"?T[D]=w:T[D]=w.clone(),!0;{let A=T[D];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return T[D]=w,!0}else if(A.equals(w)===!1)return A.copy(w),!0}return!1}function g(x){let _=x.uniforms,v=0,T=16;for(let D=0,A=_.length;D<A;D++){let S=Array.isArray(_[D])?_[D]:[_[D]];for(let E=0,R=S.length;E<R;E++){let H=S[E],B=Array.isArray(H.value)?H.value:[H.value];for(let W=0,Y=B.length;W<Y;W++){let G=B[W],J=y(G),z=v%T,ce=z%J.boundary,ge=z+ce;v+=ce,ge!==0&&T-ge<J.storage&&(v+=T-ge),H.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=J.storage}}}let w=v%T;return w>0&&(v+=T-w),x.__size=v,x.__cache={},this}function y(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let x in r)n.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Wu=class{constructor(e={}){let{canvas:t=o_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=ji,this.toneMappingExposure=1;let v=this,T=!1,w=0,D=0,A=null,S=-1,E=null,R=new dt,H=new dt,B=null,W=new Ue(0),Y=0,G=t.width,J=t.height,z=1,ce=null,ge=null,Se=new dt(0,0,G,J),$e=new dt(0,0,G,J),mt=!1,$=new js,re=!1,Me=!1;this.transmissionResolutionScale=1;let ue=new ht,Ie=new ht,Ne=new I,qe=new dt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function Pt(){return A===null?z:1}let N=i;function In(b,L){return t.getContext(b,L)}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",fe,!1),N===null){let L="webgl2";if(N=In(L,b),N===null)throw In(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Xe,Ye,we,_t,be,C,M,O,q,Z,j,Ee,de,ye,Qe,ne,ve,De,Ae,_e,Ze,Be,yt,P;function ae(){Xe=new z1(N),Xe.init(),Be=new _A(N,Xe),Ye=new O1(N,Xe,e,Be),we=new yA(N,Xe),Ye.reverseDepthBuffer&&f&&we.buffers.depth.setReversed(!0),_t=new j1(N),be=new rA,C=new vA(N,Xe,we,be,Ye,Be,_t),M=new U1(v),O=new V1(v),q=new KT(N),yt=new L1(N,q),Z=new G1(N,q,_t,yt),j=new q1(N,Z,q,_t),Ae=new $1(N,Ye,C),ne=new k1(be),Ee=new iA(v,M,O,Xe,Ye,yt,ne),de=new SA(v,be),ye=new oA,Qe=new fA(Xe),De=new P1(v,M,O,we,j,h,l),ve=new mA(v,j,Ye),P=new wA(N,_t,Ye,we),_e=new F1(N,Xe,_t),Ze=new W1(N,Xe,_t),_t.programs=Ee.programs,v.capabilities=Ye,v.extensions=Xe,v.properties=be,v.renderLists=ye,v.shadowMap=ve,v.state=we,v.info=_t}ae();let V=new lm(v,N);this.xr=V,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=Xe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Xe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(G,J,!1))},this.getSize=function(b){return b.set(G,J)},this.setSize=function(b,L,k=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,J=L,t.width=Math.floor(b*z),t.height=Math.floor(L*z),k===!0&&(t.style.width=b+"px",t.style.height=L+"px"),this.setViewport(0,0,b,L)},this.getDrawingBufferSize=function(b){return b.set(G*z,J*z).floor()},this.setDrawingBufferSize=function(b,L,k){G=b,J=L,z=k,t.width=Math.floor(b*k),t.height=Math.floor(L*k),this.setViewport(0,0,b,L)},this.getCurrentViewport=function(b){return b.copy(R)},this.getViewport=function(b){return b.copy(Se)},this.setViewport=function(b,L,k,U){b.isVector4?Se.set(b.x,b.y,b.z,b.w):Se.set(b,L,k,U),we.viewport(R.copy(Se).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy($e)},this.setScissor=function(b,L,k,U){b.isVector4?$e.set(b.x,b.y,b.z,b.w):$e.set(b,L,k,U),we.scissor(H.copy($e).multiplyScalar(z).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(b){we.setScissorTest(mt=b)},this.setOpaqueSort=function(b){ce=b},this.setTransparentSort=function(b){ge=b},this.getClearColor=function(b){return b.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(b=!0,L=!0,k=!0){let U=0;if(b){let F=!1;if(A!==null){let ee=A.texture.format;F=ee===hu||ee===fu||ee===du}if(F){let ee=A.texture.type,le=ee===vi||ee===_r||ee===Js||ee===Jr||ee===lu||ee===cu,me=De.getClearColor(),xe=De.getClearAlpha(),Re=me.r,Pe=me.g,Te=me.b;le?(g[0]=Re,g[1]=Pe,g[2]=Te,g[3]=xe,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Re,y[1]=Pe,y[2]=Te,y[3]=xe,N.clearBufferiv(N.COLOR,0,y))}else U|=N.COLOR_BUFFER_BIT}L&&(U|=N.DEPTH_BUFFER_BIT),k&&(U|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),De.dispose(),ye.dispose(),Qe.dispose(),be.dispose(),M.dispose(),O.dispose(),j.dispose(),yt.dispose(),P.dispose(),Ee.dispose(),V.dispose(),V.removeEventListener("sessionstart",fm),V.removeEventListener("sessionend",hm),xr.stop()};function X(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=_t.autoReset,L=ve.enabled,k=ve.autoUpdate,U=ve.needsUpdate,F=ve.type;ae(),_t.autoReset=b,ve.enabled=L,ve.autoUpdate=k,ve.needsUpdate=U,ve.type=F}function fe(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Oe(b){let L=b.target;L.removeEventListener("dispose",Oe),At(L)}function At(b){Kt(b),be.remove(b)}function Kt(b){let L=be.get(b).programs;L!==void 0&&(L.forEach(function(k){Ee.releaseProgram(k)}),b.isShaderMaterial&&Ee.releaseShaderCache(b))}this.renderBufferDirect=function(b,L,k,U,F,ee){L===null&&(L=Tt);let le=F.isMesh&&F.matrixWorld.determinant()<0,me=Z_(b,L,k,U,F);we.setMaterial(U,le);let xe=k.index,Re=1;if(U.wireframe===!0){if(xe=Z.getWireframeAttribute(k),xe===void 0)return;Re=2}let Pe=k.drawRange,Te=k.attributes.position,et=Pe.start*Re,at=(Pe.start+Pe.count)*Re;ee!==null&&(et=Math.max(et,ee.start*Re),at=Math.min(at,(ee.start+ee.count)*Re)),xe!==null?(et=Math.max(et,0),at=Math.min(at,xe.count)):Te!=null&&(et=Math.max(et,0),at=Math.min(at,Te.count));let Ft=at-et;if(Ft<0||Ft===1/0)return;yt.setup(F,U,me,k,xe);let Rt,st=_e;if(xe!==null&&(Rt=q.get(xe),st=Ze,st.setIndex(Rt)),F.isMesh)U.wireframe===!0?(we.setLineWidth(U.wireframeLinewidth*Pt()),st.setMode(N.LINES)):st.setMode(N.TRIANGLES);else if(F.isLine){let Ce=U.linewidth;Ce===void 0&&(Ce=1),we.setLineWidth(Ce*Pt()),F.isLineSegments?st.setMode(N.LINES):F.isLineLoop?st.setMode(N.LINE_LOOP):st.setMode(N.LINE_STRIP)}else F.isPoints?st.setMode(N.POINTS):F.isSprite&&st.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)st.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))st.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ce=F._multiDrawStarts,Xt=F._multiDrawCounts,lt=F._multiDrawCount,jn=xe?q.get(xe).bytesPerElement:1,os=be.get(U).currentProgram.getUniforms();for(let En=0;En<lt;En++)os.setValue(N,"_gl_DrawID",En),st.render(Ce[En]/jn,Xt[En])}else if(F.isInstancedMesh)st.renderInstances(et,Ft,F.count);else if(k.isInstancedBufferGeometry){let Ce=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Xt=Math.min(k.instanceCount,Ce);st.renderInstances(et,Ft,Xt)}else st.render(et,Ft)};function ut(b,L,k){b.transparent===!0&&b.side===yn&&b.forceSinglePass===!1?(b.side=gn,b.needsUpdate=!0,Ha(b,L,k),b.side=Ui,b.needsUpdate=!0,Ha(b,L,k),b.side=yn):Ha(b,L,k)}this.compile=function(b,L,k=null){k===null&&(k=b),p=Qe.get(k),p.init(L),_.push(p),k.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==k&&b.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let U=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ee=F.material;if(ee)if(Array.isArray(ee))for(let le=0;le<ee.length;le++){let me=ee[le];ut(me,k,F),U.add(me)}else ut(ee,k,F),U.add(ee)}),_.pop(),p=null,U},this.compileAsync=function(b,L,k=null){let U=this.compile(b,L,k);return new Promise(F=>{function ee(){if(U.forEach(function(le){be.get(le).currentProgram.isReady()&&U.delete(le)}),U.size===0){F(b);return}setTimeout(ee,10)}Xe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Wn=null;function bi(b){Wn&&Wn(b)}function fm(){xr.stop()}function hm(){xr.start()}let xr=new F_;xr.setAnimationLoop(bi),typeof self<"u"&&xr.setContext(self),this.setAnimationLoop=function(b){Wn=b,V.setAnimationLoop(b),b===null?xr.stop():xr.start()},V.addEventListener("sessionstart",fm),V.addEventListener("sessionend",hm),this.render=function(b,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(L),L=V.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,L,A),p=Qe.get(b,_.length),p.init(L),_.push(p),Ie.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),$.setFromProjectionMatrix(Ie),Me=this.localClippingEnabled,re=ne.init(this.clippingPlanes,Me),m=ye.get(b,x.length),m.init(),x.push(m),V.enabled===!0&&V.isPresenting===!0){let ee=v.xr.getDepthSensingMesh();ee!==null&&sd(ee,L,-1/0,v.sortObjects)}sd(b,L,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ce,ge),Ke=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Ke&&De.addToRenderList(m,b),this.info.render.frame++,re===!0&&ne.beginShadows();let k=p.state.shadowsArray;ve.render(k,b,L),re===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let U=m.opaque,F=m.transmissive;if(p.setupLights(),L.isArrayCamera){let ee=L.cameras;if(F.length>0)for(let le=0,me=ee.length;le<me;le++){let xe=ee[le];mm(U,F,b,xe)}Ke&&De.render(b);for(let le=0,me=ee.length;le<me;le++){let xe=ee[le];pm(m,b,xe,xe.viewport)}}else F.length>0&&mm(U,F,b,L),Ke&&De.render(b),pm(m,b,L);A!==null&&D===0&&(C.updateMultisampleRenderTarget(A),C.updateRenderTargetMipmap(A)),b.isScene===!0&&b.onAfterRender(v,b,L),yt.resetDefaultState(),S=-1,E=null,_.pop(),_.length>0?(p=_[_.length-1],re===!0&&ne.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function sd(b,L,k,U){if(b.visible===!1)return;if(b.layers.test(L.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(L);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||$.intersectsSprite(b)){U&&qe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ie);let le=j.update(b),me=b.material;me.visible&&m.push(b,le,me,k,qe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||$.intersectsObject(b))){let le=j.update(b),me=b.material;if(U&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),qe.copy(b.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),qe.copy(le.boundingSphere.center)),qe.applyMatrix4(b.matrixWorld).applyMatrix4(Ie)),Array.isArray(me)){let xe=le.groups;for(let Re=0,Pe=xe.length;Re<Pe;Re++){let Te=xe[Re],et=me[Te.materialIndex];et&&et.visible&&m.push(b,le,et,k,qe.z,Te)}}else me.visible&&m.push(b,le,me,k,qe.z,null)}}let ee=b.children;for(let le=0,me=ee.length;le<me;le++)sd(ee[le],L,k,U)}function pm(b,L,k,U){let F=b.opaque,ee=b.transmissive,le=b.transparent;p.setupLightsView(k),re===!0&&ne.setGlobalState(v.clippingPlanes,k),U&&we.viewport(R.copy(U)),F.length>0&&Ba(F,L,k),ee.length>0&&Ba(ee,L,k),le.length>0&&Ba(le,L,k),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function mm(b,L,k,U){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[U.id]===void 0&&(p.state.transmissionRenderTarget[U.id]=new mi(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Ks:vi,minFilter:vr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let ee=p.state.transmissionRenderTarget[U.id],le=U.viewport||R;ee.setSize(le.z*v.transmissionResolutionScale,le.w*v.transmissionResolutionScale);let me=v.getRenderTarget();v.setRenderTarget(ee),v.getClearColor(W),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),Ke&&De.render(k);let xe=v.toneMapping;v.toneMapping=ji;let Re=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),p.setupLightsView(U),re===!0&&ne.setGlobalState(v.clippingPlanes,U),Ba(b,k,U),C.updateMultisampleRenderTarget(ee),C.updateRenderTargetMipmap(ee),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Pe=!1;for(let Te=0,et=L.length;Te<et;Te++){let at=L[Te],Ft=at.object,Rt=at.geometry,st=at.material,Ce=at.group;if(st.side===yn&&Ft.layers.test(U.layers)){let Xt=st.side;st.side=gn,st.needsUpdate=!0,gm(Ft,k,U,Rt,st,Ce),st.side=Xt,st.needsUpdate=!0,Pe=!0}}Pe===!0&&(C.updateMultisampleRenderTarget(ee),C.updateRenderTargetMipmap(ee))}v.setRenderTarget(me),v.setClearColor(W,Y),Re!==void 0&&(U.viewport=Re),v.toneMapping=xe}function Ba(b,L,k){let U=L.isScene===!0?L.overrideMaterial:null;for(let F=0,ee=b.length;F<ee;F++){let le=b[F],me=le.object,xe=le.geometry,Re=U===null?le.material:U,Pe=le.group;me.layers.test(k.layers)&&gm(me,L,k,xe,Re,Pe)}}function gm(b,L,k,U,F,ee){b.onBeforeRender(v,L,k,U,F,ee),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(v,L,k,U,b,ee),F.transparent===!0&&F.side===yn&&F.forceSinglePass===!1?(F.side=gn,F.needsUpdate=!0,v.renderBufferDirect(k,L,U,F,b,ee),F.side=Ui,F.needsUpdate=!0,v.renderBufferDirect(k,L,U,F,b,ee),F.side=yn):v.renderBufferDirect(k,L,U,F,b,ee),b.onAfterRender(v,L,k,U,F,ee)}function Ha(b,L,k){L.isScene!==!0&&(L=Tt);let U=be.get(b),F=p.state.lights,ee=p.state.shadowsArray,le=F.state.version,me=Ee.getParameters(b,F.state,ee,L,k),xe=Ee.getProgramCacheKey(me),Re=U.programs;U.environment=b.isMeshStandardMaterial?L.environment:null,U.fog=L.fog,U.envMap=(b.isMeshStandardMaterial?O:M).get(b.envMap||U.environment),U.envMapRotation=U.environment!==null&&b.envMap===null?L.environmentRotation:b.envMapRotation,Re===void 0&&(b.addEventListener("dispose",Oe),Re=new Map,U.programs=Re);let Pe=Re.get(xe);if(Pe!==void 0){if(U.currentProgram===Pe&&U.lightsStateVersion===le)return vm(b,me),Pe}else me.uniforms=Ee.getUniforms(b),b.onBeforeCompile(me,v),Pe=Ee.acquireProgram(me,xe),Re.set(xe,Pe),U.uniforms=me.uniforms;let Te=U.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=ne.uniform),vm(b,me),U.needsLights=K_(b),U.lightsStateVersion=le,U.needsLights&&(Te.ambientLightColor.value=F.state.ambient,Te.lightProbe.value=F.state.probe,Te.directionalLights.value=F.state.directional,Te.directionalLightShadows.value=F.state.directionalShadow,Te.spotLights.value=F.state.spot,Te.spotLightShadows.value=F.state.spotShadow,Te.rectAreaLights.value=F.state.rectArea,Te.ltc_1.value=F.state.rectAreaLTC1,Te.ltc_2.value=F.state.rectAreaLTC2,Te.pointLights.value=F.state.point,Te.pointLightShadows.value=F.state.pointShadow,Te.hemisphereLights.value=F.state.hemi,Te.directionalShadowMap.value=F.state.directionalShadowMap,Te.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Te.spotShadowMap.value=F.state.spotShadowMap,Te.spotLightMatrix.value=F.state.spotLightMatrix,Te.spotLightMap.value=F.state.spotLightMap,Te.pointShadowMap.value=F.state.pointShadowMap,Te.pointShadowMatrix.value=F.state.pointShadowMatrix),U.currentProgram=Pe,U.uniformsList=null,Pe}function ym(b){if(b.uniformsList===null){let L=b.currentProgram.getUniforms();b.uniformsList=no.seqWithValue(L.seq,b.uniforms)}return b.uniformsList}function vm(b,L){let k=be.get(b);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function Z_(b,L,k,U,F){L.isScene!==!0&&(L=Tt),C.resetTextureUnits();let ee=L.fog,le=U.isMeshStandardMaterial?L.environment:null,me=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Gr,xe=(U.isMeshStandardMaterial?O:M).get(U.envMap||le),Re=U.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Pe=!!k.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Te=!!k.morphAttributes.position,et=!!k.morphAttributes.normal,at=!!k.morphAttributes.color,Ft=ji;U.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ft=v.toneMapping);let Rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,st=Rt!==void 0?Rt.length:0,Ce=be.get(U),Xt=p.state.lights;if(re===!0&&(Me===!0||b!==E)){let un=b===E&&U.id===S;ne.setState(U,b,un)}let lt=!1;U.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Xt.state.version||Ce.outputColorSpace!==me||F.isBatchedMesh&&Ce.batching===!1||!F.isBatchedMesh&&Ce.batching===!0||F.isBatchedMesh&&Ce.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ce.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ce.instancing===!1||!F.isInstancedMesh&&Ce.instancing===!0||F.isSkinnedMesh&&Ce.skinning===!1||!F.isSkinnedMesh&&Ce.skinning===!0||F.isInstancedMesh&&Ce.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ce.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ce.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ce.instancingMorph===!1&&F.morphTexture!==null||Ce.envMap!==xe||U.fog===!0&&Ce.fog!==ee||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ne.numPlanes||Ce.numIntersection!==ne.numIntersection)||Ce.vertexAlphas!==Re||Ce.vertexTangents!==Pe||Ce.morphTargets!==Te||Ce.morphNormals!==et||Ce.morphColors!==at||Ce.toneMapping!==Ft||Ce.morphTargetsCount!==st)&&(lt=!0):(lt=!0,Ce.__version=U.version);let jn=Ce.currentProgram;lt===!0&&(jn=Ha(U,L,F));let os=!1,En=!1,oo=!1,St=jn.getUniforms(),An=Ce.uniforms;if(we.useProgram(jn.program)&&(os=!0,En=!0,oo=!0),U.id!==S&&(S=U.id,En=!0),os||E!==b){we.buffers.depth.getReversed()?(ue.copy(b.projectionMatrix),l_(ue),c_(ue),St.setValue(N,"projectionMatrix",ue)):St.setValue(N,"projectionMatrix",b.projectionMatrix),St.setValue(N,"viewMatrix",b.matrixWorldInverse);let vn=St.map.cameraPosition;vn!==void 0&&vn.setValue(N,Ne.setFromMatrixPosition(b.matrixWorld)),Ye.logarithmicDepthBuffer&&St.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&St.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,En=!0,oo=!0)}if(F.isSkinnedMesh){St.setOptional(N,F,"bindMatrix"),St.setOptional(N,F,"bindMatrixInverse");let un=F.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),St.setValue(N,"boneTexture",un.boneTexture,C))}F.isBatchedMesh&&(St.setOptional(N,F,"batchingTexture"),St.setValue(N,"batchingTexture",F._matricesTexture,C),St.setOptional(N,F,"batchingIdTexture"),St.setValue(N,"batchingIdTexture",F._indirectTexture,C),St.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&St.setValue(N,"batchingColorTexture",F._colorsTexture,C));let Rn=k.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Ae.update(F,k,jn),(En||Ce.receiveShadow!==F.receiveShadow)&&(Ce.receiveShadow=F.receiveShadow,St.setValue(N,"receiveShadow",F.receiveShadow)),U.isMeshGouraudMaterial&&U.envMap!==null&&(An.envMap.value=xe,An.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),U.isMeshStandardMaterial&&U.envMap===null&&L.environment!==null&&(An.envMapIntensity.value=L.environmentIntensity),En&&(St.setValue(N,"toneMappingExposure",v.toneMappingExposure),Ce.needsLights&&J_(An,oo),ee&&U.fog===!0&&de.refreshFogUniforms(An,ee),de.refreshMaterialUniforms(An,U,z,J,p.state.transmissionRenderTarget[b.id]),no.upload(N,ym(Ce),An,C)),U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(no.upload(N,ym(Ce),An,C),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&St.setValue(N,"center",F.center),St.setValue(N,"modelViewMatrix",F.modelViewMatrix),St.setValue(N,"normalMatrix",F.normalMatrix),St.setValue(N,"modelMatrix",F.matrixWorld),U.isShaderMaterial||U.isRawShaderMaterial){let un=U.uniformsGroups;for(let vn=0,od=un.length;vn<od;vn++){let Mr=un[vn];P.update(Mr,jn),P.bind(Mr,jn)}}return jn}function J_(b,L){b.ambientLightColor.needsUpdate=L,b.lightProbe.needsUpdate=L,b.directionalLights.needsUpdate=L,b.directionalLightShadows.needsUpdate=L,b.pointLights.needsUpdate=L,b.pointLightShadows.needsUpdate=L,b.spotLights.needsUpdate=L,b.spotLightShadows.needsUpdate=L,b.rectAreaLights.needsUpdate=L,b.hemisphereLights.needsUpdate=L}function K_(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(b,L,k){be.get(b.texture).__webglTexture=L,be.get(b.depthTexture).__webglTexture=k;let U=be.get(b);U.__hasExternalTextures=!0,U.__autoAllocateDepthBuffer=k===void 0,U.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),U.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,L){let k=be.get(b);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0};let Q_=N.createFramebuffer();this.setRenderTarget=function(b,L=0,k=0){A=b,w=L,D=k;let U=!0,F=null,ee=!1,le=!1;if(b){let xe=be.get(b);if(xe.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(N.FRAMEBUFFER,null),U=!1;else if(xe.__webglFramebuffer===void 0)C.setupRenderTarget(b);else if(xe.__hasExternalTextures)C.rebindTextures(b,be.get(b.texture).__webglTexture,be.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Te=b.depthTexture;if(xe.__boundDepthTexture!==Te){if(Te!==null&&be.has(Te)&&(b.width!==Te.image.width||b.height!==Te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(b)}}let Re=b.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(le=!0);let Pe=be.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pe[L])?F=Pe[L][k]:F=Pe[L],ee=!0):b.samples>0&&C.useMultisampledRTT(b)===!1?F=be.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?F=Pe[k]:F=Pe,R.copy(b.viewport),H.copy(b.scissor),B=b.scissorTest}else R.copy(Se).multiplyScalar(z).floor(),H.copy($e).multiplyScalar(z).floor(),B=mt;if(k!==0&&(F=Q_),we.bindFramebuffer(N.FRAMEBUFFER,F)&&U&&we.drawBuffers(b,F),we.viewport(R),we.scissor(H),we.setScissorTest(B),ee){let xe=be.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,xe.__webglTexture,k)}else if(le){let xe=be.get(b.texture),Re=L;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xe.__webglTexture,k,Re)}else if(b!==null&&k!==0){let xe=be.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xe.__webglTexture,k)}S=-1},this.readRenderTargetPixels=function(b,L,k,U,F,ee,le){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){we.bindFramebuffer(N.FRAMEBUFFER,me);try{let xe=b.texture,Re=xe.format,Pe=xe.type;if(!Ye.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=b.width-U&&k>=0&&k<=b.height-F&&N.readPixels(L,k,U,F,Be.convert(Re),Be.convert(Pe),ee)}finally{let xe=A!==null?be.get(A).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(b,L,k,U,F,ee,le){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=be.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&le!==void 0&&(me=me[le]),me){let xe=b.texture,Re=xe.format,Pe=xe.type;if(!Ye.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=b.width-U&&k>=0&&k<=b.height-F){we.bindFramebuffer(N.FRAMEBUFFER,me);let Te=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.bufferData(N.PIXEL_PACK_BUFFER,ee.byteLength,N.STREAM_READ),N.readPixels(L,k,U,F,Be.convert(Re),Be.convert(Pe),0);let et=A!==null?be.get(A).__webglFramebuffer:null;we.bindFramebuffer(N.FRAMEBUFFER,et);let at=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await a_(N,at,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Te),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ee),N.deleteBuffer(Te),N.deleteSync(at),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,L=null,k=0){b.isTexture!==!0&&(Kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,b=arguments[1]);let U=Math.pow(2,-k),F=Math.floor(b.image.width*U),ee=Math.floor(b.image.height*U),le=L!==null?L.x:0,me=L!==null?L.y:0;C.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,le,me,F,ee),we.unbindTexture()};let ex=N.createFramebuffer(),tx=N.createFramebuffer();this.copyTextureToTexture=function(b,L,k=null,U=null,F=0,ee=null){b.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1],L=arguments[2],ee=arguments[3]||0,k=null),ee===null&&(F!==0?(Kr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let le,me,xe,Re,Pe,Te,et,at,Ft,Rt=b.isCompressedTexture?b.mipmaps[ee]:b.image;if(k!==null)le=k.max.x-k.min.x,me=k.max.y-k.min.y,xe=k.isBox3?k.max.z-k.min.z:1,Re=k.min.x,Pe=k.min.y,Te=k.isBox3?k.min.z:0;else{let Rn=Math.pow(2,-F);le=Math.floor(Rt.width*Rn),me=Math.floor(Rt.height*Rn),b.isDataArrayTexture?xe=Rt.depth:b.isData3DTexture?xe=Math.floor(Rt.depth*Rn):xe=1,Re=0,Pe=0,Te=0}U!==null?(et=U.x,at=U.y,Ft=U.z):(et=0,at=0,Ft=0);let st=Be.convert(L.format),Ce=Be.convert(L.type),Xt;L.isData3DTexture?(C.setTexture3D(L,0),Xt=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(C.setTexture2DArray(L,0),Xt=N.TEXTURE_2D_ARRAY):(C.setTexture2D(L,0),Xt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let lt=N.getParameter(N.UNPACK_ROW_LENGTH),jn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),os=N.getParameter(N.UNPACK_SKIP_PIXELS),En=N.getParameter(N.UNPACK_SKIP_ROWS),oo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Re),N.pixelStorei(N.UNPACK_SKIP_ROWS,Pe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Te);let St=b.isDataArrayTexture||b.isData3DTexture,An=L.isDataArrayTexture||L.isData3DTexture;if(b.isDepthTexture){let Rn=be.get(b),un=be.get(L),vn=be.get(Rn.__renderTarget),od=be.get(un.__renderTarget);we.bindFramebuffer(N.READ_FRAMEBUFFER,vn.__webglFramebuffer),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,od.__webglFramebuffer);for(let Mr=0;Mr<xe;Mr++)St&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(b).__webglTexture,F,Te+Mr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(L).__webglTexture,ee,Ft+Mr)),N.blitFramebuffer(Re,Pe,le,me,et,at,le,me,N.DEPTH_BUFFER_BIT,N.NEAREST);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||be.has(b)){let Rn=be.get(b),un=be.get(L);we.bindFramebuffer(N.READ_FRAMEBUFFER,ex),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,tx);for(let vn=0;vn<xe;vn++)St?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rn.__webglTexture,F,Te+vn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Rn.__webglTexture,F),An?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,un.__webglTexture,ee,Ft+vn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,un.__webglTexture,ee),F!==0?N.blitFramebuffer(Re,Pe,le,me,et,at,le,me,N.COLOR_BUFFER_BIT,N.NEAREST):An?N.copyTexSubImage3D(Xt,ee,et,at,Ft+vn,Re,Pe,le,me):N.copyTexSubImage2D(Xt,ee,et,at,Re,Pe,le,me);we.bindFramebuffer(N.READ_FRAMEBUFFER,null),we.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else An?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Xt,ee,et,at,Ft,le,me,xe,st,Ce,Rt.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(Xt,ee,et,at,Ft,le,me,xe,st,Rt.data):N.texSubImage3D(Xt,ee,et,at,Ft,le,me,xe,st,Ce,Rt):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ee,et,at,le,me,st,Ce,Rt.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ee,et,at,Rt.width,Rt.height,st,Rt.data):N.texSubImage2D(N.TEXTURE_2D,ee,et,at,le,me,st,Ce,Rt);N.pixelStorei(N.UNPACK_ROW_LENGTH,lt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,jn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,os),N.pixelStorei(N.UNPACK_SKIP_ROWS,En),N.pixelStorei(N.UNPACK_SKIP_IMAGES,oo),ee===0&&L.generateMipmaps&&N.generateMipmap(Xt),we.unbindTexture()},this.copyTextureToTexture3D=function(b,L,k=null,U=null,F=0){return b.isTexture!==!0&&(Kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,U=arguments[1]||null,b=arguments[2],L=arguments[3],F=arguments[4]||0),Kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,L,k,U,F)},this.initRenderTarget=function(b){be.get(b).__webglFramebuffer===void 0&&C.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?C.setTextureCube(b,0):b.isData3DTexture?C.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?C.setTexture2DArray(b,0):C.setTexture2D(b,0),we.unbindTexture()},this.resetState=function(){w=0,D=0,A=null,we.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var qu={canopy:{label:"Canopy",order:1,description:"Tall fruit & nut trees that anchor the guild and cast dappled shade."},subcanopy:{label:"Sub-Canopy",order:2,description:"Smaller trees that fill mid-level light gaps and shelter wildlife."},shrub:{label:"Shrub",order:3,description:"Woody berry bushes thriving at the sunny edges of taller trees."},herbaceous:{label:"Herbaceous",order:4,description:"Soft-stemmed healers, mineral miners, and pollinator magnets."},groundcover:{label:"Groundcover",order:5,description:"Living mulch that shades soil, holds moisture, and fixes nitrogen."},root:{label:"Root & Shade",order:6,description:"Underground & shade-loving edibles that thrive beneath the canopy."},vine:{label:"Vine",order:7,description:"Vertical climbers that use tree trunks to reach sunlight."}},Ua=[{id:"apple",name:"Heritage Apple",scientificName:"Malus domestica",layer:"canopy",layerOrder:1,roleLabel:"Canopy Fruit Tree",sunPreference:"full",harvestSeasons:["autumn"],harvestYield:18,castsShadeRadius:4.8,nitrogenBoost:0,mineralBoost:0,moistureRetention:5,pollinatorBoost:10,accentColor:"#c94a4a",shortTip:"Anchors a guild; loves Nitrogen Fixers & Pollinators nearby.",fieldNote:"In a food forest, an apple tree never stands alone on mowed grass. Surround its root zone with clover, comfrey, and flowers so the guild feeds and protects it naturally.",toddlerQuestion:"Why does the apple tree have so many little friends around its feet?",toddlerAnswer:"Because they share food and water underground\u2014just like our village!"},{id:"hazelnut",name:"Hazelnut",scientificName:"Corylus avellana",layer:"subcanopy",layerOrder:2,roleLabel:"Nut & Windbreak",sunPreference:"partial",harvestSeasons:["autumn"],harvestYield:14,castsShadeRadius:3.4,nitrogenBoost:0,mineralBoost:0,moistureRetention:6,pollinatorBoost:5,accentColor:"#9b7142",shortTip:"Protein-rich autumn nuts; buffers wind and shelters songbirds.",fieldNote:"Hazelnuts are staple perennial food crops that store through winter. Their dense multi-stemmed branches create cozy microclimates for tender herbs.",toddlerQuestion:"Do squirrels like hazelnuts as much as we do?",toddlerAnswer:"Yes! And the ones they bury and forget grow into brand new trees."},{id:"elderberry",name:"Elderberry",scientificName:"Sambucus nigra",layer:"shrub",layerOrder:3,roleLabel:"Berry Shrub",sunPreference:"partial",harvestSeasons:["summer","autumn"],harvestYield:12,castsShadeRadius:1.5,nitrogenBoost:0,mineralBoost:0,moistureRetention:4,pollinatorBoost:12,accentColor:"#6b3fa0",shortTip:"Prolific late-summer berries; leave some for birds so it returns stronger.",fieldNote:"Elderberries flower in early summer and fruit abundantly in late summer. Practicing the Honorable Harvest\u2014taking only half\u2014keeps birds fed and the shrub vigorous.",toddlerQuestion:"Can we pick EVERY single berry on the bush?",toddlerAnswer:"We always leave plenty for the birds and next year\u2014that is the Honorable Harvest!"},{id:"comfrey",name:"Comfrey",scientificName:"Symphytum officinale",layer:"herbaceous",layerOrder:4,roleLabel:"Dynamic Accumulator",sunPreference:"partial",harvestSeasons:["spring","summer"],harvestYield:4,castsShadeRadius:0,nitrogenBoost:8,mineralBoost:24,moistureRetention:10,pollinatorBoost:14,accentColor:"#7d62a8",shortTip:"Deep taproots pull up minerals from subsoil to feed neighboring fruit trees.",fieldNote:'Known as a "dynamic accumulator," comfrey sends deep roots down into clay subsoil to mine potassium, calcium, and trace minerals. When its leaves die back, they feed the whole guild.',toddlerQuestion:"Why does Elder Rowan call comfrey a miner?",toddlerAnswer:"Its deep roots dig up hidden treasures of minerals for the apple trees!"},{id:"lavender",name:"Lavender",scientificName:"Lavandula angustifolia",layer:"herbaceous",layerOrder:4,roleLabel:"Pollinator Magnet",sunPreference:"full",harvestSeasons:["summer"],harvestYield:6,castsShadeRadius:0,nitrogenBoost:0,mineralBoost:0,moistureRetention:2,pollinatorBoost:28,accentColor:"#9174c9",shortTip:"Attracts bees & beneficial insects, boosting nearby fruit and berry yields.",fieldNote:"Aromatic herbs confuse garden pests and summon bumblebees and hoverflies. Planting lavender near fruit trees and berry shrubs dramatically increases pollination.",toddlerQuestion:"Ooh, listen! Why are so many bees humming here?",toddlerAnswer:"Lavender invites the bees\u2014and those same bees help our apples grow!"},{id:"clover",name:"White Clover",scientificName:"Trifolium repens",layer:"groundcover",layerOrder:5,roleLabel:"Nitrogen Fixer & Mulch",sunPreference:"full",harvestSeasons:["spring","summer"],harvestYield:3,castsShadeRadius:0,nitrogenBoost:26,mineralBoost:4,moistureRetention:18,pollinatorBoost:15,accentColor:"#e8eee3",shortTip:"Pulls nitrogen from the air into the soil and acts as living mulch.",fieldNote:"Clover partners with friendly root bacteria to turn atmospheric nitrogen into plant-available fertility\u2014eliminating the need for synthetic fertilizers while keeping soil cool and damp.",toddlerQuestion:"Why is clover hugging the ground under the tree?",toddlerAnswer:"It is a cozy blanket that holds in rain and feeds the soil nitrogen!"},{id:"wild_garlic",name:"Wild Garlic",scientificName:"Allium ursinum",layer:"root",layerOrder:6,roleLabel:"Shade-Loving Edible",sunPreference:"shade",harvestSeasons:["spring"],harvestYield:10,castsShadeRadius:0,nitrogenBoost:0,mineralBoost:4,moistureRetention:8,pollinatorBoost:6,accentColor:"#5ea152",shortTip:"Loves cool dappled shade & moist soil under canopy trees; early spring greens.",fieldNote:"Also called B\xE4rlauch across Austria and Europe! Wild garlic carpets shady, moist woodland floors in early spring\u2014providing vital fresh greens long before summer crops ripen.",toddlerQuestion:"Whoa, it smells like garlic bread in the woods!",toddlerAnswer:"That is wild garlic\u2014it loves the cool shade right under the big trees."},{id:"runner_bean",name:"Scarlet Runner Bean",scientificName:"Phaseolus coccineus",layer:"vine",layerOrder:7,roleLabel:"Climbing Nitrogen Fixer",sunPreference:"full",harvestSeasons:["summer","autumn"],harvestYield:13,castsShadeRadius:0,nitrogenBoost:20,mineralBoost:0,moistureRetention:4,pollinatorBoost:12,accentColor:"#d9534f",shortTip:"Climbs upward for light, fixes nitrogen, and produces abundant summer pods.",fieldNote:"Vines use vertical space that would otherwise go unused. Scarlet runner beans spiral up sturdy woody stems while enriching the soil with nitrogen and dazzling pollinators with red blooms.",toddlerQuestion:"How does the bean know how to climb up toward the sun?",toddlerAnswer:"It reaches out gentle tendrils and borrows a lift from its tall neighbors!"}],wt=Object.fromEntries(Ua.map(n=>[n.id,n]));var um=["spring","summer","autumn","winter"],Xu=class{season="spring";year=1;villageBasket=24;plots=[];synergies=[];unlockedSpeciesIds=new Set(["apple","hazelnut","elderberry","comfrey","lavender","clover","wild_garlic","runner_bean"]);quests={rowanGuildComplete:!1,marenHarvestComplete:!1,taroShadeComplete:!1,toddlerWalkCount:0};toddlerWalkActive=!1;toddlerChatter=null;toastMessage=null;hasForagedOnce=!1;hasAdvancedSeason=!1;uidCounter=1;constructor(){this.initWorldPlots(),this.recomputeEcology()}createPlant(e,t,i=4){return{uid:`p_${this.uidCounter++}`,speciesId:e,plotId:t,ageSeasons:i,harvestedThisSeason:!1,overharvested:!1,health:85}}initWorldPlots(){this.plots=[{id:"sunlit_guild",label:"Sunlit Guild Clearing",x:-7.5,z:-4.2,radius:2.5,baseMoisture:52,baseNitrogen:46,sunlight:90,moisture:52,nitrogen:46,plants:[]},{id:"berry_edge",label:"Sunny Berry Edge",x:7.4,z:-5.4,radius:2.4,baseMoisture:58,baseNitrogen:54,sunlight:85,moisture:58,nitrogen:54,plants:[]},{id:"creekside_shade",label:"Shady Creekside",x:-5.8,z:6.2,radius:2.5,baseMoisture:84,baseNitrogen:62,sunlight:45,moisture:84,nitrogen:62,plants:[]},{id:"hearth_meadow",label:"Hearthside Meadow",x:5.8,z:5.5,radius:2.4,baseMoisture:66,baseNitrogen:52,sunlight:82,moisture:66,nitrogen:52,plants:[]},{id:"north_grove",label:"Elder Grove",x:.4,z:-8.8,radius:2.6,baseMoisture:60,baseNitrogen:68,sunlight:70,moisture:60,nitrogen:68,plants:[]}],this.plots[0].plants.push(this.createPlant("apple","sunlit_guild",8)),this.plots[1].plants.push(this.createPlant("elderberry","berry_edge",6),this.createPlant("lavender","berry_edge",4)),this.plots[2].plants.push(this.createPlant("hazelnut","creekside_shade",10)),this.plots[3].plants.push(this.createPlant("clover","hearth_meadow",4)),this.plots[4].plants.push(this.createPlant("apple","north_grove",12),this.createPlant("clover","north_grove",8),this.createPlant("comfrey","north_grove",8),this.createPlant("runner_bean","north_grove",4))}canPlantInPlot(e,t){let i=this.plots.find(l=>l.id===e),r=wt[t];if(!i||!r)return{ok:!1,reason:"Invalid plot or species."};if(i.plants.some(l=>l.speciesId===t))return{ok:!1,reason:`${r.name} is already growing in this patch.`};let o=i.plants.filter(l=>wt[l.speciesId].layer===r.layer).length,a=r.layer==="herbaceous"?2:1;return o>=a?{ok:!1,reason:`This patch's ${r.layer} layer is already full\u2014try another layer or plot!`}:{ok:!0}}plantSpecies(e,t){let i=this.canPlantInPlot(e,t);if(!i.ok)return{ok:!1,message:i.reason||"Cannot plant here."};let r=this.plots.find(o=>o.id===e),s=wt[t];return r.plants.push(this.createPlant(t,e,1)),this.recomputeEcology(),this.evaluateQuests(),this.toastMessage=`Planted ${s.name} in ${r.label}!`,{ok:!0,message:this.toastMessage}}getRipePlants(e){let t=this.plots.find(i=>i.id===e);return t?t.plants.filter(i=>wt[i.speciesId].harvestSeasons.includes(this.season)&&!i.harvestedThisSeason):[]}foragePlot(e){let t=this.plots.find(o=>o.id===e);if(!t)return{ok:!1,gathered:0,message:"Plot not found."};let i=this.getRipePlants(e);if(i.length===0)return{ok:!1,gathered:0,message:`Nothing ripe to forage in ${t.label} during ${this.season}.`};let r=0,s=[];for(let o of i){let a=wt[o.speciesId],l=.6+o.health/100*.6,c=Math.max(2,Math.round(a.harvestYield*l));r+=c,o.harvestedThisSeason=!0,s.push(a.name)}return this.villageBasket=Math.min(200,this.villageBasket+r),this.hasForagedOnce=!0,this.recomputeEcology(),this.evaluateQuests(),this.toastMessage=`Honorable Harvest: gathered +${r} abundance (${s.join(", ")}).`,{ok:!0,gathered:r,message:this.toastMessage}}advanceSeason(){let t=(um.indexOf(this.season)+1)%um.length;this.season=um[t],t===0&&(this.year+=1);let i=this.season==="winter"?14:8;this.villageBasket=Math.max(0,this.villageBasket-i);for(let s of this.plots)for(let o of s.plants)o.ageSeasons+=1,o.harvestedThisSeason=!1;this.hasAdvancedSeason=!0,this.recomputeEcology(),this.evaluateQuests();let r={spring:"Spring arrives\u2014Wild Garlic & blossoms awaken!",summer:"Summer warmth\u2014berries, herbs, and pollinators hum!",autumn:"Autumn harvest\u2014apples and hazelnuts ripen!",winter:"Winter rest\u2014mulch and roots shelter life beneath the frost."};this.toastMessage=`Year ${this.year}: ${r[this.season]}`}recomputeEcology(){this.synergies=[];for(let e of this.plots){let t=0,i=0,r=0,s=0,o=0;for(let l of e.plants){let c=wt[l.speciesId];c.castsShadeRadius>0&&(t+=c.castsShadeRadius*7.5),i+=c.nitrogenBoost,r+=c.mineralBoost,s+=c.moistureRetention,o+=c.pollinatorBoost}for(let l of this.plots){if(l.id===e.id)continue;if(Math.hypot(e.x-l.x,e.z-l.z)<10)for(let u of l.plants)wt[u.speciesId].pollinatorBoost>15&&(o+=8)}e.sunlight=Math.max(20,Math.min(100,Math.round(95-t))),e.nitrogen=Math.max(15,Math.min(100,Math.round(e.baseNitrogen+i+r*.4))),e.moisture=Math.max(20,Math.min(100,Math.round(e.baseMoisture+s)));for(let l of e.plants){let c=wt[l.speciesId],u=70;c.sunPreference==="shade"?u+=e.sunlight<=65?18:-10:c.sunPreference==="full"?u+=e.sunlight>=55?10:-8:u+=10,u+=(e.nitrogen-50)*.25,u+=(e.moisture-45)*.2,(c.layer==="canopy"||c.layer==="shrub")&&(u+=Math.min(12,o*.25)),l.health=Math.max(35,Math.min(100,Math.round(u)))}let a=e.plants.find(l=>{let c=wt[l.speciesId].layer;return c==="canopy"||c==="subcanopy"||c==="shrub"});for(let l of e.plants){let c=wt[l.speciesId];a&&l.uid!==a.uid&&(c.nitrogenBoost>=18&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"nitrogen",label:`${c.name} fixes nitrogen for ${wt[a.speciesId].name}`}),c.mineralBoost>=18&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"minerals",label:`${c.name} mines deep minerals for ${wt[a.speciesId].name}`}),c.pollinatorBoost>=20&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"pollinators",label:`${c.name} draws pollinators to ${wt[a.speciesId].name}`}),c.sunPreference==="shade"&&e.sunlight<=68&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:a.speciesId,toSpeciesId:l.speciesId,type:"shade",label:`${wt[a.speciesId].name} shelters ${c.name} in cool shade`}))}}}evaluateQuests(){let e=this.plots.find(i=>i.id==="sunlit_guild");if(e){let i=new Set(e.plants.map(r=>r.speciesId));i.has("apple")&&i.has("clover")&&i.has("comfrey")&&(this.quests.rowanGuildComplete=!0)}this.hasForagedOnce&&this.hasAdvancedSeason&&(this.quests.marenHarvestComplete=!0);let t=this.plots.find(i=>i.id==="creekside_shade");t&&t.plants.some(i=>i.speciesId==="wild_garlic")&&(this.quests.taroShadeComplete=!0)}getSnapshot(e=null){let t=this.plots.flatMap(a=>a.plants),i=new Set(t.map(a=>a.speciesId)).size,r=t.length>0?t.reduce((a,l)=>a+l.health,0)/t.length:50,s=Math.min(100,Math.round(r*.6+i*4+this.synergies.length*3)),o=Math.max(6,Math.round(6+i*1.5+this.synergies.length*1.2));return{season:this.season,year:this.year,villageBasket:this.villageBasket,carryingCapacity:o,forestVitality:s,speciesDiversity:i,synergyCount:this.synergies.length,unlockedSpeciesIds:Array.from(this.unlockedSpeciesIds),plots:this.plots.map(a=>dn(Ut({},a),{plants:a.plants.map(l=>Ut({},l))})),synergies:[...this.synergies],quests:Ut({},this.quests),toddlerWalkActive:this.toddlerWalkActive,toddlerChatter:this.toddlerChatter,toastMessage:this.toastMessage,nearbyTarget:e}}};var rs=[{id:"rowan",name:"Elder Rowan",title:"Keeper of Canopy & Guilds",x:-4.2,z:-1.8,cloakColor:3893572,hatColor:7229234,introLines:["Good morning, little wanderer! Look closely at the young Apple Tree in the Sunlit Guild patch nearby.","In the old cities, people planted single trees on bare grass and wondered why the soil grew tired. Here, we plant in guilds\u2014communities of plants that care for one another.","Try planting White Clover (a nitrogen fixer) and Comfrey (a deep-rooted mineral miner) in the Sunlit Guild plot beside the Apple Tree. Toggle Forest Sense (Tab) to watch their roots and leaves begin to cooperate!"],questTitle:"Complete the Apple Guild",questObjective:"Plant White Clover and Comfrey in the Sunlit Guild plot with the Apple Tree.",completedLines:["Marvelous! Turn on Forest Sense and see those glowing threads? The clover is feeding nitrogen into the soil while comfrey draws up deep minerals.","Every layer has a gift to share. When you are ready, Pip and Milo by the hearth would love for you to show them around!"],wisdomQuote:"A forest is not a collection of competing individuals\u2014it is a neighborhood of mutual gifts."},{id:"maren",name:"Elder Maren",title:"Forager & Hearth Keeper",x:4.5,z:-3.2,cloakColor:9389881,hatColor:12753761,introLines:["Welcome by the hearth, child! Our village does not try to conquer the valley or grow without end\u2014we live within what the forest freely offers.","Walk over to a ripe Elderberry or Apple patch and gather from it. Notice how we practice the Honorable Harvest: we take what nourishes us and leave plenty for birds, insects, and next season.","Try foraging from a ripe plant, then advance the season to see how diverse, perennial harvests keep our village thriving year-round!"],questTitle:"Practice the Honorable Harvest",questObjective:"Forage a ripe harvest from any food forest plot and advance a season.",completedLines:["Well done! Look at the Village Basket and Forest Vitality above\u2014when we plant across Spring, Summer, and Autumn, no single plant carries the whole burden.","That is the secret of living in balance: abundance comes from diversity, not from taking everything."],wisdomQuote:"Take only what is given, leave enough for the rest of the community of life, and the garden will feed your grandchildren."},{id:"taro",name:"Elder Taro",title:"Water & Shade Tender",x:-1.6,z:6.4,cloakColor:3497085,hatColor:4943448,introLines:["Listen to the stream, little one. Water and shade are the quiet architects of a food forest.","Switch on Forest Sense and check the Sunlight and Moisture lenses. Under our tall Hazelnut and near the stream bank, the ground stays cool and damp.","Try planting Wild Garlic (B\xE4rlauch) in the Shady Creekside plot\u2014it loves dappled shade and rewards the village with fresh greens every Spring!"],questTitle:"Plant for Shade & Moisture",questObjective:"Plant Wild Garlic in the Shady Creekside plot near the stream.",completedLines:["Ha! You already smell it on the breeze, don\u2019t you? Wild garlic turns cool, shady ground that lawn-dwellers ignore into an early spring feast.","Once you learn to read sun, shade, and water, every corner of the land has a purpose."],wisdomQuote:"In nature there is no wasted corner\u2014only a microclimate waiting for the right neighbor."}],dm=['Pip: "Look! A bumblebee!"','Milo: "Can we smell the leaves?"','Pip: "The big tree is like an umbrella!"','Milo: "I found a really good stick!"','Pip: "Wait for me, my legs are tiny!"'];var TA={nitrogen:5759881,minerals:12616956,pollinators:16436245,shade:6333946,mulch:3462041},Yu=class{group=new Dt;pulseMeshes=[];rebuild(e,t,i,r){if(this.clear(),e!=="off"){if(e==="synergies"){for(let s of i){let o=`${s.fromPlotId}:${s.fromSpeciesId}`,a=`${s.toPlotId}:${s.toSpeciesId}`,l=r.get(o),c=r.get(a);if(!l||!c)continue;let u=l.clone().lerp(c,.5);u.y+=1.45;let d=new Wr(l.clone().add(new I(0,.45,0)),u,c.clone().add(new I(0,.85,0))),f=new Gi(d,20,.055,6,!1),h=new Dn({color:TA[s.type],transparent:!0,opacity:.88}),g=new Q(f,h);this.group.add(g),this.pulseMeshes.push(g)}for(let s of t){if(i.filter(l=>l.fromPlotId===s.id).length===0)continue;let a=new Q(new $r(s.radius-.12,s.radius+.08,32),new Dn({color:8320946,side:yn,transparent:!0,opacity:.55}));a.rotation.x=-Math.PI/2,a.position.set(s.x,.07,s.z),this.group.add(a)}return}for(let s of t){let o=50,a=16777215;e==="sunlight"?(o=s.sunlight,a=o>=70?16498468:o>=50?9684477:3900150):e==="nitrogen"?(o=s.nitrogen,a=o>=75?2278750:o>=55?8702998:16096779):e==="moisture"&&(o=s.moisture,a=o>=75?959977:o>=55?3718648:14251782);let l=new Q(new jr(s.radius+.35,32),new Dn({color:a,transparent:!0,opacity:.36+o/100*.25,side:yn}));l.rotation.x=-Math.PI/2,l.position.set(s.x,.08,s.z),this.group.add(l),this.pulseMeshes.push(l)}}}animate(e){let t=.72+Math.sin(e*3.2)*.2;for(let i of this.pulseMeshes){let r=i.material;r.transparent&&(r.opacity=Math.min(.95,t*.78))}}clear(){for(;this.group.children.length>0;){let e=this.group.children[0];this.group.remove(e),e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}this.pulseMeshes=[]}};function ss(n,e,t=1337){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,((i^i>>>16)>>>0)/4294967295}function rt(n,e,t){return n+(e-n)*t}function H_(n){return n*n*(3-2*n)}function CA(n,e,t,i){let r=Math.floor(n),s=Math.floor(e),o=H_(n-r),a=H_(e-s),l=(r%t+t)%t,c=(s%t+t)%t,u=(l+1)%t,d=(c+1)%t,f=ss(l,c,i),h=ss(u,c,i),g=ss(l,d,i),y=ss(u,d,i);return rt(rt(f,h,o),rt(g,y,o),a)}function kt(n,e,t,i,r){let s=0,o=.5,a=t,l=0;for(let c=0;c<i;c++)s+=o*CA(n*a,e*a,a,r+c*97),l+=o,o*=.5,a*=2;return s/l}function ro(n,e,t,i){let r=n*t,s=e*t,o=Math.floor(r),a=Math.floor(s),l=10,c=10;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){let f=((o+d)%t+t)%t,h=((a+u)%t+t)%t,g=o+d+.15+ss(f,h,i)*.7,y=a+u+.15+ss(f,h,i+53)*.7,m=Math.hypot(r-g,s-y);m<l?(c=l,l=m):m<c&&(c=m)}return{f1:l,edge:c-l}}function Jt(n,e,t=1,i=1,r=!0){let s=document.createElement("canvas");s.width=n,s.height=n;let o=s.getContext("2d"),a=o.createImageData(n,n),l=a.data;for(let u=0;u<n;u++){let d=u/n;for(let f=0;f<n;f++){let h=f/n,[g,y,m]=e(h,d),p=(u*n+f)*4;l[p]=Math.max(0,Math.min(255,Math.round(g))),l[p+1]=Math.max(0,Math.min(255,Math.round(y))),l[p+2]=Math.max(0,Math.min(255,Math.round(m))),l[p+3]=255}}o.putImageData(a,0,0);let c=new ma(s);return c.wrapS=Vr,c.wrapT=Vr,c.repeat.set(t,i),r&&(c.colorSpace=mn),c.anisotropy=4,c.needsUpdate=!0,c}var Zu=null;function Mi(){if(Zu)return Zu;let n=Jt(256,(p,x)=>{let _=kt(p,x,4,4,11),v=kt(p*2.5,x*.9,16,2,23),T=kt(p,x,8,3,37),w=_*.55+v*.25+T*.2,D=rt(74,134,w),A=rt(124,178,w),S=rt(62,92,w);return[D,A,S]},10,10),e=Jt(128,(p,x)=>{let _=kt(p,x,12,3,41)*255;return[_,_,_]},10,10,!1),t=Jt(128,(p,x)=>{let _=kt(p,x,8,4,59),v=ss(Math.floor(p*128),Math.floor(x*128),61)*.14,T=_*.85+v;return[rt(66,114,T),rt(48,84,T),rt(34,60,T)]},2,2),i=Jt(128,(p,x)=>{let _=kt(p,x,14,3,67)*255;return[_,_,_]},2,2,!1),r=Jt(128,(p,x)=>{let _=kt(p,x,6,4,73),T=ro(p,x,10,79).f1<.14?.16:0,w=Math.min(1,_+T);return[rt(168,212,w),rt(142,184,w),rt(104,140,w)]},4,4),s=Jt(256,(p,x)=>{let _=kt(p,x,4,3,83)*.12,v=kt(p+_,x*.35,16,4,89),T=Math.max(0,kt(p,x,5,3,97)-.62)*2.2,w=rt(68,126,v),D=rt(49,92,v),A=rt(35,64,v);return T>0&&(w=rt(w,86,Math.min(.65,T)),D=rt(D,128,Math.min(.65,T)),A=rt(A,68,Math.min(.65,T))),[w,D,A]},2,2),o=Jt(128,(p,x)=>{let _=kt(p,x,4,2,83)*.12,v=kt(p+_,x*.35,16,4,89)*255;return[v,v,v]},2,2,!1),a=Jt(256,(p,x)=>{let _=ro(p,x,12,101),v=1-Math.min(1,_.f1*1.45),T=kt(p,x,5,3,107),w=v*.45+T*.55,D=rt(168,255,w);return[D*.98,D,D*.93]},2,2),l=Jt(128,(p,x)=>{let _=ro(p,x,12,101),v=(1-Math.min(1,_.f1*1.4))*255;return[v,v,v]},2,2,!1),c=Jt(256,(p,x)=>{let _=kt(p*3.5,x*.7,16,3,113),v=Math.abs(Math.sin(x*Math.PI*7))*.25,T=_*.75+v;return[rt(132,198,T),rt(102,158,T),rt(58,96,T)]},3,2),u=Jt(128,(p,x)=>{let _=kt(p*3.5,x*.7,16,3,113),v=Math.abs(Math.sin(x*Math.PI*7))*.35,T=(_*.65+v)*255;return[T,T,T]},3,2,!1),d=Jt(128,(p,x)=>{let _=kt(p,x,6,4,127);return[rt(212,240,_),rt(198,226,_),rt(172,200,_)]},2,1),f=Jt(128,(p,x)=>{let _=kt(p,x,8,3,131)*255;return[_,_,_]},2,1,!1),h=Jt(256,(p,x)=>{if(ro(p,x,8,139).edge<.08)return[84,98,76];let T=kt(p,x,8,3,149),w=rt(118,178,T);return[w*.98,w*.97,w*.92]},2,1),g=Jt(128,(p,x)=>{let _=ro(p,x,8,139),v=_.edge<.08?40:rt(170,245,Math.min(1,_.edge*4));return[v,v,v]},2,1,!1),y=Jt(256,(p,x)=>{let _=ro(p,x,7,157),v=Math.pow(Math.max(0,1-_.edge*3.8),2.2),T=kt(p*2,x,6,3,163),w=rt(42,135,T*.45+v*.7),D=rt(136,224,T*.45+v*.7),A=rt(176,238,T*.45+v*.7);return[w,D,A]},6,1),m=Jt(128,(p,x)=>{let _=kt(p*.5,x*4,8,3,173),v=p*5%1<.06?.55:1,T=rt(96,148,_)*v,w=rt(68,108,_)*v,D=rt(44,72,_)*v;return[T,w,D]},1,1);return Zu={grassMap:n,grassBump:e,soilMap:t,soilBump:i,pathMap:r,barkMap:s,barkBump:o,foliageMap:a,foliageBump:l,thatchMap:c,thatchBump:u,plasterMap:d,plasterBump:f,stoneMap:h,stoneBump:g,waterMap:y,woodPlankMap:m},Zu}function so(){let n=Mi();return new ct({map:n.barkMap,bumpMap:n.barkBump,bumpScale:.08,roughness:.92,metalness:.02})}function Ei(n){let e=Mi();return new ct({color:n,map:e.foliageMap,bumpMap:e.foliageBump,bumpScale:.06,roughness:.78,metalness:.02})}function It(n,e=.78,t=.04){return new ct({color:n,roughness:e,metalness:t})}function si(n,e){let t=new _a(n,2),i=t.attributes.position,r=new I;for(let s=0;s<i.count;s++){r.fromBufferAttribute(i,s);let o=r.clone().normalize(),a=Math.sin(o.x*4.3+e)*.11+Math.cos(o.y*5.1-e*1.3)*.09+Math.sin(o.z*4.7+e*.7)*.1;r.multiplyScalar(1+a),i.setXYZ(s,r.x,r.y,r.z)}return t.computeVertexNormals(),t}function V_(n,e,t){let i=[new oe(n*1.45,0),new oe(n*1.05,t*.14),new oe(n*.85,t*.45),new oe(e*1.05,t*.8),new oe(e,t)];return new qs(i,10)}function z_(){let n=Mi(),e=new Dt,t=new Q(new bt(1.72,1.88,.48,12),new ct({map:n.stoneMap,bumpMap:n.stoneBump,bumpScale:.09,roughness:.92}));t.position.y=.24,t.castShadow=!0,t.receiveShadow=!0,e.add(t);let i=new Q(new bt(1.56,1.66,1.45,12),new ct({map:n.plasterMap,bumpMap:n.plasterBump,bumpScale:.04,roughness:.88}));i.position.y=1.15,i.castShadow=!0,i.receiveShadow=!0,e.add(i);let r=new ct({map:n.woodPlankMap,color:9135941,roughness:.85});for(let h=0;h<6;h++){let g=h/6*Math.PI*2+.35,y=new Q(new zt(.14,1.5,.14),r);y.position.set(Math.cos(g)*1.6,1.16,Math.sin(g)*1.6),y.rotation.y=-g,y.castShadow=!0,e.add(y)}let s=[new oe(2.42,0),new oe(2.12,.36),new oe(1.62,.88),new oe(.95,1.42),new oe(.28,1.82),new oe(0,1.98)],o=new Q(new qs(s,16),new ct({map:n.thatchMap,bumpMap:n.thatchBump,bumpScale:.11,roughness:.94}));o.position.y=1.72,o.castShadow=!0,o.receiveShadow=!0,e.add(o);let a=new Q(new bt(.12,.22,.28,8),r);a.position.y=3.68,e.add(a);let l=new Q(new zt(.42,1.25,.42),new ct({map:n.stoneMap,bumpMap:n.stoneBump,bumpScale:.06,roughness:.92}));l.position.set(-.95,2.75,-.65),l.castShadow=!0,e.add(l);let c=new Q(new zt(.76,1.22,.22),r);c.position.set(0,.85,1.56),e.add(c);let u=new Q(new zt(.6,1.1,.25),new ct({map:n.woodPlankMap,color:8147248,roughness:.8}));u.position.set(0,.82,1.58),e.add(u);let d=new Q(new qt(.045,8,8),It(14461252,.3,.7));d.position.set(.19,.82,1.73),e.add(d);let f=new ct({color:16770208,emissive:15771194,emissiveIntensity:.65,roughness:.35});for(let h of[Math.PI*.34,-Math.PI*.34]){let g=new Dt,y=new Q(new zt(.56,.56,.14),r);g.add(y);let m=new Q(new zt(.42,.42,.16),f);g.add(m);let p=new Q(new zt(.04,.44,.18),r),x=new Q(new zt(.44,.04,.18),r);g.add(p,x);let _=new Q(new zt(.62,.14,.22),r);_.position.set(0,-.32,.08),g.add(_);let v=new Q(si(.14,2.1),Ei(5413196));v.scale.set(2.1,.7,.8),v.position.set(0,-.22,.1),g.add(v),g.position.set(Math.sin(h)*1.62,1.18,Math.cos(h)*1.62),g.rotation.y=h,e.add(g)}return e}function G_(){let n=Mi(),e=new Dt,t=new ct({map:n.woodPlankMap,color:10910802,roughness:.85}),i=new ct({map:n.woodPlankMap,color:7229234,roughness:.88}),r=11;for(let s=0;s<r;s++){let o=s/(r-1)-.5,a=o*3.4,l=Math.cos(o*Math.PI)*.34+.08,c=new Q(new zt(2.05,.1,.27),t);c.position.set(0,l,a),c.rotation.x=Math.sin(o*Math.PI)*.16,c.castShadow=!0,c.receiveShadow=!0,e.add(c)}for(let s of[-.96,.96]){let o=[];for(let c=0;c<5;c++){let u=c/4-.5,d=u*3.2,f=Math.cos(u*Math.PI)*.34+.08,h=new Q(new bt(.065,.075,.95,7),i);h.position.set(s,f+.42,d),h.castShadow=!0,e.add(h),o.push(new I(s,f+.82,d))}let a=new mr(o),l=new Q(new Gi(a,16,.055,6,!1),i);l.castShadow=!0,e.add(l)}return e}function W_(){let n=Mi(),e=new Dt,t=new ct({map:n.stoneMap,bumpMap:n.stoneBump,bumpScale:.08,roughness:.92});for(let l=0;l<11;l++){let c=l/11*Math.PI*2,u=new Q(si(.24,l*1.7),t);u.position.set(Math.cos(c)*.9,.13,Math.sin(c)*.9),u.scale.set(1.15,.65,.95),u.castShadow=!0,u.receiveShadow=!0,e.add(u)}let i=new Q(new bt(.68,.72,.08,12),new ct({color:3875865,emissive:11154958,emissiveIntensity:.5,roughness:.95}));i.position.y=.05,e.add(i);let r=so();for(let l=0;l<4;l++){let c=new Q(new bt(.08,.1,1.15,7),r);c.position.y=.16,c.rotation.z=Math.PI/2-.12,c.rotation.y=l*Math.PI/4,c.castShadow=!0,e.add(c)}let s=new Q(new Hn(.32,.78,8),new ct({color:16743204,emissive:16734738,emissiveIntensity:.95,transparent:!0,opacity:.92}));s.position.y=.48,s.name="hearth_flame",e.add(s);let o=new Q(new Hn(.16,.46,8),new ct({color:16770170,emissive:16762419,emissiveIntensity:1.2}));o.position.y=.38,s.add(o);let a=new Sa(16753741,3.2,13,1.7);a.position.y=1.05,a.name="hearth_light",e.add(a);for(let[l,c,u]of[[-1.75,.95,.6],[1.65,-1.15,-.7]]){let d=new Q(new bt(.22,.24,1.55,8),r);d.position.set(l,.21,c),d.rotation.z=Math.PI/2,d.rotation.y=u,d.castShadow=!0,d.receiveShadow=!0,e.add(d)}return e}function Ju(n){let{scale:e=1,tunicColor:t,hatColor:i,hasStaff:r=!1,isChild:s=!1}=n,o=new Dt,a=It(16042662,.7),l=It(t,.82),c=It(5387808,.85),u=It(4598808,.78),d=It(s?13079100:i!==void 0?14276044:7030571,.75);for(let _ of[-.14,.14]){let v=new Q(new bt(.08,.07,.34,8),It(15195848,.85));v.position.set(_,.22,0),o.add(v);let T=new Q(new zt(.15,.14,.24),c);T.position.set(_,.07,.04),T.castShadow=!0,o.add(T)}let f=new Q(new bt(.22,.36,.68,10),l);f.position.y=.64,f.castShadow=!0,o.add(f);let h=new Q(new bt(.295,.305,.1,10),u);h.position.y=.56,o.add(h);let g=new Q(new zt(.11,.09,.05),It(14856771,.3,.7));g.position.set(0,.56,.29),o.add(g);let y=new Q(new qr(.2,.045,6,12),It(15261640,.85));y.rotation.x=Math.PI/2,y.position.y=.96,o.add(y);for(let[_,v]of[["arm_left",-.3],["arm_right",.3]]){let T=new Dt;T.name=_,T.position.set(v,.88,0);let w=new Q(new bt(.075,.065,.38,8),l);w.position.y=-.18,w.castShadow=!0,T.add(w);let D=new Q(new qt(.065,8,8),a);D.position.y=-.39,T.add(D),o.add(T)}let m=new Q(new qt(.25,14,12),a);m.position.y=1.18,m.scale.set(1,1.04,.98),m.castShadow=!0,o.add(m);let p=It(1976867,.2),x=new Dn({color:16777215});for(let _ of[-.09,.09]){let v=new Q(new qt(.036,8,8),p);v.position.set(_,1.2,.22),o.add(v);let T=new Q(new qt(.012,6,6),x);T.position.set(_+.01,1.215,.25),o.add(T)}if(s){let _=new Q(new qt(.255,12,10,0,Math.PI*2,0,Math.PI*.55),d);_.position.set(0,1.21,0),o.add(_);let v=new Q(new Hn(.27,.62,10),It(2652222,.8));v.position.set(0,1.38,-.15),v.rotation.x=-.78,v.castShadow=!0,o.add(v);let T=new Q(new qr(.25,.04,6,14),It(15063478,.85));T.rotation.x=Math.PI/2-.15,T.position.set(0,1.32,-.02),o.add(T);let w=new Q(new bt(.18,.14,.34,10),It(11961932,.85));w.position.set(0,.72,-.28),w.castShadow=!0,o.add(w);let D=new Q(new qr(.18,.025,6,12),It(9200178,.85));D.rotation.x=Math.PI/2,D.position.set(0,.89,-.28),o.add(D)}else if(i!==void 0){let _=new Q(new qt(.255,10,8),d);_.position.set(0,1.19,-.04),o.add(_);let v=new Q(new bt(.46,.49,.055,14),It(i,.85));v.position.y=1.36,v.castShadow=!0,o.add(v);let T=new Q(new Hn(.25,.42,12),It(i,.85));T.position.y=1.56,T.rotation.x=-.12,T.castShadow=!0,o.add(T)}else{let _=new Q(si(.23,3.1),d);_.position.set(0,1.28,-.04),o.add(_)}if(r){let _=new Q(new bt(.032,.042,1.75,8),so());_.position.set(.42,.88,.14),_.rotation.z=-.08,_.castShadow=!0,o.add(_);let v=new Q(new xa(.09,0),new ct({color:12056514,emissive:5756557,emissiveIntensity:.85,roughness:.2}));v.position.set(.48,1.78,.14),o.add(v)}return o.scale.setScalar(e),o}function j_(n,e){let t=new Dt,i=2.9+n%3*.65,r=new Q(V_(.28,.13,i*.58),so());r.castShadow=!0,r.receiveShadow=!0,t.add(r);let o={spring:[5017931,6400856,3898434],summer:[3043130,4162887,2382383],autumn:[12872236,13931055,4944960],winter:[3956556,5206880,7047802]}[e];return[[0,i*.66,0,1.18],[.65,i*.6,.35,.82],[-.62,i*.62,-.3,.86],[.15,i*.92,-.25,.84],[-.25,i*.82,.52,.72]].forEach(([l,c,u,d],f)=>{let h=Ei(o[(n+f)%o.length]),g=new Q(si(d,n+f*1.9),h);g.position.set(l,c,u),g.castShadow=!0,g.receiveShadow=!0,t.add(g)}),t}function $_(n,e,t,i){let r=new Dt,s=Math.min(1.18,.68+t*.08),o=e==="winter";switch(n){case"apple":{let a=so(),l=new Q(V_(.24,.12,1.65),a);l.castShadow=!0,l.receiveShadow=!0,r.add(l);for(let[f,h]of[[.4,.5],[2.5,.45],[4.6,.52]]){let g=new Q(new bt(.05,.09,.9,6),a);g.position.set(Math.cos(f)*.25,1.55,Math.sin(f)*.25),g.rotation.z=-Math.cos(f)*h,g.rotation.x=Math.sin(f)*h,g.castShadow=!0,r.add(g)}let u=Ei(e==="spring"?7257176:e==="autumn"?13731378:o?8293503:4098374);if([[0,2.35,0,.95],[.65,2.08,.32,.72],[-.62,2.12,.28,.74],[.12,2.1,-.64,.7],[.05,2.68,-.1,.62]].forEach(([f,h,g,y],m)=>{let p=new Q(si(y,m*2.3),u);p.position.set(f,h,g),p.castShadow=!0,p.receiveShadow=!0,r.add(p)}),e==="spring"||i){let h=It(e==="spring"?16770287:14235190,.35);for(let g=0;g<8;g++){let y=g/8*Math.PI*2,m=new Q(new qt(.11,8,8),h);m.position.set(Math.cos(y)*.95,1.9+g%3*.22,Math.sin(y)*.95),m.castShadow=!0,r.add(m)}}break}case"hazelnut":{let a=so();for(let u=0;u<4;u++){let d=u/4*Math.PI*2,f=new Q(new bt(.055,.09,1.35,6),a);f.position.set(Math.cos(d)*.2,.65,Math.sin(d)*.2),f.rotation.z=-Math.cos(d)*.22,f.rotation.x=Math.sin(d)*.22,f.castShadow=!0,r.add(f)}let c=Ei(e==="autumn"?13607222:o?7305319:5014850);for(let u=0;u<4;u++){let d=u/4*Math.PI*2+.3,f=new Q(si(.62,u*1.4),c);f.position.set(Math.cos(d)*.42,1.48+u%2*.22,Math.sin(d)*.42),f.castShadow=!0,r.add(f)}break}case"elderberry":{let l=Ei(e==="autumn"?11827256:o?6975076:3898690);for(let c=0;c<5;c++){let u=c/5*Math.PI*2,d=new Q(si(.42,c*2.1),l);d.position.set(Math.cos(u)*.34,.5+c%2*.24,Math.sin(u)*.34),d.castShadow=!0,r.add(d)}if(e==="spring"||i){let u=It(e==="spring"?16446930:5382768,.35);for(let d=0;d<6;d++){let f=d/6*Math.PI*2,h=new Q(new qt(.11,8,8),u);h.position.set(Math.cos(f)*.54,.72,Math.sin(f)*.54),r.add(h)}}break}case"comfrey":{let a=Ei(o?7304538:4753986);for(let l=0;l<8;l++){let c=l/8*Math.PI*2,u=new Q(new Hn(.18,.72,6),a);u.position.set(Math.cos(c)*.24,.22,Math.sin(c)*.24),u.rotation.z=-Math.cos(c)*.92,u.rotation.x=Math.sin(c)*.92,u.castShadow=!0,r.add(u)}if(!o)for(let l=0;l<3;l++){let c=new Q(new qt(.08,8,8),It(9464770,.5));c.position.set(Math.cos(l*2.1)*.14,.5+l*.05,Math.sin(l*2.1)*.14),r.add(c)}break}case"lavender":{let a=new Q(si(.32,4.2),Ei(6260075));if(a.position.y=.22,a.scale.y=.72,a.castShadow=!0,r.add(a),!o){let l=It(9465312,.55);for(let c=0;c<9;c++){let u=c/9*Math.PI*2,d=.14+c%2*.1,f=new Q(new Hn(.045,.48,6),l);f.position.set(Math.cos(u)*d,.48,Math.sin(u)*d),f.rotation.z=-Math.cos(u)*.22,f.rotation.x=Math.sin(u)*.22,r.add(f)}}break}case"clover":{let a=Ei(o?6651230:6073680);for(let l=0;l<9;l++){let c=l/9*Math.PI*2,u=.42+l%3*.24,d=new Q(si(.24,l*1.1),a);if(d.position.set(Math.cos(c)*u,.08,Math.sin(c)*u),d.scale.y=.36,r.add(d),!o&&l%2===0){let f=new Q(new qt(.055,7,7),It(16316656,.6));f.position.set(Math.cos(c)*u,.19,Math.sin(c)*u),r.add(f)}}break}case"wild_garlic":{let a=Ei(o?7240546:4496202);for(let l=0;l<8;l++){let c=l/8*Math.PI*2,u=new Q(new Hn(.11,.5,5),a);u.position.set(Math.cos(c)*.26,.2,Math.sin(c)*.26),u.rotation.z=-Math.cos(c)*.48,u.rotation.x=Math.sin(c)*.48,r.add(u)}if(e==="spring")for(let l=0;l<3;l++){let c=new Q(new qt(.075,8,8),It(16777215,.4));c.position.set(Math.cos(l*2.1)*.16,.46,Math.sin(l*2.1)*.16),r.add(c)}break}case"runner_bean":{let a=new Q(new bt(.04,.055,2,7),so());a.position.y=1,a.castShadow=!0,r.add(a);let l=Ei(o?8091740:4887619);for(let c=0;c<8;c++){let u=.28+c*.22,d=c*1.15,f=new Q(si(.14,c),l);if(f.position.set(Math.cos(d)*.16,u,Math.sin(d)*.16),r.add(f),!o&&c%2===1){let h=new Q(new qt(.065,7,7),It(15025477,.45));h.position.set(Math.cos(d+.5)*.22,u+.05,Math.sin(d+.5)*.22),r.add(h)}}break}}return r.scale.setScalar(s),r}function q_(n){let e=Mi(),t=new Q(si(.55+n%3*.18,n*2.7),new ct({map:e.stoneMap,bumpMap:e.stoneBump,bumpScale:.1,roughness:.9}));return t.scale.set(1.2,.65,1),t.castShadow=!0,t.receiveShadow=!0,t}function X_(n,e){let t=new Dt,i=650,r=new Hn(.055,.36,3);r.translate(0,.18,0);let s=e==="autumn"?10063940:e==="winter"?9282456:5674568,o=new ct({color:s,roughness:.85}),a=new Ws(r,o,i),l=new Mn,c=new Ue,u=0,d=0;for(;u<i&&d<i*5;){d++;let f=d*2.399963%(Math.PI*2),h=3.2+Math.sqrt(d%400/400)*14.5,g=Math.cos(f)*h,y=Math.sin(f)*h;if(y>7.4&&y<11.4||n.some(p=>Math.hypot(g-p.x,y-p.z)<p.radius+.5))continue;l.position.set(g,0,y),l.rotation.set(Math.sin(d)*.18,d*1.7%(Math.PI*2),Math.cos(d)*.18);let m=.75+d*17%10*.08;l.scale.set(m,m,m),l.updateMatrix(),a.setMatrixAt(u,l.matrix),c.setHex(s).offsetHSL(0,0,(d*13%10-5)*.015),a.setColorAt(u,c),u++}if(a.count=u,a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0),t.add(a),e==="spring"||e==="summer"){let h=new qt(.065,6,6),g=new ct({roughness:.5}),y=new Ws(h,g,90),m=[16774840,16777215,16762070,12113151],p=0;for(let x=0;x<270&&p<90;x++){let _=(x*2.399963+1.1)%(Math.PI*2),v=4.2+x*37%100*.12,T=Math.cos(_)*v,w=Math.sin(_)*v;w>7.4&&w<11.4||n.some(D=>Math.hypot(T-D.x,w-D.z)<D.radius+.5)||(l.position.set(T,.24,w),l.rotation.set(0,0,0),l.scale.setScalar(1),l.updateMatrix(),y.setMatrixAt(p,l.matrix),y.setColorAt(p,c.setHex(m[p%m.length])),p++)}y.count=p,y.instanceMatrix.needsUpdate=!0,y.instanceColor&&(y.instanceColor.needsUpdate=!0),t.add(y)}return t}var Ku=class{sim=new Xu;container;callbacks;scene=new fa;camera;renderer;clock=new Ta;rafId=0;sunLight;fillLight;hemiLight;groundMesh;hearthGroup;playerMesh;toddlerMeshes=[];elderMeshes=new Map;plotPlantsGroup=new Dt;perimeterGroup=new Dt;meadowGroup=new Dt;particlePoints;forestSense=new Yu;plantPositions=new Map;activeLens="off";keys=new Set;moveTarget=null;clickMarker;raycaster=new Ca;pointer=new oe;cameraDistance=16.5;lastNearbyKey="";chatterTimer=0;disposed=!1;constructor(e,t){this.container=e,this.callbacks=t;let i=e.clientWidth||window.innerWidth,r=e.clientHeight||window.innerHeight;this.camera=new Zt(40,i/r,.1,180),this.camera.position.set(0,13.5,14.5),this.renderer=new Wu({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(i,r),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Yc,this.renderer.toneMapping=iu,this.renderer.toneMappingExposure=1.12,e.appendChild(this.renderer.domElement),this.buildLights(),this.buildEnvironment(),this.buildVillageAndCharacters(),this.rebuildPlantsAndPerimeter(),this.scene.add(this.plotPlantsGroup),this.scene.add(this.perimeterGroup),this.scene.add(this.meadowGroup),this.scene.add(this.forestSense.group),this.buildParticles(),this.applySeasonAtmosphere(this.sim.season),this.bindEvents(),this.emitSnapshot(),this.loop()}buildLights(){this.hemiLight=new ba(16774876,3101751,.95),this.scene.add(this.hemiLight),this.sunLight=new Zs(16773320,1.85),this.sunLight.position.set(15,24,13),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=2048,this.sunLight.shadow.mapSize.height=2048,this.sunLight.shadow.camera.near=2,this.sunLight.shadow.camera.far=68;let e=22;this.sunLight.shadow.camera.left=-e,this.sunLight.shadow.camera.right=e,this.sunLight.shadow.camera.top=e,this.sunLight.shadow.camera.bottom=-e,this.sunLight.shadow.bias=-4e-4,this.scene.add(this.sunLight),this.fillLight=new Zs(10343664,.45),this.fillLight.position.set(-16,10,-14),this.scene.add(this.fillLight)}buildEnvironment(){let e=Mi(),t=new bt(24.5,22.5,1.6,56),i=new ct({map:e.grassMap,bumpMap:e.grassBump,bumpScale:.06,roughness:.92,metalness:.02});this.groundMesh=new Q(t,i),this.groundMesh.position.y=-.8,this.groundMesh.receiveShadow=!0,this.scene.add(this.groundMesh);let r=[new I(-18,.025,9.6),new I(-10,.025,8.9),new I(-3.5,.025,9.5),new I(3.5,.025,9),new I(12,.025,10.1),new I(19,.025,9.2)],s=new mr(r),o=new Gi(s,56,1.38,8,!1);o.scale(1,.07,1);let a=new ct({map:e.waterMap,roughness:.16,metalness:.22,transparent:!0,opacity:.92}),l=new Q(o,a);l.receiveShadow=!0,this.scene.add(l);let c=G_();c.position.set(1.2,0,9.25),c.rotation.y=.08,this.scene.add(c),[[-12.2,7.8],[-7.8,10.4],[-3.4,8.1],[4.5,10.3],[8.6,8.2],[12.5,11.2]].forEach(([y,m],p)=>{let x=q_(p+1);x.position.set(y,.16,m),this.scene.add(x)});let d=new ct({map:e.pathMap,roughness:.95}),f=new Q(new jr(4.1,28),d);f.rotation.x=-Math.PI/2,f.position.set(.3,.018,-.2),f.receiveShadow=!0,this.scene.add(f);let h=new ct({map:e.soilMap,bumpMap:e.soilBump,bumpScale:.08,roughness:.96}),g=new ct({map:e.stoneMap,bumpMap:e.stoneBump,bumpScale:.06,roughness:.9});for(let y of this.sim.plots){let m=new Q(new bt(y.radius,y.radius+.3,.15,24),h);m.position.set(y.x,.04,y.z),m.receiveShadow=!0,m.userData={plotId:y.id},this.scene.add(m);let p=16;for(let x=0;x<p;x++){let _=x/p*Math.PI*2,v=new Q(new va(.18,1),g);v.position.set(y.x+Math.cos(_)*(y.radius+.16),.07,y.z+Math.sin(_)*(y.radius+.16)),v.scale.set(1.2,.55,.9),v.rotation.y=_,v.receiveShadow=!0,this.scene.add(v)}}this.clickMarker=new Q(new $r(.24,.38,24),new Dn({color:16770180,side:yn,transparent:!0,opacity:.9})),this.clickMarker.rotation.x=-Math.PI/2,this.clickMarker.position.y=.07,this.clickMarker.visible=!1,this.scene.add(this.clickMarker)}buildVillageAndCharacters(){let e=[[-2.4,-6,.42],[4.2,-6.4,-.52],[9.6,.8,-1.55]];for(let[i,r,s]of e){let o=z_();o.position.set(i,0,r),o.rotation.y=s,this.scene.add(o)}this.hearthGroup=W_(),this.hearthGroup.position.set(.5,0,-.5),this.scene.add(this.hearthGroup),this.playerMesh=Ju({scale:.86,tunicColor:3048772,isChild:!0}),this.playerMesh.position.set(0,0,2.3),this.scene.add(this.playerMesh);for(let i of rs){let r=Ju({scale:1.04,tunicColor:i.cloakColor,hatColor:i.hatColor,hasStaff:!0});r.position.set(i.x,0,i.z),r.lookAt(0,0,0),r.userData={elderId:i.id},this.elderMeshes.set(i.id,r),this.scene.add(r)}let t=[{x:2.1,z:1.3,color:14256700},{x:2.85,z:.6,color:12737390}];for(let i of t){let r=Ju({scale:.58,tunicColor:i.color});r.position.set(i.x,0,i.z),r.userData={isToddler:!0},this.toddlerMeshes.push(r),this.scene.add(r)}}buildParticles(){let t=new Float32Array(360);for(let s=0;s<120;s++)t[s*3]=(Math.random()-.5)*32,t[s*3+1]=.5+Math.random()*4.8,t[s*3+2]=(Math.random()-.5)*32;let i=new Vt;i.setAttribute("position",new ln(t,3));let r=new $s({color:16774064,size:.16,transparent:!0,opacity:.78});this.particlePoints=new pa(i,r),this.scene.add(this.particlePoints)}rebuildPlantsAndPerimeter(){this.disposeGroup(this.plotPlantsGroup),this.disposeGroup(this.perimeterGroup),this.disposeGroup(this.meadowGroup),this.plantPositions.clear();for(let t=0;t<32;t++){let i=t/32*Math.PI*2,r=16.4+t%3*1.85,s=j_(t,this.sim.season);s.position.set(Math.cos(i)*r,0,Math.sin(i)*r),s.rotation.y=t*.7,this.perimeterGroup.add(s)}let e=X_(this.sim.plots,this.sim.season);this.meadowGroup.add(e);for(let t of this.sim.plots){let i=new Set(this.sim.getRipePlants(t.id).map(o=>o.uid)),r=t.plants.filter(o=>{let a=wt[o.speciesId].layer;return a!=="canopy"&&a!=="subcanopy"}),s=0;for(let o of t.plants){let a=wt[o.speciesId],l=$_(o.speciesId,this.sim.season,o.ageSeasons,i.has(o.uid)),c=t.x,u=t.z;if(a.layer==="canopy")c=t.x,u=t.z;else if(a.layer==="subcanopy")c=t.x+.55,u=t.z-.45;else{let d=s/Math.max(1,r.length)*Math.PI*2+.5,f=a.layer==="groundcover"?1:1.48;c=t.x+Math.cos(d)*f,u=t.z+Math.sin(d)*f,s++}l.position.set(c,.09,u),l.userData={swaySeed:c*.7+u*.4},this.plotPlantsGroup.add(l),this.plantPositions.set(`${t.id}:${o.speciesId}`,new I(c,.12,u))}}this.forestSense.rebuild(this.activeLens,this.sim.plots,this.sim.synergies,this.plantPositions)}applySeasonAtmosphere(e){let i={spring:{sky:12575695,groundTint:16777215,sun:16774095,sunIntensity:1.8,particle:16774064},summer:{sky:10934506,groundTint:15792872,sun:16773056,sunIntensity:1.95,particle:16769126},autumn:{sky:15123350,groundTint:14600330,sun:16762498,sunIntensity:1.6,particle:16032353},winter:{sky:13360104,groundTint:14280931,sun:14938367,sunIntensity:1.3,particle:16777215}}[e];this.scene.background=new Ue(i.sky),this.scene.fog=new da(i.sky,.0155),this.groundMesh.material.color.setHex(i.groundTint),this.sunLight.color.setHex(i.sun),this.sunLight.intensity=i.sunIntensity,this.particlePoints&&this.particlePoints.material.color.setHex(i.particle)}setForestSense(e){this.activeLens=e,this.forestSense.rebuild(this.activeLens,this.sim.plots,this.sim.synergies,this.plantPositions)}plantInPlot(e,t){let i=this.sim.plantSpecies(e,t);return i.ok&&(this.rebuildPlantsAndPerimeter(),this.emitSnapshot()),i}foragePlot(e){let t=this.sim.foragePlot(e);return t.ok&&(this.rebuildPlantsAndPerimeter(),this.emitSnapshot()),t}advanceSeason(){this.sim.advanceSeason(),this.applySeasonAtmosphere(this.sim.season),this.rebuildPlantsAndPerimeter(),this.emitSnapshot()}setToddlerWalk(e){this.sim.toddlerWalkActive=e,e?(this.sim.quests.toddlerWalkCount+=1,this.sim.toddlerChatter='Pip & Milo: "Yay! Lead the way into the forest!"',this.sim.toastMessage="Pip & Milo are following you! Walk near plants to teach them."):(this.sim.toddlerChatter=null,this.sim.toastMessage="Pip & Milo headed back to play by the village hearth."),this.emitSnapshot()}triggerNearbyInteraction(){let e=this.findNearbyTarget();e&&(e.type==="elder"?this.callbacks.onInteractElder(e.id):e.type==="plot"?this.callbacks.onInteractPlot(e.id):e.type==="toddler"&&this.callbacks.onInteractToddlers())}findNearbyTarget(){let e=this.playerMesh.position;for(let t of rs)if(Math.hypot(e.x-t.x,e.z-t.z)<2.6)return{type:"elder",id:t.id,label:`Talk to ${t.name}`};for(let t of this.toddlerMeshes)if(Math.hypot(e.x-t.position.x,e.z-t.position.z)<2.3)return{type:"toddler",id:"toddlers",label:this.sim.toddlerWalkActive?"Chat with Pip & Milo":"Invite Pip & Milo on a Walk"};for(let t of this.sim.plots)if(Math.hypot(e.x-t.x,e.z-t.z)<t.radius+1.4)return{type:"plot",id:t.id,label:`Tend ${t.label}`};return null}emitSnapshot(){this.callbacks.onSnapshot(this.sim.getSnapshot(this.findNearbyTarget()))}onKeyDown=e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;let t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(t)?(this.keys.add(t),this.moveTarget=null,this.clickMarker.visible=!1):(t==="e"||t===" ")&&(e.preventDefault(),this.triggerNearbyInteraction())};onKeyUp=e=>{this.keys.delete(e.key.toLowerCase())};onPointerDown=e=>{if(e.button!==0)return;let t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);let i=this.raycaster.intersectObjects(Array.from(this.elderMeshes.values()),!0);if(i.length>0){let o=i[0].object;for(;o&&!o.userData.elderId;)o=o.parent;if(o?.userData.elderId){this.callbacks.onInteractElder(o.userData.elderId);return}}if(this.raycaster.intersectObjects(this.toddlerMeshes,!0).length>0){this.callbacks.onInteractToddlers();return}let s=this.raycaster.intersectObject(this.groundMesh);if(s.length>0){let o=s[0].point;if(Math.hypot(o.x,o.z)<15.5){this.moveTarget=new I(o.x,0,o.z),this.clickMarker.position.set(o.x,.07,o.z),this.clickMarker.visible=!0;for(let a of this.sim.plots)Math.hypot(o.x-a.x,o.z-a.z)<a.radius+.4&&Math.hypot(this.playerMesh.position.x-a.x,this.playerMesh.position.z-a.z)<a.radius+2.2&&this.callbacks.onInteractPlot(a.id)}}};onWheel=e=>{this.cameraDistance=Math.max(9.5,Math.min(25,this.cameraDistance+e.deltaY*.01))};onResize=()=>{if(!this.container)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("resize",this.onResize),this.renderer.domElement.addEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.addEventListener("wheel",this.onWheel,{passive:!0})}loop=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.updatePlayer(e,t),this.updateToddlers(e,t),this.animateWorld(e,t);let i=new I(this.playerMesh.position.x,this.cameraDistance*.76,this.playerMesh.position.z+this.cameraDistance*.85);this.camera.position.lerp(i,1-Math.exp(-5*e)),this.camera.lookAt(this.playerMesh.position.x,.55,this.playerMesh.position.z-.5),this.renderer.render(this.scene,this.camera)};animateCharacterWalk(e,t,i,r=0){let s=e.getObjectByName("arm_left"),o=e.getObjectByName("arm_right");if(t){let a=Math.sin(i*12+r)*.55;s&&(s.rotation.x=a),o&&(o.rotation.x=-a),e.position.y=Math.abs(Math.sin(i*12+r))*.13}else s&&(s.rotation.x=Fa.lerp(s.rotation.x,0,.2)),o&&(o.rotation.x=Fa.lerp(o.rotation.x,0,.2)),e.position.y=Fa.lerp(e.position.y,0,.2)}updatePlayer(e,t){let r=0,s=0;if((this.keys.has("w")||this.keys.has("arrowup"))&&(s-=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(s+=1),(this.keys.has("a")||this.keys.has("arrowleft"))&&(r-=1),(this.keys.has("d")||this.keys.has("arrowright"))&&(r+=1),r!==0||s!==0){let c=Math.hypot(r,s);r/=c,s/=c}else if(this.moveTarget){let c=this.moveTarget.x-this.playerMesh.position.x,u=this.moveTarget.z-this.playerMesh.position.z,d=Math.hypot(c,u);d<.25?(this.moveTarget=null,this.clickMarker.visible=!1):(r=c/d,s=u/d)}let o=r!==0||s!==0;if(o){let c=this.playerMesh.position.x+r*6.2*e,u=this.playerMesh.position.z+s*6.2*e;Math.hypot(c,u)<15.2&&(this.playerMesh.position.x=c,this.playerMesh.position.z=u),this.playerMesh.rotation.y=Math.atan2(r,s)}this.animateCharacterWalk(this.playerMesh,o,t);let a=this.findNearbyTarget(),l=a?`${a.type}:${a.id}:${a.label}`:"";l!==this.lastNearbyKey&&(this.lastNearbyKey=l,this.emitSnapshot())}updateToddlers(e,t){let i=[new I(2.1,0,1.3),new I(2.85,0,.6)];if(this.toddlerMeshes.forEach((r,s)=>{let o=this.sim.toddlerWalkActive?s===0?this.playerMesh.position:this.toddlerMeshes[0].position:i[s],a=this.sim.toddlerWalkActive?1.35:.2,l=o.x-r.position.x,c=o.z-r.position.z,u=Math.hypot(l,c),d=u>a;d&&(r.position.x+=l/u*4.6*e,r.position.z+=c/u*4.6*e,r.rotation.y=Math.atan2(l,c)),this.animateCharacterWalk(r,d,t,s*1.4)}),this.sim.toddlerWalkActive&&(this.chatterTimer+=e,this.chatterTimer>6.5)){this.chatterTimer=0;let r=this.findNearbyTarget();if(r?.type==="plot"){let o=this.sim.plots.find(a=>a.id===r.id);if(o&&o.plants.length>0){let a=wt[o.plants[o.plants.length-1].speciesId];this.sim.toddlerChatter=`Pip: "${a.toddlerQuestion}" \u2014 You: "${a.toddlerAnswer}"`,this.emitSnapshot();return}}let s=dm[Math.floor(Math.random()*dm.length)];this.sim.toddlerChatter=s,this.emitSnapshot()}}animateWorld(e,t){let i=Mi();i.waterMap.offset.x-=e*.22;let r=this.hearthGroup?.getObjectByName("hearth_flame");r&&(r.scale.y=.92+Math.sin(t*11)*.14,r.scale.x=.95+Math.cos(t*9)*.08);let s=this.hearthGroup?.getObjectByName("hearth_light");s&&(s.intensity=3+Math.sin(t*10)*.4);for(let o of this.plotPlantsGroup.children){let a=o.userData.swaySeed||0;o.rotation.z=Math.sin(t*1.4+a)*.025}this.particlePoints&&(this.particlePoints.rotation.y=t*.022,this.particlePoints.position.y=Math.sin(t*.7)*.25),this.forestSense.animate(t)}disposeGroup(e){for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.traverse(i=>{i.geometry&&i.geometry.dispose();let r=i.material;r&&(Array.isArray(r)?r.forEach(s=>s.dispose()):r.dispose())})}}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("resize",this.onResize),this.renderer.domElement.removeEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.removeEventListener("wheel",this.onWheel),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}};var Gn=class n{engine=null;snapshot=nr(null);activeLens=nr("off");activeDialogue=nr(null);selectedPlotId=nr(null);journalOpen=nr(!1);showWelcome=nr(!0);feedbackBanner=nr(null);selectedPlot=ws(()=>{let e=this.selectedPlotId(),t=this.snapshot();return!e||!t?null:t.plots.find(i=>i.id===e)??null});completedQuestCount=ws(()=>{let e=this.snapshot()?.quests;return e?(e.rowanGuildComplete?1:0)+(e.marenHarvestComplete?1:0)+(e.taroShadeComplete?1:0):0});toastTimer=null;mountEngine(e){this.engine||(this.engine=new Ku(e,{onSnapshot:t=>{this.snapshot.set(t),t.toastMessage&&(this.showToast(t.toastMessage),this.engine&&(this.engine.sim.toastMessage=null))},onInteractElder:t=>this.openElderDialogue(t),onInteractPlot:t=>{this.activeDialogue.set(null),this.journalOpen.set(!1),this.selectedPlotId.set(t)},onInteractToddlers:()=>this.openToddlerDialogue()}))}destroyEngine(){this.engine?.dispose(),this.engine=null}dismissWelcome(){this.showWelcome.set(!1)}setForestSense(e){this.activeLens.set(e),this.engine?.setForestSense(e)}cycleForestSense(){let e=["off","synergies","sunlight","nitrogen","moisture"],t=e.indexOf(this.activeLens());this.setForestSense(e[(t+1)%e.length])}advanceSeason(){this.engine?.advanceSeason()}triggerNearby(){this.engine?.triggerNearbyInteraction()}plantSpecies(e,t){let i=this.engine?.plantInPlot(e,t);i&&!i.ok&&this.showToast(i.message)}foragePlot(e){let t=this.engine?.foragePlot(e);t&&!t.ok&&this.showToast(t.message)}toggleToddlerWalk(e){this.engine?.setToddlerWalk(e),this.activeDialogue.set(null)}closePanels(){this.activeDialogue.set(null),this.selectedPlotId.set(null),this.journalOpen.set(!1)}toggleJournal(){let e=!this.journalOpen();this.closePanels(),this.journalOpen.set(e)}openElderDialogue(e){let t=rs.find(s=>s.id===e),i=this.snapshot();if(!t||!i)return;let r=e==="rowan"&&i.quests.rowanGuildComplete||e==="maren"&&i.quests.marenHarvestComplete||e==="taro"&&i.quests.taroShadeComplete;this.selectedPlotId.set(null),this.journalOpen.set(!1),this.activeDialogue.set({speakerName:t.name,speakerTitle:t.title,lines:r?t.completedLines:t.introLines,wisdomQuote:t.wisdomQuote,questHint:`${t.questTitle}: ${t.questObjective}`,isComplete:r,actionType:"none"})}openToddlerDialogue(){let e=this.snapshot()?.toddlerWalkActive??!1;this.selectedPlotId.set(null),this.journalOpen.set(!1),this.activeDialogue.set({speakerName:"Pip & Milo",speakerTitle:"Curious Village Toddlers",lines:e?['Pip: "We love exploring the food forest with you! Look at all the leaves and bugs!"','Milo: "Should we keep walking, or head back to the warm hearth?"']:['Pip: "Hey! The Elders say you are learning the secrets of the food forest!"','Milo: "Can you take us on a little foraging walk and show us the trees and berries?"'],actionLabel:e?"Return Pip & Milo to Hearth":"Lead Pip & Milo on a Forest Walk",actionType:e?"end-walk":"start-walk"})}showToast(e){this.feedbackBanner.set(e),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.feedbackBanner.set(null),4200)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Ct({token:n,factory:n.\u0275fac,providedIn:"root"})};var DA=(n,e)=>e.id;function IA(n,e){if(n&1){let t=hn();te(0,"button",22),jt("click",function(){let r=rn(t).$implicit,s=nt(2);return sn(s.state.setForestSense(r.id))}),ie(1),K()}if(n&2){let t=e.$implicit,i=nt(2);ir(i.state.activeLens()===t.id?"bg-[#6ac9a2] text-[#112418] font-semibold":"text-[#e7dec8]/85 hover:bg-white/10"),pe(),Et(" ",t.label," ")}}function AA(n,e){if(n&1){let t=hn();te(0,"div",0)(1,"div",1)(2,"div")(3,"div",2),ie(4," Lost Gardens "),K(),te(5,"div",3),ie(6),te(7,"span",4),ie(8),K()()(),rr(9,"div",5),te(10,"div",6)(11,"div",7)(12,"div",8),ie(13,"Vitality"),K(),te(14,"div",9),ie(15),K()(),te(16,"div",10)(17,"div",8),ie(18,"Basket"),K(),te(19,"div",11),ie(20),K()(),te(21,"div",12)(22,"div",8),ie(23,"Village"),K(),te(24,"div",13),ie(25),K()(),te(26,"div",14)(27,"div",8),ie(28,"Lessons"),K(),te(29,"div",15),ie(30),K()()()(),te(31,"div",16)(32,"div",17)(33,"span",18),ie(34," Forest Sense "),K(),Fn(35,IA,2,3,"button",19,DA),K(),te(37,"button",20),jt("click",function(){rn(t);let r=nt();return sn(r.state.advanceSeason())}),ie(38," Next Season \u2192 "),K(),te(39,"button",21),jt("click",function(){rn(t);let r=nt();return sn(r.state.toggleJournal())}),ie(40," Field Journal "),K()()()}if(n&2){let t=e,i=nt();pe(6),Et(" Year ",t.year," \xB7 "),pe(2),Mt(t.season),pe(7),Et("",t.forestVitality,"%"),pe(5),Mt(t.villageBasket),pe(5),Et("",t.carryingCapacity," kin"),pe(5),Et("",i.state.completedQuestCount(),"/3"),pe(5),On(i.lenses)}}var Qu=class n{state=Ge(Gn);lenses=[{id:"off",label:"Off"},{id:"synergies",label:"Guilds"},{id:"sunlight",label:"Sun"},{id:"nitrogen",label:"Nitrogen"},{id:"moisture",label:"Moisture"}];static \u0275fac=function(t){return new(t||n)};static \u0275cmp=di({type:n,selectors:[["app-hud-bar"]],decls:1,vars:1,consts:[[1,"pointer-events-none","fixed","top-0","left-0","right-0","z-20","p-3","sm:p-4","flex","flex-wrap","items-start","justify-between","gap-3"],[1,"pointer-events-auto","hud-pill","px-4","py-2.5","flex","flex-wrap","items-center","gap-4"],[1,"font-display","font-bold","text-base","tracking-tight","text-[#f6f1e7]","leading-none"],[1,"font-mono","text-[11px]","text-[#a9d5b2]","mt-1"],[1,"capitalize"],[1,"h-7","w-px","bg-white/15","hidden","sm:block"],[1,"flex","items-center","gap-4","text-xs"],["title","Overall ecological health and guild synergy"],[1,"text-[#c8d8c5]","text-[10px]","uppercase","tracking-wider"],[1,"font-mono","font-medium","text-sm","text-[#8ce09d]"],["title","Food gathered mindfully for the village hearth"],[1,"font-mono","font-medium","text-sm","text-[#f4c97a]"],["title","Villagers sustained in balance by current forest diversity"],[1,"font-mono","font-medium","text-sm","text-[#f6f1e7]"],["title","Elder mentorship lessons completed"],[1,"font-mono","font-medium","text-sm","text-[#9bd4f5]"],[1,"pointer-events-auto","flex","flex-wrap","items-center","gap-2"],["role","group","aria-label","Forest Sense Lenses",1,"hud-pill","p-1","flex","items-center","gap-1"],[1,"px-2","text-[10px]","font-mono","uppercase","tracking-wider","text-[#a9d5b2]","hidden","md:inline"],["type","button",1,"px-2.5","py-1.5","rounded-lg","text-xs","font-medium","transition-colors",3,"class"],["type","button","title","Advance to the next season to watch plants grow and fruit",1,"hud-pill","px-3.5","py-2","text-xs","font-semibold","text-[#f4c97a]","hover:bg-[#2a3f30]","transition-colors",3,"click"],["type","button",1,"hud-pill","px-3.5","py-2","text-xs","font-semibold","text-[#f6f1e7]","hover:bg-[#2a3f30]","transition-colors",3,"click"],["type","button",1,"px-2.5","py-1.5","rounded-lg","text-xs","font-medium","transition-colors",3,"click"]],template:function(t,i){if(t&1&&Yt(0,AA,41,6,"div",0),t&2){let r;Lt((r=i.state.snapshot())?0:-1,r)}},dependencies:[kn],encapsulation:2})};function RA(n,e){if(n&1&&(te(0,"p"),ie(1),K()),n&2){let t=e.$implicit;pe(),Mt(t)}}function NA(n,e){if(n&1&&(te(0,"div",10)(1,"span",11),ie(2),K(),ie(3),K()),n&2){let t=nt();ir(t.isComplete?"bg-[#e2f2e5] border-[#9fd1aa] text-[#1f512b]":"bg-[#efe6d4] border-[#d6c6a8] text-[#554229]"),pe(2),Mt(t.isComplete?"Lesson Complete \u2713 \u2014 ":"Elder Lesson: "),pe(),Et(" ",t.questHint," ")}}function PA(n,e){if(n&1&&(te(0,"blockquote",8),ie(1),K()),n&2){let t=nt();pe(),Et(" \u201C",t.wisdomQuote,"\u201D ")}}function LA(n,e){if(n&1){let t=hn();te(0,"div",9)(1,"button",12),jt("click",function(){rn(t);let r=nt(),s=nt();return sn(s.state.toggleToddlerWalk(r.actionType==="start-walk"))}),ie(2),K()()}if(n&2){let t=nt();pe(2),Et(" ",t.actionLabel," ")}}function FA(n,e){if(n&1){let t=hn();te(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"h2",3),ie(5),K(),te(6,"p",4),ie(7),K()(),te(8,"button",5),jt("click",function(){rn(t);let r=nt();return sn(r.state.closePanels())}),ie(9," Close "),K()(),te(10,"div",6),Fn(11,RA,2,1,"p",null,Cv),K(),Yt(13,NA,4,4,"div",7)(14,PA,2,1,"blockquote",8)(15,LA,3,1,"div",9),K()()}if(n&2){let t=e;pe(5),Mt(t.speakerName),pe(2),Mt(t.speakerTitle),pe(4),On(t.lines),pe(2),Lt(t.questHint?13:-1),pe(),Lt(t.wisdomQuote?14:-1),pe(),Lt(t.actionType==="start-walk"||t.actionType==="end-walk"?15:-1)}}var td=class n{state=Ge(Gn);static \u0275fac=function(t){return new(t||n)};static \u0275cmp=di({type:n,selectors:[["app-dialogue-box"]],decls:1,vars:1,consts:[[1,"fixed","inset-x-0","bottom-5","z-30","flex","justify-center","px-4","pointer-events-none"],[1,"pointer-events-auto","parchment-panel","max-w-xl","w-full","p-5","sm:p-6"],[1,"flex","items-start","justify-between","gap-4"],[1,"font-display","text-xl","font-bold","text-[#22442c]"],[1,"font-mono","text-xs","text-[#6b5a45]"],["type","button",1,"text-xs","font-medium","px-2.5","py-1","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-[#2c241b]","transition-colors",3,"click"],[1,"mt-3.5","space-y-2.5","text-sm","leading-relaxed","text-[#362c22]"],[1,"mt-4","px-3.5","py-2.5","rounded-xl","text-xs","border",3,"class"],[1,"mt-3","pt-3","border-t","border-[#e0d4be]","italic","text-xs","text-[#5d4f3d]"],[1,"mt-4","flex","justify-end"],[1,"mt-4","px-3.5","py-2.5","rounded-xl","text-xs","border"],[1,"font-semibold"],["type","button",1,"px-4","py-2","rounded-xl","bg-[#22442c]","text-[#f6f1e7]","text-xs","font-semibold","hover:bg-[#2e5a3b]","transition-colors",3,"click"]],template:function(t,i){if(t&1&&Yt(0,FA,16,5,"div",0),t&2){let r;Lt((r=i.state.activeDialogue())?0:-1,r)}},dependencies:[kn],encapsulation:2})};var OA=(n,e)=>e.id,kA=(n,e)=>e.uid,UA=(n,e)=>e.label;function BA(n,e){if(n&1){let t=hn();te(0,"button",21),jt("click",function(){rn(t);let r=nt(),s=nt();return sn(s.state.foragePlot(r.id))}),ie(1," Honorable Harvest "),K()}}function HA(n,e){n&1&&(te(0,"p",15),ie(1,"Open soil waiting for its first guild members."),K())}function VA(n,e){if(n&1&&(te(0,"span",22),rr(1,"span",23),te(2,"span",24),ie(3),K(),te(4,"span",25),ie(5),K()()),n&2){let t=e.$implicit,i=nt(3);pe(),Ah("background-color",i.speciesMap[t.speciesId].accentColor),pe(2),Mt(i.speciesMap[t.speciesId].name),pe(2),Et("",t.health,"%")}}function zA(n,e){if(n&1&&(te(0,"div",16),Fn(1,VA,6,4,"span",22,kA),K()),n&2){let t=nt();pe(),On(t.plants)}}function GA(n,e){if(n&1&&(te(0,"p",27),ie(1),K()),n&2){let t=e.$implicit;pe(),Et("\u2022 ",t.label,"")}}function WA(n,e){if(n&1&&(te(0,"div",17)(1,"div",26),ie(2," Active Guild Synergies "),K(),Fn(3,GA,2,1,"p",27,UA),K()),n&2){let t=nt(2);pe(3),On(t.plotSynergies())}}function jA(n,e){if(n&1){let t=hn();Oo(0),te(1,"button",28),jt("click",function(){let r=rn(t).$implicit,s=nt(),o=nt();return sn(o.state.plantSpecies(s.id,r.id))}),te(2,"div",29)(3,"span",30),ie(4),K(),te(5,"span",31),ie(6),K()(),te(7,"p",32),ie(8),K(),te(9,"p",33),ie(10),K()()}if(n&2){let t=e.$implicit,i=nt(),r=nt(),s=r.isPlanted(i,t.id);pe(),ir(s?"bg-[#ebe3d3]/60 border-[#ded3be] opacity-55 cursor-not-allowed":"bg-white/80 border-[#d6c9b2] hover:border-[#3f6a45] hover:bg-white"),Ih("disabled",s),pe(3),Mt(t.name),pe(2),Fo(" L",t.layerOrder," \xB7 ",r.layerMeta[t.layer].label," "),pe(2),Mt(t.shortTip),pe(2),Et(" ",r.getSuitabilityHint(i,t)," ")}}function $A(n,e){if(n&1){let t=hn();te(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"p",3),ie(5," Garden Patch "),K(),te(6,"h2",4),ie(7),K()(),te(8,"button",5),jt("click",function(){rn(t);let r=nt();return sn(r.state.closePanels())}),ie(9," Close "),K()(),te(10,"div",6)(11,"div",7)(12,"div",8),ie(13,"Sunlight"),K(),te(14,"div",9),ie(15),K()(),te(16,"div",7)(17,"div",8),ie(18,"Nitrogen"),K(),te(19,"div",10),ie(20),K()(),te(21,"div",7)(22,"div",8),ie(23,"Moisture"),K(),te(24,"div",11),ie(25),K()()(),te(26,"div")(27,"div",12)(28,"h3",13),ie(29),K(),Yt(30,BA,2,0,"button",14),K(),Yt(31,HA,2,0,"p",15)(32,zA,3,0,"div",16),K(),Yt(33,WA,5,0,"div",17),te(34,"div")(35,"h3",18),ie(36," Plant a Guild Neighbor "),K(),te(37,"div",19),Fn(38,jA,11,8,"button",20,OA),K()()()()}if(n&2){let t=e,i=nt();pe(7),Mt(t.label),pe(8),Et("",t.sunlight,"%"),pe(5),Et("",t.nitrogen,"%"),pe(5),Et("",t.moisture,"%"),pe(4),Et(" Growing Here (",t.plants.length,") "),pe(),Lt(i.hasRipePlants()?30:-1),pe(),Lt(t.plants.length===0?31:32),pe(2),Lt(i.plotSynergies().length>0?33:-1),pe(5),On(i.speciesList)}}var nd=class n{state=Ge(Gn);speciesList=Ua;speciesMap=wt;layerMeta=qu;hasRipePlants=ws(()=>{let e=this.state.selectedPlot(),t=this.state.snapshot()?.season;return!e||!t?!1:e.plants.some(i=>wt[i.speciesId].harvestSeasons.includes(t)&&!i.harvestedThisSeason)});plotSynergies=ws(()=>{let e=this.state.selectedPlot(),t=this.state.snapshot();return!e||!t?[]:t.synergies.filter(i=>i.fromPlotId===e.id)});isPlanted(e,t){return e.plants.some(i=>i.speciesId===t)}getSuitabilityHint(e,t){return t.sunPreference==="shade"?e.sunlight<=65?"\u2713 Loves this cool dappled shade!":"Tip: prefers shadier ground under tall trees.":t.nitrogenBoost>0&&e.plants.some(i=>wt[i.speciesId].layer==="canopy")?"\u2713 Will feed nitrogen to the canopy tree here!":t.mineralBoost>0&&e.plants.some(i=>wt[i.speciesId].layer==="canopy")?"\u2713 Will mine deep minerals for this guild!":t.pollinatorBoost>=20?"\u2713 Summons bees to boost fruit & berry yields.":`Harvests in: ${t.harvestSeasons.join(", ")}`}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=di({type:n,selectors:[["app-planting-menu"]],decls:1,vars:1,consts:[[1,"fixed","right-4","top-20","bottom-5","z-30","w-[calc(100vw-2rem)]","max-w-sm","pointer-events-none","flex","flex-col","justify-end","sm:justify-start"],[1,"pointer-events-auto","parchment-panel","p-5","max-h-full","overflow-y-auto","flex","flex-col","gap-4"],[1,"flex","items-start","justify-between","gap-2"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#3f6a45]","font-semibold"],[1,"font-display","text-xl","font-bold","text-[#22442c]"],["type","button",1,"text-xs","font-medium","px-2.5","py-1","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-[#2c241b]",3,"click"],[1,"grid","grid-cols-3","gap-2","text-center"],[1,"rounded-xl","bg-[#efe7d8]","p-2","border","border-[#dfd2bc]"],[1,"text-[10px]","font-mono","uppercase","text-[#6b5a45]"],[1,"font-mono","font-semibold","text-sm","text-[#a66d1b]"],[1,"font-mono","font-semibold","text-sm","text-[#2c703c]"],[1,"font-mono","font-semibold","text-sm","text-[#266b8c]"],[1,"flex","items-center","justify-between","mb-2"],[1,"text-xs","font-mono","uppercase","tracking-wider","text-[#5c4e3c]","font-semibold"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#9d3f58]","text-[#f6f1e7]","text-xs","font-semibold","hover:opacity-90","transition-opacity"],[1,"text-xs","text-[#6b5a45]","italic"],[1,"flex","flex-wrap","gap-1.5"],[1,"rounded-xl","bg-[#e3f2e6]","border","border-[#a8d5b3]","p-3","space-y-1"],[1,"text-xs","font-mono","uppercase","tracking-wider","text-[#5c4e3c]","font-semibold","mb-2"],[1,"space-y-2"],["type","button",1,"w-full","text-left","p-2.5","rounded-xl","border","transition-colors",3,"disabled","class"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#9d3f58]","text-[#f6f1e7]","text-xs","font-semibold","hover:opacity-90","transition-opacity",3,"click"],[1,"inline-flex","items-center","gap-1.5","px-2.5","py-1","rounded-lg","bg-white/80","border","border-[#d6c9b2]","text-xs"],[1,"w-2","h-2","rounded-full"],[1,"font-medium"],[1,"font-mono","text-[10px]","text-[#5c4e3c]"],[1,"text-[10px]","font-mono","uppercase","tracking-wider","text-[#1f512b]","font-semibold"],[1,"text-xs","text-[#244c2d]"],["type","button",1,"w-full","text-left","p-2.5","rounded-xl","border","transition-colors",3,"click","disabled"],[1,"flex","items-center","justify-between","gap-2"],[1,"font-semibold","text-xs","text-[#22442c]"],[1,"font-mono","text-[10px]","px-1.5","py-0.5","rounded","bg-[#efe7d8]","text-[#5c4e3c]"],[1,"text-[11px]","text-[#5d4f3d]","mt-1","leading-snug"],[1,"text-[10px]","font-mono","text-[#3f6a45]","mt-1"]],template:function(t,i){if(t&1&&Yt(0,$A,40,8,"div",0),t&2){let r;Lt((r=i.state.selectedPlot())?0:-1,r)}},dependencies:[kn],encapsulation:2})};var qA=(n,e)=>e.order,Y_=(n,e)=>e.id;function XA(n,e){if(n&1&&(Oo(0),te(1,"div",16)(2,"div",17),ie(3),K(),te(4,"div",18),ie(5),K(),te(6,"p",19),ie(7),K(),te(8,"div",20),ie(9),K()()),n&2){let t=e.$implicit,i=nt(),r=t.id==="rowan"&&i.quests.rowanGuildComplete||t.id==="maren"&&i.quests.marenHarvestComplete||t.id==="taro"&&i.quests.taroShadeComplete;pe(),ir(r?"bg-[#e3f2e6] border-[#9fd1aa] text-[#1f512b]":"bg-white/75 border-[#d6c9b2] text-[#362c22]"),pe(2),Mt(t.name),pe(2),Mt(t.questTitle),pe(2),Mt(t.questObjective),pe(2),Et(" ",r?"\u2713 Completed":"In Progress"," ")}}function YA(n,e){if(n&1&&(te(0,"div")(1,"h3",11),ie(2,"Elder Mentorship"),K(),te(3,"div",14),Fn(4,XA,10,6,"div",15,Y_),K()()),n&2){let t=nt(2);pe(4),On(t.elders)}}function ZA(n,e){if(n&1&&(te(0,"div",10)(1,"div",21),ie(2),K(),te(3,"p",22),ie(4),K()()),n&2){let t=e.$implicit;pe(2),Fo(" Layer ",t.order," \xB7 ",t.label," "),pe(2),Mt(t.description)}}function JA(n,e){if(n&1&&(te(0,"div",13)(1,"div",23)(2,"span",24),ie(3),K(),te(4,"span",25),ie(5),K()(),te(6,"div",26),ie(7),K(),te(8,"p",27),ie(9),K()()),n&2){let t=e.$implicit;pe(3),Mt(t.name),pe(2),Mt(t.roleLabel),pe(2),Mt(t.scientificName),pe(2),Mt(t.fieldNote)}}function KA(n,e){if(n&1){let t=hn();te(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"p",3),ie(5," Permaculture Field Journal "),K(),te(6,"h2",4),ie(7," Notes from the Lost Gardens "),K()(),te(8,"button",5),jt("click",function(){rn(t);let r=nt();return sn(r.state.closePanels())}),ie(9," Close "),K()(),te(10,"div",6),Yt(11,YA,6,0,"div"),te(12,"div")(13,"h3",7),ie(14," The 7 Layers of a Food Forest "),K(),te(15,"p",8),ie(16," Instead of flat rows of a single crop, a food forest mimics a natural woodland\u2014stacking edible and helpful plants vertically so sunlight, water, and nutrients are shared. "),K(),te(17,"div",9),Fn(18,ZA,5,3,"div",10,qA),K()(),te(20,"div")(21,"h3",11),ie(22," Forest Neighbors Almanac "),K(),te(23,"div",12),Fn(24,JA,10,4,"div",13,Y_),K()()()()()}if(n&2){let t,i=nt();pe(11),Lt((t=i.state.snapshot())?11:-1,t),pe(7),On(i.layers),pe(6),On(i.speciesList)}}var id=class n{state=Ge(Gn);speciesList=Ua;elders=rs;layers=Object.values(qu).sort((e,t)=>e.order-t.order);static \u0275fac=function(t){return new(t||n)};static \u0275cmp=di({type:n,selectors:[["app-field-journal"]],decls:1,vars:1,consts:[[1,"fixed","inset-0","z-40","bg-[#121f16]/60","backdrop-blur-sm","flex","items-center","justify-center","p-4"],[1,"parchment-panel","max-w-3xl","w-full","max-h-[85vh]","flex","flex-col","overflow-hidden"],[1,"p-5","sm:p-6","border-b","border-[#dfd2bc]","flex","items-center","justify-between","gap-4"],[1,"font-mono","text-[10px]","uppercase","tracking-widest","text-[#3f6a45]","font-semibold"],[1,"font-display","text-2xl","font-bold","text-[#22442c]"],["type","button",1,"px-3","py-1.5","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-xs","font-semibold","text-[#2c241b]",3,"click"],[1,"p-5","sm:p-6","overflow-y-auto","space-y-6"],[1,"font-display","text-lg","font-bold","text-[#22442c]","mb-2"],[1,"text-xs","text-[#5d4f3d]","mb-3"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-2.5"],[1,"rounded-xl","bg-[#efe7d8]","border","border-[#dfd2bc]","p-3"],[1,"font-display","text-lg","font-bold","text-[#22442c]","mb-3"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-3"],[1,"rounded-xl","bg-white/80","border","border-[#d6c9b2]","p-3.5"],[1,"grid","grid-cols-1","sm:grid-cols-3","gap-3"],[1,"rounded-xl","p-3.5","border","text-xs",3,"class"],[1,"rounded-xl","p-3.5","border","text-xs"],[1,"font-semibold","text-sm"],[1,"font-mono","text-[10px]","opacity-80","mb-1.5"],[1,"leading-snug"],[1,"mt-2","font-mono","text-[10px]","font-semibold"],[1,"font-mono","text-[11px]","font-semibold","text-[#22442c]"],[1,"text-xs","text-[#4f4334]","mt-1"],[1,"flex","items-center","justify-between","gap-2"],[1,"font-display","font-bold","text-sm","text-[#22442c]"],[1,"font-mono","text-[10px]","text-[#3f6a45]"],[1,"italic","text-[11px]","text-[#7a6852]"],[1,"text-xs","text-[#362c22]","mt-2","leading-relaxed"]],template:function(t,i){t&1&&Yt(0,KA,26,1,"div",0),t&2&&Lt(i.state.journalOpen()?0:-1)},dependencies:[kn],encapsulation:2})};var QA=["canvasHost"];function eR(n,e){n&1&&(te(0,"div",3)(1,"div",8),ie(2),K()()),n&2&&(pe(2),Et(" ",e," "))}function tR(n,e){n&1&&(te(0,"div",4)(1,"div",9)(2,"span",10),ie(3," Forest Walk "),K(),ie(4),K()()),n&2&&(pe(4),Et(" ",e," "))}function nR(n,e){if(n&1){let t=hn();te(0,"div",5)(1,"button",11),jt("click",function(){rn(t);let r=nt();return sn(r.state.triggerNearby())}),te(2,"span",12),ie(3,"E"),K(),te(4,"span"),ie(5),K()()()}n&2&&(pe(5),Mt(e.label))}function iR(n,e){n&1&&(te(0,"div",6)(1,"div",13),ie(2," WASD / Click to walk \xB7 E to interact \xB7 Tab for Forest Sense \xB7 Scroll to zoom "),K()())}function rR(n,e){if(n&1){let t=hn();te(0,"div",7)(1,"div",14)(2,"p",15),ie(3," An Interactive Food Forest Prototype "),K(),te(4,"h1",16),ie(5,"Lost Gardens"),K(),te(6,"p",17),ie(7," Step into the boots of a young villager learning to live in balance with a thriving permaculture food forest. Talk with the three Elders, discover how plant guilds share nitrogen, minerals, and shade, and lead curious toddlers Pip & Milo on a foraging walk. "),K(),te(8,"div",18)(9,"div",19)(10,"strong",20),ie(11,"Move"),K(),ie(12," WASD or Click ground "),K(),te(13,"div",19)(14,"strong",20),ie(15,"Interact"),K(),ie(16," Press E or click Elders/Plots "),K(),te(17,"div",19)(18,"strong",20),ie(19,"Forest Sense"),K(),ie(20," Press Tab to see guilds "),K()(),te(21,"div",21)(22,"button",22),jt("click",function(){rn(t);let r=nt();return sn(r.state.dismissWelcome())}),ie(23," Enter the Glade "),K()()()()}}var rd=class n{canvasHost;state=Ge(Gn);ngAfterViewInit(){this.state.mountEngine(this.canvasHost.nativeElement)}ngOnDestroy(){this.state.destroyEngine()}onKeyDown(e){e.key==="Tab"?(e.preventDefault(),this.state.cycleForestSense()):e.key==="Escape"&&this.state.closePanels()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=di({type:n,selectors:[["app-root"]],viewQuery:function(t,i){if(t&1&&Dv(QA,7),t&2){let r;Iv(r=Av())&&(i.canvasHost=r.first)}},hostBindings:function(t,i){t&1&&jt("keydown",function(s){return i.onKeyDown(s)},!1,Hy)},decls:12,vars:5,consts:[["canvasHost",""],[1,"relative","w-screen","h-screen","overflow-hidden"],[1,"w-full","h-full","cursor-pointer"],[1,"fixed","top-20","left-1/2","-translate-x-1/2","z-30","pointer-events-none","px-4"],[1,"fixed","left-4","bottom-20","z-20","max-w-sm","pointer-events-none"],[1,"fixed","bottom-6","left-1/2","-translate-x-1/2","z-20"],[1,"fixed","bottom-4","left-4","z-10","hidden","md:block","pointer-events-none"],[1,"fixed","inset-0","z-50","bg-[#112117]/70","backdrop-blur-sm","flex","items-center","justify-center","p-4"],[1,"hud-pill","px-4","py-2","text-xs","sm:text-sm","font-medium","text-[#f6f1e7]","text-center"],[1,"parchment-panel","px-4","py-2.5","text-xs","text-[#2c241b]"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#9d3f58]","font-semibold","block","mb-0.5"],["type","button",1,"hud-pill","px-5","py-2.5","text-sm","font-semibold","text-[#f6f1e7]","hover:bg-[#2a4232]","transition-colors","flex","items-center","gap-2.5",3,"click"],[1,"font-mono","text-xs","px-1.5","py-0.5","rounded","bg-[#6ac9a2]","text-[#102418]"],[1,"hud-pill","px-3","py-1.5","font-mono","text-[11px]","text-[#d5e3d3]/85"],[1,"parchment-panel","max-w-lg","w-full","p-7","sm:p-8","text-center","space-y-4"],[1,"font-mono","text-xs","uppercase","tracking-[0.2em]","text-[#3f6a45]","font-semibold"],[1,"font-display","text-4xl","font-bold","text-[#22442c]"],[1,"text-sm","text-[#4a3e30]","leading-relaxed"],[1,"grid","grid-cols-3","gap-2","pt-2","text-left","text-[11px]","font-mono","text-[#4f4334]"],[1,"rounded-xl","bg-[#efe7d8]","p-2.5","border","border-[#dfd2bc]"],[1,"block","text-[#22442c]"],[1,"pt-3"],["type","button",1,"px-7","py-3","rounded-xl","bg-[#22442c]","text-[#f6f1e7]","font-semibold","text-sm","hover:bg-[#2f5b3c]","transition-colors","shadow-md",3,"click"]],template:function(t,i){if(t&1&&(te(0,"div",1),rr(1,"div",2,0)(3,"app-hud-bar"),Yt(4,eR,3,1,"div",3)(5,tR,5,1,"div",4)(6,nR,6,1,"div",5)(7,iR,3,0,"div",6),rr(8,"app-dialogue-box")(9,"app-planting-menu")(10,"app-field-journal"),Yt(11,rR,24,0,"div",7),K()),t&2){let r,s,o;pe(4),Lt((r=i.state.feedbackBanner())?4:-1,r),pe(),Lt((s=((s=i.state.snapshot())==null?null:s.toddlerWalkActive)&&((s=i.state.snapshot())==null?null:s.toddlerChatter))?5:-1,s),pe(),Lt((o=!i.state.showWelcome()&&!i.state.activeDialogue()&&!i.state.selectedPlot()&&!i.state.journalOpen()&&((o=i.state.snapshot())==null?null:o.nearbyTarget))?6:-1,o),pe(),Lt(i.state.showWelcome()?-1:7),pe(4),Lt(i.state.showWelcome()?11:-1)}},dependencies:[kn,Qu,td,nd,id],encapsulation:2})};Vh(rd,{providers:[Pv()]}).catch(n=>console.error(n));
