var rx=Object.defineProperty,sx=Object.defineProperties;var ox=Object.getOwnPropertyDescriptors;var Mm=Object.getOwnPropertySymbols;var ax=Object.prototype.hasOwnProperty,lx=Object.prototype.propertyIsEnumerable;var Em=(n,e,t)=>e in n?rx(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t,Ot=(n,e)=>{for(var t in e||={})ax.call(e,t)&&Em(n,t,e[t]);if(Mm)for(var t of Mm(e))lx.call(e,t)&&Em(n,t,e[t]);return n},ln=(n,e)=>sx(n,ox(e));function hd(n,e){return Object.is(n,e)}var kt=null,za=!1,pd=1,ii=Symbol("SIGNAL");function He(n){let e=kt;return kt=n,e}function md(){return kt}var uo={version:0,lastCleanEpoch:0,dirty:!1,producerNode:void 0,producerLastReadVersion:void 0,producerIndexOfThis:void 0,nextProducerIndex:0,liveConsumerNode:void 0,liveConsumerIndexOfThis:void 0,consumerAllowSignalWrites:!1,consumerIsAlwaysLive:!1,kind:"unknown",producerMustRecompute:()=>!1,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function Wa(n){if(za)throw new Error("");if(kt===null)return;kt.consumerOnSignalRead(n);let e=kt.nextProducerIndex++;if(qa(kt),e<kt.producerNode.length&&kt.producerNode[e]!==n&&co(kt)){let t=kt.producerNode[e];$a(t,kt.producerIndexOfThis[e])}kt.producerNode[e]!==n&&(kt.producerNode[e]=n,kt.producerIndexOfThis[e]=co(kt)?Sm(n,kt,e):0),kt.producerLastReadVersion[e]=n.version}function bm(){pd++}function gd(n){if(!(co(n)&&!n.dirty)&&!(!n.dirty&&n.lastCleanEpoch===pd)){if(!n.producerMustRecompute(n)&&!xd(n)){fd(n);return}n.producerRecomputeValue(n),fd(n)}}function yd(n){if(n.liveConsumerNode===void 0)return;let e=za;za=!0;try{for(let t of n.liveConsumerNode)t.dirty||cx(t)}finally{za=e}}function vd(){return kt?.consumerAllowSignalWrites!==!1}function cx(n){n.dirty=!0,yd(n),n.consumerMarkedDirty?.(n)}function fd(n){n.dirty=!1,n.lastCleanEpoch=pd}function ja(n){return n&&(n.nextProducerIndex=0),He(n)}function _d(n,e){if(He(e),!(!n||n.producerNode===void 0||n.producerIndexOfThis===void 0||n.producerLastReadVersion===void 0)){if(co(n))for(let t=n.nextProducerIndex;t<n.producerNode.length;t++)$a(n.producerNode[t],n.producerIndexOfThis[t]);for(;n.producerNode.length>n.nextProducerIndex;)n.producerNode.pop(),n.producerLastReadVersion.pop(),n.producerIndexOfThis.pop()}}function xd(n){qa(n);for(let e=0;e<n.producerNode.length;e++){let t=n.producerNode[e],i=n.producerLastReadVersion[e];if(i!==t.version||(gd(t),i!==t.version))return!0}return!1}function Md(n){if(qa(n),co(n))for(let e=0;e<n.producerNode.length;e++)$a(n.producerNode[e],n.producerIndexOfThis[e]);n.producerNode.length=n.producerLastReadVersion.length=n.producerIndexOfThis.length=0,n.liveConsumerNode&&(n.liveConsumerNode.length=n.liveConsumerIndexOfThis.length=0)}function Sm(n,e,t){if(wm(n),n.liveConsumerNode.length===0&&Tm(n))for(let i=0;i<n.producerNode.length;i++)n.producerIndexOfThis[i]=Sm(n.producerNode[i],n,i);return n.liveConsumerIndexOfThis.push(t),n.liveConsumerNode.push(e)-1}function $a(n,e){if(wm(n),n.liveConsumerNode.length===1&&Tm(n))for(let i=0;i<n.producerNode.length;i++)$a(n.producerNode[i],n.producerIndexOfThis[i]);let t=n.liveConsumerNode.length-1;if(n.liveConsumerNode[e]=n.liveConsumerNode[t],n.liveConsumerIndexOfThis[e]=n.liveConsumerIndexOfThis[t],n.liveConsumerNode.length--,n.liveConsumerIndexOfThis.length--,e<n.liveConsumerNode.length){let i=n.liveConsumerIndexOfThis[e],r=n.liveConsumerNode[e];qa(r),r.producerIndexOfThis[i]=e}}function co(n){return n.consumerIsAlwaysLive||(n?.liveConsumerNode?.length??0)>0}function qa(n){n.producerNode??=[],n.producerIndexOfThis??=[],n.producerLastReadVersion??=[]}function wm(n){n.liveConsumerNode??=[],n.liveConsumerIndexOfThis??=[]}function Tm(n){return n.producerNode!==void 0}function Ed(n,e){let t=Object.create(ux);t.computation=n,e!==void 0&&(t.equal=e);let i=()=>{if(gd(t),Wa(t),t.value===Ga)throw t.error;return t.value};return i[ii]=t,i}var ud=Symbol("UNSET"),dd=Symbol("COMPUTING"),Ga=Symbol("ERRORED"),ux=ln(Ot({},uo),{value:ud,dirty:!0,error:null,equal:hd,kind:"computed",producerMustRecompute(n){return n.value===ud||n.value===dd},producerRecomputeValue(n){if(n.value===dd)throw new Error("Detected cycle in computations.");let e=n.value;n.value=dd;let t=ja(n),i,r=!1;try{i=n.computation(),He(null),r=e!==ud&&e!==Ga&&i!==Ga&&n.equal(e,i)}catch(s){i=Ga,n.error=s}finally{_d(n,t)}if(r){n.value=e;return}n.value=i,n.version++}});function dx(){throw new Error}var Cm=dx;function Dm(n){Cm(n)}function bd(n){Cm=n}var fx=null;function Sd(n,e){let t=Object.create(Td);t.value=n,e!==void 0&&(t.equal=e);let i=()=>(Wa(t),t.value);return i[ii]=t,i}function Xa(n,e){vd()||Dm(n),n.equal(n.value,e)||(n.value=e,hx(n))}function wd(n,e){vd()||Dm(n),Xa(n,e(n.value))}var Td=ln(Ot({},uo),{equal:hd,value:void 0,kind:"signal"});function hx(n){n.version++,bm(),yd(n),fx?.()}var Cd;function fo(){return Cd}function bi(n){let e=Cd;return Cd=n,e}var Ya=Symbol("NotFound");function gn(n){return typeof n=="function"}function Za(n){let t=n(i=>{Error.call(i),i.stack=new Error().stack});return t.prototype=Object.create(Error.prototype),t.prototype.constructor=t,t}var Ja=Za(n=>function(t){n(this),this.message=t?`${t.length} errors occurred during unsubscription:
${t.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=t});function ho(n,e){if(n){let t=n.indexOf(e);0<=t&&n.splice(t,1)}}var cn=class n{constructor(e){this.initialTeardown=e,this.closed=!1,this._parentage=null,this._finalizers=null}unsubscribe(){let e;if(!this.closed){this.closed=!0;let{_parentage:t}=this;if(t)if(this._parentage=null,Array.isArray(t))for(let s of t)s.remove(this);else t.remove(this);let{initialTeardown:i}=this;if(gn(i))try{i()}catch(s){e=s instanceof Ja?s.errors:[s]}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let s of r)try{Im(s)}catch(o){e=e??[],o instanceof Ja?e=[...e,...o.errors]:e.push(o)}}if(e)throw new Ja(e)}}add(e){var t;if(e&&e!==this)if(this.closed)Im(e);else{if(e instanceof n){if(e.closed||e._hasParent(this))return;e._addParent(this)}(this._finalizers=(t=this._finalizers)!==null&&t!==void 0?t:[]).push(e)}}_hasParent(e){let{_parentage:t}=this;return t===e||Array.isArray(t)&&t.includes(e)}_addParent(e){let{_parentage:t}=this;this._parentage=Array.isArray(t)?(t.push(e),t):t?[t,e]:e}_removeParent(e){let{_parentage:t}=this;t===e?this._parentage=null:Array.isArray(t)&&ho(t,e)}remove(e){let{_finalizers:t}=this;t&&ho(t,e),e instanceof n&&e._removeParent(this)}};cn.EMPTY=(()=>{let n=new cn;return n.closed=!0,n})();var Dd=cn.EMPTY;function Ka(n){return n instanceof cn||n&&"closed"in n&&gn(n.remove)&&gn(n.add)&&gn(n.unsubscribe)}function Im(n){gn(n)?n():n.unsubscribe()}var zn={onUnhandledError:null,onStoppedNotification:null,Promise:void 0,useDeprecatedSynchronousErrorHandling:!1,useDeprecatedNextContext:!1};var cs={setTimeout(n,e,...t){let{delegate:i}=cs;return i?.setTimeout?i.setTimeout(n,e,...t):setTimeout(n,e,...t)},clearTimeout(n){let{delegate:e}=cs;return(e?.clearTimeout||clearTimeout)(n)},delegate:void 0};function Am(n){cs.setTimeout(()=>{let{onUnhandledError:e}=zn;if(e)e(n);else throw n})}function Id(){}var Rm=Ad("C",void 0,void 0);function Nm(n){return Ad("E",void 0,n)}function Pm(n){return Ad("N",n,void 0)}function Ad(n,e,t){return{kind:n,value:e,error:t}}var Sr=null;function us(n){if(zn.useDeprecatedSynchronousErrorHandling){let e=!Sr;if(e&&(Sr={errorThrown:!1,error:null}),n(),e){let{errorThrown:t,error:i}=Sr;if(Sr=null,t)throw i}}else n()}function Lm(n){zn.useDeprecatedSynchronousErrorHandling&&Sr&&(Sr.errorThrown=!0,Sr.error=n)}var wr=class extends cn{constructor(e){super(),this.isStopped=!1,e?(this.destination=e,Ka(e)&&e.add(this)):this.destination=xx}static create(e,t,i){return new ds(e,t,i)}next(e){this.isStopped?Nd(Pm(e),this):this._next(e)}error(e){this.isStopped?Nd(Nm(e),this):(this.isStopped=!0,this._error(e))}complete(){this.isStopped?Nd(Rm,this):(this.isStopped=!0,this._complete())}unsubscribe(){this.closed||(this.isStopped=!0,super.unsubscribe(),this.destination=null)}_next(e){this.destination.next(e)}_error(e){try{this.destination.error(e)}finally{this.unsubscribe()}}_complete(){try{this.destination.complete()}finally{this.unsubscribe()}}},vx=Function.prototype.bind;function Rd(n,e){return vx.call(n,e)}var Pd=class{constructor(e){this.partialObserver=e}next(e){let{partialObserver:t}=this;if(t.next)try{t.next(e)}catch(i){Qa(i)}}error(e){let{partialObserver:t}=this;if(t.error)try{t.error(e)}catch(i){Qa(i)}else Qa(e)}complete(){let{partialObserver:e}=this;if(e.complete)try{e.complete()}catch(t){Qa(t)}}},ds=class extends wr{constructor(e,t,i){super();let r;if(gn(e)||!e)r={next:e??void 0,error:t??void 0,complete:i??void 0};else{let s;this&&zn.useDeprecatedNextContext?(s=Object.create(e),s.unsubscribe=()=>this.unsubscribe(),r={next:e.next&&Rd(e.next,s),error:e.error&&Rd(e.error,s),complete:e.complete&&Rd(e.complete,s)}):r=e}this.destination=new Pd(r)}};function Qa(n){zn.useDeprecatedSynchronousErrorHandling?Lm(n):Am(n)}function _x(n){throw n}function Nd(n,e){let{onStoppedNotification:t}=zn;t&&cs.setTimeout(()=>t(n,e))}var xx={closed:!0,next:Id,error:_x,complete:Id};var Fm=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Om(n){return n}function km(n){return n.length===0?Om:n.length===1?n[0]:function(t){return n.reduce((i,r)=>r(i),t)}}var Ld=(()=>{class n{constructor(t){t&&(this._subscribe=t)}lift(t){let i=new n;return i.source=this,i.operator=t,i}subscribe(t,i,r){let s=Ex(t)?t:new ds(t,i,r);return us(()=>{let{operator:o,source:a}=this;s.add(o?o.call(s,a):a?this._subscribe(s):this._trySubscribe(s))}),s}_trySubscribe(t){try{return this._subscribe(t)}catch(i){t.error(i)}}forEach(t,i){return i=Um(i),new i((r,s)=>{let o=new ds({next:a=>{try{t(a)}catch(l){s(l),o.unsubscribe()}},error:s,complete:r});this.subscribe(o)})}_subscribe(t){var i;return(i=this.source)===null||i===void 0?void 0:i.subscribe(t)}[Fm](){return this}pipe(...t){return km(t)(this)}toPromise(t){return t=Um(t),new t((i,r)=>{let s;this.subscribe(o=>s=o,o=>r(o),()=>i(s))})}}return n.create=e=>new n(e),n})();function Um(n){var e;return(e=n??zn.Promise)!==null&&e!==void 0?e:Promise}function Mx(n){return n&&gn(n.next)&&gn(n.error)&&gn(n.complete)}function Ex(n){return n&&n instanceof wr||Mx(n)&&Ka(n)}function bx(n){return gn(n?.lift)}function Bm(n){return e=>{if(bx(e))return e.lift(function(t){try{return n(t,this)}catch(i){this.error(i)}});throw new TypeError("Unable to lift unknown Observable type")}}function Hm(n,e,t,i,r){return new Fd(n,e,t,i,r)}var Fd=class extends wr{constructor(e,t,i,r,s,o){super(e),this.onFinalize=s,this.shouldUnsubscribe=o,this._next=t?function(a){try{t(a)}catch(l){e.error(l)}}:super._next,this._error=r?function(a){try{r(a)}catch(l){e.error(l)}finally{this.unsubscribe()}}:super._error,this._complete=i?function(){try{i()}catch(a){e.error(a)}finally{this.unsubscribe()}}:super._complete}unsubscribe(){var e;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:t}=this;super.unsubscribe(),!t&&((e=this.onFinalize)===null||e===void 0||e.call(this))}}};var Vm=Za(n=>function(){n(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed"});var Zi=(()=>{class n extends Ld{constructor(){super(),this.closed=!1,this.currentObservers=null,this.observers=[],this.isStopped=!1,this.hasError=!1,this.thrownError=null}lift(t){let i=new el(this,this);return i.operator=t,i}_throwIfClosed(){if(this.closed)throw new Vm}next(t){us(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(t)}})}error(t){us(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=!0,this.thrownError=t;let{observers:i}=this;for(;i.length;)i.shift().error(t)}})}complete(){us(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=!0;let{observers:t}=this;for(;t.length;)t.shift().complete()}})}unsubscribe(){this.isStopped=this.closed=!0,this.observers=this.currentObservers=null}get observed(){var t;return((t=this.observers)===null||t===void 0?void 0:t.length)>0}_trySubscribe(t){return this._throwIfClosed(),super._trySubscribe(t)}_subscribe(t){return this._throwIfClosed(),this._checkFinalizedStatuses(t),this._innerSubscribe(t)}_innerSubscribe(t){let{hasError:i,isStopped:r,observers:s}=this;return i||r?Dd:(this.currentObservers=null,s.push(t),new cn(()=>{this.currentObservers=null,ho(s,t)}))}_checkFinalizedStatuses(t){let{hasError:i,thrownError:r,isStopped:s}=this;i?t.error(r):s&&t.complete()}asObservable(){let t=new Ld;return t.source=this,t}}return n.create=(e,t)=>new el(e,t),n})(),el=class extends Zi{constructor(e,t){super(),this.destination=e,this.source=t}next(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.next)===null||i===void 0||i.call(t,e)}error(e){var t,i;(i=(t=this.destination)===null||t===void 0?void 0:t.error)===null||i===void 0||i.call(t,e)}complete(){var e,t;(t=(e=this.destination)===null||e===void 0?void 0:e.complete)===null||t===void 0||t.call(e)}_subscribe(e){var t,i;return(i=(t=this.source)===null||t===void 0?void 0:t.subscribe(e))!==null&&i!==void 0?i:Dd}};var po=class extends Zi{constructor(e){super(),this._value=e}get value(){return this.getValue()}_subscribe(e){let t=super._subscribe(e);return!t.closed&&e.next(this._value),t}getValue(){let{hasError:e,thrownError:t,_value:i}=this;if(e)throw t;return this._throwIfClosed(),i}next(e){super.next(this._value=e)}};function Od(n,e){return Bm((t,i)=>{let r=0;t.subscribe(Hm(i,s=>{i.next(n.call(e,s,r++))}))})}var Tg="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",et=class extends Error{code;constructor(e,t){super(wx(e,t)),this.code=e}};function Sx(n){return`NG0${Math.abs(n)}`}function wx(n,e){return`${Sx(n)}${e?": "+e:""}`}function Cg(n){return{toString:n}.toString()}function xt(n){for(let e in n)if(n[e]===xt)return e;throw Error("Could not find renamed property on target object.")}function $n(n){if(typeof n=="string")return n;if(Array.isArray(n))return`[${n.map($n).join(", ")}]`;if(n==null)return""+n;let e=n.overriddenName||n.name;if(e)return`${e}`;let t=n.toString();if(t==null)return""+t;let i=t.indexOf(`
`);return i>=0?t.slice(0,i):t}function Yd(n,e){return n?e?`${n} ${e}`:n:e||""}var Tx=xt({__forward_ref__:xt});function Dg(n){return n.__forward_ref__=Dg,n.toString=function(){return $n(this())},n}function jn(n){return Cx(n)?n():n}function Cx(n){return typeof n=="function"&&n.hasOwnProperty(Tx)&&n.__forward_ref__===Dg}function Tt(n){return{token:n.token,providedIn:n.providedIn||null,factory:n.factory,value:void 0}}function Vf(n){return{providers:n.providers||[],imports:n.imports||[]}}function zf(n){return zm(n,Ig)||zm(n,Ag)}function zm(n,e){return n.hasOwnProperty(e)?n[e]:null}function Dx(n){let e=n&&(n[Ig]||n[Ag]);return e||null}function Gm(n){return n&&(n.hasOwnProperty(Wm)||n.hasOwnProperty(Ix))?n[Wm]:null}var Ig=xt({\u0275prov:xt}),Wm=xt({\u0275inj:xt}),Ag=xt({ngInjectableDef:xt}),Ix=xt({ngInjectorDef:xt}),it=class{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(e,t){this._desc=e,this.\u0275prov=void 0,typeof t=="number"?this.__NG_ELEMENT_ID__=t:t!==void 0&&(this.\u0275prov=Tt({token:this,providedIn:t.providedIn||"root",factory:t.factory}))}get multi(){return this}toString(){return`InjectionToken ${this._desc}`}};function Rg(n){return n&&!!n.\u0275providers}var Ax=xt({\u0275cmp:xt}),Rx=xt({\u0275dir:xt}),Nx=xt({\u0275pipe:xt});var jm=xt({\u0275fac:xt}),vo=xt({__NG_ELEMENT_ID__:xt}),$m=xt({__NG_ENV_ID__:xt});function _o(n){return typeof n=="string"?n:n==null?"":String(n)}function Px(n){return typeof n=="function"?n.name||n.toString():typeof n=="object"&&n!=null&&typeof n.type=="function"?n.type.name||n.type.toString():_o(n)}function Ng(n,e){throw new et(-200,n)}function Gf(n,e){throw new et(-201,!1)}var ze=(function(n){return n[n.Default=0]="Default",n[n.Host=1]="Host",n[n.Self=2]="Self",n[n.SkipSelf=4]="SkipSelf",n[n.Optional=8]="Optional",n})(ze||{}),Zd;function Pg(){return Zd}function An(n){let e=Zd;return Zd=n,e}function Lg(n,e,t){let i=zf(n);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(t&ze.Optional)return null;if(e!==void 0)return e;Gf(n,"Injector")}var Lx={},Tr=Lx,Fx="__NG_DI_FLAG__",ll=class{injector;constructor(e){this.injector=e}retrieve(e,t){let i=t;return this.injector.get(e,i.optional?Ya:Tr,i)}},cl="ngTempTokenPath",Ox="ngTokenPath",kx=/\n/gm,Ux="\u0275",qm="__source";function Bx(n,e=ze.Default){if(fo()===void 0)throw new et(-203,!1);if(fo()===null)return Lg(n,void 0,e);{let t=fo(),i;return t instanceof ll?i=t.injector:i=t,i.get(n,e&ze.Optional?null:void 0,e)}}function ft(n,e=ze.Default){return(Pg()||Bx)(jn(n),e)}function Ve(n,e=ze.Default){return ft(n,Nl(e))}function Nl(n){return typeof n>"u"||typeof n=="number"?n:0|(n.optional&&8)|(n.host&&1)|(n.self&&2)|(n.skipSelf&&4)}function Jd(n){let e=[];for(let t=0;t<n.length;t++){let i=jn(n[t]);if(Array.isArray(i)){if(i.length===0)throw new et(900,!1);let r,s=ze.Default;for(let o=0;o<i.length;o++){let a=i[o],l=Hx(a);typeof l=="number"?l===-1?r=a.token:s|=l:r=a}e.push(ft(r,s))}else e.push(ft(i))}return e}function Hx(n){return n[Fx]}function Vx(n,e,t,i){let r=n[cl];throw e[qm]&&r.unshift(e[qm]),n.message=zx(`
`+n.message,r,t,i),n[Ox]=r,n[cl]=null,n}function zx(n,e,t,i=null){n=n&&n.charAt(0)===`
`&&n.charAt(1)==Ux?n.slice(2):n;let r=$n(e);if(Array.isArray(e))r=e.map($n).join(" -> ");else if(typeof e=="object"){let s=[];for(let o in e)if(e.hasOwnProperty(o)){let a=e[o];s.push(o+":"+(typeof a=="string"?JSON.stringify(a):$n(a)))}r=`{${s.join(", ")}}`}return`${t}${i?"("+i+")":""}[${r}]: ${n.replace(kx,`
  `)}`}function xo(n,e){let t=n.hasOwnProperty(jm);return t?n[jm]:null}function Gx(n,e,t){if(n.length!==e.length)return!1;for(let i=0;i<n.length;i++){let r=n[i],s=e[i];if(t&&(r=t(r),s=t(s)),s!==r)return!1}return!0}function Wx(n){return n.flat(Number.POSITIVE_INFINITY)}function Wf(n,e){n.forEach(t=>Array.isArray(t)?Wf(t,e):e(t))}function Fg(n,e,t){e>=n.length?n.push(t):n.splice(e,0,t)}function ul(n,e){return e>=n.length-1?n.pop():n.splice(e,1)[0]}function jx(n,e,t,i){let r=n.length;if(r==e)n.push(t,i);else if(r===1)n.push(i,n[0]),n[0]=t;else{for(r--,n.push(n[r-1],n[r]);r>e;){let s=r-2;n[r]=n[s],r--}n[e]=t,n[e+1]=i}}function jf(n,e,t){let i=Po(n,e);return i>=0?n[i|1]=t:(i=~i,jx(n,i,e,t)),i}function kd(n,e){let t=Po(n,e);if(t>=0)return n[t|1]}function Po(n,e){return $x(n,e,1)}function $x(n,e,t){let i=0,r=n.length>>t;for(;r!==i;){let s=i+(r-i>>1),o=n[s<<t];if(e===o)return s<<t;o>e?r=s:i=s+1}return~(r<<t)}var gs={},_n=[],dl=new it(""),Og=new it("",-1),kg=new it(""),fl=class{get(e,t=Tr){if(t===Tr){let i=new Error(`NullInjectorError: No provider for ${$n(e)}!`);throw i.name="NullInjectorError",i}return t}};function Mo(n){return n[Ax]||null}function qx(n){return n[Rx]||null}function Xx(n){return n[Nx]||null}function Yx(n){return{\u0275providers:n}}function Zx(...n){return{\u0275providers:Ug(!0,n),\u0275fromNgModule:!0}}function Ug(n,...e){let t=[],i=new Set,r,s=o=>{t.push(o)};return Wf(e,o=>{let a=o;Kd(a,s,[],i)&&(r||=[],r.push(a))}),r!==void 0&&Bg(r,s),t}function Bg(n,e){for(let t=0;t<n.length;t++){let{ngModule:i,providers:r}=n[t];$f(r,s=>{e(s,i)})}}function Kd(n,e,t,i){if(n=jn(n),!n)return!1;let r=null,s=Gm(n),o=!s&&Mo(n);if(!s&&!o){let l=n.ngModule;if(s=Gm(l),s)r=l;else return!1}else{if(o&&!o.standalone)return!1;r=n}let a=i.has(r);if(o){if(a)return!1;if(i.add(r),o.dependencies){let l=typeof o.dependencies=="function"?o.dependencies():o.dependencies;for(let c of l)Kd(c,e,t,i)}}else if(s){if(s.imports!=null&&!a){i.add(r);let c;Wf(s.imports,u=>{Kd(u,e,t,i)&&(c||=[],c.push(u))}),c!==void 0&&Bg(c,e)}if(!a){let c=xo(r)||(()=>new r);e({provide:r,useFactory:c,deps:_n},r),e({provide:kg,useValue:r,multi:!0},r),e({provide:dl,useValue:()=>ft(r),multi:!0},r)}let l=s.providers;if(l!=null&&!a){let c=n;$f(l,u=>{e(u,c)})}}else return!1;return r!==n&&n.providers!==void 0}function $f(n,e){for(let t of n)Rg(t)&&(t=t.\u0275providers),Array.isArray(t)?$f(t,e):e(t)}var Jx=xt({provide:String,useValue:xt});function Hg(n){return n!==null&&typeof n=="object"&&Jx in n}function Kx(n){return!!(n&&n.useExisting)}function Qx(n){return!!(n&&n.useFactory)}function Qd(n){return typeof n=="function"}var Pl=new it(""),nl={},Xm={},Ud;function qf(){return Ud===void 0&&(Ud=new fl),Ud}var Qi=class{},Eo=class extends Qi{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=!1;injectorDefTypes;constructor(e,t,i,r){super(),this.parent=t,this.source=i,this.scopes=r,tf(e,o=>this.processProvider(o)),this.records.set(Og,fs(void 0,this)),r.has("environment")&&this.records.set(Qi,fs(void 0,this));let s=this.records.get(Pl);s!=null&&typeof s.value=="string"&&this.scopes.add(s.value),this.injectorDefTypes=new Set(this.get(kg,_n,ze.Self))}retrieve(e,t){let i=t;return this.get(e,i.optional?Ya:Tr,i)}destroy(){go(this),this._destroyed=!0;let e=He(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let t=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of t)i()}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),He(e)}}onDestroy(e){return go(this),this._onDestroyHooks.push(e),()=>this.removeOnDestroy(e)}runInContext(e){go(this);let t=bi(this),i=An(void 0),r;try{return e()}finally{bi(t),An(i)}}get(e,t=Tr,i=ze.Default){if(go(this),e.hasOwnProperty($m))return e[$m](this);i=Nl(i);let r,s=bi(this),o=An(void 0);try{if(!(i&ze.SkipSelf)){let l=this.records.get(e);if(l===void 0){let c=sM(e)&&zf(e);c&&this.injectableDefInScope(c)?l=fs(ef(e),nl):l=null,this.records.set(e,l)}if(l!=null)return this.hydrate(e,l,i)}let a=i&ze.Self?qf():this.parent;return t=i&ze.Optional&&t===Tr?null:t,a.get(e,t)}catch(a){if(a.name==="NullInjectorError"){if((a[cl]=a[cl]||[]).unshift($n(e)),s)throw a;return Vx(a,e,"R3InjectorError",this.source)}else throw a}finally{An(o),bi(s)}}resolveInjectorInitializers(){let e=He(null),t=bi(this),i=An(void 0),r;try{let s=this.get(dl,_n,ze.Self);for(let o of s)o()}finally{bi(t),An(i),He(e)}}toString(){let e=[],t=this.records;for(let i of t.keys())e.push($n(i));return`R3Injector[${e.join(", ")}]`}processProvider(e){e=jn(e);let t=Qd(e)?e:jn(e&&e.provide),i=tM(e);if(!Qd(e)&&e.multi===!0){let r=this.records.get(t);r||(r=fs(void 0,nl,!0),r.factory=()=>Jd(r.multi),this.records.set(t,r)),t=e,r.multi.push(e)}this.records.set(t,i)}hydrate(e,t,i){let r=He(null);try{return t.value===Xm?Ng($n(e)):t.value===nl&&(t.value=Xm,t.value=t.factory(void 0,i)),typeof t.value=="object"&&t.value&&rM(t.value)&&this._ngOnDestroyHooks.add(t.value),t.value}finally{He(r)}}injectableDefInScope(e){if(!e.providedIn)return!1;let t=jn(e.providedIn);return typeof t=="string"?t==="any"||this.scopes.has(t):this.injectorDefTypes.has(t)}removeOnDestroy(e){let t=this._onDestroyHooks.indexOf(e);t!==-1&&this._onDestroyHooks.splice(t,1)}};function ef(n){let e=zf(n),t=e!==null?e.factory:xo(n);if(t!==null)return t;if(n instanceof it)throw new et(204,!1);if(n instanceof Function)return eM(n);throw new et(204,!1)}function eM(n){if(n.length>0)throw new et(204,!1);let t=Dx(n);return t!==null?()=>t.factory(n):()=>new n}function tM(n){if(Hg(n))return fs(void 0,n.useValue);{let e=nM(n);return fs(e,nl)}}function nM(n,e,t){let i;if(Qd(n)){let r=jn(n);return xo(r)||ef(r)}else if(Hg(n))i=()=>jn(n.useValue);else if(Qx(n))i=()=>n.useFactory(...Jd(n.deps||[]));else if(Kx(n))i=(r,s)=>ft(jn(n.useExisting),s!==void 0&&s&ze.Optional?ze.Optional:void 0);else{let r=jn(n&&(n.useClass||n.provide));if(iM(n))i=()=>new r(...Jd(n.deps));else return xo(r)||ef(r)}return i}function go(n){if(n.destroyed)throw new et(205,!1)}function fs(n,e,t=!1){return{factory:n,value:e,multi:t?[]:void 0}}function iM(n){return!!n.deps}function rM(n){return n!==null&&typeof n=="object"&&typeof n.ngOnDestroy=="function"}function sM(n){return typeof n=="function"||typeof n=="object"&&n instanceof it}function tf(n,e){for(let t of n)Array.isArray(t)?tf(t,e):t&&Rg(t)?tf(t.\u0275providers,e):e(t)}function Vg(n,e){let t;n instanceof Eo?(go(n),t=n):t=new ll(n);let i,r=bi(t),s=An(void 0);try{return e()}finally{bi(r),An(s)}}function oM(){return Pg()!==void 0||fo()!=null}function aM(n){return typeof n=="function"}var Ci=0,Oe=1,Pe=2,Qt=3,qn=4,Xn=5,bo=6,hl=7,Ut=8,ys=9,Si=10,un=11,So=12,Ym=13,bs=14,si=15,Ir=16,hs=17,wi=18,Ll=19,zg=20,Ki=21,Bd=22,pl=23,Rn=24,Hd=25,xn=26,Gg=1;var Ar=7,ml=8,vs=9,Jt=10;function Cr(n){return Array.isArray(n)&&typeof n[Gg]=="object"}function Di(n){return Array.isArray(n)&&n[Gg]===!0}function Wg(n){return(n.flags&4)!==0}function Lo(n){return n.componentOffset>-1}function Xf(n){return(n.flags&1)===1}function Fr(n){return!!n.template}function gl(n){return(n[Pe]&512)!==0}function Ss(n){return(n[Pe]&256)===256}var nf=class{previousValue;currentValue;firstChange;constructor(e,t,i){this.previousValue=e,this.currentValue=t,this.firstChange=i}isFirstChange(){return this.firstChange}};function jg(n,e,t,i){e!==null?e.applyValueToInputSignal(e,i):n[t]=i}function lM(n){return n.type.prototype.ngOnChanges&&(n.setInput=uM),cM}function cM(){let n=qg(this),e=n?.current;if(e){let t=n.previous;if(t===gs)n.previous=e;else for(let i in e)t[i]=e[i];n.current=null,this.ngOnChanges(e)}}function uM(n,e,t,i,r){let s=this.declaredInputs[i],o=qg(n)||dM(n,{previous:gs,current:null}),a=o.current||(o.current={}),l=o.previous,c=l[s];a[s]=new nf(c&&c.currentValue,t,l===gs),jg(n,e,r,t)}var $g="__ngSimpleChanges__";function qg(n){return n[$g]||null}function dM(n,e){return n[$g]=e}var Zm=null;var vt=function(n,e=null,t){Zm?.(n,e,t)},fM="svg",hM="math";function oi(n){for(;Array.isArray(n);)n=n[Ci];return n}function Xg(n,e){return oi(e[n])}function Ii(n,e){return oi(e[n.index])}function Yf(n,e){return n.data[e]}function pM(n,e,t,i){t>=n.data.length&&(n.data[t]=null,n.blueprint[t]=null),e[t]=i}function er(n,e){let t=e[n];return Cr(t)?t:t[Ci]}function mM(n){return(n[Pe]&4)===4}function Zf(n){return(n[Pe]&128)===128}function gM(n){return Di(n[Qt])}function _s(n,e){return e==null?null:n[e]}function Yg(n){n[hs]=0}function Zg(n){n[Pe]&1024||(n[Pe]|=1024,Zf(n)&&Ol(n))}function yM(n,e){for(;n>0;)e=e[bs],n--;return e}function Fl(n){return!!(n[Pe]&9216||n[Rn]?.dirty)}function rf(n){n[Si].changeDetectionScheduler?.notify(8),n[Pe]&64&&(n[Pe]|=1024),Fl(n)&&Ol(n)}function Ol(n){n[Si].changeDetectionScheduler?.notify(0);let e=Rr(n);for(;e!==null&&!(e[Pe]&8192||(e[Pe]|=8192,!Zf(e)));)e=Rr(e)}function Jg(n,e){if(Ss(n))throw new et(911,!1);n[Ki]===null&&(n[Ki]=[]),n[Ki].push(e)}function vM(n,e){if(n[Ki]===null)return;let t=n[Ki].indexOf(e);t!==-1&&n[Ki].splice(t,1)}function Rr(n){let e=n[Qt];return Di(e)?e[Qt]:e}function Jf(n){return n[hl]??=[]}function Kf(n){return n.cleanup??=[]}function _M(n,e,t,i){let r=Jf(e);r.push(t),n.firstCreatePass&&Kf(n).push(i,r.length-1)}var Ge={lFrame:oy(null),bindingsEnabled:!0,skipHydrationRootTNode:null};var sf=!1;function xM(){return Ge.lFrame.elementDepthCount}function MM(){Ge.lFrame.elementDepthCount++}function EM(){Ge.lFrame.elementDepthCount--}function Kg(){return Ge.bindingsEnabled}function bM(){return Ge.skipHydrationRootTNode!==null}function SM(n){return Ge.skipHydrationRootTNode===n}function wM(){Ge.skipHydrationRootTNode=null}function mt(){return Ge.lFrame.lView}function Nn(){return Ge.lFrame.tView}function zt(n){return Ge.lFrame.contextLView=n,n[Ut]}function Gt(n){return Ge.lFrame.contextLView=null,n}function nr(){let n=Qg();for(;n!==null&&n.type===64;)n=n.parent;return n}function Qg(){return Ge.lFrame.currentTNode}function TM(){let n=Ge.lFrame,e=n.currentTNode;return n.isParent?e:e.parent}function ws(n,e){let t=Ge.lFrame;t.currentTNode=n,t.isParent=e}function ey(){return Ge.lFrame.isParent}function CM(){Ge.lFrame.isParent=!1}function ty(){return sf}function Jm(n){let e=sf;return sf=n,e}function DM(){return Ge.lFrame.bindingIndex}function IM(n){return Ge.lFrame.bindingIndex=n}function kl(){return Ge.lFrame.bindingIndex++}function ny(n){let e=Ge.lFrame,t=e.bindingIndex;return e.bindingIndex=e.bindingIndex+n,t}function AM(){return Ge.lFrame.inI18n}function RM(n,e){let t=Ge.lFrame;t.bindingIndex=t.bindingRootIndex=n,of(e)}function NM(){return Ge.lFrame.currentDirectiveIndex}function of(n){Ge.lFrame.currentDirectiveIndex=n}function PM(n){let e=Ge.lFrame.currentDirectiveIndex;return e===-1?null:n[e]}function iy(){return Ge.lFrame.currentQueryIndex}function Qf(n){Ge.lFrame.currentQueryIndex=n}function LM(n){let e=n[Oe];return e.type===2?e.declTNode:e.type===1?n[Xn]:null}function ry(n,e,t){if(t&ze.SkipSelf){let r=e,s=n;for(;r=r.parent,r===null&&!(t&ze.Host);)if(r=LM(s),r===null||(s=s[bs],r.type&10))break;if(r===null)return!1;e=r,n=s}let i=Ge.lFrame=sy();return i.currentTNode=e,i.lView=n,!0}function eh(n){let e=sy(),t=n[Oe];Ge.lFrame=e,e.currentTNode=t.firstChild,e.lView=n,e.tView=t,e.contextLView=n,e.bindingIndex=t.bindingStartIndex,e.inI18n=!1}function sy(){let n=Ge.lFrame,e=n===null?null:n.child;return e===null?oy(n):e}function oy(n){let e={currentTNode:null,isParent:!0,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:n,child:null,inI18n:!1};return n!==null&&(n.child=e),e}function ay(){let n=Ge.lFrame;return Ge.lFrame=n.parent,n.currentTNode=null,n.lView=null,n}var ly=ay;function th(){let n=ay();n.isParent=!0,n.tView=null,n.selectedIndex=-1,n.contextLView=null,n.elementDepthCount=0,n.currentDirectiveIndex=-1,n.currentNamespace=null,n.bindingRootIndex=-1,n.bindingIndex=-1,n.currentQueryIndex=0}function FM(n){return(Ge.lFrame.contextLView=yM(n,Ge.lFrame.contextLView))[Ut]}function ir(){return Ge.lFrame.selectedIndex}function Nr(n){Ge.lFrame.selectedIndex=n}function OM(){let n=Ge.lFrame;return Yf(n.tView,n.selectedIndex)}function cy(){return Ge.lFrame.currentNamespace}var uy=!0;function nh(){return uy}function ih(n){uy=n}function kM(n,e,t){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:s}=e.type.prototype;if(i){let o=lM(e);(t.preOrderHooks??=[]).push(n,o),(t.preOrderCheckHooks??=[]).push(n,o)}r&&(t.preOrderHooks??=[]).push(0-n,r),s&&((t.preOrderHooks??=[]).push(n,s),(t.preOrderCheckHooks??=[]).push(n,s))}function dy(n,e){for(let t=e.directiveStart,i=e.directiveEnd;t<i;t++){let s=n.data[t].type.prototype,{ngAfterContentInit:o,ngAfterContentChecked:a,ngAfterViewInit:l,ngAfterViewChecked:c,ngOnDestroy:u}=s;o&&(n.contentHooks??=[]).push(-t,o),a&&((n.contentHooks??=[]).push(t,a),(n.contentCheckHooks??=[]).push(t,a)),l&&(n.viewHooks??=[]).push(-t,l),c&&((n.viewHooks??=[]).push(t,c),(n.viewCheckHooks??=[]).push(t,c)),u!=null&&(n.destroyHooks??=[]).push(t,u)}}function il(n,e,t){fy(n,e,3,t)}function rl(n,e,t,i){(n[Pe]&3)===t&&fy(n,e,t,i)}function Vd(n,e){let t=n[Pe];(t&3)===e&&(t&=16383,t+=1,n[Pe]=t)}function fy(n,e,t,i){let r=i!==void 0?n[hs]&65535:0,s=i??-1,o=e.length-1,a=0;for(let l=r;l<o;l++)if(typeof e[l+1]=="number"){if(a=e[l],i!=null&&a>=i)break}else e[l]<0&&(n[hs]+=65536),(a<s||s==-1)&&(UM(n,t,e,l),n[hs]=(n[hs]&4294901760)+l+2),l++}function Km(n,e){vt(4,n,e);let t=He(null);try{e.call(n)}finally{He(t),vt(5,n,e)}}function UM(n,e,t,i){let r=t[i]<0,s=t[i+1],o=r?-t[i]:t[i],a=n[o];r?n[Pe]>>14<n[hs]>>16&&(n[Pe]&3)===e&&(n[Pe]+=16384,Km(a,s)):Km(a,s)}var ms=-1,wo=class{factory;injectImpl;resolving=!1;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(e,t,i){this.factory=e,this.canSeeViewProviders=t,this.injectImpl=i}};function BM(n){return(n.flags&8)!==0}function HM(n){return(n.flags&16)!==0}function VM(n,e,t){let i=0;for(;i<t.length;){let r=t[i];if(typeof r=="number"){if(r!==0)break;i++;let s=t[i++],o=t[i++],a=t[i++];n.setAttribute(e,o,a,s)}else{let s=r,o=t[++i];GM(s)?n.setProperty(e,s,o):n.setAttribute(e,s,o),i++}}return i}function zM(n){return n===3||n===4||n===6}function GM(n){return n.charCodeAt(0)===64}function rh(n,e){if(!(e===null||e.length===0))if(n===null||n.length===0)n=e.slice();else{let t=-1;for(let i=0;i<e.length;i++){let r=e[i];typeof r=="number"?t=r:t===0||(t===-1||t===2?Qm(n,t,r,null,e[++i]):Qm(n,t,r,null,null))}}return n}function Qm(n,e,t,i,r){let s=0,o=n.length;if(e===-1)o=-1;else for(;s<n.length;){let a=n[s++];if(typeof a=="number"){if(a===e){o=-1;break}else if(a>e){o=s-1;break}}}for(;s<n.length;){let a=n[s];if(typeof a=="number")break;if(a===t){r!==null&&(n[s+1]=r);return}s++,r!==null&&s++}o!==-1&&(n.splice(o,0,e),s=o+1),n.splice(s++,0,t),r!==null&&n.splice(s++,0,r)}function hy(n){return n!==ms}function yl(n){return n&32767}function WM(n){return n>>16}function vl(n,e){let t=WM(n),i=e;for(;t>0;)i=i[bs],t--;return i}var af=!0;function eg(n){let e=af;return af=n,e}var jM=256,py=jM-1,my=5,$M=0,ri={};function qM(n,e,t){let i;typeof t=="string"?i=t.charCodeAt(0)||0:t.hasOwnProperty(vo)&&(i=t[vo]),i==null&&(i=t[vo]=$M++);let r=i&py,s=1<<r;e.data[n+(r>>my)]|=s}function gy(n,e){let t=yy(n,e);if(t!==-1)return t;let i=e[Oe];i.firstCreatePass&&(n.injectorIndex=e.length,zd(i.data,n),zd(e,null),zd(i.blueprint,null));let r=sh(n,e),s=n.injectorIndex;if(hy(r)){let o=yl(r),a=vl(r,e),l=a[Oe].data;for(let c=0;c<8;c++)e[s+c]=a[o+c]|l[o+c]}return e[s+8]=r,s}function zd(n,e){n.push(0,0,0,0,0,0,0,0,e)}function yy(n,e){return n.injectorIndex===-1||n.parent&&n.parent.injectorIndex===n.injectorIndex||e[n.injectorIndex+8]===null?-1:n.injectorIndex}function sh(n,e){if(n.parent&&n.parent.injectorIndex!==-1)return n.parent.injectorIndex;let t=0,i=null,r=e;for(;r!==null;){if(i=Ey(r),i===null)return ms;if(t++,r=r[bs],i.injectorIndex!==-1)return i.injectorIndex|t<<16}return ms}function XM(n,e,t){qM(n,e,t)}function vy(n,e,t){if(t&ze.Optional||n!==void 0)return n;Gf(e,"NodeInjector")}function _y(n,e,t,i){if(t&ze.Optional&&i===void 0&&(i=null),(t&(ze.Self|ze.Host))===0){let r=n[ys],s=An(void 0);try{return r?r.get(e,i,t&ze.Optional):Lg(e,i,t&ze.Optional)}finally{An(s)}}return vy(i,e,t)}function xy(n,e,t,i=ze.Default,r){if(n!==null){if(e[Pe]&2048&&!(i&ze.Self)){let o=KM(n,e,t,i,ri);if(o!==ri)return o}let s=My(n,e,t,i,ri);if(s!==ri)return s}return _y(e,t,i,r)}function My(n,e,t,i,r){let s=ZM(t);if(typeof s=="function"){if(!ry(e,n,i))return i&ze.Host?vy(r,t,i):_y(e,t,i,r);try{let o;if(o=s(i),o==null&&!(i&ze.Optional))Gf(t);else return o}finally{ly()}}else if(typeof s=="number"){let o=null,a=yy(n,e),l=ms,c=i&ze.Host?e[si][Xn]:null;for((a===-1||i&ze.SkipSelf)&&(l=a===-1?sh(n,e):e[a+8],l===ms||!ng(i,!1)?a=-1:(o=e[Oe],a=yl(l),e=vl(l,e)));a!==-1;){let u=e[Oe];if(tg(s,a,u.data)){let d=YM(a,e,t,o,i,c);if(d!==ri)return d}l=e[a+8],l!==ms&&ng(i,e[Oe].data[a+8]===c)&&tg(s,a,e)?(o=u,a=yl(l),e=vl(l,e)):a=-1}}return r}function YM(n,e,t,i,r,s){let o=e[Oe],a=o.data[n+8],l=i==null?Lo(a)&&af:i!=o&&(a.type&3)!==0,c=r&ze.Host&&s===a,u=sl(a,o,t,l,c);return u!==null?_l(e,o,u,a,r):ri}function sl(n,e,t,i,r){let s=n.providerIndexes,o=e.data,a=s&1048575,l=n.directiveStart,c=n.directiveEnd,u=s>>20,d=i?a:a+u,f=r?a+u:c;for(let h=d;h<f;h++){let g=o[h];if(h<l&&t===g||h>=l&&g.type===t)return h}if(r){let h=o[l];if(h&&Fr(h)&&h.type===t)return l}return null}function _l(n,e,t,i,r){let s=n[t],o=e.data;if(s instanceof wo){let a=s;a.resolving&&Ng(Px(o[t]));let l=eg(a.canSeeViewProviders);a.resolving=!0;let c,u=a.injectImpl?An(a.injectImpl):null,d=ry(n,i,ze.Default);try{s=n[t]=a.factory(void 0,r,o,n,i),e.firstCreatePass&&t>=i.directiveStart&&kM(t,o[t],e)}finally{u!==null&&An(u),eg(l),a.resolving=!1,ly()}}return s}function ZM(n){if(typeof n=="string")return n.charCodeAt(0)||0;let e=n.hasOwnProperty(vo)?n[vo]:void 0;return typeof e=="number"?e>=0?e&py:JM:e}function tg(n,e,t){let i=1<<n;return!!(t[e+(n>>my)]&i)}function ng(n,e){return!(n&ze.Self)&&!(n&ze.Host&&e)}var Dr=class{_tNode;_lView;constructor(e,t){this._tNode=e,this._lView=t}get(e,t,i){return xy(this._tNode,this._lView,e,Nl(i),t)}};function JM(){return new Dr(nr(),mt())}function KM(n,e,t,i,r){let s=n,o=e;for(;s!==null&&o!==null&&o[Pe]&2048&&!gl(o);){let a=My(s,o,t,i|ze.Self,ri);if(a!==ri)return a;let l=s.parent;if(!l){let c=o[zg];if(c){let u=c.get(t,ri,i);if(u!==ri)return u}l=Ey(o),o=o[bs]}s=l}return r}function Ey(n){let e=n[Oe],t=e.type;return t===2?e.declTNode:t===1?n[Xn]:null}function ig(n,e=null,t=null,i){let r=QM(n,e,t,i);return r.resolveInjectorInitializers(),r}function QM(n,e=null,t=null,i,r=new Set){let s=[t||_n,Zx(n)];return i=i||(typeof n=="object"?void 0:$n(n)),new Eo(s,e||qf(),i||null,r)}var To=class n{static THROW_IF_NOT_FOUND=Tr;static NULL=new fl;static create(e,t){if(Array.isArray(e))return ig({name:""},t,e,"");{let i=e.name??"";return ig({name:i},e.parent,e.providers,i)}}static \u0275prov=Tt({token:n,providedIn:"any",factory:()=>ft(Og)});static __NG_ELEMENT_ID__=-1};var eE=new it("");eE.__NG_ELEMENT_ID__=n=>{let e=nr();if(e===null)throw new et(204,!1);if(e.type&2)return e.value;if(n&ze.Optional)return null;throw new et(204,!1)};var by=!1,Sy=(()=>{class n{static __NG_ELEMENT_ID__=tE;static __NG_ENV_ID__=t=>t}return n})(),lf=class extends Sy{_lView;constructor(e){super(),this._lView=e}onDestroy(e){let t=this._lView;return Ss(t)?(e(),()=>{}):(Jg(t,e),()=>vM(t,e))}};function tE(){return new lf(mt())}var xs=class{},oh=new it("",{providedIn:"root",factory:()=>!1});var wy=new it(""),ah=new it(""),Ul=(()=>{class n{taskId=0;pendingTasks=new Set;get _hasPendingTasks(){return this.hasPendingTasks.value}hasPendingTasks=new po(!1);add(){this._hasPendingTasks||this.hasPendingTasks.next(!0);let t=this.taskId++;return this.pendingTasks.add(t),t}has(t){return this.pendingTasks.has(t)}remove(t){this.pendingTasks.delete(t),this.pendingTasks.size===0&&this._hasPendingTasks&&this.hasPendingTasks.next(!1)}ngOnDestroy(){this.pendingTasks.clear(),this._hasPendingTasks&&this.hasPendingTasks.next(!1)}static \u0275prov=Tt({token:n,providedIn:"root",factory:()=>new n})}return n})();var cf=class extends Zi{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(e=!1){super(),this.__isAsync=e,oM()&&(this.destroyRef=Ve(Sy,{optional:!0})??void 0,this.pendingTasks=Ve(Ul,{optional:!0})??void 0)}emit(e){let t=He(null);try{super.next(e)}finally{He(t)}}subscribe(e,t,i){let r=e,s=t||(()=>null),o=i;if(e&&typeof e=="object"){let l=e;r=l.next?.bind(l),s=l.error?.bind(l),o=l.complete?.bind(l)}this.__isAsync&&(s=this.wrapInTimeout(s),r&&(r=this.wrapInTimeout(r)),o&&(o=this.wrapInTimeout(o)));let a=super.subscribe({next:r,error:s,complete:o});return e instanceof cn&&e.add(a),a}wrapInTimeout(e){return t=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{e(t)}finally{i!==void 0&&this.pendingTasks?.remove(i)}})}}},Ji=cf;function xl(...n){}function Ty(n){let e,t;function i(){n=xl;try{t!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(t),e!==void 0&&clearTimeout(e)}catch{}}return e=setTimeout(()=>{n(),i()}),typeof requestAnimationFrame=="function"&&(t=requestAnimationFrame(()=>{n(),i()})),()=>i()}function rg(n){return queueMicrotask(()=>n()),()=>{n=xl}}var lh="isAngularZone",Ml=lh+"_ID",nE=0,Kt=class n{hasPendingMacrotasks=!1;hasPendingMicrotasks=!1;isStable=!0;onUnstable=new Ji(!1);onMicrotaskEmpty=new Ji(!1);onStable=new Ji(!1);onError=new Ji(!1);constructor(e){let{enableLongStackTrace:t=!1,shouldCoalesceEventChangeDetection:i=!1,shouldCoalesceRunChangeDetection:r=!1,scheduleInRootZone:s=by}=e;if(typeof Zone>"u")throw new et(908,!1);Zone.assertZonePatched();let o=this;o._nesting=0,o._outer=o._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(o._inner=o._inner.fork(new Zone.TaskTrackingZoneSpec)),t&&Zone.longStackTraceZoneSpec&&(o._inner=o._inner.fork(Zone.longStackTraceZoneSpec)),o.shouldCoalesceEventChangeDetection=!r&&i,o.shouldCoalesceRunChangeDetection=r,o.callbackScheduled=!1,o.scheduleInRootZone=s,sE(o)}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(lh)===!0}static assertInAngularZone(){if(!n.isInAngularZone())throw new et(909,!1)}static assertNotInAngularZone(){if(n.isInAngularZone())throw new et(909,!1)}run(e,t,i){return this._inner.run(e,t,i)}runTask(e,t,i,r){let s=this._inner,o=s.scheduleEventTask("NgZoneEvent: "+r,e,iE,xl,xl);try{return s.runTask(o,t,i)}finally{s.cancelTask(o)}}runGuarded(e,t,i){return this._inner.runGuarded(e,t,i)}runOutsideAngular(e){return this._outer.run(e)}},iE={};function ch(n){if(n._nesting==0&&!n.hasPendingMicrotasks&&!n.isStable)try{n._nesting++,n.onMicrotaskEmpty.emit(null)}finally{if(n._nesting--,!n.hasPendingMicrotasks)try{n.runOutsideAngular(()=>n.onStable.emit(null))}finally{n.isStable=!0}}}function rE(n){if(n.isCheckStableRunning||n.callbackScheduled)return;n.callbackScheduled=!0;function e(){Ty(()=>{n.callbackScheduled=!1,uf(n),n.isCheckStableRunning=!0,ch(n),n.isCheckStableRunning=!1})}n.scheduleInRootZone?Zone.root.run(()=>{e()}):n._outer.run(()=>{e()}),uf(n)}function sE(n){let e=()=>{rE(n)},t=nE++;n._inner=n._inner.fork({name:"angular",properties:{[lh]:!0,[Ml]:t,[Ml+t]:!0},onInvokeTask:(i,r,s,o,a,l)=>{if(oE(l))return i.invokeTask(s,o,a,l);try{return sg(n),i.invokeTask(s,o,a,l)}finally{(n.shouldCoalesceEventChangeDetection&&o.type==="eventTask"||n.shouldCoalesceRunChangeDetection)&&e(),og(n)}},onInvoke:(i,r,s,o,a,l,c)=>{try{return sg(n),i.invoke(s,o,a,l,c)}finally{n.shouldCoalesceRunChangeDetection&&!n.callbackScheduled&&!aE(l)&&e(),og(n)}},onHasTask:(i,r,s,o)=>{i.hasTask(s,o),r===s&&(o.change=="microTask"?(n._hasPendingMicrotasks=o.microTask,uf(n),ch(n)):o.change=="macroTask"&&(n.hasPendingMacrotasks=o.macroTask))},onHandleError:(i,r,s,o)=>(i.handleError(s,o),n.runOutsideAngular(()=>n.onError.emit(o)),!1)})}function uf(n){n._hasPendingMicrotasks||(n.shouldCoalesceEventChangeDetection||n.shouldCoalesceRunChangeDetection)&&n.callbackScheduled===!0?n.hasPendingMicrotasks=!0:n.hasPendingMicrotasks=!1}function sg(n){n._nesting++,n.isStable&&(n.isStable=!1,n.onUnstable.emit(null))}function og(n){n._nesting--,ch(n)}var El=class{hasPendingMicrotasks=!1;hasPendingMacrotasks=!1;isStable=!0;onUnstable=new Ji;onMicrotaskEmpty=new Ji;onStable=new Ji;onError=new Ji;run(e,t,i){return e.apply(t,i)}runGuarded(e,t,i){return e.apply(t,i)}runOutsideAngular(e){return e()}runTask(e,t,i,r){return e.apply(t,i)}};function oE(n){return Cy(n,"__ignore_ng_zone__")}function aE(n){return Cy(n,"__scheduler_tick__")}function Cy(n,e){return!Array.isArray(n)||n.length!==1?!1:n[0]?.data?.[e]===!0}var Ti=class{_console=console;handleError(e){this._console.error("ERROR",e)}},lE=new it("",{providedIn:"root",factory:()=>{let n=Ve(Kt),e=Ve(Ti);return t=>n.runOutsideAngular(()=>e.handleError(t))}});function cE(){return Ts(nr(),mt())}function Ts(n,e){return new Fo(Ii(n,e))}var Fo=(()=>{class n{nativeElement;constructor(t){this.nativeElement=t}static __NG_ELEMENT_ID__=cE}return n})();function uE(n){return n instanceof Fo?n.nativeElement:n}function Ai(n,e){let t=Sd(n,e?.equal),i=t[ii];return t.set=r=>Xa(i,r),t.update=r=>wd(i,r),t.asReadonly=dE.bind(t),t}function dE(){let n=this[ii];if(n.readonlyFn===void 0){let e=()=>this();e[ii]=n,n.readonlyFn=e}return n.readonlyFn}function fE(){return this._results[Symbol.iterator]()}var df=class{_emitDistinctChangesOnly;dirty=!0;_onDirty=void 0;_results=[];_changesDetected=!1;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new Zi}constructor(e=!1){this._emitDistinctChangesOnly=e}get(e){return this._results[e]}map(e){return this._results.map(e)}filter(e){return this._results.filter(e)}find(e){return this._results.find(e)}reduce(e,t){return this._results.reduce(e,t)}forEach(e){this._results.forEach(e)}some(e){return this._results.some(e)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(e,t){this.dirty=!1;let i=Wx(e);(this._changesDetected=!Gx(this._results,i,t))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0])}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this)}onDirty(e){this._onDirty=e}setDirty(){this.dirty=!0,this._onDirty?.()}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe())}[Symbol.iterator]=fE};function Dy(n){return(n.flags&128)===128}var Iy=(function(n){return n[n.OnPush=0]="OnPush",n[n.Default=1]="Default",n})(Iy||{}),Ay=new Map,hE=0;function pE(){return hE++}function mE(n){Ay.set(n[Ll],n)}function ff(n){Ay.delete(n[Ll])}var ag="__ngContext__";function Oo(n,e){Cr(e)?(n[ag]=e[Ll],mE(e)):n[ag]=e}function Ry(n){return Py(n[So])}function Ny(n){return Py(n[qn])}function Py(n){for(;n!==null&&!Di(n);)n=n[qn];return n}var hf;function Ly(n){hf=n}function gE(){if(hf!==void 0)return hf;if(typeof document<"u")return document;throw new et(210,!1)}var uh=new it("",{providedIn:"root",factory:()=>yE}),yE="ng",dh=new it(""),ko=new it("",{providedIn:"platform",factory:()=>"unknown"});var fh=new it("",{providedIn:"root",factory:()=>gE().body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var vE="h",_E="b";var Fy=!1,xE=new it("",{providedIn:"root",factory:()=>Fy});var Oy=(function(n){return n[n.CHANGE_DETECTION=0]="CHANGE_DETECTION",n[n.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",n})(Oy||{}),Bl=new it(""),lg=new Set;function Hl(n){lg.has(n)||(lg.add(n),performance?.mark?.("mark_feature_usage",{detail:{feature:n}}))}var ME=(()=>{class n{impl=null;execute(){this.impl?.execute()}static \u0275prov=Tt({token:n,providedIn:"root",factory:()=>new n})}return n})();var EE=(n,e,t,i)=>{};function bE(n,e,t,i){EE(n,e,t,i)}var SE=()=>null;function ky(n,e,t=!1){return SE(n,e,t)}function Uy(n,e){let t=n.contentQueries;if(t!==null){let i=He(null);try{for(let r=0;r<t.length;r+=2){let s=t[r],o=t[r+1];if(o!==-1){let a=n.data[o];Qf(s),a.contentQueries(2,e[o],o)}}}finally{He(i)}}}function pf(n,e,t){Qf(0);let i=He(null);try{e(n,t)}finally{He(i)}}function By(n,e,t){if(Wg(e)){let i=He(null);try{let r=e.directiveStart,s=e.directiveEnd;for(let o=r;o<s;o++){let a=n.data[o];if(a.contentQueries){let l=t[o];a.contentQueries(1,l,o)}}}finally{He(i)}}}var ai=(function(n){return n[n.Emulated=0]="Emulated",n[n.None=2]="None",n[n.ShadowDom=3]="ShadowDom",n})(ai||{});var bl=class{changingThisBreaksApplicationSecurity;constructor(e){this.changingThisBreaksApplicationSecurity=e}toString(){return`SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${Tg})`}};function Hy(n){return n instanceof bl?n.changingThisBreaksApplicationSecurity:n}function wE(n,e){let t=TE(n);if(t!=null&&t!==e){if(t==="ResourceURL"&&e==="URL")return!0;throw new Error(`Required a safe ${e}, got a ${t} (see ${Tg})`)}return t===e}function TE(n){return n instanceof bl&&n.getTypeName()||null}var CE=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function DE(n){return n=String(n),n.match(CE)?n:"unsafe:"+n}function IE(n,e){return n.createText(e)}function AE(n,e,t){n.setValue(e,t)}function Vy(n,e,t){return n.createElement(e,t)}function Sl(n,e,t,i,r){n.insertBefore(e,t,i,r)}function zy(n,e,t){n.appendChild(e,t)}function cg(n,e,t,i,r){i!==null?Sl(n,e,t,i,r):zy(n,e,t)}function RE(n,e,t){n.removeChild(null,e,t)}function NE(n,e,t){n.setAttribute(e,"style",t)}function PE(n,e,t){t===""?n.removeAttribute(e,"class"):n.setAttribute(e,"class",t)}function Gy(n,e,t){let{mergedAttrs:i,classes:r,styles:s}=t;i!==null&&VM(n,e,i),r!==null&&PE(n,e,r),s!==null&&NE(n,e,s)}var Wy=(function(n){return n[n.NONE=0]="NONE",n[n.HTML=1]="HTML",n[n.STYLE=2]="STYLE",n[n.SCRIPT=3]="SCRIPT",n[n.URL=4]="URL",n[n.RESOURCE_URL=5]="RESOURCE_URL",n[n.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",n})(Wy||{});function Uo(n){let e=LE();return e?e.sanitize(Wy.URL,n)||"":wE(n,"URL")?Hy(n):DE(_o(n))}function LE(){let n=mt();return n&&n[Si].sanitizer}function jy(n){return n.ownerDocument.defaultView}function FE(n,e,t){let i=n.length;for(;;){let r=n.indexOf(e,t);if(r===-1)return r;if(r===0||n.charCodeAt(r-1)<=32){let s=e.length;if(r+s===i||n.charCodeAt(r+s)<=32)return r}t=r+1}}var $y="ng-template";function OE(n,e,t,i){let r=0;if(i){for(;r<e.length&&typeof e[r]=="string";r+=2)if(e[r]==="class"&&FE(e[r+1].toLowerCase(),t,0)!==-1)return!0}else if(hh(n))return!1;if(r=e.indexOf(1,r),r>-1){let s;for(;++r<e.length&&typeof(s=e[r])=="string";)if(s.toLowerCase()===t)return!0}return!1}function hh(n){return n.type===4&&n.value!==$y}function kE(n,e,t){let i=n.type===4&&!t?$y:n.value;return e===i}function UE(n,e,t){let i=4,r=n.attrs,s=r!==null?VE(r):0,o=!1;for(let a=0;a<e.length;a++){let l=e[a];if(typeof l=="number"){if(!o&&!Gn(i)&&!Gn(l))return!1;if(o&&Gn(l))continue;o=!1,i=l|i&1;continue}if(!o)if(i&4){if(i=2|i&1,l!==""&&!kE(n,l,t)||l===""&&e.length===1){if(Gn(i))return!1;o=!0}}else if(i&8){if(r===null||!OE(n,r,l,t)){if(Gn(i))return!1;o=!0}}else{let c=e[++a],u=BE(l,r,hh(n),t);if(u===-1){if(Gn(i))return!1;o=!0;continue}if(c!==""){let d;if(u>s?d="":d=r[u+1].toLowerCase(),i&2&&c!==d){if(Gn(i))return!1;o=!0}}}}return Gn(i)||o}function Gn(n){return(n&1)===0}function BE(n,e,t,i){if(e===null)return-1;let r=0;if(i||!t){let s=!1;for(;r<e.length;){let o=e[r];if(o===n)return r;if(o===3||o===6)s=!0;else if(o===1||o===2){let a=e[++r];for(;typeof a=="string";)a=e[++r];continue}else{if(o===4)break;if(o===0){r+=4;continue}}r+=s?1:2}return-1}else return zE(e,n)}function HE(n,e,t=!1){for(let i=0;i<e.length;i++)if(UE(n,e[i],t))return!0;return!1}function VE(n){for(let e=0;e<n.length;e++){let t=n[e];if(zM(t))return e}return n.length}function zE(n,e){let t=n.indexOf(4);if(t>-1)for(t++;t<n.length;){let i=n[t];if(typeof i=="number")return-1;if(i===e)return t;t++}return-1}function ug(n,e){return n?":not("+e.trim()+")":e}function GE(n){let e=n[0],t=1,i=2,r="",s=!1;for(;t<n.length;){let o=n[t];if(typeof o=="string")if(i&2){let a=n[++t];r+="["+o+(a.length>0?'="'+a+'"':"")+"]"}else i&8?r+="."+o:i&4&&(r+=" "+o);else r!==""&&!Gn(o)&&(e+=ug(s,r),r=""),i=o,s=s||!Gn(i);t++}return r!==""&&(e+=ug(s,r)),e}function WE(n){return n.map(GE).join(",")}function jE(n){let e=[],t=[],i=1,r=2;for(;i<n.length;){let s=n[i];if(typeof s=="string")r===2?s!==""&&e.push(s,n[++i]):r===8&&t.push(s);else{if(!Gn(r))break;r=s}i++}return t.length&&e.push(1,...t),e}var li={};function ph(n,e,t,i,r,s,o,a,l,c,u){let d=xn+i,f=d+r,h=$E(d,f),g=typeof c=="function"?c():c;return h[Oe]={type:n,blueprint:h,template:t,queries:null,viewQuery:a,declTNode:e,data:h.slice().fill(null,d),bindingStartIndex:d,expandoStartIndex:f,hostBindingOpCodes:null,firstCreatePass:!0,firstUpdatePass:!0,staticViewQueries:!1,staticContentQueries:!1,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof s=="function"?s():s,pipeRegistry:typeof o=="function"?o():o,firstChild:null,schemas:l,consts:g,incompleteFirstPass:!1,ssrId:u}}function $E(n,e){let t=[];for(let i=0;i<e;i++)t.push(i<n?null:li);return t}function qE(n){let e=n.tView;return e===null||e.incompleteFirstPass?n.tView=ph(1,null,n.template,n.decls,n.vars,n.directiveDefs,n.pipeDefs,n.viewQuery,n.schemas,n.consts,n.id):e}function mh(n,e,t,i,r,s,o,a,l,c,u){let d=e.blueprint.slice();return d[Ci]=r,d[Pe]=i|4|128|8|64|1024,(c!==null||n&&n[Pe]&2048)&&(d[Pe]|=2048),Yg(d),d[Qt]=d[bs]=n,d[Ut]=t,d[Si]=o||n&&n[Si],d[un]=a||n&&n[un],d[ys]=l||n&&n[ys]||null,d[Xn]=s,d[Ll]=pE(),d[bo]=u,d[zg]=c,d[si]=e.type==2?n[si]:d,d}function XE(n,e,t){let i=Ii(e,n),r=qE(t),s=n[Si].rendererFactory,o=gh(n,mh(n,r,null,qy(t),i,e,null,s.createRenderer(i,t),null,null,null));return n[e.index]=o}function qy(n){let e=16;return n.signals?e=4096:n.onPush&&(e=64),e}function Xy(n,e,t,i){if(t===0)return-1;let r=e.length;for(let s=0;s<t;s++)e.push(i),n.blueprint.push(i),n.data.push(null);return r}function gh(n,e){return n[So]?n[Ym][qn]=e:n[So]=e,n[Ym]=e,e}function re(n=1){Yy(Nn(),mt(),ir()+n,!1)}function Yy(n,e,t,i){if(!i)if((e[Pe]&3)===3){let s=n.preOrderCheckHooks;s!==null&&il(e,s,t)}else{let s=n.preOrderHooks;s!==null&&rl(e,s,0,t)}Nr(t)}var Vl=(function(n){return n[n.None=0]="None",n[n.SignalBased=1]="SignalBased",n[n.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",n})(Vl||{});function mf(n,e,t,i){let r=He(null);try{let[s,o,a]=n.inputs[t],l=null;(o&Vl.SignalBased)!==0&&(l=e[s][ii]),l!==null&&l.transformFn!==void 0?i=l.transformFn(i):a!==null&&(i=a.call(e,i)),n.setInput!==null?n.setInput(e,l,i,t,s):jg(e,l,s,i)}finally{He(r)}}function Zy(n,e,t,i,r){let s=ir(),o=i&2;try{Nr(-1),o&&e.length>xn&&Yy(n,e,xn,!1),vt(o?2:0,r),t(i,r)}finally{Nr(s),vt(o?3:1,r)}}function yh(n,e,t){tb(n,e,t),(t.flags&64)===64&&nb(n,e,t)}function Jy(n,e,t=Ii){let i=e.localNames;if(i!==null){let r=e.index+1;for(let s=0;s<i.length;s+=2){let o=i[s+1],a=o===-1?t(e,n):n[o];n[r++]=a}}}function YE(n,e,t,i){let s=i.get(xE,Fy)||t===ai.ShadowDom,o=n.selectRootElement(e,s);if(o?.tagName?.toLowerCase()==="script")throw new et(905,!1);return ZE(o),o}function ZE(n){JE(n)}var JE=()=>null;function KE(n){return n==="class"?"className":n==="for"?"htmlFor":n==="formaction"?"formAction":n==="innerHtml"?"innerHTML":n==="readonly"?"readOnly":n==="tabindex"?"tabIndex":n}function QE(n,e,t,i,r,s,o,a){if(!a&&vh(e,n,t,i,r)){Lo(e)&&eb(t,e.index);return}if(e.type&3){let l=Ii(e,t);i=KE(i),r=o!=null?o(r,e.value||"",i):r,s.setProperty(l,i,r)}else e.type&12}function eb(n,e){let t=er(e,n);t[Pe]&16||(t[Pe]|=64)}function tb(n,e,t){let i=t.directiveStart,r=t.directiveEnd;Lo(t)&&XE(e,t,n.data[i+t.componentOffset]),n.firstCreatePass||gy(t,e);let s=t.initialInputs;for(let o=i;o<r;o++){let a=n.data[o],l=_l(e,n,o,t);if(Oo(l,e),s!==null&&rb(e,o-i,l,a,t,s),Fr(a)){let c=er(t.index,e);c[Ut]=_l(e,n,o,t)}}}function nb(n,e,t){let i=t.directiveStart,r=t.directiveEnd,s=t.index,o=NM();try{Nr(s);for(let a=i;a<r;a++){let l=n.data[a],c=e[a];of(a),(l.hostBindings!==null||l.hostVars!==0||l.hostAttrs!==null)&&ib(l,c)}}finally{Nr(-1),of(o)}}function ib(n,e){n.hostBindings!==null&&n.hostBindings(1,e)}function Ky(n,e){let t=n.directiveRegistry,i=null;if(t)for(let r=0;r<t.length;r++){let s=t[r];HE(e,s.selectors,!1)&&(i??=[],Fr(s)?i.unshift(s):i.push(s))}return i}function rb(n,e,t,i,r,s){let o=s[e];if(o!==null)for(let a=0;a<o.length;a+=2){let l=o[a],c=o[a+1];mf(i,t,l,c)}}function sb(n,e){let t=n[ys],i=t?t.get(Ti,null):null;i&&i.handleError(e)}function vh(n,e,t,i,r){let s=n.inputs?.[i],o=n.hostDirectiveInputs?.[i],a=!1;if(o)for(let l=0;l<o.length;l+=2){let c=o[l],u=o[l+1],d=e.data[c];mf(d,t[c],u,r),a=!0}if(s)for(let l of s){let c=t[l],u=e.data[l];mf(u,c,i,r),a=!0}return a}function ob(n,e){let t=er(e,n),i=t[Oe];ab(i,t);let r=t[Ci];r!==null&&t[bo]===null&&(t[bo]=ky(r,t[ys])),vt(18),_h(i,t,t[Ut]),vt(19,t[Ut])}function ab(n,e){for(let t=e.length;t<n.blueprint.length;t++)e.push(n.blueprint[t])}function _h(n,e,t){eh(e);try{let i=n.viewQuery;i!==null&&pf(1,i,t);let r=n.template;r!==null&&Zy(n,e,r,1,t),n.firstCreatePass&&(n.firstCreatePass=!1),e[wi]?.finishViewCreation(n),n.staticContentQueries&&Uy(n,e),n.staticViewQueries&&pf(2,n.viewQuery,t);let s=n.components;s!==null&&lb(e,s)}catch(i){throw n.firstCreatePass&&(n.incompleteFirstPass=!0,n.firstCreatePass=!1),i}finally{e[Pe]&=-5,th()}}function lb(n,e){for(let t=0;t<e.length;t++)ob(n,e[t])}function zl(n,e,t,i){let r=He(null);try{let s=e.tView,a=n[Pe]&4096?4096:16,l=mh(n,s,t,a,null,e,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),c=n[e.index];l[Ir]=c;let u=n[wi];return u!==null&&(l[wi]=u.createEmbeddedView(s)),_h(s,l,t),l}finally{He(r)}}function Co(n,e){return!e||e.firstChild===null||Dy(n)}var cb;function xh(n,e){return cb(n,e)}var tr=(function(n){return n[n.Important=1]="Important",n[n.DashCase=2]="DashCase",n})(tr||{});function Qy(n){return(n.flags&32)===32}function ps(n,e,t,i,r){if(i!=null){let s,o=!1;Di(i)?s=i:Cr(i)&&(o=!0,i=i[Ci]);let a=oi(i);n===0&&t!==null?r==null?zy(e,t,a):Sl(e,t,a,r||null,!0):n===1&&t!==null?Sl(e,t,a,r||null,!0):n===2?RE(e,a,o):n===3&&e.destroyNode(a),s!=null&&Mb(e,n,s,t,r)}}function ub(n,e){e0(n,e),e[Ci]=null,e[Xn]=null}function db(n,e,t,i,r,s){i[Ci]=r,i[Xn]=e,Wl(n,i,t,1,r,s)}function e0(n,e){e[Si].changeDetectionScheduler?.notify(9),Wl(n,e,e[un],2,null,null)}function fb(n){let e=n[So];if(!e)return Gd(n[Oe],n);for(;e;){let t=null;if(Cr(e))t=e[So];else{let i=e[Jt];i&&(t=i)}if(!t){for(;e&&!e[qn]&&e!==n;)Cr(e)&&Gd(e[Oe],e),e=e[Qt];e===null&&(e=n),Cr(e)&&Gd(e[Oe],e),t=e&&e[qn]}e=t}}function Mh(n,e){let t=n[vs],i=t.indexOf(e);t.splice(i,1)}function Gl(n,e){if(Ss(e))return;let t=e[un];t.destroyNode&&Wl(n,e,t,3,null,null),fb(e)}function Gd(n,e){if(Ss(e))return;let t=He(null);try{e[Pe]&=-129,e[Pe]|=256,e[Rn]&&Md(e[Rn]),pb(n,e),hb(n,e),e[Oe].type===1&&e[un].destroy();let i=e[Ir];if(i!==null&&Di(e[Qt])){i!==e[Qt]&&Mh(i,e);let r=e[wi];r!==null&&r.detachView(n)}ff(e)}finally{He(t)}}function hb(n,e){let t=n.cleanup,i=e[hl];if(t!==null)for(let o=0;o<t.length-1;o+=2)if(typeof t[o]=="string"){let a=t[o+3];a>=0?i[a]():i[-a].unsubscribe(),o+=2}else{let a=i[t[o+1]];t[o].call(a)}i!==null&&(e[hl]=null);let r=e[Ki];if(r!==null){e[Ki]=null;for(let o=0;o<r.length;o++){let a=r[o];a()}}let s=e[pl];if(s!==null){e[pl]=null;for(let o of s)o.destroy()}}function pb(n,e){let t;if(n!=null&&(t=n.destroyHooks)!=null)for(let i=0;i<t.length;i+=2){let r=e[t[i]];if(!(r instanceof wo)){let s=t[i+1];if(Array.isArray(s))for(let o=0;o<s.length;o+=2){let a=r[s[o]],l=s[o+1];vt(4,a,l);try{l.call(a)}finally{vt(5,a,l)}}else{vt(4,r,s);try{s.call(r)}finally{vt(5,r,s)}}}}}function mb(n,e,t){return gb(n,e.parent,t)}function gb(n,e,t){let i=e;for(;i!==null&&i.type&168;)e=i,i=e.parent;if(i===null)return t[Ci];if(Lo(i)){let{encapsulation:r}=n.data[i.directiveStart+i.componentOffset];if(r===ai.None||r===ai.Emulated)return null}return Ii(i,t)}function yb(n,e,t){return _b(n,e,t)}function vb(n,e,t){return n.type&40?Ii(n,t):null}var _b=vb,dg;function Eh(n,e,t,i){let r=mb(n,i,e),s=e[un],o=i.parent||e[Xn],a=yb(o,i,e);if(r!=null)if(Array.isArray(t))for(let l=0;l<t.length;l++)cg(s,r,t[l],a,!1);else cg(s,r,t,a,!1);dg!==void 0&&dg(s,i,e,t,r)}function yo(n,e){if(e!==null){let t=e.type;if(t&3)return Ii(e,n);if(t&4)return gf(-1,n[e.index]);if(t&8){let i=e.child;if(i!==null)return yo(n,i);{let r=n[e.index];return Di(r)?gf(-1,r):oi(r)}}else{if(t&128)return yo(n,e.next);if(t&32)return xh(e,n)()||oi(n[e.index]);{let i=t0(n,e);if(i!==null){if(Array.isArray(i))return i[0];let r=Rr(n[si]);return yo(r,i)}else return yo(n,e.next)}}}return null}function t0(n,e){if(e!==null){let i=n[si][Xn],r=e.projection;return i.projection[r]}return null}function gf(n,e){let t=Jt+n+1;if(t<e.length){let i=e[t],r=i[Oe].firstChild;if(r!==null)return yo(i,r)}return e[Ar]}function bh(n,e,t,i,r,s,o){for(;t!=null;){if(t.type===128){t=t.next;continue}let a=i[t.index],l=t.type;if(o&&e===0&&(a&&Oo(oi(a),i),t.flags|=2),!Qy(t))if(l&8)bh(n,e,t.child,i,r,s,!1),ps(e,n,r,a,s);else if(l&32){let c=xh(t,i),u;for(;u=c();)ps(e,n,r,u,s);ps(e,n,r,a,s)}else l&16?xb(n,e,i,t,r,s):ps(e,n,r,a,s);t=o?t.projectionNext:t.next}}function Wl(n,e,t,i,r,s){bh(t,i,n.firstChild,e,r,s,!1)}function xb(n,e,t,i,r,s){let o=t[si],l=o[Xn].projection[i.projection];if(Array.isArray(l))for(let c=0;c<l.length;c++){let u=l[c];ps(e,n,r,u,s)}else{let c=l,u=o[Qt];Dy(i)&&(c.flags|=128),bh(n,e,c,u,r,s,!0)}}function Mb(n,e,t,i,r){let s=t[Ar],o=oi(t);s!==o&&ps(e,n,i,s,r);for(let a=Jt;a<t.length;a++){let l=t[a];Wl(l[Oe],l,n,e,i,s)}}function Eb(n,e,t,i,r){if(e)r?n.addClass(t,i):n.removeClass(t,i);else{let s=i.indexOf("-")===-1?void 0:tr.DashCase;r==null?n.removeStyle(t,i,s):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),s|=tr.Important),n.setStyle(t,i,r,s))}}function wl(n,e,t,i,r=!1){for(;t!==null;){if(t.type===128){t=r?t.projectionNext:t.next;continue}let s=e[t.index];s!==null&&i.push(oi(s)),Di(s)&&bb(s,i);let o=t.type;if(o&8)wl(n,e,t.child,i);else if(o&32){let a=xh(t,e),l;for(;l=a();)i.push(l)}else if(o&16){let a=t0(e,t);if(Array.isArray(a))i.push(...a);else{let l=Rr(e[si]);wl(l[Oe],l,a,i,!0)}}t=r?t.projectionNext:t.next}return i}function bb(n,e){for(let t=Jt;t<n.length;t++){let i=n[t],r=i[Oe].firstChild;r!==null&&wl(i[Oe],i,r,e)}n[Ar]!==n[Ci]&&e.push(n[Ar])}function n0(n){if(n[Hd]!==null){for(let e of n[Hd])e.impl.addSequence(e);n[Hd].length=0}}var i0=[];function Sb(n){return n[Rn]??wb(n)}function wb(n){let e=i0.pop()??Object.create(Cb);return e.lView=n,e}function Tb(n){n.lView[Rn]!==n&&(n.lView=null,i0.push(n))}var Cb=ln(Ot({},uo),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{Ol(n.lView)},consumerOnSignalRead(){this.lView[Rn]=this}});function Db(n){let e=n[Rn]??Object.create(Ib);return e.lView=n,e}var Ib=ln(Ot({},uo),{consumerIsAlwaysLive:!0,kind:"template",consumerMarkedDirty:n=>{let e=Rr(n.lView);for(;e&&!r0(e[Oe]);)e=Rr(e);e&&Zg(e)},consumerOnSignalRead(){this.lView[Rn]=this}});function r0(n){return n.type!==2}function s0(n){if(n[pl]===null)return;let e=!0;for(;e;){let t=!1;for(let i of n[pl])i.dirty&&(t=!0,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));e=t&&!!(n[Pe]&8192)}}var Ab=100;function o0(n,e=!0,t=0){let r=n[Si].rendererFactory,s=!1;s||r.begin?.();try{Rb(n,t)}catch(o){throw e&&sb(n,o),o}finally{s||r.end?.()}}function Rb(n,e){let t=ty();try{Jm(!0),yf(n,e);let i=0;for(;Fl(n);){if(i===Ab)throw new et(103,!1);i++,yf(n,1)}}finally{Jm(t)}}function Nb(n,e,t,i){if(Ss(e))return;let r=e[Pe],s=!1,o=!1;eh(e);let a=!0,l=null,c=null;s||(r0(n)?(c=Sb(e),l=ja(c)):md()===null?(a=!1,c=Db(e),l=ja(c)):e[Rn]&&(Md(e[Rn]),e[Rn]=null));try{Yg(e),IM(n.bindingStartIndex),t!==null&&Zy(n,e,t,2,i);let u=(r&3)===3;if(!s)if(u){let h=n.preOrderCheckHooks;h!==null&&il(e,h,null)}else{let h=n.preOrderHooks;h!==null&&rl(e,h,0,null),Vd(e,0)}if(o||Pb(e),s0(e),a0(e,0),n.contentQueries!==null&&Uy(n,e),!s)if(u){let h=n.contentCheckHooks;h!==null&&il(e,h)}else{let h=n.contentHooks;h!==null&&rl(e,h,1),Vd(e,1)}Fb(n,e);let d=n.components;d!==null&&c0(e,d,0);let f=n.viewQuery;if(f!==null&&pf(2,f,i),!s)if(u){let h=n.viewCheckHooks;h!==null&&il(e,h)}else{let h=n.viewHooks;h!==null&&rl(e,h,2),Vd(e,2)}if(n.firstUpdatePass===!0&&(n.firstUpdatePass=!1),e[Bd]){for(let h of e[Bd])h();e[Bd]=null}s||(n0(e),e[Pe]&=-73)}catch(u){throw s||Ol(e),u}finally{c!==null&&(_d(c,l),a&&Tb(c)),th()}}function a0(n,e){for(let t=Ry(n);t!==null;t=Ny(t))for(let i=Jt;i<t.length;i++){let r=t[i];l0(r,e)}}function Pb(n){for(let e=Ry(n);e!==null;e=Ny(e)){if(!(e[Pe]&2))continue;let t=e[vs];for(let i=0;i<t.length;i++){let r=t[i];Zg(r)}}}function Lb(n,e,t){vt(18);let i=er(e,n);l0(i,t),vt(19,i[Ut])}function l0(n,e){Zf(n)&&yf(n,e)}function yf(n,e){let i=n[Oe],r=n[Pe],s=n[Rn],o=!!(e===0&&r&16);if(o||=!!(r&64&&e===0),o||=!!(r&1024),o||=!!(s?.dirty&&xd(s)),o||=!1,s&&(s.dirty=!1),n[Pe]&=-9217,o)Nb(i,n,i.template,n[Ut]);else if(r&8192){s0(n),a0(n,1);let a=i.components;a!==null&&c0(n,a,1),n0(n)}}function c0(n,e,t){for(let i=0;i<e.length;i++)Lb(n,e[i],t)}function Fb(n,e){let t=n.hostBindingOpCodes;if(t!==null)try{for(let i=0;i<t.length;i++){let r=t[i];if(r<0)Nr(~r);else{let s=r,o=t[++i],a=t[++i];RM(o,s);let l=e[s];vt(24,l),a(2,l),vt(25,l)}}}finally{Nr(-1)}}function Sh(n,e){let t=ty()?64:1088;for(n[Si].changeDetectionScheduler?.notify(e);n;){n[Pe]|=t;let i=Rr(n);if(gl(n)&&!i)return n;n=i}return null}function u0(n,e,t,i){return[n,!0,0,e,null,i,null,t,null,null]}function d0(n,e){let t=Jt+e;if(t<n.length)return n[t]}function jl(n,e,t,i=!0){let r=e[Oe];if(Ob(r,e,n,t),i){let o=gf(t,n),a=e[un],l=a.parentNode(n[Ar]);l!==null&&db(r,n[Xn],a,e,l,o)}let s=e[bo];s!==null&&s.firstChild!==null&&(s.firstChild=null)}function f0(n,e){let t=Do(n,e);return t!==void 0&&Gl(t[Oe],t),t}function Do(n,e){if(n.length<=Jt)return;let t=Jt+e,i=n[t];if(i){let r=i[Ir];r!==null&&r!==n&&Mh(r,i),e>0&&(n[t-1][qn]=i[qn]);let s=ul(n,Jt+e);ub(i[Oe],i);let o=s[wi];o!==null&&o.detachView(s[Oe]),i[Qt]=null,i[qn]=null,i[Pe]&=-129}return i}function Ob(n,e,t,i){let r=Jt+i,s=t.length;i>0&&(t[r-1][qn]=e),i<s-Jt?(e[qn]=t[r],Fg(t,Jt+i,e)):(t.push(e),e[qn]=null),e[Qt]=t;let o=e[Ir];o!==null&&t!==o&&h0(o,e);let a=e[wi];a!==null&&a.insertView(n),rf(e),e[Pe]|=128}function h0(n,e){let t=n[vs],i=e[Qt];if(Cr(i))n[Pe]|=2;else{let r=i[Qt][si];e[si]!==r&&(n[Pe]|=2)}t===null?n[vs]=[e]:t.push(e)}var wh=class{_lView;_cdRefInjectingView;notifyErrorHandler;_appRef=null;_attachedToViewContainer=!1;get rootNodes(){let e=this._lView,t=e[Oe];return wl(t,e,t.firstChild,[])}constructor(e,t,i=!0){this._lView=e,this._cdRefInjectingView=t,this.notifyErrorHandler=i}get context(){return this._lView[Ut]}set context(e){this._lView[Ut]=e}get destroyed(){return Ss(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let e=this._lView[Qt];if(Di(e)){let t=e[ml],i=t?t.indexOf(this):-1;i>-1&&(Do(e,i),ul(t,i))}this._attachedToViewContainer=!1}Gl(this._lView[Oe],this._lView)}onDestroy(e){Jg(this._lView,e)}markForCheck(){Sh(this._cdRefInjectingView||this._lView,4)}detach(){this._lView[Pe]&=-129}reattach(){rf(this._lView),this._lView[Pe]|=128}detectChanges(){this._lView[Pe]|=1024,o0(this._lView,this.notifyErrorHandler)}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new et(902,!1);this._attachedToViewContainer=!0}detachFromAppRef(){this._appRef=null;let e=gl(this._lView),t=this._lView[Ir];t!==null&&!e&&Mh(t,this._lView),e0(this._lView[Oe],this._lView)}attachToAppRef(e){if(this._attachedToViewContainer)throw new et(902,!1);this._appRef=e;let t=gl(this._lView),i=this._lView[Ir];i!==null&&!t&&h0(i,this._lView),rf(this._lView)}};var Io=(()=>{class n{static __NG_ELEMENT_ID__=Bb}return n})(),kb=Io,Ub=class extends kb{_declarationLView;_declarationTContainer;elementRef;constructor(e,t,i){super(),this._declarationLView=e,this._declarationTContainer=t,this.elementRef=i}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,t){return this.createEmbeddedViewImpl(e,t)}createEmbeddedViewImpl(e,t,i){let r=zl(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:t,dehydratedView:i});return new wh(r)}};function Bb(){return Th(nr(),mt())}function Th(n,e){return n.type&4?new Ub(e,n,Ts(n,e)):null}function $l(n,e,t,i,r){let s=n.data[e];if(s===null)s=Hb(n,e,t,i,r),AM()&&(s.flags|=32);else if(s.type&64){s.type=t,s.value=i,s.attrs=r;let o=TM();s.injectorIndex=o===null?-1:o.injectorIndex}return ws(s,!0),s}function Hb(n,e,t,i,r){let s=Qg(),o=ey(),a=o?s:s&&s.parent,l=n.data[e]=zb(n,a,t,e,i,r);return Vb(n,l,s,o),l}function Vb(n,e,t,i){n.firstChild===null&&(n.firstChild=e),t!==null&&(i?t.child==null&&e.parent!==null&&(t.child=e):t.next===null&&(t.next=e,e.prev=t))}function zb(n,e,t,i,r,s){let o=e?e.injectorIndex:-1,a=0;return bM()&&(a|=128),{type:t,index:i,insertBeforeIndex:null,injectorIndex:o,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,namespace:cy(),attrs:s,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:e,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}var ZN=new RegExp(`^(\\d+)*(${_E}|${vE})*(.*)`);var Gb=()=>null;function Ao(n,e){return Gb(n,e)}var Wb=class{},p0=class{},vf=class{resolveComponentFactory(e){throw Error(`No component factory found for ${$n(e)}.`)}},Ch=class{static NULL=new vf},Ms=class{};var jb=(()=>{class n{static \u0275prov=Tt({token:n,providedIn:"root",factory:()=>null})}return n})();var Wd={},_f=class{injector;parentInjector;constructor(e,t){this.injector=e,this.parentInjector=t}get(e,t,i){i=Nl(i);let r=this.injector.get(e,Wd,i);return r!==Wd||t===Wd?r:this.parentInjector.get(e,t,i)}};function fg(n,e,t){let i=t?n.styles:null,r=t?n.classes:null,s=0;if(e!==null)for(let o=0;o<e.length;o++){let a=e[o];if(typeof a=="number")s=a;else if(s==1)r=Yd(r,a);else if(s==2){let l=a,c=e[++o];i=Yd(i,l+": "+c+";")}}t?n.styles=i:n.stylesWithoutHost=i,t?n.classes=r:n.classesWithoutHost=r}function m0(n,e=ze.Default){let t=mt();if(t===null)return ft(n,e);let i=nr();return xy(i,t,jn(n),e)}function g0(n,e,t,i,r){let s=i===null?null:{"":-1},o=r(n,t);if(o!==null){let a,l=null,c=null,u=qb(o);u===null?a=o:[a,l,c]=u,Zb(n,e,t,a,s,l,c)}s!==null&&i!==null&&$b(t,i,s)}function $b(n,e,t){let i=n.localNames=[];for(let r=0;r<e.length;r+=2){let s=t[e[r+1]];if(s==null)throw new et(-301,!1);i.push(e[r],s)}}function qb(n){let e=null,t=!1;for(let o=0;o<n.length;o++){let a=n[o];if(o===0&&Fr(a)&&(e=a),a.findHostDirectiveDefs!==null){t=!0;break}}if(!t)return null;let i=null,r=null,s=null;for(let o of n)o.findHostDirectiveDefs!==null&&(i??=[],r??=new Map,s??=new Map,Xb(o,i,s,r)),o===e&&(i??=[],i.push(o));return i!==null?(i.push(...e===null?n:n.slice(1)),[i,r,s]):null}function Xb(n,e,t,i){let r=e.length;n.findHostDirectiveDefs(n,e,i),t.set(n,[r,e.length-1])}function Yb(n,e,t){e.componentOffset=t,(n.components??=[]).push(e.index)}function Zb(n,e,t,i,r,s,o){let a=i.length,l=!1;for(let f=0;f<a;f++){let h=i[f];!l&&Fr(h)&&(l=!0,Yb(n,t,f)),XM(gy(t,e),n,h.type)}nS(t,n.data.length,a);for(let f=0;f<a;f++){let h=i[f];h.providersResolver&&h.providersResolver(h)}let c=!1,u=!1,d=Xy(n,e,a,null);a>0&&(t.directiveToIndex=new Map);for(let f=0;f<a;f++){let h=i[f];if(t.mergedAttrs=rh(t.mergedAttrs,h.hostAttrs),Kb(n,t,e,d,h),tS(d,h,r),o!==null&&o.has(h)){let[y,m]=o.get(h);t.directiveToIndex.set(h.type,[d,y+t.directiveStart,m+t.directiveStart])}else(s===null||!s.has(h))&&t.directiveToIndex.set(h.type,d);h.contentQueries!==null&&(t.flags|=4),(h.hostBindings!==null||h.hostAttrs!==null||h.hostVars!==0)&&(t.flags|=64);let g=h.type.prototype;!c&&(g.ngOnChanges||g.ngOnInit||g.ngDoCheck)&&((n.preOrderHooks??=[]).push(t.index),c=!0),!u&&(g.ngOnChanges||g.ngDoCheck)&&((n.preOrderCheckHooks??=[]).push(t.index),u=!0),d++}Jb(n,t,s)}function Jb(n,e,t){for(let i=e.directiveStart;i<e.directiveEnd;i++){let r=n.data[i];if(t===null||!t.has(r))hg(0,e,r,i),hg(1,e,r,i),mg(e,i,!1);else{let s=t.get(r);pg(0,e,s,i),pg(1,e,s,i),mg(e,i,!0)}}}function hg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o;n===0?o=e.inputs??={}:o=e.outputs??={},o[s]??=[],o[s].push(i),y0(e,s)}}function pg(n,e,t,i){let r=n===0?t.inputs:t.outputs;for(let s in r)if(r.hasOwnProperty(s)){let o=r[s],a;n===0?a=e.hostDirectiveInputs??={}:a=e.hostDirectiveOutputs??={},a[o]??=[],a[o].push(i,s),y0(e,o)}}function y0(n,e){e==="class"?n.flags|=8:e==="style"&&(n.flags|=16)}function mg(n,e,t){let{attrs:i,inputs:r,hostDirectiveInputs:s}=n;if(i===null||!t&&r===null||t&&s===null||hh(n)){n.initialInputs??=[],n.initialInputs.push(null);return}let o=null,a=0;for(;a<i.length;){let l=i[a];if(l===0){a+=4;continue}else if(l===5){a+=2;continue}else if(typeof l=="number")break;if(!t&&r.hasOwnProperty(l)){let c=r[l];for(let u of c)if(u===e){o??=[],o.push(l,i[a+1]);break}}else if(t&&s.hasOwnProperty(l)){let c=s[l];for(let u=0;u<c.length;u+=2)if(c[u]===e){o??=[],o.push(c[u+1],i[a+1]);break}}a+=2}n.initialInputs??=[],n.initialInputs.push(o)}function Kb(n,e,t,i,r){n.data[i]=r;let s=r.factory||(r.factory=xo(r.type,!0)),o=new wo(s,Fr(r),m0);n.blueprint[i]=o,t[i]=o,Qb(n,e,i,Xy(n,t,r.hostVars,li),r)}function Qb(n,e,t,i,r){let s=r.hostBindings;if(s){let o=n.hostBindingOpCodes;o===null&&(o=n.hostBindingOpCodes=[]);let a=~e.index;eS(o)!=a&&o.push(a),o.push(t,i,s)}}function eS(n){let e=n.length;for(;e>0;){let t=n[--e];if(typeof t=="number"&&t<0)return t}return 0}function tS(n,e,t){if(t){if(e.exportAs)for(let i=0;i<e.exportAs.length;i++)t[e.exportAs[i]]=n;Fr(e)&&(t[""]=n)}}function nS(n,e,t){n.flags|=1,n.directiveStart=e,n.directiveEnd=e+t,n.providerIndexes=e}function v0(n,e,t,i,r,s,o,a){let l=e.consts,c=_s(l,o),u=$l(e,n,2,i,c);return s&&g0(e,t,u,_s(l,a),r),u.mergedAttrs=rh(u.mergedAttrs,u.attrs),u.attrs!==null&&fg(u,u.attrs,!1),u.mergedAttrs!==null&&fg(u,u.mergedAttrs,!0),e.queries!==null&&e.queries.elementStart(e,u),u}function _0(n,e){dy(n,e),Wg(e)&&n.queries.elementEnd(e)}var xf=class extends Ch{ngModule;constructor(e){super(),this.ngModule=e}resolveComponentFactory(e){let t=Mo(e);return new Tl(t,this.ngModule)}};function iS(n){return Object.keys(n).map(e=>{let[t,i,r]=n[e],s={propName:t,templateName:e,isSignal:(i&Vl.SignalBased)!==0};return r&&(s.transform=r),s})}function rS(n){return Object.keys(n).map(e=>({propName:n[e],templateName:e}))}function sS(n,e,t){let i=e instanceof Qi?e:e?.injector;return i&&n.getStandaloneInjector!==null&&(i=n.getStandaloneInjector(i)||i),i?new _f(t,i):t}function oS(n){let e=n.get(Ms,null);if(e===null)throw new et(407,!1);let t=n.get(jb,null),i=n.get(xs,null);return{rendererFactory:e,sanitizer:t,changeDetectionScheduler:i}}function aS(n,e){let t=(n.selectors[0][0]||"div").toLowerCase();return Vy(e,t,t==="svg"?fM:t==="math"?hM:null)}var Tl=class extends p0{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=iS(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=rS(this.componentDef.outputs),this.cachedOutputs}constructor(e,t){super(),this.componentDef=e,this.ngModule=t,this.componentType=e.type,this.selector=WE(e.selectors),this.ngContentSelectors=e.ngContentSelectors??[],this.isBoundToModule=!!t}create(e,t,i,r){vt(22);let s=He(null);try{let o=this.componentDef,a=i?["ng-version","19.2.25"]:jE(this.componentDef.selectors[0]),l=ph(0,null,null,1,0,null,null,null,null,[a],null),c=sS(o,r||this.ngModule,e),u=oS(c),d=u.rendererFactory.createRenderer(null,o),f=i?YE(d,i,o.encapsulation,c):aS(o,d),h=mh(null,l,null,512|qy(o),null,null,u,d,c,null,ky(f,c,!0));h[xn]=f,eh(h);let g=null;try{let y=v0(xn,l,h,"#host",()=>[this.componentDef],!0,0);f&&(Gy(d,f,y),Oo(f,h)),yh(l,h,y),By(l,y,h),_0(l,y),t!==void 0&&lS(y,this.ngContentSelectors,t),g=er(y.index,h),h[Ut]=g[Ut],_h(l,h,null)}catch(y){throw g!==null&&ff(g),ff(h),y}finally{vt(23),th()}return new Mf(this.componentType,h)}finally{He(s)}}},Mf=class extends Wb{_rootLView;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(e,t){super(),this._rootLView=t,this._tNode=Yf(t[Oe],xn),this.location=Ts(this._tNode,t),this.instance=er(this._tNode.index,t)[Ut],this.hostView=this.changeDetectorRef=new wh(t,void 0,!1),this.componentType=e}setInput(e,t){let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(e)&&Object.is(this.previousInputValues.get(e),t))return;let r=this._rootLView,s=vh(i,r[Oe],r,e,t);this.previousInputValues.set(e,t);let o=er(i.index,r);Sh(o,1)}get injector(){return new Dr(this._tNode,this._rootLView)}destroy(){this.hostView.destroy()}onDestroy(e){this.hostView.onDestroy(e)}};function lS(n,e,t){let i=n.projection=[];for(let r=0;r<e.length;r++){let s=t[r];i.push(s!=null&&s.length?Array.from(s):null)}}var ql=(()=>{class n{static __NG_ELEMENT_ID__=cS}return n})();function cS(){let n=nr();return M0(n,mt())}var uS=ql,x0=class extends uS{_lContainer;_hostTNode;_hostLView;constructor(e,t,i){super(),this._lContainer=e,this._hostTNode=t,this._hostLView=i}get element(){return Ts(this._hostTNode,this._hostLView)}get injector(){return new Dr(this._hostTNode,this._hostLView)}get parentInjector(){let e=sh(this._hostTNode,this._hostLView);if(hy(e)){let t=vl(e,this._hostLView),i=yl(e),r=t[Oe].data[i+8];return new Dr(r,t)}else return new Dr(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1)}get(e){let t=gg(this._lContainer);return t!==null&&t[e]||null}get length(){return this._lContainer.length-Jt}createEmbeddedView(e,t,i){let r,s;typeof i=="number"?r=i:i!=null&&(r=i.index,s=i.injector);let o=Ao(this._lContainer,e.ssrId),a=e.createEmbeddedViewImpl(t||{},s,o);return this.insertImpl(a,r,Co(this._hostTNode,o)),a}createComponent(e,t,i,r,s){let o=e&&!aM(e),a;if(o)a=t;else{let g=t||{};a=g.index,i=g.injector,r=g.projectableNodes,s=g.environmentInjector||g.ngModuleRef}let l=o?e:new Tl(Mo(e)),c=i||this.parentInjector;if(!s&&l.ngModule==null){let y=(o?c:this.parentInjector).get(Qi,null);y&&(s=y)}let u=Mo(l.componentType??{}),d=Ao(this._lContainer,u?.id??null),f=d?.firstChild??null,h=l.create(c,r,f,s);return this.insertImpl(h.hostView,a,Co(this._hostTNode,d)),h}insert(e,t){return this.insertImpl(e,t,!0)}insertImpl(e,t,i){let r=e._lView;if(gM(r)){let a=this.indexOf(e);if(a!==-1)this.detach(a);else{let l=r[Qt],c=new x0(l,l[Xn],l[Qt]);c.detach(c.indexOf(e))}}let s=this._adjustIndex(t),o=this._lContainer;return jl(o,r,s,i),e.attachToViewContainerRef(),Fg(jd(o),s,e),e}move(e,t){return this.insert(e,t)}indexOf(e){let t=gg(this._lContainer);return t!==null?t.indexOf(e):-1}remove(e){let t=this._adjustIndex(e,-1),i=Do(this._lContainer,t);i&&(ul(jd(this._lContainer),t),Gl(i[Oe],i))}detach(e){let t=this._adjustIndex(e,-1),i=Do(this._lContainer,t);return i&&ul(jd(this._lContainer),t)!=null?new wh(i):null}_adjustIndex(e,t=0){return e??this.length+t}};function gg(n){return n[ml]}function jd(n){return n[ml]||(n[ml]=[])}function M0(n,e){let t,i=e[n.index];return Di(i)?t=i:(t=u0(i,e,null,n),e[n.index]=t,gh(e,t)),fS(t,e,n,i),new x0(t,n,e)}function dS(n,e){let t=n[un],i=t.createComment(""),r=Ii(e,n),s=t.parentNode(r);return Sl(t,s,i,t.nextSibling(r),!1),i}var fS=mS,hS=()=>!1;function pS(n,e,t){return hS(n,e,t)}function mS(n,e,t,i){if(n[Ar])return;let r;t.type&8?r=oi(i):r=dS(e,t),n[Ar]=r}var Ef=class n{queryList;matches=null;constructor(e){this.queryList=e}clone(){return new n(this.queryList)}setDirty(){this.queryList.setDirty()}},bf=class n{queries;constructor(e=[]){this.queries=e}createEmbeddedView(e){let t=e.queries;if(t!==null){let i=e.contentQueries!==null?e.contentQueries[0]:t.length,r=[];for(let s=0;s<i;s++){let o=t.getByIndex(s),a=this.queries[o.indexInDeclarationView];r.push(a.clone())}return new n(r)}return null}insertView(e){this.dirtyQueriesWithMatches(e)}detachView(e){this.dirtyQueriesWithMatches(e)}finishViewCreation(e){this.dirtyQueriesWithMatches(e)}dirtyQueriesWithMatches(e){for(let t=0;t<this.queries.length;t++)Dh(e,t).matches!==null&&this.queries[t].setDirty()}},Sf=class{flags;read;predicate;constructor(e,t,i=null){this.flags=t,this.read=i,typeof e=="string"?this.predicate=bS(e):this.predicate=e}},wf=class n{queries;constructor(e=[]){this.queries=e}elementStart(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(e,t)}elementEnd(e){for(let t=0;t<this.queries.length;t++)this.queries[t].elementEnd(e)}embeddedTView(e){let t=null;for(let i=0;i<this.length;i++){let r=t!==null?t.length:0,s=this.getByIndex(i).embeddedTView(e,r);s&&(s.indexInDeclarationView=i,t!==null?t.push(s):t=[s])}return t!==null?new n(t):null}template(e,t){for(let i=0;i<this.queries.length;i++)this.queries[i].template(e,t)}getByIndex(e){return this.queries[e]}get length(){return this.queries.length}track(e){this.queries.push(e)}},Tf=class n{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=!1;_declarationNodeIndex;_appliesToNextNode=!0;constructor(e,t=-1){this.metadata=e,this._declarationNodeIndex=t}elementStart(e,t){this.isApplyingToNode(t)&&this.matchTNode(e,t)}elementEnd(e){this._declarationNodeIndex===e.index&&(this._appliesToNextNode=!1)}template(e,t){this.elementStart(e,t)}embeddedTView(e,t){return this.isApplyingToNode(e)?(this.crossesNgTemplate=!0,this.addMatch(-e.index,t),new n(this.metadata)):null}isApplyingToNode(e){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let t=this._declarationNodeIndex,i=e.parent;for(;i!==null&&i.type&8&&i.index!==t;)i=i.parent;return t===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(e,t){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let s=i[r];this.matchTNodeWithReadOption(e,t,gS(t,s)),this.matchTNodeWithReadOption(e,t,sl(t,e,s,!1,!1))}else i===Io?t.type&4&&this.matchTNodeWithReadOption(e,t,-1):this.matchTNodeWithReadOption(e,t,sl(t,e,i,!1,!1))}matchTNodeWithReadOption(e,t,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===Fo||r===ql||r===Io&&t.type&4)this.addMatch(t.index,-2);else{let s=sl(t,e,r,!1,!1);s!==null&&this.addMatch(t.index,s)}else this.addMatch(t.index,i)}}addMatch(e,t){this.matches===null?this.matches=[e,t]:this.matches.push(e,t)}};function gS(n,e){let t=n.localNames;if(t!==null){for(let i=0;i<t.length;i+=2)if(t[i]===e)return t[i+1]}return null}function yS(n,e){return n.type&11?Ts(n,e):n.type&4?Th(n,e):null}function vS(n,e,t,i){return t===-1?yS(e,n):t===-2?_S(n,e,i):_l(n,n[Oe],t,e)}function _S(n,e,t){if(t===Fo)return Ts(e,n);if(t===Io)return Th(e,n);if(t===ql)return M0(e,n)}function E0(n,e,t,i){let r=e[wi].queries[i];if(r.matches===null){let s=n.data,o=t.matches,a=[];for(let l=0;o!==null&&l<o.length;l+=2){let c=o[l];if(c<0)a.push(null);else{let u=s[c];a.push(vS(e,u,o[l+1],t.metadata.read))}}r.matches=a}return r.matches}function Cf(n,e,t,i){let r=n.queries.getByIndex(t),s=r.matches;if(s!==null){let o=E0(n,e,r,t);for(let a=0;a<s.length;a+=2){let l=s[a];if(l>0)i.push(o[a/2]);else{let c=s[a+1],u=e[-l];for(let d=Jt;d<u.length;d++){let f=u[d];f[Ir]===f[Qt]&&Cf(f[Oe],f,c,i)}if(u[vs]!==null){let d=u[vs];for(let f=0;f<d.length;f++){let h=d[f];Cf(h[Oe],h,c,i)}}}}}return i}function xS(n,e){return n[wi].queries[e].queryList}function MS(n,e,t){let i=new df((t&4)===4);return _M(n,e,i,i.destroy),(e[wi]??=new bf).queries.push(new Ef(i))-1}function ES(n,e,t){let i=Nn();return i.firstCreatePass&&(SS(i,new Sf(n,e,t),-1),(e&2)===2&&(i.staticViewQueries=!0)),MS(i,mt(),e)}function bS(n){return n.split(",").map(e=>e.trim())}function SS(n,e,t){n.queries===null&&(n.queries=new wf),n.queries.track(new Tf(e,t))}function Dh(n,e){return n.queries.getByIndex(e)}function wS(n,e){let t=n[Oe],i=Dh(t,e);return i.crossesNgTemplate?Cf(t,n,e,[]):E0(t,n,i,e)}var Df=class{};var Cl=class extends Df{injector;componentFactoryResolver=new xf(this);instance=null;constructor(e){super();let t=new Eo([...e.providers,{provide:Df,useValue:this},{provide:Ch,useValue:this.componentFactoryResolver}],e.parent||qf(),e.debugName,new Set(["environment"]));this.injector=t,e.runEnvironmentInitializers&&t.resolveInjectorInitializers()}destroy(){this.injector.destroy()}onDestroy(e){this.injector.onDestroy(e)}};function TS(n,e,t=null){return new Cl({providers:n,parent:e,debugName:t,runEnvironmentInitializers:!0}).injector}var CS=(()=>{class n{_injector;cachedInjectors=new Map;constructor(t){this._injector=t}getOrCreateStandaloneInjector(t){if(!t.standalone)return null;if(!this.cachedInjectors.has(t)){let i=Ug(!1,t.type),r=i.length>0?TS([i],this._injector,`Standalone[${t.type.name}]`):null;this.cachedInjectors.set(t,r)}return this.cachedInjectors.get(t)}ngOnDestroy(){try{for(let t of this.cachedInjectors.values())t!==null&&t.destroy()}finally{this.cachedInjectors.clear()}}static \u0275prov=Tt({token:n,providedIn:"environment",factory:()=>new n(ft(Qi))})}return n})();function ci(n){return Cg(()=>{let e=NS(n),t=ln(Ot({},e),{decls:n.decls,vars:n.vars,template:n.template,consts:n.consts||null,ngContentSelectors:n.ngContentSelectors,onPush:n.changeDetection===Iy.OnPush,directiveDefs:null,pipeDefs:null,dependencies:e.standalone&&n.dependencies||null,getStandaloneInjector:e.standalone?r=>r.get(CS).getOrCreateStandaloneInjector(t):null,getExternalStyles:null,signals:n.signals??!1,data:n.data||{},encapsulation:n.encapsulation||ai.Emulated,styles:n.styles||_n,_:null,schemas:n.schemas||null,tView:null,id:""});e.standalone&&Hl("NgStandalone"),PS(t);let i=n.dependencies;return t.directiveDefs=yg(i,!1),t.pipeDefs=yg(i,!0),t.id=LS(t),t})}function DS(n){return Mo(n)||qx(n)}function IS(n){return n!==null}function Ih(n){return Cg(()=>({type:n.type,bootstrap:n.bootstrap||_n,declarations:n.declarations||_n,imports:n.imports||_n,exports:n.exports||_n,transitiveCompileScopes:null,schemas:n.schemas||null,id:n.id||null}))}function AS(n,e){if(n==null)return gs;let t={};for(let i in n)if(n.hasOwnProperty(i)){let r=n[i],s,o,a,l;Array.isArray(r)?(a=r[0],s=r[1],o=r[2]??s,l=r[3]||null):(s=r,o=r,a=Vl.None,l=null),t[s]=[i,a,l],e[s]=o}return t}function RS(n){if(n==null)return gs;let e={};for(let t in n)n.hasOwnProperty(t)&&(e[n[t]]=t);return e}function NS(n){let e={};return{type:n.type,providersResolver:null,factory:null,hostBindings:n.hostBindings||null,hostVars:n.hostVars||0,hostAttrs:n.hostAttrs||null,contentQueries:n.contentQueries||null,declaredInputs:e,inputConfig:n.inputs||gs,exportAs:n.exportAs||null,standalone:n.standalone??!0,signals:n.signals===!0,selectors:n.selectors||_n,viewQuery:n.viewQuery||null,features:n.features||null,setInput:null,findHostDirectiveDefs:null,hostDirectives:null,inputs:AS(n.inputs,e),outputs:RS(n.outputs),debugInfo:null}}function PS(n){n.features?.forEach(e=>e(n))}function yg(n,e){if(!n)return null;let t=e?Xx:DS;return()=>(typeof n=="function"?n():n).map(i=>t(i)).filter(IS)}function LS(n){let e=0,t=typeof n.consts=="function"?"":n.consts,i=[n.selectors,n.ngContentSelectors,n.hostVars,n.hostAttrs,t,n.vars,n.decls,n.encapsulation,n.standalone,n.signals,n.exportAs,JSON.stringify(n.inputs),JSON.stringify(n.outputs),Object.getOwnPropertyNames(n.type.prototype),!!n.contentQueries,!!n.viewQuery];for(let s of i.join("|"))e=Math.imul(31,e)+s.charCodeAt(0)<<0;return e+=2147483648,"c"+e}function Pr(n,e,t){let i=n[e];return Object.is(i,t)?!1:(n[e]=t,!0)}function FS(n,e,t,i){let r=Pr(n,e,t);return Pr(n,e+1,i)||r}function OS(n,e,t,i,r,s,o,a,l){let c=e.consts,u=$l(e,n,4,o||null,a||null);Kg()&&g0(e,t,u,_s(c,l),Ky),u.mergedAttrs=rh(u.mergedAttrs,u.attrs),dy(e,u);let d=u.tView=ph(2,u,i,r,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,c,null);return e.queries!==null&&(e.queries.template(e,u),d.queries=e.queries.embeddedTView(u)),u}function If(n,e,t,i,r,s,o,a,l,c){let u=t+xn,d=e.firstCreatePass?OS(u,e,n,i,r,s,o,a,l):e.data[u];ws(d,!1);let f=kS(e,n,d,t);nh()&&Eh(e,n,f,d),Oo(f,n);let h=u0(f,n,f,d);return n[u]=h,gh(n,h),pS(h,d,n),Xf(d)&&yh(e,n,d),l!=null&&Jy(n,d,c),d}function Bt(n,e,t,i,r,s,o,a){let l=mt(),c=Nn(),u=_s(c.consts,s);return If(l,c,n,e,t,i,r,u,o,a),Bt}var kS=US;function US(n,e,t,i){return ih(!0),e[un].createComment("")}var b0=new it("");var BS=(()=>{class n{static \u0275prov=Tt({token:n,providedIn:"root",factory:()=>new Af})}return n})(),Af=class{queuedEffectCount=0;queues=new Map;schedule(e){this.enqueue(e)}remove(e){let t=e.zone,i=this.queues.get(t);i.has(e)&&(i.delete(e),this.queuedEffectCount--)}enqueue(e){let t=e.zone;this.queues.has(t)||this.queues.set(t,new Set);let i=this.queues.get(t);i.has(e)||(this.queuedEffectCount++,i.add(e))}flush(){for(;this.queuedEffectCount>0;)for(let[e,t]of this.queues)e===null?this.flushQueue(t):e.run(()=>this.flushQueue(t))}flushQueue(e){for(let t of e)e.delete(t),this.queuedEffectCount--,t.run()}};function S0(n){return!!n&&typeof n.then=="function"}function HS(n){return!!n&&typeof n.subscribe=="function"}var VS=new it("");var w0=(()=>{class n{resolve;reject;initialized=!1;done=!1;donePromise=new Promise((t,i)=>{this.resolve=t,this.reject=i});appInits=Ve(VS,{optional:!0})??[];injector=Ve(To);constructor(){}runInitializers(){if(this.initialized)return;let t=[];for(let r of this.appInits){let s=Vg(this.injector,r);if(S0(s))t.push(s);else if(HS(s)){let o=new Promise((a,l)=>{s.subscribe({complete:a,error:l})});t.push(o)}}let i=()=>{this.done=!0,this.resolve()};Promise.all(t).then(()=>{i()}).catch(r=>{this.reject(r)}),t.length===0&&i(),this.initialized=!0}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Tt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})(),zS=new it("");function GS(){bd(()=>{throw new et(600,!1)})}function WS(n){return n.isBoundToModule}var jS=10;var Ro=(()=>{class n{_runningTick=!1;_destroyed=!1;_destroyListeners=[];_views=[];internalErrorHandler=Ve(lE);afterRenderManager=Ve(ME);zonelessEnabled=Ve(oh);rootEffectScheduler=Ve(BS);dirtyFlags=0;tracingSnapshot=null;externalTestViews=new Set;afterTick=new Zi;get allViews(){return[...this.externalTestViews.keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];isStable=Ve(Ul).hasPendingTasks.pipe(Od(t=>!t));constructor(){Ve(Bl,{optional:!0})}whenStable(){let t;return new Promise(i=>{t=this.isStable.subscribe({next:r=>{r&&i()}})}).finally(()=>{t.unsubscribe()})}_injector=Ve(Qi);_rendererFactory=null;get injector(){return this._injector}bootstrap(t,i){return this.bootstrapImpl(t,i)}bootstrapImpl(t,i,r=To.NULL){vt(10);let s=t instanceof p0;if(!this._injector.get(w0).done){let h="";throw new et(405,h)}let a;s?a=t:a=this._injector.get(Ch).resolveComponentFactory(t),this.componentTypes.push(a.componentType);let l=WS(a)?void 0:this._injector.get(Df),c=i||a.selector,u=a.create(r,[],c,l),d=u.location.nativeElement,f=u.injector.get(b0,null);return f?.registerApplication(d),u.onDestroy(()=>{this.detachView(u.hostView),ol(this.components,u),f?.unregisterApplication(d)}),this._loadComponent(u),vt(11,u),u}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick()}_tick(){vt(12),this.tracingSnapshot!==null?this.tracingSnapshot.run(Oy.CHANGE_DETECTION,this.tickImpl):this.tickImpl()}tickImpl=()=>{if(this._runningTick)throw new et(101,!1);let t=He(null);try{this._runningTick=!0,this.synchronize()}catch(i){this.internalErrorHandler(i)}finally{this._runningTick=!1,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,He(t),this.afterTick.next(),vt(13)}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Ms,null,{optional:!0}));let t=0;for(;this.dirtyFlags!==0&&t++<jS;)vt(14),this.synchronizeOnce(),vt(15)}synchronizeOnce(){if(this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush()),this.dirtyFlags&7){let t=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:i,notifyErrorHandler:r}of this.allViews)$S(i,r,t,this.zonelessEnabled);if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}else this._rendererFactory?.begin?.(),this._rendererFactory?.end?.();this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews()}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:t})=>Fl(t))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8}attachView(t){let i=t;this._views.push(i),i.attachToAppRef(this)}detachView(t){let i=t;ol(this._views,i),i.detachFromAppRef()}_loadComponent(t){this.attachView(t.hostView),this.tick(),this.components.push(t),this._injector.get(zS,[]).forEach(r=>r(t))}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(t=>t()),this._views.slice().forEach(t=>t.destroy())}finally{this._destroyed=!0,this._views=[],this._destroyListeners=[]}}onDestroy(t){return this._destroyListeners.push(t),()=>ol(this._destroyListeners,t)}destroy(){if(this._destroyed)throw new et(406,!1);let t=this._injector;t.destroy&&!t.destroyed&&t.destroy()}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Tt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function ol(n,e){let t=n.indexOf(e);t>-1&&n.splice(t,1)}function $S(n,e,t,i){if(!t&&!Fl(n))return;o0(n,e,t&&!i?0:1)}function qS(n,e,t,i){return Pr(n,kl(),t)?e+_o(t)+i:li}function XS(n,e,t,i,r,s){let o=DM(),a=FS(n,o,t,r);return ny(2),a?e+_o(t)+i+_o(r)+s:li}function tl(n,e){return n<<17|e<<2}function Lr(n){return n>>17&32767}function YS(n){return(n&2)==2}function ZS(n,e){return n&131071|e<<17}function Rf(n){return n|2}function Es(n){return(n&131068)>>2}function $d(n,e){return n&-131069|e<<2}function JS(n){return(n&1)===1}function Nf(n){return n|1}function KS(n,e,t,i,r,s){let o=s?e.classBindings:e.styleBindings,a=Lr(o),l=Es(o);n[i]=t;let c=!1,u;if(Array.isArray(t)){let d=t;u=d[1],(u===null||Po(d,u)>0)&&(c=!0)}else u=t;if(r)if(l!==0){let f=Lr(n[a+1]);n[i+1]=tl(f,a),f!==0&&(n[f+1]=$d(n[f+1],i)),n[a+1]=ZS(n[a+1],i)}else n[i+1]=tl(a,0),a!==0&&(n[a+1]=$d(n[a+1],i)),a=i;else n[i+1]=tl(l,0),a===0?a=i:n[l+1]=$d(n[l+1],i),l=i;c&&(n[i+1]=Rf(n[i+1])),vg(n,u,i,!0),vg(n,u,i,!1),QS(e,u,n,i,s),o=tl(a,l),s?e.classBindings=o:e.styleBindings=o}function QS(n,e,t,i,r){let s=r?n.residualClasses:n.residualStyles;s!=null&&typeof e=="string"&&Po(s,e)>=0&&(t[i+1]=Nf(t[i+1]))}function vg(n,e,t,i){let r=n[t+1],s=e===null,o=i?Lr(r):Es(r),a=!1;for(;o!==0&&(a===!1||s);){let l=n[o],c=n[o+1];ew(l,e)&&(a=!0,n[o+1]=i?Nf(c):Rf(c)),o=i?Lr(c):Es(c)}a&&(n[t+1]=i?Rf(r):Nf(r))}function ew(n,e){return n===null||e==null||(Array.isArray(n)?n[1]:n)===e?!0:Array.isArray(n)&&typeof e=="string"?Po(n,e)>=0:!1}var Wn={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function tw(n){return n.substring(Wn.key,Wn.keyEnd)}function nw(n){return iw(n),T0(n,C0(n,0,Wn.textEnd))}function T0(n,e){let t=Wn.textEnd;return t===e?-1:(e=Wn.keyEnd=rw(n,Wn.key=e,t),C0(n,e,t))}function iw(n){Wn.key=0,Wn.keyEnd=0,Wn.value=0,Wn.valueEnd=0,Wn.textEnd=n.length}function C0(n,e,t){for(;e<t&&n.charCodeAt(e)<=32;)e++;return e}function rw(n,e,t){for(;e<t&&n.charCodeAt(e)>32;)e++;return e}function Ri(n,e,t){let i=mt(),r=kl();if(Pr(i,r,e)){let s=Nn(),o=OM();QE(s,o,i,n,e,i[un],t,!1)}return Ri}function Pf(n,e,t,i,r){vh(e,n,t,r?"class":"style",i)}function Ni(n){ow(hw,sw,n,!0)}function sw(n,e){for(let t=nw(e);t>=0;t=T0(e,t))jf(n,tw(e),!0)}function ow(n,e,t,i){let r=Nn(),s=ny(2);r.firstUpdatePass&&aw(r,null,s,i);let o=mt();if(t!==li&&Pr(o,s,t)){let a=r.data[ir()];if(I0(a,i)&&!D0(r,s)){let l=i?a.classesWithoutHost:a.stylesWithoutHost;l!==null&&(t=Yd(l,t||"")),Pf(r,a,o,t,i)}else pw(r,a,o,o[un],o[s+1],o[s+1]=fw(n,e,t),i,s)}}function D0(n,e){return e>=n.expandoStartIndex}function aw(n,e,t,i){let r=n.data;if(r[t+1]===null){let s=r[ir()],o=D0(n,t);I0(s,i)&&e===null&&!o&&(e=!1),e=lw(r,s,e,i),KS(r,s,e,t,o,i)}}function lw(n,e,t,i){let r=PM(n),s=i?e.residualClasses:e.residualStyles;if(r===null)(i?e.classBindings:e.styleBindings)===0&&(t=qd(null,n,e,t,i),t=No(t,e.attrs,i),s=null);else{let o=e.directiveStylingLast;if(o===-1||n[o]!==r)if(t=qd(r,n,e,t,i),s===null){let l=cw(n,e,i);l!==void 0&&Array.isArray(l)&&(l=qd(null,n,e,l[1],i),l=No(l,e.attrs,i),uw(n,e,i,l))}else s=dw(n,e,i)}return s!==void 0&&(i?e.residualClasses=s:e.residualStyles=s),t}function cw(n,e,t){let i=t?e.classBindings:e.styleBindings;if(Es(i)!==0)return n[Lr(i)]}function uw(n,e,t,i){let r=t?e.classBindings:e.styleBindings;n[Lr(r)]=i}function dw(n,e,t){let i,r=e.directiveEnd;for(let s=1+e.directiveStylingLast;s<r;s++){let o=n[s].hostAttrs;i=No(i,o,t)}return No(i,e.attrs,t)}function qd(n,e,t,i,r){let s=null,o=t.directiveEnd,a=t.directiveStylingLast;for(a===-1?a=t.directiveStart:a++;a<o&&(s=e[a],i=No(i,s.hostAttrs,r),s!==n);)a++;return n!==null&&(t.directiveStylingLast=a),i}function No(n,e,t){let i=t?1:2,r=-1;if(e!==null)for(let s=0;s<e.length;s++){let o=e[s];typeof o=="number"?r=o:r===i&&(Array.isArray(n)||(n=n===void 0?[]:["",n]),jf(n,o,t?!0:e[++s]))}return n===void 0?null:n}function fw(n,e,t){if(t==null||t==="")return _n;let i=[],r=Hy(t);if(Array.isArray(r))for(let s=0;s<r.length;s++)n(i,r[s],!0);else if(typeof r=="object")for(let s in r)r.hasOwnProperty(s)&&n(i,s,r[s]);else typeof r=="string"&&e(i,r);return i}function hw(n,e,t){let i=String(e);i!==""&&!i.includes(" ")&&jf(n,i,t)}function pw(n,e,t,i,r,s,o,a){r===li&&(r=_n);let l=0,c=0,u=0<r.length?r[0]:null,d=0<s.length?s[0]:null;for(;u!==null||d!==null;){let f=l<r.length?r[l+1]:void 0,h=c<s.length?s[c+1]:void 0,g=null,y;u===d?(l+=2,c+=2,f!==h&&(g=d,y=h)):d===null||u!==null&&u<d?(l+=2,g=u):(c+=2,g=d,y=h),g!==null&&mw(n,e,t,i,g,y,o,a),u=l<r.length?r[l]:null,d=c<s.length?s[c]:null}}function mw(n,e,t,i,r,s,o,a){if(!(e.type&3))return;let l=n.data,c=l[a+1],u=JS(c)?_g(l,e,t,r,Es(c),o):void 0;if(!Dl(u)){Dl(s)||YS(c)&&(s=_g(l,null,t,r,a,o));let d=Xg(ir(),t);Eb(i,o,d,r,s)}}function _g(n,e,t,i,r,s){let o=e===null,a;for(;r>0;){let l=n[r],c=Array.isArray(l),u=c?l[1]:l,d=u===null,f=t[r+1];f===li&&(f=d?_n:void 0);let h=d?kd(f,i):u===i?f:void 0;if(c&&!Dl(h)&&(h=kd(l,i)),Dl(h)&&(a=h,o))return a;let g=n[r+1];r=o?Lr(g):Es(g)}if(e!==null){let l=s?e.residualClasses:e.residualStyles;l!=null&&(a=kd(l,i))}return a}function Dl(n){return n!==void 0}function I0(n,e){return(n.flags&(e?8:16))!==0}var Lf=class{destroy(e){}updateValue(e,t){}swap(e,t){let i=Math.min(e,t),r=Math.max(e,t),s=this.detach(r);if(r-i>1){let o=this.detach(i);this.attach(i,s),this.attach(r,o)}else this.attach(i,s)}move(e,t){this.attach(t,this.detach(e))}};function Xd(n,e,t,i,r){return n===t&&Object.is(e,i)?1:Object.is(r(n,e),r(t,i))?-1:0}function gw(n,e,t){let i,r,s=0,o=n.length-1,a=void 0;if(Array.isArray(e)){let l=e.length-1;for(;s<=o&&s<=l;){let c=n.at(s),u=e[s],d=Xd(s,c,s,u,t);if(d!==0){d<0&&n.updateValue(s,u),s++;continue}let f=n.at(o),h=e[l],g=Xd(o,f,l,h,t);if(g!==0){g<0&&n.updateValue(o,h),o--,l--;continue}let y=t(s,c),m=t(o,f),p=t(s,u);if(Object.is(p,m)){let b=t(l,h);Object.is(b,y)?(n.swap(s,o),n.updateValue(o,h),l--,o--):n.move(o,s),n.updateValue(s,u),s++;continue}if(i??=new Il,r??=Mg(n,s,o,t),Ff(n,i,s,p))n.updateValue(s,u),s++,o++;else if(r.has(p))i.set(y,n.detach(s)),o--;else{let b=n.create(s,e[s]);n.attach(s,b),s++,o++}}for(;s<=l;)xg(n,i,t,s,e[s]),s++}else if(e!=null){let l=e[Symbol.iterator](),c=l.next();for(;!c.done&&s<=o;){let u=n.at(s),d=c.value,f=Xd(s,u,s,d,t);if(f!==0)f<0&&n.updateValue(s,d),s++,c=l.next();else{i??=new Il,r??=Mg(n,s,o,t);let h=t(s,d);if(Ff(n,i,s,h))n.updateValue(s,d),s++,o++,c=l.next();else if(!r.has(h))n.attach(s,n.create(s,d)),s++,o++,c=l.next();else{let g=t(s,u);i.set(g,n.detach(s)),o--}}}for(;!c.done;)xg(n,i,t,n.length,c.value),c=l.next()}for(;s<=o;)n.destroy(n.detach(o--));i?.forEach(l=>{n.destroy(l)})}function Ff(n,e,t,i){return e!==void 0&&e.has(i)?(n.attach(t,e.get(i)),e.delete(i),!0):!1}function xg(n,e,t,i,r){if(Ff(n,e,i,t(i,r)))n.updateValue(i,r);else{let s=n.create(i,r);n.attach(i,s)}}function Mg(n,e,t,i){let r=new Set;for(let s=e;s<=t;s++)r.add(i(s,n.at(s)));return r}var Il=class{kvMap=new Map;_vMap=void 0;has(e){return this.kvMap.has(e)}delete(e){if(!this.has(e))return!1;let t=this.kvMap.get(e);return this._vMap!==void 0&&this._vMap.has(t)?(this.kvMap.set(e,this._vMap.get(t)),this._vMap.delete(t)):this.kvMap.delete(e),!0}get(e){return this.kvMap.get(e)}set(e,t){if(this.kvMap.has(e)){let i=this.kvMap.get(e);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,t)}else this.kvMap.set(e,t)}forEach(e){for(let[t,i]of this.kvMap)if(e(i,t),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),e(i,t)}}};function Ct(n,e){Hl("NgControlFlow");let t=mt(),i=kl(),r=t[i]!==li?t[i]:-1,s=r!==-1?Al(t,xn+r):void 0,o=0;if(Pr(t,i,n)){let a=He(null);try{if(s!==void 0&&f0(s,o),n!==-1){let l=xn+n,c=Al(t,l),u=Bf(t[Oe],l),d=Ao(c,u.tView.ssrId),f=zl(t,u,e,{dehydratedView:d});jl(c,f,o,Co(u,d))}}finally{He(a)}}else if(s!==void 0){let a=d0(s,o);a!==void 0&&(a[Ut]=e)}}var Of=class{lContainer;$implicit;$index;constructor(e,t,i){this.lContainer=e,this.$implicit=t,this.$index=i}get $count(){return this.lContainer.length-Jt}};function A0(n){return n}function R0(n,e){return e}var kf=class{hasEmptyBlock;trackByFn;liveCollection;constructor(e,t,i){this.hasEmptyBlock=e,this.trackByFn=t,this.liveCollection=i}};function Mn(n,e,t,i,r,s,o,a,l,c,u,d,f){Hl("NgControlFlow");let h=mt(),g=Nn(),y=l!==void 0,m=mt(),p=a?o.bind(m[si][Ut]):o,b=new kf(y,p);m[xn+n]=b,If(h,g,n+1,e,t,i,r,_s(g.consts,s)),y&&If(h,g,n+2,l,c,u,d,_s(g.consts,f))}var Uf=class extends Lf{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=!1;constructor(e,t,i){super(),this.lContainer=e,this.hostLView=t,this.templateTNode=i}get length(){return this.lContainer.length-Jt}at(e){return this.getLView(e)[Ut].$implicit}attach(e,t){let i=t[bo];this.needsIndexUpdate||=e!==this.length,jl(this.lContainer,t,e,Co(this.templateTNode,i))}detach(e){return this.needsIndexUpdate||=e!==this.length-1,yw(this.lContainer,e)}create(e,t){let i=Ao(this.lContainer,this.templateTNode.tView.ssrId),r=zl(this.hostLView,this.templateTNode,new Of(this.lContainer,t,e),{dehydratedView:i});return this.operationsCounter?.recordCreate(),r}destroy(e){Gl(e[Oe],e),this.operationsCounter?.recordDestroy()}updateValue(e,t){this.getLView(e)[Ut].$implicit=t}reset(){this.needsIndexUpdate=!1,this.operationsCounter?.reset()}updateIndexes(){if(this.needsIndexUpdate)for(let e=0;e<this.length;e++)this.getLView(e)[Ut].$index=e}getLView(e){return vw(this.lContainer,e)}};function En(n){let e=He(null),t=ir();try{let i=mt(),r=i[Oe],s=i[t],o=t+1,a=Al(i,o);if(s.liveCollection===void 0){let c=Bf(r,o);s.liveCollection=new Uf(a,i,c)}else s.liveCollection.reset();let l=s.liveCollection;if(gw(l,n,s.trackByFn),l.updateIndexes(),s.hasEmptyBlock){let c=kl(),u=l.length===0;if(Pr(i,c,u)){let d=t+2,f=Al(i,d);if(u){let h=Bf(r,d),g=Ao(f,h.tView.ssrId),y=zl(i,h,void 0,{dehydratedView:g});jl(f,y,0,Co(h,g))}else f0(f,0)}}}finally{He(e)}}function Al(n,e){return n[e]}function yw(n,e){return Do(n,e)}function vw(n,e){return d0(n,e)}function Bf(n,e){return Yf(n,e)}function K(n,e,t,i){let r=mt(),s=Nn(),o=xn+n,a=r[un],l=s.firstCreatePass?v0(o,s,r,e,Ky,Kg(),t,i):s.data[o],c=_w(s,r,l,a,e,n);r[o]=c;let u=Xf(l);return ws(l,!0),Gy(a,c,l),!Qy(l)&&nh()&&Eh(s,r,c,l),(xM()===0||u)&&Oo(c,r),MM(),u&&(yh(s,r,l),By(s,l,r)),i!==null&&Jy(r,l),K}function Z(){let n=nr();ey()?CM():(n=n.parent,ws(n,!1));let e=n;SM(e)&&wM(),EM();let t=Nn();return t.firstCreatePass&&_0(t,e),e.classesWithoutHost!=null&&BM(e)&&Pf(t,e,mt(),e.classesWithoutHost,!0),e.stylesWithoutHost!=null&&HM(e)&&Pf(t,e,mt(),e.stylesWithoutHost,!1),Z}function Yn(n,e,t,i){return K(n,e,t,i),Z(),Yn}var _w=(n,e,t,i,r,s)=>(ih(!0),Vy(i,r,cy()));function en(){return mt()}var Rl="en-US";var xw=Rl;function Mw(n){typeof n=="string"&&(xw=n.toLowerCase().replace(/_/g,"-"))}function Eg(n,e,t){return function i(r){if(r===Function)return t;let s=Lo(n)?er(n.index,e):e;Sh(s,5);let o=e[Ut],a=bg(e,o,t,r),l=i.__ngNextListenerFn__;for(;l;)a=bg(e,o,l,r)&&a,l=l.__ngNextListenerFn__;return a}}function bg(n,e,t,i){let r=He(null);try{return vt(6,e,t),t(i)!==!1}catch(s){return Ew(n,s),!1}finally{vt(7,e,t),He(r)}}function Ew(n,e){let t=n[ys],i=t?t.get(Ti,null):null;i&&i.handleError(e)}function Sg(n,e,t,i,r,s){let o=e[t],a=e[Oe],c=a.data[t].outputs[i],u=o[c],d=a.firstCreatePass?Kf(a):null,f=Jf(e),h=u.subscribe(s),g=f.length;f.push(s,h),d&&d.push(r,n.index,g,-(g+1))}function Lt(n,e,t,i){let r=mt(),s=Nn(),o=nr();return Sw(s,r,r[un],o,n,e,i),Lt}function bw(n,e,t,i){let r=n.cleanup;if(r!=null)for(let s=0;s<r.length-1;s+=2){let o=r[s];if(o===t&&r[s+1]===i){let a=e[hl],l=r[s+2];return a.length>l?a[l]:null}typeof o=="string"&&(s+=2)}return null}function Sw(n,e,t,i,r,s,o){let a=Xf(i),c=n.firstCreatePass?Kf(n):null,u=Jf(e),d=!0;if(i.type&3||o){let f=Ii(i,e),h=o?o(f):f,g=u.length,y=o?p=>o(oi(p[i.index])):i.index,m=null;if(!o&&a&&(m=bw(n,e,r,i.index)),m!==null){let p=m.__ngLastListenerFn__||m;p.__ngNextListenerFn__=s,m.__ngLastListenerFn__=s,d=!1}else{s=Eg(i,e,s),bE(e,h,r,s);let p=t.listen(h,r,s);u.push(s,p),c&&c.push(r,y,g,g+1)}}else s=Eg(i,e,s);if(d){let f=i.outputs?.[r],h=i.hostDirectiveOutputs?.[r];if(h&&h.length)for(let g=0;g<h.length;g+=2){let y=h[g],m=h[g+1];Sg(i,e,y,m,r,s)}if(f&&f.length)for(let g of f)Sg(i,e,g,r,r,s)}}function qe(n=1){return FM(n)}function N0(n,e,t){ES(n,e,t)}function P0(n){let e=mt(),t=Nn(),i=iy();Qf(i+1);let r=Dh(t,i);if(n.dirty&&mM(e)===((r.metadata.flags&2)===2)){if(r.matches===null)n.reset([]);else{let s=wS(e,i);n.reset(s,uE),n.notifyOnChanges()}return!0}return!1}function L0(){return xS(mt(),iy())}function ne(n,e=""){let t=mt(),i=Nn(),r=n+xn,s=i.firstCreatePass?$l(i,r,1,e,null):i.data[r],o=ww(i,t,s,e,n);t[r]=o,nh()&&Eh(i,t,o,s),ws(s,!1)}var ww=(n,e,t,i,r)=>(ih(!0),IE(e[un],i));function Mt(n){return ht("",n,""),Mt}function ht(n,e,t){let i=mt(),r=qS(i,n,e,t);return r!==li&&F0(i,ir(),r),ht}function Bo(n,e,t,i,r){let s=mt(),o=XS(s,n,e,t,i,r);return o!==li&&F0(s,ir(),o),Bo}function F0(n,e,t){let i=Xg(e,n);AE(n[un],i,t)}var Tw={};function Ho(n){let e=Nn(),t=mt(),i=n+xn,r=$l(e,i,128,null,null);return ws(r,!1),pM(e,t,i,Tw),Ho}var Cw=(()=>{class n{zone=Ve(Kt);changeDetectionScheduler=Ve(xs);applicationRef=Ve(Ro);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.zone.run(()=>{this.applicationRef.tick()})}}))}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Tt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function Dw({ngZoneFactory:n,ignoreChangesOutsideZone:e,scheduleInRootZone:t}){return n??=()=>new Kt(ln(Ot({},Iw()),{scheduleInRootZone:t})),[{provide:Kt,useFactory:n},{provide:dl,multi:!0,useFactory:()=>{let i=Ve(Cw,{optional:!0});return()=>i.initialize()}},{provide:dl,multi:!0,useFactory:()=>{let i=Ve(Aw);return()=>{i.initialize()}}},e===!0?{provide:wy,useValue:!0}:[],{provide:ah,useValue:t??by}]}function Iw(n){return{enableLongStackTrace:!1,shouldCoalesceEventChangeDetection:n?.eventCoalescing??!1,shouldCoalesceRunChangeDetection:n?.runCoalescing??!1}}var Aw=(()=>{class n{subscription=new cn;initialized=!1;zone=Ve(Kt);pendingTasks=Ve(Ul);initialize(){if(this.initialized)return;this.initialized=!0;let t=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(t=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{Kt.assertNotInAngularZone(),queueMicrotask(()=>{t!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(t),t=null)})}))}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{Kt.assertInAngularZone(),t??=this.pendingTasks.add()}))}ngOnDestroy(){this.subscription.unsubscribe()}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Tt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();var O0=(()=>{class n{appRef=Ve(Ro);taskService=Ve(Ul);ngZone=Ve(Kt);zonelessEnabled=Ve(oh);tracing=Ve(Bl,{optional:!0});disableScheduling=Ve(wy,{optional:!0})??!1;zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:!0}}];subscriptions=new cn;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(Ml):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(Ve(ah,{optional:!0})??!1);cancelScheduledCallback=null;useMicrotaskScheduler=!1;runningTick=!1;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{this.runningTick||this.cleanup()})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup()})),this.disableScheduling||=!this.zonelessEnabled&&(this.ngZone instanceof El||!this.zoneIsDefined)}notify(t){if(!this.zonelessEnabled&&t===5)return;let i=!1;switch(t){case 0:{this.appRef.dirtyFlags|=2;break}case 3:case 2:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2,i=!0;break}case 12:{this.appRef.dirtyFlags|=16,i=!0;break}case 13:{this.appRef.dirtyFlags|=2,i=!0;break}case 11:{i=!0;break}default:this.appRef.dirtyFlags|=8}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick(i))return;let r=this.useMicrotaskScheduler?rg:Ty;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>r(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>r(()=>this.tick()))}shouldScheduleTick(t){return!(this.disableScheduling&&!t||this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(Ml+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let t=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick()},void 0,this.schedulerTickApplyArgs)}catch(i){throw this.taskService.remove(t),i}finally{this.cleanup()}this.useMicrotaskScheduler=!0,rg(()=>{this.useMicrotaskScheduler=!1,this.taskService.remove(t)})}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup()}cleanup(){if(this.runningTick=!1,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let t=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(t)}}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Tt({token:n,factory:n.\u0275fac,providedIn:"root"})}return n})();function k0(){return Hl("NgZoneless"),Yx([{provide:xs,useExisting:O0},{provide:Kt,useClass:El},{provide:oh,useValue:!0},{provide:ah,useValue:!1},[]])}function Rw(){return typeof $localize<"u"&&$localize.locale||Rl}var U0=new it("",{providedIn:"root",factory:()=>Ve(U0,ze.Optional|ze.SkipSelf)||Rw()});var Hf=new it(""),Nw=new it("");function mo(n){return!n.moduleRef}function Pw(n){let e=mo(n)?n.r3Injector:n.moduleRef.injector,t=e.get(Kt);return t.run(()=>{mo(n)?n.r3Injector.resolveInjectorInitializers():n.moduleRef.resolveInjectorInitializers();let i=e.get(Ti,null),r;if(t.runOutsideAngular(()=>{r=t.onError.subscribe({next:s=>{i.handleError(s)}})}),mo(n)){let s=()=>e.destroy(),o=n.platformInjector.get(Hf);o.add(s),e.onDestroy(()=>{r.unsubscribe(),o.delete(s)})}else{let s=()=>n.moduleRef.destroy(),o=n.platformInjector.get(Hf);o.add(s),n.moduleRef.onDestroy(()=>{ol(n.allPlatformModules,n.moduleRef),r.unsubscribe(),o.delete(s)})}return Fw(i,t,()=>{let s=e.get(w0);return s.runInitializers(),s.donePromise.then(()=>{let o=e.get(U0,Rl);if(Mw(o||Rl),!e.get(Nw,!0))return mo(n)?e.get(Ro):(n.allPlatformModules.push(n.moduleRef),n.moduleRef);if(mo(n)){let l=e.get(Ro);return n.rootComponent!==void 0&&l.bootstrap(n.rootComponent),l}else return Lw(n.moduleRef,n.allPlatformModules),n.moduleRef})})})}function Lw(n,e){let t=n.injector.get(Ro);if(n._bootstrapComponents.length>0)n._bootstrapComponents.forEach(i=>t.bootstrap(i));else if(n.instance.ngDoBootstrap)n.instance.ngDoBootstrap(t);else throw new et(-403,!1);e.push(n)}function Fw(n,e,t){try{let i=t();return S0(i)?i.catch(r=>{throw e.runOutsideAngular(()=>n.handleError(r)),r}):i}catch(i){throw e.runOutsideAngular(()=>n.handleError(i)),i}}var al=null;function Ow(n=[],e){return To.create({name:e,providers:[{provide:Pl,useValue:"platform"},{provide:Hf,useValue:new Set([()=>al=null])},...n]})}function kw(n=[]){if(al)return al;let e=Ow(n);return al=e,GS(),Uw(e),e}function Uw(n){let e=n.get(dh,null);Vg(n,()=>{e?.forEach(t=>t())})}function B0(n){let{rootComponent:e,appProviders:t,platformProviders:i,platformRef:r}=n;vt(8);try{let s=r?.injector??kw(i),o=[Dw({}),{provide:xs,useExisting:O0},...t||[]],a=new Cl({providers:o,parent:s,debugName:"",runEnvironmentInitializers:!1});return Pw({r3Injector:a.injector,platformInjector:s,rootComponent:e})}catch(s){return Promise.reject(s)}finally{vt(9)}}function Or(n,e){return Ed(n,e?.equal)}var wg=class{[ii];constructor(e){this[ii]=e}destroy(){this[ii].destroy()}};var ui=new it("");var H0=null;function zo(){return H0}function Ah(n){H0??=n}var Vo=class{};var Pn=(()=>{class n{static \u0275fac=function(i){return new(i||n)};static \u0275mod=Ih({type:n});static \u0275inj=Vf({})}return n})();function Rh(n,e){e=encodeURIComponent(e);for(let t of n.split(";")){let i=t.indexOf("="),[r,s]=i==-1?[t,""]:[t.slice(0,i),t.slice(i+1)];if(r.trim()===e)return decodeURIComponent(s)}return null}var Nh="browser",V0="server";function Xl(n){return n===V0}var Go=class{};var Jl=new it(""),Oh=(()=>{class n{_zone;_plugins;_eventNameToPlugin=new Map;constructor(t,i){this._zone=i,t.forEach(r=>{r.manager=this}),this._plugins=t.slice().reverse()}addEventListener(t,i,r,s){return this._findPluginFor(i).addEventListener(t,i,r,s)}getZone(){return this._zone}_findPluginFor(t){let i=this._eventNameToPlugin.get(t);if(i)return i;if(i=this._plugins.find(s=>s.supports(t)),!i)throw new et(5101,!1);return this._eventNameToPlugin.set(t,i),i}static \u0275fac=function(i){return new(i||n)(ft(Jl),ft(Kt))};static \u0275prov=Tt({token:n,factory:n.\u0275fac})}return n})(),Wo=class{_doc;constructor(e){this._doc=e}manager},Yl="ng-app-id";function z0(n){for(let e of n)e.remove()}function G0(n,e){let t=e.createElement("style");return t.textContent=n,t}function Hw(n,e,t,i){let r=n.head?.querySelectorAll(`style[${Yl}="${e}"],link[${Yl}="${e}"]`);if(r)for(let s of r)s.removeAttribute(Yl),s instanceof HTMLLinkElement?i.set(s.href.slice(s.href.lastIndexOf("/")+1),{usage:0,elements:[s]}):s.textContent&&t.set(s.textContent,{usage:0,elements:[s]})}function Lh(n,e){let t=e.createElement("link");return t.setAttribute("rel","stylesheet"),t.setAttribute("href",n),t}var kh=(()=>{class n{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;isServer;constructor(t,i,r,s={}){this.doc=t,this.appId=i,this.nonce=r,this.isServer=Xl(s),Hw(t,i,this.inline,this.external),this.hosts.add(t.head)}addStyles(t,i){for(let r of t)this.addUsage(r,this.inline,G0);i?.forEach(r=>this.addUsage(r,this.external,Lh))}removeStyles(t,i){for(let r of t)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external))}addUsage(t,i,r){let s=i.get(t);s?s.usage++:i.set(t,{usage:1,elements:[...this.hosts].map(o=>this.addElement(o,r(t,this.doc)))})}removeUsage(t,i){let r=i.get(t);r&&(r.usage--,r.usage<=0&&(z0(r.elements),i.delete(t)))}ngOnDestroy(){for(let[,{elements:t}]of[...this.inline,...this.external])z0(t);this.hosts.clear()}addHost(t){this.hosts.add(t);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(t,G0(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(t,Lh(i,this.doc)))}removeHost(t){this.hosts.delete(t)}addElement(t,i){return this.nonce&&i.setAttribute("nonce",this.nonce),this.isServer&&i.setAttribute(Yl,this.appId),t.appendChild(i)}static \u0275fac=function(i){return new(i||n)(ft(ui),ft(uh),ft(fh,8),ft(ko))};static \u0275prov=Tt({token:n,factory:n.\u0275fac})}return n})(),Ph={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},Uh=/%COMP%/g;var j0="%COMP%",Vw=`_nghost-${j0}`,zw=`_ngcontent-${j0}`,Gw=!0,Ww=new it("",{providedIn:"root",factory:()=>Gw});function jw(n){return zw.replace(Uh,n)}function $w(n){return Vw.replace(Uh,n)}function $0(n,e){return e.map(t=>t.replace(Uh,n))}var Bh=(()=>{class n{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;platformId;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;platformIsServer;constructor(t,i,r,s,o,a,l,c=null,u=null){this.eventManager=t,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=s,this.doc=o,this.platformId=a,this.ngZone=l,this.nonce=c,this.tracingService=u,this.platformIsServer=Xl(a),this.defaultRenderer=new jo(t,o,l,this.platformIsServer,this.tracingService)}createRenderer(t,i){if(!t||!i)return this.defaultRenderer;this.platformIsServer&&i.encapsulation===ai.ShadowDom&&(i=ln(Ot({},i),{encapsulation:ai.Emulated}));let r=this.getOrCreateRenderer(t,i);return r instanceof Zl?r.applyToHost(t):r instanceof $o&&r.applyStyles(),r}getOrCreateRenderer(t,i){let r=this.rendererByCompId,s=r.get(i.id);if(!s){let o=this.doc,a=this.ngZone,l=this.eventManager,c=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,d=this.platformIsServer,f=this.tracingService;switch(i.encapsulation){case ai.Emulated:s=new Zl(l,c,i,this.appId,u,o,a,d,f);break;case ai.ShadowDom:return new Fh(l,c,t,i,o,a,this.nonce,d,f);default:s=new $o(l,c,i,u,o,a,d,f);break}r.set(i.id,s)}return s}ngOnDestroy(){this.rendererByCompId.clear()}componentReplaced(t){this.rendererByCompId.delete(t)}static \u0275fac=function(i){return new(i||n)(ft(Oh),ft(kh),ft(uh),ft(Ww),ft(ui),ft(ko),ft(Kt),ft(fh),ft(Bl,8))};static \u0275prov=Tt({token:n,factory:n.\u0275fac})}return n})(),jo=class{eventManager;doc;ngZone;platformIsServer;tracingService;data=Object.create(null);throwOnSyntheticProps=!0;constructor(e,t,i,r,s){this.eventManager=e,this.doc=t,this.ngZone=i,this.platformIsServer=r,this.tracingService=s}destroy(){}destroyNode=null;createElement(e,t){return t?this.doc.createElementNS(Ph[t]||t,e):this.doc.createElement(e)}createComment(e){return this.doc.createComment(e)}createText(e){return this.doc.createTextNode(e)}appendChild(e,t){(W0(e)?e.content:e).appendChild(t)}insertBefore(e,t,i){e&&(W0(e)?e.content:e).insertBefore(t,i)}removeChild(e,t){t.remove()}selectRootElement(e,t){let i=typeof e=="string"?this.doc.querySelector(e):e;if(!i)throw new et(-5104,!1);return t||(i.textContent=""),i}parentNode(e){return e.parentNode}nextSibling(e){return e.nextSibling}setAttribute(e,t,i,r){if(r){t=r+":"+t;let s=Ph[r];s?e.setAttributeNS(s,t,i):e.setAttribute(t,i)}else e.setAttribute(t,i)}removeAttribute(e,t,i){if(i){let r=Ph[i];r?e.removeAttributeNS(r,t):e.removeAttribute(`${i}:${t}`)}else e.removeAttribute(t)}addClass(e,t){e.classList.add(t)}removeClass(e,t){e.classList.remove(t)}setStyle(e,t,i,r){r&(tr.DashCase|tr.Important)?e.style.setProperty(t,i,r&tr.Important?"important":""):e.style[t]=i}removeStyle(e,t,i){i&tr.DashCase?e.style.removeProperty(t):e.style[t]=""}setProperty(e,t,i){e!=null&&(e[t]=i)}setValue(e,t){e.nodeValue=t}listen(e,t,i,r){if(typeof e=="string"&&(e=zo().getGlobalEventTarget(this.doc,e),!e))throw new et(5102,!1);let s=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(s=this.tracingService.wrapEventListener(e,t,s)),this.eventManager.addEventListener(e,t,s,r)}decoratePreventDefault(e){return t=>{if(t==="__ngUnwrap__")return e;(this.platformIsServer?this.ngZone.runGuarded(()=>e(t)):e(t))===!1&&t.preventDefault()}}};function W0(n){return n.tagName==="TEMPLATE"&&n.content!==void 0}var Fh=class extends jo{sharedStylesHost;hostEl;shadowRoot;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,l,c),this.sharedStylesHost=t,this.hostEl=i,this.shadowRoot=i.attachShadow({mode:"open"}),this.sharedStylesHost.addHost(this.shadowRoot);let u=r.styles;u=$0(r.id,u);for(let f of u){let h=document.createElement("style");a&&h.setAttribute("nonce",a),h.textContent=f,this.shadowRoot.appendChild(h)}let d=r.getExternalStyles?.();if(d)for(let f of d){let h=Lh(f,s);a&&h.setAttribute("nonce",a),this.shadowRoot.appendChild(h)}}nodeOrShadowRoot(e){return e===this.hostEl?this.shadowRoot:e}appendChild(e,t){return super.appendChild(this.nodeOrShadowRoot(e),t)}insertBefore(e,t,i){return super.insertBefore(this.nodeOrShadowRoot(e),t,i)}removeChild(e,t){return super.removeChild(null,t)}parentNode(e){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(e)))}destroy(){this.sharedStylesHost.removeHost(this.shadowRoot)}},$o=class extends jo{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(e,t,i,r,s,o,a,l,c){super(e,s,o,a,l),this.sharedStylesHost=t,this.removeStylesOnCompDestroy=r;let u=i.styles;this.styles=c?$0(c,u):u,this.styleUrls=i.getExternalStyles?.(c)}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls)}destroy(){this.removeStylesOnCompDestroy&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls)}},Zl=class extends $o{contentAttr;hostAttr;constructor(e,t,i,r,s,o,a,l,c){let u=r+"-"+i.id;super(e,t,i,s,o,a,l,c,u),this.contentAttr=jw(u),this.hostAttr=$w(u)}applyToHost(e){this.applyStyles(),this.setAttribute(e,this.hostAttr,"")}createElement(e,t){let i=super.createElement(e,t);return super.setAttribute(i,this.contentAttr,""),i}};var Kl=class n extends Vo{supportsDOMEvents=!0;static makeCurrent(){Ah(new n)}onAndCancel(e,t,i,r){return e.addEventListener(t,i,r),()=>{e.removeEventListener(t,i,r)}}dispatchEvent(e,t){e.dispatchEvent(t)}remove(e){e.remove()}createElement(e,t){return t=t||this.getDefaultDocument(),t.createElement(e)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(e){return e.nodeType===Node.ELEMENT_NODE}isShadowRoot(e){return e instanceof DocumentFragment}getGlobalEventTarget(e,t){return t==="window"?window:t==="document"?e:t==="body"?e.body:null}getBaseHref(e){let t=qw();return t==null?null:Xw(t)}resetBaseElement(){qo=null}getUserAgent(){return window.navigator.userAgent}getCookie(e){return Rh(document.cookie,e)}},qo=null;function qw(){return qo=qo||document.head.querySelector("base"),qo?qo.getAttribute("href"):null}function Xw(n){return new URL(n,document.baseURI).pathname}var Yw=(()=>{class n{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||n)};static \u0275prov=Tt({token:n,factory:n.\u0275fac})}return n})(),X0=(()=>{class n extends Wo{constructor(t){super(t)}supports(t){return!0}addEventListener(t,i,r,s){return t.addEventListener(i,r,s),()=>this.removeEventListener(t,i,r,s)}removeEventListener(t,i,r,s){return t.removeEventListener(i,r,s)}static \u0275fac=function(i){return new(i||n)(ft(ui))};static \u0275prov=Tt({token:n,factory:n.\u0275fac})}return n})(),q0=["alt","control","meta","shift"],Zw={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},Jw={alt:n=>n.altKey,control:n=>n.ctrlKey,meta:n=>n.metaKey,shift:n=>n.shiftKey},Y0=(()=>{class n extends Wo{constructor(t){super(t)}supports(t){return n.parseEventName(t)!=null}addEventListener(t,i,r,s){let o=n.parseEventName(i),a=n.eventCallback(o.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>zo().onAndCancel(t,o.domEventName,a,s))}static parseEventName(t){let i=t.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let s=n._normalizeKey(i.pop()),o="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),o="code."),q0.forEach(c=>{let u=i.indexOf(c);u>-1&&(i.splice(u,1),o+=c+".")}),o+=s,i.length!=0||s.length===0)return null;let l={};return l.domEventName=r,l.fullKey=o,l}static matchEventFullKeyCode(t,i){let r=Zw[t.key]||t.key,s="";return i.indexOf("code.")>-1&&(r=t.code,s="code."),r==null||!r?!1:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),q0.forEach(o=>{if(o!==r){let a=Jw[o];a(t)&&(s+=o+".")}}),s+=r,s===i)}static eventCallback(t,i,r){return s=>{n.matchEventFullKeyCode(s,t)&&r.runGuarded(()=>i(s))}}static _normalizeKey(t){return t==="esc"?"escape":t}static \u0275fac=function(i){return new(i||n)(ft(ui))};static \u0275prov=Tt({token:n,factory:n.\u0275fac})}return n})();function Hh(n,e,t){return B0(Ot({rootComponent:n,platformRef:t?.platformRef},Kw(e)))}function Kw(n){return{appProviders:[...iT,...n?.providers??[]],platformProviders:nT}}function Qw(){Kl.makeCurrent()}function eT(){return new Ti}function tT(){return Ly(document),document}var nT=[{provide:ko,useValue:Nh},{provide:dh,useValue:Qw,multi:!0},{provide:ui,useFactory:tT}];var iT=[{provide:Pl,useValue:"root"},{provide:Ti,useFactory:eT},{provide:Jl,useClass:X0,multi:!0,deps:[ui]},{provide:Jl,useClass:Y0,multi:!0,deps:[ui]},Bh,kh,Oh,{provide:Ms,useExisting:Bh},{provide:Go,useClass:Yw},[]];var wv=0,Sp=1,Tv=2;var wp=1,Cv=2,mi=3,zi=0,pn=1,Xt=2,Xi=0,Gr=1,Tp=2,Cp=3,Dp=4,Dv=5,dr=100,Iv=101,Av=102,Rv=103,Nv=104,Pv=200,Lv=201,Fv=202,Ov=203,Sc=204,wc=205,kv=206,Uv=207,Bv=208,Hv=209,Vv=210,zv=211,Gv=212,Wv=213,jv=214,tu=0,nu=1,iu=2,Wr=3,ru=4,su=5,ou=6,au=7,Ip=0,$v=1,qv=2,ti=0,Xv=1,Yv=2,Zv=3,Jv=4,Kv=5,Qv=6,e_=7;var hp=300,Kr=301,Qr=302,lu=303,cu=304,Aa=306,Gi=1e3,ur=1001,Tc=1002,Fn=1003,t_=1004;var Ra=1005;var wn=1006,uu=1007;var gi=1008;var yi=1009,Ap=1010,Rp=1011,eo=1012,du=1013,Mr=1014,vi=1015,to=1016,fu=1017,hu=1018,es=1020,Np=35902,Pp=1021,Lp=1022,Un=1023,Fp=1024,Op=1025,zr=1026,jr=1027,kp=1028,pu=1029,Up=1030,mu=1031;var gu=1033,Na=33776,Pa=33777,La=33778,Fa=33779,yu=35840,vu=35841,_u=35842,xu=35843,Mu=36196,Eu=37492,bu=37496,Su=37808,wu=37809,Tu=37810,Cu=37811,Du=37812,Iu=37813,Au=37814,Ru=37815,Nu=37816,Pu=37817,Lu=37818,Fu=37819,Ou=37820,ku=37821,Oa=36492,Uu=36494,Bu=36495,Bp=36283,Hu=36284,Vu=36285,zu=36286;var oa=2300,Cc=2301,bc=2302,pp=2400,mp=2401,gp=2402;var n_=3200,i_=3201;var Hp=0,r_=1,Yi="",Nt="srgb",$r="srgb-linear",aa="linear",dt="srgb";var Vr=7680;var yp=519,s_=512,o_=513,a_=514,Vp=515,l_=516,c_=517,u_=518,d_=519,Dc=35044;var zp="300 es",fi=2e3,la=2001,Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Z0=1234567,na=Math.PI/180,Ws=180/Math.PI;function Hi(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]).toLowerCase()}function We(n,e,t){return Math.max(e,Math.min(t,n))}function Gp(n,e){return(n%e+e)%e}function rT(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function sT(n,e,t){return n!==e?(t-n)/(e-n):0}function ia(n,e,t){return(1-t)*n+t*e}function oT(n,e,t,i){return ia(n,e,1-Math.exp(-t*i))}function aT(n,e=1){return e-Math.abs(Gp(n,e*2)-e)}function lT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function cT(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function uT(n,e){return n+Math.floor(Math.random()*(e-n+1))}function dT(n,e){return n+Math.random()*(e-n)}function fT(n){return n*(.5-Math.random())}function hT(n){n!==void 0&&(Z0=n);let e=Z0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function pT(n){return n*na}function mT(n){return n*Ws}function gT(n){return(n&n-1)===0&&n!==0}function yT(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function vT(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _T(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),f=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*h,a*c);break;case"YXY":n.set(l*h,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function ct(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var _i={DEG2RAD:na,RAD2DEG:Ws,generateUUID:Hi,clamp:We,euclideanModulo:Gp,mapLinear:rT,inverseLerp:sT,lerp:ia,damp:oT,pingpong:aT,smoothstep:lT,smootherstep:cT,randInt:uT,randFloat:dT,randFloatSpread:fT,seededRandom:hT,degToRad:pT,radToDeg:mT,isPowerOfTwo:gT,ceilPowerOfTwo:yT,floorPowerOfTwo:vT,setQuaternionFromProperEuler:_T,normalize:ct,denormalize:Qn},he=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Le=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],g=i[8],y=r[0],m=r[3],p=r[6],b=r[1],x=r[4],v=r[7],T=r[2],D=r[5],C=r[8];return s[0]=o*y+a*b+l*T,s[3]=o*m+a*x+l*D,s[6]=o*p+a*v+l*C,s[1]=c*y+u*b+d*T,s[4]=c*m+u*x+d*D,s[7]=c*p+u*v+d*C,s[2]=f*y+h*b+g*T,s[5]=f*m+h*x+g*D,s[8]=f*p+h*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*s,h=c*s-o*l,g=t*d+i*f+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(r*c-u*i)*y,e[2]=(a*i-r*o)*y,e[3]=f*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=h*y,e[7]=(i*l-c*t)*y,e[8]=(o*t-i*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vh.makeScale(e,t)),this}rotate(e){return this.premultiply(Vh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vh=new Le;function Wp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function f_(){let n=js("canvas");return n.style.display="block",n}var J0={};function ts(n){n in J0||(J0[n]=!0,console.warn(n))}function h_(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function p_(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m_(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var K0=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Q0=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xT(){let n={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===dt&&(r.r=Vi(r.r),r.g=Vi(r.g),r.b=Vi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(r.r=Gs(r.r),r.g=Gs(r.g),r.b=Gs(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Yi?aa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$r]:{primaries:e,whitePoint:i,transfer:aa,toXYZ:K0,fromXYZ:Q0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:dt,toXYZ:K0,fromXYZ:Q0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var tt=xT();function Vi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cs,Ic=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Cs===void 0&&(Cs=js("canvas")),Cs.width=e.width,Cs.height=e.height;let i=Cs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Cs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=js("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Vi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vi(t[i]/255)*255):t[i]=Vi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},MT=0,ca=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:MT++}),this.uuid=Hi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(zh(r[o].image)):s.push(zh(r[o]))}else s=zh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ic.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ET=0,xi=(()=>{class n extends Wi{constructor(t=n.DEFAULT_IMAGE,i=n.DEFAULT_MAPPING,r=ur,s=ur,o=wn,a=gi,l=Un,c=yi,u=n.DEFAULT_ANISOTROPY,d=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=Hi(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gi:t.x=t.x-Math.floor(t.x);break;case ur:t.x=t.x<0?0:1;break;case Tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gi:t.y=t.y-Math.floor(t.y);break;case ur:t.y=t.y<0?0:1;break;case Tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}return n.DEFAULT_IMAGE=null,n.DEFAULT_MAPPING=hp,n.DEFAULT_ANISOTROPY=1,n})(),ut=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],g=l[9],y=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,v=(h+1)/2,T=(p+1)/2,D=(u+f)/4,C=(d+y)/4,A=(g+m)/4;return x>v&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=D/i,s=C/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=D/r,s=A/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=C/s,r=A/s),this.set(i,r,s,t),this}let b=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-y)/b,this.z=(f-u)/b,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this.w=We(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this.w=We(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ac=class extends Wi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let s=new xi(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;let t=Object.assign({},e.texture.image);return this.texture.source=new ca(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Ac{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ua=class extends xi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rc=class extends xi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Fn,this.minFilter=Fn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ji=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=s[o+0],h=s[o+1],g=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=g,e[t+3]=y;return}if(d!==y||l!==f||c!==h||u!==g){let m=1-a,p=l*f+c*h+u*g+d*y,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let T=Math.sqrt(x),D=Math.atan2(T,p*b);m=Math.sin(m*D)/T,a=Math.sin(a*D)/T}let v=a*b;if(l=l*m+f*v,c=c*m+h*v,u=u*m+g*v,d=d*m+y*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=T,c*=T,u*=T,d*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],f=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*d+l*h-c*f,e[t+1]=l*g+u*f+c*d-a*h,e[t+2]=c*g+u*h+a*f-l*d,e[t+3]=u*g-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),f=l(i/2),h=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"YXZ":this._x=f*u*d+c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"ZXY":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d-f*h*g;break;case"ZYX":this._x=f*u*d-c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d+f*h*g;break;case"YZX":this._x=f*u*d+c*h*g,this._y=c*h*d+f*u*g,this._z=c*u*g-f*h*d,this._w=c*u*d-f*h*g;break;case"XZY":this._x=f*u*d-c*h*g,this._y=c*h*d-f*u*g,this._z=c*u*g+f*h*d,this._w=c*u*d+f*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>d){let h=2*Math.sqrt(1+i-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-i-d);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(We(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),d=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*d+this._w*f,this._x=i*d+this._x*f,this._y=r*d+this._y*f,this._z=s*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ev.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ev.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=We(this.x,e.x,t.x),this.y=We(this.y,e.y,t.y),this.z=We(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=We(this.x,e,t),this.y=We(this.y,e,t),this.z=We(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(We(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gh.copy(this).projectOnVector(e),this.sub(Gh)}reflect(e){return this.sub(Gh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(We(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gh=new I,ev=new ji,fr=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zn):Zn.fromBufferAttribute(s,o),Zn.applyMatrix4(e.matrixWorld),this.expandByPoint(Zn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ql.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ql.copy(i.boundingBox)),Ql.applyMatrix4(e.matrixWorld),this.union(Ql)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zn),Zn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xo),ec.subVectors(this.max,Xo),Ds.subVectors(e.a,Xo),Is.subVectors(e.b,Xo),As.subVectors(e.c,Xo),rr.subVectors(Is,Ds),sr.subVectors(As,Is),kr.subVectors(Ds,As);let t=[0,-rr.z,rr.y,0,-sr.z,sr.y,0,-kr.z,kr.y,rr.z,0,-rr.x,sr.z,0,-sr.x,kr.z,0,-kr.x,-rr.y,rr.x,0,-sr.y,sr.x,0,-kr.y,kr.x,0];return!Wh(t,Ds,Is,As,ec)||(t=[1,0,0,0,1,0,0,0,1],!Wh(t,Ds,Is,As,ec))?!1:(tc.crossVectors(rr,sr),t=[tc.x,tc.y,tc.z],Wh(t,Ds,Is,As,ec))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Li=[new I,new I,new I,new I,new I,new I,new I,new I],Zn=new I,Ql=new fr,Ds=new I,Is=new I,As=new I,rr=new I,sr=new I,kr=new I,Xo=new I,ec=new I,tc=new I,Ur=new I;function Wh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ur.fromArray(n,s);let a=r.x*Math.abs(Ur.x)+r.y*Math.abs(Ur.y)+r.z*Math.abs(Ur.z),l=e.dot(Ur),c=t.dot(Ur),u=i.dot(Ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var bT=new fr,Yo=new I,jh=new I,qr=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):bT.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yo.subVectors(e,this.center);let t=Yo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Yo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yo.copy(e.center).add(jh)),this.expandByPoint(Yo.copy(e.center).sub(jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Fi=new I,$h=new I,nc=new I,or=new I,qh=new I,ic=new I,Xh=new I,$s=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fi.copy(this.origin).addScaledVector(this.direction,t),Fi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$h.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),or.copy(this.origin).sub($h);let s=e.distanceTo(t)*.5,o=-this.direction.dot(nc),a=or.dot(this.direction),l=-or.dot(nc),c=or.lengthSq(),u=Math.abs(1-o*o),d,f,h,g;if(u>0)if(d=o*l-a,f=o*a-l,g=s*u,d>=0)if(f>=-g)if(f<=g){let y=1/u;d*=y,f*=y,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-g?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c):f<=g?(d=0,f=Math.min(Math.max(-s,-l),s),h=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),h=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy($h).addScaledVector(nc,f),h}intersectSphere(e,t){Fi.subVectors(e.center,this.origin);let i=Fi.dot(this.direction),r=Fi.dot(Fi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Fi)!==null}intersectTriangle(e,t,i,r,s){qh.subVectors(t,e),ic.subVectors(i,e),Xh.crossVectors(qh,ic);let o=this.direction.dot(Xh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;or.subVectors(this.origin,e);let l=a*this.direction.dot(ic.crossVectors(or,ic));if(l<0)return null;let c=a*this.direction.dot(qh.cross(or));if(c<0||l+c>o)return null;let u=-a*or.dot(Xh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gt=class n{constructor(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m)}set(e,t,i,r,s,o,a,l,c,u,d,f,h,g,y,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=g,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*u,h=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+g*c,t[5]=f-y*c,t[9]=-a*l,t[2]=y-f*c,t[6]=g+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,g=c*u,y=c*d;t[0]=f+y*a,t[4]=g*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=y+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,g=c*u,y=c*d;t[0]=f-y*a,t[4]=-o*d,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,g=a*u,y=a*d;t[0]=l*u,t[4]=g*c-h,t[8]=f*c+y,t[1]=l*d,t[5]=y*c+f,t[9]=h*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=y-f*d,t[8]=g*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+g,t[10]=f-y*d}else if(e.order==="XZY"){let f=o*l,h=o*c,g=a*l,y=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+y,t[5]=o*u,t[9]=h*d-g,t[2]=g*d-h,t[6]=a*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ST,e,wT)}lookAt(e,t,i){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),ar.crossVectors(i,bn),ar.lengthSq()===0&&(Math.abs(i.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),ar.crossVectors(i,bn)),ar.normalize(),rc.crossVectors(bn,ar),r[0]=ar.x,r[4]=rc.x,r[8]=bn.x,r[1]=ar.y,r[5]=rc.y,r[9]=bn.y,r[2]=ar.z,r[6]=rc.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],g=i[2],y=i[6],m=i[10],p=i[14],b=i[3],x=i[7],v=i[11],T=i[15],D=r[0],C=r[4],A=r[8],S=r[12],M=r[1],R=r[5],B=r[9],O=r[13],V=r[2],j=r[6],W=r[10],Q=r[14],G=r[3],le=r[7],me=r[11],be=r[15];return s[0]=o*D+a*M+l*V+c*G,s[4]=o*C+a*R+l*j+c*le,s[8]=o*A+a*B+l*W+c*me,s[12]=o*S+a*O+l*Q+c*be,s[1]=u*D+d*M+f*V+h*G,s[5]=u*C+d*R+f*j+h*le,s[9]=u*A+d*B+f*W+h*me,s[13]=u*S+d*O+f*Q+h*be,s[2]=g*D+y*M+m*V+p*G,s[6]=g*C+y*R+m*j+p*le,s[10]=g*A+y*B+m*W+p*me,s[14]=g*S+y*O+m*Q+p*be,s[3]=b*D+x*M+v*V+T*G,s[7]=b*C+x*R+v*j+T*le,s[11]=b*A+x*B+v*W+T*me,s[15]=b*S+x*O+v*Q+T*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],g=e[3],y=e[7],m=e[11],p=e[15];return g*(+s*l*d-r*c*d-s*a*f+i*c*f+r*a*h-i*l*h)+y*(+t*l*h-t*c*f+s*o*f-r*o*h+r*c*u-s*l*u)+m*(+t*c*d-t*a*h-s*o*d+i*o*h+s*a*u-i*c*u)+p*(-r*a*u-t*l*d+t*a*f+r*o*d-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],g=e[12],y=e[13],m=e[14],p=e[15],b=d*m*c-y*f*c+y*l*h-a*m*h-d*l*p+a*f*p,x=g*f*c-u*m*c-g*l*h+o*m*h+u*l*p-o*f*p,v=u*y*c-g*d*c+g*a*h-o*y*h-u*a*p+o*d*p,T=g*d*l-u*y*l-g*a*f+o*y*f+u*a*m-o*d*m,D=t*b+i*x+r*v+s*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/D;return e[0]=b*C,e[1]=(y*f*s-d*m*s-y*r*h+i*m*h+d*r*p-i*f*p)*C,e[2]=(a*m*s-y*l*s+y*r*c-i*m*c-a*r*p+i*l*p)*C,e[3]=(d*l*s-a*f*s-d*r*c+i*f*c+a*r*h-i*l*h)*C,e[4]=x*C,e[5]=(u*m*s-g*f*s+g*r*h-t*m*h-u*r*p+t*f*p)*C,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*p-t*l*p)*C,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*h+t*l*h)*C,e[8]=v*C,e[9]=(g*d*s-u*y*s-g*i*h+t*y*h+u*i*p-t*d*p)*C,e[10]=(o*y*s-g*a*s+g*i*c-t*y*c-o*i*p+t*a*p)*C,e[11]=(u*a*s-o*d*s-u*i*c+t*d*c+o*i*h-t*a*h)*C,e[12]=T*C,e[13]=(u*y*r-g*d*r+g*i*f-t*y*f-u*i*m+t*d*m)*C,e[14]=(g*a*r-o*y*r-g*i*l+t*y*l+o*i*m-t*a*m)*C,e[15]=(o*d*r-u*a*r+u*i*l-t*d*l-o*i*f+t*a*f)*C,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,f=s*c,h=s*u,g=s*d,y=o*u,m=o*d,p=a*d,b=l*c,x=l*u,v=l*d,T=i.x,D=i.y,C=i.z;return r[0]=(1-(y+p))*T,r[1]=(h+v)*T,r[2]=(g-x)*T,r[3]=0,r[4]=(h-v)*D,r[5]=(1-(f+p))*D,r[6]=(m+b)*D,r[7]=0,r[8]=(g+x)*C,r[9]=(m-b)*C,r[10]=(1-(f+y))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Rs.set(r[0],r[1],r[2]).length(),o=Rs.set(r[4],r[5],r[6]).length(),a=Rs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jn.copy(this);let c=1/s,u=1/o,d=1/a;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=u,Jn.elements[5]*=u,Jn.elements[6]*=u,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,t.setFromRotationMatrix(Jn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=fi){let l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),h,g;if(a===fi)h=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===la)h=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=fi){let l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(o-s),f=(t+e)*c,h=(i+r)*u,g,y;if(a===fi)g=(o+s)*d,y=-2*d;else if(a===la)g=s*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rs=new I,Jn=new gt,ST=new I(0,0,0),wT=new I(1,1,1),ar=new I,rc=new I,bn=new I,tv=new gt,nv=new ji,hr=(()=>{class n{constructor(t=0,i=0,r=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,s=this._order){return this._x=t,this._y=i,this._z=r,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let s=t.elements,o=s[0],a=s[4],l=s[8],c=s[1],u=s[5],d=s[9],f=s[2],h=s[6],g=s[10];switch(i){case"XYZ":this._y=Math.asin(We(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-We(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(We(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-We(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(We(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-We(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(l,o)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return tv.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tv,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return nv.setFromEuler(this),this.setFromQuaternion(nv,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}return n.DEFAULT_ORDER="XYZ",n})(),qs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},TT=0,iv=new I,Ns=new ji,Oi=new gt,sc=new I,Zo=new I,CT=new I,DT=new ji,rv=new I(1,0,0),sv=new I(0,1,0),ov=new I(0,0,1),av={type:"added"},IT={type:"removed"},Ps={type:"childadded",child:null},Yh={type:"childremoved",child:null},yn=(()=>{class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:TT++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new I,i=new hr,r=new ji,s=new I(1,1,1);function o(){r.setFromEuler(i,!1)}function a(){i.setFromQuaternion(r,void 0,!1)}i._onChange(o),r._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new gt},normalMatrix:{value:new Le}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ns.setFromAxisAngle(t,i),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,i){return Ns.setFromAxisAngle(t,i),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(rv,t)}rotateY(t){return this.rotateOnAxis(sv,t)}rotateZ(t){return this.rotateOnAxis(ov,t)}translateOnAxis(t,i){return iv.copy(t).applyQuaternion(this.quaternion),this.position.add(iv.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(rv,t)}translateY(t){return this.translateOnAxis(sv,t)}translateZ(t){return this.translateOnAxis(ov,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?sc.copy(t):sc.set(t,i,r);let s=this.parent;this.updateWorldMatrix(!0,!1),Zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Zo,sc,this.up):Oi.lookAt(sc,Zo,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Oi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(av),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(IT),Yh.child=t,this.dispatchEvent(Yh),Yh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Oi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Oi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(av),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,s=this.children.length;r<s;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,t,CT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zo,DT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){let f=c[u];o(t.shapes,f)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(o(t.materials,this.material[c]));s.material=l}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(o(t.animations,c))}}if(i){let l=a(t.geometries),c=a(t.materials),u=a(t.textures),d=a(t.images),f=a(t.shapes),h=a(t.skeletons),g=a(t.animations),y=a(t.nodes);l.length>0&&(r.geometries=l),c.length>0&&(r.materials=c),u.length>0&&(r.textures=u),d.length>0&&(r.images=d),f.length>0&&(r.shapes=f),h.length>0&&(r.skeletons=h),g.length>0&&(r.animations=g),y.length>0&&(r.nodes=y)}return r.object=s,r;function a(l){let c=[];for(let u in l){let d=l[u];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let s=t.children[r];this.add(s.clone())}return this}}return n.DEFAULT_UP=new I(0,1,0),n.DEFAULT_MATRIX_AUTO_UPDATE=!0,n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0,n})(),Kn=new I,ki=new I,Zh=new I,Ui=new I,Ls=new I,Fs=new I,lv=new I,Jh=new I,Kh=new I,Qh=new I,ep=new ut,tp=new ut,np=new ut,Bi=class n{constructor(e=new I,t=new I,i=new I){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Kn.subVectors(e,t),r.cross(Kn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Kn.subVectors(r,t),ki.subVectors(i,t),Zh.subVectors(e,t);let o=Kn.dot(Kn),a=Kn.dot(ki),l=Kn.dot(Zh),c=ki.dot(ki),u=ki.dot(Zh),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return ep.setScalar(0),tp.setScalar(0),np.setScalar(0),ep.fromBufferAttribute(e,t),tp.fromBufferAttribute(e,i),np.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ep,s.x),o.addScaledVector(tp,s.y),o.addScaledVector(np,s.z),o}static isFrontFacing(e,t,i,r){return Kn.subVectors(i,t),ki.subVectors(e,t),Kn.cross(ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Kn.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),Kn.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ls.subVectors(r,i),Fs.subVectors(s,i),Jh.subVectors(e,i);let l=Ls.dot(Jh),c=Fs.dot(Jh);if(l<=0&&c<=0)return t.copy(i);Kh.subVectors(e,r);let u=Ls.dot(Kh),d=Fs.dot(Kh);if(u>=0&&d<=u)return t.copy(r);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ls,o);Qh.subVectors(e,s);let h=Ls.dot(Qh),g=Fs.dot(Qh);if(g>=0&&h<=g)return t.copy(s);let y=h*c-l*g;if(y<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Fs,a);let m=u*g-h*d;if(m<=0&&d-u>=0&&h-g>=0)return lv.subVectors(s,r),a=(d-u)/(d-u+(h-g)),t.copy(r).addScaledVector(lv,a);let p=1/(m+y+f);return o=y*p,a=f*p,t.copy(i).addScaledVector(Ls,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},g_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},lr={h:0,s:0,l:0},oc={h:0,s:0,l:0};function ip(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=Gp(e,1),t=We(t,0,1),i=We(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ip(o,s,e+1/3),this.g=ip(o,s,e),this.b=ip(o,s,e-1/3)}return tt.toWorkingColorSpace(this,r),this}setStyle(e,t=Nt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=g_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return tt.fromWorkingColorSpace(nn.copy(this),e),Math.round(We(nn.r*255,0,255))*65536+Math.round(We(nn.g*255,0,255))*256+Math.round(We(nn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(nn.copy(this),t);let i=nn.r,r=nn.g,s=nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=Nt){tt.fromWorkingColorSpace(nn.copy(this),e);let t=nn.r,i=nn.g,r=nn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(lr),this.setHSL(lr.h+e,lr.s+t,lr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(lr),e.getHSL(oc);let i=ia(lr.h,oc.h,t),r=ia(lr.s,oc.s,t),s=ia(lr.l,oc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new ke;ke.NAMES=g_;var AT=0,pi=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AT++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=Gr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=wc,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vr,this.stencilZFail=Vr,this.stencilZPass=Vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Gr&&(i.blending=this.blending),this.side!==zi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sc&&(i.blendSrc=this.blendSrc),this.blendDst!==wc&&(i.blendDst=this.blendDst),this.blendEquation!==dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Vr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Vr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},fn=class extends pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.combine=Ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ft=new I,ac=new he,rn=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dc,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dc&&(e.usage=this.usage),e}};var da=class extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fa=class extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Et=class extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}},RT=0,Ln=new gt,rp=new yn,Os=new I,Sn=new fr,Jo=new fr,Wt=new I,qt=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RT++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wp(e)?fa:da)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Le().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ln.makeRotationFromQuaternion(e),this.applyMatrix4(Ln),this}rotateX(e){return Ln.makeRotationX(e),this.applyMatrix4(Ln),this}rotateY(e){return Ln.makeRotationY(e),this.applyMatrix4(Ln),this}rotateZ(e){return Ln.makeRotationZ(e),this.applyMatrix4(Ln),this}translate(e,t,i){return Ln.makeTranslation(e,t,i),this.applyMatrix4(Ln),this}scale(e,t,i){return Ln.makeScale(e,t,i),this.applyMatrix4(Ln),this}lookAt(e){return rp.lookAt(e),rp.updateMatrix(),this.applyMatrix4(rp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Et(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Jo.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(Sn.min,Jo.min),Sn.expandByPoint(Wt),Wt.addVectors(Sn.max,Jo.max),Sn.expandByPoint(Wt)):(Sn.expandByPoint(Jo.min),Sn.expandByPoint(Jo.max))}Sn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Wt.fromBufferAttribute(a,c),l&&(Os.fromBufferAttribute(e,c),Wt.add(Os)),r=Math.max(r,i.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new I,l[A]=new I;let c=new I,u=new I,d=new I,f=new he,h=new he,g=new he,y=new I,m=new I;function p(A,S,M){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,M),f.fromBufferAttribute(s,A),h.fromBufferAttribute(s,S),g.fromBufferAttribute(s,M),u.sub(c),d.sub(c),h.sub(f),g.sub(f);let R=1/(h.x*g.y-g.x*h.y);isFinite(R)&&(y.copy(u).multiplyScalar(g.y).addScaledVector(d,-h.y).multiplyScalar(R),m.copy(d).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(R),a[A].add(y),a[S].add(y),a[M].add(y),l[A].add(m),l[S].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,S=b.length;A<S;++A){let M=b[A],R=M.start,B=M.count;for(let O=R,V=R+B;O<V;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let x=new I,v=new I,T=new I,D=new I;function C(A){T.fromBufferAttribute(r,A),D.copy(T);let S=a[A];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(D,S);let R=v.dot(l[A])<0?-1:1;o.setXYZW(A,x.x,x.y,x.z,R)}for(let A=0,S=b.length;A<S;++A){let M=b[A],R=M.start,B=M.count;for(let O=R,V=R+B;O<V;O+=3)C(e.getX(O+0)),C(e.getX(O+1)),C(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);let r=new I,s=new I,o=new I,a=new I,l=new I,c=new I,u=new I,d=new I;if(e)for(let f=0,h=e.count;f<h;f+=3){let g=e.getX(f+0),y=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,g=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?h=l[y]*a.data.stride+a.offset:h=l[y]*u;for(let p=0;p<u;p++)f[g++]=c[h++]}return new rn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cv=new gt,Br=new $s,lc=new qr,uv=new I,cc=new I,uc=new I,dc=new I,sp=new I,fc=new I,dv=new I,hc=new I,rt=class extends yn{constructor(e=new qt,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){fc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(sp.fromBufferAttribute(d,e),o?fc.addScaledVector(sp,u):fc.addScaledVector(sp.sub(t),u))}t.add(fc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lc.copy(i.boundingSphere),lc.applyMatrix4(s),Br.copy(e.ray).recast(e.near),!(lc.containsPoint(Br.origin)===!1&&(Br.intersectSphere(lc,uv)===null||Br.origin.distanceToSquared(uv)>(e.far-e.near)**2))&&(cv.copy(s).invert(),Br.copy(e.ray).applyMatrix4(cv),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Br)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,h.start),x=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=b,T=x;v<T;v+=3){let D=a.getX(v),C=a.getX(v+1),A=a.getX(v+2);r=pc(this,p,e,i,c,u,d,D,C,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let b=a.getX(m),x=a.getX(m+1),v=a.getX(m+2);r=pc(this,o,e,i,c,u,d,b,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,y=f.length;g<y;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,h.start),x=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let v=b,T=x;v<T;v+=3){let D=v,C=v+1,A=v+2;r=pc(this,p,e,i,c,u,d,D,C,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),y=Math.min(l.count,h.start+h.count);for(let m=g,p=y;m<p;m+=3){let b=m,x=m+1,v=m+2;r=pc(this,o,e,i,c,u,d,b,x,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function NT(n,e,t,i,r,s,o,a){let l;if(e.side===pn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===zi,a),l===null)return null;hc.copy(a),hc.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(hc);return c<t.near||c>t.far?null:{distance:c,point:hc.clone(),object:n}}function pc(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,cc),n.getVertexPosition(l,uc),n.getVertexPosition(c,dc);let u=NT(n,e,t,i,cc,uc,dc,dv);if(u){let d=new I;Bi.getBarycoord(dv,cc,uc,dc,d),r&&(u.uv=Bi.getInterpolatedAttribute(r,a,l,c,d,new he)),s&&(u.uv1=Bi.getInterpolatedAttribute(s,a,l,c,d,new he)),o&&(u.normal=Bi.getInterpolatedAttribute(o,a,l,c,d,new I),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new I,materialIndex:0};Bi.getNormal(cc,uc,dc,f.normal),u.face=f,u.barycoord=d}return u}var pr=class n extends qt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Et(c,3)),this.setAttribute("normal",new Et(u,3)),this.setAttribute("uv",new Et(d,2));function g(y,m,p,b,x,v,T,D,C,A,S){let M=v/C,R=T/A,B=v/2,O=T/2,V=D/2,j=C+1,W=A+1,Q=0,G=0,le=new I;for(let me=0;me<W;me++){let be=me*R-O;for(let je=0;je<j;je++){let pt=je*M-B;le[y]=pt*b,le[m]=be*x,le[p]=V,c.push(le.x,le.y,le.z),le[y]=0,le[m]=0,le[p]=D>0?1:-1,u.push(le.x,le.y,le.z),d.push(je/C),d.push(1-me/A),Q+=1}}for(let me=0;me<A;me++)for(let be=0;be<C;be++){let je=f+be+j*me,pt=f+be+j*(me+1),q=f+(be+1)+j*(me+1),ie=f+(be+1)+j*me;l.push(je,pt,ie),l.push(pt,q,ie),G+=6}a.addGroup(h,G,S),h+=G,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function sn(n){let e={};for(let t=0;t<n.length;t++){let i=ns(n[t]);for(let r in i)e[r]=i[r]}return e}function PT(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function jp(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var y_={clone:ns,merge:sn},LT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,FT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=LT,this.fragmentShader=FT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=PT(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ha=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new I,fv=new he,hv=new he,$t=class extends ha{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cr.x,cr.y).multiplyScalar(-e/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cr.x,cr.y).multiplyScalar(-e/cr.z)}getViewSize(e,t){return this.getViewBounds(e,fv,hv),t.subVectors(hv,fv)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(na*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ks=-90,Us=1,Nc=class extends yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new $t(ks,Us,e,t);r.layers=this.layers,this.add(r);let s=new $t(ks,Us,e,t);s.layers=this.layers,this.add(s);let o=new $t(ks,Us,e,t);o.layers=this.layers,this.add(o);let a=new $t(ks,Us,e,t);a.layers=this.layers,this.add(a);let l=new $t(ks,Us,e,t);l.layers=this.layers,this.add(l);let c=new $t(ks,Us,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},pa=class extends xi{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Kr,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pc=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new pa(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pr(5,5,5),s=new ei({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:pn,blending:Xi});s.uniforms.tEquirect.value=t;let o=new rt(r,s),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=wn),new Nc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ma=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ga=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hr,this.environmentIntensity=1,this.environmentRotation=new hr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Lc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Dc,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new I,ya=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Qn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ct(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Qn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=ct(t,this.array),i=ct(i,this.array),r=ct(r,this.array),s=ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new rn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Xr=class extends pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bs,Ko=new I,Hs=new I,Vs=new I,zs=new he,Qo=new he,v_=new gt,mc=new I,ea=new I,gc=new I,pv=new he,op=new he,mv=new he,Xs=class extends yn{constructor(e=new Xr){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lc(t,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new ya(i,3,0,!1)),Bs.setAttribute("uv",new ya(i,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new he(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),v_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Vs.z);let i=this.material.rotation,r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));let o=this.center;yc(mc.set(-.5,-.5,0),Vs,o,Hs,r,s),yc(ea.set(.5,-.5,0),Vs,o,Hs,r,s),yc(gc.set(.5,.5,0),Vs,o,Hs,r,s),pv.set(0,0),op.set(1,0),mv.set(1,1);let a=e.ray.intersectTriangle(mc,ea,gc,!1,Ko);if(a===null&&(yc(ea.set(-.5,.5,0),Vs,o,Hs,r,s),op.set(0,1),a=e.ray.intersectTriangle(mc,gc,ea,!1,Ko),a===null))return;let l=e.ray.origin.distanceTo(Ko);l<e.near||l>e.far||t.push({distance:l,point:Ko.clone(),uv:Bi.getInterpolation(Ko,mc,ea,gc,pv,op,mv,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function yc(n,e,t,i,r,s){zs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Qo.x=s*zs.x-r*zs.y,Qo.y=r*zs.x+s*zs.y):Qo.copy(zs),n.copy(e),n.x+=Qo.x,n.y+=Qo.y,n.applyMatrix4(v_)}var ap=new I,OT=new I,kT=new Le,di=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=ap.subVectors(i,t).cross(OT.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(ap),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kT.getNormalMatrix(e),r=this.coplanarPoint(ap).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hr=new qr,vc=new I,Ys=class{constructor(e=new di,t=new di,i=new di,r=new di,s=new di,o=new di){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=fi){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],d=r[6],f=r[7],h=r[8],g=r[9],y=r[10],m=r[11],p=r[12],b=r[13],x=r[14],v=r[15];if(i[0].setComponents(l-s,f-c,m-h,v-p).normalize(),i[1].setComponents(l+s,f+c,m+h,v+p).normalize(),i[2].setComponents(l+o,f+u,m+g,v+b).normalize(),i[3].setComponents(l-o,f-u,m-g,v-b).normalize(),i[4].setComponents(l-a,f-d,m-y,v-x).normalize(),t===fi)i[5].setComponents(l+a,f+d,m+y,v+x).normalize();else if(t===la)i[5].setComponents(a,d,y,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Hr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Hr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Hr)}intersectsSprite(e){return Hr.center.set(0,0,0),Hr.radius=.7071067811865476,Hr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Hr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(vc.x=r.normal.x>0?e.max.x:e.min.x,vc.y=r.normal.y>0?e.max.y:e.min.y,vc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Zs=class extends pi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gv=new gt,vp=new $s,_c=new qr,xc=new I,va=class extends yn{constructor(e=new qt,t=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_c.copy(i.boundingSphere),_c.applyMatrix4(r),_c.radius+=s,e.ray.intersectsSphere(_c)===!1)return;gv.copy(r).invert(),vp.copy(e.ray).applyMatrix4(gv);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let g=f,y=h;g<y;g++){let m=c.getX(g);xc.fromBufferAttribute(d,m),yv(xc,m,l,r,e,t,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let g=f,y=h;g<y;g++)xc.fromBufferAttribute(d,g),yv(xc,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function yv(n,e,t,i,r,s,o){let a=vp.distanceSqToPoint(n);if(a<t){let l=new I;vp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}};var $i=class extends xi{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_a=class extends xi{constructor(e,t,i,r,s,o,a,l,c,u=zr){if(u!==zr&&u!==jr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===zr&&(i=Mr),i===void 0&&u===jr&&(i=es),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Fn,this.minFilter=l!==void 0?l:Fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,h=(o-u)/f;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new he:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new I,r=[],s=[],o=[],a=new I,l=new gt;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new I)}s[0]=new I,o[0]=new I;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(We(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(We(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},xa=class extends On{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fc=class extends xa{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $p(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+d)+(l-a)/d;f*=u,h*=u,r(o,a,f,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Mc=new I,lp=new $p,cp=new $p,up=new $p,mr=class extends On{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new I){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Mc.subVectors(r[0],r[1]).add(r[0]),c=Mc);let d=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Mc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Mc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),m=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),g<1e-4&&(g=y),m<1e-4&&(m=y),lp.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,g,y,m),cp.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,g,y,m),up.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,g,y,m)}else this.curveType==="catmullrom"&&(lp.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),cp.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),up.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(lp.calc(l),cp.calc(l),up.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vv(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function UT(n,e){let t=1-n;return t*t*e}function BT(n,e){return 2*(1-n)*n*e}function HT(n,e){return n*n*e}function ra(n,e,t,i){return UT(n,e)+BT(n,t)+HT(n,i)}function VT(n,e){let t=1-n;return t*t*t*e}function zT(n,e){let t=1-n;return 3*t*t*n*e}function GT(n,e){return 3*(1-n)*n*n*e}function WT(n,e){return n*n*n*e}function sa(n,e,t,i,r){return VT(n,e)+zT(n,t)+GT(n,i)+WT(n,r)}var Oc=class extends On{constructor(e=new he,t=new he,i=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(sa(e,r.x,s.x,o.x,a.x),sa(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kc=class extends On{constructor(e=new I,t=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(sa(e,r.x,s.x,o.x,a.x),sa(e,r.y,s.y,o.y,a.y),sa(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Uc=class extends On{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bc=class extends On{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hc=class extends On{constructor(e=new he,t=new he,i=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new he){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ra(e,r.x,s.x,o.x),ra(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends On{constructor(e=new I,t=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new I){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ra(e,r.x,s.x,o.x),ra(e,r.y,s.y,o.y),ra(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vc=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return i.set(vv(a,l.x,c.x,u.x,d.x),vv(a,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},jT=Object.freeze({__proto__:null,ArcCurve:Fc,CatmullRomCurve3:mr,CubicBezierCurve:Oc,CubicBezierCurve3:kc,EllipseCurve:xa,LineCurve:Uc,LineCurve3:Bc,QuadraticBezierCurve:Hc,QuadraticBezierCurve3:Yr,SplineCurve:Vc});var gr=class n extends qt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new I,u=new he;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=i+d/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let d=1;d<=t;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Et(o,3)),this.setAttribute("normal",new Et(a,3)),this.setAttribute("uv",new Et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yr=class n extends qt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],d=[],f=[],h=[],g=0,y=[],m=i/2,p=0;b(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(h,2));function b(){let v=new I,T=new I,D=0,C=(t-e)/i;for(let A=0;A<=s;A++){let S=[],M=A/s,R=M*(t-e)+e;for(let B=0;B<=r;B++){let O=B/r,V=O*l+a,j=Math.sin(V),W=Math.cos(V);T.x=R*j,T.y=-M*i+m,T.z=R*W,d.push(T.x,T.y,T.z),v.set(j,C,W).normalize(),f.push(v.x,v.y,v.z),h.push(O,1-M),S.push(g++)}y.push(S)}for(let A=0;A<r;A++)for(let S=0;S<s;S++){let M=y[S][A],R=y[S+1][A],B=y[S+1][A+1],O=y[S][A+1];(e>0||S!==0)&&(u.push(M,R,O),D+=3),(t>0||S!==s-1)&&(u.push(R,B,O),D+=3)}c.addGroup(p,D,0),p+=D}function x(v){let T=g,D=new he,C=new I,A=0,S=v===!0?e:t,M=v===!0?1:-1;for(let B=1;B<=r;B++)d.push(0,m*M,0),f.push(0,M,0),h.push(.5,.5),g++;let R=g;for(let B=0;B<=r;B++){let V=B/r*l+a,j=Math.cos(V),W=Math.sin(V);C.x=S*W,C.y=m*M,C.z=S*j,d.push(C.x,C.y,C.z),f.push(0,M,0),D.x=j*.5+.5,D.y=W*.5*M+.5,h.push(D.x,D.y),g++}for(let B=0;B<r;B++){let O=T+B,V=R+B;v===!0?u.push(V,V+1,O):u.push(V+1,V,O),A+=3}c.addGroup(p,A,v===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ma=class n extends qt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Et(s,3)),this.setAttribute("normal",new Et(s.slice(),3)),this.setAttribute("uv",new Et(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let x=new I,v=new I,T=new I;for(let D=0;D<t.length;D+=3)h(t[D+0],x),h(t[D+1],v),h(t[D+2],T),l(x,v,T,b)}function l(b,x,v,T){let D=T+1,C=[];for(let A=0;A<=D;A++){C[A]=[];let S=b.clone().lerp(v,A/D),M=x.clone().lerp(v,A/D),R=D-A;for(let B=0;B<=R;B++)B===0&&A===D?C[A][B]=S:C[A][B]=S.clone().lerp(M,B/R)}for(let A=0;A<D;A++)for(let S=0;S<2*(D-A)-1;S++){let M=Math.floor(S/2);S%2===0?(f(C[A][M+1]),f(C[A+1][M]),f(C[A][M])):(f(C[A][M+1]),f(C[A+1][M+1]),f(C[A+1][M]))}}function c(b){let x=new I;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(b),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function u(){let b=new I;for(let x=0;x<s.length;x+=3){b.x=s[x+0],b.y=s[x+1],b.z=s[x+2];let v=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;o.push(v,1-T)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){let x=o[b+0],v=o[b+2],T=o[b+4],D=Math.max(x,v,T),C=Math.min(x,v,T);D>.9&&C<.1&&(x<.2&&(o[b+0]+=1),v<.2&&(o[b+2]+=1),T<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function h(b,x){let v=b*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function g(){let b=new I,x=new I,v=new I,T=new I,D=new he,C=new he,A=new he;for(let S=0,M=0;S<s.length;S+=9,M+=6){b.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),D.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),T.copy(b).add(x).add(v).divideScalar(3);let R=m(T);y(D,M+0,b,R),y(C,M+2,x,R),y(A,M+4,v,R)}}function y(b,x,v,T){T<0&&b.x===1&&(o[x]=b.x-1),v.x===0&&v.z===0&&(o[x]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}},Ea=class n extends Ma{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ba=class n extends Ma{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Zr=class n extends qt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,f=t/l,h=[],g=[],y=[],m=[];for(let p=0;p<u;p++){let b=p*f-o;for(let x=0;x<c;x++){let v=x*d-s;g.push(v,-b,0),y.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+c*p,v=b+c*(p+1),T=b+1+c*(p+1),D=b+1+c*p;h.push(x,v,D),h.push(v,T,D)}this.setIndex(h),this.setAttribute("position",new Et(g,3)),this.setAttribute("normal",new Et(y,3)),this.setAttribute("uv",new Et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},vr=class n extends qt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],d=e,f=(t-e)/r,h=new I,g=new he;for(let y=0;y<=r;y++){for(let m=0;m<=i;m++){let p=s+m/i*o;h.x=d*Math.cos(p),h.y=d*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}d+=f}for(let y=0;y<r;y++){let m=y*(i+1);for(let p=0;p<i;p++){let b=p+m,x=b,v=b+i+1,T=b+i+2,D=b+1;a.push(x,v,D),a.push(v,T,D)}}this.setIndex(a),this.setAttribute("position",new Et(l,3)),this.setAttribute("normal",new Et(c,3)),this.setAttribute("uv",new Et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var qi=class n extends qt{constructor(e=new Yr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,c=new he,u=new I,d=[],f=[],h=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new Et(d,3)),this.setAttribute("normal",new Et(f,3)),this.setAttribute("uv",new Et(h,2));function y(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),b(),p()}function m(x){u=e.getPointAt(x/t,u);let v=o.normals[x],T=o.binormals[x];for(let D=0;D<=r;D++){let C=D/r*Math.PI*2,A=Math.sin(C),S=-Math.cos(C);l.x=S*v.x+A*T.x,l.y=S*v.y+A*T.y,l.z=S*v.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,d.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=t;x++)for(let v=1;v<=r;v++){let T=(r+1)*(x-1)+(v-1),D=(r+1)*x+(v-1),C=(r+1)*x+v,A=(r+1)*(x-1)+v;g.push(T,D,A),g.push(D,C,A)}}function b(){for(let x=0;x<=t;x++)for(let v=0;v<=r;v++)c.x=x/t,c.y=v/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new jT[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Tn=class extends pi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hp,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var zc=class extends pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Gc=class extends pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ec(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function $T(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Jr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Wc=class extends Jr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pp,endingEnd:pp}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case mp:s=e,a=2*t-i;break;case gp:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mp:o=e,l=2*i-t;break;case gp:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),y=g*g,m=y*g,p=-f*m+2*f*y-f*g,b=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*g+1,x=(-1-h)*m+(1.5+h)*y+.5*g,v=h*m-h*y;for(let T=0;T!==a;++T)s[T]=p*o[u+T]+b*o[c+T]+x*o[l+T]+v*o[d+T];return s}},jc=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*u;return s}},$c=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},kn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ec(t,this.TimeBufferType),this.values=Ec(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ec(e.times,Array),values:Ec(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case Cc:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&$T(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===bc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,f=d-i,h=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[f+g]||y!==t[h+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let h=0;h!==i;++h)t[f+h]=t[d+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=Cc;var _r=class extends kn{constructor(e,t,i){super(e,t,i)}};_r.prototype.ValueTypeName="bool";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=oa;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var qc=class extends kn{};qc.prototype.ValueTypeName="color";var Xc=class extends kn{};Xc.prototype.ValueTypeName="number";var Yc=class extends Jr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)ji.slerpFlat(s,0,o,c-a,o,c,l);return s}},Sa=class extends kn{InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends kn{constructor(e,t,i){super(e,t,i)}};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=oa;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends kn{};Zc.prototype.ValueTypeName="vector";var _p={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Jc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],g=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null}}},__=new Jc,qp=(()=>{class n{constructor(t){this.manager=t!==void 0?t:__,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,i){let r=this;return new Promise(function(s,o){r.load(t,s,i,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}return n.DEFAULT_MATERIAL_NAME="__DEFAULT",n})();var Kc=class extends qp{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=_p.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=js("img");function l(){u(),_p.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var wa=class extends qp{constructor(e){super(e)}load(e,t,i,r){let s=new xi,o=new Kc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Js=class extends yn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ta=class extends Js{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},dp=new gt,_v=new I,xv=new I,Qc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_v.setFromMatrixPosition(e.matrixWorld),t.position.copy(_v),xv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xv),t.updateMatrixWorld(),dp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dp),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(dp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Mv=new gt,ta=new I,fp=new I,xp=class extends Qc{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ta.setFromMatrixPosition(e.matrixWorld),i.position.copy(ta),fp.copy(i.position),fp.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fp),i.updateMatrixWorld(),r.makeTranslation(-ta.x,-ta.y,-ta.z),Mv.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mv)}},Ks=class extends Js{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new xp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ca=class extends ha{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mp=class extends Qc{constructor(){super(new Ca(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Mp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var eu=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Da=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ev(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Ev();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Ev(){return performance.now()}var Xp="\\[\\]\\.:\\/",qT=new RegExp("["+Xp+"]","g"),Yp="[^"+Xp+"]",XT="[^"+Xp.replace("\\.","")+"]",YT=/((?:WC+[\/:])*)/.source.replace("WC",Yp),ZT=/(WCOD+)?/.source.replace("WCOD",XT),JT=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yp),KT=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yp),QT=new RegExp("^"+YT+ZT+JT+KT+"$"),eC=["material","materials","bones","map"],Ep=class{constructor(e,t,i){let r=i||At.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},At=(()=>{class n{constructor(t,i,r){this.path=i,this.parsedPath=r||n.parseTrackName(i),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new n.Composite(t,i,r):new n(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qT,"")}static parseTrackName(t){let i=QT.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},s=r.nodeName&&r.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=r.nodeName.substring(s+1);eC.indexOf(o)!==-1&&(r.nodeName=r.nodeName.substring(0,s),r.objectName=o)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(o){for(let a=0;a<o.length;a++){let l=o[a];if(l.name===i||l.uuid===i)return l;let c=r(l.children);if(c)return c}return null},s=r(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)t[i++]=r[s]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let s=0,o=r.length;s!==o;++s)r[s]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,s=i.propertyName,o=i.propertyIndex;if(t||(t=n.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let u=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===u){u=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(u!==void 0){if(t[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=o}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}return n.Composite=Ep,n})();At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pL=new Float32Array(1);var bv=new gt,Ia=class{constructor(e,t,i=0,r=1/0){this.ray=new $s(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return bv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bv),this}intersectObject(e,t=!0,i=[]){return bp(e,this,i,t),i.sort(Sv),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)bp(e[r],this,i,t);return i.sort(Sv),i}};function Sv(n,e){return n.distance-e.distance}function bp(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)bp(s[o],e,t,!0)}}function Zp(n,e,t,i){let r=tC(i);switch(t){case Pp:return n*e;case Fp:return n*e;case Op:return n*e*2;case kp:return n*e/r.components*r.byteLength;case pu:return n*e/r.components*r.byteLength;case Up:return n*e*2/r.components*r.byteLength;case mu:return n*e*2/r.components*r.byteLength;case Lp:return n*e*3/r.components*r.byteLength;case Un:return n*e*4/r.components*r.byteLength;case gu:return n*e*4/r.components*r.byteLength;case Na:case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case La:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vu:case xu:return Math.max(n,16)*Math.max(e,8)/4;case yu:case _u:return Math.max(n,8)*Math.max(e,8)/2;case Mu:case Eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Su:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Du:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Au:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Nu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Lu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Fu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ou:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ku:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Oa:case Uu:case Bu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Bp:case Hu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vu:case zu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tC(n){switch(n){case yi:case Ap:return{byteLength:1,components:1};case eo:case Rp:case to:return{byteLength:2,components:1};case fu:case hu:return{byteLength:2,components:4};case Mr:case du:case vi:return{byteLength:4,components:1};case Np:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"172"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="172");function G_(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function cC(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,g)=>h.start-g.start);let f=0;for(let h=1;h<d.length;h++){let g=d[f],y=d[h];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,g=d.length;h<g;h++){let y=d[h];n.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var uC=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dC=`#ifdef USE_ALPHAHASH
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
#endif`,fC=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hC=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pC=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mC=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gC=`#ifdef USE_AOMAP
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
#endif`,yC=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vC=`#ifdef USE_BATCHING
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
#endif`,_C=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xC=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,MC=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,EC=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bC=`#ifdef USE_IRIDESCENCE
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
#endif`,SC=`#ifdef USE_BUMPMAP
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
#endif`,wC=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,TC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CC=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DC=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,IC=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,AC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,RC=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,NC=`#if defined( USE_COLOR_ALPHA )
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
#endif`,PC=`#define PI 3.141592653589793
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
} // validated`,LC=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,FC=`vec3 transformedNormal = objectNormal;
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
#endif`,OC=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kC=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UC=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,BC=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,HC="gl_FragColor = linearToOutputTexel( gl_FragColor );",VC=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zC=`#ifdef USE_ENVMAP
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
#endif`,GC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,WC=`#ifdef USE_ENVMAP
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
#endif`,jC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$C=`#ifdef USE_ENVMAP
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
#endif`,qC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,XC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,YC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ZC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,JC=`#ifdef USE_GRADIENTMAP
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
}`,KC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,QC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tD=`uniform bool receiveShadow;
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
#endif`,nD=`#ifdef USE_ENVMAP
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
#endif`,iD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sD=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aD=`PhysicalMaterial material;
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
#endif`,lD=`struct PhysicalMaterial {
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
}`,cD=`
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
#endif`,uD=`#if defined( RE_IndirectDiffuse )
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
#endif`,dD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fD=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hD=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pD=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mD=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_D=`#if defined( USE_POINTS_UV )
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
#endif`,xD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,MD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ED=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bD=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,SD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wD=`#ifdef USE_MORPHTARGETS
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
#endif`,TD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,DD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ID=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,AD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ND=`#ifdef USE_NORMALMAP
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
#endif`,PD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,LD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,UD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,VD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$D=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,XD=`float getShadowMask() {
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
}`,YD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZD=`#ifdef USE_SKINNING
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
#endif`,JD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KD=`#ifdef USE_SKINNING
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
#endif`,QD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i1=`#ifdef USE_TRANSMISSION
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
#endif`,r1=`#ifdef USE_TRANSMISSION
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u1=`uniform sampler2D t2D;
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
}`,d1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m1=`#include <common>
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
}`,g1=`#if DEPTH_PACKING == 3200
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
}`,y1=`#define DISTANCE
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
}`,v1=`#define DISTANCE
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
}`,_1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M1=`uniform float scale;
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
}`,E1=`uniform vec3 diffuse;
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
}`,b1=`#include <common>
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
}`,S1=`uniform vec3 diffuse;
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
}`,w1=`#define LAMBERT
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
}`,T1=`#define LAMBERT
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
}`,C1=`#define MATCAP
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
}`,D1=`#define MATCAP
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
}`,I1=`#define NORMAL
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
}`,A1=`#define NORMAL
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
}`,R1=`#define PHONG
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
}`,N1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,F1=`#define TOON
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
}`,O1=`#define TOON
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
}`,k1=`uniform float size;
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
}`,U1=`uniform vec3 diffuse;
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
}`,B1=`#include <common>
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
}`,H1=`uniform vec3 color;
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
}`,V1=`uniform float rotation;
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
}`,z1=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:uC,alphahash_pars_fragment:dC,alphamap_fragment:fC,alphamap_pars_fragment:hC,alphatest_fragment:pC,alphatest_pars_fragment:mC,aomap_fragment:gC,aomap_pars_fragment:yC,batching_pars_vertex:vC,batching_vertex:_C,begin_vertex:xC,beginnormal_vertex:MC,bsdfs:EC,iridescence_fragment:bC,bumpmap_pars_fragment:SC,clipping_planes_fragment:wC,clipping_planes_pars_fragment:TC,clipping_planes_pars_vertex:CC,clipping_planes_vertex:DC,color_fragment:IC,color_pars_fragment:AC,color_pars_vertex:RC,color_vertex:NC,common:PC,cube_uv_reflection_fragment:LC,defaultnormal_vertex:FC,displacementmap_pars_vertex:OC,displacementmap_vertex:kC,emissivemap_fragment:UC,emissivemap_pars_fragment:BC,colorspace_fragment:HC,colorspace_pars_fragment:VC,envmap_fragment:zC,envmap_common_pars_fragment:GC,envmap_pars_fragment:WC,envmap_pars_vertex:jC,envmap_physical_pars_fragment:nD,envmap_vertex:$C,fog_vertex:qC,fog_pars_vertex:XC,fog_fragment:YC,fog_pars_fragment:ZC,gradientmap_pars_fragment:JC,lightmap_pars_fragment:KC,lights_lambert_fragment:QC,lights_lambert_pars_fragment:eD,lights_pars_begin:tD,lights_toon_fragment:iD,lights_toon_pars_fragment:rD,lights_phong_fragment:sD,lights_phong_pars_fragment:oD,lights_physical_fragment:aD,lights_physical_pars_fragment:lD,lights_fragment_begin:cD,lights_fragment_maps:uD,lights_fragment_end:dD,logdepthbuf_fragment:fD,logdepthbuf_pars_fragment:hD,logdepthbuf_pars_vertex:pD,logdepthbuf_vertex:mD,map_fragment:gD,map_pars_fragment:yD,map_particle_fragment:vD,map_particle_pars_fragment:_D,metalnessmap_fragment:xD,metalnessmap_pars_fragment:MD,morphinstance_vertex:ED,morphcolor_vertex:bD,morphnormal_vertex:SD,morphtarget_pars_vertex:wD,morphtarget_vertex:TD,normal_fragment_begin:CD,normal_fragment_maps:DD,normal_pars_fragment:ID,normal_pars_vertex:AD,normal_vertex:RD,normalmap_pars_fragment:ND,clearcoat_normal_fragment_begin:PD,clearcoat_normal_fragment_maps:LD,clearcoat_pars_fragment:FD,iridescence_pars_fragment:OD,opaque_fragment:kD,packing:UD,premultiplied_alpha_fragment:BD,project_vertex:HD,dithering_fragment:VD,dithering_pars_fragment:zD,roughnessmap_fragment:GD,roughnessmap_pars_fragment:WD,shadowmap_pars_fragment:jD,shadowmap_pars_vertex:$D,shadowmap_vertex:qD,shadowmask_pars_fragment:XD,skinbase_vertex:YD,skinning_pars_vertex:ZD,skinning_vertex:JD,skinnormal_vertex:KD,specularmap_fragment:QD,specularmap_pars_fragment:e1,tonemapping_fragment:t1,tonemapping_pars_fragment:n1,transmission_fragment:i1,transmission_pars_fragment:r1,uv_pars_fragment:s1,uv_pars_vertex:o1,uv_vertex:a1,worldpos_vertex:l1,background_vert:c1,background_frag:u1,backgroundCube_vert:d1,backgroundCube_frag:f1,cube_vert:h1,cube_frag:p1,depth_vert:m1,depth_frag:g1,distanceRGBA_vert:y1,distanceRGBA_frag:v1,equirect_vert:_1,equirect_frag:x1,linedashed_vert:M1,linedashed_frag:E1,meshbasic_vert:b1,meshbasic_frag:S1,meshlambert_vert:w1,meshlambert_frag:T1,meshmatcap_vert:C1,meshmatcap_frag:D1,meshnormal_vert:I1,meshnormal_frag:A1,meshphong_vert:R1,meshphong_frag:N1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:F1,meshtoon_frag:O1,points_vert:k1,points_frag:U1,shadow_vert:B1,shadow_frag:H1,sprite_vert:V1,sprite_frag:z1},se={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},Mi={basic:{uniforms:sn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:sn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ke(0)}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:sn([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:sn([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:sn([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new ke(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:sn([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:sn([se.points,se.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:sn([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:sn([se.common,se.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:sn([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:sn([se.sprite,se.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distanceRGBA:{uniforms:sn([se.common,se.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distanceRGBA_vert,fragmentShader:Be.distanceRGBA_frag},shadow:{uniforms:sn([se.lights,se.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};Mi.physical={uniforms:sn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var Gu={r:0,b:0,g:0},is=new hr,G1=new gt;function W1(n,e,t,i,r,s,o){let a=new ke(0),l=s===!0?0:1,c,u,d=null,f=0,h=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?t:e).get(v)),v}function y(x){let v=!1,T=g(x);T===null?p(a,l):T&&T.isColor&&(p(T,1),v=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===Aa)?(u===void 0&&(u=new rt(new pr(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:ns(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,C,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),is.copy(v.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(is)),u.material.toneMapped=tt.getTransfer(T.colorSpace)!==dt,(d!==T||f!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new rt(new Zr(2,2),new ei({name:"BackgroundMaterial",uniforms:ns(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(T.colorSpace)!==dt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(d!==T||f!==T.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,d=T,f=T.version,h=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,v){x.getRGB(Gu,jp(n)),i.buffers.color.setClear(Gu.r,Gu.g,Gu.b,v,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,v=1){a.set(x),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(a,l)},render:y,addToRenderList:m,dispose:b}}function j1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(M,R,B,O,V){let j=!1,W=d(O,B,R);s!==W&&(s=W,c(s.object)),j=h(M,O,B,V),j&&g(M,O,B,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,v(M,R,B,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function d(M,R,B){let O=B.wireframe===!0,V=i[M.id];V===void 0&&(V={},i[M.id]=V);let j=V[R.id];j===void 0&&(j={},V[R.id]=j);let W=j[O];return W===void 0&&(W=f(l()),j[O]=W),W}function f(M){let R=[],B=[],O=[];for(let V=0;V<t;V++)R[V]=0,B[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:O,object:M,attributes:{},index:null}}function h(M,R,B,O){let V=s.attributes,j=R.attributes,W=0,Q=B.getAttributes();for(let G in Q)if(Q[G].location>=0){let me=V[G],be=j[G];if(be===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(be=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(be=M.instanceColor)),me===void 0||me.attribute!==be||be&&me.data!==be.data)return!0;W++}return s.attributesNum!==W||s.index!==O}function g(M,R,B,O){let V={},j=R.attributes,W=0,Q=B.getAttributes();for(let G in Q)if(Q[G].location>=0){let me=j[G];me===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(me=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(me=M.instanceColor));let be={};be.attribute=me,me&&me.data&&(be.data=me.data),V[G]=be,W++}s.attributes=V,s.attributesNum=W,s.index=O}function y(){let M=s.newAttributes;for(let R=0,B=M.length;R<B;R++)M[R]=0}function m(M){p(M,0)}function p(M,R){let B=s.newAttributes,O=s.enabledAttributes,V=s.attributeDivisors;B[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),V[M]!==R&&(n.vertexAttribDivisor(M,R),V[M]=R)}function b(){let M=s.newAttributes,R=s.enabledAttributes;for(let B=0,O=R.length;B<O;B++)R[B]!==M[B]&&(n.disableVertexAttribArray(B),R[B]=0)}function x(M,R,B,O,V,j,W){W===!0?n.vertexAttribIPointer(M,R,B,V,j):n.vertexAttribPointer(M,R,B,O,V,j)}function v(M,R,B,O){y();let V=O.attributes,j=B.getAttributes(),W=R.defaultAttributeValues;for(let Q in j){let G=j[Q];if(G.location>=0){let le=V[Q];if(le===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(le=M.instanceColor)),le!==void 0){let me=le.normalized,be=le.itemSize,je=e.get(le);if(je===void 0)continue;let pt=je.buffer,q=je.type,ie=je.bytesPerElement,xe=q===n.INT||q===n.UNSIGNED_INT||le.gpuType===du;if(le.isInterleavedBufferAttribute){let ce=le.data,De=ce.stride,Re=le.offset;if(ce.isInstancedInterleavedBuffer){for(let $e=0;$e<G.locationSize;$e++)p(G.location+$e,ce.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let $e=0;$e<G.locationSize;$e++)m(G.location+$e);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let $e=0;$e<G.locationSize;$e++)x(G.location+$e,be/G.locationSize,q,me,De*ie,(Re+be/G.locationSize*$e)*ie,xe)}else{if(le.isInstancedBufferAttribute){for(let ce=0;ce<G.locationSize;ce++)p(G.location+ce,le.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ce=0;ce<G.locationSize;ce++)m(G.location+ce);n.bindBuffer(n.ARRAY_BUFFER,pt);for(let ce=0;ce<G.locationSize;ce++)x(G.location+ce,be/G.locationSize,q,me,be*ie,be/G.locationSize*ce*ie,xe)}}else if(W!==void 0){let me=W[Q];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(G.location,me);break;case 3:n.vertexAttrib3fv(G.location,me);break;case 4:n.vertexAttrib4fv(G.location,me);break;default:n.vertexAttrib1fv(G.location,me)}}}}b()}function T(){A();for(let M in i){let R=i[M];for(let B in R){let O=R[B];for(let V in O)u(O[V].object),delete O[V];delete R[B]}delete i[M]}}function D(M){if(i[M.id]===void 0)return;let R=i[M.id];for(let B in R){let O=R[B];for(let V in O)u(O[V].object),delete O[V];delete R[B]}delete i[M.id]}function C(M){for(let R in i){let B=i[R];if(B[M.id]===void 0)continue;let O=B[M.id];for(let V in O)u(O[V].object),delete O[V];delete B[M.id]}}function A(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:D,releaseStatesOfProgram:C,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function $1(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function a(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let h=0;for(let g=0;g<d;g++)h+=u[g];t.update(h,i,1)}function l(c,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,d);let g=0;for(let y=0;y<d;y++)g+=u[y]*f[y];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function q1(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Un&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===to&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==yi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==vi&&!A)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,D=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:D}}function X1(n){let e=this,t=null,i=0,r=!1,s=!1,o=new di,a=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let b=s?0:i,x=b*4,v=p.clippingState||null;l.value=v,v=u(g,f,x,h);for(let T=0;T!==x;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let p=h+y*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=h;x!==y;++x,v+=4)o.copy(d[x]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function Y1(n){let e=new WeakMap;function t(o,a){return a===lu?o.mapping=Kr:a===cu&&(o.mapping=Qr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===lu||a===cu)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Pc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var io=4,x_=[.125,.215,.35,.446,.526,.582],os=20,Jp=new Ca,M_=new ke,Kp=null,Qp=0,em=0,tm=!1,ss=(1+Math.sqrt(5))/2,no=1/ss,E_=[new I(-ss,no,0),new I(ss,no,0),new I(-no,0,ss),new I(no,0,ss),new I(0,ss,-no),new I(0,ss,no),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],$u=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Kp=this._renderer.getRenderTarget(),Qp=this._renderer.getActiveCubeFace(),em=this._renderer.getActiveMipmapLevel(),tm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Kp,Qp,em),this._renderer.xr.enabled=tm,e.scissorTest=!1,Wu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Kr||e.mapping===Qr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Kp=this._renderer.getRenderTarget(),Qp=this._renderer.getActiveCubeFace(),em=this._renderer.getActiveMipmapLevel(),tm=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:to,format:Un,colorSpace:$r,depthBuffer:!1},r=b_(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=b_(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Z1(s)),this._blurMaterial=J1(s,e,t)}return r}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,Jp)}_sceneToCubeUV(e,t,i,r){let a=new $t(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(M_),u.toneMapping=ti,u.autoClear=!1;let h=new fn({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),g=new rt(new pr,h),y=!1,m=e.background;m?m.isColor&&(h.color.copy(m),e.background=null,y=!0):(h.color.copy(M_),y=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;Wu(r,b*x,p>2?x:0,x,x),u.setRenderTarget(r),y&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Kr||e.mapping===Qr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=w_()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=S_());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Wu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Jp)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=E_[(r-s-1)%E_.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new rt(this._lodPlanes[r],c),f=c.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*os-1),y=s/g,m=isFinite(s)?1+Math.floor(u*y):os;m>os&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${os}`);let p=[],b=0;for(let C=0;C<os;++C){let A=C/y,S=Math.exp(-A*A/2);p.push(S),C===0?b+=S:C<m&&(b+=2*S)}for(let C=0;C<p.length;C++)p[C]=p[C]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;let v=this._sizeLods[r],T=3*v*(r>x-io?r-x+io:0),D=4*(this._cubeSize-v);Wu(t,T,D,3*v,2*v),l.setRenderTarget(t),l.render(d,Jp)}};function Z1(n){let e=[],t=[],i=[],r=n,s=n-io+1+x_.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-io?l=x_[o-n+io-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,g=6,y=3,m=2,p=1,b=new Float32Array(y*g*h),x=new Float32Array(m*g*h),v=new Float32Array(p*g*h);for(let D=0;D<h;D++){let C=D%3*2/3-1,A=D>2?0:-1,S=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];b.set(S,y*g*D),x.set(f,m*g*D);let M=[D,D,D,D,D,D];v.set(M,p*g*D)}let T=new qt;T.setAttribute("position",new rn(b,y)),T.setAttribute("uv",new rn(x,m)),T.setAttribute("faceIndex",new rn(v,p)),e.push(T),r>io&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function b_(n,e,t){let i=new hi(n,e,t);return i.texture.mapping=Aa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Wu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function J1(n,e,t){let i=new Float32Array(os),r=new I(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dm(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function S_(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dm(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function w_(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function dm(){return`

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
	`}function K1(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===lu||l===cu,u=l===Kr||l===Qr;if(c||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new $u(n)),d=c?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new $u(n)),d=c?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",s),d.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Q1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ts("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function eI(n,e,t,i){let r={},s=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let h=s.get(f);h&&(e.remove(h),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(d){let f=d.attributes;for(let h in f)e.update(f[h],n.ARRAY_BUFFER)}function c(d){let f=[],h=d.index,g=d.attributes.position,y=0;if(h!==null){let b=h.array;y=h.version;for(let x=0,v=b.length;x<v;x+=3){let T=b[x+0],D=b[x+1],C=b[x+2];f.push(T,D,D,C,C,T)}}else if(g!==void 0){let b=g.array;y=g.version;for(let x=0,v=b.length/3-1;x<v;x+=3){let T=x+0,D=x+1,C=x+2;f.push(T,D,D,C,C,T)}}else return;let m=new(Wp(f)?fa:da)(f,1);m.version=y;let p=s.get(d);p&&e.remove(p),s.set(d,m)}function u(d){let f=s.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return s.get(d)}return{get:a,update:l,getWireframeAttribute:u}}function tI(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,h){n.drawElements(i,h,s,f*o),t.update(h,i,1)}function c(f,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,f*o,g),t.update(h,i,g))}function u(f,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,f,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function d(f,h,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/o,h[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,f,0,y,0,g);let p=0;for(let b=0;b<g;b++)p+=h[b]*y[b];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function nI(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function iI(n,e,t){let i=new WeakMap,r=new ut;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==d){let M=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",M)};var h=M;f!==void 0&&f.texture.dispose();let g=a.morphAttributes.position!==void 0,y=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],v=0;g===!0&&(v=1),y===!0&&(v=2),m===!0&&(v=3);let T=a.attributes.position.count*v,D=1;T>e.maxTextureSize&&(D=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let C=new Float32Array(T*D*4*d),A=new ua(C,T,D,d);A.type=vi,A.needsUpdate=!0;let S=v*4;for(let R=0;R<d;R++){let B=p[R],O=b[R],V=x[R],j=T*D*4*R;for(let W=0;W<B.count;W++){let Q=W*S;g===!0&&(r.fromBufferAttribute(B,W),C[j+Q+0]=r.x,C[j+Q+1]=r.y,C[j+Q+2]=r.z,C[j+Q+3]=0),y===!0&&(r.fromBufferAttribute(O,W),C[j+Q+4]=r.x,C[j+Q+5]=r.y,C[j+Q+6]=r.z,C[j+Q+7]=0),m===!0&&(r.fromBufferAttribute(V,W),C[j+Q+8]=r.x,C[j+Q+9]=r.y,C[j+Q+10]=r.z,C[j+Q+11]=V.itemSize===4?r.w:1)}}f={count:d,texture:A,size:new he(T,D)},i.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];let y=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function rI(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var W_=new xi,T_=new _a(1,1),j_=new ua,$_=new Rc,q_=new pa,C_=[],D_=[],I_=new Float32Array(16),A_=new Float32Array(9),R_=new Float32Array(4);function so(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=C_[r];if(s===void 0&&(s=new Float32Array(r),C_[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ht(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xu(n,e){let t=D_[e];t===void 0&&(t=new Int32Array(e),D_[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function sI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function oI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2fv(this.addr,e),Vt(t,e)}}function aI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;n.uniform3fv(this.addr,e),Vt(t,e)}}function lI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4fv(this.addr,e),Vt(t,e)}}function cI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;R_.set(i),n.uniformMatrix2fv(this.addr,!1,R_),Vt(t,i)}}function uI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;A_.set(i),n.uniformMatrix3fv(this.addr,!1,A_),Vt(t,i)}}function dI(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ht(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,i))return;I_.set(i),n.uniformMatrix4fv(this.addr,!1,I_),Vt(t,i)}}function fI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2iv(this.addr,e),Vt(t,e)}}function pI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3iv(this.addr,e),Vt(t,e)}}function mI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4iv(this.addr,e),Vt(t,e)}}function gI(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;n.uniform2uiv(this.addr,e),Vt(t,e)}}function vI(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;n.uniform3uiv(this.addr,e),Vt(t,e)}}function _I(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;n.uniform4uiv(this.addr,e),Vt(t,e)}}function xI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(T_.compareFunction=Vp,s=T_):s=W_,t.setTexture2D(e||s,r)}function MI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||$_,r)}function EI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||q_,r)}function bI(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||j_,r)}function SI(n){switch(n){case 5126:return sI;case 35664:return oI;case 35665:return aI;case 35666:return lI;case 35674:return cI;case 35675:return uI;case 35676:return dI;case 5124:case 35670:return fI;case 35667:case 35671:return hI;case 35668:case 35672:return pI;case 35669:case 35673:return mI;case 5125:return gI;case 36294:return yI;case 36295:return vI;case 36296:return _I;case 35678:case 36198:case 36298:case 36306:case 35682:return xI;case 35679:case 36299:case 36307:return MI;case 35680:case 36300:case 36308:case 36293:return EI;case 36289:case 36303:case 36311:case 36292:return bI}}function wI(n,e){n.uniform1fv(this.addr,e)}function TI(n,e){let t=so(e,this.size,2);n.uniform2fv(this.addr,t)}function CI(n,e){let t=so(e,this.size,3);n.uniform3fv(this.addr,t)}function DI(n,e){let t=so(e,this.size,4);n.uniform4fv(this.addr,t)}function II(n,e){let t=so(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function AI(n,e){let t=so(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function RI(n,e){let t=so(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function NI(n,e){n.uniform1iv(this.addr,e)}function PI(n,e){n.uniform2iv(this.addr,e)}function LI(n,e){n.uniform3iv(this.addr,e)}function FI(n,e){n.uniform4iv(this.addr,e)}function OI(n,e){n.uniform1uiv(this.addr,e)}function kI(n,e){n.uniform2uiv(this.addr,e)}function UI(n,e){n.uniform3uiv(this.addr,e)}function BI(n,e){n.uniform4uiv(this.addr,e)}function HI(n,e,t){let i=this.cache,r=e.length,s=Xu(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||W_,s[o])}function VI(n,e,t){let i=this.cache,r=e.length,s=Xu(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||$_,s[o])}function zI(n,e,t){let i=this.cache,r=e.length,s=Xu(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||q_,s[o])}function GI(n,e,t){let i=this.cache,r=e.length,s=Xu(t,r);Ht(i,s)||(n.uniform1iv(this.addr,s),Vt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||j_,s[o])}function WI(n){switch(n){case 5126:return wI;case 35664:return TI;case 35665:return CI;case 35666:return DI;case 35674:return II;case 35675:return AI;case 35676:return RI;case 5124:case 35670:return NI;case 35667:case 35671:return PI;case 35668:case 35672:return LI;case 35669:case 35673:return FI;case 5125:return OI;case 36294:return kI;case 36295:return UI;case 36296:return BI;case 35678:case 36198:case 36298:case 36306:case 35682:return HI;case 35679:case 36299:case 36307:return VI;case 35680:case 36300:case 36308:case 36293:return zI;case 36289:case 36303:case 36311:case 36292:return GI}}var im=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=SI(t.type)}},rm=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WI(t.type)}},sm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},nm=/(\w+)(\])?(\[|\.)?/g;function N_(n,e){n.seq.push(e),n.map[e.id]=e}function jI(n,e,t){let i=n.name,r=i.length;for(nm.lastIndex=0;;){let s=nm.exec(i),o=nm.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){N_(t,c===void 0?new im(a,n,e):new rm(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new sm(a),N_(t,d)),t=d}}}var ro=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);jI(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function P_(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var $I=37297,qI=0;function XI(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var L_=new Le;function YI(n){tt._getMatrix(L_,tt.workingColorSpace,n);let e=`mat3( ${L_.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case aa:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function F_(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+XI(n.getShaderSource(e),o)}else return r}function ZI(n,e){let t=YI(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function JI(n,e){let t;switch(e){case Xv:t="Linear";break;case Yv:t="Reinhard";break;case Zv:t="Cineon";break;case Jv:t="ACESFilmic";break;case Qv:t="AgX";break;case e_:t="Neutral";break;case Kv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ju=new I;function KI(){tt.getLuminanceCoefficients(ju);let n=ju.x.toFixed(4),e=ju.y.toFixed(4),t=ju.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QI(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function eA(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tA(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ka(n){return n!==""}function O_(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function k_(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nA=/^[ \t]*#include +<([\w\d./]+)>/gm;function om(n){return n.replace(nA,rA)}var iA=new Map;function rA(n,e){let t=Be[e];if(t===void 0){let i=iA.get(e);if(i!==void 0)t=Be[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return om(t)}var sA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U_(n){return n.replace(sA,oA)}function oA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function B_(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function aA(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===wp?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Cv?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function lA(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Kr:case Qr:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cA(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Qr&&(e="ENVMAP_MODE_REFRACTION"),e}function uA(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ip:e="ENVMAP_BLENDING_MULTIPLY";break;case $v:e="ENVMAP_BLENDING_MIX";break;case qv:e="ENVMAP_BLENDING_ADD";break}return e}function dA(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function fA(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=aA(t),c=lA(t),u=cA(t),d=uA(t),f=dA(t),h=QI(t),g=eA(s),y=r.createProgram(),m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ka).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ka).join(`
`),p.length>0&&(p+=`
`)):(m=[B_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),p=[B_(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Be.tonemapping_pars_fragment:"",t.toneMapping!==ti?JI("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,ZI("linearToOutputTexel",t.outputColorSpace),KI(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),o=om(o),o=O_(o,t),o=k_(o,t),a=om(a),a=O_(a,t),a=k_(a,t),o=U_(o),a=U_(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===zp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+m+o,v=b+p+a,T=P_(r,r.VERTEX_SHADER,x),D=P_(r,r.FRAGMENT_SHADER,v);r.attachShader(y,T),r.attachShader(y,D),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function C(R){if(n.debug.checkShaderErrors){let B=r.getProgramInfoLog(y).trim(),O=r.getShaderInfoLog(T).trim(),V=r.getShaderInfoLog(D).trim(),j=!0,W=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,y,T,D);else{let Q=F_(r,T,"vertex"),G=F_(r,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Q+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||V==="")&&(W=!1);W&&(R.diagnostics={runnable:j,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(T),r.deleteShader(D),A=new ro(r,y),S=tA(r,y)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(y,$I)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qI++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=T,this.fragmentShader=D,this}var hA=0,am=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lm(e),t.set(e,i)),i}},lm=class{constructor(e){this.id=hA++,this.code=e,this.usedTimes=0}};function pA(n,e,t,i,r,s,o){let a=new qs,l=new am,c=new Set,u=[],d=r.logarithmicDepthBuffer,f=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,B,O){let V=B.fog,j=O.geometry,W=S.isMeshStandardMaterial?B.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||W),G=Q&&Q.mapping===Aa?Q.image.height:null,le=g[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let me=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,be=me!==void 0?me.length:0,je=0;j.morphAttributes.position!==void 0&&(je=1),j.morphAttributes.normal!==void 0&&(je=2),j.morphAttributes.color!==void 0&&(je=3);let pt,q,ie,xe;if(le){let lt=Mi[le];pt=lt.vertexShader,q=lt.fragmentShader}else pt=S.vertexShader,q=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),xe=l.getFragmentShaderID(S);let ce=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),Re=O.isInstancedMesh===!0,$e=O.isBatchedMesh===!0,wt=!!S.map,Je=!!S.matcap,Rt=!!Q,N=!!S.aoMap,Cn=!!S.lightMap,Xe=!!S.bumpMap,Ye=!!S.normalMap,Se=!!S.displacementMap,_t=!!S.emissiveMap,Ee=!!S.metalnessMap,w=!!S.roughnessMap,_=S.anisotropy>0,k=S.clearcoat>0,X=S.dispersion>0,J=S.iridescence>0,$=S.sheen>0,Me=S.transmission>0,ue=_&&!!S.anisotropyMap,ge=k&&!!S.clearcoatMap,Ke=k&&!!S.clearcoatNormalMap,te=k&&!!S.clearcoatRoughnessMap,ye=J&&!!S.iridescenceMap,Ce=J&&!!S.iridescenceThicknessMap,Ie=$&&!!S.sheenColorMap,ve=$&&!!S.sheenRoughnessMap,Ze=!!S.specularMap,Ue=!!S.specularColorMap,yt=!!S.specularIntensityMap,P=Me&&!!S.transmissionMap,oe=Me&&!!S.thicknessMap,z=!!S.gradientMap,Y=!!S.alphaMap,fe=S.alphaTest>0,de=!!S.alphaHash,Fe=!!S.extensions,Dt=ti;S.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Dt=n.toneMapping);let Zt={shaderID:le,shaderType:S.type,shaderName:S.name,vertexShader:pt,fragmentShader:q,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:xe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:$e,batchingColor:$e&&O._colorsTexture!==null,instancing:Re,instancingColor:Re&&O.instanceColor!==null,instancingMorph:Re&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:$r,alphaToCoverage:!!S.alphaToCoverage,map:wt,matcap:Je,envMap:Rt,envMapMode:Rt&&Q.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:Cn,bumpMap:Xe,normalMap:Ye,displacementMap:f&&Se,emissiveMap:_t,normalMapObjectSpace:Ye&&S.normalMapType===r_,normalMapTangentSpace:Ye&&S.normalMapType===Hp,metalnessMap:Ee,roughnessMap:w,anisotropy:_,anisotropyMap:ue,clearcoat:k,clearcoatMap:ge,clearcoatNormalMap:Ke,clearcoatRoughnessMap:te,dispersion:X,iridescence:J,iridescenceMap:ye,iridescenceThicknessMap:Ce,sheen:$,sheenColorMap:Ie,sheenRoughnessMap:ve,specularMap:Ze,specularColorMap:Ue,specularIntensityMap:yt,transmission:Me,transmissionMap:P,thicknessMap:oe,gradientMap:z,opaque:S.transparent===!1&&S.blending===Gr&&S.alphaToCoverage===!1,alphaMap:Y,alphaTest:fe,alphaHash:de,combine:S.combine,mapUv:wt&&y(S.map.channel),aoMapUv:N&&y(S.aoMap.channel),lightMapUv:Cn&&y(S.lightMap.channel),bumpMapUv:Xe&&y(S.bumpMap.channel),normalMapUv:Ye&&y(S.normalMap.channel),displacementMapUv:Se&&y(S.displacementMap.channel),emissiveMapUv:_t&&y(S.emissiveMap.channel),metalnessMapUv:Ee&&y(S.metalnessMap.channel),roughnessMapUv:w&&y(S.roughnessMap.channel),anisotropyMapUv:ue&&y(S.anisotropyMap.channel),clearcoatMapUv:ge&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:ve&&y(S.sheenRoughnessMap.channel),specularMapUv:Ze&&y(S.specularMap.channel),specularColorMapUv:Ue&&y(S.specularColorMap.channel),specularIntensityMapUv:yt&&y(S.specularIntensityMap.channel),transmissionMapUv:P&&y(S.transmissionMap.channel),thicknessMapUv:oe&&y(S.thicknessMap.channel),alphaMapUv:Y&&y(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ye||_),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(wt||Y),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:De,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:je,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Dt,decodeVideoTexture:wt&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===dt,decodeVideoTextureEmissive:_t&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===dt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Xt,flipSided:S.side===pn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Fe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&S.extensions.multiDraw===!0||$e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Zt.vertexUv1s=c.has(1),Zt.vertexUv2s=c.has(2),Zt.vertexUv3s=c.has(3),c.clear(),Zt}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(M,S),x(M,S),M.push(n.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=g[S.type],R;if(M){let B=Mi[M];R=y_.clone(B.uniforms)}else R=S.uniforms;return R}function T(S,M){let R;for(let B=0,O=u.length;B<O;B++){let V=u[B];if(V.cacheKey===M){R=V,++R.usedTimes;break}}return R===void 0&&(R=new fA(n,M,S,s),u.push(R)),R}function D(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:D,releaseShaderCache:C,programs:u,dispose:A}}function mA(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function gA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function H_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function V_(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d,f,h,g,y,m){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},n[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=y,p.group=m),e++,p}function a(d,f,h,g,y,m){let p=o(d,f,h,g,y,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function l(d,f,h,g,y,m){let p=o(d,f,h,g,y,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,f){t.length>1&&t.sort(d||gA),i.length>1&&i.sort(f||H_),r.length>1&&r.sort(f||H_)}function u(){for(let d=e,f=n.length;d<f;d++){let h=n[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function yA(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new V_,n.set(i,[o])):r>=s.length?(o=new V_,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function vA(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new ke};break;case"SpotLight":t={position:new I,direction:new I,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new I,halfWidth:new I,halfHeight:new I};break}return n[e.id]=t,t}}}function _A(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xA=0;function MA(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function EA(n){let e=new vA,t=_A(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new I);let r=new I,s=new gt,o=new gt;function a(c){let u=0,d=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,g=0,y=0,m=0,p=0,b=0,x=0,v=0,T=0,D=0,C=0;c.sort(MA);for(let S=0,M=c.length;S<M;S++){let R=c[S],B=R.color,O=R.intensity,V=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=B.r*O,d+=B.g*O,f+=B.b*O;else if(R.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(R.sh.coefficients[W],O);C++}else if(R.isDirectionalLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,G=t.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[h]=G,i.directionalShadowMap[h]=j,i.directionalShadowMatrix[h]=R.shadow.matrix,b++}i.directional[h]=W,h++}else if(R.isSpotLight){let W=e.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(B).multiplyScalar(O),W.distance=V,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,i.spot[y]=W;let Q=R.shadow;if(R.map&&(i.spotLightMap[T]=R.map,T++,Q.updateMatrices(R),R.castShadow&&D++),i.spotLightMatrix[y]=Q.matrix,R.castShadow){let G=t.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[y]=G,i.spotShadowMap[y]=j,v++}y++}else if(R.isRectAreaLight){let W=e.get(R);W.color.copy(B).multiplyScalar(O),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=W,m++}else if(R.isPointLight){let W=e.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){let Q=R.shadow,G=t.get(R);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=j,i.pointShadowMatrix[g]=R.shadow.matrix,x++}i.point[g]=W,g++}else if(R.isHemisphereLight){let W=e.get(R);W.skyColor.copy(R.color).multiplyScalar(O),W.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[p]=W,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=se.LTC_FLOAT_1,i.rectAreaLTC2=se.LTC_FLOAT_2):(i.rectAreaLTC1=se.LTC_HALF_1,i.rectAreaLTC2=se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==h||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==b||A.numPointShadows!==x||A.numSpotShadows!==v||A.numSpotMaps!==T||A.numLightProbes!==C)&&(i.directional.length=h,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,A.directionalLength=h,A.pointLength=g,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=b,A.numPointShadows=x,A.numSpotShadows=v,A.numSpotMaps=T,A.numLightProbes=C,i.version=xA++)}function l(c,u){let d=0,f=0,h=0,g=0,y=0,m=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let x=c[p];if(x.isDirectionalLight){let v=i.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),d++}else if(x.isSpotLight){let v=i.spot[h];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(x.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){let v=i.hemi[y];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:i}}function z_(n){let e=new EA(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function bA(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new z_(n),e.set(r,[a])):s>=o.length?(a=new z_(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var SA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wA=`uniform sampler2D shadow_pass;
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
}`;function TA(n,e,t){let i=new Ys,r=new he,s=new he,o=new ut,a=new zc({depthPacking:i_}),l=new Gc,c={},u=t.maxTextureSize,d={[zi]:pn,[pn]:zi,[Xt]:Xt},f=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:SA,fragmentShader:wA}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new rt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wp;let p=this.type;this.render=function(D,C,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;let S=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Xi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let O=p!==mi&&this.type===mi,V=p===mi&&this.type!==mi;for(let j=0,W=D.length;j<W;j++){let Q=D[j],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let le=G.getFrameExtents();if(r.multiply(le),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/le.x),r.x=s.x*le.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/le.y),r.y=s.y*le.y,G.mapSize.y=s.y)),G.map===null||O===!0||V===!0){let be=this.type!==mi?{minFilter:Fn,magFilter:Fn}:{};G.map!==null&&G.map.dispose(),G.map=new hi(r.x,r.y,be),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let me=G.getViewportCount();for(let be=0;be<me;be++){let je=G.getViewport(be);o.set(s.x*je.x,s.y*je.y,s.x*je.z,s.y*je.w),B.viewport(o),G.updateMatrices(Q,be),i=G.getFrustum(),v(C,A,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===mi&&b(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,M,R)};function b(D,C){let A=e.update(y);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,h.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new hi(r.x,r.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,y,null),h.uniforms.shadow_pass.value=D.mapPass.texture,h.uniforms.resolution.value=D.mapSize,h.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(C,null,A,h,y,null)}function x(D,C,A,S){let M=null,R=A.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(R!==void 0)M=R;else if(M=A.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let B=M.uuid,O=C.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let j=V[O];j===void 0&&(j=M.clone(),V[O]=j,C.addEventListener("dispose",T)),M=j}if(M.visible=C.visible,M.wireframe=C.wireframe,S===mi?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let B=n.properties.get(M);B.light=A}return M}function v(D,C,A,S,M){if(D.visible===!1)return;if(D.layers.test(C.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&M===mi)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,D.matrixWorld);let O=e.update(D),V=D.material;if(Array.isArray(V)){let j=O.groups;for(let W=0,Q=j.length;W<Q;W++){let G=j[W],le=V[G.materialIndex];if(le&&le.visible){let me=x(D,le,S,M);D.onBeforeShadow(n,D,C,A,O,me,G),n.renderBufferDirect(A,null,O,me,D,G),D.onAfterShadow(n,D,C,A,O,me,G)}}}else if(V.visible){let j=x(D,V,S,M);D.onBeforeShadow(n,D,C,A,O,j,null),n.renderBufferDirect(A,null,O,j,D,null),D.onAfterShadow(n,D,C,A,O,j,null)}}let B=D.children;for(let O=0,V=B.length;O<V;O++)v(B[O],C,A,S,M)}function T(D){D.target.removeEventListener("dispose",T);for(let A in c){let S=c[A],M=D.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var CA={[tu]:nu,[iu]:ou,[ru]:au,[Wr]:su,[nu]:tu,[ou]:iu,[au]:ru,[su]:Wr};function DA(n,e){function t(){let P=!1,oe=new ut,z=null,Y=new ut(0,0,0,0);return{setMask:function(fe){z!==fe&&!P&&(n.colorMask(fe,fe,fe,fe),z=fe)},setLocked:function(fe){P=fe},setClear:function(fe,de,Fe,Dt,Zt){Zt===!0&&(fe*=Dt,de*=Dt,Fe*=Dt),oe.set(fe,de,Fe,Dt),Y.equals(oe)===!1&&(n.clearColor(fe,de,Fe,Dt),Y.copy(oe))},reset:function(){P=!1,z=null,Y.set(-1,0,0,0)}}}function i(){let P=!1,oe=!1,z=null,Y=null,fe=null;return{setReversed:function(de){if(oe!==de){let Fe=e.get("EXT_clip_control");oe?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);let Dt=fe;fe=null,this.setClear(Dt)}oe=de},getReversed:function(){return oe},setTest:function(de){de?ce(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(de){z!==de&&!P&&(n.depthMask(de),z=de)},setFunc:function(de){if(oe&&(de=CA[de]),Y!==de){switch(de){case tu:n.depthFunc(n.NEVER);break;case nu:n.depthFunc(n.ALWAYS);break;case iu:n.depthFunc(n.LESS);break;case Wr:n.depthFunc(n.LEQUAL);break;case ru:n.depthFunc(n.EQUAL);break;case su:n.depthFunc(n.GEQUAL);break;case ou:n.depthFunc(n.GREATER);break;case au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=de}},setLocked:function(de){P=de},setClear:function(de){fe!==de&&(oe&&(de=1-de),n.clearDepth(de),fe=de)},reset:function(){P=!1,z=null,Y=null,fe=null,oe=!1}}}function r(){let P=!1,oe=null,z=null,Y=null,fe=null,de=null,Fe=null,Dt=null,Zt=null;return{setTest:function(lt){P||(lt?ce(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(lt){oe!==lt&&!P&&(n.stencilMask(lt),oe=lt)},setFunc:function(lt,Hn,Ei){(z!==lt||Y!==Hn||fe!==Ei)&&(n.stencilFunc(lt,Hn,Ei),z=lt,Y=Hn,fe=Ei)},setOp:function(lt,Hn,Ei){(de!==lt||Fe!==Hn||Dt!==Ei)&&(n.stencilOp(lt,Hn,Ei),de=lt,Fe=Hn,Dt=Ei)},setLocked:function(lt){P=lt},setClear:function(lt){Zt!==lt&&(n.clearStencil(lt),Zt=lt)},reset:function(){P=!1,oe=null,z=null,Y=null,fe=null,de=null,Fe=null,Dt=null,Zt=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},d={},f=new WeakMap,h=[],g=null,y=!1,m=null,p=null,b=null,x=null,v=null,T=null,D=null,C=new ke(0,0,0),A=0,S=!1,M=null,R=null,B=null,O=null,V=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=Q>=2);let le=null,me={},be=n.getParameter(n.SCISSOR_BOX),je=n.getParameter(n.VIEWPORT),pt=new ut().fromArray(be),q=new ut().fromArray(je);function ie(P,oe,z,Y){let fe=new Uint8Array(4),de=n.createTexture();n.bindTexture(P,de),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Fe=0;Fe<z;Fe++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(oe,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(oe+Fe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return de}let xe={};xe[n.TEXTURE_2D]=ie(n.TEXTURE_2D,n.TEXTURE_2D,1),xe[n.TEXTURE_CUBE_MAP]=ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[n.TEXTURE_2D_ARRAY]=ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),xe[n.TEXTURE_3D]=ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(n.DEPTH_TEST),o.setFunc(Wr),Xe(!1),Ye(Sp),ce(n.CULL_FACE),N(Xi);function ce(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function De(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Re(P,oe){return d[P]!==oe?(n.bindFramebuffer(P,oe),d[P]=oe,P===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=oe),P===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=oe),!0):!1}function $e(P,oe){let z=h,Y=!1;if(P){z=f.get(oe),z===void 0&&(z=[],f.set(oe,z));let fe=P.textures;if(z.length!==fe.length||z[0]!==n.COLOR_ATTACHMENT0){for(let de=0,Fe=fe.length;de<Fe;de++)z[de]=n.COLOR_ATTACHMENT0+de;z.length=fe.length,Y=!0}}else z[0]!==n.BACK&&(z[0]=n.BACK,Y=!0);Y&&n.drawBuffers(z)}function wt(P){return g!==P?(n.useProgram(P),g=P,!0):!1}let Je={[dr]:n.FUNC_ADD,[Iv]:n.FUNC_SUBTRACT,[Av]:n.FUNC_REVERSE_SUBTRACT};Je[Rv]=n.MIN,Je[Nv]=n.MAX;let Rt={[Pv]:n.ZERO,[Lv]:n.ONE,[Fv]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[Vv]:n.SRC_ALPHA_SATURATE,[Bv]:n.DST_COLOR,[kv]:n.DST_ALPHA,[Ov]:n.ONE_MINUS_SRC_COLOR,[wc]:n.ONE_MINUS_SRC_ALPHA,[Hv]:n.ONE_MINUS_DST_COLOR,[Uv]:n.ONE_MINUS_DST_ALPHA,[zv]:n.CONSTANT_COLOR,[Gv]:n.ONE_MINUS_CONSTANT_COLOR,[Wv]:n.CONSTANT_ALPHA,[jv]:n.ONE_MINUS_CONSTANT_ALPHA};function N(P,oe,z,Y,fe,de,Fe,Dt,Zt,lt){if(P===Xi){y===!0&&(De(n.BLEND),y=!1);return}if(y===!1&&(ce(n.BLEND),y=!0),P!==Dv){if(P!==m||lt!==S){if((p!==dr||v!==dr)&&(n.blendEquation(n.FUNC_ADD),p=dr,v=dr),lt)switch(P){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tp:n.blendFunc(n.ONE,n.ONE);break;case Cp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Tp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Cp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Dp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}b=null,x=null,T=null,D=null,C.set(0,0,0),A=0,m=P,S=lt}return}fe=fe||oe,de=de||z,Fe=Fe||Y,(oe!==p||fe!==v)&&(n.blendEquationSeparate(Je[oe],Je[fe]),p=oe,v=fe),(z!==b||Y!==x||de!==T||Fe!==D)&&(n.blendFuncSeparate(Rt[z],Rt[Y],Rt[de],Rt[Fe]),b=z,x=Y,T=de,D=Fe),(Dt.equals(C)===!1||Zt!==A)&&(n.blendColor(Dt.r,Dt.g,Dt.b,Zt),C.copy(Dt),A=Zt),m=P,S=!1}function Cn(P,oe){P.side===Xt?De(n.CULL_FACE):ce(n.CULL_FACE);let z=P.side===pn;oe&&(z=!z),Xe(z),P.blending===Gr&&P.transparent===!1?N(Xi):N(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),s.setMask(P.colorWrite);let Y=P.stencilWrite;a.setTest(Y),Y&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_t(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(P){M!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),M=P)}function Ye(P){P!==wv?(ce(n.CULL_FACE),P!==R&&(P===Sp?n.cullFace(n.BACK):P===Tv?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),R=P}function Se(P){P!==B&&(W&&n.lineWidth(P),B=P)}function _t(P,oe,z){P?(ce(n.POLYGON_OFFSET_FILL),(O!==oe||V!==z)&&(n.polygonOffset(oe,z),O=oe,V=z)):De(n.POLYGON_OFFSET_FILL)}function Ee(P){P?ce(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function w(P){P===void 0&&(P=n.TEXTURE0+j-1),le!==P&&(n.activeTexture(P),le=P)}function _(P,oe,z){z===void 0&&(le===null?z=n.TEXTURE0+j-1:z=le);let Y=me[z];Y===void 0&&(Y={type:void 0,texture:void 0},me[z]=Y),(Y.type!==P||Y.texture!==oe)&&(le!==z&&(n.activeTexture(z),le=z),n.bindTexture(P,oe||xe[P]),Y.type=P,Y.texture=oe)}function k(){let P=me[le];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ue(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ke(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ce(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ie(P){pt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),pt.copy(P))}function ve(P){q.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),q.copy(P))}function Ze(P,oe){let z=c.get(oe);z===void 0&&(z=new WeakMap,c.set(oe,z));let Y=z.get(P);Y===void 0&&(Y=n.getUniformBlockIndex(oe,P.name),z.set(P,Y))}function Ue(P,oe){let Y=c.get(oe).get(P);l.get(oe)!==Y&&(n.uniformBlockBinding(oe,Y,P.__bindingPointIndex),l.set(oe,Y))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,me={},d={},f=new WeakMap,h=[],g=null,y=!1,m=null,p=null,b=null,x=null,v=null,T=null,D=null,C=new ke(0,0,0),A=0,S=!1,M=null,R=null,B=null,O=null,V=null,pt.set(0,0,n.canvas.width,n.canvas.height),q.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ce,disable:De,bindFramebuffer:Re,drawBuffers:$e,useProgram:wt,setBlending:N,setMaterial:Cn,setFlipSided:Xe,setCullFace:Ye,setLineWidth:Se,setPolygonOffset:_t,setScissorTest:Ee,activeTexture:w,bindTexture:_,unbindTexture:k,compressedTexImage2D:X,compressedTexImage3D:J,texImage2D:ye,texImage3D:Ce,updateUBOMapping:Ze,uniformBlockBinding:Ue,texStorage2D:Ke,texStorage3D:te,texSubImage2D:$,texSubImage3D:Me,compressedTexSubImage2D:ue,compressedTexSubImage3D:ge,scissor:Ie,viewport:ve,reset:yt}}function IA(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,_){return h?new OffscreenCanvas(w,_):js("canvas")}function y(w,_,k){let X=1,J=Ee(w);if((J.width>k||J.height>k)&&(X=k/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let $=Math.floor(X*J.width),Me=Math.floor(X*J.height);d===void 0&&(d=g($,Me));let ue=_?g($,Me):d;return ue.width=$,ue.height=Me,ue.getContext("2d").drawImage(w,0,0,$,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+Me+")."),ue}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function b(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(w,_,k,X,J=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=_;if(_===n.RED&&(k===n.FLOAT&&($=n.R32F),k===n.HALF_FLOAT&&($=n.R16F),k===n.UNSIGNED_BYTE&&($=n.R8)),_===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.R8UI),k===n.UNSIGNED_SHORT&&($=n.R16UI),k===n.UNSIGNED_INT&&($=n.R32UI),k===n.BYTE&&($=n.R8I),k===n.SHORT&&($=n.R16I),k===n.INT&&($=n.R32I)),_===n.RG&&(k===n.FLOAT&&($=n.RG32F),k===n.HALF_FLOAT&&($=n.RG16F),k===n.UNSIGNED_BYTE&&($=n.RG8)),_===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RG8UI),k===n.UNSIGNED_SHORT&&($=n.RG16UI),k===n.UNSIGNED_INT&&($=n.RG32UI),k===n.BYTE&&($=n.RG8I),k===n.SHORT&&($=n.RG16I),k===n.INT&&($=n.RG32I)),_===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGB8UI),k===n.UNSIGNED_SHORT&&($=n.RGB16UI),k===n.UNSIGNED_INT&&($=n.RGB32UI),k===n.BYTE&&($=n.RGB8I),k===n.SHORT&&($=n.RGB16I),k===n.INT&&($=n.RGB32I)),_===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&($=n.RGBA8UI),k===n.UNSIGNED_SHORT&&($=n.RGBA16UI),k===n.UNSIGNED_INT&&($=n.RGBA32UI),k===n.BYTE&&($=n.RGBA8I),k===n.SHORT&&($=n.RGBA16I),k===n.INT&&($=n.RGBA32I)),_===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),_===n.RGBA){let Me=J?aa:tt.getTransfer(X);k===n.FLOAT&&($=n.RGBA32F),k===n.HALF_FLOAT&&($=n.RGBA16F),k===n.UNSIGNED_BYTE&&($=Me===dt?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(w,_){let k;return w?_===null||_===Mr||_===es?k=n.DEPTH24_STENCIL8:_===vi?k=n.DEPTH32F_STENCIL8:_===eo&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Mr||_===es?k=n.DEPTH_COMPONENT24:_===vi?k=n.DEPTH_COMPONENT32F:_===eo&&(k=n.DEPTH_COMPONENT16),k}function T(w,_){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Fn&&w.minFilter!==wn?Math.log2(Math.max(_.width,_.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?_.mipmaps.length:1}function D(w){let _=w.target;_.removeEventListener("dispose",D),A(_),_.isVideoTexture&&u.delete(_)}function C(w){let _=w.target;_.removeEventListener("dispose",C),M(_)}function A(w){let _=i.get(w);if(_.__webglInit===void 0)return;let k=w.source,X=f.get(k);if(X){let J=X[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(w),Object.keys(X).length===0&&f.delete(k)}i.remove(w)}function S(w){let _=i.get(w);n.deleteTexture(_.__webglTexture);let k=w.source,X=f.get(k);delete X[_.__cacheKey],o.memory.textures--}function M(w){let _=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(_.__webglFramebuffer[X]))for(let J=0;J<_.__webglFramebuffer[X].length;J++)n.deleteFramebuffer(_.__webglFramebuffer[X][J]);else n.deleteFramebuffer(_.__webglFramebuffer[X]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[X])}else{if(Array.isArray(_.__webglFramebuffer))for(let X=0;X<_.__webglFramebuffer.length;X++)n.deleteFramebuffer(_.__webglFramebuffer[X]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let X=0;X<_.__webglColorRenderbuffer.length;X++)_.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[X]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let k=w.textures;for(let X=0,J=k.length;X<J;X++){let $=i.get(k[X]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),o.memory.textures--),i.remove(k[X])}i.remove(w)}let R=0;function B(){R=0}function O(){let w=R;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),R+=1,w}function V(w){let _=[];return _.push(w.wrapS),_.push(w.wrapT),_.push(w.wrapR||0),_.push(w.magFilter),_.push(w.minFilter),_.push(w.anisotropy),_.push(w.internalFormat),_.push(w.format),_.push(w.type),_.push(w.generateMipmaps),_.push(w.premultiplyAlpha),_.push(w.flipY),_.push(w.unpackAlignment),_.push(w.colorSpace),_.join()}function j(w,_){let k=i.get(w);if(w.isVideoTexture&&Se(w),w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){let X=w.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(k,w,_);return}}t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+_)}function W(w,_){let k=i.get(w);if(w.version>0&&k.__version!==w.version){q(k,w,_);return}t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+_)}function Q(w,_){let k=i.get(w);if(w.version>0&&k.__version!==w.version){q(k,w,_);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+_)}function G(w,_){let k=i.get(w);if(w.version>0&&k.__version!==w.version){ie(k,w,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+_)}let le={[Gi]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Tc]:n.MIRRORED_REPEAT},me={[Fn]:n.NEAREST,[t_]:n.NEAREST_MIPMAP_NEAREST,[Ra]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[uu]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},be={[s_]:n.NEVER,[d_]:n.ALWAYS,[o_]:n.LESS,[Vp]:n.LEQUAL,[a_]:n.EQUAL,[u_]:n.GEQUAL,[l_]:n.GREATER,[c_]:n.NOTEQUAL};function je(w,_){if(_.type===vi&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===wn||_.magFilter===uu||_.magFilter===Ra||_.magFilter===gi||_.minFilter===wn||_.minFilter===uu||_.minFilter===Ra||_.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,le[_.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,le[_.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,le[_.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,me[_.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,me[_.minFilter]),_.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,be[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Fn||_.minFilter!==Ra&&_.minFilter!==gi||_.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function pt(w,_){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,_.addEventListener("dispose",D));let X=_.source,J=f.get(X);J===void 0&&(J={},f.set(X,J));let $=V(_);if($!==w.__cacheKey){J[$]===void 0&&(J[$]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,k=!0),J[$].usedTimes++;let Me=J[w.__cacheKey];Me!==void 0&&(J[w.__cacheKey].usedTimes--,Me.usedTimes===0&&S(_)),w.__cacheKey=$,w.__webglTexture=J[$].texture}return k}function q(w,_,k){let X=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(X=n.TEXTURE_3D);let J=pt(w,_),$=_.source;t.bindTexture(X,w.__webglTexture,n.TEXTURE0+k);let Me=i.get($);if($.version!==Me.__version||J===!0){t.activeTexture(n.TEXTURE0+k);let ue=tt.getPrimaries(tt.workingColorSpace),ge=_.colorSpace===Yi?null:tt.getPrimaries(_.colorSpace),Ke=_.colorSpace===Yi||ue===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let te=y(_.image,!1,r.maxTextureSize);te=_t(_,te);let ye=s.convert(_.format,_.colorSpace),Ce=s.convert(_.type),Ie=x(_.internalFormat,ye,Ce,_.colorSpace,_.isVideoTexture);je(X,_);let ve,Ze=_.mipmaps,Ue=_.isVideoTexture!==!0,yt=Me.__version===void 0||J===!0,P=$.dataReady,oe=T(_,te);if(_.isDepthTexture)Ie=v(_.format===jr,_.type),yt&&(Ue?t.texStorage2D(n.TEXTURE_2D,1,Ie,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Ie,te.width,te.height,0,ye,Ce,null));else if(_.isDataTexture)if(Ze.length>0){Ue&&yt&&t.texStorage2D(n.TEXTURE_2D,oe,Ie,Ze[0].width,Ze[0].height);for(let z=0,Y=Ze.length;z<Y;z++)ve=Ze[z],Ue?P&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,ve.width,ve.height,ye,Ce,ve.data):t.texImage2D(n.TEXTURE_2D,z,Ie,ve.width,ve.height,0,ye,Ce,ve.data);_.generateMipmaps=!1}else Ue?(yt&&t.texStorage2D(n.TEXTURE_2D,oe,Ie,te.width,te.height),P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,te.width,te.height,ye,Ce,te.data)):t.texImage2D(n.TEXTURE_2D,0,Ie,te.width,te.height,0,ye,Ce,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ue&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Ie,Ze[0].width,Ze[0].height,te.depth);for(let z=0,Y=Ze.length;z<Y;z++)if(ve=Ze[z],_.format!==Un)if(ye!==null)if(Ue){if(P)if(_.layerUpdates.size>0){let fe=Zp(ve.width,ve.height,_.format,_.type);for(let de of _.layerUpdates){let Fe=ve.data.subarray(de*fe/ve.data.BYTES_PER_ELEMENT,(de+1)*fe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,de,ve.width,ve.height,1,ye,Fe)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,ve.width,ve.height,te.depth,ye,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,z,Ie,ve.width,ve.height,te.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?P&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,z,0,0,0,ve.width,ve.height,te.depth,ye,Ce,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,z,Ie,ve.width,ve.height,te.depth,0,ye,Ce,ve.data)}else{Ue&&yt&&t.texStorage2D(n.TEXTURE_2D,oe,Ie,Ze[0].width,Ze[0].height);for(let z=0,Y=Ze.length;z<Y;z++)ve=Ze[z],_.format!==Un?ye!==null?Ue?P&&t.compressedTexSubImage2D(n.TEXTURE_2D,z,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,z,Ie,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?P&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,ve.width,ve.height,ye,Ce,ve.data):t.texImage2D(n.TEXTURE_2D,z,Ie,ve.width,ve.height,0,ye,Ce,ve.data)}else if(_.isDataArrayTexture)if(Ue){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,oe,Ie,te.width,te.height,te.depth),P)if(_.layerUpdates.size>0){let z=Zp(te.width,te.height,_.format,_.type);for(let Y of _.layerUpdates){let fe=te.data.subarray(Y*z/te.data.BYTES_PER_ELEMENT,(Y+1)*z/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Y,te.width,te.height,1,ye,Ce,fe)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ye,Ce,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ie,te.width,te.height,te.depth,0,ye,Ce,te.data);else if(_.isData3DTexture)Ue?(yt&&t.texStorage3D(n.TEXTURE_3D,oe,Ie,te.width,te.height,te.depth),P&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ye,Ce,te.data)):t.texImage3D(n.TEXTURE_3D,0,Ie,te.width,te.height,te.depth,0,ye,Ce,te.data);else if(_.isFramebufferTexture){if(yt)if(Ue)t.texStorage2D(n.TEXTURE_2D,oe,Ie,te.width,te.height);else{let z=te.width,Y=te.height;for(let fe=0;fe<oe;fe++)t.texImage2D(n.TEXTURE_2D,fe,Ie,z,Y,0,ye,Ce,null),z>>=1,Y>>=1}}else if(Ze.length>0){if(Ue&&yt){let z=Ee(Ze[0]);t.texStorage2D(n.TEXTURE_2D,oe,Ie,z.width,z.height)}for(let z=0,Y=Ze.length;z<Y;z++)ve=Ze[z],Ue?P&&t.texSubImage2D(n.TEXTURE_2D,z,0,0,ye,Ce,ve):t.texImage2D(n.TEXTURE_2D,z,Ie,ye,Ce,ve);_.generateMipmaps=!1}else if(Ue){if(yt){let z=Ee(te);t.texStorage2D(n.TEXTURE_2D,oe,Ie,z.width,z.height)}P&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ce,te)}else t.texImage2D(n.TEXTURE_2D,0,Ie,ye,Ce,te);m(_)&&p(X),Me.__version=$.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function ie(w,_,k){if(_.image.length!==6)return;let X=pt(w,_),J=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+k);let $=i.get(J);if(J.version!==$.__version||X===!0){t.activeTexture(n.TEXTURE0+k);let Me=tt.getPrimaries(tt.workingColorSpace),ue=_.colorSpace===Yi?null:tt.getPrimaries(_.colorSpace),ge=_.colorSpace===Yi||Me===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Ke=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,ye=[];for(let Y=0;Y<6;Y++)!Ke&&!te?ye[Y]=y(_.image[Y],!0,r.maxCubemapSize):ye[Y]=te?_.image[Y].image:_.image[Y],ye[Y]=_t(_,ye[Y]);let Ce=ye[0],Ie=s.convert(_.format,_.colorSpace),ve=s.convert(_.type),Ze=x(_.internalFormat,Ie,ve,_.colorSpace),Ue=_.isVideoTexture!==!0,yt=$.__version===void 0||X===!0,P=J.dataReady,oe=T(_,Ce);je(n.TEXTURE_CUBE_MAP,_);let z;if(Ke){Ue&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Ze,Ce.width,Ce.height);for(let Y=0;Y<6;Y++){z=ye[Y].mipmaps;for(let fe=0;fe<z.length;fe++){let de=z[fe];_.format!==Un?Ie!==null?Ue?P&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe,0,0,de.width,de.height,Ie,de.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe,Ze,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe,0,0,de.width,de.height,Ie,ve,de.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe,Ze,de.width,de.height,0,Ie,ve,de.data)}}}else{if(z=_.mipmaps,Ue&&yt){z.length>0&&oe++;let Y=Ee(ye[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,oe,Ze,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){Ue?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ye[Y].width,ye[Y].height,Ie,ve,ye[Y].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ze,ye[Y].width,ye[Y].height,0,Ie,ve,ye[Y].data);for(let fe=0;fe<z.length;fe++){let Fe=z[fe].image[Y].image;Ue?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe+1,0,0,Fe.width,Fe.height,Ie,ve,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe+1,Ze,Fe.width,Fe.height,0,Ie,ve,Fe.data)}}else{Ue?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Ie,ve,ye[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ze,Ie,ve,ye[Y]);for(let fe=0;fe<z.length;fe++){let de=z[fe];Ue?P&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe+1,0,0,Ie,ve,de.image[Y]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,fe+1,Ze,Ie,ve,de.image[Y])}}}m(_)&&p(n.TEXTURE_CUBE_MAP),$.__version=J.version,_.onUpdate&&_.onUpdate(_)}w.__version=_.version}function xe(w,_,k,X,J,$){let Me=s.convert(k.format,k.colorSpace),ue=s.convert(k.type),ge=x(k.internalFormat,Me,ue,k.colorSpace),Ke=i.get(_),te=i.get(k);if(te.__renderTarget=_,!Ke.__hasExternalTextures){let ye=Math.max(1,_.width>>$),Ce=Math.max(1,_.height>>$);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,$,ge,ye,Ce,_.depth,0,Me,ue,null):t.texImage2D(J,$,ge,ye,Ce,0,Me,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,J,te.__webglTexture,0,Xe(_)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,J,te.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(w,_,k){if(n.bindRenderbuffer(n.RENDERBUFFER,w),_.depthBuffer){let X=_.depthTexture,J=X&&X.isDepthTexture?X.type:null,$=v(_.stencilBuffer,J),Me=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=Xe(_);Ye(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,$,_.width,_.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,$,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,$,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,w)}else{let X=_.textures;for(let J=0;J<X.length;J++){let $=X[J],Me=s.convert($.format,$.colorSpace),ue=s.convert($.type),ge=x($.internalFormat,Me,ue,$.colorSpace),Ke=Xe(_);k&&Ye(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke,ge,_.width,_.height):Ye(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke,ge,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ge,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(w,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(_.depthTexture);X.__renderTarget=_,(!X.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),j(_.depthTexture,0);let J=X.__webglTexture,$=Xe(_);if(_.depthTexture.format===zr)Ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(_.depthTexture.format===jr)Ye(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Re(w){let _=i.get(w),k=w.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==w.depthTexture){let X=w.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),X){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=X}if(w.depthTexture&&!_.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");De(_.__webglFramebuffer,w)}else if(k){_.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[X]),_.__webglDepthbuffer[X]===void 0)_.__webglDepthbuffer[X]=n.createRenderbuffer(),ce(_.__webglDepthbuffer[X],w,!1);else{let J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=_.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),ce(_.__webglDepthbuffer,w,!1);else{let X=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function $e(w,_,k){let X=i.get(w);_!==void 0&&xe(X.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Re(w)}function wt(w){let _=w.texture,k=i.get(w),X=i.get(_);w.addEventListener("dispose",C);let J=w.textures,$=w.isWebGLCubeRenderTarget===!0,Me=J.length>1;if(Me||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=_.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer[ue]=[];for(let ge=0;ge<_.mipmaps.length;ge++)k.__webglFramebuffer[ue][ge]=n.createFramebuffer()}else k.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){k.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)k.__webglFramebuffer[ue]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ue=0,ge=J.length;ue<ge;ue++){let Ke=i.get(J[ue]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Ye(w)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ue=0;ue<J.length;ue++){let ge=J[ue];k.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ue]);let Ke=s.convert(ge.format,ge.colorSpace),te=s.convert(ge.type),ye=x(ge.internalFormat,Ke,te,ge.colorSpace,w.isXRRenderTarget===!0),Ce=Xe(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,ye,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,k.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(k.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),je(n.TEXTURE_CUBE_MAP,_);for(let ue=0;ue<6;ue++)if(_.mipmaps&&_.mipmaps.length>0)for(let ge=0;ge<_.mipmaps.length;ge++)xe(k.__webglFramebuffer[ue][ge],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else xe(k.__webglFramebuffer[ue],w,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(_)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ue=0,ge=J.length;ue<ge;ue++){let Ke=J[ue],te=i.get(Ke);t.bindTexture(n.TEXTURE_2D,te.__webglTexture),je(n.TEXTURE_2D,Ke),xe(k.__webglFramebuffer,w,Ke,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,0),m(Ke)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,X.__webglTexture),je(ue,_),_.mipmaps&&_.mipmaps.length>0)for(let ge=0;ge<_.mipmaps.length;ge++)xe(k.__webglFramebuffer[ge],w,_,n.COLOR_ATTACHMENT0,ue,ge);else xe(k.__webglFramebuffer,w,_,n.COLOR_ATTACHMENT0,ue,0);m(_)&&p(ue),t.unbindTexture()}w.depthBuffer&&Re(w)}function Je(w){let _=w.textures;for(let k=0,X=_.length;k<X;k++){let J=_[k];if(m(J)){let $=b(w),Me=i.get(J).__webglTexture;t.bindTexture($,Me),p($),t.unbindTexture()}}}let Rt=[],N=[];function Cn(w){if(w.samples>0){if(Ye(w)===!1){let _=w.textures,k=w.width,X=w.height,J=n.COLOR_BUFFER_BIT,$=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(w),ue=_.length>1;if(ue)for(let ge=0;ge<_.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<_.length;ge++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let Ke=i.get(_[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ke,0)}n.blitFramebuffer(0,0,k,X,0,0,k,X,J,n.NEAREST),l===!0&&(Rt.length=0,N.length=0,Rt.push(n.COLOR_ATTACHMENT0+ge),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Rt.push($),N.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Rt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let ge=0;ge<_.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let Ke=i.get(_[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){let _=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Xe(w){return Math.min(r.maxSamples,w.samples)}function Ye(w){let _=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Se(w){let _=o.render.frame;u.get(w)!==_&&(u.set(w,_),w.update())}function _t(w,_){let k=w.colorSpace,X=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==$r&&k!==Yi&&(tt.getTransfer(k)===dt?(X!==Un||J!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),_}function Ee(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=j,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=$e,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Je,this.updateMultisampleRenderTarget=Cn,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Ye}function AA(n,e){function t(i,r=Yi){let s,o=tt.getTransfer(r);if(i===yi)return n.UNSIGNED_BYTE;if(i===fu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===hu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Np)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ap)return n.BYTE;if(i===Rp)return n.SHORT;if(i===eo)return n.UNSIGNED_SHORT;if(i===du)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===to)return n.HALF_FLOAT;if(i===Pp)return n.ALPHA;if(i===Lp)return n.RGB;if(i===Un)return n.RGBA;if(i===Fp)return n.LUMINANCE;if(i===Op)return n.LUMINANCE_ALPHA;if(i===zr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===kp)return n.RED;if(i===pu)return n.RED_INTEGER;if(i===Up)return n.RG;if(i===mu)return n.RG_INTEGER;if(i===gu)return n.RGBA_INTEGER;if(i===Na||i===Pa||i===La||i===Fa)if(o===dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===La)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===La)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yu||i===vu||i===_u||i===xu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===yu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_u)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mu||i===Eu||i===bu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mu||i===Eu)return o===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Su||i===wu||i===Tu||i===Cu||i===Du||i===Iu||i===Au||i===Ru||i===Nu||i===Pu||i===Lu||i===Fu||i===Ou||i===ku)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Su)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Cu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Du)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Iu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Au)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ru)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Nu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fu)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ou)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ku)return o===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oa||i===Uu||i===Bu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Oa)return o===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Uu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Bp||i===Hu||i===Vu||i===zu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Oa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var RA={type:"move"},Ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,i),p=this._getHandJoint(c,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,g=.005;c.inputState.pinching&&f>h+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(RA)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},NA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PA=`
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

}`,cm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let r=new xi,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ei({vertexShader:NA,fragmentShader:PA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new Zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},um=class extends Wi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,g=null,y=new cm,m=t.getContextAttributes(),p=null,b=null,x=[],v=[],T=new he,D=null,C=new $t;C.viewport=new ut;let A=new $t;A.viewport=new ut;let S=[C,A],M=new eu,R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ie=x[q];return ie===void 0&&(ie=new Ua,x[q]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(q){let ie=x[q];return ie===void 0&&(ie=new Ua,x[q]=ie),ie.getGripSpace()},this.getHand=function(q){let ie=x[q];return ie===void 0&&(ie=new Ua,x[q]=ie),ie.getHandSpace()};function O(q){let ie=v.indexOf(q.inputSource);if(ie===-1)return;let xe=x[ie];xe!==void 0&&(xe.update(q.inputSource,q.frame,c||o),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function V(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",j);for(let q=0;q<x.length;q++){let ie=v[q];ie!==null&&(v[q]=null,x[q].disconnect(ie))}R=null,B=null,y.reset(),e.setRenderTarget(p),h=null,f=null,d=null,r=null,b=null,pt.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",V),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(T),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let xe=null,ce=null,De=null;m.depth&&(De=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=m.stencil?jr:zr,ce=m.stencil?es:Mr);let Re={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:s};d=new XRWebGLBinding(r,t),f=d.createProjectionLayer(Re),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new hi(f.textureWidth,f.textureHeight,{format:Un,type:yi,depthTexture:new _a(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{let xe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new hi(h.framebufferWidth,h.framebufferHeight,{format:Un,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),pt.setContext(r),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(q){for(let ie=0;ie<q.removed.length;ie++){let xe=q.removed[ie],ce=v.indexOf(xe);ce>=0&&(v[ce]=null,x[ce].disconnect(xe))}for(let ie=0;ie<q.added.length;ie++){let xe=q.added[ie],ce=v.indexOf(xe);if(ce===-1){for(let Re=0;Re<x.length;Re++)if(Re>=v.length){v.push(xe),ce=Re;break}else if(v[Re]===null){v[Re]=xe,ce=Re;break}if(ce===-1)break}let De=x[ce];De&&De.connect(xe)}}let W=new I,Q=new I;function G(q,ie,xe){W.setFromMatrixPosition(ie.matrixWorld),Q.setFromMatrixPosition(xe.matrixWorld);let ce=W.distanceTo(Q),De=ie.projectionMatrix.elements,Re=xe.projectionMatrix.elements,$e=De[14]/(De[10]-1),wt=De[14]/(De[10]+1),Je=(De[9]+1)/De[5],Rt=(De[9]-1)/De[5],N=(De[8]-1)/De[0],Cn=(Re[8]+1)/Re[0],Xe=$e*N,Ye=$e*Cn,Se=ce/(-N+Cn),_t=Se*-N;if(ie.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(_t),q.translateZ(Se),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),De[10]===-1)q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ee=$e+Se,w=wt+Se,_=Xe-_t,k=Ye+(ce-_t),X=Je*wt/w*Ee,J=Rt*wt/w*Ee;q.projectionMatrix.makePerspective(_,k,X,J,Ee,w),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function le(q,ie){ie===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ie.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let ie=q.near,xe=q.far;y.texture!==null&&(y.depthNear>0&&(ie=y.depthNear),y.depthFar>0&&(xe=y.depthFar)),M.near=A.near=C.near=ie,M.far=A.far=C.far=xe,(R!==M.near||B!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,B=M.far),C.layers.mask=q.layers.mask|2,A.layers.mask=q.layers.mask|4,M.layers.mask=C.layers.mask|A.layers.mask;let ce=q.parent,De=M.cameras;le(M,ce);for(let Re=0;Re<De.length;Re++)le(De[Re],ce);De.length===2?G(M,C,A):M.projectionMatrix.copy(C.projectionMatrix),me(q,M,ce)};function me(q,ie,xe){xe===null?q.matrix.copy(ie.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(ie.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ie.projectionMatrix),q.projectionMatrixInverse.copy(ie.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ws*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(M)};let be=null;function je(q,ie){if(u=ie.getViewerPose(c||o),g=ie,u!==null){let xe=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let ce=!1;xe.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let Re=0;Re<xe.length;Re++){let $e=xe[Re],wt=null;if(h!==null)wt=h.getViewport($e);else{let Rt=d.getViewSubImage(f,$e);wt=Rt.viewport,Re===0&&(e.setRenderTargetTextures(b,Rt.colorTexture,f.ignoreDepthValues?void 0:Rt.depthStencilTexture),e.setRenderTarget(b))}let Je=S[Re];Je===void 0&&(Je=new $t,Je.layers.enable(Re),Je.viewport=new ut,S[Re]=Je),Je.matrix.fromArray($e.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray($e.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(wt.x,wt.y,wt.width,wt.height),Re===0&&(M.matrix.copy(Je.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(Je)}let De=r.enabledFeatures;if(De&&De.includes("depth-sensing")){let Re=d.getDepthInformation(xe[0]);Re&&Re.isValid&&Re.texture&&y.init(e,Re,r.renderState)}}for(let xe=0;xe<x.length;xe++){let ce=v[xe],De=x[xe];ce!==null&&De!==void 0&&De.update(ce,ie,c||o)}be&&be(q,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}let pt=new G_;pt.setAnimationLoop(je),this.setAnimationLoop=function(q){be=q},this.dispose=function(){}}},rs=new hr,LA=new gt;function FA(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,jp(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,b,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),d(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),f(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),y(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=e.get(p),x=b.envMap,v=b.envMapRotation;x&&(m.envMap.value=x,rs.copy(v),rs.x*=-1,rs.y*=-1,rs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),m.envMapRotation.value.setFromMatrix4(LA.makeRotationFromEuler(rs)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function OA(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let v=x.program;i.uniformBlockBinding(b,v)}function c(b,x){let v=r[b.id];v===void 0&&(g(b),v=u(b),r[b.id]=v,b.addEventListener("dispose",m));let T=x.program;i.updateUBOMapping(b,T);let D=e.render.frame;s[b.id]!==D&&(f(b),s[b.id]=D)}function u(b){let x=d();b.__bindingPointIndex=x;let v=n.createBuffer(),T=b.__size,D=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let x=r[b.id],v=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let D=0,C=v.length;D<C;D++){let A=Array.isArray(v[D])?v[D]:[v[D]];for(let S=0,M=A.length;S<M;S++){let R=A[S];if(h(R,D,S,T)===!0){let B=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],V=0;for(let j=0;j<O.length;j++){let W=O[j],Q=y(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,n.bufferSubData(n.UNIFORM_BUFFER,B+V,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,V),V+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(b,x,v,T){let D=b.value,C=x+"_"+v;if(T[C]===void 0)return typeof D=="number"||typeof D=="boolean"?T[C]=D:T[C]=D.clone(),!0;{let A=T[C];if(typeof D=="number"||typeof D=="boolean"){if(A!==D)return T[C]=D,!0}else if(A.equals(D)===!1)return A.copy(D),!0}return!1}function g(b){let x=b.uniforms,v=0,T=16;for(let C=0,A=x.length;C<A;C++){let S=Array.isArray(x[C])?x[C]:[x[C]];for(let M=0,R=S.length;M<R;M++){let B=S[M],O=Array.isArray(B.value)?B.value:[B.value];for(let V=0,j=O.length;V<j;V++){let W=O[V],Q=y(W),G=v%T,le=G%Q.boundary,me=G+le;v+=le,me!==0&&T-me<Q.storage&&(v+=T-me),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=Q.storage}}}let D=v%T;return D>0&&(v+=T-D),b.__size=v,b.__cache={},this}function y(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){let x=b.target;x.removeEventListener("dispose",m);let v=o.indexOf(x.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(let b in r)n.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var qu=class{constructor(e={}){let{canvas:t=f_(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),y=new Int32Array(4),m=null,p=null,b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=ti,this.toneMappingExposure=1;let v=this,T=!1,D=0,C=0,A=null,S=-1,M=null,R=new ut,B=new ut,O=null,V=new ke(0),j=0,W=t.width,Q=t.height,G=1,le=null,me=null,be=new ut(0,0,W,Q),je=new ut(0,0,W,Q),pt=!1,q=new Ys,ie=!1,xe=!1;this.transmissionResolutionScale=1;let ce=new gt,De=new gt,Re=new I,$e=new ut,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function Rt(){return A===null?G:1}let N=i;function Cn(E,L){return t.getContext(E,L)}try{let E={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"172"}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",de,!1),N===null){let L="webgl2";if(N=Cn(L,E),N===null)throw Cn(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xe,Ye,Se,_t,Ee,w,_,k,X,J,$,Me,ue,ge,Ke,te,ye,Ce,Ie,ve,Ze,Ue,yt,P;function oe(){Xe=new Q1(N),Xe.init(),Ue=new AA(N,Xe),Ye=new q1(N,Xe,e,Ue),Se=new DA(N,Xe),Ye.reverseDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),_t=new nI(N),Ee=new mA,w=new IA(N,Xe,Se,Ee,Ye,Ue,_t),_=new Y1(v),k=new K1(v),X=new cC(N),yt=new j1(N,X),J=new eI(N,X,_t,yt),$=new rI(N,J,X,_t),Ie=new iI(N,Ye,w),te=new X1(Ee),Me=new pA(v,_,k,Xe,Ye,yt,te),ue=new FA(v,Ee),ge=new yA,Ke=new bA(Xe),Ce=new W1(v,_,k,Se,$,h,l),ye=new TA(v,$,Ye),P=new OA(N,_t,Ye,Se),ve=new $1(N,Xe,_t),Ze=new tI(N,Xe,_t),_t.programs=Me.programs,v.capabilities=Ye,v.extensions=Xe,v.properties=Ee,v.renderLists=ge,v.shadowMap=ye,v.state=Se,v.info=_t}oe();let z=new um(v,N);this.xr=z,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(W,Q,!1))},this.getSize=function(E){return E.set(W,Q)},this.setSize=function(E,L,U=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=E,Q=L,t.width=Math.floor(E*G),t.height=Math.floor(L*G),U===!0&&(t.style.width=E+"px",t.style.height=L+"px"),this.setViewport(0,0,E,L)},this.getDrawingBufferSize=function(E){return E.set(W*G,Q*G).floor()},this.setDrawingBufferSize=function(E,L,U){W=E,Q=L,G=U,t.width=Math.floor(E*U),t.height=Math.floor(L*U),this.setViewport(0,0,E,L)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(be)},this.setViewport=function(E,L,U,H){E.isVector4?be.set(E.x,E.y,E.z,E.w):be.set(E,L,U,H),Se.viewport(R.copy(be).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(je)},this.setScissor=function(E,L,U,H){E.isVector4?je.set(E.x,E.y,E.z,E.w):je.set(E,L,U,H),Se.scissor(B.copy(je).multiplyScalar(G).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(E){Se.setScissorTest(pt=E)},this.setOpaqueSort=function(E){le=E},this.setTransparentSort=function(E){me=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(E=!0,L=!0,U=!0){let H=0;if(E){let F=!1;if(A!==null){let ee=A.texture.format;F=ee===gu||ee===mu||ee===pu}if(F){let ee=A.texture.type,ae=ee===yi||ee===Mr||ee===eo||ee===es||ee===fu||ee===hu,pe=Ce.getClearColor(),_e=Ce.getClearAlpha(),Ae=pe.r,Ne=pe.g,we=pe.b;ae?(g[0]=Ae,g[1]=Ne,g[2]=we,g[3]=_e,N.clearBufferuiv(N.COLOR,0,g)):(y[0]=Ae,y[1]=Ne,y[2]=we,y[3]=_e,N.clearBufferiv(N.COLOR,0,y))}else H|=N.COLOR_BUFFER_BIT}L&&(H|=N.DEPTH_BUFFER_BIT),U&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",de,!1),Ce.dispose(),ge.dispose(),Ke.dispose(),Ee.dispose(),_.dispose(),k.dispose(),$.dispose(),yt.dispose(),P.dispose(),Me.dispose(),z.dispose(),z.removeEventListener("sessionstart",pm),z.removeEventListener("sessionend",mm),Er.stop()};function Y(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let E=_t.autoReset,L=ye.enabled,U=ye.autoUpdate,H=ye.needsUpdate,F=ye.type;oe(),_t.autoReset=E,ye.enabled=L,ye.autoUpdate=U,ye.needsUpdate=H,ye.type=F}function de(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){let L=E.target;L.removeEventListener("dispose",Fe),Dt(L)}function Dt(E){Zt(E),Ee.remove(E)}function Zt(E){let L=Ee.get(E).programs;L!==void 0&&(L.forEach(function(U){Me.releaseProgram(U)}),E.isShaderMaterial&&Me.releaseShaderCache(E))}this.renderBufferDirect=function(E,L,U,H,F,ee){L===null&&(L=wt);let ae=F.isMesh&&F.matrixWorld.determinant()<0,pe=K_(E,L,U,H,F);Se.setMaterial(H,ae);let _e=U.index,Ae=1;if(H.wireframe===!0){if(_e=J.getWireframeAttribute(U),_e===void 0)return;Ae=2}let Ne=U.drawRange,we=U.attributes.position,Qe=Ne.start*Ae,st=(Ne.start+Ne.count)*Ae;ee!==null&&(Qe=Math.max(Qe,ee.start*Ae),st=Math.min(st,(ee.start+ee.count)*Ae)),_e!==null?(Qe=Math.max(Qe,0),st=Math.min(st,_e.count)):we!=null&&(Qe=Math.max(Qe,0),st=Math.min(st,we.count));let Pt=st-Qe;if(Pt<0||Pt===1/0)return;yt.setup(F,H,pe,U,_e);let It,nt=ve;if(_e!==null&&(It=X.get(_e),nt=Ze,nt.setIndex(It)),F.isMesh)H.wireframe===!0?(Se.setLineWidth(H.wireframeLinewidth*Rt()),nt.setMode(N.LINES)):nt.setMode(N.TRIANGLES);else if(F.isLine){let Te=H.linewidth;Te===void 0&&(Te=1),Se.setLineWidth(Te*Rt()),F.isLineSegments?nt.setMode(N.LINES):F.isLineLoop?nt.setMode(N.LINE_LOOP):nt.setMode(N.LINE_STRIP)}else F.isPoints?nt.setMode(N.POINTS):F.isSprite&&nt.setMode(N.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)nt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))nt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Te=F._multiDrawStarts,jt=F._multiDrawCounts,ot=F._multiDrawCount,Vn=_e?X.get(_e).bytesPerElement:1,ls=Ee.get(H).currentProgram.getUniforms();for(let vn=0;vn<ot;vn++)ls.setValue(N,"_gl_DrawID",vn),nt.render(Te[vn]/Vn,jt[vn])}else if(F.isInstancedMesh)nt.renderInstances(Qe,Pt,F.count);else if(U.isInstancedBufferGeometry){let Te=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,jt=Math.min(U.instanceCount,Te);nt.renderInstances(Qe,Pt,jt)}else nt.render(Qe,Pt)};function lt(E,L,U){E.transparent===!0&&E.side===Xt&&E.forceSinglePass===!1?(E.side=pn,E.needsUpdate=!0,Va(E,L,U),E.side=zi,E.needsUpdate=!0,Va(E,L,U),E.side=Xt):Va(E,L,U)}this.compile=function(E,L,U=null){U===null&&(U=E),p=Ke.get(U),p.init(L),x.push(p),U.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),E!==U&&E.traverseVisible(function(F){F.isLight&&F.layers.test(L.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let H=new Set;return E.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ee=F.material;if(ee)if(Array.isArray(ee))for(let ae=0;ae<ee.length;ae++){let pe=ee[ae];lt(pe,U,F),H.add(pe)}else lt(ee,U,F),H.add(ee)}),x.pop(),p=null,H},this.compileAsync=function(E,L,U=null){let H=this.compile(E,L,U);return new Promise(F=>{function ee(){if(H.forEach(function(ae){Ee.get(ae).currentProgram.isReady()&&H.delete(ae)}),H.size===0){F(E);return}setTimeout(ee,10)}Xe.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Hn=null;function Ei(E){Hn&&Hn(E)}function pm(){Er.stop()}function mm(){Er.start()}let Er=new G_;Er.setAnimationLoop(Ei),typeof self<"u"&&Er.setContext(self),this.setAnimationLoop=function(E){Hn=E,z.setAnimationLoop(E),E===null?Er.stop():Er.start()},z.addEventListener("sessionstart",pm),z.addEventListener("sessionend",mm),this.render=function(E,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(L),L=z.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,L,A),p=Ke.get(E,x.length),p.init(L),x.push(p),De.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),q.setFromProjectionMatrix(De),xe=this.localClippingEnabled,ie=te.init(this.clippingPlanes,xe),m=ge.get(E,b.length),m.init(),b.push(m),z.enabled===!0&&z.isPresenting===!0){let ee=v.xr.getDepthSensingMesh();ee!==null&&ld(ee,L,-1/0,v.sortObjects)}ld(E,L,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(le,me),Je=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Je&&Ce.addToRenderList(m,E),this.info.render.frame++,ie===!0&&te.beginShadows();let U=p.state.shadowsArray;ye.render(U,E,L),ie===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(p.setupLights(),L.isArrayCamera){let ee=L.cameras;if(F.length>0)for(let ae=0,pe=ee.length;ae<pe;ae++){let _e=ee[ae];ym(H,F,E,_e)}Je&&Ce.render(E);for(let ae=0,pe=ee.length;ae<pe;ae++){let _e=ee[ae];gm(m,E,_e,_e.viewport)}}else F.length>0&&ym(H,F,E,L),Je&&Ce.render(E),gm(m,E,L);A!==null&&C===0&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(v,E,L),yt.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],ie===!0&&te.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function ld(E,L,U,H){if(E.visible===!1)return;if(E.layers.test(L.layers)){if(E.isGroup)U=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(L);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||q.intersectsSprite(E)){H&&$e.setFromMatrixPosition(E.matrixWorld).applyMatrix4(De);let ae=$.update(E),pe=E.material;pe.visible&&m.push(E,ae,pe,U,$e.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||q.intersectsObject(E))){let ae=$.update(E),pe=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),$e.copy(E.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),$e.copy(ae.boundingSphere.center)),$e.applyMatrix4(E.matrixWorld).applyMatrix4(De)),Array.isArray(pe)){let _e=ae.groups;for(let Ae=0,Ne=_e.length;Ae<Ne;Ae++){let we=_e[Ae],Qe=pe[we.materialIndex];Qe&&Qe.visible&&m.push(E,ae,Qe,U,$e.z,we)}}else pe.visible&&m.push(E,ae,pe,U,$e.z,null)}}let ee=E.children;for(let ae=0,pe=ee.length;ae<pe;ae++)ld(ee[ae],L,U,H)}function gm(E,L,U,H){let F=E.opaque,ee=E.transmissive,ae=E.transparent;p.setupLightsView(U),ie===!0&&te.setGlobalState(v.clippingPlanes,U),H&&Se.viewport(R.copy(H)),F.length>0&&Ha(F,L,U),ee.length>0&&Ha(ee,L,U),ae.length>0&&Ha(ae,L,U),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function ym(E,L,U,H){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new hi(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?to:yi,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let ee=p.state.transmissionRenderTarget[H.id],ae=H.viewport||R;ee.setSize(ae.z*v.transmissionResolutionScale,ae.w*v.transmissionResolutionScale);let pe=v.getRenderTarget();v.setRenderTarget(ee),v.getClearColor(V),j=v.getClearAlpha(),j<1&&v.setClearColor(16777215,.5),v.clear(),Je&&Ce.render(U);let _e=v.toneMapping;v.toneMapping=ti;let Ae=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),ie===!0&&te.setGlobalState(v.clippingPlanes,H),Ha(E,U,H),w.updateMultisampleRenderTarget(ee),w.updateRenderTargetMipmap(ee),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let we=0,Qe=L.length;we<Qe;we++){let st=L[we],Pt=st.object,It=st.geometry,nt=st.material,Te=st.group;if(nt.side===Xt&&Pt.layers.test(H.layers)){let jt=nt.side;nt.side=pn,nt.needsUpdate=!0,vm(Pt,U,H,It,nt,Te),nt.side=jt,nt.needsUpdate=!0,Ne=!0}}Ne===!0&&(w.updateMultisampleRenderTarget(ee),w.updateRenderTargetMipmap(ee))}v.setRenderTarget(pe),v.setClearColor(V,j),Ae!==void 0&&(H.viewport=Ae),v.toneMapping=_e}function Ha(E,L,U){let H=L.isScene===!0?L.overrideMaterial:null;for(let F=0,ee=E.length;F<ee;F++){let ae=E[F],pe=ae.object,_e=ae.geometry,Ae=H===null?ae.material:H,Ne=ae.group;pe.layers.test(U.layers)&&vm(pe,L,U,_e,Ae,Ne)}}function vm(E,L,U,H,F,ee){E.onBeforeRender(v,L,U,H,F,ee),E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),F.onBeforeRender(v,L,U,H,E,ee),F.transparent===!0&&F.side===Xt&&F.forceSinglePass===!1?(F.side=pn,F.needsUpdate=!0,v.renderBufferDirect(U,L,H,F,E,ee),F.side=zi,F.needsUpdate=!0,v.renderBufferDirect(U,L,H,F,E,ee),F.side=Xt):v.renderBufferDirect(U,L,H,F,E,ee),E.onAfterRender(v,L,U,H,F,ee)}function Va(E,L,U){L.isScene!==!0&&(L=wt);let H=Ee.get(E),F=p.state.lights,ee=p.state.shadowsArray,ae=F.state.version,pe=Me.getParameters(E,F.state,ee,L,U),_e=Me.getProgramCacheKey(pe),Ae=H.programs;H.environment=E.isMeshStandardMaterial?L.environment:null,H.fog=L.fog,H.envMap=(E.isMeshStandardMaterial?k:_).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?L.environmentRotation:E.envMapRotation,Ae===void 0&&(E.addEventListener("dispose",Fe),Ae=new Map,H.programs=Ae);let Ne=Ae.get(_e);if(Ne!==void 0){if(H.currentProgram===Ne&&H.lightsStateVersion===ae)return xm(E,pe),Ne}else pe.uniforms=Me.getUniforms(E),E.onBeforeCompile(pe,v),Ne=Me.acquireProgram(pe,_e),Ae.set(_e,Ne),H.uniforms=pe.uniforms;let we=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(we.clippingPlanes=te.uniform),xm(E,pe),H.needsLights=ex(E),H.lightsStateVersion=ae,H.needsLights&&(we.ambientLightColor.value=F.state.ambient,we.lightProbe.value=F.state.probe,we.directionalLights.value=F.state.directional,we.directionalLightShadows.value=F.state.directionalShadow,we.spotLights.value=F.state.spot,we.spotLightShadows.value=F.state.spotShadow,we.rectAreaLights.value=F.state.rectArea,we.ltc_1.value=F.state.rectAreaLTC1,we.ltc_2.value=F.state.rectAreaLTC2,we.pointLights.value=F.state.point,we.pointLightShadows.value=F.state.pointShadow,we.hemisphereLights.value=F.state.hemi,we.directionalShadowMap.value=F.state.directionalShadowMap,we.directionalShadowMatrix.value=F.state.directionalShadowMatrix,we.spotShadowMap.value=F.state.spotShadowMap,we.spotLightMatrix.value=F.state.spotLightMatrix,we.spotLightMap.value=F.state.spotLightMap,we.pointShadowMap.value=F.state.pointShadowMap,we.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Ne,H.uniformsList=null,Ne}function _m(E){if(E.uniformsList===null){let L=E.currentProgram.getUniforms();E.uniformsList=ro.seqWithValue(L.seq,E.uniforms)}return E.uniformsList}function xm(E,L){let U=Ee.get(E);U.outputColorSpace=L.outputColorSpace,U.batching=L.batching,U.batchingColor=L.batchingColor,U.instancing=L.instancing,U.instancingColor=L.instancingColor,U.instancingMorph=L.instancingMorph,U.skinning=L.skinning,U.morphTargets=L.morphTargets,U.morphNormals=L.morphNormals,U.morphColors=L.morphColors,U.morphTargetsCount=L.morphTargetsCount,U.numClippingPlanes=L.numClippingPlanes,U.numIntersection=L.numClipIntersection,U.vertexAlphas=L.vertexAlphas,U.vertexTangents=L.vertexTangents,U.toneMapping=L.toneMapping}function K_(E,L,U,H,F){L.isScene!==!0&&(L=wt),w.resetTextureUnits();let ee=L.fog,ae=H.isMeshStandardMaterial?L.environment:null,pe=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:$r,_e=(H.isMeshStandardMaterial?k:_).get(H.envMap||ae),Ae=H.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,Ne=!!U.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),we=!!U.morphAttributes.position,Qe=!!U.morphAttributes.normal,st=!!U.morphAttributes.color,Pt=ti;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Pt=v.toneMapping);let It=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,nt=It!==void 0?It.length:0,Te=Ee.get(H),jt=p.state.lights;if(ie===!0&&(xe===!0||E!==M)){let an=E===M&&H.id===S;te.setState(H,E,an)}let ot=!1;H.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==jt.state.version||Te.outputColorSpace!==pe||F.isBatchedMesh&&Te.batching===!1||!F.isBatchedMesh&&Te.batching===!0||F.isBatchedMesh&&Te.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Te.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Te.instancing===!1||!F.isInstancedMesh&&Te.instancing===!0||F.isSkinnedMesh&&Te.skinning===!1||!F.isSkinnedMesh&&Te.skinning===!0||F.isInstancedMesh&&Te.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Te.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Te.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Te.instancingMorph===!1&&F.morphTexture!==null||Te.envMap!==_e||H.fog===!0&&Te.fog!==ee||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==te.numPlanes||Te.numIntersection!==te.numIntersection)||Te.vertexAlphas!==Ae||Te.vertexTangents!==Ne||Te.morphTargets!==we||Te.morphNormals!==Qe||Te.morphColors!==st||Te.toneMapping!==Pt||Te.morphTargetsCount!==nt)&&(ot=!0):(ot=!0,Te.__version=H.version);let Vn=Te.currentProgram;ot===!0&&(Vn=Va(H,L,F));let ls=!1,vn=!1,lo=!1,bt=Vn.getUniforms(),Dn=Te.uniforms;if(Se.useProgram(Vn.program)&&(ls=!0,vn=!0,lo=!0),H.id!==S&&(S=H.id,vn=!0),ls||M!==E){Se.buffers.depth.getReversed()?(ce.copy(E.projectionMatrix),p_(ce),m_(ce),bt.setValue(N,"projectionMatrix",ce)):bt.setValue(N,"projectionMatrix",E.projectionMatrix),bt.setValue(N,"viewMatrix",E.matrixWorldInverse);let mn=bt.map.cameraPosition;mn!==void 0&&mn.setValue(N,Re.setFromMatrixPosition(E.matrixWorld)),Ye.logarithmicDepthBuffer&&bt.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&bt.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,vn=!0,lo=!0)}if(F.isSkinnedMesh){bt.setOptional(N,F,"bindMatrix"),bt.setOptional(N,F,"bindMatrixInverse");let an=F.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),bt.setValue(N,"boneTexture",an.boneTexture,w))}F.isBatchedMesh&&(bt.setOptional(N,F,"batchingTexture"),bt.setValue(N,"batchingTexture",F._matricesTexture,w),bt.setOptional(N,F,"batchingIdTexture"),bt.setValue(N,"batchingIdTexture",F._indirectTexture,w),bt.setOptional(N,F,"batchingColorTexture"),F._colorsTexture!==null&&bt.setValue(N,"batchingColorTexture",F._colorsTexture,w));let In=U.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&Ie.update(F,U,Vn),(vn||Te.receiveShadow!==F.receiveShadow)&&(Te.receiveShadow=F.receiveShadow,bt.setValue(N,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(Dn.envMap.value=_e,Dn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&L.environment!==null&&(Dn.envMapIntensity.value=L.environmentIntensity),vn&&(bt.setValue(N,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&Q_(Dn,lo),ee&&H.fog===!0&&ue.refreshFogUniforms(Dn,ee),ue.refreshMaterialUniforms(Dn,H,G,Q,p.state.transmissionRenderTarget[E.id]),ro.upload(N,_m(Te),Dn,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ro.upload(N,_m(Te),Dn,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&bt.setValue(N,"center",F.center),bt.setValue(N,"modelViewMatrix",F.modelViewMatrix),bt.setValue(N,"normalMatrix",F.normalMatrix),bt.setValue(N,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let an=H.uniformsGroups;for(let mn=0,cd=an.length;mn<cd;mn++){let br=an[mn];P.update(br,Vn),P.bind(br,Vn)}}return Vn}function Q_(E,L){E.ambientLightColor.needsUpdate=L,E.lightProbe.needsUpdate=L,E.directionalLights.needsUpdate=L,E.directionalLightShadows.needsUpdate=L,E.pointLights.needsUpdate=L,E.pointLightShadows.needsUpdate=L,E.spotLights.needsUpdate=L,E.spotLightShadows.needsUpdate=L,E.rectAreaLights.needsUpdate=L,E.hemisphereLights.needsUpdate=L}function ex(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,L,U){Ee.get(E.texture).__webglTexture=L,Ee.get(E.depthTexture).__webglTexture=U;let H=Ee.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=U===void 0,H.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,L){let U=Ee.get(E);U.__webglFramebuffer=L,U.__useDefaultFramebuffer=L===void 0};let tx=N.createFramebuffer();this.setRenderTarget=function(E,L=0,U=0){A=E,D=L,C=U;let H=!0,F=null,ee=!1,ae=!1;if(E){let _e=Ee.get(E);if(_e.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(N.FRAMEBUFFER,null),H=!1;else if(_e.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(_e.__hasExternalTextures)w.rebindTextures(E,Ee.get(E.texture).__webglTexture,Ee.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let we=E.depthTexture;if(_e.__boundDepthTexture!==we){if(we!==null&&Ee.has(we)&&(E.width!==we.image.width||E.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}let Ae=E.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ae=!0);let Ne=Ee.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[L])?F=Ne[L][U]:F=Ne[L],ee=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?F=Ee.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?F=Ne[U]:F=Ne,R.copy(E.viewport),B.copy(E.scissor),O=E.scissorTest}else R.copy(be).multiplyScalar(G).floor(),B.copy(je).multiplyScalar(G).floor(),O=pt;if(U!==0&&(F=tx),Se.bindFramebuffer(N.FRAMEBUFFER,F)&&H&&Se.drawBuffers(E,F),Se.viewport(R),Se.scissor(B),Se.setScissorTest(O),ee){let _e=Ee.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,_e.__webglTexture,U)}else if(ae){let _e=Ee.get(E.texture),Ae=L;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.__webglTexture,U,Ae)}else if(E!==null&&U!==0){let _e=Ee.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,U)}S=-1},this.readRenderTargetPixels=function(E,L,U,H,F,ee,ae){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ae!==void 0&&(pe=pe[ae]),pe){Se.bindFramebuffer(N.FRAMEBUFFER,pe);try{let _e=E.texture,Ae=_e.format,Ne=_e.type;if(!Ye.textureFormatReadable(Ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ye.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=E.width-H&&U>=0&&U<=E.height-F&&N.readPixels(L,U,H,F,Ue.convert(Ae),Ue.convert(Ne),ee)}finally{let _e=A!==null?Ee.get(A).__webglFramebuffer:null;Se.bindFramebuffer(N.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(E,L,U,H,F,ee,ae){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=Ee.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ae!==void 0&&(pe=pe[ae]),pe){let _e=E.texture,Ae=_e.format,Ne=_e.type;if(!Ye.textureFormatReadable(Ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ye.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=E.width-H&&U>=0&&U<=E.height-F){Se.bindFramebuffer(N.FRAMEBUFFER,pe);let we=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.bufferData(N.PIXEL_PACK_BUFFER,ee.byteLength,N.STREAM_READ),N.readPixels(L,U,H,F,Ue.convert(Ae),Ue.convert(Ne),0);let Qe=A!==null?Ee.get(A).__webglFramebuffer:null;Se.bindFramebuffer(N.FRAMEBUFFER,Qe);let st=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await h_(N,st,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,we),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ee),N.deleteBuffer(we),N.deleteSync(st),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,L=null,U=0){E.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,E=arguments[1]);let H=Math.pow(2,-U),F=Math.floor(E.image.width*H),ee=Math.floor(E.image.height*H),ae=L!==null?L.x:0,pe=L!==null?L.y:0;w.setTexture2D(E,0),N.copyTexSubImage2D(N.TEXTURE_2D,U,0,0,ae,pe,F,ee),Se.unbindTexture()};let nx=N.createFramebuffer(),ix=N.createFramebuffer();this.copyTextureToTexture=function(E,L,U=null,H=null,F=0,ee=null){E.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],L=arguments[2],ee=arguments[3]||0,U=null),ee===null&&(F!==0?(ts("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=F,F=0):ee=0);let ae,pe,_e,Ae,Ne,we,Qe,st,Pt,It=E.isCompressedTexture?E.mipmaps[ee]:E.image;if(U!==null)ae=U.max.x-U.min.x,pe=U.max.y-U.min.y,_e=U.isBox3?U.max.z-U.min.z:1,Ae=U.min.x,Ne=U.min.y,we=U.isBox3?U.min.z:0;else{let In=Math.pow(2,-F);ae=Math.floor(It.width*In),pe=Math.floor(It.height*In),E.isDataArrayTexture?_e=It.depth:E.isData3DTexture?_e=Math.floor(It.depth*In):_e=1,Ae=0,Ne=0,we=0}H!==null?(Qe=H.x,st=H.y,Pt=H.z):(Qe=0,st=0,Pt=0);let nt=Ue.convert(L.format),Te=Ue.convert(L.type),jt;L.isData3DTexture?(w.setTexture3D(L,0),jt=N.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(w.setTexture2DArray(L,0),jt=N.TEXTURE_2D_ARRAY):(w.setTexture2D(L,0),jt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let ot=N.getParameter(N.UNPACK_ROW_LENGTH),Vn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ls=N.getParameter(N.UNPACK_SKIP_PIXELS),vn=N.getParameter(N.UNPACK_SKIP_ROWS),lo=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,It.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,It.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ae),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),N.pixelStorei(N.UNPACK_SKIP_IMAGES,we);let bt=E.isDataArrayTexture||E.isData3DTexture,Dn=L.isDataArrayTexture||L.isData3DTexture;if(E.isDepthTexture){let In=Ee.get(E),an=Ee.get(L),mn=Ee.get(In.__renderTarget),cd=Ee.get(an.__renderTarget);Se.bindFramebuffer(N.READ_FRAMEBUFFER,mn.__webglFramebuffer),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,cd.__webglFramebuffer);for(let br=0;br<_e;br++)bt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(E).__webglTexture,F,we+br),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.get(L).__webglTexture,ee,Pt+br)),N.blitFramebuffer(Ae,Ne,ae,pe,Qe,st,ae,pe,N.DEPTH_BUFFER_BIT,N.NEAREST);Se.bindFramebuffer(N.READ_FRAMEBUFFER,null),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(F!==0||E.isRenderTargetTexture||Ee.has(E)){let In=Ee.get(E),an=Ee.get(L);Se.bindFramebuffer(N.READ_FRAMEBUFFER,nx),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,ix);for(let mn=0;mn<_e;mn++)bt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,In.__webglTexture,F,we+mn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,In.__webglTexture,F),Dn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,an.__webglTexture,ee,Pt+mn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,an.__webglTexture,ee),F!==0?N.blitFramebuffer(Ae,Ne,ae,pe,Qe,st,ae,pe,N.COLOR_BUFFER_BIT,N.NEAREST):Dn?N.copyTexSubImage3D(jt,ee,Qe,st,Pt+mn,Ae,Ne,ae,pe):N.copyTexSubImage2D(jt,ee,Qe,st,Ae,Ne,ae,pe);Se.bindFramebuffer(N.READ_FRAMEBUFFER,null),Se.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Dn?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(jt,ee,Qe,st,Pt,ae,pe,_e,nt,Te,It.data):L.isCompressedArrayTexture?N.compressedTexSubImage3D(jt,ee,Qe,st,Pt,ae,pe,_e,nt,It.data):N.texSubImage3D(jt,ee,Qe,st,Pt,ae,pe,_e,nt,Te,It):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ee,Qe,st,ae,pe,nt,Te,It.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ee,Qe,st,It.width,It.height,nt,It.data):N.texSubImage2D(N.TEXTURE_2D,ee,Qe,st,ae,pe,nt,Te,It);N.pixelStorei(N.UNPACK_ROW_LENGTH,ot),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Vn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ls),N.pixelStorei(N.UNPACK_SKIP_ROWS,vn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,lo),ee===0&&L.generateMipmaps&&N.generateMipmap(jt),Se.unbindTexture()},this.copyTextureToTexture3D=function(E,L,U=null,H=null,F=0){return E.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),U=arguments[0]||null,H=arguments[1]||null,E=arguments[2],L=arguments[3],F=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,L,U,H,F)},this.initRenderTarget=function(E){Ee.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Se.unbindTexture()},this.resetState=function(){D=0,C=0,A=null,Se.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Zu={canopy:{label:"Canopy",order:1,description:"Tall fruit & nut trees that anchor the guild and cast dappled shade."},subcanopy:{label:"Sub-Canopy",order:2,description:"Smaller trees that fill mid-level light gaps and shelter wildlife."},shrub:{label:"Shrub",order:3,description:"Woody berry bushes thriving at the sunny edges of taller trees."},herbaceous:{label:"Herbaceous",order:4,description:"Soft-stemmed healers, mineral miners, and pollinator magnets."},groundcover:{label:"Groundcover",order:5,description:"Living mulch that shades soil, holds moisture, and fixes nitrogen."},root:{label:"Root & Shade",order:6,description:"Underground & shade-loving edibles that thrive beneath the canopy."},vine:{label:"Vine",order:7,description:"Vertical climbers that use tree trunks to reach sunlight."}},Ba=[{id:"apple",name:"Heritage Apple",scientificName:"Malus domestica",layer:"canopy",layerOrder:1,roleLabel:"Canopy Fruit Tree",sunPreference:"full",harvestSeasons:["autumn"],harvestYield:18,castsShadeRadius:4.8,nitrogenBoost:0,mineralBoost:0,moistureRetention:5,pollinatorBoost:10,accentColor:"#c94a4a",shortTip:"Anchors a guild; loves Nitrogen Fixers & Pollinators nearby.",fieldNote:"In a food forest, an apple tree never stands alone on mowed grass. Surround its root zone with clover, comfrey, and flowers so the guild feeds and protects it naturally.",toddlerQuestion:"Why does the apple tree have so many little friends around its feet?",toddlerAnswer:"Because they share food and water underground\u2014just like our village!"},{id:"hazelnut",name:"Hazelnut",scientificName:"Corylus avellana",layer:"subcanopy",layerOrder:2,roleLabel:"Nut & Windbreak",sunPreference:"partial",harvestSeasons:["autumn"],harvestYield:14,castsShadeRadius:3.4,nitrogenBoost:0,mineralBoost:0,moistureRetention:6,pollinatorBoost:5,accentColor:"#9b7142",shortTip:"Protein-rich autumn nuts; buffers wind and shelters songbirds.",fieldNote:"Hazelnuts are staple perennial food crops that store through winter. Their dense multi-stemmed branches create cozy microclimates for tender herbs.",toddlerQuestion:"Do squirrels like hazelnuts as much as we do?",toddlerAnswer:"Yes! And the ones they bury and forget grow into brand new trees."},{id:"elderberry",name:"Elderberry",scientificName:"Sambucus nigra",layer:"shrub",layerOrder:3,roleLabel:"Berry Shrub",sunPreference:"partial",harvestSeasons:["summer","autumn"],harvestYield:12,castsShadeRadius:1.5,nitrogenBoost:0,mineralBoost:0,moistureRetention:4,pollinatorBoost:12,accentColor:"#6b3fa0",shortTip:"Prolific late-summer berries; leave some for birds so it returns stronger.",fieldNote:"Elderberries flower in early summer and fruit abundantly in late summer. Practicing the Honorable Harvest\u2014taking only half\u2014keeps birds fed and the shrub vigorous.",toddlerQuestion:"Can we pick EVERY single berry on the bush?",toddlerAnswer:"We always leave plenty for the birds and next year\u2014that is the Honorable Harvest!"},{id:"comfrey",name:"Comfrey",scientificName:"Symphytum officinale",layer:"herbaceous",layerOrder:4,roleLabel:"Dynamic Accumulator",sunPreference:"partial",harvestSeasons:["spring","summer"],harvestYield:4,castsShadeRadius:0,nitrogenBoost:8,mineralBoost:24,moistureRetention:10,pollinatorBoost:14,accentColor:"#7d62a8",shortTip:"Deep taproots pull up minerals from subsoil to feed neighboring fruit trees.",fieldNote:'Known as a "dynamic accumulator," comfrey sends deep roots down into clay subsoil to mine potassium, calcium, and trace minerals. When its leaves die back, they feed the whole guild.',toddlerQuestion:"Why does Elder Rowan call comfrey a miner?",toddlerAnswer:"Its deep roots dig up hidden treasures of minerals for the apple trees!"},{id:"lavender",name:"Lavender",scientificName:"Lavandula angustifolia",layer:"herbaceous",layerOrder:4,roleLabel:"Pollinator Magnet",sunPreference:"full",harvestSeasons:["summer"],harvestYield:6,castsShadeRadius:0,nitrogenBoost:0,mineralBoost:0,moistureRetention:2,pollinatorBoost:28,accentColor:"#9174c9",shortTip:"Attracts bees & beneficial insects, boosting nearby fruit and berry yields.",fieldNote:"Aromatic herbs confuse garden pests and summon bumblebees and hoverflies. Planting lavender near fruit trees and berry shrubs dramatically increases pollination.",toddlerQuestion:"Ooh, listen! Why are so many bees humming here?",toddlerAnswer:"Lavender invites the bees\u2014and those same bees help our apples grow!"},{id:"clover",name:"White Clover",scientificName:"Trifolium repens",layer:"groundcover",layerOrder:5,roleLabel:"Nitrogen Fixer & Mulch",sunPreference:"full",harvestSeasons:["spring","summer"],harvestYield:3,castsShadeRadius:0,nitrogenBoost:26,mineralBoost:4,moistureRetention:18,pollinatorBoost:15,accentColor:"#e8eee3",shortTip:"Pulls nitrogen from the air into the soil and acts as living mulch.",fieldNote:"Clover partners with friendly root bacteria to turn atmospheric nitrogen into plant-available fertility\u2014eliminating the need for synthetic fertilizers while keeping soil cool and damp.",toddlerQuestion:"Why is clover hugging the ground under the tree?",toddlerAnswer:"It is a cozy blanket that holds in rain and feeds the soil nitrogen!"},{id:"wild_garlic",name:"Wild Garlic",scientificName:"Allium ursinum",layer:"root",layerOrder:6,roleLabel:"Shade-Loving Edible",sunPreference:"shade",harvestSeasons:["spring"],harvestYield:10,castsShadeRadius:0,nitrogenBoost:0,mineralBoost:4,moistureRetention:8,pollinatorBoost:6,accentColor:"#5ea152",shortTip:"Loves cool dappled shade & moist soil under canopy trees; early spring greens.",fieldNote:"Also called B\xE4rlauch across Austria and Europe! Wild garlic carpets shady, moist woodland floors in early spring\u2014providing vital fresh greens long before summer crops ripen.",toddlerQuestion:"Whoa, it smells like garlic bread in the woods!",toddlerAnswer:"That is wild garlic\u2014it loves the cool shade right under the big trees."},{id:"runner_bean",name:"Scarlet Runner Bean",scientificName:"Phaseolus coccineus",layer:"vine",layerOrder:7,roleLabel:"Climbing Nitrogen Fixer",sunPreference:"full",harvestSeasons:["summer","autumn"],harvestYield:13,castsShadeRadius:0,nitrogenBoost:20,mineralBoost:0,moistureRetention:4,pollinatorBoost:12,accentColor:"#d9534f",shortTip:"Climbs upward for light, fixes nitrogen, and produces abundant summer pods.",fieldNote:"Vines use vertical space that would otherwise go unused. Scarlet runner beans spiral up sturdy woody stems while enriching the soil with nitrogen and dazzling pollinators with red blooms.",toddlerQuestion:"How does the bean know how to climb up toward the sun?",toddlerAnswer:"It reaches out gentle tendrils and borrows a lift from its tall neighbors!"}],St=Object.fromEntries(Ba.map(n=>[n.id,n]));var fm=["spring","summer","autumn","winter"],Ju=class{season="spring";year=1;villageBasket=24;plots=[];synergies=[];unlockedSpeciesIds=new Set(["apple","hazelnut","elderberry","comfrey","lavender","clover","wild_garlic","runner_bean"]);quests={rowanGuildComplete:!1,marenHarvestComplete:!1,taroShadeComplete:!1,toddlerWalkCount:0};toddlerWalkActive=!1;toddlerChatter=null;toastMessage=null;hasForagedOnce=!1;hasAdvancedSeason=!1;uidCounter=1;constructor(){this.initWorldPlots(),this.recomputeEcology()}createPlant(e,t,i=4){return{uid:`p_${this.uidCounter++}`,speciesId:e,plotId:t,ageSeasons:i,harvestedThisSeason:!1,overharvested:!1,health:85}}initWorldPlots(){this.plots=[{id:"sunlit_guild",label:"Sunlit Guild Clearing",x:-7.5,z:-4.2,radius:2.5,baseMoisture:52,baseNitrogen:46,sunlight:90,moisture:52,nitrogen:46,plants:[]},{id:"berry_edge",label:"Sunny Berry Edge",x:7.4,z:-5.4,radius:2.4,baseMoisture:58,baseNitrogen:54,sunlight:85,moisture:58,nitrogen:54,plants:[]},{id:"creekside_shade",label:"Shady Creekside",x:-5.8,z:6.2,radius:2.5,baseMoisture:84,baseNitrogen:62,sunlight:45,moisture:84,nitrogen:62,plants:[]},{id:"hearth_meadow",label:"Hearthside Meadow",x:5.8,z:5.5,radius:2.4,baseMoisture:66,baseNitrogen:52,sunlight:82,moisture:66,nitrogen:52,plants:[]},{id:"north_grove",label:"Elder Grove",x:.4,z:-8.8,radius:2.6,baseMoisture:60,baseNitrogen:68,sunlight:70,moisture:60,nitrogen:68,plants:[]}],this.plots[0].plants.push(this.createPlant("apple","sunlit_guild",8)),this.plots[1].plants.push(this.createPlant("elderberry","berry_edge",6),this.createPlant("lavender","berry_edge",4)),this.plots[2].plants.push(this.createPlant("hazelnut","creekside_shade",10)),this.plots[3].plants.push(this.createPlant("clover","hearth_meadow",4)),this.plots[4].plants.push(this.createPlant("apple","north_grove",12),this.createPlant("clover","north_grove",8),this.createPlant("comfrey","north_grove",8),this.createPlant("runner_bean","north_grove",4))}canPlantInPlot(e,t){let i=this.plots.find(l=>l.id===e),r=St[t];if(!i||!r)return{ok:!1,reason:"Invalid plot or species."};if(i.plants.some(l=>l.speciesId===t))return{ok:!1,reason:`${r.name} is already growing in this patch.`};let o=i.plants.filter(l=>St[l.speciesId].layer===r.layer).length,a=r.layer==="herbaceous"?2:1;return o>=a?{ok:!1,reason:`This patch's ${r.layer} layer is already full\u2014try another layer or plot!`}:{ok:!0}}plantSpecies(e,t){let i=this.canPlantInPlot(e,t);if(!i.ok)return{ok:!1,message:i.reason||"Cannot plant here."};let r=this.plots.find(o=>o.id===e),s=St[t];return r.plants.push(this.createPlant(t,e,1)),this.recomputeEcology(),this.evaluateQuests(),this.toastMessage=`Planted ${s.name} in ${r.label}!`,{ok:!0,message:this.toastMessage}}getRipePlants(e){let t=this.plots.find(i=>i.id===e);return t?t.plants.filter(i=>St[i.speciesId].harvestSeasons.includes(this.season)&&!i.harvestedThisSeason):[]}foragePlot(e){let t=this.plots.find(o=>o.id===e);if(!t)return{ok:!1,gathered:0,message:"Plot not found."};let i=this.getRipePlants(e);if(i.length===0)return{ok:!1,gathered:0,message:`Nothing ripe to forage in ${t.label} during ${this.season}.`};let r=0,s=[];for(let o of i){let a=St[o.speciesId],l=.6+o.health/100*.6,c=Math.max(2,Math.round(a.harvestYield*l));r+=c,o.harvestedThisSeason=!0,s.push(a.name)}return this.villageBasket=Math.min(200,this.villageBasket+r),this.hasForagedOnce=!0,this.recomputeEcology(),this.evaluateQuests(),this.toastMessage=`Honorable Harvest: gathered +${r} abundance (${s.join(", ")}).`,{ok:!0,gathered:r,message:this.toastMessage}}advanceSeason(){let t=(fm.indexOf(this.season)+1)%fm.length;this.season=fm[t],t===0&&(this.year+=1);let i=this.season==="winter"?14:8;this.villageBasket=Math.max(0,this.villageBasket-i);for(let s of this.plots)for(let o of s.plants)o.ageSeasons+=1,o.harvestedThisSeason=!1;this.hasAdvancedSeason=!0,this.recomputeEcology(),this.evaluateQuests();let r={spring:"Spring arrives\u2014Wild Garlic & blossoms awaken!",summer:"Summer warmth\u2014berries, herbs, and pollinators hum!",autumn:"Autumn harvest\u2014apples and hazelnuts ripen!",winter:"Winter rest\u2014mulch and roots shelter life beneath the frost."};this.toastMessage=`Year ${this.year}: ${r[this.season]}`}recomputeEcology(){this.synergies=[];for(let e of this.plots){let t=0,i=0,r=0,s=0,o=0;for(let l of e.plants){let c=St[l.speciesId];c.castsShadeRadius>0&&(t+=c.castsShadeRadius*7.5),i+=c.nitrogenBoost,r+=c.mineralBoost,s+=c.moistureRetention,o+=c.pollinatorBoost}for(let l of this.plots){if(l.id===e.id)continue;if(Math.hypot(e.x-l.x,e.z-l.z)<10)for(let u of l.plants)St[u.speciesId].pollinatorBoost>15&&(o+=8)}e.sunlight=Math.max(20,Math.min(100,Math.round(95-t))),e.nitrogen=Math.max(15,Math.min(100,Math.round(e.baseNitrogen+i+r*.4))),e.moisture=Math.max(20,Math.min(100,Math.round(e.baseMoisture+s)));for(let l of e.plants){let c=St[l.speciesId],u=70;c.sunPreference==="shade"?u+=e.sunlight<=65?18:-10:c.sunPreference==="full"?u+=e.sunlight>=55?10:-8:u+=10,u+=(e.nitrogen-50)*.25,u+=(e.moisture-45)*.2,(c.layer==="canopy"||c.layer==="shrub")&&(u+=Math.min(12,o*.25)),l.health=Math.max(35,Math.min(100,Math.round(u)))}let a=e.plants.find(l=>{let c=St[l.speciesId].layer;return c==="canopy"||c==="subcanopy"||c==="shrub"});for(let l of e.plants){let c=St[l.speciesId];a&&l.uid!==a.uid&&(c.nitrogenBoost>=18&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"nitrogen",label:`${c.name} fixes nitrogen for ${St[a.speciesId].name}`}),c.mineralBoost>=18&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"minerals",label:`${c.name} mines deep minerals for ${St[a.speciesId].name}`}),c.pollinatorBoost>=20&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:l.speciesId,toSpeciesId:a.speciesId,type:"pollinators",label:`${c.name} draws pollinators to ${St[a.speciesId].name}`}),c.sunPreference==="shade"&&e.sunlight<=68&&this.synergies.push({fromPlotId:e.id,toPlotId:e.id,fromSpeciesId:a.speciesId,toSpeciesId:l.speciesId,type:"shade",label:`${St[a.speciesId].name} shelters ${c.name} in cool shade`}))}}}evaluateQuests(){let e=this.plots.find(i=>i.id==="sunlit_guild");if(e){let i=new Set(e.plants.map(r=>r.speciesId));i.has("apple")&&i.has("clover")&&i.has("comfrey")&&(this.quests.rowanGuildComplete=!0)}this.hasForagedOnce&&this.hasAdvancedSeason&&(this.quests.marenHarvestComplete=!0);let t=this.plots.find(i=>i.id==="creekside_shade");t&&t.plants.some(i=>i.speciesId==="wild_garlic")&&(this.quests.taroShadeComplete=!0)}getSnapshot(e=null){let t=this.plots.flatMap(a=>a.plants),i=new Set(t.map(a=>a.speciesId)).size,r=t.length>0?t.reduce((a,l)=>a+l.health,0)/t.length:50,s=Math.min(100,Math.round(r*.6+i*4+this.synergies.length*3)),o=Math.max(6,Math.round(6+i*1.5+this.synergies.length*1.2));return{season:this.season,year:this.year,villageBasket:this.villageBasket,carryingCapacity:o,forestVitality:s,speciesDiversity:i,synergyCount:this.synergies.length,unlockedSpeciesIds:Array.from(this.unlockedSpeciesIds),plots:this.plots.map(a=>ln(Ot({},a),{plants:a.plants.map(l=>Ot({},l))})),synergies:[...this.synergies],quests:Ot({},this.quests),toddlerWalkActive:this.toddlerWalkActive,toddlerChatter:this.toddlerChatter,toastMessage:this.toastMessage,nearbyTarget:e}}};var ni=[{id:"rowan",name:"Elder Rowan",title:"Keeper of Canopy & Guilds",x:-4.2,z:-1.8,cloakColor:3893572,hatColor:7229234,introLines:["Good morning, little wanderer! Look closely at the young Apple Tree in the Sunlit Guild patch nearby.","In the old cities, people planted single trees on bare grass and wondered why the soil grew tired. Here, we plant in guilds\u2014communities of plants that care for one another.","Try planting White Clover (a nitrogen fixer) and Comfrey (a deep-rooted mineral miner) in the Sunlit Guild plot beside the Apple Tree. Toggle Forest Sense (Tab) to watch their roots and leaves begin to cooperate!"],questTitle:"Complete the Apple Guild",questObjective:"Plant White Clover and Comfrey in the Sunlit Guild plot with the Apple Tree.",completedLines:["Marvelous! Turn on Forest Sense and see those glowing threads? The clover is feeding nitrogen into the soil while comfrey draws up deep minerals.","Every layer has a gift to share. When you are ready, Pip and Milo by the hearth would love for you to show them around!"],wisdomQuote:"A forest is not a collection of competing individuals\u2014it is a neighborhood of mutual gifts."},{id:"maren",name:"Elder Maren",title:"Forager & Hearth Keeper",x:4.5,z:-3.2,cloakColor:9389881,hatColor:12753761,introLines:["Welcome by the hearth, child! Our village does not try to conquer the valley or grow without end\u2014we live within what the forest freely offers.","Walk over to a ripe Elderberry or Apple patch and gather from it. Notice how we practice the Honorable Harvest: we take what nourishes us and leave plenty for birds, insects, and next season.","Try foraging from a ripe plant, then advance the season to see how diverse, perennial harvests keep our village thriving year-round!"],questTitle:"Practice the Honorable Harvest",questObjective:"Forage a ripe harvest from any food forest plot and advance a season.",completedLines:["Well done! Look at the Village Basket and Forest Vitality above\u2014when we plant across Spring, Summer, and Autumn, no single plant carries the whole burden.","That is the secret of living in balance: abundance comes from diversity, not from taking everything."],wisdomQuote:"Take only what is given, leave enough for the rest of the community of life, and the garden will feed your grandchildren."},{id:"taro",name:"Elder Taro",title:"Water & Shade Tender",x:-1.6,z:6.4,cloakColor:3497085,hatColor:4943448,introLines:["Listen to the stream, little one. Water and shade are the quiet architects of a food forest.","Switch on Forest Sense and check the Sunlight and Moisture lenses. Under our tall Hazelnut and near the stream bank, the ground stays cool and damp.","Try planting Wild Garlic (B\xE4rlauch) in the Shady Creekside plot\u2014it loves dappled shade and rewards the village with fresh greens every Spring!"],questTitle:"Plant for Shade & Moisture",questObjective:"Plant Wild Garlic in the Shady Creekside plot near the stream.",completedLines:["Ha! You already smell it on the breeze, don\u2019t you? Wild garlic turns cool, shady ground that lawn-dwellers ignore into an early spring feast.","Once you learn to read sun, shade, and water, every corner of the land has a purpose."],wisdomQuote:"In nature there is no wasted corner\u2014only a microclimate waiting for the right neighbor."}],hm=['Pip: "Look! A bumblebee!"','Milo: "Can we smell the leaves?"','Pip: "The big tree is like an umbrella!"','Milo: "I found a really good stick!"','Pip: "Wait for me, my legs are tiny!"'];var kA={nitrogen:5759881,minerals:12616956,pollinators:16436245,shade:6333946,mulch:3462041},Ku=class{group=new hn;pulseMeshes=[];rebuild(e,t,i,r){if(this.clear(),e!=="off"){if(e==="synergies"){for(let s of i){let o=`${s.fromPlotId}:${s.fromSpeciesId}`,a=`${s.toPlotId}:${s.toSpeciesId}`,l=r.get(o),c=r.get(a);if(!l||!c)continue;let u=l.clone().lerp(c,.5);u.y+=1.45;let d=new Yr(l.clone().add(new I(0,.45,0)),u,c.clone().add(new I(0,.85,0))),f=new qi(d,20,.055,6,!1),h=new fn({color:kA[s.type],transparent:!0,opacity:.88}),g=new rt(f,h);this.group.add(g),this.pulseMeshes.push(g)}for(let s of t){if(i.filter(l=>l.fromPlotId===s.id).length===0)continue;let a=new rt(new vr(s.radius-.12,s.radius+.08,32),new fn({color:8320946,side:Xt,transparent:!0,opacity:.55}));a.rotation.x=-Math.PI/2,a.position.set(s.x,.07,s.z),this.group.add(a)}return}for(let s of t){let o=50,a=16777215;e==="sunlight"?(o=s.sunlight,a=o>=70?16498468:o>=50?9684477:3900150):e==="nitrogen"?(o=s.nitrogen,a=o>=75?2278750:o>=55?8702998:16096779):e==="moisture"&&(o=s.moisture,a=o>=75?959977:o>=55?3718648:14251782);let l=new rt(new gr(s.radius+.35,32),new fn({color:a,transparent:!0,opacity:.36+o/100*.25,side:Xt}));l.rotation.x=-Math.PI/2,l.position.set(s.x,.08,s.z),this.group.add(l),this.pulseMeshes.push(l)}}}animate(e){let t=.72+Math.sin(e*3.2)*.2;for(let i of this.pulseMeshes){let r=i.material;r.transparent&&(r.opacity=Math.min(.95,t*.78))}}clear(){for(;this.group.children.length>0;){let e=this.group.children[0];this.group.remove(e),e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(t=>t.dispose()):e.material.dispose())}this.pulseMeshes=[]}};function as(n,e,t=1337){let i=Math.imul(n,374761393)+Math.imul(e,668265263)+Math.imul(t,1442695041);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,((i^i>>>16)>>>0)/4294967295}function at(n,e,t){return n+(e-n)*t}function X_(n){return n*n*(3-2*n)}function UA(n,e,t,i){let r=Math.floor(n),s=Math.floor(e),o=X_(n-r),a=X_(e-s),l=(r%t+t)%t,c=(s%t+t)%t,u=(l+1)%t,d=(c+1)%t,f=as(l,c,i),h=as(u,c,i),g=as(l,d,i),y=as(u,d,i);return at(at(f,h,o),at(g,y,o),a)}function Yt(n,e,t,i,r){let s=0,o=.5,a=t,l=0;for(let c=0;c<i;c++)s+=o*UA(n*a,e*a,a,r+c*97),l+=o,o*=.5,a*=2;return s/l}function oo(n,e,t,i){let r=n*t,s=e*t,o=Math.floor(r),a=Math.floor(s),l=10,c=10;for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){let f=((o+d)%t+t)%t,h=((a+u)%t+t)%t,g=o+d+.15+as(f,h,i)*.7,y=a+u+.15+as(f,h,i+53)*.7,m=Math.hypot(r-g,s-y);m<l?(c=l,l=m):m<c&&(c=m)}return{f1:l,edge:c-l}}function on(n,e,t=1,i=1,r=!0){let s=document.createElement("canvas");s.width=n,s.height=n;let o=s.getContext("2d"),a=o.createImageData(n,n),l=a.data;for(let u=0;u<n;u++){let d=u/n;for(let f=0;f<n;f++){let h=f/n,[g,y,m]=e(h,d),p=(u*n+f)*4;l[p]=Math.max(0,Math.min(255,Math.round(g))),l[p+1]=Math.max(0,Math.min(255,Math.round(y))),l[p+2]=Math.max(0,Math.min(255,Math.round(m))),l[p+3]=255}}o.putImageData(a,0,0);let c=new $i(s);return c.wrapS=Gi,c.wrapT=Gi,c.repeat.set(t,i),r&&(c.colorSpace=Nt),c.anisotropy=4,c.needsUpdate=!0,c}var Qu=null;function ao(){if(Qu)return Qu;let n=(()=>{let b=document.createElement("canvas");b.width=256,b.height=256;let x=b.getContext("2d"),v=29,T=()=>(v=(v*1664525+1013904223)%4294967296,v/4294967296);x.fillStyle="#c8dba9",x.fillRect(0,0,256,256);let D=(A,S,M)=>{for(let R of[-256,0,256])for(let B of[-256,0,256]){let O=A+R,V=S+B;O>=-24&&O<=280&&V>=-24&&V<=280&&M(O,V)}};for(let A=0;A<18;A++){let S=T()*256,M=T()*256,R=24+T()*38,B=A%2===0?"rgba(104, 148, 86, 0.16)":"rgba(224, 220, 162, 0.16)";D(S,M,(O,V)=>{let j=x.createRadialGradient(O,V,2,O,V,R);j.addColorStop(0,B),j.addColorStop(1,"rgba(255, 255, 255, 0)"),x.fillStyle=j,x.beginPath(),x.arc(O,V,R,0,Math.PI*2),x.fill()})}for(let A=0;A<520;A++){let S=T()*256,M=T()*256,R=4+T()*4.5,B=(T()-.5)*3,O=A%3===0?"rgba(64, 108, 52, 0.42)":A%3===1?"rgba(92, 138, 68, 0.38)":"rgba(122, 160, 84, 0.36)";D(S,M,(V,j)=>{x.strokeStyle=O,x.lineWidth=.95;for(let W=-1;W<=1;W++)x.beginPath(),x.moveTo(V,j),x.quadraticCurveTo(V+W*1.6,j-R*.55,V+W*2.6+B,j-R),x.stroke()})}for(let A=0;A<75;A++){let S=T()*256,M=T()*256,R=.9+T()*1.1,B=A%4===0?"rgba(244, 210, 102, 0.72)":"rgba(255, 253, 244, 0.78)";D(S,M,(O,V)=>{x.fillStyle=B,x.beginPath(),x.arc(O,V,R,0,Math.PI*2),x.fill()})}let C=new $i(b);return C.wrapS=Gi,C.wrapT=Gi,C.repeat.set(16,16),C.colorSpace=Nt,C.anisotropy=4,C.needsUpdate=!0,C})(),e=on(128,(p,b)=>{let x=Yt(p,b,12,3,41)*255;return[x,x,x]},10,10,!1),t=on(128,(p,b)=>{let x=Yt(p,b,8,4,59),v=as(Math.floor(p*128),Math.floor(b*128),61)*.14,T=x*.85+v;return[at(66,114,T),at(48,84,T),at(34,60,T)]},2,2),i=on(128,(p,b)=>{let x=Yt(p,b,14,3,67)*255;return[x,x,x]},2,2,!1),r=on(128,(p,b)=>{let x=Yt(p,b,6,4,73),T=oo(p,b,10,79).f1<.14?.16:0,D=Math.min(1,x+T);return[at(168,212,D),at(142,184,D),at(104,140,D)]},4,4),s=on(256,(p,b)=>{let x=Yt(p,b,4,3,83)*.12,v=Yt(p+x,b*.35,16,4,89),T=Math.max(0,Yt(p,b,5,3,97)-.62)*2.2,D=at(68,126,v),C=at(49,92,v),A=at(35,64,v);return T>0&&(D=at(D,86,Math.min(.65,T)),C=at(C,128,Math.min(.65,T)),A=at(A,68,Math.min(.65,T))),[D,C,A]},2,2),o=on(128,(p,b)=>{let x=Yt(p,b,4,2,83)*.12,v=Yt(p+x,b*.35,16,4,89)*255;return[v,v,v]},2,2,!1),a=on(256,(p,b)=>{let x=oo(p,b,12,101),v=1-Math.min(1,x.f1*1.45),T=Yt(p,b,5,3,107),D=v*.45+T*.55,C=at(168,255,D);return[C*.98,C,C*.93]},2,2),l=on(128,(p,b)=>{let x=oo(p,b,12,101),v=(1-Math.min(1,x.f1*1.4))*255;return[v,v,v]},2,2,!1),c=on(256,(p,b)=>{let x=Yt(p*3.5,b*.7,16,3,113),v=Math.abs(Math.sin(b*Math.PI*7))*.25,T=x*.75+v;return[at(132,198,T),at(102,158,T),at(58,96,T)]},3,2),u=on(128,(p,b)=>{let x=Yt(p*3.5,b*.7,16,3,113),v=Math.abs(Math.sin(b*Math.PI*7))*.35,T=(x*.65+v)*255;return[T,T,T]},3,2,!1),d=on(128,(p,b)=>{let x=Yt(p,b,6,4,127);return[at(212,240,x),at(198,226,x),at(172,200,x)]},2,1),f=on(128,(p,b)=>{let x=Yt(p,b,8,3,131)*255;return[x,x,x]},2,1,!1),h=on(256,(p,b)=>{if(oo(p,b,8,139).edge<.08)return[84,98,76];let T=Yt(p,b,8,3,149),D=at(118,178,T);return[D*.98,D*.97,D*.92]},2,1),g=on(128,(p,b)=>{let x=oo(p,b,8,139),v=x.edge<.08?40:at(170,245,Math.min(1,x.edge*4));return[v,v,v]},2,1,!1),y=on(256,(p,b)=>{let x=oo(p,b,7,157),v=Math.pow(Math.max(0,1-x.edge*3.8),2.2),T=Yt(p*2,b,6,3,163),D=at(42,135,T*.45+v*.7),C=at(136,224,T*.45+v*.7),A=at(176,238,T*.45+v*.7);return[D,C,A]},6,1),m=on(128,(p,b)=>{let x=Yt(p*.5,b*4,8,3,173),v=p*5%1<.06?.55:1,T=at(96,148,x)*v,D=at(68,108,x)*v,C=at(44,72,x)*v;return[T,D,C]},1,1);return Qu={grassMap:n,grassBump:e,soilMap:t,soilBump:i,pathMap:r,barkMap:s,barkBump:o,foliageMap:a,foliageBump:l,thatchMap:c,thatchBump:u,plasterMap:d,plasterBump:f,stoneMap:h,stoneBump:g,waterMap:y,woodPlankMap:m},Qu}function BA(n,e){let t=new ba(n,2),i=t.attributes.position,r=new I;for(let s=0;s<i.count;s++){r.fromBufferAttribute(i,s);let o=r.clone().normalize(),a=Math.sin(o.x*4.3+e)*.11+Math.cos(o.y*5.1-e*1.3)*.09+Math.sin(o.z*4.7+e*.7)*.1;r.multiplyScalar(1+a),i.setXYZ(s,r.x,r.y,r.z)}return t.computeVertexNormals(),t}function Y_(){let n=ao(),e=new hn,t=new Tn({map:n.woodPlankMap,color:10910802,roughness:.85}),i=new Tn({map:n.woodPlankMap,color:7229234,roughness:.88}),r=11;for(let s=0;s<r;s++){let o=s/(r-1)-.5,a=o*3.4,l=Math.cos(o*Math.PI)*.34+.08,c=new rt(new pr(2.05,.1,.27),t);c.position.set(0,l,a),c.rotation.x=Math.sin(o*Math.PI)*.16,c.castShadow=!0,c.receiveShadow=!0,e.add(c)}for(let s of[-.96,.96]){let o=[];for(let c=0;c<5;c++){let u=c/4-.5,d=u*3.2,f=Math.cos(u*Math.PI)*.34+.08,h=new rt(new yr(.065,.075,.95,7),i);h.position.set(s,f+.42,d),h.castShadow=!0,e.add(h),o.push(new I(s,f+.82,d))}let a=new mr(o),l=new rt(new qi(a,16,.055,6,!1),i);l.castShadow=!0,e.add(l)}return e}function Z_(n){let e=ao(),t=new rt(BA(.55+n%3*.18,n*2.7),new Tn({map:e.stoneMap,bumpMap:e.stoneBump,bumpScale:.1,roughness:.9}));return t.scale.set(1.2,.65,1),t.castShadow=!0,t.receiveShadow=!0,t}var ed=class{sim=new Ju;container;callbacks;scene=new ga;camera;renderer;clock=new Da;rafId=0;sunLight;fillLight;hemiLight;groundMesh;hearthLight;playerMesh;playerCutout;toddlerMeshes=[];toddlerCutouts=[];elderMeshes=new Map;elderBadges=new Map;plotMeshes=[];plotPlantsGroup=new hn;perimeterGroup=new hn;staticCutouts=[];dynamicCutouts=[];particlePoints;forestSense=new Ku;plantPositions=new Map;textureLoader=new wa;textureCache=new Map;activeLens="off";keys=new Set;moveTarget=null;pendingInteraction=null;clickMarker;raycaster=new Ia;pointer=new he;tmpVec=new I;cameraDistance=9.8;lastNearbyKey="";chatterTimer=0;disposed=!1;constructor(e,t){this.container=e,this.callbacks=t;let i=e.clientWidth||window.innerWidth,r=e.clientHeight||window.innerHeight;this.camera=new $t(38,i/r,.1,140),this.camera.position.set(0,this.cameraDistance*.44,2.3+this.cameraDistance*.88),this.renderer=new qu({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(i,r),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=Nt,this.renderer.toneMapping=ti,e.appendChild(this.renderer.domElement),this.buildLights(),this.buildEnvironment(),this.buildVillageAndCharacters(),this.rebuildPlantsAndPerimeter(),this.scene.add(this.plotPlantsGroup),this.scene.add(this.perimeterGroup),this.scene.add(this.forestSense.group),this.buildParticles(),this.applySeasonAtmosphere(this.sim.season),this.bindEvents(),this.emitSnapshot(),this.loop()}getCutoutTexture(e){let t=this.textureCache.get(e);if(t)return t;let i=this.textureLoader.load(`assets/cutouts/${e}.png`);return i.colorSpace=Nt,i.minFilter=gi,i.magFilter=wn,this.textureCache.set(e,i),i}createLabelSprite(e){let t=document.createElement("canvas"),i=t.getContext("2d");i.font='600 24px "Plus Jakarta Sans", Inter, sans-serif';let r=Math.ceil(i.measureText(e).width),s=Math.max(96,r+30),o=42;t.width=s,t.height=o,i.font='600 24px "Plus Jakarta Sans", Inter, sans-serif',i.fillStyle="rgba(250, 245, 232, 0.92)",i.strokeStyle="#c4b698",i.lineWidth=3;let a=18;i.beginPath(),i.moveTo(a,2),i.lineTo(s-a,2),i.quadraticCurveTo(s-2,2,s-2,a),i.lineTo(s-2,o-a),i.quadraticCurveTo(s-2,o-2,s-a,o-2),i.lineTo(a,o-2),i.quadraticCurveTo(2,o-2,2,o-a),i.lineTo(2,a),i.quadraticCurveTo(2,2,a,2),i.closePath(),i.fill(),i.stroke(),i.fillStyle="#253b2c",i.textAlign="center",i.textBaseline="middle",i.fillText(e,s/2,o/2+1);let l=new $i(t);l.colorSpace=Nt;let c=new Xr({map:l,transparent:!0,depthWrite:!1}),u=new Xs(c),d=.28;return u.scale.set(s/o*d,d,1),u}createQuestBadgeSprite(e){let t=document.createElement("canvas");t.width=64,t.height=64;let i=t.getContext("2d");i.beginPath(),i.arc(32,32,26,0,Math.PI*2),i.fillStyle=e?"#2f8a54":"#e6a82e",i.fill(),i.lineWidth=4,i.strokeStyle="#faf5e8",i.stroke(),i.fillStyle=e?"#ffffff":"#18281c",i.font='800 34px "Plus Jakarta Sans", Inter, sans-serif',i.textAlign="center",i.textBaseline="middle",i.fillText(e?"\u2713":"!",32,34);let r=new $i(t);r.colorSpace=Nt;let s=new Xr({map:r,transparent:!0,depthWrite:!1}),o=new Xs(s);return o.scale.set(.42,.42,1),o}updateElderBadges(){let e=this.sim.quests,t={rowan:e.rowanGuildComplete,maren:e.marenHarvestComplete,taro:e.taroShadeComplete};for(let[i,r]of this.elderMeshes.entries()){let s=!!t[i],o=this.elderBadges.get(i);if(o&&o.isDone===s)continue;o&&(r.remove(o.sprite),o.sprite.material.map?.dispose(),o.sprite.material.dispose());let a=this.createQuestBadgeSprite(s);a.position.set(0,2.62,0),r.add(a),this.elderBadges.set(i,{sprite:a,isDone:s})}}createPaperCutout(e){let t=new hn,{id:i,height:r,tint:s=16777215,label:o,isRipe:a=!1,lockFacing:l=!1,canTurnAside:c=!0}=e,u=e.shadowRadius??Math.max(.32,r*.25),d=new rt(new gr(u,28),new fn({color:2373670,transparent:!0,opacity:.2,depthWrite:!1}));if(d.rotation.x=-Math.PI/2,d.position.y=.014,t.add(d),a){let p=new rt(new vr(u*.85,u*1.18,32),new fn({color:15116334,transparent:!0,opacity:.78,side:Xt,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.position.y=.022,t.add(p)}let f=this.getCutoutTexture(i),h=new fn({map:f,color:s,transparent:!0,opacity:1,alphaTest:.18,side:Xt}),g=new Zr(r,r);g.translate(0,r*.5,0);let y=new rt(g,h);if(y.name="cutout_card",y.rotation.order="YXZ",y.position.y=0,t.add(y),o){let p=this.createLabelSprite(o);p.position.y=r+.24,t.add(p)}return{group:t,cutout:{card:y,cardMat:h,worldGroup:t,height:r,facing:1,targetFacing:1,baseScaleY:1,baseCardY:0,lockFacing:l,canTurnAside:c}}}buildLights(){this.hemiLight=new Ta(16775920,6061144,1.15),this.scene.add(this.hemiLight),this.sunLight=new Qs(16774100,1.05),this.sunLight.position.set(14,22,12),this.scene.add(this.sunLight),this.fillLight=new Qs(13363445,.4),this.fillLight.position.set(-14,10,-12),this.scene.add(this.fillLight)}buildEnvironment(){let e=ao(),t=new yr(24.5,22.5,1.6,56),i=new Tn({map:e.grassMap,roughness:.96,metalness:0});this.groundMesh=new rt(t,i),this.groundMesh.position.y=-.8,this.scene.add(this.groundMesh);let r=[new I(-18,.025,9.6),new I(-10,.025,8.9),new I(-3.5,.025,9.5),new I(3.5,.025,9),new I(12,.025,10.1),new I(19,.025,9.2)],s=new mr(r),o=new qi(s,56,1.38,8,!1);o.scale(1,.07,1);let a=new Tn({map:e.waterMap,roughness:.22,metalness:.14,transparent:!0,opacity:.9}),l=new rt(o,a);this.scene.add(l);let c=Y_();c.position.set(1.2,0,9.25),c.rotation.y=.08,this.scene.add(c),[[-12.2,7.8],[-7.8,10.4],[-3.4,8.1],[4.5,10.3],[8.6,8.2],[12.5,11.2]].forEach(([y,m],p)=>{let b=Z_(p+1);b.position.set(y,.16,m),this.scene.add(b)});let d=new Tn({map:e.pathMap,roughness:.96}),f=new rt(new gr(4.1,32),d);f.rotation.x=-Math.PI/2,f.position.set(.3,.015,-.2),this.scene.add(f);let h=new Tn({map:e.soilMap,roughness:.96}),g=new Tn({map:e.stoneMap,roughness:.92});this.plotMeshes=[];for(let y of this.sim.plots){let m=new rt(new yr(y.radius,y.radius+.3,.14,28),h);m.position.set(y.x,.035,y.z),m.userData={plotId:y.id},this.scene.add(m),this.plotMeshes.push(m);let p=16;for(let b=0;b<p;b++){let x=b/p*Math.PI*2,v=new rt(new Ea(.17,1),g);v.position.set(y.x+Math.cos(x)*(y.radius+.16),.06,y.z+Math.sin(x)*(y.radius+.16)),v.scale.set(1.2,.55,.9),v.rotation.y=x,this.scene.add(v)}}this.clickMarker=new rt(new vr(.22,.35,24),new fn({color:16770180,side:Xt,transparent:!0,opacity:.9})),this.clickMarker.rotation.x=-Math.PI/2,this.clickMarker.position.y=.06,this.clickMarker.visible=!1,this.scene.add(this.clickMarker)}buildVillageAndCharacters(){let e=[[-1.8,-10,4.6],[3.2,-10.4,4.4],[11.8,.4,4.5]];for(let[s,o,a]of e){let{group:l,cutout:c}=this.createPaperCutout({id:"cottage",height:a,shadowRadius:1.9,lockFacing:!0});l.position.set(s,0,o),this.scene.add(l),this.staticCutouts.push(c)}let t=this.createPaperCutout({id:"hearth",height:2.05,shadowRadius:1,lockFacing:!0});t.group.position.set(.5,0,-.5),this.scene.add(t.group),this.staticCutouts.push(t.cutout),this.hearthLight=new Ks(16757852,2.2,8.5),this.hearthLight.position.set(.5,1.1,-.5),this.scene.add(this.hearthLight);let i=this.createPaperCutout({id:"player",height:1.65,shadowRadius:.42,canTurnAside:!1});this.playerMesh=i.group,this.playerCutout=i.cutout,this.playerMesh.position.set(0,0,2.3),this.scene.add(this.playerMesh),this.staticCutouts.push(this.playerCutout);for(let s of ni){let{group:o,cutout:a}=this.createPaperCutout({id:`elder_${s.id}`,height:1.95,shadowRadius:.48,label:s.name,canTurnAside:!1});o.position.set(s.x,0,s.z),o.userData={elderId:s.id},a.card.userData={elderId:s.id},this.elderMeshes.set(s.id,o),this.scene.add(o),this.staticCutouts.push(a)}let r=[{id:"toddler_pip",name:"Pip",x:2.1,z:1.3},{id:"toddler_milo",name:"Milo",x:2.85,z:.6}];for(let s of r){let{group:o,cutout:a}=this.createPaperCutout({id:s.id,height:1.15,shadowRadius:.34,label:s.name,canTurnAside:!1});o.position.set(s.x,0,s.z),o.userData={isToddler:!0},a.card.userData={isToddler:!0},this.toddlerMeshes.push(o),this.toddlerCutouts.push(a),this.scene.add(o),this.staticCutouts.push(a)}}buildParticles(){let t=new Float32Array(330);for(let s=0;s<110;s++)t[s*3]=(Math.random()-.5)*30,t[s*3+1]=.5+Math.random()*4.5,t[s*3+2]=(Math.random()-.5)*30;let i=new qt;i.setAttribute("position",new rn(t,3));let r=new Zs({color:16774064,size:.14,transparent:!0,opacity:.72});this.particlePoints=new va(i,r),this.scene.add(this.particlePoints)}getSeasonFoliageTint(e){switch(e){case"spring":return 16777215;case"summer":return 16318452;case"autumn":return 16244674;case"winter":return 14872309}}getSpeciesCutoutHeight(e,t){let i=Math.min(1,.68+t*.12);switch(e){case"canopy":return 3.5*i;case"subcanopy":return 2.6*i;case"shrub":return 1.85*i;case"vine":return 1.9*i;case"herbaceous":return 1.15*i;case"groundcover":return .72*i;case"root":return .85*i;default:return 1.2*i}}rebuildPlantsAndPerimeter(){this.disposeGroup(this.plotPlantsGroup),this.disposeGroup(this.perimeterGroup),this.dynamicCutouts=[],this.plantPositions.clear();let e=this.getSeasonFoliageTint(this.sim.season);for(let t=0;t<32;t++){let i=t/32*Math.PI*2,r=16+t%3*1.9,s=t%2===0?"forest_oak":"forest_pine",o=5+t%4*.45,{group:a,cutout:l}=this.createPaperCutout({id:s,height:o,shadowRadius:1.5,tint:e,lockFacing:!0});a.position.set(Math.cos(i)*r,0,Math.sin(i)*r),this.perimeterGroup.add(a),this.dynamicCutouts.push(l)}for(let t of this.sim.plots){let i=new Set(this.sim.getRipePlants(t.id).map(o=>o.uid)),r=t.plants.filter(o=>{let a=St[o.speciesId].layer;return a!=="canopy"&&a!=="subcanopy"}),s=0;for(let o of t.plants){let a=St[o.speciesId],l=this.getSpeciesCutoutHeight(a.layer,o.ageSeasons),{group:c,cutout:u}=this.createPaperCutout({id:o.speciesId,height:l,tint:e,isRipe:i.has(o.uid)}),d=t.x,f=t.z;if(a.layer==="canopy")d=t.x,f=t.z;else if(a.layer==="subcanopy")d=t.x+.55,f=t.z-.45;else{let h=s/Math.max(1,r.length)*Math.PI*2+.5,g=a.layer==="groundcover"?1:1.48;d=t.x+Math.cos(h)*g,f=t.z+Math.sin(h)*g,s++}c.position.set(d,.115,f),c.userData={swaySeed:d*.7+f*.4,plotId:t.id},u.card.userData={plotId:t.id},this.plotPlantsGroup.add(c),this.dynamicCutouts.push(u),this.plantPositions.set(`${t.id}:${o.speciesId}`,new I(d,.14,f))}}this.forestSense.rebuild(this.activeLens,this.sim.plots,this.sim.synergies,this.plantPositions)}applySeasonAtmosphere(e){let i={spring:{sky:14281433,groundTint:16777215,sun:16774614,sunIntensity:1.1,particle:16774064},summer:{sky:13362414,groundTint:16055528,sun:16773577,sunIntensity:1.2,particle:16769126},autumn:{sky:15456188,groundTint:15127716,sun:16765597,sunIntensity:1,particle:16032353},winter:{sky:14411503,groundTint:14740714,sun:15266815,sunIntensity:.9,particle:16777215}}[e];this.scene.background=new ke(i.sky),this.scene.fog=new ma(i.sky,.022),this.groundMesh.material.color.setHex(i.groundTint),this.sunLight.color.setHex(i.sun),this.sunLight.intensity=i.sunIntensity,this.particlePoints&&this.particlePoints.material.color.setHex(i.particle)}setForestSense(e){this.activeLens=e,this.forestSense.rebuild(this.activeLens,this.sim.plots,this.sim.synergies,this.plantPositions)}plantInPlot(e,t){let i=this.sim.plantSpecies(e,t);return i.ok&&(this.rebuildPlantsAndPerimeter(),this.emitSnapshot()),i}foragePlot(e){let t=this.sim.foragePlot(e);return t.ok&&(this.rebuildPlantsAndPerimeter(),this.emitSnapshot()),t}advanceSeason(){this.sim.advanceSeason(),this.applySeasonAtmosphere(this.sim.season),this.rebuildPlantsAndPerimeter(),this.emitSnapshot()}setToddlerWalk(e){this.sim.toddlerWalkActive=e,e?(this.sim.quests.toddlerWalkCount+=1,this.sim.toddlerChatter='Pip & Milo: "Yay! Lead the way into the forest!"',this.sim.toastMessage="Pip & Milo are following you! Walk near plants to teach them."):(this.sim.toddlerChatter=null,this.sim.toastMessage="Pip & Milo headed back to play by the village hearth."),this.emitSnapshot()}triggerNearbyInteraction(){let e=this.findNearbyTarget();e&&(e.type==="elder"?this.callbacks.onInteractElder(e.id):e.type==="plot"?this.callbacks.onInteractPlot(e.id):e.type==="toddler"&&this.callbacks.onInteractToddlers())}findNearbyTarget(){let e=this.playerMesh.position;for(let t of ni)if(Math.hypot(e.x-t.x,e.z-t.z)<2.6)return{type:"elder",id:t.id,label:`Talk to ${t.name}`};for(let t of this.toddlerMeshes)if(Math.hypot(e.x-t.position.x,e.z-t.position.z)<2.3)return{type:"toddler",id:"toddlers",label:this.sim.toddlerWalkActive?"Chat with Pip & Milo":"Invite Pip & Milo on a Walk"};for(let t of this.sim.plots)if(Math.hypot(e.x-t.x,e.z-t.z)<t.radius+1.4)return{type:"plot",id:t.id,label:`Tend ${t.label}`};return null}emitSnapshot(){this.updateElderBadges(),this.callbacks.onSnapshot(this.sim.getSnapshot(this.findNearbyTarget()))}walkToElder(e){let t=ni.find(i=>i.id===e);if(t){if(Math.hypot(this.playerMesh.position.x-t.x,this.playerMesh.position.z-t.z)<2.6){this.callbacks.onInteractElder(e);return}this.moveTarget=new I(t.x,0,t.z+1.5),this.pendingInteraction={type:"elder",id:e},this.clickMarker.position.set(t.x,.06,t.z+1.5),this.clickMarker.visible=!0}}onKeyDown=e=>{if(e.target instanceof HTMLInputElement||e.target instanceof HTMLTextAreaElement)return;let t=e.key.toLowerCase();["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(t)?(this.keys.add(t),this.moveTarget=null,this.pendingInteraction=null,this.clickMarker.visible=!1):(t==="e"||t===" ")&&(e.preventDefault(),this.triggerNearbyInteraction())};onKeyUp=e=>{this.keys.delete(e.key.toLowerCase())};updatePointer(e){let t=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(e.clientX-t.left)/t.width*2-1,this.pointer.y=-((e.clientY-t.top)/t.height)*2+1}onPointerMove=e=>{this.updatePointer(e),this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.intersectObjects(Array.from(this.elderMeshes.values()),!0),i=this.raycaster.intersectObjects(this.toddlerMeshes,!0),r=this.raycaster.intersectObjects(this.plotMeshes,!1);this.renderer.domElement.style.cursor=t.length>0||i.length>0||r.length>0?"pointer":"default"};onPointerDown=e=>{if(e.button!==0)return;this.updatePointer(e),this.raycaster.setFromCamera(this.pointer,this.camera);let t=this.raycaster.intersectObjects(Array.from(this.elderMeshes.values()),!0);if(t.length>0){let s=t[0].object;for(;s&&!s.userData.elderId;)s=s.parent;let o=s?.userData.elderId;if(o){this.walkToElder(o);return}}if(this.raycaster.intersectObjects(this.toddlerMeshes,!0).length>0){let s=this.toddlerMeshes[0]?.position;s&&Math.hypot(this.playerMesh.position.x-s.x,this.playerMesh.position.z-s.z)>2.6?(this.moveTarget=new I(s.x,0,s.z+1.3),this.pendingInteraction={type:"toddler"},this.clickMarker.position.set(s.x,.06,s.z+1.3),this.clickMarker.visible=!0):this.callbacks.onInteractToddlers();return}let r=this.raycaster.intersectObject(this.groundMesh);if(r.length>0){let s=r[0].point;if(Math.hypot(s.x,s.z)<22){this.pendingInteraction=null,this.moveTarget=new I(s.x,0,s.z),this.clickMarker.position.set(s.x,.06,s.z),this.clickMarker.visible=!0;for(let o of this.sim.plots)if(Math.hypot(s.x-o.x,s.z-o.z)<o.radius+.45){if(Math.hypot(this.playerMesh.position.x-o.x,this.playerMesh.position.z-o.z)<o.radius+2.4)this.callbacks.onInteractPlot(o.id);else{let l=Math.atan2(this.playerMesh.position.z-o.z,this.playerMesh.position.x-o.x),c=o.radius+1;this.moveTarget=new I(o.x+Math.cos(l)*c,0,o.z+Math.sin(l)*c),this.pendingInteraction={type:"plot",id:o.id}}break}}}};onWheel=e=>{this.cameraDistance=Math.max(6.2,Math.min(18,this.cameraDistance+e.deltaY*.008))};onResize=()=>{if(!this.container)return;let e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t)};bindEvents(){window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("resize",this.onResize),this.renderer.domElement.addEventListener("pointermove",this.onPointerMove),this.renderer.domElement.addEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.addEventListener("wheel",this.onWheel,{passive:!0})}loop=()=>{if(this.disposed)return;this.rafId=requestAnimationFrame(this.loop);let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.updatePlayer(e,t),this.updateToddlers(e,t),this.animateWorld(e,t);let i=new I(this.playerMesh.position.x,this.cameraDistance*.44,this.playerMesh.position.z+this.cameraDistance*.88);this.camera.position.lerp(i,1-Math.exp(-5.5*e)),this.camera.lookAt(this.playerMesh.position.x,1,this.playerMesh.position.z-.85),this.orientCutoutsToCamera(e),this.renderer.render(this.scene,this.camera)};orientCutoutsToCamera(e){let t=this.camera.position.x,i=this.camera.position.z,r=this.playerMesh.position.x,s=this.playerMesh.position.z,o=1-Math.exp(-14*e),a=1-Math.exp(-9*e),l=c=>{let u=c.worldGroup.position,d=c.lockFacing?0:Math.atan2(t-u.x,i-u.z),f=1;if(c.canTurnAside&&u.z>s+.35&&u.z<i){this.tmpVec.set(u.x,u.y+c.height*.45,u.z).project(this.camera);let h=(-.55-this.tmpVec.y)/.6;if(h>0){let g=Math.max(1.2,c.height*.6+.9),y=u.x-r,m=1-_i.clamp(Math.abs(y)/g,0,1),p=_i.smoothstep(Math.min(1,h),0,1)*m;if(p>.01){let b=y>=0?-1:1;d=_i.lerp(d,b*1.2,p),f=Math.max(0,1-p*1.15)}}}if(c.card.rotation.y=_i.lerp(c.card.rotation.y,d,a),Math.abs(c.cardMat.opacity-f)>.005&&(c.cardMat.opacity=_i.lerp(c.cardMat.opacity,f,a)),c.card.visible=c.cardMat.opacity>.03,Math.abs(c.facing-c.targetFacing)>.005){c.facing=_i.lerp(c.facing,c.targetFacing,o);let h=Math.abs(c.facing)<.04?c.facing>=0?.04:-.04:c.facing;c.card.scale.x=h}};for(let c of this.staticCutouts)l(c);for(let c of this.dynamicCutouts)l(c)}animateCutoutWalk(e,t,i,r=0){if(t){let s=Math.abs(Math.sin(i*11+r))*.13;e.card.position.y=e.baseCardY+s,e.card.rotation.z=Math.sin(i*11+r)*.055}else e.card.position.y=_i.lerp(e.card.position.y,e.baseCardY,.22),e.card.rotation.z=_i.lerp(e.card.rotation.z,0,.22)}updatePlayer(e,t){let r=0,s=0;if((this.keys.has("w")||this.keys.has("arrowup"))&&(s-=1),(this.keys.has("s")||this.keys.has("arrowdown"))&&(s+=1),(this.keys.has("a")||this.keys.has("arrowleft"))&&(r-=1),(this.keys.has("d")||this.keys.has("arrowright"))&&(r+=1),r!==0||s!==0){let c=Math.hypot(r,s);r/=c,s/=c}else if(this.moveTarget){let c=this.moveTarget.x-this.playerMesh.position.x,u=this.moveTarget.z-this.playerMesh.position.z,d=Math.hypot(c,u);if(d<.32){if(this.moveTarget=null,this.clickMarker.visible=!1,this.pendingInteraction){let f=this.pendingInteraction;this.pendingInteraction=null,f.type==="elder"?this.callbacks.onInteractElder(f.id):f.type==="plot"?this.callbacks.onInteractPlot(f.id):f.type==="toddler"&&this.callbacks.onInteractToddlers()}}else r=c/d,s=u/d}let o=r!==0||s!==0;if(o){let c=this.playerMesh.position.x+r*5.6*e,u=this.playerMesh.position.z+s*5.6*e;Math.hypot(c,u)<22&&(this.playerMesh.position.x=c,this.playerMesh.position.z=u),Math.abs(r)>.08&&(this.playerCutout.targetFacing=r<0?-1:1)}this.animateCutoutWalk(this.playerCutout,o,t);let a=this.findNearbyTarget(),l=a?`${a.type}:${a.id}:${a.label}`:"";l!==this.lastNearbyKey&&(this.lastNearbyKey=l,this.emitSnapshot())}updateToddlers(e,t){let i=[new I(2.1,0,1.3),new I(2.85,0,.6)];if(this.toddlerMeshes.forEach((r,s)=>{let o=this.toddlerCutouts[s],a=this.sim.toddlerWalkActive?s===0?this.playerMesh.position:this.toddlerMeshes[0].position:i[s],l=this.sim.toddlerWalkActive?1.35:.2,c=a.x-r.position.x,u=a.z-r.position.z,d=Math.hypot(c,u),f=d>l;f&&(r.position.x+=c/d*4.3*e,r.position.z+=u/d*4.3*e,Math.abs(c)>.08&&(o.targetFacing=c<0?-1:1)),this.animateCutoutWalk(o,f,t,s*1.4)}),this.sim.toddlerWalkActive&&(this.chatterTimer+=e,this.chatterTimer>6.5)){this.chatterTimer=0;let r=this.findNearbyTarget();if(r?.type==="plot"){let o=this.sim.plots.find(a=>a.id===r.id);if(o&&o.plants.length>0){let a=St[o.plants[o.plants.length-1].speciesId];this.sim.toddlerChatter=`Pip: "${a.toddlerQuestion}" \u2014 You: "${a.toddlerAnswer}"`,this.emitSnapshot();return}}let s=hm[Math.floor(Math.random()*hm.length)];this.sim.toddlerChatter=s,this.emitSnapshot()}}animateWorld(e,t){let i=ao();i.waterMap.offset.x-=e*.22,this.hearthLight&&(this.hearthLight.intensity=2.1+Math.sin(t*9.5)*.35);for(let s of this.plotPlantsGroup.children){let o=s.userData.swaySeed||0,a=s.getObjectByName("cutout_card");a&&(a.rotation.z=Math.sin(t*1.4+o)*.028)}let r=0;for(let s of this.elderBadges.values())s.sprite.position.y=2.62+Math.sin(t*2.6+r*1.1)*.08,r++;this.particlePoints&&(this.particlePoints.rotation.y=t*.02,this.particlePoints.position.y=Math.sin(t*.7)*.22),this.forestSense.animate(t)}disposeGroup(e){for(;e.children.length>0;){let t=e.children[0];e.remove(t),t.traverse(i=>{i.geometry&&i.geometry.dispose();let r=i.material;r&&(Array.isArray(r)?r.forEach(s=>s.dispose()):r.dispose())})}}dispose(){this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("resize",this.onResize),this.renderer.domElement.removeEventListener("pointermove",this.onPointerMove),this.renderer.domElement.removeEventListener("pointerdown",this.onPointerDown),this.renderer.domElement.removeEventListener("wheel",this.onWheel),this.textureCache.forEach(e=>e.dispose()),this.textureCache.clear(),this.renderer.dispose(),this.renderer.domElement.parentElement===this.container&&this.container.removeChild(this.renderer.domElement)}};var td=class{ctx=null;masterGain=null;breezeGain=null;enabled=!1;isEnabled(){return this.enabled}toggle(){return this.enabled?this.disable():this.enable(),this.enabled}enable(){if(!this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;this.ctx||(this.ctx=new e,this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=1e-4,this.masterGain.connect(this.ctx.destination),this.startMeadowAmbience()),this.ctx.state==="suspended"&&this.ctx.resume(),this.masterGain&&(this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime),this.masterGain.gain.linearRampToValueAtTime(.45,this.ctx.currentTime+.5)),this.enabled=!0,this.playTalk()}catch{this.enabled=!1}}disable(){this.enabled=!1,this.ctx&&this.masterGain&&(this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime),this.masterGain.gain.linearRampToValueAtTime(1e-4,this.ctx.currentTime+.35))}startMeadowAmbience(){if(!this.ctx||!this.masterGain)return;let e=this.ctx.sampleRate*3,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),i=t.getChannelData(0),r=0,s=0,o=0;for(let c=0;c<e;c++){let u=Math.random()*2-1;r=.997*r+u*.029,s=.985*s+u*.032,o=.95*o+u*.048,i[c]=(r+s+o)*.6}let a=this.ctx.createBufferSource();a.buffer=t,a.loop=!0;let l=this.ctx.createBiquadFilter();l.type="bandpass",l.frequency.value=480,l.Q.value=.7,this.breezeGain=this.ctx.createGain(),this.breezeGain.gain.value=.08,a.connect(l),l.connect(this.breezeGain),this.breezeGain.connect(this.masterGain),a.start()}playTone(e,t,i,r=.14){if(!this.enabled||!this.ctx||!this.masterGain)return;let s=this.ctx.currentTime+t,o=this.ctx.createOscillator(),a=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(e,s),a.gain.setValueAtTime(1e-4,s),a.gain.exponentialRampToValueAtTime(r,s+.02),a.gain.exponentialRampToValueAtTime(1e-4,s+i),o.connect(a),a.connect(this.masterGain),o.start(s),o.stop(s+i+.04)}playTalk(){this.playTone(392,0,.16,.1)}playPlant(){this.playTone(329.63,0,.24,.12),this.playTone(440,.09,.32,.12)}playHarvest(){this.playTone(392,0,.22,.12),this.playTone(493.88,.08,.24,.12),this.playTone(587.33,.16,.36,.14)}playSeason(){this.playTone(261.63,0,.55,.1),this.playTone(329.63,.06,.55,.1),this.playTone(392,.12,.65,.11)}playQuestComplete(){this.playTone(392,0,.25,.13),this.playTone(493.88,.1,.25,.13),this.playTone(587.33,.2,.28,.14),this.playTone(783.99,.32,.52,.15)}dispose(){this.disable(),this.ctx&&(this.ctx.close(),this.ctx=null)}};var Bn=class n{engine=null;audio=new td;lastCompletedCount=0;snapshot=Ai(null);activeLens=Ai("off");activeDialogue=Ai(null);selectedPlotId=Ai(null);journalOpen=Ai(!1);showWelcome=Ai(!0);soundEnabled=Ai(!1);feedbackBanner=Ai(null);selectedPlot=Or(()=>{let e=this.selectedPlotId(),t=this.snapshot();return!e||!t?null:t.plots.find(i=>i.id===e)??null});completedQuestCount=Or(()=>{let e=this.snapshot()?.quests;return e?(e.rowanGuildComplete?1:0)+(e.marenHarvestComplete?1:0)+(e.taroShadeComplete?1:0):0});nextLesson=Or(()=>{let e=this.snapshot()?.quests;if(!e)return null;if(!e.rowanGuildComplete){let t=ni[0];return{elderId:t.id,elderName:t.name,objective:t.questObjective}}if(!e.marenHarvestComplete){let t=ni[1];return{elderId:t.id,elderName:t.name,objective:t.questObjective}}if(!e.taroShadeComplete){let t=ni[2];return{elderId:t.id,elderName:t.name,objective:t.questObjective}}return null});toastTimer=null;mountEngine(e){this.engine||(this.engine=new ed(e,{onSnapshot:t=>{this.snapshot.set(t);let i=(t.quests.rowanGuildComplete?1:0)+(t.quests.marenHarvestComplete?1:0)+(t.quests.taroShadeComplete?1:0);i>this.lastCompletedCount&&this.audio.playQuestComplete(),this.lastCompletedCount=i,t.toastMessage&&(this.showToast(t.toastMessage),this.engine&&(this.engine.sim.toastMessage=null))},onInteractElder:t=>this.openElderDialogue(t),onInteractPlot:t=>{this.audio.playTalk(),this.activeDialogue.set(null),this.journalOpen.set(!1),this.selectedPlotId.set(t)},onInteractToddlers:()=>this.openToddlerDialogue()}))}destroyEngine(){this.engine?.dispose(),this.engine=null,this.audio.dispose()}toggleSound(){let e=this.audio.toggle();this.soundEnabled.set(e)}walkToElder(e){this.closePanels(),this.engine?.walkToElder(e)}dismissWelcome(){this.showWelcome.set(!1)}setForestSense(e){this.activeLens.set(e),this.engine?.setForestSense(e)}cycleForestSense(){let e=["off","synergies","sunlight","nitrogen","moisture"],t=e.indexOf(this.activeLens());this.setForestSense(e[(t+1)%e.length])}advanceSeason(){this.audio.playSeason(),this.engine?.advanceSeason()}triggerNearby(){this.engine?.triggerNearbyInteraction()}plantSpecies(e,t){let i=this.engine?.plantInPlot(e,t);i?.ok?this.audio.playPlant():i&&this.showToast(i.message)}foragePlot(e){let t=this.engine?.foragePlot(e);t?.ok?this.audio.playHarvest():t&&this.showToast(t.message)}toggleToddlerWalk(e){this.audio.playTalk(),this.engine?.setToddlerWalk(e),this.activeDialogue.set(null)}closePanels(){this.activeDialogue.set(null),this.selectedPlotId.set(null),this.journalOpen.set(!1)}toggleJournal(){let e=!this.journalOpen();this.closePanels(),this.journalOpen.set(e)}openElderDialogue(e){let t=ni.find(s=>s.id===e),i=this.snapshot();if(!t||!i)return;this.audio.playTalk();let r=e==="rowan"&&i.quests.rowanGuildComplete||e==="maren"&&i.quests.marenHarvestComplete||e==="taro"&&i.quests.taroShadeComplete;this.selectedPlotId.set(null),this.journalOpen.set(!1),this.activeDialogue.set({speakerName:t.name,speakerTitle:t.title,portraitIds:[`elder_${t.id}`],lines:r?t.completedLines:t.introLines,wisdomQuote:t.wisdomQuote,questHint:`${t.questTitle}: ${t.questObjective}`,isComplete:r,actionType:"none"})}openToddlerDialogue(){this.audio.playTalk();let e=this.snapshot()?.toddlerWalkActive??!1;this.selectedPlotId.set(null),this.journalOpen.set(!1),this.activeDialogue.set({speakerName:"Pip & Milo",speakerTitle:"Curious Village Toddlers",portraitIds:["toddler_pip","toddler_milo"],lines:e?['Pip: "We love exploring the food forest with you! Look at all the leaves and bugs!"','Milo: "Should we keep walking, or head back to the warm hearth?"']:['Pip: "Hey! The Elders say you are learning the secrets of the food forest!"','Milo: "Can you take us on a little foraging walk and show us the trees and berries?"'],actionLabel:e?"Return Pip & Milo to Hearth":"Lead Pip & Milo on a Forest Walk",actionType:e?"end-walk":"start-walk"})}showToast(e){this.feedbackBanner.set(e),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.feedbackBanner.set(null),4200)}static \u0275fac=function(t){return new(t||n)};static \u0275prov=Tt({token:n,factory:n.\u0275fac,providedIn:"root"})};var HA=(n,e)=>e.id;function VA(n,e){if(n&1){let t=en();K(0,"button",24),Lt("click",function(){let r=zt(t).$implicit,s=qe(2);return Gt(s.state.setForestSense(r.id))}),ne(1),Z()}if(n&2){let t=e.$implicit,i=qe(2);Ni(i.state.activeLens()===t.id?"bg-[#6ac9a2] text-[#112418] font-semibold":"text-[#e7dec8]/85 hover:bg-white/10"),re(),ht(" ",t.label," ")}}function zA(n,e){if(n&1){let t=en();K(0,"div",23)(1,"button",25),Lt("click",function(){let r=zt(t),s=qe(2);return Gt(s.state.walkToElder(r.elderId))}),K(2,"span",26),ne(3," ! "),Z(),K(4,"span",27)(5,"strong",28),ne(6),Z(),ne(7),Z()()()}if(n&2){let t=e;re(6),ht("",t.elderName,":"),re(),ht(" ",t.objective," ")}}function GA(n,e){if(n&1){let t=en();K(0,"div",0)(1,"div",1)(2,"div")(3,"div",2),ne(4," Lost Gardens "),Z(),K(5,"div",3),ne(6),K(7,"span",4),ne(8),Z()()(),Yn(9,"div",5),K(10,"div",6)(11,"div",7)(12,"div",8),ne(13,"Vitality"),Z(),K(14,"div",9),ne(15),Z()(),K(16,"div",10)(17,"div",8),ne(18,"Basket"),Z(),K(19,"div",11),ne(20),Z()(),K(21,"div",12)(22,"div",8),ne(23,"Village"),Z(),K(24,"div",13),ne(25),Z()(),K(26,"div",14)(27,"div",8),ne(28,"Lessons"),Z(),K(29,"div",15),ne(30),Z()()()(),K(31,"div",16)(32,"div",17)(33,"span",18),ne(34," Forest Sense "),Z(),Mn(35,VA,2,3,"button",19,HA),Z(),K(37,"button",20),Lt("click",function(){zt(t);let r=qe();return Gt(r.state.advanceSeason())}),ne(38," Next Season \u2192 "),Z(),K(39,"button",21),Lt("click",function(){zt(t);let r=qe();return Gt(r.state.toggleJournal())}),ne(40," Field Journal "),Z(),K(41,"button",22),Lt("click",function(){zt(t);let r=qe();return Gt(r.state.toggleSound())}),ne(42),Z()(),Bt(43,zA,8,2,"div",23),Z()}if(n&2){let t,i=e,r=qe();re(6),ht(" Year ",i.year," \xB7 "),re(2),Mt(i.season),re(7),ht("",i.forestVitality,"%"),re(5),Mt(i.villageBasket),re(5),ht("",i.carryingCapacity," kin"),re(5),ht("",r.state.completedQuestCount(),"/3"),re(5),En(r.lenses),re(6),Ni(r.state.soundEnabled()?"text-[#8ce09d]":"text-[#c8d8c5]/75 hover:text-[#f6f1e7]"),Ri("title",r.state.soundEnabled()?"Mute ambient woodland soundscape":"Enable cozy woodland ambience & chimes"),re(),ht(" ",r.state.soundEnabled()?"\u{1F50A} Sound":"\u{1F507} Sound"," "),re(),Ct((t=!r.state.showWelcome()&&r.state.nextLesson())?43:-1,t)}}var nd=class n{state=Ve(Bn);lenses=[{id:"off",label:"Off"},{id:"synergies",label:"Guilds"},{id:"sunlight",label:"Sun"},{id:"nitrogen",label:"Nitrogen"},{id:"moisture",label:"Moisture"}];static \u0275fac=function(t){return new(t||n)};static \u0275cmp=ci({type:n,selectors:[["app-hud-bar"]],decls:1,vars:1,consts:[[1,"pointer-events-none","absolute","top-0","left-0","right-0","z-20","p-3","sm:p-4","flex","flex-wrap","items-start","justify-between","gap-3"],[1,"pointer-events-auto","hud-pill","px-4","py-2.5","flex","flex-wrap","items-center","gap-4"],[1,"font-display","font-bold","text-base","tracking-tight","text-[#f6f1e7]","leading-none"],[1,"font-mono","text-[11px]","text-[#a9d5b2]","mt-1"],[1,"capitalize"],[1,"h-7","w-px","bg-white/15","hidden","sm:block"],[1,"flex","items-center","gap-4","text-xs"],["title","Overall ecological health and guild synergy"],[1,"text-[#c8d8c5]","text-[10px]","uppercase","tracking-wider"],[1,"font-mono","font-medium","text-sm","text-[#8ce09d]"],["title","Food gathered mindfully for the village hearth"],[1,"font-mono","font-medium","text-sm","text-[#f4c97a]"],["title","Villagers sustained in balance by current forest diversity"],[1,"font-mono","font-medium","text-sm","text-[#f6f1e7]"],["title","Elder mentorship lessons completed"],[1,"font-mono","font-medium","text-sm","text-[#9bd4f5]"],[1,"pointer-events-auto","flex","flex-wrap","items-center","gap-2"],["role","group","aria-label","Forest Sense Lenses",1,"hud-pill","p-1","flex","items-center","gap-1"],[1,"px-2","text-[10px]","font-mono","uppercase","tracking-wider","text-[#a9d5b2]","hidden","md:inline"],["type","button",1,"px-2.5","py-1.5","rounded-lg","text-xs","font-medium","transition-colors",3,"class"],["type","button","title","Advance to the next season to watch plants grow and fruit",1,"hud-pill","px-3.5","py-2","text-xs","font-semibold","text-[#f4c97a]","hover:bg-[#2a3f30]","transition-colors","cursor-pointer",3,"click"],["type","button",1,"hud-pill","px-3.5","py-2","text-xs","font-semibold","text-[#f6f1e7]","hover:bg-[#2a3f30]","transition-colors","cursor-pointer",3,"click"],["type","button",1,"hud-pill","px-3","py-2","text-xs","font-semibold","transition-colors","cursor-pointer",3,"click","title"],[1,"w-full","flex","justify-start"],["type","button",1,"px-2.5","py-1.5","rounded-lg","text-xs","font-medium","transition-colors",3,"click"],["type","button","title","Click to walk over to this Elder",1,"pointer-events-auto","hud-pill","px-3","py-1.5","text-[11px]","text-[#f6f1e7]/95","hover:bg-[#273e2e]","transition-colors","flex","items-center","gap-2","max-w-md","text-left","cursor-pointer",3,"click"],[1,"w-4","h-4","rounded-full","bg-[#e6a82e]","text-[#17281d]","font-mono","font-bold","text-[10px]","flex","items-center","justify-center","shrink-0"],[1,"truncate"],[1,"text-[#f4c97a]"]],template:function(t,i){if(t&1&&Bt(0,GA,44,11,"div",0),t&2){let r;Ct((r=i.state.snapshot())?0:-1,r)}},dependencies:[Pn],encapsulation:2})};function WA(n,e){if(n&1&&(K(0,"div",13),Yn(1,"img",14),Z()),n&2){let t=e.$implicit,i=qe(2);re(),Ri("src","assets/cutouts/"+t+".png",Uo)("alt",i.speakerName)}}function jA(n,e){if(n&1&&(K(0,"div",4),Mn(1,WA,2,2,"div",13,R0),Z()),n&2){let t=qe();re(),En(t.portraitIds)}}function $A(n,e){if(n&1&&(K(0,"p"),ne(1),Z()),n&2){let t=e.$implicit;re(),Mt(t)}}function qA(n,e){if(n&1&&(K(0,"div",15)(1,"span",16),ne(2),Z(),ne(3),Z()),n&2){let t=qe();Ni(t.isComplete?"bg-[#e2f2e5] border-[#9fd1aa] text-[#1f512b]":"bg-[#efe6d4] border-[#d6c6a8] text-[#554229]"),re(2),Mt(t.isComplete?"Lesson Complete \u2713 \u2014 ":"Elder Lesson: "),re(),ht(" ",t.questHint," ")}}function XA(n,e){if(n&1&&(K(0,"blockquote",11),ne(1),Z()),n&2){let t=qe();re(),ht(" \u201C",t.wisdomQuote,"\u201D ")}}function YA(n,e){if(n&1){let t=en();K(0,"div",12)(1,"button",17),Lt("click",function(){zt(t);let r=qe(),s=qe();return Gt(s.state.toggleToddlerWalk(r.actionType==="start-walk"))}),ne(2),Z()()}if(n&2){let t=qe();re(2),ht(" ",t.actionLabel," ")}}function ZA(n,e){if(n&1){let t=en();K(0,"div",0)(1,"div",1)(2,"div",2)(3,"div",3),Bt(4,jA,3,0,"div",4),K(5,"div",5)(6,"h2",6),ne(7),Z(),K(8,"p",7),ne(9),Z()()(),K(10,"button",8),Lt("click",function(){zt(t);let r=qe();return Gt(r.state.closePanels())}),ne(11," Close "),Z()(),K(12,"div",9),Mn(13,$A,2,1,"p",null,A0),Z(),Bt(15,qA,4,4,"div",10)(16,XA,2,1,"blockquote",11)(17,YA,3,1,"div",12),Z()()}if(n&2){let t=e;re(4),Ct(t.portraitIds!=null&&t.portraitIds.length?4:-1),re(3),Mt(t.speakerName),re(2),Mt(t.speakerTitle),re(4),En(t.lines),re(2),Ct(t.questHint?15:-1),re(),Ct(t.wisdomQuote?16:-1),re(),Ct(t.actionType==="start-walk"||t.actionType==="end-walk"?17:-1)}}var rd=class n{state=Ve(Bn);static \u0275fac=function(t){return new(t||n)};static \u0275cmp=ci({type:n,selectors:[["app-dialogue-box"]],decls:1,vars:1,consts:[[1,"fixed","inset-x-0","bottom-5","z-30","flex","justify-center","px-4","pointer-events-none"],[1,"pointer-events-auto","parchment-panel","max-w-xl","w-full","p-5","sm:p-6"],[1,"flex","items-start","justify-between","gap-4"],[1,"flex","items-center","gap-3","min-w-0"],[1,"flex","-space-x-2","shrink-0"],[1,"min-w-0"],[1,"font-display","text-xl","font-bold","text-[#22442c]","truncate"],[1,"font-mono","text-xs","text-[#6b5a45]","truncate"],["type","button",1,"text-xs","font-medium","px-2.5","py-1","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-[#2c241b]","transition-colors","shrink-0","cursor-pointer",3,"click"],[1,"mt-3.5","space-y-2.5","text-sm","leading-relaxed","text-[#362c22]"],[1,"mt-4","px-3.5","py-2.5","rounded-xl","text-xs","border",3,"class"],[1,"mt-3","pt-3","border-t","border-[#e0d4be]","italic","text-xs","text-[#5d4f3d]"],[1,"mt-4","flex","justify-end"],[1,"w-12","h-12","sm:w-14","sm:h-14","rounded-2xl","bg-[#efe7d8]","border","border-[#d6c6a8]","p-1","flex","items-center","justify-center","shadow-sm","overflow-hidden"],[1,"w-full","h-full","object-contain",3,"src","alt"],[1,"mt-4","px-3.5","py-2.5","rounded-xl","text-xs","border"],[1,"font-semibold"],["type","button",1,"px-4","py-2","rounded-xl","bg-[#22442c]","text-[#f6f1e7]","text-xs","font-semibold","hover:bg-[#2e5a3b]","transition-colors",3,"click"]],template:function(t,i){if(t&1&&Bt(0,ZA,18,6,"div",0),t&2){let r;Ct((r=i.state.activeDialogue())?0:-1,r)}},dependencies:[Pn],encapsulation:2})};var JA=(n,e)=>e.id,KA=(n,e)=>e.uid,QA=(n,e)=>e.label;function eR(n,e){if(n&1){let t=en();K(0,"button",21),Lt("click",function(){zt(t);let r=qe(),s=qe();return Gt(s.state.foragePlot(r.id))}),ne(1," Honorable Harvest "),Z()}}function tR(n,e){n&1&&(K(0,"p",15),ne(1,"Open soil waiting for its first guild members."),Z())}function nR(n,e){if(n&1&&(K(0,"span",22),Yn(1,"img",23),K(2,"span",24),ne(3),Z(),K(4,"span",25),ne(5),Z()()),n&2){let t=e.$implicit,i=qe(3);re(),Ri("src","assets/cutouts/"+t.speciesId+".png",Uo)("alt",i.speciesMap[t.speciesId].name),re(2),Mt(i.speciesMap[t.speciesId].name),re(2),ht("",t.health,"%")}}function iR(n,e){if(n&1&&(K(0,"div",16),Mn(1,nR,6,4,"span",22,KA),Z()),n&2){let t=qe();re(),En(t.plants)}}function rR(n,e){if(n&1&&(K(0,"p",27),ne(1),Z()),n&2){let t=e.$implicit;re(),ht("\u2022 ",t.label,"")}}function sR(n,e){if(n&1&&(K(0,"div",17)(1,"div",26),ne(2," Active Guild Synergies "),Z(),Mn(3,rR,2,1,"p",27,QA),Z()),n&2){let t=qe(2);re(3),En(t.plotSynergies())}}function oR(n,e){if(n&1){let t=en();Ho(0),K(1,"button",28),Lt("click",function(){let r=zt(t).$implicit,s=qe(),o=qe();return Gt(o.state.plantSpecies(s.id,r.id))}),K(2,"div",29),Yn(3,"img",30),Z(),K(4,"div",31)(5,"div",32)(6,"span",33),ne(7),Z(),K(8,"span",34),ne(9),Z()(),K(10,"p",35),ne(11),Z(),K(12,"p",36),ne(13),Z()()()}if(n&2){let t=e.$implicit,i=qe(),r=qe(),s=r.isPlanted(i,t.id);re(),Ni(s?"bg-[#ebe3d3]/60 border-[#ded3be] opacity-55 cursor-not-allowed":"bg-white/80 border-[#d6c9b2] hover:border-[#3f6a45] hover:bg-white cursor-pointer"),Ri("disabled",s),re(2),Ri("src","assets/cutouts/"+t.id+".png",Uo)("alt",t.name),re(4),Mt(t.name),re(2),Bo(" L",t.layerOrder," \xB7 ",r.layerMeta[t.layer].label," "),re(2),Mt(t.shortTip),re(2),ht(" ",r.getSuitabilityHint(i,t)," ")}}function aR(n,e){if(n&1){let t=en();K(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"p",3),ne(5," Garden Patch "),Z(),K(6,"h2",4),ne(7),Z()(),K(8,"button",5),Lt("click",function(){zt(t);let r=qe();return Gt(r.state.closePanels())}),ne(9," Close "),Z()(),K(10,"div",6)(11,"div",7)(12,"div",8),ne(13,"Sunlight"),Z(),K(14,"div",9),ne(15),Z()(),K(16,"div",7)(17,"div",8),ne(18,"Nitrogen"),Z(),K(19,"div",10),ne(20),Z()(),K(21,"div",7)(22,"div",8),ne(23,"Moisture"),Z(),K(24,"div",11),ne(25),Z()()(),K(26,"div")(27,"div",12)(28,"h3",13),ne(29),Z(),Bt(30,eR,2,0,"button",14),Z(),Bt(31,tR,2,0,"p",15)(32,iR,3,0,"div",16),Z(),Bt(33,sR,5,0,"div",17),K(34,"div")(35,"h3",18),ne(36," Plant a Guild Neighbor "),Z(),K(37,"div",19),Mn(38,oR,14,10,"button",20,JA),Z()()()()}if(n&2){let t=e,i=qe();re(7),Mt(t.label),re(8),ht("",t.sunlight,"%"),re(5),ht("",t.nitrogen,"%"),re(5),ht("",t.moisture,"%"),re(4),ht(" Growing Here (",t.plants.length,") "),re(),Ct(i.hasRipePlants()?30:-1),re(),Ct(t.plants.length===0?31:32),re(2),Ct(i.plotSynergies().length>0?33:-1),re(5),En(i.speciesList)}}var sd=class n{state=Ve(Bn);speciesList=Ba;speciesMap=St;layerMeta=Zu;hasRipePlants=Or(()=>{let e=this.state.selectedPlot(),t=this.state.snapshot()?.season;return!e||!t?!1:e.plants.some(i=>St[i.speciesId].harvestSeasons.includes(t)&&!i.harvestedThisSeason)});plotSynergies=Or(()=>{let e=this.state.selectedPlot(),t=this.state.snapshot();return!e||!t?[]:t.synergies.filter(i=>i.fromPlotId===e.id)});isPlanted(e,t){return e.plants.some(i=>i.speciesId===t)}getSuitabilityHint(e,t){return t.sunPreference==="shade"?e.sunlight<=65?"\u2713 Loves this cool dappled shade!":"Tip: prefers shadier ground under tall trees.":t.nitrogenBoost>0&&e.plants.some(i=>St[i.speciesId].layer==="canopy")?"\u2713 Will feed nitrogen to the canopy tree here!":t.mineralBoost>0&&e.plants.some(i=>St[i.speciesId].layer==="canopy")?"\u2713 Will mine deep minerals for this guild!":t.pollinatorBoost>=20?"\u2713 Summons bees to boost fruit & berry yields.":`Harvests in: ${t.harvestSeasons.join(", ")}`}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=ci({type:n,selectors:[["app-planting-menu"]],decls:1,vars:1,consts:[[1,"fixed","right-4","top-20","bottom-5","z-30","w-[calc(100vw-2rem)]","max-w-sm","pointer-events-none","flex","flex-col","justify-end","sm:justify-start"],[1,"pointer-events-auto","parchment-panel","p-5","max-h-full","overflow-y-auto","flex","flex-col","gap-4"],[1,"flex","items-start","justify-between","gap-2"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#3f6a45]","font-semibold"],[1,"font-display","text-xl","font-bold","text-[#22442c]"],["type","button",1,"text-xs","font-medium","px-2.5","py-1","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-[#2c241b]",3,"click"],[1,"grid","grid-cols-3","gap-2","text-center"],[1,"rounded-xl","bg-[#efe7d8]","p-2","border","border-[#dfd2bc]"],[1,"text-[10px]","font-mono","uppercase","text-[#6b5a45]"],[1,"font-mono","font-semibold","text-sm","text-[#a66d1b]"],[1,"font-mono","font-semibold","text-sm","text-[#2c703c]"],[1,"font-mono","font-semibold","text-sm","text-[#266b8c]"],[1,"flex","items-center","justify-between","mb-2"],[1,"text-xs","font-mono","uppercase","tracking-wider","text-[#5c4e3c]","font-semibold"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#9d3f58]","text-[#f6f1e7]","text-xs","font-semibold","hover:opacity-90","transition-opacity"],[1,"text-xs","text-[#6b5a45]","italic"],[1,"flex","flex-wrap","gap-1.5"],[1,"rounded-xl","bg-[#e3f2e6]","border","border-[#a8d5b3]","p-3","space-y-1"],[1,"text-xs","font-mono","uppercase","tracking-wider","text-[#5c4e3c]","font-semibold","mb-2"],[1,"space-y-2"],["type","button",1,"w-full","text-left","p-2.5","rounded-xl","border","transition-colors","flex","items-start","gap-2.5",3,"disabled","class"],["type","button",1,"px-3","py-1","rounded-lg","bg-[#9d3f58]","text-[#f6f1e7]","text-xs","font-semibold","hover:opacity-90","transition-opacity",3,"click"],[1,"inline-flex","items-center","gap-1.5","px-2","py-1","rounded-lg","bg-white/85","border","border-[#d6c9b2]","text-xs"],[1,"w-5","h-5","object-contain","shrink-0",3,"src","alt"],[1,"font-medium"],[1,"font-mono","text-[10px]","text-[#5c4e3c]"],[1,"text-[10px]","font-mono","uppercase","tracking-wider","text-[#1f512b]","font-semibold"],[1,"text-xs","text-[#244c2d]"],["type","button",1,"w-full","text-left","p-2.5","rounded-xl","border","transition-colors","flex","items-start","gap-2.5",3,"click","disabled"],[1,"w-10","h-10","rounded-lg","bg-[#f3ecde]","border","border-[#dfd2bc]","p-0.5","shrink-0","flex","items-center","justify-center"],[1,"w-full","h-full","object-contain",3,"src","alt"],[1,"min-w-0","flex-1"],[1,"flex","items-center","justify-between","gap-2"],[1,"font-semibold","text-xs","text-[#22442c]"],[1,"font-mono","text-[10px]","px-1.5","py-0.5","rounded","bg-[#efe7d8]","text-[#5c4e3c]","shrink-0"],[1,"text-[11px]","text-[#5d4f3d]","mt-1","leading-snug"],[1,"text-[10px]","font-mono","text-[#3f6a45]","mt-1"]],template:function(t,i){if(t&1&&Bt(0,aR,40,8,"div",0),t&2){let r;Ct((r=i.state.selectedPlot())?0:-1,r)}},dependencies:[Pn],encapsulation:2})};var lR=(n,e)=>e.order,J_=(n,e)=>e.id;function cR(n,e){if(n&1&&(Ho(0),K(1,"div",16)(2,"div",17),ne(3),Z(),K(4,"div",18),ne(5),Z(),K(6,"p",19),ne(7),Z(),K(8,"div",20),ne(9),Z()()),n&2){let t=e.$implicit,i=qe(),r=t.id==="rowan"&&i.quests.rowanGuildComplete||t.id==="maren"&&i.quests.marenHarvestComplete||t.id==="taro"&&i.quests.taroShadeComplete;re(),Ni(r?"bg-[#e3f2e6] border-[#9fd1aa] text-[#1f512b]":"bg-white/75 border-[#d6c9b2] text-[#362c22]"),re(2),Mt(t.name),re(2),Mt(t.questTitle),re(2),Mt(t.questObjective),re(2),ht(" ",r?"\u2713 Completed":"In Progress"," ")}}function uR(n,e){if(n&1&&(K(0,"div")(1,"h3",11),ne(2,"Elder Mentorship"),Z(),K(3,"div",14),Mn(4,cR,10,6,"div",15,J_),Z()()),n&2){let t=qe(2);re(4),En(t.elders)}}function dR(n,e){if(n&1&&(K(0,"div",10)(1,"div",21),ne(2),Z(),K(3,"p",22),ne(4),Z()()),n&2){let t=e.$implicit;re(2),Bo(" Layer ",t.order," \xB7 ",t.label," "),re(2),Mt(t.description)}}function fR(n,e){if(n&1&&(K(0,"div",13)(1,"div",23)(2,"span",24),ne(3),Z(),K(4,"span",25),ne(5),Z()(),K(6,"div",26),ne(7),Z(),K(8,"p",27),ne(9),Z()()),n&2){let t=e.$implicit;re(3),Mt(t.name),re(2),Mt(t.roleLabel),re(2),Mt(t.scientificName),re(2),Mt(t.fieldNote)}}function hR(n,e){if(n&1){let t=en();K(0,"div",0)(1,"div",1)(2,"div",2)(3,"div")(4,"p",3),ne(5," Permaculture Field Journal "),Z(),K(6,"h2",4),ne(7," Notes from the Lost Gardens "),Z()(),K(8,"button",5),Lt("click",function(){zt(t);let r=qe();return Gt(r.state.closePanels())}),ne(9," Close "),Z()(),K(10,"div",6),Bt(11,uR,6,0,"div"),K(12,"div")(13,"h3",7),ne(14," The 7 Layers of a Food Forest "),Z(),K(15,"p",8),ne(16," Instead of flat rows of a single crop, a food forest mimics a natural woodland\u2014stacking edible and helpful plants vertically so sunlight, water, and nutrients are shared. "),Z(),K(17,"div",9),Mn(18,dR,5,3,"div",10,lR),Z()(),K(20,"div")(21,"h3",11),ne(22," Forest Neighbors Almanac "),Z(),K(23,"div",12),Mn(24,fR,10,4,"div",13,J_),Z()()()()()}if(n&2){let t,i=qe();re(11),Ct((t=i.state.snapshot())?11:-1,t),re(7),En(i.layers),re(6),En(i.speciesList)}}var od=class n{state=Ve(Bn);speciesList=Ba;elders=ni;layers=Object.values(Zu).sort((e,t)=>e.order-t.order);static \u0275fac=function(t){return new(t||n)};static \u0275cmp=ci({type:n,selectors:[["app-field-journal"]],decls:1,vars:1,consts:[[1,"fixed","inset-0","z-40","bg-[#121f16]/60","backdrop-blur-sm","flex","items-center","justify-center","p-4"],[1,"parchment-panel","max-w-3xl","w-full","max-h-[85vh]","flex","flex-col","overflow-hidden"],[1,"p-5","sm:p-6","border-b","border-[#dfd2bc]","flex","items-center","justify-between","gap-4"],[1,"font-mono","text-[10px]","uppercase","tracking-widest","text-[#3f6a45]","font-semibold"],[1,"font-display","text-2xl","font-bold","text-[#22442c]"],["type","button",1,"px-3","py-1.5","rounded-lg","bg-[#e8dfce]","hover:bg-[#dcd0ba]","text-xs","font-semibold","text-[#2c241b]",3,"click"],[1,"p-5","sm:p-6","overflow-y-auto","space-y-6"],[1,"font-display","text-lg","font-bold","text-[#22442c]","mb-2"],[1,"text-xs","text-[#5d4f3d]","mb-3"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-2.5"],[1,"rounded-xl","bg-[#efe7d8]","border","border-[#dfd2bc]","p-3"],[1,"font-display","text-lg","font-bold","text-[#22442c]","mb-3"],[1,"grid","grid-cols-1","sm:grid-cols-2","gap-3"],[1,"rounded-xl","bg-white/80","border","border-[#d6c9b2]","p-3.5"],[1,"grid","grid-cols-1","sm:grid-cols-3","gap-3"],[1,"rounded-xl","p-3.5","border","text-xs",3,"class"],[1,"rounded-xl","p-3.5","border","text-xs"],[1,"font-semibold","text-sm"],[1,"font-mono","text-[10px]","opacity-80","mb-1.5"],[1,"leading-snug"],[1,"mt-2","font-mono","text-[10px]","font-semibold"],[1,"font-mono","text-[11px]","font-semibold","text-[#22442c]"],[1,"text-xs","text-[#4f4334]","mt-1"],[1,"flex","items-center","justify-between","gap-2"],[1,"font-display","font-bold","text-sm","text-[#22442c]"],[1,"font-mono","text-[10px]","text-[#3f6a45]"],[1,"italic","text-[11px]","text-[#7a6852]"],[1,"text-xs","text-[#362c22]","mt-2","leading-relaxed"]],template:function(t,i){t&1&&Bt(0,hR,26,1,"div",0),t&2&&Ct(i.state.journalOpen()?0:-1)},dependencies:[Pn],encapsulation:2})};var pR=["canvasHost"];function mR(n,e){n&1&&(K(0,"div",3)(1,"div",8),ne(2),Z()()),n&2&&(re(2),ht(" ",e," "))}function gR(n,e){n&1&&(K(0,"div",4)(1,"div",9)(2,"span",10),ne(3," Forest Walk "),Z(),ne(4),Z()()),n&2&&(re(4),ht(" ",e," "))}function yR(n,e){if(n&1){let t=en();K(0,"div",5)(1,"button",11),Lt("click",function(){zt(t);let r=qe();return Gt(r.state.triggerNearby())}),K(2,"span",12),ne(3,"E"),Z(),K(4,"span"),ne(5),Z()()()}n&2&&(re(5),Mt(e.label))}function vR(n,e){n&1&&(K(0,"div",6)(1,"div",13),ne(2," WASD / Click to walk \xB7 E to interact \xB7 Tab for Forest Sense \xB7 Scroll to zoom "),Z()())}function _R(n,e){if(n&1){let t=en();K(0,"div",7)(1,"div",14)(2,"p",15),ne(3," Living Food Forest Storybook "),Z(),K(4,"h1",16),ne(5,"Lost Gardens"),Z(),K(6,"p",17),ne(7," Wander a hand-painted forest village, learn permaculture guilds from the three Elders, toggle Forest Sense to see how roots and canopies cooperate, and lead Pip & Milo on a foraging walk. "),Z(),K(8,"div",18)(9,"div",19)(10,"strong",20),ne(11,"Move"),Z(),ne(12," WASD or Click ground "),Z(),K(13,"div",19)(14,"strong",20),ne(15,"Interact"),Z(),ne(16," Press E or click Elders/Plots "),Z(),K(17,"div",19)(18,"strong",20),ne(19,"Forest Sense"),Z(),ne(20," Press Tab to see guilds "),Z()(),K(21,"div",21)(22,"button",22),Lt("click",function(){zt(t);let r=qe();return Gt(r.state.dismissWelcome())}),ne(23," Enter the Glade "),Z()()()()}}var ad=class n{canvasHost;state=Ve(Bn);ngAfterViewInit(){this.state.mountEngine(this.canvasHost.nativeElement)}ngOnDestroy(){this.state.destroyEngine()}onKeyDown(e){e.key==="Tab"?(e.preventDefault(),this.state.cycleForestSense()):e.key==="Escape"&&this.state.closePanels()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=ci({type:n,selectors:[["app-root"]],viewQuery:function(t,i){if(t&1&&N0(pR,7),t&2){let r;P0(r=L0())&&(i.canvasHost=r.first)}},hostBindings:function(t,i){t&1&&Lt("keydown",function(s){return i.onKeyDown(s)},!1,jy)},decls:12,vars:5,consts:[["canvasHost",""],[1,"relative","w-screen","h-[100dvh]","overflow-hidden","bg-[#d8e6d8]"],[1,"w-full","h-full"],[1,"absolute","top-20","left-1/2","-translate-x-1/2","z-30","pointer-events-none","px-4"],[1,"fixed","left-4","bottom-20","z-20","max-w-sm","pointer-events-none"],[1,"fixed","bottom-6","left-1/2","-translate-x-1/2","z-20"],[1,"fixed","bottom-4","left-4","z-10","hidden","md:block","pointer-events-none"],[1,"fixed","inset-0","z-40","bg-[#112117]/55","backdrop-blur-sm","flex","items-center","justify-center","p-4"],[1,"hud-pill","px-4","py-2","text-xs","sm:text-sm","font-medium","text-[#f6f1e7]","text-center"],[1,"parchment-panel","px-4","py-2.5","text-xs","text-[#2c241b]"],[1,"font-mono","text-[10px]","uppercase","tracking-wider","text-[#9d3f58]","font-semibold","block","mb-0.5"],["type","button",1,"hud-pill","px-5","py-2.5","text-sm","font-semibold","text-[#f6f1e7]","hover:bg-[#2a4232]","transition-colors","flex","items-center","gap-2.5","cursor-pointer",3,"click"],[1,"font-mono","text-xs","px-1.5","py-0.5","rounded","bg-[#6ac9a2]","text-[#102418]"],[1,"hud-pill","px-3","py-1.5","font-mono","text-[11px]","text-[#d5e3d3]/85"],[1,"parchment-panel","max-w-lg","w-full","p-7","sm:p-8","text-center","space-y-4"],[1,"font-mono","text-xs","uppercase","tracking-[0.2em]","text-[#3f6a45]","font-semibold"],[1,"font-display","text-3xl","font-bold","text-[#22442c]"],[1,"text-sm","text-[#4a3e30]","leading-relaxed"],[1,"grid","grid-cols-3","gap-2","pt-2","text-left","text-[11px]","font-mono","text-[#4f4334]"],[1,"rounded-xl","bg-[#efe7d8]","p-2.5","border","border-[#dfd2bc]"],[1,"block","text-[#22442c]"],[1,"pt-3"],["type","button",1,"px-7","py-3","rounded-xl","bg-[#22442c]","text-[#f6f1e7]","font-semibold","text-sm","hover:bg-[#2f5b3c]","transition-colors","shadow-md","cursor-pointer",3,"click"]],template:function(t,i){if(t&1&&(K(0,"div",1),Yn(1,"div",2,0)(3,"app-hud-bar"),Bt(4,mR,3,1,"div",3)(5,gR,5,1,"div",4)(6,yR,6,1,"div",5)(7,vR,3,0,"div",6),Yn(8,"app-dialogue-box")(9,"app-planting-menu")(10,"app-field-journal"),Bt(11,_R,24,0,"div",7),Z()),t&2){let r,s,o;re(4),Ct((r=i.state.feedbackBanner())?4:-1,r),re(),Ct((s=((s=i.state.snapshot())==null?null:s.toddlerWalkActive)&&((s=i.state.snapshot())==null?null:s.toddlerChatter))?5:-1,s),re(),Ct((o=!i.state.showWelcome()&&!i.state.activeDialogue()&&!i.state.selectedPlot()&&!i.state.journalOpen()&&((o=i.state.snapshot())==null?null:o.nearbyTarget))?6:-1,o),re(),Ct(i.state.showWelcome()?-1:7),re(4),Ct(i.state.showWelcome()?11:-1)}},dependencies:[Pn,nd,rd,sd,od],encapsulation:2})};Hh(ad,{providers:[k0()]}).catch(n=>console.error(n));
