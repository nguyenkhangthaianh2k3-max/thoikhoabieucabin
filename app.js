(()=>{"use strict";var HL=Object.create;var ir=Object.defineProperty;var zL=Object.getOwnPropertyDescriptor;var NL=Object.getOwnPropertyNames;var FL=Object.getPrototypeOf,GL=Object.prototype.hasOwnProperty;var ke=(a,e)=>()=>(e||a((e={exports:{}}).exports,e),e.exports);var _L=(a,e,t,l)=>{if(e&&typeof e=="object"||typeof e=="function")for(let u of NL(e))!GL.call(a,u)&&u!==t&&ir(a,u,{get:()=>e[u],enumerable:!(l=zL(e,u))||l.enumerable});return a};var ye=(a,e,t)=>(t=a!=null?HL(FL(a)):{},_L(e||!a||!a.__esModule?ir(t,"default",{value:a,enumerable:!0}):t,a));var xr=ke(da=>{"use strict";function en(a,e){var t=a.length;a.push(e);a:for(;0<t;){var l=t-1>>>1,u=a[l];if(0<eo(u,e))a[l]=e,a[t]=u,t=l;else break a}}function we(a){return a.length===0?null:a[0]}function lo(a){if(a.length===0)return null;var e=a[0],t=a.pop();if(t!==e){a[0]=t;a:for(var l=0,u=a.length,f=u>>>1;l<f;){var o=2*(l+1)-1,d=a[o],s=o+1,i=a[s];if(0>eo(d,t))s<u&&0>eo(i,d)?(a[l]=i,a[s]=t,l=s):(a[l]=d,a[o]=t,l=o);else if(s<u&&0>eo(i,t))a[l]=i,a[s]=t,l=s;else break a}}return e}function eo(a,e){var t=a.sortIndex-e.sortIndex;return t!==0?t:a.id-e.id}da.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(rr=performance,da.unstable_now=function(){return rr.now()}):(Wd=Date,cr=Wd.now(),da.unstable_now=function(){return Wd.now()-cr});var rr,Wd,cr,Pe=[],Ct=[],PL=1,oe=null,Ua=3,tn=!1,qu=!1,Uu=!1,ln=!1,hr=typeof setTimeout=="function"?setTimeout:null,Lr=typeof clearTimeout=="function"?clearTimeout:null,mr=typeof setImmediate<"u"?setImmediate:null;function to(a){for(var e=we(Ct);e!==null;){if(e.callback===null)lo(Ct);else if(e.startTime<=a)lo(Ct),e.sortIndex=e.expirationTime,en(Pe,e);else break;e=we(Ct)}}function un(a){if(Uu=!1,to(a),!qu)if(we(Pe)!==null)qu=!0,kl||(kl=!0,Bl());else{var e=we(Ct);e!==null&&fn(un,e.startTime-a)}}var kl=!1,Eu=-1,gr=5,Sr=-1;function Cr(){return ln?!0:!(da.unstable_now()-Sr<gr)}function $d(){if(ln=!1,kl){var a=da.unstable_now();Sr=a;var e=!0;try{a:{qu=!1,Uu&&(Uu=!1,Lr(Eu),Eu=-1),tn=!0;var t=Ua;try{e:{for(to(a),oe=we(Pe);oe!==null&&!(oe.expirationTime>a&&Cr());){var l=oe.callback;if(typeof l=="function"){oe.callback=null,Ua=oe.priorityLevel;var u=l(oe.expirationTime<=a);if(a=da.unstable_now(),typeof u=="function"){oe.callback=u,to(a),e=!0;break e}oe===we(Pe)&&lo(Pe),to(a)}else lo(Pe);oe=we(Pe)}if(oe!==null)e=!0;else{var f=we(Ct);f!==null&&fn(un,f.startTime-a),e=!1}}break a}finally{oe=null,Ua=t,tn=!1}e=void 0}}finally{e?Bl():kl=!1}}}var Bl;typeof mr=="function"?Bl=function(){mr($d)}:typeof MessageChannel<"u"?(an=new MessageChannel,pr=an.port2,an.port1.onmessage=$d,Bl=function(){pr.postMessage(null)}):Bl=function(){hr($d,0)};var an,pr;function fn(a,e){Eu=hr(function(){a(da.unstable_now())},e)}da.unstable_IdlePriority=5;da.unstable_ImmediatePriority=1;da.unstable_LowPriority=4;da.unstable_NormalPriority=3;da.unstable_Profiling=null;da.unstable_UserBlockingPriority=2;da.unstable_cancelCallback=function(a){a.callback=null};da.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):gr=0<a?Math.floor(1e3/a):5};da.unstable_getCurrentPriorityLevel=function(){return Ua};da.unstable_next=function(a){switch(Ua){case 1:case 2:case 3:var e=3;break;default:e=Ua}var t=Ua;Ua=e;try{return a()}finally{Ua=t}};da.unstable_requestPaint=function(){ln=!0};da.unstable_runWithPriority=function(a,e){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var t=Ua;Ua=a;try{return e()}finally{Ua=t}};da.unstable_scheduleCallback=function(a,e,t){var l=da.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?l+t:l):t=l,a){case 1:var u=-1;break;case 2:u=250;break;case 5:u=1073741823;break;case 4:u=1e4;break;default:u=5e3}return u=t+u,a={id:PL++,callback:e,priorityLevel:a,startTime:t,expirationTime:u,sortIndex:-1},t>l?(a.sortIndex=t,en(Ct,a),we(Pe)===null&&a===we(Ct)&&(Uu?(Lr(Eu),Eu=-1):Uu=!0,fn(un,t-l))):(a.sortIndex=u,en(Pe,a),qu||tn||(qu=!0,kl||(kl=!0,Bl()))),a};da.unstable_shouldYield=Cr;da.unstable_wrapCallback=function(a){var e=Ua;return function(){var t=Ua;Ua=e;try{return a.apply(this,arguments)}finally{Ua=t}}}});var yr=ke((sx,Ir)=>{"use strict";Ir.exports=xr()});var Or=ke(U=>{"use strict";var nn=Symbol.for("react.transitional.element"),XL=Symbol.for("react.portal"),VL=Symbol.for("react.fragment"),ZL=Symbol.for("react.strict_mode"),YL=Symbol.for("react.profiler"),QL=Symbol.for("react.consumer"),KL=Symbol.for("react.context"),jL=Symbol.for("react.forward_ref"),JL=Symbol.for("react.suspense"),WL=Symbol.for("react.memo"),Dr=Symbol.for("react.lazy"),$L=Symbol.for("react.activity"),vr=Symbol.iterator;function ag(a){return a===null||typeof a!="object"?null:(a=vr&&a[vr]||a["@@iterator"],typeof a=="function"?a:null)}var Tr={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Br=Object.assign,kr={};function Rl(a,e,t){this.props=a,this.context=e,this.refs=kr,this.updater=t||Tr}Rl.prototype.isReactComponent={};Rl.prototype.setState=function(a,e){if(typeof a!="object"&&typeof a!="function"&&a!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,e,"setState")};Rl.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function wr(){}wr.prototype=Rl.prototype;function sn(a,e,t){this.props=a,this.context=e,this.refs=kr,this.updater=t||Tr}var rn=sn.prototype=new wr;rn.constructor=sn;Br(rn,Rl.prototype);rn.isPureReactComponent=!0;var br=Array.isArray;function dn(){}var la={H:null,A:null,T:null,S:null},Rr=Object.prototype.hasOwnProperty;function cn(a,e,t){var l=t.ref;return{$$typeof:nn,type:a,key:e,ref:l!==void 0?l:null,props:t}}function eg(a,e){return cn(a.type,e,a.props)}function mn(a){return typeof a=="object"&&a!==null&&a.$$typeof===nn}function tg(a){var e={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(t){return e[t]})}var Ar=/\/+/g;function on(a,e){return typeof a=="object"&&a!==null&&a.key!=null?tg(""+a.key):e.toString(36)}function lg(a){switch(a.status){case"fulfilled":return a.value;case"rejected":throw a.reason;default:switch(typeof a.status=="string"?a.then(dn,dn):(a.status="pending",a.then(function(e){a.status==="pending"&&(a.status="fulfilled",a.value=e)},function(e){a.status==="pending"&&(a.status="rejected",a.reason=e)})),a.status){case"fulfilled":return a.value;case"rejected":throw a.reason}}throw a}function wl(a,e,t,l,u){var f=typeof a;(f==="undefined"||f==="boolean")&&(a=null);var o=!1;if(a===null)o=!0;else switch(f){case"bigint":case"string":case"number":o=!0;break;case"object":switch(a.$$typeof){case nn:case XL:o=!0;break;case Dr:return o=a._init,wl(o(a._payload),e,t,l,u)}}if(o)return u=u(a),o=l===""?"."+on(a,0):l,br(u)?(t="",o!=null&&(t=o.replace(Ar,"$&/")+"/"),wl(u,e,t,"",function(i){return i})):u!=null&&(mn(u)&&(u=eg(u,t+(u.key==null||a&&a.key===u.key?"":(""+u.key).replace(Ar,"$&/")+"/")+o)),e.push(u)),1;o=0;var d=l===""?".":l+":";if(br(a))for(var s=0;s<a.length;s++)l=a[s],f=d+on(l,s),o+=wl(l,e,t,f,u);else if(s=ag(a),typeof s=="function")for(a=s.call(a),s=0;!(l=a.next()).done;)l=l.value,f=d+on(l,s++),o+=wl(l,e,t,f,u);else if(f==="object"){if(typeof a.then=="function")return wl(lg(a),e,t,l,u);throw e=String(a),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return o}function uo(a,e,t){if(a==null)return a;var l=[],u=0;return wl(a,l,"","",function(f){return e.call(t,f,u++)}),l}function ug(a){if(a._status===-1){var e=a._result;e=e(),e.then(function(t){(a._status===0||a._status===-1)&&(a._status=1,a._result=t)},function(t){(a._status===0||a._status===-1)&&(a._status=2,a._result=t)}),a._status===-1&&(a._status=0,a._result=e)}if(a._status===1)return a._result.default;throw a._result}var Mr=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},fg={map:uo,forEach:function(a,e,t){uo(a,function(){e.apply(this,arguments)},t)},count:function(a){var e=0;return uo(a,function(){e++}),e},toArray:function(a){return uo(a,function(e){return e})||[]},only:function(a){if(!mn(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};U.Activity=$L;U.Children=fg;U.Component=Rl;U.Fragment=VL;U.Profiler=YL;U.PureComponent=sn;U.StrictMode=ZL;U.Suspense=JL;U.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=la;U.__COMPILER_RUNTIME={__proto__:null,c:function(a){return la.H.useMemoCache(a)}};U.cache=function(a){return function(){return a.apply(null,arguments)}};U.cacheSignal=function(){return null};U.cloneElement=function(a,e,t){if(a==null)throw Error("The argument must be a React element, but you passed "+a+".");var l=Br({},a.props),u=a.key;if(e!=null)for(f in e.key!==void 0&&(u=""+e.key),e)!Rr.call(e,f)||f==="key"||f==="__self"||f==="__source"||f==="ref"&&e.ref===void 0||(l[f]=e[f]);var f=arguments.length-2;if(f===1)l.children=t;else if(1<f){for(var o=Array(f),d=0;d<f;d++)o[d]=arguments[d+2];l.children=o}return cn(a.type,u,l)};U.createContext=function(a){return a={$$typeof:KL,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null},a.Provider=a,a.Consumer={$$typeof:QL,_context:a},a};U.createElement=function(a,e,t){var l,u={},f=null;if(e!=null)for(l in e.key!==void 0&&(f=""+e.key),e)Rr.call(e,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(u[l]=e[l]);var o=arguments.length-2;if(o===1)u.children=t;else if(1<o){for(var d=Array(o),s=0;s<o;s++)d[s]=arguments[s+2];u.children=d}if(a&&a.defaultProps)for(l in o=a.defaultProps,o)u[l]===void 0&&(u[l]=o[l]);return cn(a,f,u)};U.createRef=function(){return{current:null}};U.forwardRef=function(a){return{$$typeof:jL,render:a}};U.isValidElement=mn;U.lazy=function(a){return{$$typeof:Dr,_payload:{_status:-1,_result:a},_init:ug}};U.memo=function(a,e){return{$$typeof:WL,type:a,compare:e===void 0?null:e}};U.startTransition=function(a){var e=la.T,t={};la.T=t;try{var l=a(),u=la.S;u!==null&&u(t,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(dn,Mr)}catch(f){Mr(f)}finally{e!==null&&t.types!==null&&(e.types=t.types),la.T=e}};U.unstable_useCacheRefresh=function(){return la.H.useCacheRefresh()};U.use=function(a){return la.H.use(a)};U.useActionState=function(a,e,t){return la.H.useActionState(a,e,t)};U.useCallback=function(a,e){return la.H.useCallback(a,e)};U.useContext=function(a){return la.H.useContext(a)};U.useDebugValue=function(){};U.useDeferredValue=function(a,e){return la.H.useDeferredValue(a,e)};U.useEffect=function(a,e){return la.H.useEffect(a,e)};U.useEffectEvent=function(a){return la.H.useEffectEvent(a)};U.useId=function(){return la.H.useId()};U.useImperativeHandle=function(a,e,t){return la.H.useImperativeHandle(a,e,t)};U.useInsertionEffect=function(a,e){return la.H.useInsertionEffect(a,e)};U.useLayoutEffect=function(a,e){return la.H.useLayoutEffect(a,e)};U.useMemo=function(a,e){return la.H.useMemo(a,e)};U.useOptimistic=function(a,e){return la.H.useOptimistic(a,e)};U.useReducer=function(a,e,t){return la.H.useReducer(a,e,t)};U.useRef=function(a){return la.H.useRef(a)};U.useState=function(a){return la.H.useState(a)};U.useSyncExternalStore=function(a,e,t){return la.H.useSyncExternalStore(a,e,t)};U.useTransition=function(){return la.H.useTransition()};U.version="19.2.6"});var Xe=ke((rx,qr)=>{"use strict";qr.exports=Or()});var Er=ke(Ha=>{"use strict";var og=Xe();function Ur(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function xt(){}var Ea={d:{f:xt,r:function(){throw Error(Ur(522))},D:xt,C:xt,L:xt,m:xt,X:xt,S:xt,M:xt},p:0,findDOMNode:null},dg=Symbol.for("react.portal");function ng(a,e,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:dg,key:l==null?null:""+l,children:a,containerInfo:e,implementation:t}}var Hu=og.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function fo(a,e){if(a==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ha.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ea;Ha.createPortal=function(a,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Ur(299));return ng(a,e,null,t)};Ha.flushSync=function(a){var e=Hu.T,t=Ea.p;try{if(Hu.T=null,Ea.p=2,a)return a()}finally{Hu.T=e,Ea.p=t,Ea.d.f()}};Ha.preconnect=function(a,e){typeof a=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ea.d.C(a,e))};Ha.prefetchDNS=function(a){typeof a=="string"&&Ea.d.D(a)};Ha.preinit=function(a,e){if(typeof a=="string"&&e&&typeof e.as=="string"){var t=e.as,l=fo(t,e.crossOrigin),u=typeof e.integrity=="string"?e.integrity:void 0,f=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;t==="style"?Ea.d.S(a,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:l,integrity:u,fetchPriority:f}):t==="script"&&Ea.d.X(a,{crossOrigin:l,integrity:u,fetchPriority:f,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ha.preinitModule=function(a,e){if(typeof a=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var t=fo(e.as,e.crossOrigin);Ea.d.M(a,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Ea.d.M(a)};Ha.preload=function(a,e){if(typeof a=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var t=e.as,l=fo(t,e.crossOrigin);Ea.d.L(a,t,{crossOrigin:l,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ha.preloadModule=function(a,e){if(typeof a=="string")if(e){var t=fo(e.as,e.crossOrigin);Ea.d.m(a,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Ea.d.m(a)};Ha.requestFormReset=function(a){Ea.d.r(a)};Ha.unstable_batchedUpdates=function(a,e){return a(e)};Ha.useFormState=function(a,e,t){return Hu.H.useFormState(a,e,t)};Ha.useFormStatus=function(){return Hu.H.useHostTransitionStatus()};Ha.version="19.2.6"});var Nr=ke((mx,zr)=>{"use strict";function Hr(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hr)}catch(a){console.error(a)}}Hr(),zr.exports=Er()});var Jh=ke(wd=>{"use strict";var ya=yr(),rm=Xe(),sg=Nr();function I(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function cm(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function bf(a){var e=a,t=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;while(a)}return e.tag===3?t:null}function mm(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function pm(a){if(a.tag===31){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function Fr(a){if(bf(a)!==a)throw Error(I(188))}function ig(a){var e=a.alternate;if(!e){if(e=bf(a),e===null)throw Error(I(188));return e!==a?null:a}for(var t=a,l=e;;){var u=t.return;if(u===null)break;var f=u.alternate;if(f===null){if(l=u.return,l!==null){t=l;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===t)return Fr(u),a;if(f===l)return Fr(u),e;f=f.sibling}throw Error(I(188))}if(t.return!==l.return)t=u,l=f;else{for(var o=!1,d=u.child;d;){if(d===t){o=!0,t=u,l=f;break}if(d===l){o=!0,l=u,t=f;break}d=d.sibling}if(!o){for(d=f.child;d;){if(d===t){o=!0,t=f,l=u;break}if(d===l){o=!0,l=f,t=u;break}d=d.sibling}if(!o)throw Error(I(189))}}if(t.alternate!==l)throw Error(I(190))}if(t.tag!==3)throw Error(I(188));return t.stateNode.current===t?a:e}function hm(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=hm(a),e!==null)return e;a=a.sibling}return null}var oa=Object.assign,rg=Symbol.for("react.element"),oo=Symbol.for("react.transitional.element"),Vu=Symbol.for("react.portal"),zl=Symbol.for("react.fragment"),Lm=Symbol.for("react.strict_mode"),Yn=Symbol.for("react.profiler"),gm=Symbol.for("react.consumer"),We=Symbol.for("react.context"),_s=Symbol.for("react.forward_ref"),Qn=Symbol.for("react.suspense"),Kn=Symbol.for("react.suspense_list"),Ps=Symbol.for("react.memo"),It=Symbol.for("react.lazy"),jn=Symbol.for("react.activity"),cg=Symbol.for("react.memo_cache_sentinel"),Gr=Symbol.iterator;function zu(a){return a===null||typeof a!="object"?null:(a=Gr&&a[Gr]||a["@@iterator"],typeof a=="function"?a:null)}var mg=Symbol.for("react.client.reference");function Jn(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===mg?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case zl:return"Fragment";case Yn:return"Profiler";case Lm:return"StrictMode";case Qn:return"Suspense";case Kn:return"SuspenseList";case jn:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case Vu:return"Portal";case We:return a.displayName||"Context";case gm:return(a._context.displayName||"Context")+".Consumer";case _s:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case Ps:return e=a.displayName||null,e!==null?e:Jn(a.type)||"Memo";case It:e=a._payload,a=a._init;try{return Jn(a(e))}catch{}}return null}var Zu=Array.isArray,O=rm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V=sg.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ll={pending:!1,data:null,method:null,action:null},Wn=[],Nl=-1;function Ee(a){return{current:a}}function Aa(a){0>Nl||(a.current=Wn[Nl],Wn[Nl]=null,Nl--)}function ea(a,e){Nl++,Wn[Nl]=a.current,a.current=e}var Ue=Ee(null),sf=Ee(null),Rt=Ee(null),Fo=Ee(null);function Go(a,e){switch(ea(Rt,e),ea(sf,a),ea(Ue,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?Qc(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=Qc(e),a=Hh(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}Aa(Ue),ea(Ue,a)}function lu(){Aa(Ue),Aa(sf),Aa(Rt)}function $n(a){a.memoizedState!==null&&ea(Fo,a);var e=Ue.current,t=Hh(e,a.type);e!==t&&(ea(sf,a),ea(Ue,t))}function _o(a){sf.current===a&&(Aa(Ue),Aa(sf)),Fo.current===a&&(Aa(Fo),If._currentValue=ll)}var pn,_r;function $t(a){if(pn===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);pn=e&&e[1]||"",_r=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+pn+a+_r}var hn=!1;function Ln(a,e){if(!a||hn)return"";hn=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var S=function(){throw Error()};if(Object.defineProperty(S.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(S,[])}catch(L){var m=L}Reflect.construct(a,[],S)}else{try{S.call()}catch(L){m=L}a.call(S.prototype)}}else{try{throw Error()}catch(L){m=L}(S=a())&&typeof S.catch=="function"&&S.catch(function(){})}}catch(L){if(L&&m&&typeof L.stack=="string")return[L.stack,m.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=l.DetermineComponentFrameRoot(),o=f[0],d=f[1];if(o&&d){var s=o.split(`
`),i=d.split(`
`);for(u=l=0;l<s.length&&!s[l].includes("DetermineComponentFrameRoot");)l++;for(;u<i.length&&!i[u].includes("DetermineComponentFrameRoot");)u++;if(l===s.length||u===i.length)for(l=s.length-1,u=i.length-1;1<=l&&0<=u&&s[l]!==i[u];)u--;for(;1<=l&&0<=u;l--,u--)if(s[l]!==i[u]){if(l!==1||u!==1)do if(l--,u--,0>u||s[l]!==i[u]){var g=`
`+s[l].replace(" at new "," at ");return a.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",a.displayName)),g}while(1<=l&&0<=u);break}}}finally{hn=!1,Error.prepareStackTrace=t}return(t=a?a.displayName||a.name:"")?$t(t):""}function pg(a,e){switch(a.tag){case 26:case 27:case 5:return $t(a.type);case 16:return $t("Lazy");case 13:return a.child!==e&&e!==null?$t("Suspense Fallback"):$t("Suspense");case 19:return $t("SuspenseList");case 0:case 15:return Ln(a.type,!1);case 11:return Ln(a.type.render,!1);case 1:return Ln(a.type,!0);case 31:return $t("Activity");default:return""}}function Pr(a){try{var e="",t=null;do e+=pg(a,t),t=a,a=a.return;while(a);return e}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var as=Object.prototype.hasOwnProperty,Xs=ya.unstable_scheduleCallback,gn=ya.unstable_cancelCallback,hg=ya.unstable_shouldYield,Lg=ya.unstable_requestPaint,Wa=ya.unstable_now,gg=ya.unstable_getCurrentPriorityLevel,Sm=ya.unstable_ImmediatePriority,Cm=ya.unstable_UserBlockingPriority,Po=ya.unstable_NormalPriority,Sg=ya.unstable_LowPriority,xm=ya.unstable_IdlePriority,Cg=ya.log,xg=ya.unstable_setDisableYieldValue,Af=null,$a=null;function Dt(a){if(typeof Cg=="function"&&xg(a),$a&&typeof $a.setStrictMode=="function")try{$a.setStrictMode(Af,a)}catch{}}var ae=Math.clz32?Math.clz32:vg,Ig=Math.log,yg=Math.LN2;function vg(a){return a>>>=0,a===0?32:31-(Ig(a)/yg|0)|0}var no=256,so=262144,io=4194304;function al(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return a&261888;case 262144:case 524288:case 1048576:case 2097152:return a&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function hd(a,e,t){var l=a.pendingLanes;if(l===0)return 0;var u=0,f=a.suspendedLanes,o=a.pingedLanes;a=a.warmLanes;var d=l&134217727;return d!==0?(l=d&~f,l!==0?u=al(l):(o&=d,o!==0?u=al(o):t||(t=d&~a,t!==0&&(u=al(t))))):(d=l&~f,d!==0?u=al(d):o!==0?u=al(o):t||(t=l&~a,t!==0&&(u=al(t)))),u===0?0:e!==0&&e!==u&&(e&f)===0&&(f=u&-u,t=e&-e,f>=t||f===32&&(t&4194048)!==0)?e:u}function Mf(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function bg(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Im(){var a=io;return io<<=1,(io&62914560)===0&&(io=4194304),a}function Sn(a){for(var e=[],t=0;31>t;t++)e.push(a);return e}function Df(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Ag(a,e,t,l,u,f){var o=a.pendingLanes;a.pendingLanes=t,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=t,a.entangledLanes&=t,a.errorRecoveryDisabledLanes&=t,a.shellSuspendCounter=0;var d=a.entanglements,s=a.expirationTimes,i=a.hiddenUpdates;for(t=o&~t;0<t;){var g=31-ae(t),S=1<<g;d[g]=0,s[g]=-1;var m=i[g];if(m!==null)for(i[g]=null,g=0;g<m.length;g++){var L=m[g];L!==null&&(L.lane&=-536870913)}t&=~S}l!==0&&ym(a,l,0),f!==0&&u===0&&a.tag!==0&&(a.suspendedLanes|=f&~(o&~e))}function ym(a,e,t){a.pendingLanes|=e,a.suspendedLanes&=~e;var l=31-ae(e);a.entangledLanes|=e,a.entanglements[l]=a.entanglements[l]|1073741824|t&261930}function vm(a,e){var t=a.entangledLanes|=e;for(a=a.entanglements;t;){var l=31-ae(t),u=1<<l;u&e|a[l]&e&&(a[l]|=e),t&=~u}}function bm(a,e){var t=e&-e;return t=(t&42)!==0?1:Vs(t),(t&(a.suspendedLanes|e))!==0?0:t}function Vs(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Zs(a){return a&=-a,2<a?8<a?(a&134217727)!==0?32:268435456:8:2}function Am(){var a=V.p;return a!==0?a:(a=window.event,a===void 0?32:Qh(a.type))}function Xr(a,e){var t=V.p;try{return V.p=a,e()}finally{V.p=t}}var Vt=Math.random().toString(36).slice(2),Ba="__reactFiber$"+Vt,Va="__reactProps$"+Vt,pu="__reactContainer$"+Vt,es="__reactEvents$"+Vt,Mg="__reactListeners$"+Vt,Dg="__reactHandles$"+Vt,Vr="__reactResources$"+Vt,Tf="__reactMarker$"+Vt;function Ys(a){delete a[Ba],delete a[Va],delete a[es],delete a[Mg],delete a[Dg]}function Fl(a){var e=a[Ba];if(e)return e;for(var t=a.parentNode;t;){if(e=t[pu]||t[Ba]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(a=$c(a);a!==null;){if(t=a[Ba])return t;a=$c(a)}return e}a=t,t=a.parentNode}return null}function hu(a){if(a=a[Ba]||a[pu]){var e=a.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return a}return null}function Yu(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(I(33))}function jl(a){var e=a[Vr];return e||(e=a[Vr]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function ba(a){a[Tf]=!0}var Mm=new Set,Dm={};function ml(a,e){uu(a,e),uu(a+"Capture",e)}function uu(a,e){for(Dm[a]=e,a=0;a<e.length;a++)Mm.add(e[a])}var Tg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Zr={},Yr={};function Bg(a){return as.call(Yr,a)?!0:as.call(Zr,a)?!1:Tg.test(a)?Yr[a]=!0:(Zr[a]=!0,!1)}function Ao(a,e,t){if(Bg(e))if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+t)}}function ro(a,e,t){if(t===null)a.removeAttribute(e);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+t)}}function Ve(a,e,t,l){if(l===null)a.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(t);return}a.setAttributeNS(e,t,""+l)}}function ne(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function Tm(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function kg(a,e,t){var l=Object.getOwnPropertyDescriptor(a.constructor.prototype,e);if(!a.hasOwnProperty(e)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,f=l.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return u.call(this)},set:function(o){t=""+o,f.call(this,o)}}),Object.defineProperty(a,e,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(o){t=""+o},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function ts(a){if(!a._valueTracker){var e=Tm(a)?"checked":"value";a._valueTracker=kg(a,e,""+a[e])}}function Bm(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var t=e.getValue(),l="";return a&&(l=Tm(a)?a.checked?"true":"false":a.value),a=l,a!==t?(e.setValue(a),!0):!1}function Xo(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var wg=/[\n"\\]/g;function re(a){return a.replace(wg,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ls(a,e,t,l,u,f,o,d){a.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?a.type=o:a.removeAttribute("type"),e!=null?o==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+ne(e)):a.value!==""+ne(e)&&(a.value=""+ne(e)):o!=="submit"&&o!=="reset"||a.removeAttribute("value"),e!=null?us(a,o,ne(e)):t!=null?us(a,o,ne(t)):l!=null&&a.removeAttribute("value"),u==null&&f!=null&&(a.defaultChecked=!!f),u!=null&&(a.checked=u&&typeof u!="function"&&typeof u!="symbol"),d!=null&&typeof d!="function"&&typeof d!="symbol"&&typeof d!="boolean"?a.name=""+ne(d):a.removeAttribute("name")}function km(a,e,t,l,u,f,o,d){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(a.type=f),e!=null||t!=null){if(!(f!=="submit"&&f!=="reset"||e!=null)){ts(a);return}t=t!=null?""+ne(t):"",e=e!=null?""+ne(e):t,d||e===a.value||(a.value=e),a.defaultValue=e}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,a.checked=d?a.checked:!!l,a.defaultChecked=!!l,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(a.name=o),ts(a)}function us(a,e,t){e==="number"&&Xo(a.ownerDocument)===a||a.defaultValue===""+t||(a.defaultValue=""+t)}function Jl(a,e,t,l){if(a=a.options,e){e={};for(var u=0;u<t.length;u++)e["$"+t[u]]=!0;for(t=0;t<a.length;t++)u=e.hasOwnProperty("$"+a[t].value),a[t].selected!==u&&(a[t].selected=u),u&&l&&(a[t].defaultSelected=!0)}else{for(t=""+ne(t),e=null,u=0;u<a.length;u++){if(a[u].value===t){a[u].selected=!0,l&&(a[u].defaultSelected=!0);return}e!==null||a[u].disabled||(e=a[u])}e!==null&&(e.selected=!0)}}function wm(a,e,t){if(e!=null&&(e=""+ne(e),e!==a.value&&(a.value=e),t==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=t!=null?""+ne(t):""}function Rm(a,e,t,l){if(e==null){if(l!=null){if(t!=null)throw Error(I(92));if(Zu(l)){if(1<l.length)throw Error(I(93));l=l[0]}t=l}t==null&&(t=""),e=t}t=ne(e),a.defaultValue=t,l=a.textContent,l===t&&l!==""&&l!==null&&(a.value=l),ts(a)}function fu(a,e){if(e){var t=a.firstChild;if(t&&t===a.lastChild&&t.nodeType===3){t.nodeValue=e;return}}a.textContent=e}var Rg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qr(a,e,t){var l=e.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":l?a.setProperty(e,t):typeof t!="number"||t===0||Rg.has(e)?e==="float"?a.cssFloat=t:a[e]=(""+t).trim():a[e]=t+"px"}function Om(a,e,t){if(e!=null&&typeof e!="object")throw Error(I(62));if(a=a.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?a.setProperty(l,""):l==="float"?a.cssFloat="":a[l]="");for(var u in e)l=e[u],e.hasOwnProperty(u)&&t[u]!==l&&Qr(a,u,l)}else for(var f in e)e.hasOwnProperty(f)&&Qr(a,f,e[f])}function Qs(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Og=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Mo(a){return qg.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}function $e(){}var fs=null;function Ks(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Gl=null,Wl=null;function Kr(a){var e=hu(a);if(e&&(a=e.stateNode)){var t=a[Va]||null;a:switch(a=e.stateNode,e.type){case"input":if(ls(a,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),e=t.name,t.type==="radio"&&e!=null){for(t=a;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+re(""+e)+'"][type="radio"]'),e=0;e<t.length;e++){var l=t[e];if(l!==a&&l.form===a.form){var u=l[Va]||null;if(!u)throw Error(I(90));ls(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(e=0;e<t.length;e++)l=t[e],l.form===a.form&&Bm(l)}break a;case"textarea":wm(a,t.value,t.defaultValue);break a;case"select":e=t.value,e!=null&&Jl(a,!!t.multiple,e,!1)}}}var Cn=!1;function qm(a,e,t){if(Cn)return a(e,t);Cn=!0;try{var l=a(e);return l}finally{if(Cn=!1,(Gl!==null||Wl!==null)&&(Dd(),Gl&&(e=Gl,a=Wl,Wl=Gl=null,Kr(e),a)))for(e=0;e<a.length;e++)Kr(a[e])}}function rf(a,e){var t=a.stateNode;if(t===null)return null;var l=t[Va]||null;if(l===null)return null;t=l[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(a=a.type,l=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!l;break a;default:a=!1}if(a)return null;if(t&&typeof t!="function")throw Error(I(231,e,typeof t));return t}var ut=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),os=!1;if(ut)try{Ol={},Object.defineProperty(Ol,"passive",{get:function(){os=!0}}),window.addEventListener("test",Ol,Ol),window.removeEventListener("test",Ol,Ol)}catch{os=!1}var Ol,Tt=null,js=null,Do=null;function Um(){if(Do)return Do;var a,e=js,t=e.length,l,u="value"in Tt?Tt.value:Tt.textContent,f=u.length;for(a=0;a<t&&e[a]===u[a];a++);var o=t-a;for(l=1;l<=o&&e[t-l]===u[f-l];l++);return Do=u.slice(a,1<l?1-l:void 0)}function To(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function co(){return!0}function jr(){return!1}function Za(a){function e(t,l,u,f,o){this._reactName=t,this._targetInst=u,this.type=l,this.nativeEvent=f,this.target=o,this.currentTarget=null;for(var d in a)a.hasOwnProperty(d)&&(t=a[d],this[d]=t?t(f):f[d]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?co:jr,this.isPropagationStopped=jr,this}return oa(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=co)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=co)},persist:function(){},isPersistent:co}),e}var pl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ld=Za(pl),Bf=oa({},pl,{view:0,detail:0}),Ug=Za(Bf),xn,In,Nu,gd=oa({},Bf,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Js,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==Nu&&(Nu&&a.type==="mousemove"?(xn=a.screenX-Nu.screenX,In=a.screenY-Nu.screenY):In=xn=0,Nu=a),xn)},movementY:function(a){return"movementY"in a?a.movementY:In}}),Jr=Za(gd),Eg=oa({},gd,{dataTransfer:0}),Hg=Za(Eg),zg=oa({},Bf,{relatedTarget:0}),yn=Za(zg),Ng=oa({},pl,{animationName:0,elapsedTime:0,pseudoElement:0}),Fg=Za(Ng),Gg=oa({},pl,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),_g=Za(Gg),Pg=oa({},pl,{data:0}),Wr=Za(Pg),Xg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Zg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yg(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=Zg[a])?!!e[a]:!1}function Js(){return Yg}var Qg=oa({},Bf,{key:function(a){if(a.key){var e=Xg[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=To(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?Vg[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Js,charCode:function(a){return a.type==="keypress"?To(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?To(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),Kg=Za(Qg),jg=oa({},gd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$r=Za(jg),Jg=oa({},Bf,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Js}),Wg=Za(Jg),$g=oa({},pl,{propertyName:0,elapsedTime:0,pseudoElement:0}),aS=Za($g),eS=oa({},gd,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),tS=Za(eS),lS=oa({},pl,{newState:0,oldState:0}),uS=Za(lS),fS=[9,13,27,32],Ws=ut&&"CompositionEvent"in window,ju=null;ut&&"documentMode"in document&&(ju=document.documentMode);var oS=ut&&"TextEvent"in window&&!ju,Em=ut&&(!Ws||ju&&8<ju&&11>=ju),ac=" ",ec=!1;function Hm(a,e){switch(a){case"keyup":return fS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function zm(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var _l=!1;function dS(a,e){switch(a){case"compositionend":return zm(e);case"keypress":return e.which!==32?null:(ec=!0,ac);case"textInput":return a=e.data,a===ac&&ec?null:a;default:return null}}function nS(a,e){if(_l)return a==="compositionend"||!Ws&&Hm(a,e)?(a=Um(),Do=js=Tt=null,_l=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Em&&e.locale!=="ko"?null:e.data;default:return null}}var sS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tc(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!sS[a.type]:e==="textarea"}function Nm(a,e,t,l){Gl?Wl?Wl.push(l):Wl=[l]:Gl=l,e=nd(e,"onChange"),0<e.length&&(t=new Ld("onChange","change",null,t,l),a.push({event:t,listeners:e}))}var Ju=null,cf=null;function iS(a){qh(a,0)}function Sd(a){var e=Yu(a);if(Bm(e))return a}function lc(a,e){if(a==="change")return e}var Fm=!1;ut&&(ut?(po="oninput"in document,po||(vn=document.createElement("div"),vn.setAttribute("oninput","return;"),po=typeof vn.oninput=="function"),mo=po):mo=!1,Fm=mo&&(!document.documentMode||9<document.documentMode));var mo,po,vn;function uc(){Ju&&(Ju.detachEvent("onpropertychange",Gm),cf=Ju=null)}function Gm(a){if(a.propertyName==="value"&&Sd(cf)){var e=[];Nm(e,cf,a,Ks(a)),qm(iS,e)}}function rS(a,e,t){a==="focusin"?(uc(),Ju=e,cf=t,Ju.attachEvent("onpropertychange",Gm)):a==="focusout"&&uc()}function cS(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return Sd(cf)}function mS(a,e){if(a==="click")return Sd(e)}function pS(a,e){if(a==="input"||a==="change")return Sd(e)}function hS(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var te=typeof Object.is=="function"?Object.is:hS;function mf(a,e){if(te(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var t=Object.keys(a),l=Object.keys(e);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var u=t[l];if(!as.call(e,u)||!te(a[u],e[u]))return!1}return!0}function fc(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function oc(a,e){var t=fc(a);a=0;for(var l;t;){if(t.nodeType===3){if(l=a+t.textContent.length,a<=e&&l>=e)return{node:t,offset:e-a};a=l}a:{for(;t;){if(t.nextSibling){t=t.nextSibling;break a}t=t.parentNode}t=void 0}t=fc(t)}}function _m(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?_m(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function Pm(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=Xo(a.document);e instanceof a.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)a=e.contentWindow;else break;e=Xo(a.document)}return e}function $s(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var LS=ut&&"documentMode"in document&&11>=document.documentMode,Pl=null,ds=null,Wu=null,ns=!1;function dc(a,e,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;ns||Pl==null||Pl!==Xo(l)||(l=Pl,"selectionStart"in l&&$s(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Wu&&mf(Wu,l)||(Wu=l,l=nd(ds,"onSelect"),0<l.length&&(e=new Ld("onSelect","select",null,e,t),a.push({event:e,listeners:l}),e.target=Pl)))}function Wt(a,e){var t={};return t[a.toLowerCase()]=e.toLowerCase(),t["Webkit"+a]="webkit"+e,t["Moz"+a]="moz"+e,t}var Xl={animationend:Wt("Animation","AnimationEnd"),animationiteration:Wt("Animation","AnimationIteration"),animationstart:Wt("Animation","AnimationStart"),transitionrun:Wt("Transition","TransitionRun"),transitionstart:Wt("Transition","TransitionStart"),transitioncancel:Wt("Transition","TransitionCancel"),transitionend:Wt("Transition","TransitionEnd")},bn={},Xm={};ut&&(Xm=document.createElement("div").style,"AnimationEvent"in window||(delete Xl.animationend.animation,delete Xl.animationiteration.animation,delete Xl.animationstart.animation),"TransitionEvent"in window||delete Xl.transitionend.transition);function hl(a){if(bn[a])return bn[a];if(!Xl[a])return a;var e=Xl[a],t;for(t in e)if(e.hasOwnProperty(t)&&t in Xm)return bn[a]=e[t];return a}var Vm=hl("animationend"),Zm=hl("animationiteration"),Ym=hl("animationstart"),gS=hl("transitionrun"),SS=hl("transitionstart"),CS=hl("transitioncancel"),Qm=hl("transitionend"),Km=new Map,ss="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ss.push("scrollEnd");function Ae(a,e){Km.set(a,e),ml(e,[a])}var Vo=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)},de=[],Vl=0,ai=0;function Cd(){for(var a=Vl,e=ai=Vl=0;e<a;){var t=de[e];de[e++]=null;var l=de[e];de[e++]=null;var u=de[e];de[e++]=null;var f=de[e];if(de[e++]=null,l!==null&&u!==null){var o=l.pending;o===null?u.next=u:(u.next=o.next,o.next=u),l.pending=u}f!==0&&jm(t,u,f)}}function xd(a,e,t,l){de[Vl++]=a,de[Vl++]=e,de[Vl++]=t,de[Vl++]=l,ai|=l,a.lanes|=l,a=a.alternate,a!==null&&(a.lanes|=l)}function ei(a,e,t,l){return xd(a,e,t,l),Zo(a)}function Ll(a,e){return xd(a,null,null,e),Zo(a)}function jm(a,e,t){a.lanes|=t;var l=a.alternate;l!==null&&(l.lanes|=t);for(var u=!1,f=a.return;f!==null;)f.childLanes|=t,l=f.alternate,l!==null&&(l.childLanes|=t),f.tag===22&&(a=f.stateNode,a===null||a._visibility&1||(u=!0)),a=f,f=f.return;return a.tag===3?(f=a.stateNode,u&&e!==null&&(u=31-ae(t),a=f.hiddenUpdates,l=a[u],l===null?a[u]=[e]:l.push(e),e.lane=t|536870912),f):null}function Zo(a){if(50<df)throw df=0,ks=null,Error(I(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var Zl={};function xS(a,e,t,l){this.tag=a,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ja(a,e,t,l){return new xS(a,e,t,l)}function ti(a){return a=a.prototype,!(!a||!a.isReactComponent)}function et(a,e){var t=a.alternate;return t===null?(t=ja(a.tag,e,a.key,a.mode),t.elementType=a.elementType,t.type=a.type,t.stateNode=a.stateNode,t.alternate=a,a.alternate=t):(t.pendingProps=e,t.type=a.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=a.flags&65011712,t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=a.sibling,t.index=a.index,t.ref=a.ref,t.refCleanup=a.refCleanup,t}function Jm(a,e){a.flags&=65011714;var t=a.alternate;return t===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,a.type=t.type,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Bo(a,e,t,l,u,f){var o=0;if(l=a,typeof a=="function")ti(a)&&(o=1);else if(typeof a=="string")o=vC(a,t,Ue.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case jn:return a=ja(31,t,e,u),a.elementType=jn,a.lanes=f,a;case zl:return ul(t.children,u,f,e);case Lm:o=8,u|=24;break;case Yn:return a=ja(12,t,e,u|2),a.elementType=Yn,a.lanes=f,a;case Qn:return a=ja(13,t,e,u),a.elementType=Qn,a.lanes=f,a;case Kn:return a=ja(19,t,e,u),a.elementType=Kn,a.lanes=f,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case We:o=10;break a;case gm:o=9;break a;case _s:o=11;break a;case Ps:o=14;break a;case It:o=16,l=null;break a}o=29,t=Error(I(130,a===null?"null":typeof a,"")),l=null}return e=ja(o,t,e,u),e.elementType=a,e.type=l,e.lanes=f,e}function ul(a,e,t,l){return a=ja(7,a,l,e),a.lanes=t,a}function An(a,e,t){return a=ja(6,a,null,e),a.lanes=t,a}function Wm(a){var e=ja(18,null,null,0);return e.stateNode=a,e}function Mn(a,e,t){return e=ja(4,a.children!==null?a.children:[],a.key,e),e.lanes=t,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var nc=new WeakMap;function ce(a,e){if(typeof a=="object"&&a!==null){var t=nc.get(a);return t!==void 0?t:(e={value:a,source:e,stack:Pr(e)},nc.set(a,e),e)}return{value:a,source:e,stack:Pr(e)}}var Yl=[],Ql=0,Yo=null,pf=0,se=[],ie=0,Gt=null,Re=1,Oe="";function je(a,e){Yl[Ql++]=pf,Yl[Ql++]=Yo,Yo=a,pf=e}function $m(a,e,t){se[ie++]=Re,se[ie++]=Oe,se[ie++]=Gt,Gt=a;var l=Re;a=Oe;var u=32-ae(l)-1;l&=~(1<<u),t+=1;var f=32-ae(e)+u;if(30<f){var o=u-u%5;f=(l&(1<<o)-1).toString(32),l>>=o,u-=o,Re=1<<32-ae(e)+u|t<<u|l,Oe=f+a}else Re=1<<f|t<<u|l,Oe=a}function li(a){a.return!==null&&(je(a,1),$m(a,1,0))}function ui(a){for(;a===Yo;)Yo=Yl[--Ql],Yl[Ql]=null,pf=Yl[--Ql],Yl[Ql]=null;for(;a===Gt;)Gt=se[--ie],se[ie]=null,Oe=se[--ie],se[ie]=null,Re=se[--ie],se[ie]=null}function ap(a,e){se[ie++]=Re,se[ie++]=Oe,se[ie++]=Gt,Re=e.id,Oe=e.overflow,Gt=a}var ka=null,fa=null,_=!1,Ot=null,me=!1,is=Error(I(519));function _t(a){var e=Error(I(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw hf(ce(e,a)),is}function sc(a){var e=a.stateNode,t=a.type,l=a.memoizedProps;switch(e[Ba]=a,e[Va]=l,t){case"dialog":H("cancel",e),H("close",e);break;case"iframe":case"object":case"embed":H("load",e);break;case"video":case"audio":for(t=0;t<Cf.length;t++)H(Cf[t],e);break;case"source":H("error",e);break;case"img":case"image":case"link":H("error",e),H("load",e);break;case"details":H("toggle",e);break;case"input":H("invalid",e),km(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":H("invalid",e);break;case"textarea":H("invalid",e),Rm(e,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||e.textContent===""+t||l.suppressHydrationWarning===!0||Eh(e.textContent,t)?(l.popover!=null&&(H("beforetoggle",e),H("toggle",e)),l.onScroll!=null&&H("scroll",e),l.onScrollEnd!=null&&H("scrollend",e),l.onClick!=null&&(e.onclick=$e),e=!0):e=!1,e||_t(a,!0)}function ic(a){for(ka=a.return;ka;)switch(ka.tag){case 5:case 31:case 13:me=!1;return;case 27:case 3:me=!0;return;default:ka=ka.return}}function ql(a){if(a!==ka)return!1;if(!_)return ic(a),_=!0,!1;var e=a.tag,t;if((t=e!==3&&e!==27)&&((t=e===5)&&(t=a.type,t=!(t!=="form"&&t!=="button")||Us(a.type,a.memoizedProps)),t=!t),t&&fa&&_t(a),ic(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(I(317));fa=Wc(a)}else if(e===31){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(I(317));fa=Wc(a)}else e===27?(e=fa,Zt(a.type)?(a=Ns,Ns=null,fa=a):fa=e):fa=ka?he(a.stateNode.nextSibling):null;return!0}function nl(){fa=ka=null,_=!1}function Dn(){var a=Ot;return a!==null&&(Pa===null?Pa=a:Pa.push.apply(Pa,a),Ot=null),a}function hf(a){Ot===null?Ot=[a]:Ot.push(a)}var rs=Ee(null),gl=null,at=null;function vt(a,e,t){ea(rs,e._currentValue),e._currentValue=t}function tt(a){a._currentValue=rs.current,Aa(rs)}function cs(a,e,t){for(;a!==null;){var l=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),a===t)break;a=a.return}}function ms(a,e,t,l){var u=a.child;for(u!==null&&(u.return=a);u!==null;){var f=u.dependencies;if(f!==null){var o=u.child;f=f.firstContext;a:for(;f!==null;){var d=f;f=u;for(var s=0;s<e.length;s++)if(d.context===e[s]){f.lanes|=t,d=f.alternate,d!==null&&(d.lanes|=t),cs(f.return,t,a),l||(o=null);break a}f=d.next}}else if(u.tag===18){if(o=u.return,o===null)throw Error(I(341));o.lanes|=t,f=o.alternate,f!==null&&(f.lanes|=t),cs(o,t,a),o=null}else o=u.child;if(o!==null)o.return=u;else for(o=u;o!==null;){if(o===a){o=null;break}if(u=o.sibling,u!==null){u.return=o.return,o=u;break}o=o.return}u=o}}function Lu(a,e,t,l){a=null;for(var u=e,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var o=u.alternate;if(o===null)throw Error(I(387));if(o=o.memoizedProps,o!==null){var d=u.type;te(u.pendingProps.value,o.value)||(a!==null?a.push(d):a=[d])}}else if(u===Fo.current){if(o=u.alternate,o===null)throw Error(I(387));o.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(a!==null?a.push(If):a=[If])}u=u.return}a!==null&&ms(e,a,t,l),e.flags|=262144}function Qo(a){for(a=a.firstContext;a!==null;){if(!te(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function sl(a){gl=a,at=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function wa(a){return ep(gl,a)}function ho(a,e){return gl===null&&sl(a),ep(a,e)}function ep(a,e){var t=e._currentValue;if(e={context:e,memoizedValue:t,next:null},at===null){if(a===null)throw Error(I(308));at=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else at=at.next=e;return t}var IS=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(t,l){a.push(l)}};this.abort=function(){e.aborted=!0,a.forEach(function(t){return t()})}},yS=ya.unstable_scheduleCallback,vS=ya.unstable_NormalPriority,Ca={$$typeof:We,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fi(){return{controller:new IS,data:new Map,refCount:0}}function kf(a){a.refCount--,a.refCount===0&&yS(vS,function(){a.controller.abort()})}var $u=null,ps=0,ou=0,$l=null;function bS(a,e){if($u===null){var t=$u=[];ps=0,ou=ki(),$l={status:"pending",value:void 0,then:function(l){t.push(l)}}}return ps++,e.then(rc,rc),e}function rc(){if(--ps===0&&$u!==null){$l!==null&&($l.status="fulfilled");var a=$u;$u=null,ou=0,$l=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function AS(a,e){var t=[],l={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return a.then(function(){l.status="fulfilled",l.value=e;for(var u=0;u<t.length;u++)(0,t[u])(e)},function(u){for(l.status="rejected",l.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),l}var cc=O.S;O.S=function(a,e){hh=Wa(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&bS(a,e),cc!==null&&cc(a,e)};var fl=Ee(null);function oi(){var a=fl.current;return a!==null?a:W.pooledCache}function ko(a,e){e===null?ea(fl,fl.current):ea(fl,e.pool)}function tp(){var a=oi();return a===null?null:{parent:Ca._currentValue,pool:a}}var gu=Error(I(460)),di=Error(I(474)),Id=Error(I(542)),Ko={then:function(){}};function mc(a){return a=a.status,a==="fulfilled"||a==="rejected"}function lp(a,e,t){switch(t=a[t],t===void 0?a.push(e):t!==e&&(e.then($e,$e),e=t),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,hc(a),a;default:if(typeof e.status=="string")e.then($e,$e);else{if(a=W,a!==null&&100<a.shellSuspendCounter)throw Error(I(482));a=e,a.status="pending",a.then(function(l){if(e.status==="pending"){var u=e;u.status="fulfilled",u.value=l}},function(l){if(e.status==="pending"){var u=e;u.status="rejected",u.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,hc(a),a}throw ol=e,gu}}function el(a){try{var e=a._init;return e(a._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(ol=t,gu):t}}var ol=null;function pc(){if(ol===null)throw Error(I(459));var a=ol;return ol=null,a}function hc(a){if(a===gu||a===Id)throw Error(I(483))}var au=null,Lf=0;function Lo(a){var e=Lf;return Lf+=1,au===null&&(au=[]),lp(au,a,e)}function Fu(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function go(a,e){throw e.$$typeof===rg?Error(I(525)):(a=Object.prototype.toString.call(e),Error(I(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function up(a){function e(c,r){if(a){var h=c.deletions;h===null?(c.deletions=[r],c.flags|=16):h.push(r)}}function t(c,r){if(!a)return null;for(;r!==null;)e(c,r),r=r.sibling;return null}function l(c){for(var r=new Map;c!==null;)c.key!==null?r.set(c.key,c):r.set(c.index,c),c=c.sibling;return r}function u(c,r){return c=et(c,r),c.index=0,c.sibling=null,c}function f(c,r,h){return c.index=h,a?(h=c.alternate,h!==null?(h=h.index,h<r?(c.flags|=67108866,r):h):(c.flags|=67108866,r)):(c.flags|=1048576,r)}function o(c){return a&&c.alternate===null&&(c.flags|=67108866),c}function d(c,r,h,C){return r===null||r.tag!==6?(r=An(h,c.mode,C),r.return=c,r):(r=u(r,h),r.return=c,r)}function s(c,r,h,C){var D=h.type;return D===zl?g(c,r,h.props.children,C,h.key):r!==null&&(r.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===It&&el(D)===r.type)?(r=u(r,h.props),Fu(r,h),r.return=c,r):(r=Bo(h.type,h.key,h.props,null,c.mode,C),Fu(r,h),r.return=c,r)}function i(c,r,h,C){return r===null||r.tag!==4||r.stateNode.containerInfo!==h.containerInfo||r.stateNode.implementation!==h.implementation?(r=Mn(h,c.mode,C),r.return=c,r):(r=u(r,h.children||[]),r.return=c,r)}function g(c,r,h,C,D){return r===null||r.tag!==7?(r=ul(h,c.mode,C,D),r.return=c,r):(r=u(r,h),r.return=c,r)}function S(c,r,h){if(typeof r=="string"&&r!==""||typeof r=="number"||typeof r=="bigint")return r=An(""+r,c.mode,h),r.return=c,r;if(typeof r=="object"&&r!==null){switch(r.$$typeof){case oo:return h=Bo(r.type,r.key,r.props,null,c.mode,h),Fu(h,r),h.return=c,h;case Vu:return r=Mn(r,c.mode,h),r.return=c,r;case It:return r=el(r),S(c,r,h)}if(Zu(r)||zu(r))return r=ul(r,c.mode,h,null),r.return=c,r;if(typeof r.then=="function")return S(c,Lo(r),h);if(r.$$typeof===We)return S(c,ho(c,r),h);go(c,r)}return null}function m(c,r,h,C){var D=r!==null?r.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return D!==null?null:d(c,r,""+h,C);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case oo:return h.key===D?s(c,r,h,C):null;case Vu:return h.key===D?i(c,r,h,C):null;case It:return h=el(h),m(c,r,h,C)}if(Zu(h)||zu(h))return D!==null?null:g(c,r,h,C,null);if(typeof h.then=="function")return m(c,r,Lo(h),C);if(h.$$typeof===We)return m(c,r,ho(c,h),C);go(c,h)}return null}function L(c,r,h,C,D){if(typeof C=="string"&&C!==""||typeof C=="number"||typeof C=="bigint")return c=c.get(h)||null,d(r,c,""+C,D);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case oo:return c=c.get(C.key===null?h:C.key)||null,s(r,c,C,D);case Vu:return c=c.get(C.key===null?h:C.key)||null,i(r,c,C,D);case It:return C=el(C),L(c,r,h,C,D)}if(Zu(C)||zu(C))return c=c.get(h)||null,g(r,c,C,D,null);if(typeof C.then=="function")return L(c,r,h,Lo(C),D);if(C.$$typeof===We)return L(c,r,h,ho(r,C),D);go(r,C)}return null}function y(c,r,h,C){for(var D=null,R=null,A=r,x=r=0,v=null;A!==null&&x<h.length;x++){A.index>x?(v=A,A=null):v=A.sibling;var M=m(c,A,h[x],C);if(M===null){A===null&&(A=v);break}a&&A&&M.alternate===null&&e(c,A),r=f(M,r,x),R===null?D=M:R.sibling=M,R=M,A=v}if(x===h.length)return t(c,A),_&&je(c,x),D;if(A===null){for(;x<h.length;x++)A=S(c,h[x],C),A!==null&&(r=f(A,r,x),R===null?D=A:R.sibling=A,R=A);return _&&je(c,x),D}for(A=l(A);x<h.length;x++)v=L(A,c,x,h[x],C),v!==null&&(a&&v.alternate!==null&&A.delete(v.key===null?x:v.key),r=f(v,r,x),R===null?D=v:R.sibling=v,R=v);return a&&A.forEach(function(q){return e(c,q)}),_&&je(c,x),D}function b(c,r,h,C){if(h==null)throw Error(I(151));for(var D=null,R=null,A=r,x=r=0,v=null,M=h.next();A!==null&&!M.done;x++,M=h.next()){A.index>x?(v=A,A=null):v=A.sibling;var q=m(c,A,M.value,C);if(q===null){A===null&&(A=v);break}a&&A&&q.alternate===null&&e(c,A),r=f(q,r,x),R===null?D=q:R.sibling=q,R=q,A=v}if(M.done)return t(c,A),_&&je(c,x),D;if(A===null){for(;!M.done;x++,M=h.next())M=S(c,M.value,C),M!==null&&(r=f(M,r,x),R===null?D=M:R.sibling=M,R=M);return _&&je(c,x),D}for(A=l(A);!M.done;x++,M=h.next())M=L(A,c,x,M.value,C),M!==null&&(a&&M.alternate!==null&&A.delete(M.key===null?x:M.key),r=f(M,r,x),R===null?D=M:R.sibling=M,R=M);return a&&A.forEach(function(Z){return e(c,Z)}),_&&je(c,x),D}function B(c,r,h,C){if(typeof h=="object"&&h!==null&&h.type===zl&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case oo:a:{for(var D=h.key;r!==null;){if(r.key===D){if(D=h.type,D===zl){if(r.tag===7){t(c,r.sibling),C=u(r,h.props.children),C.return=c,c=C;break a}}else if(r.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===It&&el(D)===r.type){t(c,r.sibling),C=u(r,h.props),Fu(C,h),C.return=c,c=C;break a}t(c,r);break}else e(c,r);r=r.sibling}h.type===zl?(C=ul(h.props.children,c.mode,C,h.key),C.return=c,c=C):(C=Bo(h.type,h.key,h.props,null,c.mode,C),Fu(C,h),C.return=c,c=C)}return o(c);case Vu:a:{for(D=h.key;r!==null;){if(r.key===D)if(r.tag===4&&r.stateNode.containerInfo===h.containerInfo&&r.stateNode.implementation===h.implementation){t(c,r.sibling),C=u(r,h.children||[]),C.return=c,c=C;break a}else{t(c,r);break}else e(c,r);r=r.sibling}C=Mn(h,c.mode,C),C.return=c,c=C}return o(c);case It:return h=el(h),B(c,r,h,C)}if(Zu(h))return y(c,r,h,C);if(zu(h)){if(D=zu(h),typeof D!="function")throw Error(I(150));return h=D.call(h),b(c,r,h,C)}if(typeof h.then=="function")return B(c,r,Lo(h),C);if(h.$$typeof===We)return B(c,r,ho(c,h),C);go(c,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,r!==null&&r.tag===6?(t(c,r.sibling),C=u(r,h),C.return=c,c=C):(t(c,r),C=An(h,c.mode,C),C.return=c,c=C),o(c)):t(c,r)}return function(c,r,h,C){try{Lf=0;var D=B(c,r,h,C);return au=null,D}catch(A){if(A===gu||A===Id)throw A;var R=ja(29,A,null,c.mode);return R.lanes=C,R.return=c,R}}}var il=up(!0),fp=up(!1),yt=!1;function ni(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function hs(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function qt(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Ut(a,e,t){var l=a.updateQueue;if(l===null)return null;if(l=l.shared,(X&2)!==0){var u=l.pending;return u===null?e.next=e:(e.next=u.next,u.next=e),l.pending=e,e=Zo(a),jm(a,null,t),e}return xd(a,l,e,t),Zo(a)}function af(a,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194048)!==0)){var l=e.lanes;l&=a.pendingLanes,t|=l,e.lanes=t,vm(a,t)}}function Tn(a,e){var t=a.updateQueue,l=a.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var u=null,f=null;if(t=t.firstBaseUpdate,t!==null){do{var o={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};f===null?u=f=o:f=f.next=o,t=t.next}while(t!==null);f===null?u=f=e:f=f.next=e}else u=f=e;t={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:l.shared,callbacks:l.callbacks},a.updateQueue=t;return}a=t.lastBaseUpdate,a===null?t.firstBaseUpdate=e:a.next=e,t.lastBaseUpdate=e}var Ls=!1;function ef(){if(Ls){var a=$l;if(a!==null)throw a}}function tf(a,e,t,l){Ls=!1;var u=a.updateQueue;yt=!1;var f=u.firstBaseUpdate,o=u.lastBaseUpdate,d=u.shared.pending;if(d!==null){u.shared.pending=null;var s=d,i=s.next;s.next=null,o===null?f=i:o.next=i,o=s;var g=a.alternate;g!==null&&(g=g.updateQueue,d=g.lastBaseUpdate,d!==o&&(d===null?g.firstBaseUpdate=i:d.next=i,g.lastBaseUpdate=s))}if(f!==null){var S=u.baseState;o=0,g=i=s=null,d=f;do{var m=d.lane&-536870913,L=m!==d.lane;if(L?(G&m)===m:(l&m)===m){m!==0&&m===ou&&(Ls=!0),g!==null&&(g=g.next={lane:0,tag:d.tag,payload:d.payload,callback:null,next:null});a:{var y=a,b=d;m=e;var B=t;switch(b.tag){case 1:if(y=b.payload,typeof y=="function"){S=y.call(B,S,m);break a}S=y;break a;case 3:y.flags=y.flags&-65537|128;case 0:if(y=b.payload,m=typeof y=="function"?y.call(B,S,m):y,m==null)break a;S=oa({},S,m);break a;case 2:yt=!0}}m=d.callback,m!==null&&(a.flags|=64,L&&(a.flags|=8192),L=u.callbacks,L===null?u.callbacks=[m]:L.push(m))}else L={lane:m,tag:d.tag,payload:d.payload,callback:d.callback,next:null},g===null?(i=g=L,s=S):g=g.next=L,o|=m;if(d=d.next,d===null){if(d=u.shared.pending,d===null)break;L=d,d=L.next,L.next=null,u.lastBaseUpdate=L,u.shared.pending=null}}while(!0);g===null&&(s=S),u.baseState=s,u.firstBaseUpdate=i,u.lastBaseUpdate=g,f===null&&(u.shared.lanes=0),Xt|=o,a.lanes=o,a.memoizedState=S}}function op(a,e){if(typeof a!="function")throw Error(I(191,a));a.call(e)}function dp(a,e){var t=a.callbacks;if(t!==null)for(a.callbacks=null,a=0;a<t.length;a++)op(t[a],e)}var du=Ee(null),jo=Ee(0);function Lc(a,e){a=nt,ea(jo,a),ea(du,e),nt=a|e.baseLanes}function gs(){ea(jo,nt),ea(du,du.current)}function si(){nt=jo.current,Aa(du),Aa(jo)}var le=Ee(null),pe=null;function bt(a){var e=a.alternate;ea(pa,pa.current&1),ea(le,a),pe===null&&(e===null||du.current!==null||e.memoizedState!==null)&&(pe=a)}function Ss(a){ea(pa,pa.current),ea(le,a),pe===null&&(pe=a)}function np(a){a.tag===22?(ea(pa,pa.current),ea(le,a),pe===null&&(pe=a)):At(a)}function At(){ea(pa,pa.current),ea(le,le.current)}function Ka(a){Aa(le),pe===a&&(pe=null),Aa(pa)}var pa=Ee(0);function Jo(a){for(var e=a;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Hs(t)||zs(t)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ft=0,E=null,J=null,ga=null,Wo=!1,eu=!1,rl=!1,$o=0,gf=0,tu=null,MS=0;function ra(){throw Error(I(321))}function ii(a,e){if(e===null)return!1;for(var t=0;t<e.length&&t<a.length;t++)if(!te(a[t],e[t]))return!1;return!0}function ri(a,e,t,l,u,f){return ft=f,E=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,O.H=a===null||a.memoizedState===null?Np:yi,rl=!1,f=t(l,u),rl=!1,eu&&(f=ip(e,t,l,u)),sp(a),f}function sp(a){O.H=Sf;var e=J!==null&&J.next!==null;if(ft=0,ga=J=E=null,Wo=!1,gf=0,tu=null,e)throw Error(I(300));a===null||xa||(a=a.dependencies,a!==null&&Qo(a)&&(xa=!0))}function ip(a,e,t,l){E=a;var u=0;do{if(eu&&(tu=null),gf=0,eu=!1,25<=u)throw Error(I(301));if(u+=1,ga=J=null,a.updateQueue!=null){var f=a.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}O.H=Fp,f=e(t,l)}while(eu);return f}function DS(){var a=O.H,e=a.useState()[0];return e=typeof e.then=="function"?wf(e):e,a=a.useState()[0],(J!==null?J.memoizedState:null)!==a&&(E.flags|=1024),e}function ci(){var a=$o!==0;return $o=0,a}function mi(a,e,t){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~t}function pi(a){if(Wo){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}Wo=!1}ft=0,ga=J=E=null,eu=!1,gf=$o=0,tu=null}function za(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ga===null?E.memoizedState=ga=a:ga=ga.next=a,ga}function ha(){if(J===null){var a=E.alternate;a=a!==null?a.memoizedState:null}else a=J.next;var e=ga===null?E.memoizedState:ga.next;if(e!==null)ga=e,J=a;else{if(a===null)throw E.alternate===null?Error(I(467)):Error(I(310));J=a,a={memoizedState:J.memoizedState,baseState:J.baseState,baseQueue:J.baseQueue,queue:J.queue,next:null},ga===null?E.memoizedState=ga=a:ga=ga.next=a}return ga}function yd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function wf(a){var e=gf;return gf+=1,tu===null&&(tu=[]),a=lp(tu,a,e),e=E,(ga===null?e.memoizedState:ga.next)===null&&(e=e.alternate,O.H=e===null||e.memoizedState===null?Np:yi),a}function vd(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return wf(a);if(a.$$typeof===We)return wa(a)}throw Error(I(438,String(a)))}function hi(a){var e=null,t=E.updateQueue;if(t!==null&&(e=t.memoCache),e==null){var l=E.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(u){return u.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),t===null&&(t=yd(),E.updateQueue=t),t.memoCache=e,t=e.data[e.index],t===void 0)for(t=e.data[e.index]=Array(a),l=0;l<a;l++)t[l]=cg;return e.index++,t}function ot(a,e){return typeof e=="function"?e(a):e}function wo(a){var e=ha();return Li(e,J,a)}function Li(a,e,t){var l=a.queue;if(l===null)throw Error(I(311));l.lastRenderedReducer=t;var u=a.baseQueue,f=l.pending;if(f!==null){if(u!==null){var o=u.next;u.next=f.next,f.next=o}e.baseQueue=u=f,l.pending=null}if(f=a.baseState,u===null)a.memoizedState=f;else{e=u.next;var d=o=null,s=null,i=e,g=!1;do{var S=i.lane&-536870913;if(S!==i.lane?(G&S)===S:(ft&S)===S){var m=i.revertLane;if(m===0)s!==null&&(s=s.next={lane:0,revertLane:0,gesture:null,action:i.action,hasEagerState:i.hasEagerState,eagerState:i.eagerState,next:null}),S===ou&&(g=!0);else if((ft&m)===m){i=i.next,m===ou&&(g=!0);continue}else S={lane:0,revertLane:i.revertLane,gesture:null,action:i.action,hasEagerState:i.hasEagerState,eagerState:i.eagerState,next:null},s===null?(d=s=S,o=f):s=s.next=S,E.lanes|=m,Xt|=m;S=i.action,rl&&t(f,S),f=i.hasEagerState?i.eagerState:t(f,S)}else m={lane:S,revertLane:i.revertLane,gesture:i.gesture,action:i.action,hasEagerState:i.hasEagerState,eagerState:i.eagerState,next:null},s===null?(d=s=m,o=f):s=s.next=m,E.lanes|=S,Xt|=S;i=i.next}while(i!==null&&i!==e);if(s===null?o=f:s.next=d,!te(f,a.memoizedState)&&(xa=!0,g&&(t=$l,t!==null)))throw t;a.memoizedState=f,a.baseState=o,a.baseQueue=s,l.lastRenderedState=f}return u===null&&(l.lanes=0),[a.memoizedState,l.dispatch]}function Bn(a){var e=ha(),t=e.queue;if(t===null)throw Error(I(311));t.lastRenderedReducer=a;var l=t.dispatch,u=t.pending,f=e.memoizedState;if(u!==null){t.pending=null;var o=u=u.next;do f=a(f,o.action),o=o.next;while(o!==u);te(f,e.memoizedState)||(xa=!0),e.memoizedState=f,e.baseQueue===null&&(e.baseState=f),t.lastRenderedState=f}return[f,l]}function rp(a,e,t){var l=E,u=ha(),f=_;if(f){if(t===void 0)throw Error(I(407));t=t()}else t=e();var o=!te((J||u).memoizedState,t);if(o&&(u.memoizedState=t,xa=!0),u=u.queue,gi(pp.bind(null,l,u,a),[a]),u.getSnapshot!==e||o||ga!==null&&ga.memoizedState.tag&1){if(l.flags|=2048,nu(9,{destroy:void 0},mp.bind(null,l,u,t,e),null),W===null)throw Error(I(349));f||(ft&127)!==0||cp(l,e,t)}return t}function cp(a,e,t){a.flags|=16384,a={getSnapshot:e,value:t},e=E.updateQueue,e===null?(e=yd(),E.updateQueue=e,e.stores=[a]):(t=e.stores,t===null?e.stores=[a]:t.push(a))}function mp(a,e,t,l){e.value=t,e.getSnapshot=l,hp(e)&&Lp(a)}function pp(a,e,t){return t(function(){hp(e)&&Lp(a)})}function hp(a){var e=a.getSnapshot;a=a.value;try{var t=e();return!te(a,t)}catch{return!0}}function Lp(a){var e=Ll(a,2);e!==null&&Xa(e,a,2)}function Cs(a){var e=za();if(typeof a=="function"){var t=a;if(a=t(),rl){Dt(!0);try{t()}finally{Dt(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ot,lastRenderedState:a},e}function gp(a,e,t,l){return a.baseState=t,Li(a,J,typeof l=="function"?l:ot)}function TS(a,e,t,l,u){if(Ad(a))throw Error(I(485));if(a=e.action,a!==null){var f={payload:u,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){f.listeners.push(o)}};O.T!==null?t(!0):f.isTransition=!1,l(f),t=e.pending,t===null?(f.next=e.pending=f,Sp(e,f)):(f.next=t.next,e.pending=t.next=f)}}function Sp(a,e){var t=e.action,l=e.payload,u=a.state;if(e.isTransition){var f=O.T,o={};O.T=o;try{var d=t(u,l),s=O.S;s!==null&&s(o,d),gc(a,e,d)}catch(i){xs(a,e,i)}finally{f!==null&&o.types!==null&&(f.types=o.types),O.T=f}}else try{f=t(u,l),gc(a,e,f)}catch(i){xs(a,e,i)}}function gc(a,e,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){Sc(a,e,l)},function(l){return xs(a,e,l)}):Sc(a,e,t)}function Sc(a,e,t){e.status="fulfilled",e.value=t,Cp(e),a.state=t,e=a.pending,e!==null&&(t=e.next,t===e?a.pending=null:(t=t.next,e.next=t,Sp(a,t)))}function xs(a,e,t){var l=a.pending;if(a.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=t,Cp(e),e=e.next;while(e!==l)}a.action=null}function Cp(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function xp(a,e){return e}function Cc(a,e){if(_){var t=W.formState;if(t!==null){a:{var l=E;if(_){if(fa){e:{for(var u=fa,f=me;u.nodeType!==8;){if(!f){u=null;break e}if(u=he(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){fa=he(u.nextSibling),l=u.data==="F!";break a}}_t(l)}l=!1}l&&(e=t[0])}}return t=za(),t.memoizedState=t.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xp,lastRenderedState:e},t.queue=l,t=Ep.bind(null,E,l),l.dispatch=t,l=Cs(!1),f=Ii.bind(null,E,!1,l.queue),l=za(),u={state:e,dispatch:null,action:a,pending:null},l.queue=u,t=TS.bind(null,E,u,f,t),u.dispatch=t,l.memoizedState=a,[e,t,!1]}function xc(a){var e=ha();return Ip(e,J,a)}function Ip(a,e,t){if(e=Li(a,e,xp)[0],a=wo(ot)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=wf(e)}catch(o){throw o===gu?Id:o}else l=e;e=ha();var u=e.queue,f=u.dispatch;return t!==e.memoizedState&&(E.flags|=2048,nu(9,{destroy:void 0},BS.bind(null,u,t),null)),[l,f,a]}function BS(a,e){a.action=e}function Ic(a){var e=ha(),t=J;if(t!==null)return Ip(e,t,a);ha(),e=e.memoizedState,t=ha();var l=t.queue.dispatch;return t.memoizedState=a,[e,l,!1]}function nu(a,e,t,l){return a={tag:a,create:t,deps:l,inst:e,next:null},e=E.updateQueue,e===null&&(e=yd(),E.updateQueue=e),t=e.lastEffect,t===null?e.lastEffect=a.next=a:(l=t.next,t.next=a,a.next=l,e.lastEffect=a),a}function yp(){return ha().memoizedState}function Ro(a,e,t,l){var u=za();E.flags|=a,u.memoizedState=nu(1|e,{destroy:void 0},t,l===void 0?null:l)}function bd(a,e,t,l){var u=ha();l=l===void 0?null:l;var f=u.memoizedState.inst;J!==null&&l!==null&&ii(l,J.memoizedState.deps)?u.memoizedState=nu(e,f,t,l):(E.flags|=a,u.memoizedState=nu(1|e,f,t,l))}function yc(a,e){Ro(8390656,8,a,e)}function gi(a,e){bd(2048,8,a,e)}function kS(a){E.flags|=4;var e=E.updateQueue;if(e===null)e=yd(),E.updateQueue=e,e.events=[a];else{var t=e.events;t===null?e.events=[a]:t.push(a)}}function vp(a){var e=ha().memoizedState;return kS({ref:e,nextImpl:a}),function(){if((X&2)!==0)throw Error(I(440));return e.impl.apply(void 0,arguments)}}function bp(a,e){return bd(4,2,a,e)}function Ap(a,e){return bd(4,4,a,e)}function Mp(a,e){if(typeof e=="function"){a=a();var t=e(a);return function(){typeof t=="function"?t():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function Dp(a,e,t){t=t!=null?t.concat([a]):null,bd(4,4,Mp.bind(null,e,a),t)}function Si(){}function Tp(a,e){var t=ha();e=e===void 0?null:e;var l=t.memoizedState;return e!==null&&ii(e,l[1])?l[0]:(t.memoizedState=[a,e],a)}function Bp(a,e){var t=ha();e=e===void 0?null:e;var l=t.memoizedState;if(e!==null&&ii(e,l[1]))return l[0];if(l=a(),rl){Dt(!0);try{a()}finally{Dt(!1)}}return t.memoizedState=[l,e],l}function Ci(a,e,t){return t===void 0||(ft&1073741824)!==0&&(G&261930)===0?a.memoizedState=e:(a.memoizedState=t,a=gh(),E.lanes|=a,Xt|=a,t)}function kp(a,e,t,l){return te(t,e)?t:du.current!==null?(a=Ci(a,t,l),te(a,e)||(xa=!0),a):(ft&42)===0||(ft&1073741824)!==0&&(G&261930)===0?(xa=!0,a.memoizedState=t):(a=gh(),E.lanes|=a,Xt|=a,e)}function wp(a,e,t,l,u){var f=V.p;V.p=f!==0&&8>f?f:8;var o=O.T,d={};O.T=d,Ii(a,!1,e,t);try{var s=u(),i=O.S;if(i!==null&&i(d,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var g=AS(s,l);lf(a,e,g,ee(a))}else lf(a,e,l,ee(a))}catch(S){lf(a,e,{then:function(){},status:"rejected",reason:S},ee())}finally{V.p=f,o!==null&&d.types!==null&&(o.types=d.types),O.T=o}}function wS(){}function Is(a,e,t,l){if(a.tag!==5)throw Error(I(476));var u=Rp(a).queue;wp(a,u,e,ll,t===null?wS:function(){return Op(a),t(l)})}function Rp(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:ll,baseState:ll,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ot,lastRenderedState:ll},next:null};var t={};return e.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ot,lastRenderedState:t},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function Op(a){var e=Rp(a);e.next===null&&(e=a.alternate.memoizedState),lf(a,e.next.queue,{},ee())}function xi(){return wa(If)}function qp(){return ha().memoizedState}function Up(){return ha().memoizedState}function RS(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var t=ee();a=qt(t);var l=Ut(e,a,t);l!==null&&(Xa(l,e,t),af(l,e,t)),e={cache:fi()},a.payload=e;return}e=e.return}}function OS(a,e,t){var l=ee();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},Ad(a)?Hp(e,t):(t=ei(a,e,t,l),t!==null&&(Xa(t,a,l),zp(t,e,l)))}function Ep(a,e,t){var l=ee();lf(a,e,t,l)}function lf(a,e,t,l){var u={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(Ad(a))Hp(e,u);else{var f=a.alternate;if(a.lanes===0&&(f===null||f.lanes===0)&&(f=e.lastRenderedReducer,f!==null))try{var o=e.lastRenderedState,d=f(o,t);if(u.hasEagerState=!0,u.eagerState=d,te(d,o))return xd(a,e,u,0),W===null&&Cd(),!1}catch{}if(t=ei(a,e,u,l),t!==null)return Xa(t,a,l),zp(t,e,l),!0}return!1}function Ii(a,e,t,l){if(l={lane:2,revertLane:ki(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},Ad(a)){if(e)throw Error(I(479))}else e=ei(a,t,l,2),e!==null&&Xa(e,a,2)}function Ad(a){var e=a.alternate;return a===E||e!==null&&e===E}function Hp(a,e){eu=Wo=!0;var t=a.pending;t===null?e.next=e:(e.next=t.next,t.next=e),a.pending=e}function zp(a,e,t){if((t&4194048)!==0){var l=e.lanes;l&=a.pendingLanes,t|=l,e.lanes=t,vm(a,t)}}var Sf={readContext:wa,use:vd,useCallback:ra,useContext:ra,useEffect:ra,useImperativeHandle:ra,useLayoutEffect:ra,useInsertionEffect:ra,useMemo:ra,useReducer:ra,useRef:ra,useState:ra,useDebugValue:ra,useDeferredValue:ra,useTransition:ra,useSyncExternalStore:ra,useId:ra,useHostTransitionStatus:ra,useFormState:ra,useActionState:ra,useOptimistic:ra,useMemoCache:ra,useCacheRefresh:ra};Sf.useEffectEvent=ra;var Np={readContext:wa,use:vd,useCallback:function(a,e){return za().memoizedState=[a,e===void 0?null:e],a},useContext:wa,useEffect:yc,useImperativeHandle:function(a,e,t){t=t!=null?t.concat([a]):null,Ro(4194308,4,Mp.bind(null,e,a),t)},useLayoutEffect:function(a,e){return Ro(4194308,4,a,e)},useInsertionEffect:function(a,e){Ro(4,2,a,e)},useMemo:function(a,e){var t=za();e=e===void 0?null:e;var l=a();if(rl){Dt(!0);try{a()}finally{Dt(!1)}}return t.memoizedState=[l,e],l},useReducer:function(a,e,t){var l=za();if(t!==void 0){var u=t(e);if(rl){Dt(!0);try{t(e)}finally{Dt(!1)}}}else u=e;return l.memoizedState=l.baseState=u,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:u},l.queue=a,a=a.dispatch=OS.bind(null,E,a),[l.memoizedState,a]},useRef:function(a){var e=za();return a={current:a},e.memoizedState=a},useState:function(a){a=Cs(a);var e=a.queue,t=Ep.bind(null,E,e);return e.dispatch=t,[a.memoizedState,t]},useDebugValue:Si,useDeferredValue:function(a,e){var t=za();return Ci(t,a,e)},useTransition:function(){var a=Cs(!1);return a=wp.bind(null,E,a.queue,!0,!1),za().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,t){var l=E,u=za();if(_){if(t===void 0)throw Error(I(407));t=t()}else{if(t=e(),W===null)throw Error(I(349));(G&127)!==0||cp(l,e,t)}u.memoizedState=t;var f={value:t,getSnapshot:e};return u.queue=f,yc(pp.bind(null,l,f,a),[a]),l.flags|=2048,nu(9,{destroy:void 0},mp.bind(null,l,f,t,e),null),t},useId:function(){var a=za(),e=W.identifierPrefix;if(_){var t=Oe,l=Re;t=(l&~(1<<32-ae(l)-1)).toString(32)+t,e="_"+e+"R_"+t,t=$o++,0<t&&(e+="H"+t.toString(32)),e+="_"}else t=MS++,e="_"+e+"r_"+t.toString(32)+"_";return a.memoizedState=e},useHostTransitionStatus:xi,useFormState:Cc,useActionState:Cc,useOptimistic:function(a){var e=za();e.memoizedState=e.baseState=a;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=t,e=Ii.bind(null,E,!0,t),t.dispatch=e,[a,e]},useMemoCache:hi,useCacheRefresh:function(){return za().memoizedState=RS.bind(null,E)},useEffectEvent:function(a){var e=za(),t={impl:a};return e.memoizedState=t,function(){if((X&2)!==0)throw Error(I(440));return t.impl.apply(void 0,arguments)}}},yi={readContext:wa,use:vd,useCallback:Tp,useContext:wa,useEffect:gi,useImperativeHandle:Dp,useInsertionEffect:bp,useLayoutEffect:Ap,useMemo:Bp,useReducer:wo,useRef:yp,useState:function(){return wo(ot)},useDebugValue:Si,useDeferredValue:function(a,e){var t=ha();return kp(t,J.memoizedState,a,e)},useTransition:function(){var a=wo(ot)[0],e=ha().memoizedState;return[typeof a=="boolean"?a:wf(a),e]},useSyncExternalStore:rp,useId:qp,useHostTransitionStatus:xi,useFormState:xc,useActionState:xc,useOptimistic:function(a,e){var t=ha();return gp(t,J,a,e)},useMemoCache:hi,useCacheRefresh:Up};yi.useEffectEvent=vp;var Fp={readContext:wa,use:vd,useCallback:Tp,useContext:wa,useEffect:gi,useImperativeHandle:Dp,useInsertionEffect:bp,useLayoutEffect:Ap,useMemo:Bp,useReducer:Bn,useRef:yp,useState:function(){return Bn(ot)},useDebugValue:Si,useDeferredValue:function(a,e){var t=ha();return J===null?Ci(t,a,e):kp(t,J.memoizedState,a,e)},useTransition:function(){var a=Bn(ot)[0],e=ha().memoizedState;return[typeof a=="boolean"?a:wf(a),e]},useSyncExternalStore:rp,useId:qp,useHostTransitionStatus:xi,useFormState:Ic,useActionState:Ic,useOptimistic:function(a,e){var t=ha();return J!==null?gp(t,J,a,e):(t.baseState=a,[a,t.queue.dispatch])},useMemoCache:hi,useCacheRefresh:Up};Fp.useEffectEvent=vp;function kn(a,e,t,l){e=a.memoizedState,t=t(l,e),t=t==null?e:oa({},e,t),a.memoizedState=t,a.lanes===0&&(a.updateQueue.baseState=t)}var ys={enqueueSetState:function(a,e,t){a=a._reactInternals;var l=ee(),u=qt(l);u.payload=e,t!=null&&(u.callback=t),e=Ut(a,u,l),e!==null&&(Xa(e,a,l),af(e,a,l))},enqueueReplaceState:function(a,e,t){a=a._reactInternals;var l=ee(),u=qt(l);u.tag=1,u.payload=e,t!=null&&(u.callback=t),e=Ut(a,u,l),e!==null&&(Xa(e,a,l),af(e,a,l))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var t=ee(),l=qt(t);l.tag=2,e!=null&&(l.callback=e),e=Ut(a,l,t),e!==null&&(Xa(e,a,t),af(e,a,t))}};function vc(a,e,t,l,u,f,o){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(l,f,o):e.prototype&&e.prototype.isPureReactComponent?!mf(t,l)||!mf(u,f):!0}function bc(a,e,t,l){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,l),e.state!==a&&ys.enqueueReplaceState(e,e.state,null)}function cl(a,e){var t=e;if("ref"in e){t={};for(var l in e)l!=="ref"&&(t[l]=e[l])}if(a=a.defaultProps){t===e&&(t=oa({},t));for(var u in a)t[u]===void 0&&(t[u]=a[u])}return t}function Gp(a){Vo(a)}function _p(a){console.error(a)}function Pp(a){Vo(a)}function ad(a,e){try{var t=a.onUncaughtError;t(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function Ac(a,e,t){try{var l=a.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function vs(a,e,t){return t=qt(t),t.tag=3,t.payload={element:null},t.callback=function(){ad(a,e)},t}function Xp(a){return a=qt(a),a.tag=3,a}function Vp(a,e,t,l){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var f=l.value;a.payload=function(){return u(f)},a.callback=function(){Ac(e,t,l)}}var o=t.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(a.callback=function(){Ac(e,t,l),typeof u!="function"&&(Et===null?Et=new Set([this]):Et.add(this));var d=l.stack;this.componentDidCatch(l.value,{componentStack:d!==null?d:""})})}function qS(a,e,t,l,u){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=t.alternate,e!==null&&Lu(e,t,u,!0),t=le.current,t!==null){switch(t.tag){case 31:case 13:return pe===null?fd():t.alternate===null&&ca===0&&(ca=3),t.flags&=-257,t.flags|=65536,t.lanes=u,l===Ko?t.flags|=16384:(e=t.updateQueue,e===null?t.updateQueue=new Set([l]):e.add(l),Gn(a,l,u)),!1;case 22:return t.flags|=65536,l===Ko?t.flags|=16384:(e=t.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=e):(t=e.retryQueue,t===null?e.retryQueue=new Set([l]):t.add(l)),Gn(a,l,u)),!1}throw Error(I(435,t.tag))}return Gn(a,l,u),fd(),!1}if(_)return e=le.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=u,l!==is&&(a=Error(I(422),{cause:l}),hf(ce(a,t)))):(l!==is&&(e=Error(I(423),{cause:l}),hf(ce(e,t))),a=a.current.alternate,a.flags|=65536,u&=-u,a.lanes|=u,l=ce(l,t),u=vs(a.stateNode,l,u),Tn(a,u),ca!==4&&(ca=2)),!1;var f=Error(I(520),{cause:l});if(f=ce(f,t),of===null?of=[f]:of.push(f),ca!==4&&(ca=2),e===null)return!0;l=ce(l,t),t=e;do{switch(t.tag){case 3:return t.flags|=65536,a=u&-u,t.lanes|=a,a=vs(t.stateNode,l,a),Tn(t,a),!1;case 1:if(e=t.type,f=t.stateNode,(t.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Et===null||!Et.has(f))))return t.flags|=65536,u&=-u,t.lanes|=u,u=Xp(u),Vp(u,a,t,l),Tn(t,u),!1}t=t.return}while(t!==null);return!1}var vi=Error(I(461)),xa=!1;function Ta(a,e,t,l){e.child=a===null?fp(e,null,t,l):il(e,a.child,t,l)}function Mc(a,e,t,l,u){t=t.render;var f=e.ref;if("ref"in l){var o={};for(var d in l)d!=="ref"&&(o[d]=l[d])}else o=l;return sl(e),l=ri(a,e,t,o,f,u),d=ci(),a!==null&&!xa?(mi(a,e,u),dt(a,e,u)):(_&&d&&li(e),e.flags|=1,Ta(a,e,l,u),e.child)}function Dc(a,e,t,l,u){if(a===null){var f=t.type;return typeof f=="function"&&!ti(f)&&f.defaultProps===void 0&&t.compare===null?(e.tag=15,e.type=f,Zp(a,e,f,l,u)):(a=Bo(t.type,null,l,e,e.mode,u),a.ref=e.ref,a.return=e,e.child=a)}if(f=a.child,!bi(a,u)){var o=f.memoizedProps;if(t=t.compare,t=t!==null?t:mf,t(o,l)&&a.ref===e.ref)return dt(a,e,u)}return e.flags|=1,a=et(f,l),a.ref=e.ref,a.return=e,e.child=a}function Zp(a,e,t,l,u){if(a!==null){var f=a.memoizedProps;if(mf(f,l)&&a.ref===e.ref)if(xa=!1,e.pendingProps=l=f,bi(a,u))(a.flags&131072)!==0&&(xa=!0);else return e.lanes=a.lanes,dt(a,e,u)}return bs(a,e,t,l,u)}function Yp(a,e,t,l){var u=l.children,f=a!==null?a.memoizedState:null;if(a===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((e.flags&128)!==0){if(f=f!==null?f.baseLanes|t:t,a!==null){for(l=e.child=a.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~f}else l=0,e.child=null;return Tc(a,e,f,t,l)}if((t&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&ko(e,f!==null?f.cachePool:null),f!==null?Lc(e,f):gs(),np(e);else return l=e.lanes=536870912,Tc(a,e,f!==null?f.baseLanes|t:t,t,l)}else f!==null?(ko(e,f.cachePool),Lc(e,f),At(e),e.memoizedState=null):(a!==null&&ko(e,null),gs(),At(e));return Ta(a,e,u,t),e.child}function Qu(a,e){return a!==null&&a.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Tc(a,e,t,l,u){var f=oi();return f=f===null?null:{parent:Ca._currentValue,pool:f},e.memoizedState={baseLanes:t,cachePool:f},a!==null&&ko(e,null),gs(),np(e),a!==null&&Lu(a,e,l,!0),e.childLanes=u,null}function Oo(a,e){return e=ed({mode:e.mode,children:e.children},a.mode),e.ref=a.ref,a.child=e,e.return=a,e}function Bc(a,e,t){return il(e,a.child,null,t),a=Oo(e,e.pendingProps),a.flags|=2,Ka(e),e.memoizedState=null,a}function US(a,e,t){var l=e.pendingProps,u=(e.flags&128)!==0;if(e.flags&=-129,a===null){if(_){if(l.mode==="hidden")return a=Oo(e,l),e.lanes=536870912,Qu(null,a);if(Ss(e),(a=fa)?(a=Nh(a,me),a=a!==null&&a.data==="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Gt!==null?{id:Re,overflow:Oe}:null,retryLane:536870912,hydrationErrors:null},t=Wm(a),t.return=e,e.child=t,ka=e,fa=null)):a=null,a===null)throw _t(e);return e.lanes=536870912,null}return Oo(e,l)}var f=a.memoizedState;if(f!==null){var o=f.dehydrated;if(Ss(e),u)if(e.flags&256)e.flags&=-257,e=Bc(a,e,t);else if(e.memoizedState!==null)e.child=a.child,e.flags|=128,e=null;else throw Error(I(558));else if(xa||Lu(a,e,t,!1),u=(t&a.childLanes)!==0,xa||u){if(l=W,l!==null&&(o=bm(l,t),o!==0&&o!==f.retryLane))throw f.retryLane=o,Ll(a,o),Xa(l,a,o),vi;fd(),e=Bc(a,e,t)}else a=f.treeContext,fa=he(o.nextSibling),ka=e,_=!0,Ot=null,me=!1,a!==null&&ap(e,a),e=Oo(e,l),e.flags|=4096;return e}return a=et(a.child,{mode:l.mode,children:l.children}),a.ref=e.ref,e.child=a,a.return=e,a}function qo(a,e){var t=e.ref;if(t===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(I(284));(a===null||a.ref!==t)&&(e.flags|=4194816)}}function bs(a,e,t,l,u){return sl(e),t=ri(a,e,t,l,void 0,u),l=ci(),a!==null&&!xa?(mi(a,e,u),dt(a,e,u)):(_&&l&&li(e),e.flags|=1,Ta(a,e,t,u),e.child)}function kc(a,e,t,l,u,f){return sl(e),e.updateQueue=null,t=ip(e,l,t,u),sp(a),l=ci(),a!==null&&!xa?(mi(a,e,f),dt(a,e,f)):(_&&l&&li(e),e.flags|=1,Ta(a,e,t,f),e.child)}function wc(a,e,t,l,u){if(sl(e),e.stateNode===null){var f=Zl,o=t.contextType;typeof o=="object"&&o!==null&&(f=wa(o)),f=new t(l,f),e.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ys,e.stateNode=f,f._reactInternals=e,f=e.stateNode,f.props=l,f.state=e.memoizedState,f.refs={},ni(e),o=t.contextType,f.context=typeof o=="object"&&o!==null?wa(o):Zl,f.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(kn(e,t,o,l),f.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(o=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),o!==f.state&&ys.enqueueReplaceState(f,f.state,null),tf(e,l,f,u),ef(),f.state=e.memoizedState),typeof f.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(a===null){f=e.stateNode;var d=e.memoizedProps,s=cl(t,d);f.props=s;var i=f.context,g=t.contextType;o=Zl,typeof g=="object"&&g!==null&&(o=wa(g));var S=t.getDerivedStateFromProps;g=typeof S=="function"||typeof f.getSnapshotBeforeUpdate=="function",d=e.pendingProps!==d,g||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(d||i!==o)&&bc(e,f,l,o),yt=!1;var m=e.memoizedState;f.state=m,tf(e,l,f,u),ef(),i=e.memoizedState,d||m!==i||yt?(typeof S=="function"&&(kn(e,t,S,l),i=e.memoizedState),(s=yt||vc(e,t,s,l,m,i,o))?(g||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(e.flags|=4194308)):(typeof f.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=i),f.props=l,f.state=i,f.context=o,l=s):(typeof f.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{f=e.stateNode,hs(a,e),o=e.memoizedProps,g=cl(t,o),f.props=g,S=e.pendingProps,m=f.context,i=t.contextType,s=Zl,typeof i=="object"&&i!==null&&(s=wa(i)),d=t.getDerivedStateFromProps,(i=typeof d=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(o!==S||m!==s)&&bc(e,f,l,s),yt=!1,m=e.memoizedState,f.state=m,tf(e,l,f,u),ef();var L=e.memoizedState;o!==S||m!==L||yt||a!==null&&a.dependencies!==null&&Qo(a.dependencies)?(typeof d=="function"&&(kn(e,t,d,l),L=e.memoizedState),(g=yt||vc(e,t,g,l,m,L,s)||a!==null&&a.dependencies!==null&&Qo(a.dependencies))?(i||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(l,L,s),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(l,L,s)),typeof f.componentDidUpdate=="function"&&(e.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof f.componentDidUpdate!="function"||o===a.memoizedProps&&m===a.memoizedState||(e.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||o===a.memoizedProps&&m===a.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=L),f.props=l,f.state=L,f.context=s,l=g):(typeof f.componentDidUpdate!="function"||o===a.memoizedProps&&m===a.memoizedState||(e.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||o===a.memoizedProps&&m===a.memoizedState||(e.flags|=1024),l=!1)}return f=l,qo(a,e),l=(e.flags&128)!==0,f||l?(f=e.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:f.render(),e.flags|=1,a!==null&&l?(e.child=il(e,a.child,null,u),e.child=il(e,null,t,u)):Ta(a,e,t,u),e.memoizedState=f.state,a=e.child):a=dt(a,e,u),a}function Rc(a,e,t,l){return nl(),e.flags|=256,Ta(a,e,t,l),e.child}var wn={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Rn(a){return{baseLanes:a,cachePool:tp()}}function On(a,e,t){return a=a!==null?a.childLanes&~t:0,e&&(a|=Ja),a}function Qp(a,e,t){var l=e.pendingProps,u=!1,f=(e.flags&128)!==0,o;if((o=f)||(o=a!==null&&a.memoizedState===null?!1:(pa.current&2)!==0),o&&(u=!0,e.flags&=-129),o=(e.flags&32)!==0,e.flags&=-33,a===null){if(_){if(u?bt(e):At(e),(a=fa)?(a=Nh(a,me),a=a!==null&&a.data!=="&"?a:null,a!==null&&(e.memoizedState={dehydrated:a,treeContext:Gt!==null?{id:Re,overflow:Oe}:null,retryLane:536870912,hydrationErrors:null},t=Wm(a),t.return=e,e.child=t,ka=e,fa=null)):a=null,a===null)throw _t(e);return zs(a)?e.lanes=32:e.lanes=536870912,null}var d=l.children;return l=l.fallback,u?(At(e),u=e.mode,d=ed({mode:"hidden",children:d},u),l=ul(l,u,t,null),d.return=e,l.return=e,d.sibling=l,e.child=d,l=e.child,l.memoizedState=Rn(t),l.childLanes=On(a,o,t),e.memoizedState=wn,Qu(null,l)):(bt(e),As(e,d))}var s=a.memoizedState;if(s!==null&&(d=s.dehydrated,d!==null)){if(f)e.flags&256?(bt(e),e.flags&=-257,e=qn(a,e,t)):e.memoizedState!==null?(At(e),e.child=a.child,e.flags|=128,e=null):(At(e),d=l.fallback,u=e.mode,l=ed({mode:"visible",children:l.children},u),d=ul(d,u,t,null),d.flags|=2,l.return=e,d.return=e,l.sibling=d,e.child=l,il(e,a.child,null,t),l=e.child,l.memoizedState=Rn(t),l.childLanes=On(a,o,t),e.memoizedState=wn,e=Qu(null,l));else if(bt(e),zs(d)){if(o=d.nextSibling&&d.nextSibling.dataset,o)var i=o.dgst;o=i,l=Error(I(419)),l.stack="",l.digest=o,hf({value:l,source:null,stack:null}),e=qn(a,e,t)}else if(xa||Lu(a,e,t,!1),o=(t&a.childLanes)!==0,xa||o){if(o=W,o!==null&&(l=bm(o,t),l!==0&&l!==s.retryLane))throw s.retryLane=l,Ll(a,l),Xa(o,a,l),vi;Hs(d)||fd(),e=qn(a,e,t)}else Hs(d)?(e.flags|=192,e.child=a.child,e=null):(a=s.treeContext,fa=he(d.nextSibling),ka=e,_=!0,Ot=null,me=!1,a!==null&&ap(e,a),e=As(e,l.children),e.flags|=4096);return e}return u?(At(e),d=l.fallback,u=e.mode,s=a.child,i=s.sibling,l=et(s,{mode:"hidden",children:l.children}),l.subtreeFlags=s.subtreeFlags&65011712,i!==null?d=et(i,d):(d=ul(d,u,t,null),d.flags|=2),d.return=e,l.return=e,l.sibling=d,e.child=l,Qu(null,l),l=e.child,d=a.child.memoizedState,d===null?d=Rn(t):(u=d.cachePool,u!==null?(s=Ca._currentValue,u=u.parent!==s?{parent:s,pool:s}:u):u=tp(),d={baseLanes:d.baseLanes|t,cachePool:u}),l.memoizedState=d,l.childLanes=On(a,o,t),e.memoizedState=wn,Qu(a.child,l)):(bt(e),t=a.child,a=t.sibling,t=et(t,{mode:"visible",children:l.children}),t.return=e,t.sibling=null,a!==null&&(o=e.deletions,o===null?(e.deletions=[a],e.flags|=16):o.push(a)),e.child=t,e.memoizedState=null,t)}function As(a,e){return e=ed({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function ed(a,e){return a=ja(22,a,null,e),a.lanes=0,a}function qn(a,e,t){return il(e,a.child,null,t),a=As(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function Oc(a,e,t){a.lanes|=e;var l=a.alternate;l!==null&&(l.lanes|=e),cs(a.return,e,t)}function Un(a,e,t,l,u,f){var o=a.memoizedState;o===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:u,treeForkCount:f}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=l,o.tail=t,o.tailMode=u,o.treeForkCount=f)}function Kp(a,e,t){var l=e.pendingProps,u=l.revealOrder,f=l.tail;l=l.children;var o=pa.current,d=(o&2)!==0;if(d?(o=o&1|2,e.flags|=128):o&=1,ea(pa,o),Ta(a,e,l,t),l=_?pf:0,!d&&a!==null&&(a.flags&128)!==0)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&Oc(a,t,e);else if(a.tag===19)Oc(a,t,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}switch(u){case"forwards":for(t=e.child,u=null;t!==null;)a=t.alternate,a!==null&&Jo(a)===null&&(u=t),t=t.sibling;t=u,t===null?(u=e.child,e.child=null):(u=t.sibling,t.sibling=null),Un(e,!1,u,t,f,l);break;case"backwards":case"unstable_legacy-backwards":for(t=null,u=e.child,e.child=null;u!==null;){if(a=u.alternate,a!==null&&Jo(a)===null){e.child=u;break}a=u.sibling,u.sibling=t,t=u,u=a}Un(e,!0,t,null,f,l);break;case"together":Un(e,!1,null,null,void 0,l);break;default:e.memoizedState=null}return e.child}function dt(a,e,t){if(a!==null&&(e.dependencies=a.dependencies),Xt|=e.lanes,(t&e.childLanes)===0)if(a!==null){if(Lu(a,e,t,!1),(t&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(I(153));if(e.child!==null){for(a=e.child,t=et(a,a.pendingProps),e.child=t,t.return=e;a.sibling!==null;)a=a.sibling,t=t.sibling=et(a,a.pendingProps),t.return=e;t.sibling=null}return e.child}function bi(a,e){return(a.lanes&e)!==0?!0:(a=a.dependencies,!!(a!==null&&Qo(a)))}function ES(a,e,t){switch(e.tag){case 3:Go(e,e.stateNode.containerInfo),vt(e,Ca,a.memoizedState.cache),nl();break;case 27:case 5:$n(e);break;case 4:Go(e,e.stateNode.containerInfo);break;case 10:vt(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Ss(e),null;break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(bt(e),e.flags|=128,null):(t&e.child.childLanes)!==0?Qp(a,e,t):(bt(e),a=dt(a,e,t),a!==null?a.sibling:null);bt(e);break;case 19:var u=(a.flags&128)!==0;if(l=(t&e.childLanes)!==0,l||(Lu(a,e,t,!1),l=(t&e.childLanes)!==0),u){if(l)return Kp(a,e,t);e.flags|=128}if(u=e.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ea(pa,pa.current),l)break;return null;case 22:return e.lanes=0,Yp(a,e,t,e.pendingProps);case 24:vt(e,Ca,a.memoizedState.cache)}return dt(a,e,t)}function jp(a,e,t){if(a!==null)if(a.memoizedProps!==e.pendingProps)xa=!0;else{if(!bi(a,t)&&(e.flags&128)===0)return xa=!1,ES(a,e,t);xa=(a.flags&131072)!==0}else xa=!1,_&&(e.flags&1048576)!==0&&$m(e,pf,e.index);switch(e.lanes=0,e.tag){case 16:a:{var l=e.pendingProps;if(a=el(e.elementType),e.type=a,typeof a=="function")ti(a)?(l=cl(a,l),e.tag=1,e=wc(null,e,a,l,t)):(e.tag=0,e=bs(null,e,a,l,t));else{if(a!=null){var u=a.$$typeof;if(u===_s){e.tag=11,e=Mc(null,e,a,l,t);break a}else if(u===Ps){e.tag=14,e=Dc(null,e,a,l,t);break a}}throw e=Jn(a)||a,Error(I(306,e,""))}}return e;case 0:return bs(a,e,e.type,e.pendingProps,t);case 1:return l=e.type,u=cl(l,e.pendingProps),wc(a,e,l,u,t);case 3:a:{if(Go(e,e.stateNode.containerInfo),a===null)throw Error(I(387));l=e.pendingProps;var f=e.memoizedState;u=f.element,hs(a,e),tf(e,l,null,t);var o=e.memoizedState;if(l=o.cache,vt(e,Ca,l),l!==f.cache&&ms(e,[Ca],t,!0),ef(),l=o.element,f.isDehydrated)if(f={element:l,isDehydrated:!1,cache:o.cache},e.updateQueue.baseState=f,e.memoizedState=f,e.flags&256){e=Rc(a,e,l,t);break a}else if(l!==u){u=ce(Error(I(424)),e),hf(u),e=Rc(a,e,l,t);break a}else for(a=e.stateNode.containerInfo,a.nodeType===9?a=a.body:a=a.nodeName==="HTML"?a.ownerDocument.body:a,fa=he(a.firstChild),ka=e,_=!0,Ot=null,me=!0,t=fp(e,null,l,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(nl(),l===u){e=dt(a,e,t);break a}Ta(a,e,l,t)}e=e.child}return e;case 26:return qo(a,e),a===null?(t=em(e.type,null,e.pendingProps,null))?e.memoizedState=t:_||(t=e.type,a=e.pendingProps,l=sd(Rt.current).createElement(t),l[Ba]=e,l[Va]=a,Ra(l,t,a),ba(l),e.stateNode=l):e.memoizedState=em(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return $n(e),a===null&&_&&(l=e.stateNode=Fh(e.type,e.pendingProps,Rt.current),ka=e,me=!0,u=fa,Zt(e.type)?(Ns=u,fa=he(l.firstChild)):fa=u),Ta(a,e,e.pendingProps.children,t),qo(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&_&&((u=l=fa)&&(l=iC(l,e.type,e.pendingProps,me),l!==null?(e.stateNode=l,ka=e,fa=he(l.firstChild),me=!1,u=!0):u=!1),u||_t(e)),$n(e),u=e.type,f=e.pendingProps,o=a!==null?a.memoizedProps:null,l=f.children,Us(u,f)?l=null:o!==null&&Us(u,o)&&(e.flags|=32),e.memoizedState!==null&&(u=ri(a,e,DS,null,null,t),If._currentValue=u),qo(a,e),Ta(a,e,l,t),e.child;case 6:return a===null&&_&&((a=t=fa)&&(t=rC(t,e.pendingProps,me),t!==null?(e.stateNode=t,ka=e,fa=null,a=!0):a=!1),a||_t(e)),null;case 13:return Qp(a,e,t);case 4:return Go(e,e.stateNode.containerInfo),l=e.pendingProps,a===null?e.child=il(e,null,l,t):Ta(a,e,l,t),e.child;case 11:return Mc(a,e,e.type,e.pendingProps,t);case 7:return Ta(a,e,e.pendingProps,t),e.child;case 8:return Ta(a,e,e.pendingProps.children,t),e.child;case 12:return Ta(a,e,e.pendingProps.children,t),e.child;case 10:return l=e.pendingProps,vt(e,e.type,l.value),Ta(a,e,l.children,t),e.child;case 9:return u=e.type._context,l=e.pendingProps.children,sl(e),u=wa(u),l=l(u),e.flags|=1,Ta(a,e,l,t),e.child;case 14:return Dc(a,e,e.type,e.pendingProps,t);case 15:return Zp(a,e,e.type,e.pendingProps,t);case 19:return Kp(a,e,t);case 31:return US(a,e,t);case 22:return Yp(a,e,t,e.pendingProps);case 24:return sl(e),l=wa(Ca),a===null?(u=oi(),u===null&&(u=W,f=fi(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=t),u=f),e.memoizedState={parent:l,cache:u},ni(e),vt(e,Ca,u)):((a.lanes&t)!==0&&(hs(a,e),tf(e,null,null,t),ef()),u=a.memoizedState,f=e.memoizedState,u.parent!==l?(u={parent:l,cache:l},e.memoizedState=u,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=u),vt(e,Ca,l)):(l=f.cache,vt(e,Ca,l),l!==u.cache&&ms(e,[Ca],t,!0))),Ta(a,e,e.pendingProps.children,t),e.child;case 29:throw e.pendingProps}throw Error(I(156,e.tag))}function Ze(a){a.flags|=4}function En(a,e,t,l,u){if((e=(a.mode&32)!==0)&&(e=!1),e){if(a.flags|=16777216,(u&335544128)===u)if(a.stateNode.complete)a.flags|=8192;else if(xh())a.flags|=8192;else throw ol=Ko,di}else a.flags&=-16777217}function qc(a,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)a.flags&=-16777217;else if(a.flags|=16777216,!Ph(e))if(xh())a.flags|=8192;else throw ol=Ko,di}function So(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?Im():536870912,a.lanes|=e,su|=e)}function Gu(a,e){if(!_)switch(a.tailMode){case"hidden":e=a.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?a.tail=null:t.sibling=null;break;case"collapsed":t=a.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:l.sibling=null}}function ua(a){var e=a.alternate!==null&&a.alternate.child===a.child,t=0,l=0;if(e)for(var u=a.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags&65011712,l|=u.flags&65011712,u.return=a,u=u.sibling;else for(u=a.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=a,u=u.sibling;return a.subtreeFlags|=l,a.childLanes=t,e}function HS(a,e,t){var l=e.pendingProps;switch(ui(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ua(e),null;case 1:return ua(e),null;case 3:return t=e.stateNode,l=null,a!==null&&(l=a.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),tt(Ca),lu(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(a===null||a.child===null)&&(ql(e)?Ze(e):a===null||a.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Dn())),ua(e),null;case 26:var u=e.type,f=e.memoizedState;return a===null?(Ze(e),f!==null?(ua(e),qc(e,f)):(ua(e),En(e,u,null,l,t))):f?f!==a.memoizedState?(Ze(e),ua(e),qc(e,f)):(ua(e),e.flags&=-16777217):(a=a.memoizedProps,a!==l&&Ze(e),ua(e),En(e,u,a,l,t)),null;case 27:if(_o(e),t=Rt.current,u=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&Ze(e);else{if(!l){if(e.stateNode===null)throw Error(I(166));return ua(e),null}a=Ue.current,ql(e)?sc(e,a):(a=Fh(u,l,t),e.stateNode=a,Ze(e))}return ua(e),null;case 5:if(_o(e),u=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&Ze(e);else{if(!l){if(e.stateNode===null)throw Error(I(166));return ua(e),null}if(f=Ue.current,ql(e))sc(e,f);else{var o=sd(Rt.current);switch(f){case 1:f=o.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=o.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=o.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=o.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=o.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof l.is=="string"?o.createElement("select",{is:l.is}):o.createElement("select"),l.multiple?f.multiple=!0:l.size&&(f.size=l.size);break;default:f=typeof l.is=="string"?o.createElement(u,{is:l.is}):o.createElement(u)}}f[Ba]=e,f[Va]=l;a:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)f.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break a;for(;o.sibling===null;){if(o.return===null||o.return===e)break a;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=f;a:switch(Ra(f,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break a;case"img":l=!0;break a;default:l=!1}l&&Ze(e)}}return ua(e),En(e,e.type,a===null?null:a.memoizedProps,e.pendingProps,t),null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==l&&Ze(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(I(166));if(a=Rt.current,ql(e)){if(a=e.stateNode,t=e.memoizedProps,l=null,u=ka,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}a[Ba]=e,a=!!(a.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||Eh(a.nodeValue,t)),a||_t(e,!0)}else a=sd(a).createTextNode(l),a[Ba]=e,e.stateNode=a}return ua(e),null;case 31:if(t=e.memoizedState,a===null||a.memoizedState!==null){if(l=ql(e),t!==null){if(a===null){if(!l)throw Error(I(318));if(a=e.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(I(557));a[Ba]=e}else nl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ua(e),a=!1}else t=Dn(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),a=!0;if(!a)return e.flags&256?(Ka(e),e):(Ka(e),null);if((e.flags&128)!==0)throw Error(I(558))}return ua(e),null;case 13:if(l=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(u=ql(e),l!==null&&l.dehydrated!==null){if(a===null){if(!u)throw Error(I(318));if(u=e.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(I(317));u[Ba]=e}else nl(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ua(e),u=!1}else u=Dn(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=u),u=!0;if(!u)return e.flags&256?(Ka(e),e):(Ka(e),null)}return Ka(e),(e.flags&128)!==0?(e.lanes=t,e):(t=l!==null,a=a!==null&&a.memoizedState!==null,t&&(l=e.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),f=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(f=l.memoizedState.cachePool.pool),f!==u&&(l.flags|=2048)),t!==a&&t&&(e.child.flags|=8192),So(e,e.updateQueue),ua(e),null);case 4:return lu(),a===null&&wi(e.stateNode.containerInfo),ua(e),null;case 10:return tt(e.type),ua(e),null;case 19:if(Aa(pa),l=e.memoizedState,l===null)return ua(e),null;if(u=(e.flags&128)!==0,f=l.rendering,f===null)if(u)Gu(l,!1);else{if(ca!==0||a!==null&&(a.flags&128)!==0)for(a=e.child;a!==null;){if(f=Jo(a),f!==null){for(e.flags|=128,Gu(l,!1),a=f.updateQueue,e.updateQueue=a,So(e,a),e.subtreeFlags=0,a=t,t=e.child;t!==null;)Jm(t,a),t=t.sibling;return ea(pa,pa.current&1|2),_&&je(e,l.treeForkCount),e.child}a=a.sibling}l.tail!==null&&Wa()>ld&&(e.flags|=128,u=!0,Gu(l,!1),e.lanes=4194304)}else{if(!u)if(a=Jo(f),a!==null){if(e.flags|=128,u=!0,a=a.updateQueue,e.updateQueue=a,So(e,a),Gu(l,!0),l.tail===null&&l.tailMode==="hidden"&&!f.alternate&&!_)return ua(e),null}else 2*Wa()-l.renderingStartTime>ld&&t!==536870912&&(e.flags|=128,u=!0,Gu(l,!1),e.lanes=4194304);l.isBackwards?(f.sibling=e.child,e.child=f):(a=l.last,a!==null?a.sibling=f:e.child=f,l.last=f)}return l.tail!==null?(a=l.tail,l.rendering=a,l.tail=a.sibling,l.renderingStartTime=Wa(),a.sibling=null,t=pa.current,ea(pa,u?t&1|2:t&1),_&&je(e,l.treeForkCount),a):(ua(e),null);case 22:case 23:return Ka(e),si(),l=e.memoizedState!==null,a!==null?a.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?(t&536870912)!==0&&(e.flags&128)===0&&(ua(e),e.subtreeFlags&6&&(e.flags|=8192)):ua(e),t=e.updateQueue,t!==null&&So(e,t.retryQueue),t=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==t&&(e.flags|=2048),a!==null&&Aa(fl),null;case 24:return t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),tt(Ca),ua(e),null;case 25:return null;case 30:return null}throw Error(I(156,e.tag))}function zS(a,e){switch(ui(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return tt(Ca),lu(),a=e.flags,(a&65536)!==0&&(a&128)===0?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return _o(e),null;case 31:if(e.memoizedState!==null){if(Ka(e),e.alternate===null)throw Error(I(340));nl()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 13:if(Ka(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(I(340));nl()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return Aa(pa),null;case 4:return lu(),null;case 10:return tt(e.type),null;case 22:case 23:return Ka(e),si(),a!==null&&Aa(fl),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return tt(Ca),null;case 25:return null;default:return null}}function Jp(a,e){switch(ui(e),e.tag){case 3:tt(Ca),lu();break;case 26:case 27:case 5:_o(e);break;case 4:lu();break;case 31:e.memoizedState!==null&&Ka(e);break;case 13:Ka(e);break;case 19:Aa(pa);break;case 10:tt(e.type);break;case 22:case 23:Ka(e),si(),a!==null&&Aa(fl);break;case 24:tt(Ca)}}function Rf(a,e){try{var t=e.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var u=l.next;t=u;do{if((t.tag&a)===a){l=void 0;var f=t.create,o=t.inst;l=f(),o.destroy=l}t=t.next}while(t!==u)}}catch(d){Q(e,e.return,d)}}function Pt(a,e,t){try{var l=e.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var f=u.next;l=f;do{if((l.tag&a)===a){var o=l.inst,d=o.destroy;if(d!==void 0){o.destroy=void 0,u=e;var s=t,i=d;try{i()}catch(g){Q(u,s,g)}}}l=l.next}while(l!==f)}}catch(g){Q(e,e.return,g)}}function Wp(a){var e=a.updateQueue;if(e!==null){var t=a.stateNode;try{dp(e,t)}catch(l){Q(a,a.return,l)}}}function $p(a,e,t){t.props=cl(a.type,a.memoizedProps),t.state=a.memoizedState;try{t.componentWillUnmount()}catch(l){Q(a,e,l)}}function uf(a,e){try{var t=a.ref;if(t!==null){switch(a.tag){case 26:case 27:case 5:var l=a.stateNode;break;case 30:l=a.stateNode;break;default:l=a.stateNode}typeof t=="function"?a.refCleanup=t(l):t.current=l}}catch(u){Q(a,e,u)}}function qe(a,e){var t=a.ref,l=a.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(u){Q(a,e,u)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){Q(a,e,u)}else t.current=null}function ah(a){var e=a.type,t=a.memoizedProps,l=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break a;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(u){Q(a,a.return,u)}}function Hn(a,e,t){try{var l=a.stateNode;uC(l,a.type,t,e),l[Va]=e}catch(u){Q(a,a.return,u)}}function eh(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Zt(a.type)||a.tag===4}function zn(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||eh(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Zt(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function Ms(a,e,t){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(a,e):(e=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,e.appendChild(a),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=$e));else if(l!==4&&(l===27&&Zt(a.type)&&(t=a.stateNode,e=null),a=a.child,a!==null))for(Ms(a,e,t),a=a.sibling;a!==null;)Ms(a,e,t),a=a.sibling}function td(a,e,t){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?t.insertBefore(a,e):t.appendChild(a);else if(l!==4&&(l===27&&Zt(a.type)&&(t=a.stateNode),a=a.child,a!==null))for(td(a,e,t),a=a.sibling;a!==null;)td(a,e,t),a=a.sibling}function th(a){var e=a.stateNode,t=a.memoizedProps;try{for(var l=a.type,u=e.attributes;u.length;)e.removeAttributeNode(u[0]);Ra(e,l,t),e[Ba]=a,e[Va]=t}catch(f){Q(a,a.return,f)}}var Je=!1,Sa=!1,Nn=!1,Uc=typeof WeakSet=="function"?WeakSet:Set,va=null;function NS(a,e){if(a=a.containerInfo,Os=md,a=Pm(a),$s(a)){if("selectionStart"in a)var t={start:a.selectionStart,end:a.selectionEnd};else a:{t=(t=a.ownerDocument)&&t.defaultView||window;var l=t.getSelection&&t.getSelection();if(l&&l.rangeCount!==0){t=l.anchorNode;var u=l.anchorOffset,f=l.focusNode;l=l.focusOffset;try{t.nodeType,f.nodeType}catch{t=null;break a}var o=0,d=-1,s=-1,i=0,g=0,S=a,m=null;e:for(;;){for(var L;S!==t||u!==0&&S.nodeType!==3||(d=o+u),S!==f||l!==0&&S.nodeType!==3||(s=o+l),S.nodeType===3&&(o+=S.nodeValue.length),(L=S.firstChild)!==null;)m=S,S=L;for(;;){if(S===a)break e;if(m===t&&++i===u&&(d=o),m===f&&++g===l&&(s=o),(L=S.nextSibling)!==null)break;S=m,m=S.parentNode}S=L}t=d===-1||s===-1?null:{start:d,end:s}}else t=null}t=t||{start:0,end:0}}else t=null;for(qs={focusedElem:a,selectionRange:t},md=!1,va=e;va!==null;)if(e=va,a=e.child,(e.subtreeFlags&1028)!==0&&a!==null)a.return=e,va=a;else for(;va!==null;){switch(e=va,f=e.alternate,a=e.flags,e.tag){case 0:if((a&4)!==0&&(a=e.updateQueue,a=a!==null?a.events:null,a!==null))for(t=0;t<a.length;t++)u=a[t],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((a&1024)!==0&&f!==null){a=void 0,t=e,u=f.memoizedProps,f=f.memoizedState,l=t.stateNode;try{var y=cl(t.type,u);a=l.getSnapshotBeforeUpdate(y,f),l.__reactInternalSnapshotBeforeUpdate=a}catch(b){Q(t,t.return,b)}}break;case 3:if((a&1024)!==0){if(a=e.stateNode.containerInfo,t=a.nodeType,t===9)Es(a);else if(t===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":Es(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((a&1024)!==0)throw Error(I(163))}if(a=e.sibling,a!==null){a.return=e.return,va=a;break}va=e.return}}function lh(a,e,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Qe(a,t),l&4&&Rf(5,t);break;case 1:if(Qe(a,t),l&4)if(a=t.stateNode,e===null)try{a.componentDidMount()}catch(o){Q(t,t.return,o)}else{var u=cl(t.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(u,e,a.__reactInternalSnapshotBeforeUpdate)}catch(o){Q(t,t.return,o)}}l&64&&Wp(t),l&512&&uf(t,t.return);break;case 3:if(Qe(a,t),l&64&&(a=t.updateQueue,a!==null)){if(e=null,t.child!==null)switch(t.child.tag){case 27:case 5:e=t.child.stateNode;break;case 1:e=t.child.stateNode}try{dp(a,e)}catch(o){Q(t,t.return,o)}}break;case 27:e===null&&l&4&&th(t);case 26:case 5:Qe(a,t),e===null&&l&4&&ah(t),l&512&&uf(t,t.return);break;case 12:Qe(a,t);break;case 31:Qe(a,t),l&4&&oh(a,t);break;case 13:Qe(a,t),l&4&&dh(a,t),l&64&&(a=t.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(t=QS.bind(null,t),cC(a,t))));break;case 22:if(l=t.memoizedState!==null||Je,!l){e=e!==null&&e.memoizedState!==null||Sa,u=Je;var f=Sa;Je=l,(Sa=e)&&!f?Ke(a,t,(t.subtreeFlags&8772)!==0):Qe(a,t),Je=u,Sa=f}break;case 30:break;default:Qe(a,t)}}function uh(a){var e=a.alternate;e!==null&&(a.alternate=null,uh(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Ys(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var na=null,_a=!1;function Ye(a,e,t){for(t=t.child;t!==null;)fh(a,e,t),t=t.sibling}function fh(a,e,t){if($a&&typeof $a.onCommitFiberUnmount=="function")try{$a.onCommitFiberUnmount(Af,t)}catch{}switch(t.tag){case 26:Sa||qe(t,e),Ye(a,e,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Sa||qe(t,e);var l=na,u=_a;Zt(t.type)&&(na=t.stateNode,_a=!1),Ye(a,e,t),nf(t.stateNode),na=l,_a=u;break;case 5:Sa||qe(t,e);case 6:if(l=na,u=_a,na=null,Ye(a,e,t),na=l,_a=u,na!==null)if(_a)try{(na.nodeType===9?na.body:na.nodeName==="HTML"?na.ownerDocument.body:na).removeChild(t.stateNode)}catch(f){Q(t,e,f)}else try{na.removeChild(t.stateNode)}catch(f){Q(t,e,f)}break;case 18:na!==null&&(_a?(a=na,jc(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,t.stateNode),mu(a)):jc(na,t.stateNode));break;case 4:l=na,u=_a,na=t.stateNode.containerInfo,_a=!0,Ye(a,e,t),na=l,_a=u;break;case 0:case 11:case 14:case 15:Pt(2,t,e),Sa||Pt(4,t,e),Ye(a,e,t);break;case 1:Sa||(qe(t,e),l=t.stateNode,typeof l.componentWillUnmount=="function"&&$p(t,e,l)),Ye(a,e,t);break;case 21:Ye(a,e,t);break;case 22:Sa=(l=Sa)||t.memoizedState!==null,Ye(a,e,t),Sa=l;break;default:Ye(a,e,t)}}function oh(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null))){a=a.dehydrated;try{mu(a)}catch(t){Q(e,e.return,t)}}}function dh(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{mu(a)}catch(t){Q(e,e.return,t)}}function FS(a){switch(a.tag){case 31:case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new Uc),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new Uc),e;default:throw Error(I(435,a.tag))}}function Co(a,e){var t=FS(a);e.forEach(function(l){if(!t.has(l)){t.add(l);var u=KS.bind(null,a,l);l.then(u,u)}})}function Fa(a,e){var t=e.deletions;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l],f=a,o=e,d=o;a:for(;d!==null;){switch(d.tag){case 27:if(Zt(d.type)){na=d.stateNode,_a=!1;break a}break;case 5:na=d.stateNode,_a=!1;break a;case 3:case 4:na=d.stateNode.containerInfo,_a=!0;break a}d=d.return}if(na===null)throw Error(I(160));fh(f,o,u),na=null,_a=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)nh(e,a),e=e.sibling}var be=null;function nh(a,e){var t=a.alternate,l=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Fa(e,a),Ga(a),l&4&&(Pt(3,a,a.return),Rf(3,a),Pt(5,a,a.return));break;case 1:Fa(e,a),Ga(a),l&512&&(Sa||t===null||qe(t,t.return)),l&64&&Je&&(a=a.updateQueue,a!==null&&(l=a.callbacks,l!==null&&(t=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=t===null?l:t.concat(l))));break;case 26:var u=be;if(Fa(e,a),Ga(a),l&512&&(Sa||t===null||qe(t,t.return)),l&4){var f=t!==null?t.memoizedState:null;if(l=a.memoizedState,t===null)if(l===null)if(a.stateNode===null){a:{l=a.type,t=a.memoizedProps,u=u.ownerDocument||u;e:switch(l){case"title":f=u.getElementsByTagName("title")[0],(!f||f[Tf]||f[Ba]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(l),u.head.insertBefore(f,u.querySelector("head > title"))),Ra(f,l,t),f[Ba]=a,ba(f),l=f;break a;case"link":var o=lm("link","href",u).get(l+(t.href||""));if(o){for(var d=0;d<o.length;d++)if(f=o[d],f.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&f.getAttribute("rel")===(t.rel==null?null:t.rel)&&f.getAttribute("title")===(t.title==null?null:t.title)&&f.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(d,1);break e}}f=u.createElement(l),Ra(f,l,t),u.head.appendChild(f);break;case"meta":if(o=lm("meta","content",u).get(l+(t.content||""))){for(d=0;d<o.length;d++)if(f=o[d],f.getAttribute("content")===(t.content==null?null:""+t.content)&&f.getAttribute("name")===(t.name==null?null:t.name)&&f.getAttribute("property")===(t.property==null?null:t.property)&&f.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&f.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(d,1);break e}}f=u.createElement(l),Ra(f,l,t),u.head.appendChild(f);break;default:throw Error(I(468,l))}f[Ba]=a,ba(f),l=f}a.stateNode=l}else um(u,a.type,a.stateNode);else a.stateNode=tm(u,l,a.memoizedProps);else f!==l?(f===null?t.stateNode!==null&&(t=t.stateNode,t.parentNode.removeChild(t)):f.count--,l===null?um(u,a.type,a.stateNode):tm(u,l,a.memoizedProps)):l===null&&a.stateNode!==null&&Hn(a,a.memoizedProps,t.memoizedProps)}break;case 27:Fa(e,a),Ga(a),l&512&&(Sa||t===null||qe(t,t.return)),t!==null&&l&4&&Hn(a,a.memoizedProps,t.memoizedProps);break;case 5:if(Fa(e,a),Ga(a),l&512&&(Sa||t===null||qe(t,t.return)),a.flags&32){u=a.stateNode;try{fu(u,"")}catch(y){Q(a,a.return,y)}}l&4&&a.stateNode!=null&&(u=a.memoizedProps,Hn(a,u,t!==null?t.memoizedProps:u)),l&1024&&(Nn=!0);break;case 6:if(Fa(e,a),Ga(a),l&4){if(a.stateNode===null)throw Error(I(162));l=a.memoizedProps,t=a.stateNode;try{t.nodeValue=l}catch(y){Q(a,a.return,y)}}break;case 3:if(Ho=null,u=be,be=id(e.containerInfo),Fa(e,a),be=u,Ga(a),l&4&&t!==null&&t.memoizedState.isDehydrated)try{mu(e.containerInfo)}catch(y){Q(a,a.return,y)}Nn&&(Nn=!1,sh(a));break;case 4:l=be,be=id(a.stateNode.containerInfo),Fa(e,a),Ga(a),be=l;break;case 12:Fa(e,a),Ga(a);break;case 31:Fa(e,a),Ga(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,Co(a,l)));break;case 13:Fa(e,a),Ga(a),a.child.flags&8192&&a.memoizedState!==null!=(t!==null&&t.memoizedState!==null)&&(Md=Wa()),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,Co(a,l)));break;case 22:u=a.memoizedState!==null;var s=t!==null&&t.memoizedState!==null,i=Je,g=Sa;if(Je=i||u,Sa=g||s,Fa(e,a),Sa=g,Je=i,Ga(a),l&8192)a:for(e=a.stateNode,e._visibility=u?e._visibility&-2:e._visibility|1,u&&(t===null||s||Je||Sa||tl(a)),t=null,e=a;;){if(e.tag===5||e.tag===26){if(t===null){s=t=e;try{if(f=s.stateNode,u)o=f.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none";else{d=s.stateNode;var S=s.memoizedProps.style,m=S!=null&&S.hasOwnProperty("display")?S.display:null;d.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(y){Q(s,s.return,y)}}}else if(e.tag===6){if(t===null){s=e;try{s.stateNode.nodeValue=u?"":s.memoizedProps}catch(y){Q(s,s.return,y)}}}else if(e.tag===18){if(t===null){s=e;try{var L=s.stateNode;u?Jc(L,!0):Jc(s.stateNode,!1)}catch(y){Q(s,s.return,y)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;t===e&&(t=null),e=e.return}t===e&&(t=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=a.updateQueue,l!==null&&(t=l.retryQueue,t!==null&&(l.retryQueue=null,Co(a,t))));break;case 19:Fa(e,a),Ga(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,Co(a,l)));break;case 30:break;case 21:break;default:Fa(e,a),Ga(a)}}function Ga(a){var e=a.flags;if(e&2){try{for(var t,l=a.return;l!==null;){if(eh(l)){t=l;break}l=l.return}if(t==null)throw Error(I(160));switch(t.tag){case 27:var u=t.stateNode,f=zn(a);td(a,f,u);break;case 5:var o=t.stateNode;t.flags&32&&(fu(o,""),t.flags&=-33);var d=zn(a);td(a,d,o);break;case 3:case 4:var s=t.stateNode.containerInfo,i=zn(a);Ms(a,i,s);break;default:throw Error(I(161))}}catch(g){Q(a,a.return,g)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function sh(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;sh(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function Qe(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)lh(a,e.alternate,e),e=e.sibling}function tl(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:Pt(4,e,e.return),tl(e);break;case 1:qe(e,e.return);var t=e.stateNode;typeof t.componentWillUnmount=="function"&&$p(e,e.return,t),tl(e);break;case 27:nf(e.stateNode);case 26:case 5:qe(e,e.return),tl(e);break;case 22:e.memoizedState===null&&tl(e);break;case 30:tl(e);break;default:tl(e)}a=a.sibling}}function Ke(a,e,t){for(t=t&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,u=a,f=e,o=f.flags;switch(f.tag){case 0:case 11:case 15:Ke(u,f,t),Rf(4,f);break;case 1:if(Ke(u,f,t),l=f,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(i){Q(l,l.return,i)}if(l=f,u=l.updateQueue,u!==null){var d=l.stateNode;try{var s=u.shared.hiddenCallbacks;if(s!==null)for(u.shared.hiddenCallbacks=null,u=0;u<s.length;u++)op(s[u],d)}catch(i){Q(l,l.return,i)}}t&&o&64&&Wp(f),uf(f,f.return);break;case 27:th(f);case 26:case 5:Ke(u,f,t),t&&l===null&&o&4&&ah(f),uf(f,f.return);break;case 12:Ke(u,f,t);break;case 31:Ke(u,f,t),t&&o&4&&oh(u,f);break;case 13:Ke(u,f,t),t&&o&4&&dh(u,f);break;case 22:f.memoizedState===null&&Ke(u,f,t),uf(f,f.return);break;case 30:break;default:Ke(u,f,t)}e=e.sibling}}function Ai(a,e){var t=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(t=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==t&&(a!=null&&a.refCount++,t!=null&&kf(t))}function Mi(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&kf(a))}function ve(a,e,t,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)ih(a,e,t,l),e=e.sibling}function ih(a,e,t,l){var u=e.flags;switch(e.tag){case 0:case 11:case 15:ve(a,e,t,l),u&2048&&Rf(9,e);break;case 1:ve(a,e,t,l);break;case 3:ve(a,e,t,l),u&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&kf(a)));break;case 12:if(u&2048){ve(a,e,t,l),a=e.stateNode;try{var f=e.memoizedProps,o=f.id,d=f.onPostCommit;typeof d=="function"&&d(o,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(s){Q(e,e.return,s)}}else ve(a,e,t,l);break;case 31:ve(a,e,t,l);break;case 13:ve(a,e,t,l);break;case 23:break;case 22:f=e.stateNode,o=e.alternate,e.memoizedState!==null?f._visibility&2?ve(a,e,t,l):ff(a,e):f._visibility&2?ve(a,e,t,l):(f._visibility|=2,El(a,e,t,l,(e.subtreeFlags&10256)!==0||!1)),u&2048&&Ai(o,e);break;case 24:ve(a,e,t,l),u&2048&&Mi(e.alternate,e);break;default:ve(a,e,t,l)}}function El(a,e,t,l,u){for(u=u&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var f=a,o=e,d=t,s=l,i=o.flags;switch(o.tag){case 0:case 11:case 15:El(f,o,d,s,u),Rf(8,o);break;case 23:break;case 22:var g=o.stateNode;o.memoizedState!==null?g._visibility&2?El(f,o,d,s,u):ff(f,o):(g._visibility|=2,El(f,o,d,s,u)),u&&i&2048&&Ai(o.alternate,o);break;case 24:El(f,o,d,s,u),u&&i&2048&&Mi(o.alternate,o);break;default:El(f,o,d,s,u)}e=e.sibling}}function ff(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var t=a,l=e,u=l.flags;switch(l.tag){case 22:ff(t,l),u&2048&&Ai(l.alternate,l);break;case 24:ff(t,l),u&2048&&Mi(l.alternate,l);break;default:ff(t,l)}e=e.sibling}}var Ku=8192;function Ul(a,e,t){if(a.subtreeFlags&Ku)for(a=a.child;a!==null;)rh(a,e,t),a=a.sibling}function rh(a,e,t){switch(a.tag){case 26:Ul(a,e,t),a.flags&Ku&&a.memoizedState!==null&&bC(t,be,a.memoizedState,a.memoizedProps);break;case 5:Ul(a,e,t);break;case 3:case 4:var l=be;be=id(a.stateNode.containerInfo),Ul(a,e,t),be=l;break;case 22:a.memoizedState===null&&(l=a.alternate,l!==null&&l.memoizedState!==null?(l=Ku,Ku=16777216,Ul(a,e,t),Ku=l):Ul(a,e,t));break;default:Ul(a,e,t)}}function ch(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function _u(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];va=l,ph(l,a)}ch(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)mh(a),a=a.sibling}function mh(a){switch(a.tag){case 0:case 11:case 15:_u(a),a.flags&2048&&Pt(9,a,a.return);break;case 3:_u(a);break;case 12:_u(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,Uo(a)):_u(a);break;default:_u(a)}}function Uo(a){var e=a.deletions;if((a.flags&16)!==0){if(e!==null)for(var t=0;t<e.length;t++){var l=e[t];va=l,ph(l,a)}ch(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:Pt(8,e,e.return),Uo(e);break;case 22:t=e.stateNode,t._visibility&2&&(t._visibility&=-3,Uo(e));break;default:Uo(e)}a=a.sibling}}function ph(a,e){for(;va!==null;){var t=va;switch(t.tag){case 0:case 11:case 15:Pt(8,t,e);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:kf(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,va=l;else a:for(t=a;va!==null;){l=va;var u=l.sibling,f=l.return;if(uh(l),l===t){va=null;break a}if(u!==null){u.return=f,va=u;break a}va=f}}}var GS={getCacheForType:function(a){var e=wa(Ca),t=e.data.get(a);return t===void 0&&(t=a(),e.data.set(a,t)),t},cacheSignal:function(){return wa(Ca).controller.signal}},_S=typeof WeakMap=="function"?WeakMap:Map,X=0,W=null,z=null,G=0,Y=0,Qa=null,Bt=!1,Su=!1,Di=!1,nt=0,ca=0,Xt=0,dl=0,Ti=0,Ja=0,su=0,of=null,Pa=null,Ds=!1,Md=0,hh=0,ld=1/0,ud=null,Et=null,Ia=0,Ht=null,iu=null,lt=0,Ts=0,Bs=null,Lh=null,df=0,ks=null;function ee(){return(X&2)!==0&&G!==0?G&-G:O.T!==null?ki():Am()}function gh(){if(Ja===0)if((G&536870912)===0||_){var a=so;so<<=1,(so&3932160)===0&&(so=262144),Ja=a}else Ja=536870912;return a=le.current,a!==null&&(a.flags|=32),Ja}function Xa(a,e,t){(a===W&&(Y===2||Y===9)||a.cancelPendingCommit!==null)&&(ru(a,0),kt(a,G,Ja,!1)),Df(a,t),((X&2)===0||a!==W)&&(a===W&&((X&2)===0&&(dl|=t),ca===4&&kt(a,G,Ja,!1)),He(a))}function Sh(a,e,t){if((X&6)!==0)throw Error(I(327));var l=!t&&(e&127)===0&&(e&a.expiredLanes)===0||Mf(a,e),u=l?VS(a,e):Fn(a,e,!0),f=l;do{if(u===0){Su&&!l&&kt(a,e,0,!1);break}else{if(t=a.current.alternate,f&&!PS(t)){u=Fn(a,e,!1),f=!1;continue}if(u===2){if(f=e,a.errorRecoveryDisabledLanes&f)var o=0;else o=a.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){e=o;a:{var d=a;u=of;var s=d.current.memoizedState.isDehydrated;if(s&&(ru(d,o).flags|=256),o=Fn(d,o,!1),o!==2){if(Di&&!s){d.errorRecoveryDisabledLanes|=f,dl|=f,u=4;break a}f=Pa,Pa=u,f!==null&&(Pa===null?Pa=f:Pa.push.apply(Pa,f))}u=o}if(f=!1,u!==2)continue}}if(u===1){ru(a,0),kt(a,e,0,!0);break}a:{switch(l=a,f=u,f){case 0:case 1:throw Error(I(345));case 4:if((e&4194048)!==e)break;case 6:kt(l,e,Ja,!Bt);break a;case 2:Pa=null;break;case 3:case 5:break;default:throw Error(I(329))}if((e&62914560)===e&&(u=Md+300-Wa(),10<u)){if(kt(l,e,Ja,!Bt),hd(l,0,!0)!==0)break a;lt=e,l.timeoutHandle=zh(Ec.bind(null,l,t,Pa,ud,Ds,e,Ja,dl,su,Bt,f,"Throttled",-0,0),u);break a}Ec(l,t,Pa,ud,Ds,e,Ja,dl,su,Bt,f,null,-0,0)}}break}while(!0);He(a)}function Ec(a,e,t,l,u,f,o,d,s,i,g,S,m,L){if(a.timeoutHandle=-1,S=e.subtreeFlags,S&8192||(S&16785408)===16785408){S={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$e},rh(e,f,S);var y=(f&62914560)===f?Md-Wa():(f&4194048)===f?hh-Wa():0;if(y=AC(S,y),y!==null){lt=f,a.cancelPendingCommit=y(zc.bind(null,a,e,f,t,l,u,o,d,s,g,S,null,m,L)),kt(a,f,o,!i);return}}zc(a,e,f,t,l,u,o,d,s)}function PS(a){for(var e=a;;){var t=e.tag;if((t===0||t===11||t===15)&&e.flags&16384&&(t=e.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var u=t[l],f=u.getSnapshot;u=u.value;try{if(!te(f(),u))return!1}catch{return!1}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function kt(a,e,t,l){e&=~Ti,e&=~dl,a.suspendedLanes|=e,a.pingedLanes&=~e,l&&(a.warmLanes|=e),l=a.expirationTimes;for(var u=e;0<u;){var f=31-ae(u),o=1<<f;l[f]=-1,u&=~o}t!==0&&ym(a,t,e)}function Dd(){return(X&6)===0?(Of(0,!1),!1):!0}function Bi(){if(z!==null){if(Y===0)var a=z.return;else a=z,at=gl=null,pi(a),au=null,Lf=0,a=z;for(;a!==null;)Jp(a.alternate,a),a=a.return;z=null}}function ru(a,e){var t=a.timeoutHandle;t!==-1&&(a.timeoutHandle=-1,dC(t)),t=a.cancelPendingCommit,t!==null&&(a.cancelPendingCommit=null,t()),lt=0,Bi(),W=a,z=t=et(a.current,null),G=e,Y=0,Qa=null,Bt=!1,Su=Mf(a,e),Di=!1,su=Ja=Ti=dl=Xt=ca=0,Pa=of=null,Ds=!1,(e&8)!==0&&(e|=e&32);var l=a.entangledLanes;if(l!==0)for(a=a.entanglements,l&=e;0<l;){var u=31-ae(l),f=1<<u;e|=a[u],l&=~f}return nt=e,Cd(),t}function Ch(a,e){E=null,O.H=Sf,e===gu||e===Id?(e=pc(),Y=3):e===di?(e=pc(),Y=4):Y=e===vi?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,Qa=e,z===null&&(ca=1,ad(a,ce(e,a.current)))}function xh(){var a=le.current;return a===null?!0:(G&4194048)===G?pe===null:(G&62914560)===G||(G&536870912)!==0?a===pe:!1}function Ih(){var a=O.H;return O.H=Sf,a===null?Sf:a}function yh(){var a=O.A;return O.A=GS,a}function fd(){ca=4,Bt||(G&4194048)!==G&&le.current!==null||(Su=!0),(Xt&134217727)===0&&(dl&134217727)===0||W===null||kt(W,G,Ja,!1)}function Fn(a,e,t){var l=X;X|=2;var u=Ih(),f=yh();(W!==a||G!==e)&&(ud=null,ru(a,e)),e=!1;var o=ca;a:do try{if(Y!==0&&z!==null){var d=z,s=Qa;switch(Y){case 8:Bi(),o=6;break a;case 3:case 2:case 9:case 6:le.current===null&&(e=!0);var i=Y;if(Y=0,Qa=null,Kl(a,d,s,i),t&&Su){o=0;break a}break;default:i=Y,Y=0,Qa=null,Kl(a,d,s,i)}}XS(),o=ca;break}catch(g){Ch(a,g)}while(!0);return e&&a.shellSuspendCounter++,at=gl=null,X=l,O.H=u,O.A=f,z===null&&(W=null,G=0,Cd()),o}function XS(){for(;z!==null;)vh(z)}function VS(a,e){var t=X;X|=2;var l=Ih(),u=yh();W!==a||G!==e?(ud=null,ld=Wa()+500,ru(a,e)):Su=Mf(a,e);a:do try{if(Y!==0&&z!==null){e=z;var f=Qa;e:switch(Y){case 1:Y=0,Qa=null,Kl(a,e,f,1);break;case 2:case 9:if(mc(f)){Y=0,Qa=null,Hc(e);break}e=function(){Y!==2&&Y!==9||W!==a||(Y=7),He(a)},f.then(e,e);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:mc(f)?(Y=0,Qa=null,Hc(e)):(Y=0,Qa=null,Kl(a,e,f,7));break;case 5:var o=null;switch(z.tag){case 26:o=z.memoizedState;case 5:case 27:var d=z;if(o?Ph(o):d.stateNode.complete){Y=0,Qa=null;var s=d.sibling;if(s!==null)z=s;else{var i=d.return;i!==null?(z=i,Td(i)):z=null}break e}}Y=0,Qa=null,Kl(a,e,f,5);break;case 6:Y=0,Qa=null,Kl(a,e,f,6);break;case 8:Bi(),ca=6;break a;default:throw Error(I(462))}}ZS();break}catch(g){Ch(a,g)}while(!0);return at=gl=null,O.H=l,O.A=u,X=t,z!==null?0:(W=null,G=0,Cd(),ca)}function ZS(){for(;z!==null&&!hg();)vh(z)}function vh(a){var e=jp(a.alternate,a,nt);a.memoizedProps=a.pendingProps,e===null?Td(a):z=e}function Hc(a){var e=a,t=e.alternate;switch(e.tag){case 15:case 0:e=kc(t,e,e.pendingProps,e.type,void 0,G);break;case 11:e=kc(t,e,e.pendingProps,e.type.render,e.ref,G);break;case 5:pi(e);default:Jp(t,e),e=z=Jm(e,nt),e=jp(t,e,nt)}a.memoizedProps=a.pendingProps,e===null?Td(a):z=e}function Kl(a,e,t,l){at=gl=null,pi(e),au=null,Lf=0;var u=e.return;try{if(qS(a,u,e,t,G)){ca=1,ad(a,ce(t,a.current)),z=null;return}}catch(f){if(u!==null)throw z=u,f;ca=1,ad(a,ce(t,a.current)),z=null;return}e.flags&32768?(_||l===1?a=!0:Su||(G&536870912)!==0?a=!1:(Bt=a=!0,(l===2||l===9||l===3||l===6)&&(l=le.current,l!==null&&l.tag===13&&(l.flags|=16384))),bh(e,a)):Td(e)}function Td(a){var e=a;do{if((e.flags&32768)!==0){bh(e,Bt);return}a=e.return;var t=HS(e.alternate,e,nt);if(t!==null){z=t;return}if(e=e.sibling,e!==null){z=e;return}z=e=a}while(e!==null);ca===0&&(ca=5)}function bh(a,e){do{var t=zS(a.alternate,a);if(t!==null){t.flags&=32767,z=t;return}if(t=a.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!e&&(a=a.sibling,a!==null)){z=a;return}z=a=t}while(a!==null);ca=6,z=null}function zc(a,e,t,l,u,f,o,d,s){a.cancelPendingCommit=null;do Bd();while(Ia!==0);if((X&6)!==0)throw Error(I(327));if(e!==null){if(e===a.current)throw Error(I(177));if(f=e.lanes|e.childLanes,f|=ai,Ag(a,t,f,o,d,s),a===W&&(z=W=null,G=0),iu=e,Ht=a,lt=t,Ts=f,Bs=u,Lh=l,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(a.callbackNode=null,a.callbackPriority=0,jS(Po,function(){return Bh(),null})):(a.callbackNode=null,a.callbackPriority=0),l=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||l){l=O.T,O.T=null,u=V.p,V.p=2,o=X,X|=4;try{NS(a,e,t)}finally{X=o,V.p=u,O.T=l}}Ia=1,Ah(),Mh(),Dh()}}function Ah(){if(Ia===1){Ia=0;var a=Ht,e=iu,t=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||t){t=O.T,O.T=null;var l=V.p;V.p=2;var u=X;X|=4;try{nh(e,a);var f=qs,o=Pm(a.containerInfo),d=f.focusedElem,s=f.selectionRange;if(o!==d&&d&&d.ownerDocument&&_m(d.ownerDocument.documentElement,d)){if(s!==null&&$s(d)){var i=s.start,g=s.end;if(g===void 0&&(g=i),"selectionStart"in d)d.selectionStart=i,d.selectionEnd=Math.min(g,d.value.length);else{var S=d.ownerDocument||document,m=S&&S.defaultView||window;if(m.getSelection){var L=m.getSelection(),y=d.textContent.length,b=Math.min(s.start,y),B=s.end===void 0?b:Math.min(s.end,y);!L.extend&&b>B&&(o=B,B=b,b=o);var c=oc(d,b),r=oc(d,B);if(c&&r&&(L.rangeCount!==1||L.anchorNode!==c.node||L.anchorOffset!==c.offset||L.focusNode!==r.node||L.focusOffset!==r.offset)){var h=S.createRange();h.setStart(c.node,c.offset),L.removeAllRanges(),b>B?(L.addRange(h),L.extend(r.node,r.offset)):(h.setEnd(r.node,r.offset),L.addRange(h))}}}}for(S=[],L=d;L=L.parentNode;)L.nodeType===1&&S.push({element:L,left:L.scrollLeft,top:L.scrollTop});for(typeof d.focus=="function"&&d.focus(),d=0;d<S.length;d++){var C=S[d];C.element.scrollLeft=C.left,C.element.scrollTop=C.top}}md=!!Os,qs=Os=null}finally{X=u,V.p=l,O.T=t}}a.current=e,Ia=2}}function Mh(){if(Ia===2){Ia=0;var a=Ht,e=iu,t=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||t){t=O.T,O.T=null;var l=V.p;V.p=2;var u=X;X|=4;try{lh(a,e.alternate,e)}finally{X=u,V.p=l,O.T=t}}Ia=3}}function Dh(){if(Ia===4||Ia===3){Ia=0,Lg();var a=Ht,e=iu,t=lt,l=Lh;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Ia=5:(Ia=0,iu=Ht=null,Th(a,a.pendingLanes));var u=a.pendingLanes;if(u===0&&(Et=null),Zs(t),e=e.stateNode,$a&&typeof $a.onCommitFiberRoot=="function")try{$a.onCommitFiberRoot(Af,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=O.T,u=V.p,V.p=2,O.T=null;try{for(var f=a.onRecoverableError,o=0;o<l.length;o++){var d=l[o];f(d.value,{componentStack:d.stack})}}finally{O.T=e,V.p=u}}(lt&3)!==0&&Bd(),He(a),u=a.pendingLanes,(t&261930)!==0&&(u&42)!==0?a===ks?df++:(df=0,ks=a):df=0,Of(0,!1)}}function Th(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,kf(e)))}function Bd(){return Ah(),Mh(),Dh(),Bh()}function Bh(){if(Ia!==5)return!1;var a=Ht,e=Ts;Ts=0;var t=Zs(lt),l=O.T,u=V.p;try{V.p=32>t?32:t,O.T=null,t=Bs,Bs=null;var f=Ht,o=lt;if(Ia=0,iu=Ht=null,lt=0,(X&6)!==0)throw Error(I(331));var d=X;if(X|=4,mh(f.current),ih(f,f.current,o,t),X=d,Of(0,!1),$a&&typeof $a.onPostCommitFiberRoot=="function")try{$a.onPostCommitFiberRoot(Af,f)}catch{}return!0}finally{V.p=u,O.T=l,Th(a,e)}}function Nc(a,e,t){e=ce(t,e),e=vs(a.stateNode,e,2),a=Ut(a,e,2),a!==null&&(Df(a,2),He(a))}function Q(a,e,t){if(a.tag===3)Nc(a,a,t);else for(;e!==null;){if(e.tag===3){Nc(e,a,t);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Et===null||!Et.has(l))){a=ce(t,a),t=Xp(2),l=Ut(e,t,2),l!==null&&(Vp(t,l,e,a),Df(l,2),He(l));break}}e=e.return}}function Gn(a,e,t){var l=a.pingCache;if(l===null){l=a.pingCache=new _S;var u=new Set;l.set(e,u)}else u=l.get(e),u===void 0&&(u=new Set,l.set(e,u));u.has(t)||(Di=!0,u.add(t),a=YS.bind(null,a,e,t),e.then(a,a))}function YS(a,e,t){var l=a.pingCache;l!==null&&l.delete(e),a.pingedLanes|=a.suspendedLanes&t,a.warmLanes&=~t,W===a&&(G&t)===t&&(ca===4||ca===3&&(G&62914560)===G&&300>Wa()-Md?(X&2)===0&&ru(a,0):Ti|=t,su===G&&(su=0)),He(a)}function kh(a,e){e===0&&(e=Im()),a=Ll(a,e),a!==null&&(Df(a,e),He(a))}function QS(a){var e=a.memoizedState,t=0;e!==null&&(t=e.retryLane),kh(a,t)}function KS(a,e){var t=0;switch(a.tag){case 31:case 13:var l=a.stateNode,u=a.memoizedState;u!==null&&(t=u.retryLane);break;case 19:l=a.stateNode;break;case 22:l=a.stateNode._retryCache;break;default:throw Error(I(314))}l!==null&&l.delete(e),kh(a,t)}function jS(a,e){return Xs(a,e)}var od=null,Hl=null,ws=!1,dd=!1,_n=!1,wt=0;function He(a){a!==Hl&&a.next===null&&(Hl===null?od=Hl=a:Hl=Hl.next=a),dd=!0,ws||(ws=!0,WS())}function Of(a,e){if(!_n&&dd){_n=!0;do for(var t=!1,l=od;l!==null;){if(!e)if(a!==0){var u=l.pendingLanes;if(u===0)var f=0;else{var o=l.suspendedLanes,d=l.pingedLanes;f=(1<<31-ae(42|a)+1)-1,f&=u&~(o&~d),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(t=!0,Fc(l,f))}else f=G,f=hd(l,l===W?f:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(f&3)===0||Mf(l,f)||(t=!0,Fc(l,f));l=l.next}while(t);_n=!1}}function JS(){wh()}function wh(){dd=ws=!1;var a=0;wt!==0&&oC()&&(a=wt);for(var e=Wa(),t=null,l=od;l!==null;){var u=l.next,f=Rh(l,e);f===0?(l.next=null,t===null?od=u:t.next=u,u===null&&(Hl=t)):(t=l,(a!==0||(f&3)!==0)&&(dd=!0)),l=u}Ia!==0&&Ia!==5||Of(a,!1),wt!==0&&(wt=0)}function Rh(a,e){for(var t=a.suspendedLanes,l=a.pingedLanes,u=a.expirationTimes,f=a.pendingLanes&-62914561;0<f;){var o=31-ae(f),d=1<<o,s=u[o];s===-1?((d&t)===0||(d&l)!==0)&&(u[o]=bg(d,e)):s<=e&&(a.expiredLanes|=d),f&=~d}if(e=W,t=G,t=hd(a,a===e?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l=a.callbackNode,t===0||a===e&&(Y===2||Y===9)||a.cancelPendingCommit!==null)return l!==null&&l!==null&&gn(l),a.callbackNode=null,a.callbackPriority=0;if((t&3)===0||Mf(a,t)){if(e=t&-t,e===a.callbackPriority)return e;switch(l!==null&&gn(l),Zs(t)){case 2:case 8:t=Cm;break;case 32:t=Po;break;case 268435456:t=xm;break;default:t=Po}return l=Oh.bind(null,a),t=Xs(t,l),a.callbackPriority=e,a.callbackNode=t,e}return l!==null&&l!==null&&gn(l),a.callbackPriority=2,a.callbackNode=null,2}function Oh(a,e){if(Ia!==0&&Ia!==5)return a.callbackNode=null,a.callbackPriority=0,null;var t=a.callbackNode;if(Bd()&&a.callbackNode!==t)return null;var l=G;return l=hd(a,a===W?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l===0?null:(Sh(a,l,e),Rh(a,Wa()),a.callbackNode!=null&&a.callbackNode===t?Oh.bind(null,a):null)}function Fc(a,e){if(Bd())return null;Sh(a,e,!0)}function WS(){nC(function(){(X&6)!==0?Xs(Sm,JS):wh()})}function ki(){if(wt===0){var a=ou;a===0&&(a=no,no<<=1,(no&261888)===0&&(no=256)),wt=a}return wt}function Gc(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Mo(""+a)}function _c(a,e){var t=e.ownerDocument.createElement("input");return t.name=e.name,t.value=e.value,a.id&&t.setAttribute("form",a.id),e.parentNode.insertBefore(t,e),a=new FormData(a),t.parentNode.removeChild(t),a}function $S(a,e,t,l,u){if(e==="submit"&&t&&t.stateNode===u){var f=Gc((u[Va]||null).action),o=l.submitter;o&&(e=(e=o[Va]||null)?Gc(e.formAction):o.getAttribute("formAction"),e!==null&&(f=e,o=null));var d=new Ld("action","action",null,l,u);a.push({event:d,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(wt!==0){var s=o?_c(u,o):new FormData(u);Is(t,{pending:!0,data:s,method:u.method,action:f},null,s)}}else typeof f=="function"&&(d.preventDefault(),s=o?_c(u,o):new FormData(u),Is(t,{pending:!0,data:s,method:u.method,action:f},f,s))},currentTarget:u}]})}}for(xo=0;xo<ss.length;xo++)Io=ss[xo],Pc=Io.toLowerCase(),Xc=Io[0].toUpperCase()+Io.slice(1),Ae(Pc,"on"+Xc);var Io,Pc,Xc,xo;Ae(Vm,"onAnimationEnd");Ae(Zm,"onAnimationIteration");Ae(Ym,"onAnimationStart");Ae("dblclick","onDoubleClick");Ae("focusin","onFocus");Ae("focusout","onBlur");Ae(gS,"onTransitionRun");Ae(SS,"onTransitionStart");Ae(CS,"onTransitionCancel");Ae(Qm,"onTransitionEnd");uu("onMouseEnter",["mouseout","mouseover"]);uu("onMouseLeave",["mouseout","mouseover"]);uu("onPointerEnter",["pointerout","pointerover"]);uu("onPointerLeave",["pointerout","pointerover"]);ml("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ml("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ml("onBeforeInput",["compositionend","keypress","textInput","paste"]);ml("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ml("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ml("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Cf="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aC=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Cf));function qh(a,e){e=(e&4)!==0;for(var t=0;t<a.length;t++){var l=a[t],u=l.event;l=l.listeners;a:{var f=void 0;if(e)for(var o=l.length-1;0<=o;o--){var d=l[o],s=d.instance,i=d.currentTarget;if(d=d.listener,s!==f&&u.isPropagationStopped())break a;f=d,u.currentTarget=i;try{f(u)}catch(g){Vo(g)}u.currentTarget=null,f=s}else for(o=0;o<l.length;o++){if(d=l[o],s=d.instance,i=d.currentTarget,d=d.listener,s!==f&&u.isPropagationStopped())break a;f=d,u.currentTarget=i;try{f(u)}catch(g){Vo(g)}u.currentTarget=null,f=s}}}}function H(a,e){var t=e[es];t===void 0&&(t=e[es]=new Set);var l=a+"__bubble";t.has(l)||(Uh(e,a,2,!1),t.add(l))}function Pn(a,e,t){var l=0;e&&(l|=4),Uh(t,a,l,e)}var yo="_reactListening"+Math.random().toString(36).slice(2);function wi(a){if(!a[yo]){a[yo]=!0,Mm.forEach(function(t){t!=="selectionchange"&&(aC.has(t)||Pn(t,!1,a),Pn(t,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[yo]||(e[yo]=!0,Pn("selectionchange",!1,e))}}function Uh(a,e,t,l){switch(Qh(e)){case 2:var u=TC;break;case 8:u=BC;break;default:u=Ui}t=u.bind(null,e,t,a),u=void 0,!os||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(u=!0),l?u!==void 0?a.addEventListener(e,t,{capture:!0,passive:u}):a.addEventListener(e,t,!0):u!==void 0?a.addEventListener(e,t,{passive:u}):a.addEventListener(e,t,!1)}function Xn(a,e,t,l,u){var f=l;if((e&1)===0&&(e&2)===0&&l!==null)a:for(;;){if(l===null)return;var o=l.tag;if(o===3||o===4){var d=l.stateNode.containerInfo;if(d===u)break;if(o===4)for(o=l.return;o!==null;){var s=o.tag;if((s===3||s===4)&&o.stateNode.containerInfo===u)return;o=o.return}for(;d!==null;){if(o=Fl(d),o===null)return;if(s=o.tag,s===5||s===6||s===26||s===27){l=f=o;continue a}d=d.parentNode}}l=l.return}qm(function(){var i=f,g=Ks(t),S=[];a:{var m=Km.get(a);if(m!==void 0){var L=Ld,y=a;switch(a){case"keypress":if(To(t)===0)break a;case"keydown":case"keyup":L=Kg;break;case"focusin":y="focus",L=yn;break;case"focusout":y="blur",L=yn;break;case"beforeblur":case"afterblur":L=yn;break;case"click":if(t.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":L=Jr;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":L=Hg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":L=Wg;break;case Vm:case Zm:case Ym:L=Fg;break;case Qm:L=aS;break;case"scroll":case"scrollend":L=Ug;break;case"wheel":L=tS;break;case"copy":case"cut":case"paste":L=_g;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":L=$r;break;case"toggle":case"beforetoggle":L=uS}var b=(e&4)!==0,B=!b&&(a==="scroll"||a==="scrollend"),c=b?m!==null?m+"Capture":null:m;b=[];for(var r=i,h;r!==null;){var C=r;if(h=C.stateNode,C=C.tag,C!==5&&C!==26&&C!==27||h===null||c===null||(C=rf(r,c),C!=null&&b.push(xf(r,C,h))),B)break;r=r.return}0<b.length&&(m=new L(m,y,null,t,g),S.push({event:m,listeners:b}))}}if((e&7)===0){a:{if(m=a==="mouseover"||a==="pointerover",L=a==="mouseout"||a==="pointerout",m&&t!==fs&&(y=t.relatedTarget||t.fromElement)&&(Fl(y)||y[pu]))break a;if((L||m)&&(m=g.window===g?g:(m=g.ownerDocument)?m.defaultView||m.parentWindow:window,L?(y=t.relatedTarget||t.toElement,L=i,y=y?Fl(y):null,y!==null&&(B=bf(y),b=y.tag,y!==B||b!==5&&b!==27&&b!==6)&&(y=null)):(L=null,y=i),L!==y)){if(b=Jr,C="onMouseLeave",c="onMouseEnter",r="mouse",(a==="pointerout"||a==="pointerover")&&(b=$r,C="onPointerLeave",c="onPointerEnter",r="pointer"),B=L==null?m:Yu(L),h=y==null?m:Yu(y),m=new b(C,r+"leave",L,t,g),m.target=B,m.relatedTarget=h,C=null,Fl(g)===i&&(b=new b(c,r+"enter",y,t,g),b.target=h,b.relatedTarget=B,C=b),B=C,L&&y)e:{for(b=eC,c=L,r=y,h=0,C=c;C;C=b(C))h++;C=0;for(var D=r;D;D=b(D))C++;for(;0<h-C;)c=b(c),h--;for(;0<C-h;)r=b(r),C--;for(;h--;){if(c===r||r!==null&&c===r.alternate){b=c;break e}c=b(c),r=b(r)}b=null}else b=null;L!==null&&Vc(S,m,L,b,!1),y!==null&&B!==null&&Vc(S,B,y,b,!0)}}a:{if(m=i?Yu(i):window,L=m.nodeName&&m.nodeName.toLowerCase(),L==="select"||L==="input"&&m.type==="file")var R=lc;else if(tc(m))if(Fm)R=pS;else{R=cS;var A=rS}else L=m.nodeName,!L||L.toLowerCase()!=="input"||m.type!=="checkbox"&&m.type!=="radio"?i&&Qs(i.elementType)&&(R=lc):R=mS;if(R&&(R=R(a,i))){Nm(S,R,t,g);break a}A&&A(a,m,i),a==="focusout"&&i&&m.type==="number"&&i.memoizedProps.value!=null&&us(m,"number",m.value)}switch(A=i?Yu(i):window,a){case"focusin":(tc(A)||A.contentEditable==="true")&&(Pl=A,ds=i,Wu=null);break;case"focusout":Wu=ds=Pl=null;break;case"mousedown":ns=!0;break;case"contextmenu":case"mouseup":case"dragend":ns=!1,dc(S,t,g);break;case"selectionchange":if(LS)break;case"keydown":case"keyup":dc(S,t,g)}var x;if(Ws)a:{switch(a){case"compositionstart":var v="onCompositionStart";break a;case"compositionend":v="onCompositionEnd";break a;case"compositionupdate":v="onCompositionUpdate";break a}v=void 0}else _l?Hm(a,t)&&(v="onCompositionEnd"):a==="keydown"&&t.keyCode===229&&(v="onCompositionStart");v&&(Em&&t.locale!=="ko"&&(_l||v!=="onCompositionStart"?v==="onCompositionEnd"&&_l&&(x=Um()):(Tt=g,js="value"in Tt?Tt.value:Tt.textContent,_l=!0)),A=nd(i,v),0<A.length&&(v=new Wr(v,a,null,t,g),S.push({event:v,listeners:A}),x?v.data=x:(x=zm(t),x!==null&&(v.data=x)))),(x=oS?dS(a,t):nS(a,t))&&(v=nd(i,"onBeforeInput"),0<v.length&&(A=new Wr("onBeforeInput","beforeinput",null,t,g),S.push({event:A,listeners:v}),A.data=x)),$S(S,a,i,t,g)}qh(S,e)})}function xf(a,e,t){return{instance:a,listener:e,currentTarget:t}}function nd(a,e){for(var t=e+"Capture",l=[];a!==null;){var u=a,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=rf(a,t),u!=null&&l.unshift(xf(a,u,f)),u=rf(a,e),u!=null&&l.push(xf(a,u,f))),a.tag===3)return l;a=a.return}return[]}function eC(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function Vc(a,e,t,l,u){for(var f=e._reactName,o=[];t!==null&&t!==l;){var d=t,s=d.alternate,i=d.stateNode;if(d=d.tag,s!==null&&s===l)break;d!==5&&d!==26&&d!==27||i===null||(s=i,u?(i=rf(t,f),i!=null&&o.unshift(xf(t,i,s))):u||(i=rf(t,f),i!=null&&o.push(xf(t,i,s)))),t=t.return}o.length!==0&&a.push({event:e,listeners:o})}var tC=/\r\n?/g,lC=/\u0000|\uFFFD/g;function Zc(a){return(typeof a=="string"?a:""+a).replace(tC,`
`).replace(lC,"")}function Eh(a,e){return e=Zc(e),Zc(a)===e}function j(a,e,t,l,u,f){switch(t){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||fu(a,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&fu(a,""+l);break;case"className":ro(a,"class",l);break;case"tabIndex":ro(a,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":ro(a,t,l);break;case"style":Om(a,l,f);break;case"data":if(e!=="object"){ro(a,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||t!=="href")){a.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(t);break}l=Mo(""+l),a.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){a.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(t==="formAction"?(e!=="input"&&j(a,e,"name",u.name,u,null),j(a,e,"formEncType",u.formEncType,u,null),j(a,e,"formMethod",u.formMethod,u,null),j(a,e,"formTarget",u.formTarget,u,null)):(j(a,e,"encType",u.encType,u,null),j(a,e,"method",u.method,u,null),j(a,e,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(t);break}l=Mo(""+l),a.setAttribute(t,l);break;case"onClick":l!=null&&(a.onclick=$e);break;case"onScroll":l!=null&&H("scroll",a);break;case"onScrollEnd":l!=null&&H("scrollend",a);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(I(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(I(60));a.innerHTML=t}}break;case"multiple":a.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":a.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){a.removeAttribute("xlink:href");break}t=Mo(""+l),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,""+l):a.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,""):a.removeAttribute(t);break;case"capture":case"download":l===!0?a.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(t,l):a.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?a.setAttribute(t,l):a.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?a.removeAttribute(t):a.setAttribute(t,l);break;case"popover":H("beforetoggle",a),H("toggle",a),Ao(a,"popover",l);break;case"xlinkActuate":Ve(a,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ve(a,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ve(a,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ve(a,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ve(a,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ve(a,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ve(a,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ve(a,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ve(a,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ao(a,"is",l);break;case"innerText":case"textContent":break;default:(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(t=Og.get(t)||t,Ao(a,t,l))}}function Rs(a,e,t,l,u,f){switch(t){case"style":Om(a,l,f);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(I(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(I(60));a.innerHTML=t}}break;case"children":typeof l=="string"?fu(a,l):(typeof l=="number"||typeof l=="bigint")&&fu(a,""+l);break;case"onScroll":l!=null&&H("scroll",a);break;case"onScrollEnd":l!=null&&H("scrollend",a);break;case"onClick":l!=null&&(a.onclick=$e);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Dm.hasOwnProperty(t))a:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),e=t.slice(2,u?t.length-7:void 0),f=a[Va]||null,f=f!=null?f[t]:null,typeof f=="function"&&a.removeEventListener(e,f,u),typeof l=="function")){typeof f!="function"&&f!==null&&(t in a?a[t]=null:a.hasAttribute(t)&&a.removeAttribute(t)),a.addEventListener(e,l,u);break a}t in a?a[t]=l:l===!0?a.setAttribute(t,""):Ao(a,t,l)}}}function Ra(a,e,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":H("error",a),H("load",a);var l=!1,u=!1,f;for(f in t)if(t.hasOwnProperty(f)){var o=t[f];if(o!=null)switch(f){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(I(137,e));default:j(a,e,f,o,t,null)}}u&&j(a,e,"srcSet",t.srcSet,t,null),l&&j(a,e,"src",t.src,t,null);return;case"input":H("invalid",a);var d=f=o=u=null,s=null,i=null;for(l in t)if(t.hasOwnProperty(l)){var g=t[l];if(g!=null)switch(l){case"name":u=g;break;case"type":o=g;break;case"checked":s=g;break;case"defaultChecked":i=g;break;case"value":f=g;break;case"defaultValue":d=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(I(137,e));break;default:j(a,e,l,g,t,null)}}km(a,f,d,s,i,o,u,!1);return;case"select":H("invalid",a),l=o=f=null;for(u in t)if(t.hasOwnProperty(u)&&(d=t[u],d!=null))switch(u){case"value":f=d;break;case"defaultValue":o=d;break;case"multiple":l=d;default:j(a,e,u,d,t,null)}e=f,t=o,a.multiple=!!l,e!=null?Jl(a,!!l,e,!1):t!=null&&Jl(a,!!l,t,!0);return;case"textarea":H("invalid",a),f=u=l=null;for(o in t)if(t.hasOwnProperty(o)&&(d=t[o],d!=null))switch(o){case"value":l=d;break;case"defaultValue":u=d;break;case"children":f=d;break;case"dangerouslySetInnerHTML":if(d!=null)throw Error(I(91));break;default:j(a,e,o,d,t,null)}Rm(a,l,u,f);return;case"option":for(s in t)t.hasOwnProperty(s)&&(l=t[s],l!=null)&&(s==="selected"?a.selected=l&&typeof l!="function"&&typeof l!="symbol":j(a,e,s,l,t,null));return;case"dialog":H("beforetoggle",a),H("toggle",a),H("cancel",a),H("close",a);break;case"iframe":case"object":H("load",a);break;case"video":case"audio":for(l=0;l<Cf.length;l++)H(Cf[l],a);break;case"image":H("error",a),H("load",a);break;case"details":H("toggle",a);break;case"embed":case"source":case"link":H("error",a),H("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(i in t)if(t.hasOwnProperty(i)&&(l=t[i],l!=null))switch(i){case"children":case"dangerouslySetInnerHTML":throw Error(I(137,e));default:j(a,e,i,l,t,null)}return;default:if(Qs(e)){for(g in t)t.hasOwnProperty(g)&&(l=t[g],l!==void 0&&Rs(a,e,g,l,t,void 0));return}}for(d in t)t.hasOwnProperty(d)&&(l=t[d],l!=null&&j(a,e,d,l,t,null))}function uC(a,e,t,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,o=null,d=null,s=null,i=null,g=null;for(L in t){var S=t[L];if(t.hasOwnProperty(L)&&S!=null)switch(L){case"checked":break;case"value":break;case"defaultValue":s=S;default:l.hasOwnProperty(L)||j(a,e,L,null,l,S)}}for(var m in l){var L=l[m];if(S=t[m],l.hasOwnProperty(m)&&(L!=null||S!=null))switch(m){case"type":f=L;break;case"name":u=L;break;case"checked":i=L;break;case"defaultChecked":g=L;break;case"value":o=L;break;case"defaultValue":d=L;break;case"children":case"dangerouslySetInnerHTML":if(L!=null)throw Error(I(137,e));break;default:L!==S&&j(a,e,m,L,l,S)}}ls(a,o,d,s,i,g,f,u);return;case"select":L=o=d=m=null;for(f in t)if(s=t[f],t.hasOwnProperty(f)&&s!=null)switch(f){case"value":break;case"multiple":L=s;default:l.hasOwnProperty(f)||j(a,e,f,null,l,s)}for(u in l)if(f=l[u],s=t[u],l.hasOwnProperty(u)&&(f!=null||s!=null))switch(u){case"value":m=f;break;case"defaultValue":d=f;break;case"multiple":o=f;default:f!==s&&j(a,e,u,f,l,s)}e=d,t=o,l=L,m!=null?Jl(a,!!t,m,!1):!!l!=!!t&&(e!=null?Jl(a,!!t,e,!0):Jl(a,!!t,t?[]:"",!1));return;case"textarea":L=m=null;for(d in t)if(u=t[d],t.hasOwnProperty(d)&&u!=null&&!l.hasOwnProperty(d))switch(d){case"value":break;case"children":break;default:j(a,e,d,null,l,u)}for(o in l)if(u=l[o],f=t[o],l.hasOwnProperty(o)&&(u!=null||f!=null))switch(o){case"value":m=u;break;case"defaultValue":L=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(I(91));break;default:u!==f&&j(a,e,o,u,l,f)}wm(a,m,L);return;case"option":for(var y in t)m=t[y],t.hasOwnProperty(y)&&m!=null&&!l.hasOwnProperty(y)&&(y==="selected"?a.selected=!1:j(a,e,y,null,l,m));for(s in l)m=l[s],L=t[s],l.hasOwnProperty(s)&&m!==L&&(m!=null||L!=null)&&(s==="selected"?a.selected=m&&typeof m!="function"&&typeof m!="symbol":j(a,e,s,m,l,L));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in t)m=t[b],t.hasOwnProperty(b)&&m!=null&&!l.hasOwnProperty(b)&&j(a,e,b,null,l,m);for(i in l)if(m=l[i],L=t[i],l.hasOwnProperty(i)&&m!==L&&(m!=null||L!=null))switch(i){case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(I(137,e));break;default:j(a,e,i,m,l,L)}return;default:if(Qs(e)){for(var B in t)m=t[B],t.hasOwnProperty(B)&&m!==void 0&&!l.hasOwnProperty(B)&&Rs(a,e,B,void 0,l,m);for(g in l)m=l[g],L=t[g],!l.hasOwnProperty(g)||m===L||m===void 0&&L===void 0||Rs(a,e,g,m,l,L);return}}for(var c in t)m=t[c],t.hasOwnProperty(c)&&m!=null&&!l.hasOwnProperty(c)&&j(a,e,c,null,l,m);for(S in l)m=l[S],L=t[S],!l.hasOwnProperty(S)||m===L||m==null&&L==null||j(a,e,S,m,l,L)}function Yc(a){switch(a){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function fC(){if(typeof performance.getEntriesByType=="function"){for(var a=0,e=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var u=t[l],f=u.transferSize,o=u.initiatorType,d=u.duration;if(f&&d&&Yc(o)){for(o=0,d=u.responseEnd,l+=1;l<t.length;l++){var s=t[l],i=s.startTime;if(i>d)break;var g=s.transferSize,S=s.initiatorType;g&&Yc(S)&&(s=s.responseEnd,o+=g*(s<d?1:(d-i)/(s-i)))}if(--l,e+=8*(f+o)/(u.duration/1e3),a++,10<a)break}}if(0<a)return e/a/1e6}return navigator.connection&&(a=navigator.connection.downlink,typeof a=="number")?a:5}var Os=null,qs=null;function sd(a){return a.nodeType===9?a:a.ownerDocument}function Qc(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Hh(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function Us(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Vn=null;function oC(){var a=window.event;return a&&a.type==="popstate"?a===Vn?!1:(Vn=a,!0):(Vn=null,!1)}var zh=typeof setTimeout=="function"?setTimeout:void 0,dC=typeof clearTimeout=="function"?clearTimeout:void 0,Kc=typeof Promise=="function"?Promise:void 0,nC=typeof queueMicrotask=="function"?queueMicrotask:typeof Kc<"u"?function(a){return Kc.resolve(null).then(a).catch(sC)}:zh;function sC(a){setTimeout(function(){throw a})}function Zt(a){return a==="head"}function jc(a,e){var t=e,l=0;do{var u=t.nextSibling;if(a.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(l===0){a.removeChild(u),mu(e);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")nf(a.ownerDocument.documentElement);else if(t==="head"){t=a.ownerDocument.head,nf(t);for(var f=t.firstChild;f;){var o=f.nextSibling,d=f.nodeName;f[Tf]||d==="SCRIPT"||d==="STYLE"||d==="LINK"&&f.rel.toLowerCase()==="stylesheet"||t.removeChild(f),f=o}}else t==="body"&&nf(a.ownerDocument.body);t=u}while(t);mu(e)}function Jc(a,e){var t=a;a=0;do{var l=t.nextSibling;if(t.nodeType===1?e?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(e?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(a===0)break;a--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||a++;t=l}while(t)}function Es(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var t=e;switch(e=e.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Es(t),Ys(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}a.removeChild(t)}}function iC(a,e,t,l){for(;a.nodeType===1;){var u=t;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(l){if(!a[Tf])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(f=a.getAttribute("rel"),f==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(f!==u.rel||a.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||a.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||a.getAttribute("title")!==(u.title==null?null:u.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(f=a.getAttribute("src"),(f!==(u.src==null?null:u.src)||a.getAttribute("type")!==(u.type==null?null:u.type)||a.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&a.getAttribute("name")===f)return a}else return a;if(a=he(a.nextSibling),a===null)break}return null}function rC(a,e,t){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!t||(a=he(a.nextSibling),a===null))return null;return a}function Nh(a,e){for(;a.nodeType!==8;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!e||(a=he(a.nextSibling),a===null))return null;return a}function Hs(a){return a.data==="$?"||a.data==="$~"}function zs(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState!=="loading"}function cC(a,e){var t=a.ownerDocument;if(a.data==="$~")a._reactRetry=e;else if(a.data!=="$?"||t.readyState!=="loading")e();else{var l=function(){e(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),a._reactRetry=l}}function he(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return a}var Ns=null;function Wc(a){a=a.nextSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="/$"||t==="/&"){if(e===0)return he(a.nextSibling);e--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||e++}a=a.nextSibling}return null}function $c(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var t=a.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(e===0)return a;e--}else t!=="/$"&&t!=="/&"||e++}a=a.previousSibling}return null}function Fh(a,e,t){switch(e=sd(t),a){case"html":if(a=e.documentElement,!a)throw Error(I(452));return a;case"head":if(a=e.head,!a)throw Error(I(453));return a;case"body":if(a=e.body,!a)throw Error(I(454));return a;default:throw Error(I(451))}}function nf(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Ys(a)}var Le=new Map,am=new Set;function id(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var st=V.d;V.d={f:mC,r:pC,D:hC,C:LC,L:gC,m:SC,X:xC,S:CC,M:IC};function mC(){var a=st.f(),e=Dd();return a||e}function pC(a){var e=hu(a);e!==null&&e.tag===5&&e.type==="form"?Op(e):st.r(a)}var Cu=typeof document>"u"?null:document;function Gh(a,e,t){var l=Cu;if(l&&typeof e=="string"&&e){var u=re(e);u='link[rel="'+a+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),am.has(u)||(am.add(u),a={rel:a,crossOrigin:t,href:e},l.querySelector(u)===null&&(e=l.createElement("link"),Ra(e,"link",a),ba(e),l.head.appendChild(e)))}}function hC(a){st.D(a),Gh("dns-prefetch",a,null)}function LC(a,e){st.C(a,e),Gh("preconnect",a,e)}function gC(a,e,t){st.L(a,e,t);var l=Cu;if(l&&a&&e){var u='link[rel="preload"][as="'+re(e)+'"]';e==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+re(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+re(t.imageSizes)+'"]')):u+='[href="'+re(a)+'"]';var f=u;switch(e){case"style":f=cu(a);break;case"script":f=xu(a)}Le.has(f)||(a=oa({rel:"preload",href:e==="image"&&t&&t.imageSrcSet?void 0:a,as:e},t),Le.set(f,a),l.querySelector(u)!==null||e==="style"&&l.querySelector(qf(f))||e==="script"&&l.querySelector(Uf(f))||(e=l.createElement("link"),Ra(e,"link",a),ba(e),l.head.appendChild(e)))}}function SC(a,e){st.m(a,e);var t=Cu;if(t&&a){var l=e&&typeof e.as=="string"?e.as:"script",u='link[rel="modulepreload"][as="'+re(l)+'"][href="'+re(a)+'"]',f=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=xu(a)}if(!Le.has(f)&&(a=oa({rel:"modulepreload",href:a},e),Le.set(f,a),t.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(Uf(f)))return}l=t.createElement("link"),Ra(l,"link",a),ba(l),t.head.appendChild(l)}}}function CC(a,e,t){st.S(a,e,t);var l=Cu;if(l&&a){var u=jl(l).hoistableStyles,f=cu(a);e=e||"default";var o=u.get(f);if(!o){var d={loading:0,preload:null};if(o=l.querySelector(qf(f)))d.loading=5;else{a=oa({rel:"stylesheet",href:a,"data-precedence":e},t),(t=Le.get(f))&&Ri(a,t);var s=o=l.createElement("link");ba(s),Ra(s,"link",a),s._p=new Promise(function(i,g){s.onload=i,s.onerror=g}),s.addEventListener("load",function(){d.loading|=1}),s.addEventListener("error",function(){d.loading|=2}),d.loading|=4,Eo(o,e,l)}o={type:"stylesheet",instance:o,count:1,state:d},u.set(f,o)}}}function xC(a,e){st.X(a,e);var t=Cu;if(t&&a){var l=jl(t).hoistableScripts,u=xu(a),f=l.get(u);f||(f=t.querySelector(Uf(u)),f||(a=oa({src:a,async:!0},e),(e=Le.get(u))&&Oi(a,e),f=t.createElement("script"),ba(f),Ra(f,"link",a),t.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},l.set(u,f))}}function IC(a,e){st.M(a,e);var t=Cu;if(t&&a){var l=jl(t).hoistableScripts,u=xu(a),f=l.get(u);f||(f=t.querySelector(Uf(u)),f||(a=oa({src:a,async:!0,type:"module"},e),(e=Le.get(u))&&Oi(a,e),f=t.createElement("script"),ba(f),Ra(f,"link",a),t.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},l.set(u,f))}}function em(a,e,t,l){var u=(u=Rt.current)?id(u):null;if(!u)throw Error(I(446));switch(a){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(e=cu(t.href),t=jl(u).hoistableStyles,l=t.get(e),l||(l={type:"style",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){a=cu(t.href);var f=jl(u).hoistableStyles,o=f.get(a);if(o||(u=u.ownerDocument||u,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(a,o),(f=u.querySelector(qf(a)))&&!f._p&&(o.instance=f,o.state.loading=5),Le.has(a)||(t={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Le.set(a,t),f||yC(u,a,t,o.state))),e&&l===null)throw Error(I(528,""));return o}if(e&&l!==null)throw Error(I(529,""));return null;case"script":return e=t.async,t=t.src,typeof t=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=xu(t),t=jl(u).hoistableScripts,l=t.get(e),l||(l={type:"script",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(I(444,a))}}function cu(a){return'href="'+re(a)+'"'}function qf(a){return'link[rel="stylesheet"]['+a+"]"}function _h(a){return oa({},a,{"data-precedence":a.precedence,precedence:null})}function yC(a,e,t,l){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=a.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),Ra(e,"link",t),ba(e),a.head.appendChild(e))}function xu(a){return'[src="'+re(a)+'"]'}function Uf(a){return"script[async]"+a}function tm(a,e,t){if(e.count++,e.instance===null)switch(e.type){case"style":var l=a.querySelector('style[data-href~="'+re(t.href)+'"]');if(l)return e.instance=l,ba(l),l;var u=oa({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(a.ownerDocument||a).createElement("style"),ba(l),Ra(l,"style",u),Eo(l,t.precedence,a),e.instance=l;case"stylesheet":u=cu(t.href);var f=a.querySelector(qf(u));if(f)return e.state.loading|=4,e.instance=f,ba(f),f;l=_h(t),(u=Le.get(u))&&Ri(l,u),f=(a.ownerDocument||a).createElement("link"),ba(f);var o=f;return o._p=new Promise(function(d,s){o.onload=d,o.onerror=s}),Ra(f,"link",l),e.state.loading|=4,Eo(f,t.precedence,a),e.instance=f;case"script":return f=xu(t.src),(u=a.querySelector(Uf(f)))?(e.instance=u,ba(u),u):(l=t,(u=Le.get(f))&&(l=oa({},t),Oi(l,u)),a=a.ownerDocument||a,u=a.createElement("script"),ba(u),Ra(u,"link",l),a.head.appendChild(u),e.instance=u);case"void":return null;default:throw Error(I(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(l=e.instance,e.state.loading|=4,Eo(l,t.precedence,a));return e.instance}function Eo(a,e,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,f=u,o=0;o<l.length;o++){var d=l[o];if(d.dataset.precedence===e)f=d;else if(f!==u)break}f?f.parentNode.insertBefore(a,f.nextSibling):(e=t.nodeType===9?t.head:t,e.insertBefore(a,e.firstChild))}function Ri(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function Oi(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var Ho=null;function lm(a,e,t){if(Ho===null){var l=new Map,u=Ho=new Map;u.set(t,l)}else u=Ho,l=u.get(t),l||(l=new Map,u.set(t,l));if(l.has(a))return l;for(l.set(a,null),t=t.getElementsByTagName(a),u=0;u<t.length;u++){var f=t[u];if(!(f[Tf]||f[Ba]||a==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var o=f.getAttribute(e)||"";o=a+o;var d=l.get(o);d?d.push(f):l.set(o,[f])}}return l}function um(a,e,t){a=a.ownerDocument||a,a.head.insertBefore(t,e==="title"?a.querySelector("head > title"):null)}function vC(a,e,t){if(t===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(a=e.disabled,typeof e.precedence=="string"&&a==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Ph(a){return!(a.type==="stylesheet"&&(a.state.loading&3)===0)}function bC(a,e,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=cu(l.href),f=e.querySelector(qf(u));if(f){e=f._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(a.count++,a=rd.bind(a),e.then(a,a)),t.state.loading|=4,t.instance=f,ba(f);return}f=e.ownerDocument||e,l=_h(l),(u=Le.get(u))&&Ri(l,u),f=f.createElement("link"),ba(f);var o=f;o._p=new Promise(function(d,s){o.onload=d,o.onerror=s}),Ra(f,"link",l),t.instance=f}a.stylesheets===null&&(a.stylesheets=new Map),a.stylesheets.set(t,e),(e=t.state.preload)&&(t.state.loading&3)===0&&(a.count++,t=rd.bind(a),e.addEventListener("load",t),e.addEventListener("error",t))}}var Zn=0;function AC(a,e){return a.stylesheets&&a.count===0&&zo(a,a.stylesheets),0<a.count||0<a.imgCount?function(t){var l=setTimeout(function(){if(a.stylesheets&&zo(a,a.stylesheets),a.unsuspend){var f=a.unsuspend;a.unsuspend=null,f()}},6e4+e);0<a.imgBytes&&Zn===0&&(Zn=62500*fC());var u=setTimeout(function(){if(a.waitingForImages=!1,a.count===0&&(a.stylesheets&&zo(a,a.stylesheets),a.unsuspend)){var f=a.unsuspend;a.unsuspend=null,f()}},(a.imgBytes>Zn?50:800)+e);return a.unsuspend=t,function(){a.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function rd(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)zo(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var cd=null;function zo(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,cd=new Map,e.forEach(MC,a),cd=null,rd.call(a))}function MC(a,e){if(!(e.state.loading&4)){var t=cd.get(a);if(t)var l=t.get(null);else{t=new Map,cd.set(a,t);for(var u=a.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var o=u[f];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(t.set(o.dataset.precedence,o),l=o)}l&&t.set(null,l)}u=e.instance,o=u.getAttribute("data-precedence"),f=t.get(o)||l,f===l&&t.set(null,u),t.set(o,u),this.count++,l=rd.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),f?f.parentNode.insertBefore(u,f.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(u,a.firstChild)),e.state.loading|=4}}var If={$$typeof:We,Provider:null,Consumer:null,_currentValue:ll,_currentValue2:ll,_threadCount:0};function DC(a,e,t,l,u,f,o,d,s){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Sn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Sn(0),this.hiddenUpdates=Sn(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.incompleteTransitions=new Map}function Xh(a,e,t,l,u,f,o,d,s,i,g,S){return a=new DC(a,e,t,o,s,i,g,S,d),e=1,f===!0&&(e|=24),f=ja(3,null,null,e),a.current=f,f.stateNode=a,e=fi(),e.refCount++,a.pooledCache=e,e.refCount++,f.memoizedState={element:l,isDehydrated:t,cache:e},ni(f),a}function Vh(a){return a?(a=Zl,a):Zl}function Zh(a,e,t,l,u,f){u=Vh(u),l.context===null?l.context=u:l.pendingContext=u,l=qt(e),l.payload={element:t},f=f===void 0?null:f,f!==null&&(l.callback=f),t=Ut(a,l,e),t!==null&&(Xa(t,a,e),af(t,a,e))}function fm(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var t=a.retryLane;a.retryLane=t!==0&&t<e?t:e}}function qi(a,e){fm(a,e),(a=a.alternate)&&fm(a,e)}function Yh(a){if(a.tag===13||a.tag===31){var e=Ll(a,67108864);e!==null&&Xa(e,a,67108864),qi(a,67108864)}}function om(a){if(a.tag===13||a.tag===31){var e=ee();e=Vs(e);var t=Ll(a,e);t!==null&&Xa(t,a,e),qi(a,e)}}var md=!0;function TC(a,e,t,l){var u=O.T;O.T=null;var f=V.p;try{V.p=2,Ui(a,e,t,l)}finally{V.p=f,O.T=u}}function BC(a,e,t,l){var u=O.T;O.T=null;var f=V.p;try{V.p=8,Ui(a,e,t,l)}finally{V.p=f,O.T=u}}function Ui(a,e,t,l){if(md){var u=Fs(l);if(u===null)Xn(a,e,l,pd,t),dm(a,l);else if(wC(u,a,e,t,l))l.stopPropagation();else if(dm(a,l),e&4&&-1<kC.indexOf(a)){for(;u!==null;){var f=hu(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var o=al(f.pendingLanes);if(o!==0){var d=f;for(d.pendingLanes|=2,d.entangledLanes|=2;o;){var s=1<<31-ae(o);d.entanglements[1]|=s,o&=~s}He(f),(X&6)===0&&(ld=Wa()+500,Of(0,!1))}}break;case 31:case 13:d=Ll(f,2),d!==null&&Xa(d,f,2),Dd(),qi(f,2)}if(f=Fs(l),f===null&&Xn(a,e,l,pd,t),f===u)break;u=f}u!==null&&l.stopPropagation()}else Xn(a,e,l,null,t)}}function Fs(a){return a=Ks(a),Ei(a)}var pd=null;function Ei(a){if(pd=null,a=Fl(a),a!==null){var e=bf(a);if(e===null)a=null;else{var t=e.tag;if(t===13){if(a=mm(e),a!==null)return a;a=null}else if(t===31){if(a=pm(e),a!==null)return a;a=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return pd=a,null}function Qh(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(gg()){case Sm:return 2;case Cm:return 8;case Po:case Sg:return 32;case xm:return 268435456;default:return 32}default:return 32}}var Gs=!1,zt=null,Nt=null,Ft=null,yf=new Map,vf=new Map,Mt=[],kC="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function dm(a,e){switch(a){case"focusin":case"focusout":zt=null;break;case"dragenter":case"dragleave":Nt=null;break;case"mouseover":case"mouseout":Ft=null;break;case"pointerover":case"pointerout":yf.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":vf.delete(e.pointerId)}}function Pu(a,e,t,l,u,f){return a===null||a.nativeEvent!==f?(a={blockedOn:e,domEventName:t,eventSystemFlags:l,nativeEvent:f,targetContainers:[u]},e!==null&&(e=hu(e),e!==null&&Yh(e)),a):(a.eventSystemFlags|=l,e=a.targetContainers,u!==null&&e.indexOf(u)===-1&&e.push(u),a)}function wC(a,e,t,l,u){switch(e){case"focusin":return zt=Pu(zt,a,e,t,l,u),!0;case"dragenter":return Nt=Pu(Nt,a,e,t,l,u),!0;case"mouseover":return Ft=Pu(Ft,a,e,t,l,u),!0;case"pointerover":var f=u.pointerId;return yf.set(f,Pu(yf.get(f)||null,a,e,t,l,u)),!0;case"gotpointercapture":return f=u.pointerId,vf.set(f,Pu(vf.get(f)||null,a,e,t,l,u)),!0}return!1}function Kh(a){var e=Fl(a.target);if(e!==null){var t=bf(e);if(t!==null){if(e=t.tag,e===13){if(e=mm(t),e!==null){a.blockedOn=e,Xr(a.priority,function(){om(t)});return}}else if(e===31){if(e=pm(t),e!==null){a.blockedOn=e,Xr(a.priority,function(){om(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){a.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}a.blockedOn=null}function No(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var t=Fs(a.nativeEvent);if(t===null){t=a.nativeEvent;var l=new t.constructor(t.type,t);fs=l,t.target.dispatchEvent(l),fs=null}else return e=hu(t),e!==null&&Yh(e),a.blockedOn=t,!1;e.shift()}return!0}function nm(a,e,t){No(a)&&t.delete(e)}function RC(){Gs=!1,zt!==null&&No(zt)&&(zt=null),Nt!==null&&No(Nt)&&(Nt=null),Ft!==null&&No(Ft)&&(Ft=null),yf.forEach(nm),vf.forEach(nm)}function vo(a,e){a.blockedOn===e&&(a.blockedOn=null,Gs||(Gs=!0,ya.unstable_scheduleCallback(ya.unstable_NormalPriority,RC)))}var bo=null;function sm(a){bo!==a&&(bo=a,ya.unstable_scheduleCallback(ya.unstable_NormalPriority,function(){bo===a&&(bo=null);for(var e=0;e<a.length;e+=3){var t=a[e],l=a[e+1],u=a[e+2];if(typeof l!="function"){if(Ei(l||t)===null)continue;break}var f=hu(t);f!==null&&(a.splice(e,3),e-=3,Is(f,{pending:!0,data:u,method:t.method,action:l},l,u))}}))}function mu(a){function e(s){return vo(s,a)}zt!==null&&vo(zt,a),Nt!==null&&vo(Nt,a),Ft!==null&&vo(Ft,a),yf.forEach(e),vf.forEach(e);for(var t=0;t<Mt.length;t++){var l=Mt[t];l.blockedOn===a&&(l.blockedOn=null)}for(;0<Mt.length&&(t=Mt[0],t.blockedOn===null);)Kh(t),t.blockedOn===null&&Mt.shift();if(t=(a.ownerDocument||a).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var u=t[l],f=t[l+1],o=u[Va]||null;if(typeof f=="function")o||sm(t);else if(o){var d=null;if(f&&f.hasAttribute("formAction")){if(u=f,o=f[Va]||null)d=o.formAction;else if(Ei(u)!==null)continue}else d=o.action;typeof d=="function"?t[l+1]=d:(t.splice(l,3),l-=3),sm(t)}}}function jh(){function a(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(o){return u=o})},focusReset:"manual",scroll:"manual"})}function e(){u!==null&&(u(),u=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",a),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",a),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),u!==null&&(u(),u=null)}}}function Hi(a){this._internalRoot=a}kd.prototype.render=Hi.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(I(409));var t=e.current,l=ee();Zh(t,l,a,e,null,null)};kd.prototype.unmount=Hi.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;Zh(a.current,2,null,a,null,null),Dd(),e[pu]=null}};function kd(a){this._internalRoot=a}kd.prototype.unstable_scheduleHydration=function(a){if(a){var e=Am();a={blockedOn:null,target:a,priority:e};for(var t=0;t<Mt.length&&e!==0&&e<Mt[t].priority;t++);Mt.splice(t,0,a),t===0&&Kh(a)}};var im=rm.version;if(im!=="19.2.6")throw Error(I(527,im,"19.2.6"));V.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(I(188)):(a=Object.keys(a).join(","),Error(I(268,a)));return a=ig(e),a=a!==null?hm(a):null,a=a===null?null:a.stateNode,a};var OC={bundleType:0,version:"19.2.6",rendererPackageName:"react-dom",currentDispatcherRef:O,reconcilerVersion:"19.2.6"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Xu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Xu.isDisabled&&Xu.supportsFiber))try{Af=Xu.inject(OC),$a=Xu}catch{}var Xu;wd.createRoot=function(a,e){if(!cm(a))throw Error(I(299));var t=!1,l="",u=Gp,f=_p,o=Pp;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(f=e.onCaughtError),e.onRecoverableError!==void 0&&(o=e.onRecoverableError)),e=Xh(a,1,!1,null,null,t,l,null,u,f,o,jh),a[pu]=e.current,wi(a),new Hi(e)};wd.hydrateRoot=function(a,e,t){if(!cm(a))throw Error(I(299));var l=!1,u="",f=Gp,o=_p,d=Pp,s=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(f=t.onUncaughtError),t.onCaughtError!==void 0&&(o=t.onCaughtError),t.onRecoverableError!==void 0&&(d=t.onRecoverableError),t.formState!==void 0&&(s=t.formState)),e=Xh(a,1,!0,e,t??null,l,u,s,f,o,d,jh),e.context=Vh(null),t=e.current,l=ee(),l=Vs(l),u=qt(l),u.callback=null,Ut(t,u,l),t=l,e.current.lanes=t,Df(e,t),He(e),a[pu]=e.current,wi(a),new kd(e)};wd.version="19.2.6"});var aL=ke((hx,$h)=>{"use strict";function Wh(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wh)}catch(a){console.error(a)}}Wh(),$h.exports=Jh()});var hL=ke(Nd=>{"use strict";var tx=Symbol.for("react.transitional.element"),lx=Symbol.for("react.fragment");function pL(a,e,t){var l=null;if(t!==void 0&&(l=""+t),e.key!==void 0&&(l=""+e.key),"key"in e){t={};for(var u in e)u!=="key"&&(t[u]=e[u])}else t=e;return e=t.ref,{$$typeof:tx,type:a,key:l,ref:e!==void 0?e:null,props:t}}Nd.Fragment=lx;Nd.jsx=pL;Nd.jsxs=pL});var Pf=ke((DI,LL)=>{"use strict";LL.exports=hL()});var IL=ye(aL(),1);var k=ye(Xe(),1);var zd=ye(Xe(),1);var Ed=(...a)=>a.filter((e,t,l)=>!!e&&e.trim()!==""&&l.indexOf(e)===t).join(" ").trim();var sL=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();var iL=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,l)=>l?l.toUpperCase():t.toLowerCase());var Xi=a=>{let e=iL(a);return e.charAt(0).toUpperCase()+e.slice(1)};var zf=ye(Xe(),1);var Hd={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var rL=a=>{for(let e in a)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var yu=ye(Xe(),1);var _C=(0,yu.createContext)({});var cL=()=>(0,yu.useContext)(_C);var mL=(0,zf.forwardRef)(({color:a,size:e,strokeWidth:t,absoluteStrokeWidth:l,className:u="",children:f,iconNode:o,...d},s)=>{let{size:i=24,strokeWidth:g=2,absoluteStrokeWidth:S=!1,color:m="currentColor",className:L=""}=cL()??{},y=l??S?Number(t??g)*24/Number(e??i):t??g;return(0,zf.createElement)("svg",{ref:s,...Hd,width:e??i??Hd.width,height:e??i??Hd.height,stroke:a??m,strokeWidth:y,className:Ed("lucide",L,u),...!f&&!rL(d)&&{"aria-hidden":"true"},...d},[...o.map(([b,B])=>(0,zf.createElement)(b,B)),...Array.isArray(f)?f:[f]])});var ta=(a,e)=>{let t=(0,zd.forwardRef)(({className:l,...u},f)=>(0,zd.createElement)(mL,{ref:f,iconNode:e,className:Ed(`lucide-${sL(Xi(a))}`,`lucide-${a}`,l),...u}));return t.displayName=Xi(a),t};var PC=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"m9 15 2 2 4-4",key:"1grp1n"}]],vu=ta("calendar-check",PC);var XC=[["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M16 2v3",key:"otl347"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 13h.01",key:"1sbv64"}],["path",{d:"M12 13h.01",key:"y0uutt"}],["path",{d:"M16 13h.01",key:"wip0gl"}],["path",{d:"M8 17h.01",key:"p3bg7i"}],["path",{d:"M12 17h.01",key:"p32p05"}],["path",{d:"M16 17h.01",key:"ql8jdd"}]],it=ta("calendar-days",XC);var VC=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Nf=ta("check",VC);var ZC=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Ff=ta("chevron-down",ZC);var YC=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 6v6h4",key:"135r8i"}]],Yt=ta("clock-3",YC);var QC=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Sl=ta("download",QC);var KC=[["path",{d:"m16 17 5-5-5-5",key:"1bji2h"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}]],Gf=ta("log-out",KC);var jC=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Cl=ta("plus",jC);var JC=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],_f=ta("shield-check",JC);var WC=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],bu=ta("trash-2",WC);var $C=[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]],rt=ta("user-round",$C);var ax=[["path",{d:"M18 21a8 8 0 0 0-16 0",key:"3ypg7q"}],["circle",{cx:"10",cy:"8",r:"5",key:"o932ke"}],["path",{d:"M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3",key:"10s06x"}]],Qt=ta("users-round",ax);var ex=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ze=ta("x",ex);const {jsx:_jsx,jsxs:_jsxs,Fragment:_Fragment}=Pf(),{useState:state,useEffect,useRef,createElement:_createElement}=k,CalendarCheck=vu,CalendarDays=it,Check=Nf,ChevronDown=Ff,Clock3=Yt,Download=Sl,LogOut=Gf,Plus=Cl,ShieldCheck=_f,Trash2=bu,UserRound=rt,UsersRound=Qt,X=ze;;(()=>{
const defaults=[
 {id:'auto',title:'B tự động 01/2026',start:'2026-12-23',cap:10,end:'2027-02-21'},
 {id:'manual',title:'B cơ khí 01/2026',start:'2026-12-23',cap:5,end:'2027-03-07'},
 {id:'c1',title:'C1 01/2026',start:'2026-12-23',cap:32,end:'2027-03-09'}]
const vnNow=()=>new Date(Date.now()+25200000).toISOString().slice(0,16)
function sorted(groups){return [...groups].sort((x,y)=>x.end.localeCompare(y.end)||x.id.localeCompare(y.id))}
function progress(groups,rows,closed=[],now=vnNow()){

 return sorted(groups).map(g=>{
 const used=g.used??rows.filter(x=>x.name&&x.group===g.id).length
 const remaining=g.cap-used,expired=g.end<now.slice(0,10)
 const need=remaining
 const free=rows.filter(x=>!x.name&&x.id>now&&x.id.slice(0,10)>=(g.start||"")&&x.id.slice(0,10)<=g.end&&!closed.includes(x.id.slice(0,10))).length
 return {...g,used,remaining,expired,need,free,short:expired?0:Math.max(0,need-free)}
 })
}
function unavailable(stats,group,id){
 const chosen=stats.find(g=>g.id===group),day=id.slice(0,10)
 if(!chosen)return 'Chọn khóa học'
 if(day<(chosen.start||''))return 'Trước ngày bắt đầu'
 if(chosen.expired||day>chosen.end)return 'Quá hạn khóa'
 if(chosen.paused)return 'Tạm khóa'
 if(chosen.remaining<=0)return 'Đã đủ số lượng'
 return ''
}
function assign(data,body){
 const {rows}=data
 const groups=body.groups.map(({id,title,cap,start,end,paused})=>({id,title:title.trim(),cap,start,end,paused:!!paused}))
 if(!groups.length||new Set(groups.map(g=>g.title.toLowerCase())).size!==groups.length)throw Error('Nhập tên riêng cho từng khóa.')
 const validDate=d=>/^\d{4}-\d\d-\d\d$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d
 if(new Set(groups.map(g=>g.id)).size!==groups.length||groups.some(g=>!(/^(auto|manual|c1|g[0-9a-f-]{36})$/.test(g.id))||!g.title||g.title.length>55||!Number.isInteger(g.cap)||g.cap<0||g.cap>300||!validDate(g.start)||!validDate(g.end)||g.start>g.end))throw Error('Kiểm tra tên, ngày bắt đầu, hạn học và số học viên.')
 if(data.groups.some(g=>!groups.some(item=>item.id===g.id)))throw Error('Không thể bỏ khóa đã lưu. Hãy tạm khóa nếu cần.')
 if(JSON.stringify(rows.map(x=>x.rev))!==JSON.stringify(body.versions)||body.version!==(data.groupVersion||''))throw Error('Lịch đã thay đổi. Kiểm tra lại trước khi lưu.')
 for(const row of rows)if(row.name){
 const g=groups.find(g=>g.id===(body.mapping[row.id]||row.group))
 if(!g)throw Error('Hãy chọn khóa cho '+row.name+'.')
 if(row.id.slice(0,10)<g.start)throw Error('Ca của '+row.name+' trước ngày bắt đầu của khóa.')
 if(row.id.slice(0,10)>g.end)throw Error('Ca của '+row.name+' nằm sau hạn của khóa.')
 if(row.group!==g.id){row.rev=crypto.randomUUID();row.group=g.id}
 }
 for(const g of groups)if(rows.filter(x=>x.group===g.id&&x.name).length>g.cap)throw Error(g.title+' có số đăng ký vượt chỉ tiêu.')
 data.groups=groups;data.groupVersion=crypto.randomUUID()
}


function processData(data    ,full        ,body     ){
 const {rows,closed,archives,draft}=data
 const stamp=()=>crypto.randomUUID()
 const now=new Date(Date.now()+25200000).toISOString().slice(0,16),today=now.slice(0,10)
 const begin=rows.map(x=>x.course_start).sort()[0],finish=rows.map(x=>x.course_end).sort().at(-1)
 const fail=(msg       )=>{throw Error(msg)}
 if(!body){
 if(!full&&(!finish||finish<today))return {closed:[],rows:[],full}
 return {full,course:finish?{begin,end:finish}:null,closed:full?closed:closed.filter(d=>d>=today&&d<=finish&&d>=begin),
 rows:full?rows:rows.filter(x=>x.id>now).map(({id,minutes,rev,name,group})=>({id,minutes,rev,group,name:closed.includes(id.slice(0,10))?null:name})),
 archives:full?archives.map(({rows,...a})=>({...a,total:rows?.length??a.total})):[],draft:full?draft:null}
 }
 const {action,id,name,ids,rev,range,durations,config}=body
 const target=rows.find(x=>x.id===id&&x.rev===rev)
 const overlaps=(t,m,ignore=null)=>rows.some(x=>x!==ignore&&Date.parse(t+'Z')<Date.parse(x.id+'Z')+x.minutes*60000&&Date.parse(x.id+'Z')<Date.parse(t+'Z')+m*60000)
 const ok={ok:true}
 if(action==='book'){
 const n=typeof name==='string'?name.trim().replace(/\s+/g,' '):''
 if(!/^[\p{L}\p{M} .’'-]{2,80}$/u.test(n)||!/[\p{L}]/u.test(n))return fail('Vui lòng nhập họ tên hợp lệ.')
 if(id<=now)return fail('Ca này đã bắt đầu.')
 if(!target||target.name||closed.includes(id.slice(0,10)))return fail('Ca vừa được thay đổi. Hãy chọn lại ca trống.')
 if(!data.groups?.length||body.groupVersion!==data.groupVersion)throw Error('Khóa học vừa thay đổi. Hãy chọn lại.')
 const warning=unavailable(progress(data.groups,rows,closed,now),body.group,id)
 if(warning)throw Error(warning)
 target.group=body.group
 target.name=n; target.rev=stamp()
 return {...ok,booking:{id,name:n,group:body.group}}
 }
 if(!full)return fail('Mã quản trị chưa đúng.')
 if(action==='finishGroup'){
 const g=data.groups.find(g=>g.id===id)
 if(!g||g.end>=today)return {skipped:true}
 const booked=rows.filter(r=>r.group===id&&r.name)
 if(booked.some(r=>r.id.slice(0,10)>g.end))throw Error('Có lịch vượt hạn khóa. Hãy kiểm tra trước khi lưu.')
 archives.unshift({id:stamp(),title:g.title,start:g.start,end:g.end,cap:g.cap,groupId:g.id,saved:new Date().toISOString(),rows:booked.map(r=>({...r,groupTitle:g.title}))})
 data.groups=data.groups.filter(k=>k.id!==id)
 data.rows=rows.filter(r=>r.name?r.group!==id:r.id>now)
 data.closed=closed.filter(d=>d>=today)
 data.groupVersion=stamp()
 return ok
 }
 if(action==='groups'){assign(data,body);return ok}
 if(action==='saveDraft'){

 const {start,end,excluded=[]}=range||{}
 if(!Array.isArray(excluded))return fail('Danh sách ngày nghỉ không hợp lệ.')
 if(typeof start!=='string'||typeof end!=='string'||!/^\d{4}-\d\d-\d\d$/.test(start)||!/^\d{4}-\d\d-\d\d$/.test(end)||end<start)return fail('Khoảng ngày chưa đúng.')
 if(![start,end].every(v=>Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v))return fail('Ngày không hợp lệ.')
 if(!Array.isArray(ids)||!ids.length||ids.length+rows.length>600)return fail('Cần ít nhất một ca mới và tối đa 600 ca tính cả lịch hiện tại.')
 for(const id of ids)if(typeof id!=='string'||excluded.includes(id.slice(0,10))||id.slice(0,10)<start||id.slice(0,10)>end||!/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d$/.test(id)||id<=now||!Number.isFinite(Date.parse(id+'Z'))||new Date(id+'Z').toISOString().slice(0,16)!==id)return fail('Ngày hoặc giờ không hợp lệ.')
 const lengths=durations??ids.map(()=>120)
 if(!Array.isArray(lengths)||lengths.length!==ids.length||lengths.some((n,i)=>!Number.isInteger(n)||n<1||n+Number(ids[i].slice(11,13))*60+Number(ids[i].slice(14))>1440))return fail('Thời lượng không hợp lệ.')
 const slots=ids.map((s       ,i       )=>({id:s,minutes:lengths[i]})).sort((a    ,b    )=>a.id.localeCompare(b.id))
 for(let i=1;i<slots.length;i++)if(Date.parse(slots[i].id+'Z')<Date.parse(slots[i-1].id+'Z')+slots[i-1].minutes*60000)return fail('Các ca trong bản nháp bị trùng.')
 const pairs=(v    )=>Array.isArray(v)&&v.every(p=>typeof p?.start==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(p.start)&&Number.isInteger(p.minutes)&&p.minutes>0&&p.minutes<=1440)
 if(!config||!pairs(config.times)||!Array.isArray(config.days)||!config.special||!Object.values(config.special).every(pairs)||!Array.isArray(config.skips))return fail('Cấu hình giờ học chưa đúng.')
 if((rev||null)!==(draft?.rev||null))return fail('Bản nháp đã thay đổi. Hãy tải lại trang.')
 data.draft={rev:stamp(),start,end,slots,config}
 return {rev:data.draft.rev}
 }
 if(action==='dropDraft'||action==='publish'){
 if(!draft||draft.rev!==rev)return fail('Bản nháp đã thay đổi. Hãy tải lại trang.')
 if(action==='dropDraft'){data.draft=null;return ok}
 if(draft.slots.some(x=>x.id<=now||closed.includes(x.id.slice(0,10))||overlaps(x.id,x.minutes)))return fail('Có ca đã qua, trùng giờ hoặc vào ngày nghỉ. Hãy kiểm tra lại.')
 for(const x of draft.slots)rows.push({...x,name:null,rev:stamp(),course_start:draft.start,course_end:draft.end})
 if(!data.groups?.length)throw Error('Lưu thông tin khóa học trước khi công bố.')
 data.draft=null
 rows.sort((a,b)=>a.id.localeCompare(b.id))
 return {added:draft.slots.length}
 }
 if(action==='readArchive')return {rows:archives.find(x=>x.id===id)?.rows||fail('Không tìm thấy khóa.')}
 if(action==='move'){
 const to=range?.to
 if(typeof to!=='string'||!/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d$/.test(to)||!Number.isFinite(Date.parse(to+'Z'))||new Date(to+'Z').toISOString().slice(0,16)!==to||to<=now||id<=now||id===to)return fail('Chọn một ngày và giờ mới trong tương lai.')
 const day=to.slice(0,10)
 if(!target||target.name||day<begin||day>finish||closed.includes(day)||Number(to.slice(11,13))*60+Number(to.slice(14))+target.minutes>1440||overlaps(to,target.minutes,target))return fail('Không thể chuyển ca. Hãy kiểm tra ngày và giờ.')
 target.id=to;target.rev=stamp();rows.sort((a,b)=>a.id.localeCompare(b.id));return ok
 }
 if(action==='clearSchedule'){
 if(name!=='XÓA'||!rows.length||JSON.stringify(ids)!==JSON.stringify(rows.map(x=>x.rev)))return fail('Kiểm tra lại lịch và nhập XÓA để xác nhận.')
 data.rows=[];return {removed:rows.length}
 }
 if(action==='archive'||action==='discard'){
 if(!finish||finish!==id||finish>=today)return fail('Chỉ xử lý khóa đã kết thúc.')
 if(action==='archive'){
 if(typeof name!=='string'||!name.trim()||name.length>100)return fail('Nhập tên khóa, tối đa 100 ký tự.')
 archives.unshift({id:stamp(),title:name.trim(),start:begin,end:finish,saved:new Date().toISOString(),rows:rows.map(r=>({...r,groupTitle:data.groups?.find(g=>g.id===r.group)?.title||""}))})
 }else if(name!=='XÓA')return fail('Nhập XÓA để xác nhận.')
 data.rows=[];data.groups=[];data.groupVersion='';return ok
 }
 if(action==='close'||action==='reopen'){
 if(typeof id!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(id)||!Number.isFinite(Date.parse(id))||new Date(id).toISOString().slice(0,10)!==id)return fail('Ngày không hợp lệ.')
 data.closed=closed.filter(x=>x!==id)
 if(action==='close')data.closed.push(id)
 data.closed.sort();return ok
 }
 if(!target)return fail('Lịch đã thay đổi. Hãy kiểm tra lại.')
 if(action==='cancel'){target.name=null;target.group=null;target.rev=stamp();return ok}
 if(action==='remove'&&!target.name){rows.splice(rows.indexOf(target),1);return ok}
 return fail('Không thể thực hiện thao tác này.')
}



function cabinStorage(modules){
const {initializeApp}=modules.app
const {initializeAuth,inMemoryPersistence,signInWithEmailAndPassword,signOut}=modules.auth
const {getFirestore,doc,getDocFromServer,onSnapshot,runTransaction,Timestamp}=modules.store






const app=initializeApp(window.firebaseConfig)
const auth=initializeAuth(app,{persistence:inMemoryPersistence})
const db=getFirestore(app)
const board=doc(db,'cabin_v1','board'),status=doc(db,'cabin_v1','status'),privateDoc=doc(db,'cabin_v1','private')
const history=id=>doc(db,'cabin_history_v1',id)
const timestamp=s=>Timestamp.fromMillis(Date.parse(s+':00+07:00'))
function readData(b={},p={}){
 const start=Object.values(b.slots||{}).map(r=>r.course_start||r.id.slice(0,10)).sort()[0]
 return {groups:(b.groups||[]).map(g=>({...g,start:g.start||[start||g.end,g.end].sort()[0]})),groupVersion:b.groupVersion||"",rows:Object.values(b.slots||{}).map(({day,startsAt,...row})=>row).sort((a,b)=>a.id.localeCompare(b.id)),closed:b.closed||[],draft:p?.draft||null,archives:p?.archives||[]}
}
function pack(data,changed){
 const slots=Object.fromEntries(data.rows.map(x=>[x.id,{...x,day:x.id.slice(0,10),startsAt:timestamp(x.id)}]))
 const end=data.rows.map(x=>x.course_end).sort().at(-1)
 const expiresAt=end?Timestamp.fromMillis(timestamp(end+'T00:00').toMillis()+86400000):Timestamp.fromMillis(0)
 const groups=data.groups||[]
 const counts=Object.fromEntries(groups.map(g=>[g.id,data.rows.filter(x=>x.name&&x.group===g.id).length]))
 const order=sorted(groups).map(g=>g.id)
 const limits=Object.fromEntries(groups.map(g=>[g.id,{...g,from:timestamp(g.start+'T00:00'),until:Timestamp.fromMillis(timestamp(g.end+'T00:00').toMillis()+86400000)}]))
 const pools=order.slice(0,2).map(k=>Object.values(slots).filter(x=>!x.name&&!data.closed.includes(x.day)&&x.day<=limits[k].end).map(x=>x.startsAt))
 return {groups,groupVersion:data.groupVersion||'',counts,order,limits,early:pools[0]||[],middle:pools[1]||[],slots,closed:data.closed,changed,expiresAt}
}
function view(b,p,full){
 const data=readData(b,p)
 const result=processData(data,full)
 result.groups=data.groups.map(g=>({...g,used:data.rows.filter(x=>x.name&&x.group===g.id).length}))
 result.groupVersion=data.groupVersion
 if(full)result.archives=data.archives
 return result
}
function explain(e){
 if(e.code==='permission-denied')return Error('Firestore từ chối truy cập. Kiểm tra Rules, UID quản trị hoặc giờ bắt đầu ca.')
 if(e.code?.startsWith('auth/'))return mailError(e.code)
 if(e.code==='unavailable'||e.code==='aborted')return Error('Chưa kết nối được Firestore. Tải lại lịch trước khi thử lại.')
 return e
}
async function login(pin){
 try{
 await signInWithEmailAndPassword(auth,window.cabinAdminEmail,pin)
 return await api(true)
 }catch(e){await signOut(auth);throw explain(e)}
}
async function logout(){await signOut(auth);location.reload()}
function catalog(state){return {groups:state?.courses||[],slots:{}}}
function active(s){return !!s?.active&&s.expiresAt.toMillis()>Date.now()}
async function read(full){
 if(!full){
 const state=(await getDocFromServer(status)).data()
 if(!active(state))return view(catalog(state),null,false)
 return view((await getDocFromServer(board)).data(),null,false)
 }
 const p=await getDocFromServer(privateDoc)
 return view((await getDocFromServer(board)).data(),p.data(),true)
}
function watch(key,sync,fail){
 const full=!!key
 let b,p,state,stopBoard,hasBoard=false,hasPrivate=!full,live=true
 const error=e=>{if(live)fail(explain(e).message)}
 let archiving=false
 const render=()=>{
 if(!live||!hasBoard||!hasPrivate)return
 const d=view(b,p,full)
 sync(d)
 if(!full||archiving)return
 const today=new Date(Date.now()+25200000).toISOString().slice(0,10)
 const expired=d.groups.filter(g=>g.end<today)
 if(expired.length){
 archiving=true
 ;(async()=>{for(const g of expired){if(!live)break;await api(true,{action:'finishGroup',id:g.id})}})().catch(error).finally(()=>{archiving=false})
 }
 }
 const listen=()=>onSnapshot(board,s=>{
 if(s.metadata.hasPendingWrites)return
 b=s.data();hasBoard=true;render()
 },e=>{if(!full&&!active(state)){b=catalog(state);hasBoard=true;render()}else error(e)})
 const stop=full?onSnapshot(privateDoc,s=>{p=s.data();hasPrivate=true;render()},error):onSnapshot(status,s=>{
 state=s.data();stopBoard?.();stopBoard=null;hasBoard=false
 if(active(state))stopBoard=listen()
 else{b=catalog(state);hasBoard=true;render()}
 },error)
 if(full)stopBoard=listen()
 const t=setInterval(()=>{if(!full&&!active(state)){stopBoard?.();stopBoard=null;b=catalog(state);hasBoard=true}render()},15000)
 return ()=>{live=false;clearInterval(t);stop();stopBoard?.()}
}
async function api(key,body){
 const full=!!key
 try{
 if(!body)return await read(full)
 if(!full&&body.action!=='book')throw Error('Cần đăng nhập quản trị.')
 if(body.action==='readArchive'){
 const item=(await getDocFromServer(history(body.id))).data()
 if(!item)throw Error('Không tìm thấy khóa học.')
 return {rows:item.rows}
 }
 return await runTransaction(db,async tx=>{
 const b=(await tx.get(board)).data()
 const p=full?(await tx.get(privateDoc)).data():null
 const data=readData(b,p)
 const answer=processData(data,full,body)
 if(body.action==='book'){
 const row=data.rows.find(x=>x.id===body.id)
 const pools={}
 for(const k of ['early','middle'])pools[k]=b[k].filter(t=>t.toMillis()!==b.slots[body.id].startsAt.toMillis())
 tx.update(board,{...pools,counts:{...b.counts,[body.group]:b.counts[body.group]+1},changed:body.id,slots:{...b.slots,[body.id]:{...b.slots[body.id],group:row.group,name:row.name,rev:row.rev}}})
 return answer
 }
 if(answer.skipped)return answer
 if(body.action==='archive'||body.action==='finishGroup'){
 const {rows,...meta}=data.archives[0]
 tx.set(history(meta.id),{...meta,rows})
 data.archives[0]={...meta,total:rows.length}
 }
 if(['saveDraft','dropDraft','publish','archive','finishGroup'].includes(body.action))
 tx.set(privateDoc,{draft:data.draft,archives:data.archives})
 if(!['saveDraft','dropDraft'].includes(body.action)){
 const packed=pack(data,'')
 if(data.rows.length>600)throw Error('Mỗi lịch tối đa 600 ca. Hãy chia thành các khóa nhỏ hơn.')
 tx.set(board,packed)
 tx.set(status,{active:data.rows.length>0,expiresAt:packed.expiresAt,courses:data.groups.map(({id,title,start,end,paused})=>({id,title,start,end,paused:!!paused,cap:packed.limits[id].cap}))})
 }
 return answer
 })
 }catch(e){throw explain(e)}
}

function mailError(code){
 const msg={
 'auth/invalid-credential':'Email hoặc mật khẩu Firebase chưa đúng.',
 'auth/user-not-found':'Chưa tìm thấy tài khoản trong Firebase Authentication.',
 'auth/wrong-password':'Mật khẩu Firebase chưa đúng.',
 'auth/operation-not-allowed':'Hãy bật Email/Password trong Firebase Authentication.',
 'auth/configuration-not-found':'Cần thiết lập Firebase Authentication cho dự án cabinankhang.',
 'auth/network-request-failed':'Kiểm tra kết nối Internet.',
 'auth/too-many-requests':'Vui lòng đợi rồi thử lại.',
 'auth/user-disabled':'Tài khoản này đã bị vô hiệu hóa.'
 }
 return Error((msg[code]||'Không thể đăng nhập Firebase.')+' ('+code+')')
}

return {api,login,logout,watch}
}


let connection
async function firebaseModules(){
 const attempts=['11.10.0','12.7.0']
 for(const v of attempts){
  const path='https://www.gstatic.com/firebasejs/'+v+'/firebase-'
  try{
   const [app,auth,store]=await Promise.race([
    Promise.all(['app','auth','firestore'].map(x=>import(path+x+'.js'))),
    new Promise((_,reject)=>setTimeout(()=>reject(Error('Chờ quá lâu')),6500))
   ])
   return {app,auth,store}
  }catch(e){console.warn('Firebase SDK '+v,e.message)}
 }
 throw Error('Không tải được Firebase. Kiểm tra mạng và quyền kết nối tới www.gstatic.com.')
}
function connect(){
 if(!connection)connection=firebaseModules().then(cabinStorage).catch(e=>{connection=null;throw e})
 return connection
}
async function login(pin){return (await connect()).login(pin)}
async function logout(){return (await connect()).logout()}
async function api(key,body){return (await connect()).api(key,body)}
function watch(key,sync,fail){
 let closed=false,stop
 const slow=setTimeout(()=>{if(!closed)window.cabinNotice('Chưa nhận được dữ liệu lịch. Kiểm tra kết nối Internet và Firestore.')},15500)
 const error=msg=>{clearTimeout(slow);if(!closed){fail(msg);window.cabinNotice(msg)}}
 connect().then(store=>{
 if(!closed)stop=store.watch(key,d=>{clearTimeout(slow);if(!closed){window.cabinNotice('');sync(d)}},error)
 }).catch(e=>error(e.message))
 return ()=>{closed=true;clearTimeout(slow);stop?.()}
}

'use client';

var _linkParams$get;





const now = () => new Date(Date.now() + 25200000).toISOString().slice(0, 16);
const date = (s, i = 0) => new Date(Date.parse(s.slice(0, 10)) + 86400000 * i).toISOString().slice(0, 10);
const week = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
const day = s => new Date(s.slice(0, 10)).getUTCDay();
const label = s => (day(s) ? 'Thứ ' + (day(s) + 1) : 'Chủ nhật') + ', ' + s.slice(0, 10).split('-').reverse().join('/');
const pad = v => String(v).padStart(2, '0');
const minuteOfDay = t => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
const clockText = n => pad(Math.floor(n / 60)) + ':' + pad(n % 60);
const endOf = p => minuteOfDay(p.start) + p.minutes;
const time = s => {
  var _s$minutes;
  return s.id.slice(11) + ' – ' + clockText(minuteOfDay(s.id.slice(11)) + ((_s$minutes = s.minutes) !== null && _s$minutes !== void 0 ? _s$minutes : 120));
};
const migrate = a => a.map(v => typeof v === 'string' ? {
  start: v,
  minutes: 120
} : v).sort((a, b) => a.start.localeCompare(b.start));
const base = migrate(['08:00', '10:00', '14:00']);
function shifted(times, index, value, length = times[index].minutes) {
  const result = times.slice();
  if (value < 0 || length <= 0 || value + length > 1440 || index > 0 && value < endOf(times[index - 1])) return null;
  result[index] = {
    start: clockText(value),
    minutes: length
  };
  for (let i = index + 1; i < times.length; i++) {
    const previousEnd = endOf(result[i - 1]);
    const current = minuteOfDay(times[i].start);
    const start = current === endOf(times[i - 1]) ? previousEnd : Math.max(previousEnd, current);
    if (start + times[i].minutes > 1440) return null;
    result[i] = {
      ...times[i],
      start: clockText(start)
    };
  }
  return result;
}
function RoundClock({
  value,
  change
}) {
  const hour = Math.floor(value / 60),
    minute = value % 60;
  const [minutes, mode] = state(false);
  function turn(e) {
    const box = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - box.left - box.width / 2,
      dy = e.clientY - box.top - box.height / 2;
    if (Math.hypot(dx, dy) < 8) return;
    const f = (Math.atan2(dx, -dy) / (2 * Math.PI) + 1) % 1;
    change(minutes ? hour * 60 + Math.round(f * 60) % 60 : (hour >= 12 ? 720 : 0) + Math.round(f * 12) % 12 * 60 + minute);
  }
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsxs("div", {
      className: "handmode",
      children: [/*#__PURE__*/_jsxs("button", {
        type: "button",
        "aria-pressed": !minutes,
        onClick: () => mode(false),
        children: ["Gi\u1EDD ", pad(hour)]
      }), /*#__PURE__*/_jsxs("button", {
        type: "button",
        "aria-pressed": minutes,
        onClick: () => mode(true),
        children: ["Ph\xFAt ", pad(minute)]
      }), /*#__PURE__*/_jsx("button", {
        type: "button",
        onClick: () => change((value + 720) % 1440),
        children: hour < 12 ? 'SA' : 'CH'
      })]
    }), /*#__PURE__*/_jsxs("svg", {
      className: "analog",
      viewBox: "-115 -115 230 230",
      "aria-label": "\u0110\u1ED3ng h\u1ED3 kim",
      onPointerDown: e => {
        e.currentTarget.setPointerCapture(e.pointerId);
        turn(e);
      },
      onPointerMove: e => {
        if (e.currentTarget.hasPointerCapture(e.pointerId)) turn(e);
      },
      onPointerUp: e => {
        turn(e);
        mode(true);
      },
      children: [/*#__PURE__*/_jsx("circle", {
        r: "111",
        fill: "#fff",
        stroke: "#155f51",
        strokeWidth: "5"
      }), /*#__PURE__*/_jsx("circle", {
        r: "107",
        fill: "#fcfffd",
        stroke: "#accfc2"
      }), Array.from({
        length: 60
      }, (_, j) => /*#__PURE__*/_jsx("path", {
        d: 'M0 -105V' + (j % 5 ? -101 : -96),
        stroke: j % 5 ? '#88939b' : '#1b2829',
        strokeWidth: j % 5 ? 1 : 2,
        transform: 'rotate(' + j * 6 + ')'
      }, j)), Array.from({
        length: 12
      }, (_, j) => /*#__PURE__*/_jsx("text", {
        x: 83 * Math.sin(Math.PI * j / 6),
        y: 83 * -Math.cos(Math.PI * j / 6) + 7,
        textAnchor: "middle",
        fontSize: "21",
        fill: "#101b22",
        children: minutes ? pad(j * 5) : j || 12
      }, j)), /*#__PURE__*/_jsx("text", {
        x: "0",
        y: "-41",
        textAnchor: "middle",
        fontSize: "7",
        fill: "#57776b",
        children: "AN KHANG"
      }), /*#__PURE__*/_jsxs("g", {
        strokeLinecap: "round",
        children: [/*#__PURE__*/_jsx("path", {
          d: "M0 9V-49",
          stroke: minutes ? '#131c21' : '#007957',
          strokeWidth: "6",
          transform: 'rotate(' + (hour * 30 + minute / 2) + ')'
        }), /*#__PURE__*/_jsx("path", {
          d: "M0 12V-73",
          stroke: minutes ? '#007957' : '#131c21',
          strokeWidth: "3",
          transform: 'rotate(' + minute * 6 + ')'
        })]
      }), /*#__PURE__*/_jsx("circle", {
        r: "5",
        fill: "#182825"
      }), /*#__PURE__*/_jsx("circle", {
        r: "2",
        fill: "#d5b886"
      })]
    }), /*#__PURE__*/_jsxs("div", {
      className: "fine",
      children: [/*#__PURE__*/_jsxs("button", {
        type: "button",
        onClick: () => change((value + (minutes ? 1439 : 1380)) % 1440),
        children: ["\u22121 ", minutes ? 'phút' : 'giờ']
      }), /*#__PURE__*/_jsx("small", {
        children: minutes ? 'Chọn phút' : 'Chọn giờ'
      }), /*#__PURE__*/_jsxs("button", {
        type: "button",
        onClick: () => change((value + (minutes ? 1 : 60)) % 1440),
        children: ["+1 ", minutes ? 'phút' : 'giờ']
      })]
    }), /*#__PURE__*/_jsx("div", {
      className: "quick",
      children: [0, 15, 30, 45].map(m => /*#__PURE__*/_jsxs("button", {
        type: "button",
        onClick: () => change(hour * 60 + m),
        children: [":", pad(m)]
      }, m))
    })]
  });
}
function MoveClock({
  at,
  length,
  apply
}) {
  const clock = useRef(null);
  const [value, setValue] = state(0),
    [seq, newSeq] = state(0);
  function start() {
    var _clock$current;
    setValue(minuteOfDay(at));
    newSeq(n => n + 1);
    (_clock$current = clock.current) === null || _clock$current === void 0 || _clock$current.showModal();
  }
  const fits = value + length <= 1440;
  return /*#__PURE__*/_jsxs("div", {
    className: "moveClock",
    children: ["Gi\u1EDD b\u1EAFt \u0111\u1EA7u", /*#__PURE__*/_jsxs("button", {
      type: "button",
      className: "openClock",
      "aria-label": 'Chọn giờ bắt đầu ' + at,
      onClick: start,
      children: [at, /*#__PURE__*/_jsx(Clock3, {})]
    }), /*#__PURE__*/_jsxs("dialog", {
      ref: clock,
      className: "clockbox",
      "aria-label": "\u0110\u1ED3ng h\u1ED3 chuy\u1EC3n ca",
      onKeyDown: e => {
        if (e.key === 'Enter' && e.target === clock.current) e.preventDefault();
      },
      children: [/*#__PURE__*/_jsxs("div", {
        className: "head",
        children: [/*#__PURE__*/_jsxs("h2", {
          children: [/*#__PURE__*/_jsx(Clock3, {}), "Ch\u1ECDn gi\u1EDD b\u1EAFt \u0111\u1EA7u"]
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          "aria-label": "\u0110\xF3ng \u0111\u1ED3ng h\u1ED3",
          onClick: () => {
            var _clock$current2;
            return (_clock$current2 = clock.current) === null || _clock$current2 === void 0 ? void 0 : _clock$current2.close();
          },
          children: /*#__PURE__*/_jsx(X, {})
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "clockrange",
        "aria-live": "polite",
        children: [clockText(value), " \u2013 ", fits ? clockText(value + length) : '—']
      }), /*#__PURE__*/_jsx(RoundClock, {
        value: value,
        change: setValue
      }, seq), !fits && /*#__PURE__*/_jsx("p", {
        role: "alert",
        children: "Gi\u1EDD k\u1EBFt th\xFAc v\u01B0\u1EE3t qu\xE1 24:00."
      }), /*#__PURE__*/_jsxs("div", {
        className: "row",
        children: [/*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: () => {
            var _clock$current3;
            return (_clock$current3 = clock.current) === null || _clock$current3 === void 0 ? void 0 : _clock$current3.close();
          },
          children: "H\u1EE7y"
        }), /*#__PURE__*/_jsx("button", {
          type: "button",
          className: "primary",
          disabled: !fits,
          onClick: () => {
            var _clock$current4;
            apply(clockText(value));
            (_clock$current4 = clock.current) === null || _clock$current4 === void 0 || _clock$current4.close();
          },
          children: "\xC1p d\u1EE5ng"
        })]
      })]
    })]
  });
}
function ClockEditor({
  times,
  update
}) {
  var _original$idx$minutes, _original$idx, _original$idx$minutes2, _original$idx2;
  const ref = useRef(null);
  const [idx, I] = state(-1),
    [value, V] = state(0),
    [original, O] = state([]),
    [warning, warn] = state('');
  const draft = idx >= 0 ? shifted(original, idx, value) : null;
  const addStart = times.length ? endOf(times[times.length - 1]) : 480;
  function resize(i, n) {
    const result = shifted(times, i, minuteOfDay(times[i].start), n);
    if (result) {
      warn('');
      update(result);
    } else warn(n === 0 ? 'Thời lượng phải lớn hơn 0 phút.' : 'Ca cuối vượt quá 24:00. Hãy giảm thời lượng hoặc bỏ bớt ca.');
  }
  function begin(i) {
    var _ref$current;
    warn('');
    O(times);
    I(i);
    V(minuteOfDay(times[i].start));
    (_ref$current = ref.current) === null || _ref$current === void 0 || _ref$current.showModal();
  }
  function change(n) {
    V(n);
    update(shifted(original, idx, n) || original);
  }
  function finish(save) {
    var _ref$current2;
    update(save && draft ? draft : original);
    (_ref$current2 = ref.current) === null || _ref$current2 === void 0 || _ref$current2.close();
    I(-1);
  }
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx("div", {
      className: "pairs",
      children: times.map((p, i) => /*#__PURE__*/_jsxs("div", {
        className: "pair",
        children: [/*#__PURE__*/_jsxs("b", {
          children: ["Ca ", i + 1]
        }), /*#__PURE__*/_jsxs("div", {
          className: "pairStart",
          children: ["Gi\u1EDD b\u1EAFt \u0111\u1EA7u", /*#__PURE__*/_jsxs("button", {
            "aria-label": 'Chỉnh ca ' + (i + 1) + ' lúc ' + p.start,
            onClick: () => begin(i),
            children: [/*#__PURE__*/_jsx(Clock3, {}), p.start]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "length",
          children: ["Th\u1EDDi l\u01B0\u1EE3ng", /*#__PURE__*/_jsxs("div", {
            children: [/*#__PURE__*/_jsx("select", {
              "aria-label": 'Số giờ ca ' + (i + 1),
              value: Math.floor(p.minutes / 60),
              onChange: e => resize(i, 60 * Number(e.target.value) + p.minutes % 60 || 30),
              children: Array.from({
                length: 25
              }, (_, v) => /*#__PURE__*/_jsxs("option", {
                value: v,
                children: [v, " gi\u1EDD"]
              }, v))
            }), /*#__PURE__*/_jsx("select", {
              "aria-label": 'Số phút ca ' + (i + 1),
              value: p.minutes % 60,
              onChange: e => resize(i, 60 * Math.floor(p.minutes / 60) + Number(e.target.value)),
              children: Array.from({
                length: 60
              }, (_, v) => /*#__PURE__*/_jsxs("option", {
                value: v,
                children: [pad(v), " ph\xFAt"]
              }, v))
            })]
          })]
        }), /*#__PURE__*/_jsxs("div", {
          className: "pairEnd",
          children: ["Gi\u1EDD k\u1EBFt th\xFAc", /*#__PURE__*/_jsx("output", {
            "aria-live": "polite",
            children: clockText(endOf(p))
          })]
        }), /*#__PURE__*/_jsx("button", {
          className: "remove",
          "aria-label": 'Bỏ ca ' + (i + 1),
          onClick: () => {
            warn('');
            update(times.filter((_, j) => j !== i));
          },
          children: /*#__PURE__*/_jsx(X, {})
        })]
      }, i))
    }), warning && /*#__PURE__*/_jsx("p", {
      role: "alert",
      children: warning
    }), /*#__PURE__*/_jsxs("div", {
      className: "line clockline",
      children: [/*#__PURE__*/_jsxs("button", {
        className: "addpair",
        onClick: () => {
          if (addStart + 120 > 1440) {
            warn('Không đủ 2 giờ cuối ngày. Hãy điều chỉnh ca trước để có thêm thời gian.');
            return;
          }
          warn('');
          update([...times, {
            start: clockText(addStart),
            minutes: 120
          }]);
        },
        children: [/*#__PURE__*/_jsx(Plus, {}), "Th\xEAm gi\u1EDD"]
      }), /*#__PURE__*/_jsx("button", {
        onClick: () => {
          warn('');
          update(base);
        },
        children: "Gi\u1EDD m\u1EB7c \u0111\u1ECBnh"
      })]
    }), /*#__PURE__*/_jsxs("dialog", {
      className: "clockbox",
      ref: ref,
      "aria-label": "Ch\u1ECDn gi\u1EDD b\u1EAFt \u0111\u1EA7u",
      onCancel: e => {
        e.preventDefault();
        finish(false);
      },
      children: [/*#__PURE__*/_jsxs("div", {
        className: "head",
        children: [/*#__PURE__*/_jsxs("h2", {
          children: [/*#__PURE__*/_jsx(Clock3, {}), "Gi\u1EDD b\u1EAFt \u0111\u1EA7u ca ", idx + 1]
        }), /*#__PURE__*/_jsx("button", {
          "aria-label": "\u0110\xF3ng \u0111\u1ED3ng h\u1ED3",
          onClick: () => finish(false),
          children: /*#__PURE__*/_jsx(X, {})
        })]
      }), /*#__PURE__*/_jsxs("div", {
        className: "clockrange",
        "aria-live": "polite",
        children: [clockText(value), " \u2013 ", value + ((_original$idx$minutes = (_original$idx = original[idx]) === null || _original$idx === void 0 ? void 0 : _original$idx.minutes) !== null && _original$idx$minutes !== void 0 ? _original$idx$minutes : 120) <= 1440 ? clockText(value + ((_original$idx$minutes2 = (_original$idx2 = original[idx]) === null || _original$idx2 === void 0 ? void 0 : _original$idx2.minutes) !== null && _original$idx$minutes2 !== void 0 ? _original$idx$minutes2 : 120)) : '—']
      }), /*#__PURE__*/_jsx(RoundClock, {
        value: value,
        change: change
      }, idx), draft ? /*#__PURE__*/_jsxs("p", {
        children: ["Gi\u1EDD b\u1EAFt \u0111\u1EA7u c\xE1c ca", /*#__PURE__*/_jsx("br", {}), /*#__PURE__*/_jsx("b", {
          children: draft.map(p => p.start).join(' · ')
        })]
      }) : /*#__PURE__*/_jsx("p", {
        role: "alert",
        children: idx > 0 && value < endOf(original[idx - 1]) ? 'Chọn từ ' + clockText(endOf(original[idx - 1])) + ' để tránh trùng ca trước.' : 'Không đủ thời gian trước 24:00. Hãy chọn giờ sớm hơn.'
      }), /*#__PURE__*/_jsxs("div", {
        className: "row",
        children: [/*#__PURE__*/_jsx("button", {
          onClick: () => finish(false),
          children: "H\u1EE7y"
        }), /*#__PURE__*/_jsx("button", {
          className: "primary",
          disabled: !draft,
          onClick: () => finish(true),
          children: "\xC1p d\u1EE5ng"
        })]
      })]
    })]
  });
}
function generate(start, end, times, days, rows, excluded = [], special = {}, courses = []) {
  const out = [];
  const current = now();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || !/^\d{4}-\d{2}-\d{2}$/.test(end) || start > end || start < current.slice(0, 10)) return out;
  const plans = new Map(days.map(d => {
    var _special$d;
    return [d, [...((_special$d = special[d]) !== null && _special$d !== void 0 ? _special$d : times)].filter(p => p.start && p.minutes > 0 && endOf(p) <= 1440).sort((a, b) => minuteOfDay(a.start) - minuteOfDay(b.start))];
  }));
  if (!Array.from(plans.values()).some(plan => plan.length)) return out;
  const omit = new Set(excluded);
  const occupied = new Map();
  for (const row of rows) {
    var _row$minutes;
    const d = row.id.slice(0, 10);
    if (!occupied.has(d)) occupied.set(d, []);
    occupied.get(d).push({
      start: row.id.slice(11),
      minutes: (_row$minutes = row.minutes) !== null && _row$minutes !== void 0 ? _row$minutes : 120
    });
  }
  // Finish every eligible start on this date before advancing to the next date.
  const last = Date.parse(end);
  for (let t = Date.parse(start); t <= last; t += 86400000) {
    var _occupied$get;
    const dt = new Date(t),
      d = dt.toISOString().slice(0, 10);
    const plan = plans.get(dt.getUTCDay());
    if (!plan || omit.has(d) || courses.length && !courses.some(g => g.cap > 0 && d >= g.start && d <= g.end)) continue;
    const busy = (_occupied$get = occupied.get(d)) !== null && _occupied$get !== void 0 ? _occupied$get : [];
    for (const pair of plan) {
      const id = d + 'T' + pair.start;
      if (id <= current || busy.some(p => minuteOfDay(pair.start) < endOf(p) && minuteOfDay(p.start) < endOf(pair))) continue;
      out.push({
        id,
        minutes: pair.minutes,
        name: null,
        rev: id
      });
      if (out.length + rows.length > 600) return out;
      busy.push(pair);
    }
  }
  return out;
}
const monday = s => date(s, -((day(s) + 6) % 7));
const shortDate = s => s.slice(0, 10).split('-').reverse().join('/');
function WeekTable({
  items,
  starts = [],
  onMove,
  admin = false,
  preview = false,
  selected,
  onPick,
  focus = '',
  filter = 0,
  excluded = [],
  toggle,
  from = '',
  until = '',
  weekdays = []
}) {
  const [drag, grab] = state(null);
  const today = date(now());
  const ptr = useRef(null);
  const suppress = useRef(false);
  function zone(d, h) {
    if (!onMove || excluded.includes(d) || d < today || d < from || d > until) return {};
    return {
      'data-day': d,
      'data-start': h || '',
      'data-board': preview ? 'draft' : 'live'
    };
  }
  function release() {
    var _p$hot, _p$ghost;
    const p = ptr.current;
    p === null || p === void 0 || (_p$hot = p.hot) === null || _p$hot === void 0 || _p$hot.classList.remove('hot');
    p === null || p === void 0 || (_p$ghost = p.ghost) === null || _p$ghost === void 0 || _p$ghost.remove();
    ptr.current = null;
    grab(null);
  }
  useEffect(() => () => {
    var _ptr$current;
    (_ptr$current = ptr.current) === null || _ptr$current === void 0 || (_ptr$current = _ptr$current.ghost) === null || _ptr$current === void 0 || _ptr$current.remove();
  }, []);
  function handlers(x) {
    return {
      onPointerDown: e => {
        if (!e.isPrimary || e.button !== 0) return;
        suppress.current = false;
        e.currentTarget.setPointerCapture(e.pointerId);
        ptr.current = {
          x: e.clientX,
          y: e.clientY,
          active: false
        };
      },
      onPointerMove: e => {
        var _document$elementFrom, _p$hot2, _p$hot3;
        const p = ptr.current;
        if (!p || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
        if (!p.active) {
          if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 7) return;
          p.active = true;
          grab(x);
          const ghost = document.createElement('div');
          ghost.className = 'floatingCa';
          ghost.textContent = time(x);
          document.body.appendChild(ghost);
          p.ghost = ghost;
        }
        if (p.ghost) {
          p.ghost.style.left = e.clientX + 'px';
          p.ghost.style.top = e.clientY + 'px';
        }
        const target = (_document$elementFrom = document.elementFromPoint(e.clientX, e.clientY)) === null || _document$elementFrom === void 0 ? void 0 : _document$elementFrom.closest('[data-day]');
        (_p$hot2 = p.hot) === null || _p$hot2 === void 0 || _p$hot2.classList.remove('hot');
        p.hot = (target === null || target === void 0 ? void 0 : target.dataset.board) === (preview ? 'draft' : 'live') ? target : null;
        (_p$hot3 = p.hot) === null || _p$hot3 === void 0 || _p$hot3.classList.add('hot');
        if (e.clientY < 60 || e.clientY > window.innerHeight - 60) window.scrollBy(0, e.clientY < 60 ? -22 : 22);
      },
      onPointerUp: e => {
        const p = ptr.current;
        if (p !== null && p !== void 0 && p.active) {
          var _document$elementFrom2;
          suppress.current = true;
          setTimeout(() => {
            suppress.current = false;
          }, 300);
          const target = (_document$elementFrom2 = document.elementFromPoint(e.clientX, e.clientY)) === null || _document$elementFrom2 === void 0 ? void 0 : _document$elementFrom2.closest('[data-day]');
          if (target !== null && target !== void 0 && target.dataset.day && target.dataset.board === (preview ? 'draft' : 'live')) {
            const destDay = target.dataset.day;
            const start = destDay === x.id.slice(0, 10) && target.dataset.start ? target.dataset.start : x.id.slice(11);
            onMove === null || onMove === void 0 || onMove(x, destDay, start, preview);
          }
        }
        release();
      },
      onPointerCancel: release,
      onLostPointerCapture: () => {
        if (ptr.current) release();
      },
      onClickCapture: e => {
        if (suppress.current) {
          e.preventDefault();
          e.stopPropagation();
          suppress.current = false;
        }
      },
      'data-movable': 'yes',
      title: 'Kéo hoặc bấm để chuyển ca trống'
    };
  }
  const timeline = Array.from(new Set([...starts, ...items.map(x => x.id.slice(11))])).sort();
  const timed = timeline.length > 0;
  const groups = new Map();
  for (const item of items) {
    const w = monday(item.id);
    if (focus && w !== monday(focus)) continue;
    if (!groups.has(w)) groups.set(w, []);
    groups.get(w).push(item);
  }
  for (const d of excluded) if ((!focus || d === focus) && !groups.has(monday(d))) groups.set(monday(d), []);
  if (onMove && from && until && from <= until && !focus && Date.parse(until) - Date.parse(from) <= 90 * 86400000) {
    for (let t = Date.parse(monday(from)); t <= Date.parse(until); t += 7 * 86400000) {
      const w = new Date(t).toISOString().slice(0, 10);
      if (!groups.has(w)) groups.set(w, []);
    }
  }
  if (!groups.size) groups.set(monday(focus || from || today), []);
  return /*#__PURE__*/_jsx(_Fragment, {
    children: Array.from(groups.keys()).sort().map(start => {
      const dates = Array.from({
        length: 7
      }, (_, i) => date(start, i));
      const slots = groups.get(start);
      const columns = dates.map(d => slots.filter(x => x.id.startsWith(d)).sort((a, b) => a.id.localeCompare(b.id)));
      const hours = timed ? timeline.map((_, i) => i) : Array.from({
        length: slots.length ? Math.max(...columns.map(c => c.length)) : 3
      }, (_, i) => i);
      const range = w => shortDate(w) + ' – ' + shortDate(date(w, 6));
      return /*#__PURE__*/_jsxs("section", {
        className: "weekly",
        children: [/*#__PURE__*/_jsxs("div", {
          className: "weekbar",
          children: [preview && /*#__PURE__*/_jsx("b", {
            children: "L\u1ECBch d\u1EF1 ki\u1EBFn"
          }), /*#__PURE__*/_jsx(CalendarDays, {}), /*#__PURE__*/_jsx("b", {
            children: range(start)
          })]
        }), /*#__PURE__*/_jsx("div", {
          className: "sheet",
          tabIndex: 0,
          role: "region",
          "aria-label": "Th\u1EDDi kh\xF3a bi\u1EC3u theo tu\u1EA7n",
          children: /*#__PURE__*/_jsxs("table", {
            "aria-label": preview ? 'Lịch dự kiến' : 'Lịch học Cabin',
            children: [/*#__PURE__*/_jsx("thead", {
              children: /*#__PURE__*/_jsxs("tr", {
                children: [/*#__PURE__*/_jsx("th", {
                  scope: "col",
                  children: timed ? 'Bắt đầu' : 'Ca học'
                }), dates.map((d, i) => {
                  const off = excluded.includes(d);
                  const editable = preview && toggle && d >= from && d <= until && weekdays.includes(day(d));
                  const title = /*#__PURE__*/_jsxs(_Fragment, {
                    children: [i === 6 ? 'Chủ nhật' : 'Thứ ' + (i + 2), /*#__PURE__*/_jsx("small", {
                      children: shortDate(d).slice(0, 5)
                    })]
                  });
                  return /*#__PURE__*/_createElement("th", {
                    ...zone(d),
                    key: d,
                    scope: "col",
                    className: off ? 'off' : d === (focus || today) ? 'highlight' : ''
                  }, editable ? /*#__PURE__*/_jsxs("button", {
                    type: "button",
                    "aria-pressed": off,
                    "aria-label": (off ? 'Xếp lại ' : 'Không xếp ') + label(d),
                    onClick: () => toggle(d),
                    children: [title, /*#__PURE__*/_jsx("small", {
                      children: off ? 'Xếp lại' : 'Bỏ ngày'
                    })]
                  }) : title);
                })]
              })
            }), /*#__PURE__*/_jsxs("tbody", {
              children: [hours.map(h => /*#__PURE__*/_jsxs("tr", {
                children: [/*#__PURE__*/_jsx("th", {
                  scope: "row",
                  children: timed ? timeline[h] : 'Ca ' + (h + 1)
                }), dates.map((d, j) => {
                  const x = timed ? columns[j].find(s => s.id.slice(11) === timeline[h]) : columns[j][h],
                    id = (x === null || x === void 0 ? void 0 : x.id) || '';
                  if (excluded.includes(d) && !(admin && x !== null && x !== void 0 && x.name)) return /*#__PURE__*/_jsx("td", {
                    className: "off",
                    children: "Ngh\u1EC9"
                  }, d);
                  const skip = !x || focus && d !== focus || filter === 1 && (x.name || x.lock || id <= now()) || filter === 2 && !x.name;
                  if (!x || skip) {
                    const canDrop = drag && !x && d >= from && d <= until && d >= today;
                    const keep = drag && d !== drag.id.slice(0, 10);
                    const targetHour = keep ? drag.id.slice(11) : timeline[h];
                    return /*#__PURE__*/_jsx("td", {
                      ...(!x ? zone(d, timeline[h]) : {}),
                      className: canDrop ? 'dropzone' + (keep && timeline[h] === targetHour ? ' keepHour' : '') : '',
                      "aria-label": x ? 'Đã lọc' : 'Không có ca',
                      children: canDrop ? 'Thả · ' + targetHour : '—'
                    }, d);
                  }
                  const slotLabel = x.name || x.lock || (id <= now() ? 'Đã qua' : selected === id ? 'Đang chọn' : 'Còn trống');
                  const movable = !!onMove && !x.name && x.id > now();
                  const attrs = movable ? handlers(x) : {};
                  return /*#__PURE__*/_jsx("td", {
                    children: preview ? /*#__PURE__*/_jsxs("button", {
                      ...attrs,
                      onClick: () => onMove === null || onMove === void 0 ? void 0 : onMove(x, d, id.slice(11), true),
                      className: "planned celltime",
                      children: [/*#__PURE__*/_jsx("strong", {
                        children: time(x)
                      }), /*#__PURE__*/_jsxs("div", {
                        children: [/*#__PURE__*/_jsx("i", {}), "C\xF2n tr\u1ED1ng"]
                      })]
                    }) : /*#__PURE__*/_jsxs("button", {
                      ...attrs,
                      className: 'celltime ' + (x.group || '') + ' ' + (x.lock ? 'held' : x.name ? 'booked' : id <= now() ? 'past' : selected === id ? 'selected' : 'free'),
                      disabled: !onPick || !admin && !!(x.name || x.lock),
                      "aria-label": label(id) + ' ' + time(x) + ' ' + slotLabel,
                      onClick: () => movable ? onMove === null || onMove === void 0 ? void 0 : onMove(x, d, id.slice(11), false) : onPick === null || onPick === void 0 ? void 0 : onPick(x),
                      children: [/*#__PURE__*/_jsx("strong", {
                        children: time(x)
                      }), /*#__PURE__*/_jsxs("div", {
                        className: "bookingText",
                        children: [!x.name && !x.lock && (selected === id ? /*#__PURE__*/_jsx(Check, {}) : id > now() ? /*#__PURE__*/_jsx("i", {}) : null), /*#__PURE__*/_jsx("b", {
                          children: slotLabel
                        })]
                      }), x.name && x.groupTitle && /*#__PURE__*/_jsx("small", {
                        children: x.groupTitle
                      }), excluded.includes(d) && /*#__PURE__*/_jsx("small", {
                        children: "Ng\xE0y ngh\u1EC9"
                      })]
                    })
                  }, d);
                })]
              }, h)), onMove && timed && /*#__PURE__*/_jsxs("tr", {
                className: "otherTime",
                children: [/*#__PURE__*/_jsx("th", {
                  scope: "row",
                  children: "Gi\u1EEF gi\u1EDD"
                }), dates.map(d => /*#__PURE__*/_jsx("td", {
                  ...zone(d),
                  className: d >= from && d <= until && d >= today && !excluded.includes(d) ? 'dropzone' : '',
                  children: d >= from && d <= until && d >= today && !excluded.includes(d) ? drag ? time(drag) : 'Thả ca vào đây' : '—'
                }, d))]
              })]
            })]
          })
        }), /*#__PURE__*/_jsxs("div", {
          className: "weekhint",
          children: [/*#__PURE__*/_jsxs("small", {
            children: ["\u2014 ", filter || focus ? 'Không có ca phù hợp' : 'Không có ca học']
          }), /*#__PURE__*/_jsx("small", {
            className: "swipe",
            children: "Vu\u1ED1t ngang \u0111\u1EC3 xem \u0111\u1EE7 7 ng\xE0y"
          })]
        })]
      }, start);
    })
  });
}
const linkParams = new URLSearchParams(location.search);
const linkGroup = linkParams.has('khoa') ? ((_linkParams$get = linkParams.get('khoa')) === null || _linkParams$get === void 0 ? void 0 : _linkParams$get.trim()) || 'invalid' : '';
function CourseHeader({
  course,
  hasDates
}) {
  return /*#__PURE__*/_jsxs("div", {
    className: "directCourse",
    children: [/*#__PURE__*/_jsx("small", {
      children: "Kh\xF3a h\u1ECDc c\u1EE7a b\u1EA1n"
    }), /*#__PURE__*/_jsx("h1", {
      children: course.title
    }), /*#__PURE__*/_jsxs("div", {
      children: [/*#__PURE__*/_jsx(CalendarDays, {}), " ", shortDate(course.start), " \u2013 ", shortDate(course.end)]
    }), /*#__PURE__*/_jsx("p", {
      role: "status",
      children: course.paused ? 'Khóa đang tạm dừng đăng ký.' : !course.remaining ? 'Khóa đã đủ số lượt đăng ký.' : !hasDates ? 'Khóa chưa có ca sắp tới. Vui lòng quay lại sau.' : 'Nhập họ tên rồi chọn một ca trống để đăng ký.'
    })]
  });
}
function newCourse() {
  return {
    id: 'g' + crypto.randomUUID(),
    title: '',
    cap: 10,
    start: date(now()),
    end: date(now(), 60),
    paused: false
  };
}
function publicHome() {
  const home = new URL('../', location.href);
  if (['127.0.0.1', 'localhost'].includes(home.hostname)) return 'https://nguyenkhangthaianh2k3-max.github.io/thoikhoabieucabin/';
  return home.href;
}
function Courses({
  groups,
  stats,
  rows,
  version,
  busy,
  save,
  fill,
  filter,
  setFilter,
  hasDraft
}) {
  const [editing, edit] = state(false),
    [draft, change] = state(null),
    [mapping, map] = state({}),
    [warning, warn] = state('');
  const [initial] = state(() => version || defaults.every(g => g.end < date(now())) ? [newCourse()] : defaults);
  const [home, setHome] = state(() => {
    try {
      return localStorage.cabinHome || publicHome();
    } catch {
      return publicHome();
    }
  });
  const [copied, mark] = state('');
  const list = draft || (groups.length ? groups : initial);
  function add() {
    const item = newCourse();
    change([...list, item]);
    edit(true);
    warn('');
    requestAnimationFrame(() => {
      var _document$getElementB;
      return (_document$getElementB = document.getElementById(item.id)) === null || _document$getElementB === void 0 ? void 0 : _document$getElementB.focus();
    });
  }
  async function share(g) {
    try {
      const u = new URL(home);
      if (u.protocol !== 'https:' || u.username || u.password || ['127.0.0.1', 'localhost', '[::1]'].includes(u.hostname) || /thaianhnguyenkhang/.test(u.pathname)) throw Error();
      u.hash = '';
      u.search = '';
      u.searchParams.set('khoa', g.id);
      try {
        localStorage.cabinHome = home;
      } catch {}
      try {
        await navigator.clipboard.writeText(u.href);
        mark(g.id);
        setTimeout(() => mark(''), 2400);
      } catch {
        window.prompt('Sao chép liên kết của ' + g.title, u.href);
      }
      warn('');
    } catch {
      warn('Nhập địa chỉ HTTPS trang học viên trước khi sao chép.');
    }
  }
  const old = rows.filter(r => r.name);
  function patch(i, fields) {
    change(list.map((g, j) => i === j ? {
      ...g,
      ...fields
    } : g));
  }
  const total = stats.reduce((s, g) => s + g.cap, 0),
    used = stats.reduce((s, g) => s + g.used, 0);
  const opened = editing || !groups.length;
  return /*#__PURE__*/_jsxs("section", {
    className: "cohorts setup",
    children: [/*#__PURE__*/_jsxs("div", {
      className: "cohortTitle",
      children: [/*#__PURE__*/_jsxs("div", {
        children: [/*#__PURE__*/_jsx("small", {
          children: "1 CABIN \xB7 L\u1ECACH CHUNG"
        }), /*#__PURE__*/_jsx("h2", {
          children: "Qu\u1EA3n l\xFD kh\xF3a h\u1ECDc"
        })]
      }), /*#__PURE__*/_jsxs("button", {
        type: "button",
        className: "primary",
        disabled: busy,
        onClick: add,
        children: [/*#__PURE__*/_jsx(Plus, {}), "Th\xEAm kh\xF3a"]
      }), groups.length > 0 && /*#__PURE__*/_jsx("button", {
        type: "button",
        onClick: () => {
          edit(!editing);
          change(null);
          map({});
          warn('');
        },
        children: editing ? 'Đóng chỉnh sửa' : 'Chỉnh sửa khóa'
      })]
    }), opened ? /*#__PURE__*/_jsxs("form", {
      className: "groupForm",
      onSubmit: async e => {
        e.preventDefault();
        warn('');
        try {
          await save({
            action: 'groups',
            groups: list,
            mapping,
            version,
            versions: rows.map(x => x.rev)
          });
          edit(false);
          map({});
          change(null);
        } catch (err) {
          warn(err.message);
        }
      },
      children: [/*#__PURE__*/_jsx("p", {
        children: "M\u1ED7i kh\xF3a c\xF3 kho\u1EA3ng ng\xE0y h\u1ECDc ri\xEAng, bao g\u1ED3m c\u1EA3 ng\xE0y cu\u1ED1i. C\xE1c kh\xF3a d\xF9ng chung m\u1ED9t Cabin."
      }), list.map((g, i) => /*#__PURE__*/_jsxs("div", {
        className: 'groupLine ' + g.id,
        children: [/*#__PURE__*/_jsxs("label", {
          children: ["T\xEAn kh\xF3a", /*#__PURE__*/_jsx("input", {
            id: g.id,
            required: true,
            maxLength: 55,
            value: g.title,
            onChange: e => patch(i, {
              title: e.target.value
            })
          })]
        }), /*#__PURE__*/_jsxs("label", {
          children: ["H\u1ECDc vi\xEAn", /*#__PURE__*/_jsx("input", {
            type: "number",
            min: "0",
            max: "300",
            required: true,
            value: g.cap,
            onChange: e => patch(i, {
              cap: e.target.value === '' ? '' : +e.target.value
            })
          })]
        }), /*#__PURE__*/_jsxs("label", {
          children: ["Ng\xE0y b\u1EAFt \u0111\u1EA7u", /*#__PURE__*/_jsx("input", {
            type: "date",
            required: true,
            value: g.start,
            onChange: e => patch(i, {
              start: e.target.value
            })
          })]
        }), /*#__PURE__*/_jsxs("label", {
          children: ["H\u1EA1n h\u1ECDc Cabin", /*#__PURE__*/_jsx("input", {
            type: "date",
            min: g.start,
            required: true,
            value: g.end,
            onChange: e => patch(i, {
              end: e.target.value
            })
          })]
        }), /*#__PURE__*/_jsxs("label", {
          className: "pause",
          children: [/*#__PURE__*/_jsx("input", {
            type: "checkbox",
            checked: !!g.paused,
            onChange: e => patch(i, {
              paused: e.target.checked
            })
          }), "T\u1EA1m kh\xF3a"]
        }), list.length > 1 && !groups.some(k => k.id === g.id) && /*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: () => change(list.filter(k => k.id !== g.id)),
          children: "B\u1ECF d\xF2ng"
        })]
      }, g.id)), old.length > 0 && /*#__PURE__*/_jsxs("details", {
        open: old.some(x => !x.group),
        children: [/*#__PURE__*/_jsxs("summary", {
          children: ["X\u1EBFp kh\xF3a cho ", old.length, " l\u01B0\u1EE3t \u0111\xE3 \u0111\u0103ng k\xFD"]
        }), old.map(x => /*#__PURE__*/_jsxs("label", {
          className: "oldSlot",
          children: [x.name, " \xB7 ", shortDate(x.id), " ", time(x), /*#__PURE__*/_jsxs("select", {
            required: true,
            value: mapping[x.id] || x.group || '',
            onChange: e => map({
              ...mapping,
              [x.id]: e.target.value
            }),
            children: [/*#__PURE__*/_jsx("option", {
              value: "",
              children: "Ch\u1ECDn kh\xF3a"
            }), list.map(g => /*#__PURE__*/_jsx("option", {
              value: g.id,
              children: g.title
            }, g.id))]
          })]
        }, x.id))]
      }), warning && /*#__PURE__*/_jsx("p", {
        role: "alert",
        children: warning
      }), /*#__PURE__*/_jsxs("div", {
        className: "cohortTitle",
        children: [/*#__PURE__*/_jsxs("b", {
          children: ["T\u1ED5ng ", list.reduce((n, g) => n + Number(g.cap), 0), " h\u1ECDc vi\xEAn"]
        }), /*#__PURE__*/_jsxs("button", {
          className: "primary",
          disabled: busy,
          children: ["L\u01B0u ", list.length, " kh\xF3a"]
        })]
      })]
    }) : /*#__PURE__*/_jsxs(_Fragment, {
      children: [/*#__PURE__*/_jsxs("details", {
        className: "linkSettings",
        children: [/*#__PURE__*/_jsx("summary", {
          children: "\u0110\u1ECBa ch\u1EC9 trang h\u1ECDc vi\xEAn \u0111\u1EC3 g\u1EEDi Zalo"
        }), /*#__PURE__*/_jsx("input", {
          "aria-label": "Trang h\u1ECDc vi\xEAn",
          type: "url",
          value: home,
          onChange: e => setHome(e.target.value)
        }), /*#__PURE__*/_jsx("small", {
          children: "Ki\u1EC3m tra \u0111\u01B0\u1EDDng d\u1EABn tr\u01B0\u1EDBc khi g\u1EEDi. Li\xEAn k\u1EBFt s\u1EBD ch\u1ECDn s\u1EB5n kh\xF3a h\u1ECDc."
        })]
      }), warning && /*#__PURE__*/_jsx("p", {
        role: "alert",
        children: warning
      }), /*#__PURE__*/_jsx("div", {
        className: "cohortCards",
        children: stats.map(g => /*#__PURE__*/_jsxs("div", {
          className: "courseUnit",
          children: [/*#__PURE__*/_jsxs("button", {
            className: 'cohortCard ' + g.id,
            "aria-pressed": filter === g.id,
            onClick: () => setFilter(filter === g.id ? '' : g.id),
            children: [/*#__PURE__*/_jsx("b", {
              children: g.title
            }), /*#__PURE__*/_jsxs("small", {
              children: [shortDate(g.start), " \u2013 ", shortDate(g.end), g.expired ? ' · Đã hết hạn' : g.paused ? ' · Tạm khóa' : '']
            }), /*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsxs("strong", {
                children: [g.used, "/", g.cap]
              }), " \u0111\xE3 \u0111\u0103ng k\xFD"]
            }), /*#__PURE__*/_jsx("progress", {
              value: g.used,
              max: g.cap || 1
            }), /*#__PURE__*/_jsxs("small", {
              children: ["C\xF2n ", g.remaining, " h\u1ECDc vi\xEAn ch\u01B0a \u0111\u0103ng k\xFD"]
            })]
          }), /*#__PURE__*/_jsx("button", {
            className: "shareCourse",
            disabled: g.expired,
            onClick: () => share(g),
            children: copied === g.id ? /*#__PURE__*/_jsxs(_Fragment, {
              children: [/*#__PURE__*/_jsx(Check, {}), "\u0110\xE3 sao ch\xE9p"]
            }) : "Sao chép link khóa"
          }), /*#__PURE__*/_jsx("a", {
            className: "previewCourse",
            target: "_blank",
            rel: "noopener",
            href: '../?khoa=' + encodeURIComponent(g.id),
            children: "Xem trang h\u1ECDc vi\xEAn"
          })]
        }, g.id))
      }), /*#__PURE__*/_jsxs("div", {
        className: "cohortTitle",
        children: [/*#__PURE__*/_jsxs("b", {
          children: [used, "/", total, " \u0111\xE3 \u0111\u0103ng k\xFD \xB7 C\xF2n ", total - used, " h\u1ECDc vi\xEAn"]
        }), filter && /*#__PURE__*/_jsx("button", {
          onClick: () => setFilter(''),
          children: "Xem t\u1EA5t c\u1EA3 kh\xF3a"
        })]
      }), stats.filter(g => g.short).map(g => /*#__PURE__*/_jsxs("p", {
        className: "deficit",
        children: [g.title, " c\xF2n thi\u1EBFu ", g.short, " ca trong kho\u1EA3ng ng\xE0y h\u1ECDc."]
      }, g.id)), stats.some(g => !g.expired && g.cap > 0) && /*#__PURE__*/_jsx("button", {
        className: "primary",
        disabled: busy || hasDraft,
        onClick: () => fill(),
        children: rows.length ? 'Bổ sung ca đến ngày cuối' : 'Mở tất cả ca theo ngày'
      }), hasDraft && /*#__PURE__*/_jsx("small", {
        children: "Ho\xE0n t\u1EA5t ho\u1EB7c x\xF3a b\u1EA3n nh\xE1p hi\u1EC7n t\u1EA1i tr\u01B0\u1EDBc khi x\u1EBFp t\u1EF1 \u0111\u1ED9ng."
      }), /*#__PURE__*/_jsx("small", {
        children: "Ch\u1ECDn th\u1EBB kh\xF3a \u0111\u1EC3 l\u1ECDc l\u01B0\u1EE3t \u0111\xE3 \u0111\u0103ng k\xFD. Ca tr\u1ED1ng v\u1EABn d\xF9ng chung. T\u1EA1m kh\xF3a ch\u1EC9 d\u1EEBng \u0111\u0103ng k\xFD c\u1EE7a kh\xF3a \u0111\xF3."
      })]
    })]
  });
}
function Calendar({
  adminPage = false
}) {
  const [rows, set] = state([]),
    [loaded, ready] = state(false),
    [key, K] = state(''),
    [pin, P] = state(''),
    [modal, M] = state(''),
    [msg, N] = state(''),
    [error, E] = state(''),
    [name, U] = state(''),
    [pick, S] = state(null),
    [filter, F] = state(0),
    [when, W] = state(''),
    [busy, B] = state(false);
  const [groups, setGroups] = state([]),
    [version, setVersion] = state(''),
    [chosen, choose] = state(adminPage ? '' : linkGroup),
    [groupFilter, filterGroup] = state('');
  const [receipt, confirmBooking] = state(null);
  const receiptDialog = useRef(null);
  useEffect(() => {
    var _receiptDialog$curren2;
    if (receipt) {
      var _dialog$current, _receiptDialog$curren;
      (_dialog$current = dialog.current) === null || _dialog$current === void 0 || _dialog$current.close();
      (_receiptDialog$curren = receiptDialog.current) === null || _receiptDialog$curren === void 0 || _receiptDialog$curren.showModal();
    } else (_receiptDialog$curren2 = receiptDialog.current) === null || _receiptDialog$curren2 === void 0 || _receiptDialog$curren2.close();
  }, [receipt]);
  const clearLabel = 'Xóa toàn bộ ca hiện tại';
  const [snapshot, capture] = state([]);
  const stale = JSON.stringify(snapshot.map(x => x.rev)) !== JSON.stringify(rows.map(x => x.rev));
  function confirmClear() {
    capture(rows);
    title('');
    open(clearLabel);
  }
  const [course, setCourse] = state(null);
  const [archives, records] = state([]),
    [historyTab, tab] = state(false);
  const [detail, view] = state(null),
    [courseName, title] = state('');
  const ended = !!(key && course && course.end < date(now()) && !groups.length);
  const [start, D] = state(''),
    [end, L] = state(''),
    [times, T] = state(base),
    [days, A] = state([1, 2, 3, 4, 5, 6, 0]),
    [show, H] = state(false);
  const dialog = useRef(null),
    input = useRef(null);
  useEffect(() => {
    D(date(now(), 1));
    L(date(now(), 5));
    try {
      const p = JSON.parse(localStorage.cabin);
      T(migrate(p.times));
      override(Object.fromEntries(Object.entries(p.special || {}).map(([k, v]) => [k, migrate(v)])));
      A(p.days);
    } catch {}
  }, []);
  useEffect(() => {
    if (adminPage && !key) return;
    return watch(key, d => {
      sync(d);
      ready(true);
      E('');
    }, E);
  }, [key]);
  useEffect(() => {
    var _dialog$current2, _dialog$current3;
    if (modal) (_dialog$current2 = dialog.current) === null || _dialog$current2 === void 0 || _dialog$current2.showModal();else (_dialog$current3 = dialog.current) === null || _dialog$current3 === void 0 || _dialog$current3.close();
  }, [modal]);
  const [special, override] = state({}),
    [scope, chooseScope] = state(-1);
  const [holiday, setHoliday] = state(''),
    [closed, setClosed] = state([]);
  const affected = rows.filter(x => x.id.startsWith(holiday) && x.name);
  function sync(d) {
    const active = (d.groups || []).filter(g => adminPage || g.end >= date(now()));
    setGroups(active);
    if (!adminPage && !linkGroup) choose(prev => active.some(g => g.id === prev) ? prev : '');
    if (adminPage) filterGroup(prev => active.some(g => g.id === prev) ? prev : '');
    setVersion(d.groupVersion || "");
    setCourse(d.course || null);
    records(d.archives || []);
    if (!adminPage && !d.rows.length) {
      S(null);
      M('');
      W('');
      F(0);
      U('');
    }
    set(d.rows);
    setClosed(d.closed || []);
  }
  const [skips, changeSkips] = state([]);
  const [candidate, setCandidate] = state('');
  const excluded = Array.from(new Set([...skips, ...closed])).filter(d => d >= start && d <= end);
  function toggle(d) {
    if (closed.includes(d)) {
      setHoliday(d);
      open("Mở lại ngày học");
      return;
    }
    changeSkips(old => old.includes(d) ? old.filter(v => v !== d) : [...old, d].sort());
  }
  const allowed = candidate && candidate >= start && candidate <= end && !excluded.includes(candidate) && days.includes(day(candidate));
  const stats = progress(groups, rows, closed);
  const groupName = id => {
    var _groups$find;
    return ((_groups$find = groups.find(g => g.id === id)) === null || _groups$find === void 0 ? void 0 : _groups$find.title) || '';
  };
  const selectedGroup = stats.find(g => g.id === chosen);
  const blockedGroup = !!(selectedGroup !== null && selectedGroup !== void 0 && selectedGroup.paused || (selectedGroup === null || selectedGroup === void 0 ? void 0 : selectedGroup.remaining) === 0);
  const all = rows.filter(x => !key && selectedGroup ? date(x.id) >= selectedGroup.start && date(x.id) <= selectedGroup.end : !key || !groupFilter || !x.name || x.group === groupFilter).map(x => ({
    ...x,
    groupTitle: groupName(x.group),
    lock: key || x.name || !chosen && groups.length ? '' : unavailable(stats, chosen, x.id)
  }));
  function fill() {
    var _stats$filter$at;
    const limit = (_stats$filter$at = stats.filter(g => !g.expired && g.cap > 0).at(-1)) === null || _stats$filter$at === void 0 ? void 0 : _stats$filter$at.end;
    if (!limit) {
      N('Hãy kiểm tra hạn và số học viên của khóa.');
      return;
    }
    const earliest = stats.filter(g => !g.expired && g.cap > 0).map(g => g.start).sort()[0];
    D(earliest > date(now()) ? earliest : date(now()));
    L(limit);
    H(true);
    edit(true);
    rearrange(null);
    filterGroup('');
    requestAnimationFrame(() => {
      var _document$querySelect;
      return (_document$querySelect = document.querySelector('.draftbar')) === null || _document$querySelect === void 0 ? void 0 : _document$querySelect.scrollIntoView({
        behavior: 'smooth'
      });
    });
  }
  async function saveGroups(payload) {
    B(true);
    try {
      await api(key, payload);
      sync(await api(key));
      filterGroup('');
      N('Đã lưu các khóa. Kiểm tra số ca và công bố lịch bên dưới.');
      if (!draftRev) H(false);
    } finally {
      B(false);
    }
  }
  const visible = all.filter(x => (!closed.includes(date(x.id)) || !!(key && x.name)) && (key || x.id > now()) && x.id.startsWith(when));
  const filtered = visible.filter(x => !filter || (filter === 1 ? !x.name && !x.lock && x.id > now() : !!x.name));
  const [moving, move] = state(null),
    [trial, trialSet] = state(false),
    [dest, destination] = state(''),
    [at, atTime] = state('');
  const [manual, rearrange] = state(null);
  const [draftRev, revision] = state(''),
    [savedSnapshot, remember] = state(''),
    [editing, edit] = state(true);
  const [notice, tell] = state('');
  const config = {
    times,
    days,
    special,
    skips
  };
  const snapshotOf = (first, last, settings, slots) => JSON.stringify([first, last, settings, slots.map(x => [x.id, x.minutes])]);
  function restore(d) {
    const {
      start: first,
      end: last,
      config: raw,
      slots,
      rev
    } = d;
    const c = {
      times: raw.times,
      days: raw.days,
      special: raw.special,
      skips: raw.skips
    };
    D(first);
    L(last);
    T(c.times);
    A(c.days);
    override(c.special);
    changeSkips(c.skips);
    chooseScope(-1);
    revision(rev);
    remember(snapshotOf(first, last, c, slots));
    edit(false);
    H(true);
    rearrange({
      signature: JSON.stringify([first, last, c]),
      slots: slots.map(x => ({
        ...x,
        name: null,
        rev: x.id
      }))
    });
  }
  function resetDraft() {
    revision('');
    remember('');
    rearrange(null);
    edit(true);
    H(false);
    changeSkips([]);
    setCandidate('');
    chooseScope(-1);
    tell('');
    D(date(now(), 1));
    L(date(now(), 5));
    T(base);
    A([1, 2, 3, 4, 5, 6, 0]);
    override({});
  }
  const auto = key ? generate(start, end, times, days, rows, excluded, special, groups) : [];
  const signature = JSON.stringify([start, end, config]);
  const changed = (manual === null || manual === void 0 ? void 0 : manual.signature) === signature;
  const next = changed ? manual.slots : auto;
  const distribution = new Map();
  for (const x of next) {
    const d = x.id.slice(0, 10);
    distribution.set(d, (distribution.get(d) || 0) + 1);
  }
  const lo = trial ? start : (course === null || course === void 0 ? void 0 : course.begin) || date(now()),
    hi = trial ? end : (course === null || course === void 0 ? void 0 : course.end) || '';
  const to = dest + 'T' + at;
  const pool = trial ? [...next, ...rows] : rows;
  const blocked = trial ? excluded : closed;
  const conflict = (id, x) => pool.some(y => y.id !== x.id && Date.parse(y.id + 'Z') < Date.parse(id + 'Z') + x.minutes * 60000 && Date.parse(y.id + 'Z') + y.minutes * 60000 > Date.parse(id + 'Z'));
  const moveError = !moving ? '' : !(trial ? next : rows).some(y => y.id === moving.id && y.rev === moving.rev && !y.name) || moving.id <= now() ? 'Ca gốc đã thay đổi hoặc đã bắt đầu.' : !at || !dest ? 'Chọn ngày và giờ mới.' : to === moving.id ? 'Hãy đổi ngày hoặc giờ bắt đầu.' : dest < lo || dest > hi || to <= now() ? 'Chọn giờ tương lai trong thời gian của khóa.' : blocked.includes(dest) ? 'Ngày này đã nghỉ.' : minuteOfDay(at) + moving.minutes > 1440 ? 'Giờ kết thúc vượt quá 24:00.' : conflict(to, moving) ? 'Khung giờ này trùng với ca khác.' : '';
  function relocate(x, d, h, draft) {
    if (!key || x.name || x.id <= now()) return;
    move(x);
    trialSet(draft);
    destination(d);
    atTime(h);
    S(null);
    open('Chuyển ca trống');
  }
  const hoursOK = days.every(d => {
    const list = special[d] || times;
    return list.length > 0 && list.every((p, i) => p.minutes > 0 && endOf(p) <= 1440 && (!i || minuteOfDay(p.start) >= endOf(list[i - 1])));
  });
  const problem = !start || !end || start < date(now()) || start > end || end > '9999-12-31' ? 'Chọn ngày bắt đầu từ hôm nay và ngày kết thúc cùng ngày hoặc muộn hơn.' : !days.length ? 'Chọn ít nhất một ngày học trong tuần.' : !hoursOK ? 'Mỗi ngày học cần ít nhất một ca. Các ca không được trùng giờ hoặc vượt quá 24:00.' : next.length + rows.length > 600 ? 'Lịch vượt giới hạn 600 ca. Hãy giảm số ngày hoặc khung giờ trước khi lưu.' : !next.length ? 'Không còn khung giờ nào cần mở trong khoảng ngày này.' : '';
  const fingerprint = snapshotOf(start, end, config, next);
  useEffect(() => {
    tell("");
  }, [fingerprint]);
  const saved = !!draftRev && savedSnapshot === fingerprint;
  const outdated = next.some(x => x.id <= now() || excluded.includes(date(x.id)) || rows.some(r => Date.parse(r.id + 'Z') < Date.parse(x.id + 'Z') + x.minutes * 60000 && Date.parse(x.id + 'Z') < Date.parse(r.id + 'Z') + r.minutes * 60000));
  const pending = progress(groups.map(({
    used,
    ...g
  }) => g), [...rows, ...next], closed);
  const shortage = pending.find(g => g.short);
  const valid = !problem && !outdated && !!groups.length;
  async function saveDraft() {
    if (!valid || busy) return;
    B(true);
    N('');
    tell('');
    try {
      const r = await api(key, {
        action: 'saveDraft',
        rev: draftRev,
        config,
        ids: next.map(x => x.id),
        durations: next.map(x => x.minutes),
        range: {
          start,
          end,
          excluded
        }
      });
      revision(r.rev);
      remember(fingerprint);
      edit(false);
      rearrange({
        signature,
        slots: next
      });
      tell('Đã lưu bản nháp. Học viên chưa thấy các ca này.');
    } catch (e) {
      tell(e.message);
    } finally {
      B(false);
    }
  }
  function open(s) {
    N('');
    M(s);
  }
  function select(x) {
    if (!key && (!chosen || x.lock)) {
      var _document$querySelect2;
      if (!chosen) (_document$querySelect2 = document.querySelector('.chooseGroup select')) === null || _document$querySelect2 === void 0 || _document$querySelect2.focus();
      N(x.lock || 'Chọn khóa học trước.');
      return;
    }
    S(x);
    if (key) open(x.name ? 'Hủy đăng ký' : 'Xóa ca trống');else if (!name.trim()) {
      var _input$current;
      (_input$current = input.current) === null || _input$current === void 0 || _input$current.focus();
      N('Nhập họ tên để đăng ký ca đã chọn.');
    } else open('Xác nhận đăng ký');
  }
  async function submit() {
    B(true);
    N('');
    try {
      let message = '';
      if (adminPage && !key) {
        const d = await login(pin);
        K('admin');
        P('');
        sync(d);
        ready(true);
        H(false);
        if (d.draft) restore(d.draft);
        return;
      }
      if (modal === 'Chuyển ca trống' && moving) {
        if (moveError) throw Error(moveError);
        if (trial) {
          const updated = next.map(x => x.id === moving.id ? {
            ...x,
            id: to,
            rev: to
          } : x).sort((a, b) => a.id.localeCompare(b.id));
          rearrange({
            signature,
            slots: updated
          });
        } else {
          await api(key, {
            action: 'move',
            id: moving.id,
            rev: moving.rev,
            range: {
              to
            }
          });
          W('');
          F(0);
        }
        message = 'Đã chuyển ca sang ' + label(to) + ' · ' + time({
          ...moving,
          id: to
        }) + (trial ? ' · Bấm Lưu bản nháp để giữ thay đổi.' : '');
        move(null);
      } else if (modal === 'Lưu vào dữ liệu' || modal === clearLabel) {
        const saving = modal === 'Lưu vào dữ liệu';
        if (!saving && stale) throw Error('Lịch đã thay đổi. Vui lòng kiểm tra lại.');
        await api(key, {
          action: saving ? 'archive' : 'clearSchedule',
          ids: saving ? undefined : snapshot.map(x => x.rev),
          id: course === null || course === void 0 ? void 0 : course.end,
          name: courseName.trim()
        });
        capture([]);
        title('');
        const refreshed = await api(key);
        sync(refreshed);
        view(null);
        tab(saving);
        H(false);
        W('');
        F(0);
        if (!draftRev) {
          rearrange(null);
          changeSkips([]);
          D(date(now(), 1));
          L(date(now(), 5));
          chooseScope(-1);
        }
        message = saving ? 'Đã lưu khóa ' + courseName.trim() + '.' : 'Đã xóa toàn bộ ca hiện tại. Bạn có thể tạo lịch mới.';
      } else if (modal === 'Mở lại ngày học') {
        await api(key, {
          action: 'reopen',
          id: holiday
        });
        changeSkips(skips.filter(d => d !== holiday));
        message = 'Đã mở lại ngày ' + shortDate(holiday);
      } else if (modal === 'Xóa bản nháp') {
        if (draftRev) await api(key, {
          action: 'dropDraft',
          rev: draftRev
        });
        resetDraft();
        message = 'Đã bỏ bản nháp. Lịch đã công bố vẫn được giữ nguyên.';
      } else if (modal === 'Công bố lịch') {
        if (!saved || !valid) throw Error('Hãy kiểm tra và lưu bản nháp trước khi công bố.');
        const d = await api(key, {
          action: 'publish',
          rev: draftRev
        });
        message = 'Đã công bố ' + d.added + ' ca. Học viên có thể đăng ký.';
        revision('');
        remember('');
        rearrange(null);
        edit(true);
        tell('');
        try {
          localStorage.cabin = JSON.stringify({
            times,
            days,
            special
          });
        } catch {}
        H(false);
        W('');
        F(0);
      } else if (pick) {
        const answer = await api(key, {
          action: key ? pick.name ? 'cancel' : 'remove' : 'book',
          id: pick.id,
          rev: pick.rev,
          name,
          group: chosen,
          groupVersion: version
        });
        if (!key) {
          var _answer$booking;
          const booked = {
            ...pick,
            group: chosen,
            groupTitle: groupName(chosen),
            name: ((_answer$booking = answer.booking) === null || _answer$booking === void 0 ? void 0 : _answer$booking.name) || name.trim().replace(/\s+/g, ' ')
          };
          set(old => old.map(x => x.id === booked.id ? booked : x));
          U('');
          choose(linkGroup);
          W('');
          F(0);
          confirmBooking(booked);
        } else message = 'Đã cập nhật lịch học.';
      }
      M('');
      S(null);
      N(message);
    } catch (e) {
      N(e.message);
    } finally {
      B(false);
    }
  }
  if (adminPage && !key) return /*#__PURE__*/_jsx("main", {
    className: "login",
    children: /*#__PURE__*/_jsxs("section", {
      children: [/*#__PURE__*/_jsx("img", {
        src: "favicon.svg",
        width: "52",
        alt: "An Khang"
      }), /*#__PURE__*/_jsx("h2", {
        children: "\u0110\u0103ng nh\u1EADp qu\u1EA3n tr\u1ECB"
      }), /*#__PURE__*/_jsx("p", {
        children: "Qu\u1EA3n l\xFD l\u1ECBch h\u1ECDc Cabin An Khang"
      }), /*#__PURE__*/_jsxs("form", {
        onSubmit: e => {
          e.preventDefault();
          window.cabinAdminEmail = e.currentTarget.elements.namedItem("email").value.trim();
          submit();
        },
        children: [/*#__PURE__*/_jsxs("label", {
          children: ["Email qu\u1EA3n tr\u1ECB", /*#__PURE__*/_jsx("input", {
            type: "email",
            name: "email",
            autoComplete: "username",
            defaultValue: window.cabinAdminEmail,
            placeholder: "Email qu\u1EA3n tr\u1ECB",
            required: true
          })]
        }), /*#__PURE__*/_jsxs("label", {
          children: ["M\u1EADt kh\u1EA9u", /*#__PURE__*/_jsx("input", {
            type: "password",
            autoComplete: "current-password",
            placeholder: "Nh\u1EADp m\u1EADt kh\u1EA9u Firebase",
            required: true,
            value: pin,
            onChange: e => P(e.target.value)
          })]
        }), msg && /*#__PURE__*/_jsx("p", {
          role: "alert",
          children: msg
        }), /*#__PURE__*/_jsxs("button", {
          disabled: busy,
          className: "primary",
          children: [/*#__PURE__*/_jsx(ShieldCheck, {}), busy ? 'Đang kiểm tra…' : 'Đăng nhập']
        })]
      }), /*#__PURE__*/_jsx("a", {
        href: "./",
        children: "Xem l\u1ECBch h\u1ECDc vi\xEAn"
      })]
    })
  });
  return /*#__PURE__*/_jsxs(_Fragment, {
    children: [/*#__PURE__*/_jsx("header", {
      children: /*#__PURE__*/_jsxs("nav", {
        children: [/*#__PURE__*/_jsxs("div", {
          className: "brand",
          children: [/*#__PURE__*/_jsx("img", {
            src: "favicon.svg",
            width: "43",
            alt: ""
          }), /*#__PURE__*/_jsxs("div", {
            children: ["AN KHANG", /*#__PURE__*/_jsx("small", {
              children: "Trung t\xE2m \u0111\xE0o t\u1EA1o l\xE1i xe"
            })]
          })]
        }), key ? /*#__PURE__*/_jsxs("div", {
          className: "row",
          children: [/*#__PURE__*/_jsx("a", {
            href: "./",
            target: "_blank",
            children: "L\u1ECBch h\u1ECDc vi\xEAn"
          }), /*#__PURE__*/_jsxs("button", {
            onClick: logout,
            children: [/*#__PURE__*/_jsx(LogOut, {}), "\u0110\u0103ng xu\u1EA5t"]
          })]
        }) : /*#__PURE__*/_jsxs("span", {
          children: [/*#__PURE__*/_jsx(UserRound, {}), "H\u1ECDc vi\xEAn"]
        })]
      })
    }), /*#__PURE__*/_jsxs("main", {
      children: [key && /*#__PURE__*/_jsxs("div", {
        className: "courseTabs",
        children: [/*#__PURE__*/_jsxs("button", {
          "aria-pressed": !historyTab,
          onClick: () => {
            tab(false);
            N('');
          },
          children: [/*#__PURE__*/_jsx(CalendarDays, {}), "Th\u1EDDi kh\xF3a bi\u1EC3u"]
        }), /*#__PURE__*/_jsxs("button", {
          "aria-pressed": historyTab,
          onClick: () => {
            tab(true);
            N('');
          },
          children: [/*#__PURE__*/_jsx(UsersRound, {}), "D\u1EEF li\u1EC7u (", archives.length, ")"]
        })]
      }), error && /*#__PURE__*/_jsx("p", {
        role: "alert",
        children: error
      }), !modal && msg && /*#__PURE__*/_jsxs("aside", {
        role: "status",
        children: [msg, /*#__PURE__*/_jsx("button", {
          onClick: () => N(''),
          children: /*#__PURE__*/_jsx(X, {})
        })]
      }), key && historyTab ? /*#__PURE__*/_jsxs("section", {
        className: "setup saved",
        children: [/*#__PURE__*/_jsx("h2", {
          children: "D\u1EEF li\u1EC7u kh\xF3a h\u1ECDc"
        }), !archives.length && /*#__PURE__*/_jsx("p", {
          children: "Khi qu\u1EA3n tr\u1ECB vi\xEAn m\u1EDF trang sau ng\xE0y k\u1EBFt th\xFAc, t\u1EEBng kh\xF3a s\u1EBD t\u1EF1 l\u01B0u t\u1EA1i \u0111\xE2y."
        }), archives.map(a => /*#__PURE__*/_jsxs("article", {
          children: [/*#__PURE__*/_jsxs("div", {
            className: "record",
            children: [/*#__PURE__*/_jsxs("div", {
              children: [/*#__PURE__*/_jsx("b", {
                children: a.title
              }), /*#__PURE__*/_jsxs("small", {
                children: [shortDate(a.start), " \u2013 ", shortDate(a.end), " \xB7 ", a.total, " ca"]
              })]
            }), /*#__PURE__*/_jsx("button", {
              disabled: busy,
              onClick: async () => {
                if ((detail === null || detail === void 0 ? void 0 : detail.id) === a.id) {
                  view(null);
                  return;
                }
                B(true);
                try {
                  const r = await api(key, {
                    action: 'readArchive',
                    id: a.id
                  });
                  view({
                    id: a.id,
                    rows: r.rows
                  });
                } catch (e) {
                  N(e.message);
                } finally {
                  B(false);
                }
              },
              children: (detail === null || detail === void 0 ? void 0 : detail.id) === a.id ? 'Thu gọn' : 'Xem danh sách'
            })]
          }), (detail === null || detail === void 0 ? void 0 : detail.id) === a.id && /*#__PURE__*/_jsxs(_Fragment, {
            children: [/*#__PURE__*/_jsxs("div", {
              className: "record",
              children: [/*#__PURE__*/_jsxs("b", {
                children: [detail.rows.filter(x => x.name).length, " l\u01B0\u1EE3t \u0111\u0103ng k\xFD"]
              }), /*#__PURE__*/_jsxs("a", {
                download: 'Cabin-' + a.title.replace(/[^\p{L}\p{N} -]/gu, '') + '.csv',
                href: 'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFFNgày,Giờ,Học viên,Khóa\n' + detail.rows.map(x => [x.id.slice(0, 10), time(x), x.name || '', '"' + (x.groupTitle || groupName(x.group)).replaceAll('"', '""') + '"'].join(',')).join('\n')),
                children: [/*#__PURE__*/_jsx(Download, {}), "Xu\u1EA5t CSV"]
              })]
            }), /*#__PURE__*/_jsx("div", {
              className: "archiveScroll",
              children: /*#__PURE__*/_jsxs("table", {
                children: [/*#__PURE__*/_jsx("thead", {
                  children: /*#__PURE__*/_jsxs("tr", {
                    children: [/*#__PURE__*/_jsx("th", {
                      children: "Ng\xE0y"
                    }), /*#__PURE__*/_jsx("th", {
                      children: "Khung gi\u1EDD"
                    }), /*#__PURE__*/_jsx("th", {
                      children: "H\u1ECDc vi\xEAn"
                    })]
                  })
                }), /*#__PURE__*/_jsx("tbody", {
                  children: detail.rows.map(r => /*#__PURE__*/_jsxs("tr", {
                    children: [/*#__PURE__*/_jsx("td", {
                      children: shortDate(r.id)
                    }), /*#__PURE__*/_jsx("td", {
                      children: time(r)
                    }), /*#__PURE__*/_jsxs("td", {
                      children: [r.name || 'Chưa đăng ký', /*#__PURE__*/_jsx("small", {
                        children: r.groupTitle
                      })]
                    })]
                  }, r.id))
                })]
              })
            })]
          })]
        }, a.id))]
      }) : !key && linkGroup && !loaded ? /*#__PURE__*/_jsx("section", {
        className: "hero waiting",
        children: /*#__PURE__*/_jsx("h1", {
          children: "\u0110ang t\u1EA3i kh\xF3a h\u1ECDc\u2026"
        })
      }) : !key && loaded && linkGroup && !selectedGroup ? /*#__PURE__*/_jsxs("section", {
        className: "hero waiting",
        children: [/*#__PURE__*/_jsx("h1", {
          children: "Kh\xF3a h\u1ECDc kh\xF4ng c\xF2n m\u1EDF"
        }), /*#__PURE__*/_jsx("p", {
          children: "Li\xEAn k\u1EBFt \u0111\xE3 h\u1EBFt h\u1EA1n ho\u1EB7c kh\xF4ng h\u1EE3p l\u1EC7. Vui l\xF2ng li\xEAn h\u1EC7 trung t\xE2m."
        })]
      }) : !key && linkGroup && selectedGroup && !all.some(x => !closed.includes(date(x.id))) ? /*#__PURE__*/_jsx("section", {
        className: "hero",
        children: /*#__PURE__*/_jsx(CourseHeader, {
          course: selectedGroup,
          hasDates: false
        })
      }) : !key && loaded && (!rows.length || !groups.length) ? /*#__PURE__*/_jsxs("section", {
        className: "hero waiting",
        children: [/*#__PURE__*/_jsx(CalendarDays, {}), /*#__PURE__*/_jsx("h1", {
          children: "Ch\u01B0a c\xF3 l\u1ECBch h\u1ECDc m\u1EDBi"
        }), /*#__PURE__*/_jsx("p", {
          children: "Trung t\xE2m s\u1EBD m\u1EDF \u0111\u0103ng k\xFD t\u1EA1i \u0111\xE2y khi c\xF3 th\u1EDDi kh\xF3a bi\u1EC3u m\u1EDBi."
        })]
      }) : /*#__PURE__*/_jsxs(_Fragment, {
        children: [key && loaded && !ended && /*#__PURE__*/_jsx(Courses, {
          groups,
          stats,
          rows,
          version,
          busy,
          fill,
          save: saveGroups,
          filter: groupFilter,
          setFilter: filterGroup,
          hasDraft: !!draftRev
        }, version), key && course && /*#__PURE__*/_jsxs("section", {
          className: "setup current",
          children: [/*#__PURE__*/_jsx("h2", {
            children: ended ? 'Khóa đã kết thúc' : 'Đã công bố · Lịch chung'
          }), /*#__PURE__*/_jsxs("p", {
            children: [shortDate(course.begin), " \u2013 ", shortDate(course.end), " \xB7 ", rows.length, " ca \xB7 ", rows.filter(x => x.name).length, " l\u01B0\u1EE3t \u0111\u0103ng k\xFD"]
          }), /*#__PURE__*/_jsxs("div", {
            className: "record",
            children: [/*#__PURE__*/_jsx("div", {
              children: ended ? /*#__PURE__*/_jsxs(_Fragment, {
                children: [/*#__PURE__*/_jsx("p", {
                  children: "L\u1ECBch \u0111\xE3 \u1EA9n kh\u1ECFi trang h\u1ECDc vi\xEAn. L\u01B0u ho\u1EB7c x\xF3a kh\xF3a n\xE0y \u0111\u1EC3 t\u1EA1o l\u1ECBch m\u1EDBi."
                }), /*#__PURE__*/_jsx("button", {
                  className: "primary",
                  onClick: () => {
                    title('');
                    open('Lưu vào dữ liệu');
                  },
                  children: "L\u01B0u v\xE0o d\u1EEF li\u1EC7u"
                })]
              }) : /*#__PURE__*/_jsx("small", {
                children: "T\u1EEBng kh\xF3a t\u1EF1 \u1EA9n sau ng\xE0y cu\u1ED1i v\xE0 \u0111\u01B0\u1EE3c l\u01B0u khi m\u1EDF qu\u1EA3n tr\u1ECB. Ca tr\u1ED1ng d\xF9ng chung cho c\xE1c kh\xF3a c\xF2n h\u1EA1n."
              })
            }), /*#__PURE__*/_jsxs("button", {
              className: "danger",
              onClick: confirmClear,
              children: [/*#__PURE__*/_jsx(Trash2, {}), clearLabel]
            })]
          })]
        }), !ended && (!key || groups.length > 0) && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsxs("section", {
            className: "hero",
            children: [!key && linkGroup && selectedGroup ? /*#__PURE__*/_jsx(CourseHeader, {
              course: selectedGroup,
              hasDates: true
            }) : /*#__PURE__*/_jsxs(_Fragment, {
              children: [/*#__PURE__*/_jsx("h1", {
                children: key ? 'Quản lý lịch học' : 'Đăng ký học Cabin'
              }), /*#__PURE__*/_jsx("p", {
                children: key ? course ? 'Chỉ bổ sung các khung giờ chưa có trong khoảng ngày học của các khóa. Các đăng ký cũ được giữ nguyên.' : 'Mở tất cả khung giờ trong khoảng ngày đã chọn. Số học viên chỉ giới hạn lượt đăng ký.' : 'Chọn khóa, nhập họ tên rồi chọn một ca trống trên lịch chung.'
              }), !key && /*#__PURE__*/_jsxs("div", {
                className: "chooseGroup",
                children: [/*#__PURE__*/_jsxs("label", {
                  children: ["Kh\xF3a h\u1ECDc", /*#__PURE__*/_jsxs("select", {
                    value: chosen,
                    onChange: e => {
                      choose(e.target.value);
                      S(null);
                      N('');
                      F(0);
                      W('');
                    },
                    children: [/*#__PURE__*/_jsx("option", {
                      value: "",
                      children: "Ch\u1ECDn kh\xF3a c\u1EE7a b\u1EA1n"
                    }), stats.map(g => /*#__PURE__*/_jsxs("option", {
                      value: g.id,
                      disabled: g.expired || g.paused || !g.remaining,
                      children: [g.title, g.expired ? ' · Đã hết hạn' : g.paused ? ' · Tạm khóa' : !g.remaining ? ' · Đã đủ' : ' · Đến ' + shortDate(g.end)]
                    }, g.id))]
                  })]
                }), selectedGroup && /*#__PURE__*/_jsxs("small", {
                  children: ["H\u1ECDc t\u1EEB ", shortDate(selectedGroup.start), " \u0111\u1EBFn ", shortDate(selectedGroup.end), " \xB7 ", selectedGroup.paused ? 'Khóa đang tạm dừng đăng ký.' : !selectedGroup.remaining ? 'Khóa đã đủ số lượt đăng ký.' : 'Ai đăng ký thành công trước sẽ nhận ca.']
                }), !groups.length && loaded && /*#__PURE__*/_jsx("small", {
                  children: "\u0110ang ch\u1EDD trung t\xE2m thi\u1EBFt l\u1EADp kh\xF3a h\u1ECDc."
                })]
              })]
            }), !key ? linkGroup && blockedGroup ? null : /*#__PURE__*/_jsxs("form", {
              onSubmit: e => {
                e.preventDefault();
                if (pick) open('Xác nhận đăng ký');else {
                  var _document$querySelect3;
                  N('Hãy chọn một ca trống bên dưới.');
                  (_document$querySelect3 = document.querySelector('h2')) === null || _document$querySelect3 === void 0 || _document$querySelect3.scrollIntoView({
                    block: 'center'
                  });
                }
              },
              children: [/*#__PURE__*/_jsxs("label", {
                className: "field",
                children: [/*#__PURE__*/_jsx(UserRound, {}), /*#__PURE__*/_jsx("input", {
                  disabled: !chosen || blockedGroup,
                  ref: input,
                  autoComplete: "off",
                  value: name,
                  onChange: e => U(e.target.value),
                  required: true,
                  maxLength: 80,
                  placeholder: "Nh\u1EADp h\u1ECD v\xE0 t\xEAn c\u1EE7a b\u1EA1n",
                  "aria-label": "H\u1ECD v\xE0 t\xEAn"
                })]
              }), /*#__PURE__*/_jsxs("button", {
                disabled: !chosen || blockedGroup,
                className: "primary",
                children: [/*#__PURE__*/_jsx(CalendarCheck, {}), "\u0110\u0103ng k\xFD"]
              })]
            }) : /*#__PURE__*/_jsxs("button", {
              className: "primary",
              onClick: () => {
                if (show || draftRev) H(!show);else fill();
              },
              children: [/*#__PURE__*/_jsx(Plus, {}), show ? 'Thu gọn' : draftRev ? 'Mở bản nháp' : course ? 'Soạn ca bổ sung' : 'Tạo lịch học']
            })]
          }), key && show && /*#__PURE__*/_jsxs("section", {
            className: "setup",
            children: [/*#__PURE__*/_jsxs("div", {
              className: "draftbar",
              children: [/*#__PURE__*/_jsxs("div", {
                children: [/*#__PURE__*/_jsx("b", {
                  children: "B\u1EA3n nh\xE1p"
                }), /*#__PURE__*/_jsx("small", {
                  children: saved ? 'Đã lưu · Chỉ quản trị viên xem được' : draftRev ? 'Có thay đổi chưa lưu' : 'Chưa lưu · Chỉ quản trị viên xem được'
                })]
              }), /*#__PURE__*/_jsx("button", {
                type: "button",
                onClick: () => edit(!editing),
                children: editing ? 'Thu gọn cài đặt' : 'Chỉnh sửa lịch'
              }), /*#__PURE__*/_jsx("button", {
                type: "button",
                disabled: busy,
                onClick: () => {
                  rearrange(null);
                  tell('Đã xếp lại theo thứ tự ngày và giờ.');
                },
                children: "X\u1EBFp l\u1EA1i t\u1EF1 \u0111\u1ED9ng"
              }), /*#__PURE__*/_jsxs("button", {
                className: "danger",
                disabled: busy,
                onClick: () => open('Xóa bản nháp'),
                children: [/*#__PURE__*/_jsx(Trash2, {}), "X\xF3a b\u1EA3n nh\xE1p"]
              })]
            }), notice && /*#__PURE__*/_jsx("p", {
              className: "draftNotice",
              role: "status",
              children: notice
            }), editing && /*#__PURE__*/_jsxs(_Fragment, {
              children: [/*#__PURE__*/_jsxs("div", {
                className: "line",
                children: [/*#__PURE__*/_jsxs("label", {
                  children: ["S\u1ED1 ca m\u1EDBi", /*#__PURE__*/_jsx("input", {
                    readOnly: true,
                    value: next.length + rows.length > 600 ? 'Vượt giới hạn' : next.length
                  })]
                }), /*#__PURE__*/_jsxs("label", {
                  children: ["Ng\xE0y b\u1EAFt \u0111\u1EA7u", /*#__PURE__*/_jsx("input", {
                    type: "date",
                    min: date(now()),
                    value: start,
                    onChange: e => D(e.target.value)
                  })]
                }), /*#__PURE__*/_jsxs("label", {
                  children: ["Ng\xE0y k\u1EBFt th\xFAc", /*#__PURE__*/_jsx("input", {
                    type: "date",
                    min: start || date(now()),
                    value: end,
                    onChange: e => L(e.target.value)
                  })]
                })]
              }), /*#__PURE__*/_jsx("b", {
                children: "Ng\xE0y h\u1ECDc trong tu\u1EA7n"
              }), /*#__PURE__*/_jsx("div", {
                className: "line",
                children: [1, 2, 3, 4, 5, 6, 0].map(d => /*#__PURE__*/_jsx("button", {
                  className: days.includes(d) ? 'active' : '',
                  onClick: () => A(days.includes(d) ? days.filter(v => v !== d) : [...days, d]),
                  children: week[d]
                }, d))
              }), /*#__PURE__*/_jsxs("div", {
                className: "exclusions",
                children: [/*#__PURE__*/_jsx("b", {
                  children: "Ng\xE0y kh\xF4ng x\u1EBFp l\u1ECBch"
                }), /*#__PURE__*/_jsx("p", {
                  children: "Ch\u1ECDn t\u1EEBng ng\xE0y ho\u1EB7c b\u1EA5m \u201CB\u1ECF ng\xE0y\u201D tr\xEAn b\u1EA3ng d\u1EF1 ki\u1EBFn. C\xE1c ca \u0111\xE3 t\u1EA1o v\u1EABn \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn."
                }), /*#__PURE__*/_jsxs("div", {
                  className: "excludeRow",
                  children: [/*#__PURE__*/_jsx("input", {
                    type: "date",
                    "aria-label": "Ng\xE0y kh\xF4ng x\u1EBFp l\u1ECBch",
                    min: start,
                    max: end,
                    value: candidate,
                    onChange: e => setCandidate(e.target.value)
                  }), /*#__PURE__*/_jsxs("button", {
                    disabled: !allowed,
                    onClick: () => {
                      toggle(candidate);
                      setCandidate('');
                    },
                    children: [/*#__PURE__*/_jsx(Plus, {}), "B\u1ECF ng\xE0y"]
                  })]
                }), candidate && !allowed && /*#__PURE__*/_jsx("small", {
                  children: excluded.includes(candidate) ? 'Ngày này đã có trong danh sách.' : candidate < start || candidate > end ? 'Chọn ngày trong khoảng tạo lịch.' : 'Thứ này đã được bỏ ở mục ngày học trong tuần.'
                }), closed.some(d => d >= date(now())) && /*#__PURE__*/_jsx("div", {
                  className: "excludeRow chips",
                  children: closed.filter(d => d >= date(now())).map(d => /*#__PURE__*/_jsxs("button", {
                    onClick: () => toggle(d),
                    children: [label(d), " \xB7 M\u1EDF l\u1EA1i"]
                  }, d))
                }), skips.length > 0 && /*#__PURE__*/_jsxs("div", {
                  className: "excludeRow chips",
                  children: [skips.map(d => /*#__PURE__*/_jsxs("button", {
                    "aria-label": 'Bỏ ngày nghỉ ' + label(d),
                    onClick: () => toggle(d),
                    children: [label(d), /*#__PURE__*/_jsx(X, {})]
                  }, d)), /*#__PURE__*/_jsx("button", {
                    onClick: () => changeSkips([]),
                    children: "B\u1ECF ch\u1ECDn t\u1EA5t c\u1EA3"
                  })]
                })]
              }), /*#__PURE__*/_jsx("b", {
                children: "Khung gi\u1EDD theo th\u1EE9"
              }), /*#__PURE__*/_jsx("div", {
                className: "line daytabs",
                children: [-1, 1, 2, 3, 4, 5, 6, 0].map(d => /*#__PURE__*/_jsx("button", {
                  className: scope === d ? 'active' : '',
                  onClick: () => chooseScope(d),
                  children: d === -1 ? 'Giờ chung' : week[d] + (special[d] ? ' •' : '')
                }, d))
              }), scope === -1 ? /*#__PURE__*/_jsx("p", {
                children: "Gi\u1EDD chung \xE1p d\u1EE5ng cho c\xE1c th\u1EE9 ch\u01B0a \u0111\u1EB7t gi\u1EDD ri\xEAng."
              }) : /*#__PURE__*/_jsxs("div", {
                className: "line",
                children: [/*#__PURE__*/_jsxs("b", {
                  children: [scope === 0 ? 'Chủ nhật' : 'Thứ ' + (scope + 1), " \xB7 ", special[scope] ? 'Giờ riêng' : 'Đang dùng giờ chung']
                }), special[scope] && /*#__PURE__*/_jsx("button", {
                  onClick: () => {
                    const copy = {
                      ...special
                    };
                    delete copy[scope];
                    override(copy);
                  },
                  children: "D\xF9ng l\u1EA1i gi\u1EDD chung"
                })]
              }), /*#__PURE__*/_jsx(ClockEditor, {
                times: special[scope] || times,
                update: v => {
                  if (scope === -1) T(v);else {
                    const copy = {
                      ...special
                    };
                    if (v === times) delete copy[scope];else copy[scope] = v;
                    override(copy);
                  }
                }
              }, scope)]
            }), /*#__PURE__*/_jsx("p", {
              "aria-live": "polite",
              children: outdated ? 'Có ca đã qua, bị trùng hoặc rơi vào ngày nghỉ. Hãy chỉnh sửa hoặc xếp lại tự động.' : problem || next.length + ' ca mới từ ' + label(next[0].id) + ' đến ' + label(next.at(-1).id) + ' · Đã bỏ qua ca trùng.'
            }), next.length > 0 && next.length + rows.length <= 600 && /*#__PURE__*/_jsxs("div", {
              className: "allocation",
              children: [/*#__PURE__*/_jsxs("b", {
                children: [changed ? 'Lịch đã chỉnh tay' : 'Mở toàn bộ khung giờ', " \xB7 ", distribution.size, " ng\xE0y h\u1ECDc"]
              }), /*#__PURE__*/_jsx("div", {
                children: Array.from(distribution).map(([d, n]) => /*#__PURE__*/_jsxs("small", {
                  children: [shortDate(d).slice(0, 5), " \xB7 ", n, " ca"]
                }, d))
              })]
            }), next.length > 0 && /*#__PURE__*/_jsxs("p", {
              className: "moveHelp",
              children: ["K\xE9o sang ng\xE0y kh\xE1c \u0111\u1EC3 gi\u1EEF nguy\xEAn gi\u1EDD v\xE0 th\u1EDDi l\u01B0\u1EE3ng. K\xE9o trong c\xF9ng ng\xE0y \u0111\u1EC3 \u0111\u1ED5i gi\u1EDD. B\u1EA1n c\u0169ng c\xF3 th\u1EC3 b\u1EA5m v\xE0o ca \u0111\u1EC3 ch\u1ECDn ng\xE0y v\xE0 gi\u1EDD. ", changed && /*#__PURE__*/_jsx(_Fragment, {
                children: "Thay \u0111\u1ED5i c\u1EA5u h\xECnh s\u1EBD x\u1EBFp l\u1EA1i l\u1ECBch d\u1EF1 ki\u1EBFn. "
              })]
            }), next.length + rows.length <= 600 && (next.length > 0 || excluded.length > 0) && !!hoursOK && /*#__PURE__*/_jsx(WeekTable, {
              starts: days.flatMap(d => (special[d] || times).map(t => t.start)),
              onMove: relocate,
              from: start,
              until: end,
              weekdays: days,
              excluded: excluded,
              toggle: toggle,
              preview: true,
              items: next
            }, start), shortage && /*#__PURE__*/_jsxs("p", {
              role: "alert",
              children: [shortage.title, " thi\u1EBFu ", shortage.short, " ca \u0111\u1EBFn ", shortDate(shortage.end), ". B\u1EA1n v\u1EABn c\xF3 th\u1EC3 c\xF4ng b\u1ED1 v\xE0 b\u1ED5 sung ca sau."]
            }), /*#__PURE__*/_jsxs("div", {
              className: "draftFooter",
              children: [/*#__PURE__*/_jsx("button", {
                className: saved ? '' : 'primary',
                disabled: busy || !valid || saved,
                onClick: saveDraft,
                children: saved ? 'Đã lưu bản nháp' : 'Lưu bản nháp'
              }), /*#__PURE__*/_jsx("button", {
                className: "primary",
                disabled: busy || !valid || !saved,
                onClick: () => open('Công bố lịch'),
                children: "C\xF4ng b\u1ED1 l\u1ECBch"
              })]
            }), /*#__PURE__*/_jsx("small", {
              children: saved ? 'Chỉ công bố khi đã kiểm tra xong các ca.' : 'Lưu bản nháp trước khi công bố.'
            })]
          })]
        }), (!key || rows.length > 0) && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsxs("div", {
            className: "head",
            children: [/*#__PURE__*/_jsxs("h2", {
              children: [/*#__PURE__*/_jsx(CalendarDays, {}), key ? 'Lịch đã công bố' : 'Thời khóa biểu']
            }), key && /*#__PURE__*/_jsxs("a", {
              download: "Lich-Cabin.csv",
              href: 'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFFNgày,Giờ,Học viên,Khóa\n' + rows.map(x => [x.id.slice(0, 10), time(x), x.name || '', '"' + (x.groupTitle || groupName(x.group)).replaceAll('"', '""') + '"'].join(',')).join('\n')),
              children: [/*#__PURE__*/_jsx(Download, {}), "Xu\u1EA5t CSV"]
            })]
          }), /*#__PURE__*/_jsxs("div", {
            className: "tools",
            children: [/*#__PURE__*/_jsx("div", {
              className: "filters",
              children: ['Tất cả', 'Còn trống', 'Đã đăng ký'].map((v, i) => /*#__PURE__*/_jsxs("button", {
                className: filter === i ? 'active' : '',
                onClick: () => F(i),
                children: [v, " ", /*#__PURE__*/_jsx("em", {
                  children: visible.filter(x => !i || (i === 1 ? !x.name && !x.lock && x.id > now() : !!x.name)).length
                })]
              }, i))
            }), /*#__PURE__*/_jsxs("label", {
              className: "dates",
              children: [/*#__PURE__*/_jsx(CalendarDays, {}), /*#__PURE__*/_jsxs("select", {
                "aria-label": "L\u1ECDc ng\xE0y",
                value: when,
                onChange: e => W(e.target.value),
                children: [/*#__PURE__*/_jsx("option", {
                  value: "",
                  children: "T\u1EA5t c\u1EA3 c\xE1c ng\xE0y"
                }), Array.from(new Set(all.filter(x => key || x.id > now()).map(x => date(x.id)))).map(d => /*#__PURE__*/_jsx("option", {
                  value: d,
                  children: label(d)
                }, d))]
              }), /*#__PURE__*/_jsx(ChevronDown, {})]
            })]
          }), key && !ended && rows.length > 0 && /*#__PURE__*/_jsx("p", {
            className: "moveHelp",
            children: "K\xE9o sang ng\xE0y kh\xE1c \u0111\u1EC3 gi\u1EEF nguy\xEAn gi\u1EDD v\xE0 th\u1EDDi l\u01B0\u1EE3ng. K\xE9o trong c\xF9ng ng\xE0y \u0111\u1EC3 \u0111\u1ED5i gi\u1EDD. Tr\xEAn \u0111i\u1EC7n tho\u1EA1i, ch\u1EA1m v\xE0o ca \u0111\u1EC3 \u0111\u1ED5i ng\xE0y ho\u1EB7c gi\u1EDD."
          }), loaded && /*#__PURE__*/_jsx(WeekTable, {
            onMove: key && !ended ? relocate : undefined,
            from: course === null || course === void 0 ? void 0 : course.begin,
            until: course === null || course === void 0 ? void 0 : course.end,
            excluded: closed.filter(d => d >= date(now()) || !!key),
            items: all.filter(x => key || x.id > now()),
            admin: !!key,
            selected: pick === null || pick === void 0 ? void 0 : pick.id,
            onPick: ended ? undefined : select,
            focus: when,
            filter: filter
          }), !filtered.length && (!closed.length || !!filter) && /*#__PURE__*/_jsx("p", {
            className: "empty",
            children: !loaded ? 'Đang tải lịch…' : !all.length ? key ? 'Chưa có lịch. Chọn Tạo lịch học để bắt đầu.' : 'Trung tâm chưa mở lịch học Cabin. Vui lòng quay lại sau.' : 'Không có ca phù hợp.'
          })]
        })]
      })]
    }), /*#__PURE__*/_jsx("dialog", {
      ref: receiptDialog,
      className: "receipt",
      "aria-labelledby": "bookingSuccess",
      onClose: () => confirmBooking(null),
      children: receipt && /*#__PURE__*/_jsxs(_Fragment, {
        children: [/*#__PURE__*/_jsx(CalendarCheck, {
          "aria-hidden": "true"
        }), /*#__PURE__*/_jsx("h2", {
          id: "bookingSuccess",
          role: "status",
          children: "\u0110\u0103ng k\xFD th\xE0nh c\xF4ng!"
        }), /*#__PURE__*/_jsxs("div", {
          className: "receiptDetails",
          children: [/*#__PURE__*/_jsx("b", {
            children: receipt.name
          }), /*#__PURE__*/_jsx("div", {
            children: receipt.groupTitle
          }), /*#__PURE__*/_jsx("div", {
            children: label(receipt.id)
          }), /*#__PURE__*/_jsx("strong", {
            children: time(receipt)
          })]
        }), /*#__PURE__*/_jsx("button", {
          className: "primary",
          onClick: () => confirmBooking(null),
          children: "\u0110\xF3ng"
        })]
      })
    }), /*#__PURE__*/_jsxs("dialog", {
      ref: dialog,
      onCancel: e => {
        if (e.target === e.currentTarget) M('');
      },
      children: [/*#__PURE__*/_jsxs("div", {
        className: "head",
        children: [/*#__PURE__*/_jsx("h2", {
          children: modal
        }), /*#__PURE__*/_jsx("button", {
          "aria-label": "\u0110\xF3ng",
          onClick: () => M(''),
          children: /*#__PURE__*/_jsx(X, {})
        })]
      }), /*#__PURE__*/_jsxs("form", {
        onSubmit: e => {
          e.preventDefault();
          submit();
        },
        children: [modal === 'Chuyển ca trống' && moving ? /*#__PURE__*/_jsxs("div", {
          className: "movebox",
          children: [/*#__PURE__*/_jsx("small", {
            children: "Ca hi\u1EC7n t\u1EA1i"
          }), /*#__PURE__*/_jsxs("b", {
            children: [label(moving.id), " \xB7 ", time(moving)]
          }), /*#__PURE__*/_jsxs("label", {
            children: ["Ng\xE0y m\u1EDBi", /*#__PURE__*/_jsx("input", {
              type: "date",
              min: lo > date(now()) ? lo : date(now()),
              max: hi,
              required: true,
              value: dest,
              onChange: e => {
                destination(e.target.value);
                N('');
              }
            })]
          }), /*#__PURE__*/_jsx(MoveClock, {
            at: at,
            length: moving.minutes,
            apply: v => {
              atTime(v);
              N('');
            }
          }), at && /*#__PURE__*/_jsxs("div", {
            className: "moveSummary",
            children: ["Khung gi\u1EDD m\u1EDBi ", /*#__PURE__*/_jsx("b", {
              children: time({
                ...moving,
                id: to
              })
            })]
          }), at !== moving.id.slice(11) && /*#__PURE__*/_jsxs("button", {
            type: "button",
            onClick: () => {
              atTime(moving.id.slice(11));
              N('');
            },
            children: ["Gi\u1EEF gi\u1EDD g\u1ED1c ", time(moving)]
          }), moveError && /*#__PURE__*/_jsx("small", {
            role: "alert",
            children: moveError
          }), /*#__PURE__*/_jsxs("div", {
            className: "record",
            children: [/*#__PURE__*/_jsx("button", {
              type: "button",
              onClick: () => M(''),
              children: "H\u1EE7y"
            }), !trial && /*#__PURE__*/_jsx("button", {
              type: "button",
              className: "danger",
              onClick: () => {
                S(moving);
                open('Xóa ca trống');
              },
              children: "X\xF3a ca g\u1ED1c"
            })]
          })]
        }) : modal === 'Lưu vào dữ liệu' || modal === clearLabel ? /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsxs("b", {
            children: [course && shortDate(course.begin), " \u2013 ", course && shortDate(course.end)]
          }), modal === 'Lưu vào dữ liệu' ? /*#__PURE__*/_jsxs("label", {
            children: ["T\xEAn kh\xF3a", /*#__PURE__*/_jsx("input", {
              className: "courseName",
              placeholder: "V\xED d\u1EE5: Kh\xF3a B th\xE1ng 12",
              required: true,
              maxLength: 100,
              value: courseName,
              onChange: e => title(e.target.value)
            })]
          }) : /*#__PURE__*/_jsxs(_Fragment, {
            children: [/*#__PURE__*/_jsxs("p", {
              role: "alert",
              children: ["X\xF3a v\u0129nh vi\u1EC5n ", snapshot.length, " ca, g\u1ED3m ", snapshot.filter(x => !!x.name).length, " ca \u0111\xE3 \u0111\u0103ng k\xFD v\xE0 ", snapshot.filter(x => !x.name).length, " ca tr\u1ED1ng. Thao t\xE1c n\xE0y \xE1p d\u1EE5ng cho c\u1EA3 kh\xF3a, k\u1EC3 c\u1EA3 c\xE1c ca \u0111ang \u1EA9n do b\u1ED9 l\u1ECDc."]
            }), /*#__PURE__*/_jsx("p", {
              children: "C\xE1c kh\xF3a \u0111\xE3 l\u01B0u trong D\u1EEF li\u1EC7u v\u1EABn \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn."
            }), /*#__PURE__*/_jsxs("a", {
              className: "backup",
              download: "Lich-Cabin-truoc-khi-xoa.csv",
              href: 'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFFNgày,Giờ,Học viên,Khóa\n' + snapshot.map(x => [x.id.slice(0, 10), time(x), x.name || '', '"' + (x.groupTitle || groupName(x.group)).replaceAll('"', '""') + '"'].join(',')).join('\n')),
              children: [/*#__PURE__*/_jsx(Download, {}), "T\u1EA3i b\u1EA3n sao CSV"]
            }), stale ? /*#__PURE__*/_jsx("p", {
              role: "alert",
              children: "L\u1ECBch v\u1EEBa thay \u0111\u1ED5i. H\xE3y \u0111\xF3ng v\xE0 ki\u1EC3m tra l\u1EA1i."
            }) : /*#__PURE__*/_jsxs("label", {
              children: ["Nh\u1EADp ", /*#__PURE__*/_jsx("b", {
                children: "X\xD3A"
              }), " \u0111\u1EC3 x\xE1c nh\u1EADn", /*#__PURE__*/_jsx("input", {
                className: "courseName",
                required: true,
                autoComplete: "off",
                placeholder: "Nh\u1EADp X\xD3A \u0111\u1EC3 x\xE1c nh\u1EADn",
                value: courseName,
                onChange: e => title(e.target.value)
              })]
            })]
          })]
        }) : modal === 'Mở lại ngày học' ? /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsx("b", {
            children: label(holiday)
          }), /*#__PURE__*/_jsx("p", {
            children: "C\xE1c ca c\xF2n tr\u1ED1ng s\u1EBD nh\u1EADn \u0111\u0103ng k\xFD tr\u1EDF l\u1EA1i."
          }), affected.length > 0 && /*#__PURE__*/_jsxs("p", {
            role: "alert",
            children: ["Gi\u1EEF nguy\xEAn ", affected.length, " \u0111\u0103ng k\xFD. H\xE3y li\xEAn h\u1EC7 \u0111\u1EC3 \u0111\u1ED5i l\u1ECBch n\u1EBFu c\u1EA7n.", /*#__PURE__*/_jsx("br", {}), affected.map(x => time(x) + ' · ' + x.name).join(', ')]
          })]
        }) : modal === 'Xóa bản nháp' ? /*#__PURE__*/_jsx("p", {
          children: "X\xF3a to\xE0n b\u1ED9 ca trong b\u1EA3n nh\xE1p, k\u1EC3 c\u1EA3 c\xE1c ch\u1EC9nh s\u1EEDa ch\u01B0a l\u01B0u? C\xE1c ca \u0111\xE3 c\xF4ng b\u1ED1 v\xE0 \u0111\u0103ng k\xFD c\u1EE7a h\u1ECDc vi\xEAn \u0111\u01B0\u1EE3c gi\u1EEF nguy\xEAn."
        }) : modal === 'Công bố lịch' ? /*#__PURE__*/_jsxs("div", {
          className: "scroll",
          children: [/*#__PURE__*/_jsxs("b", {
            children: ["H\u1ECDc vi\xEAn s\u1EBD th\u1EA5y ", next.length, " ca m\u1EDBi v\xE0 c\xF3 th\u1EC3 \u0111\u0103ng k\xFD ngay."]
          }), next.map(s => /*#__PURE__*/_jsxs("p", {
            children: [label(s.id), " \xB7 ", time(s)]
          }, s.id))]
        }) : pick && /*#__PURE__*/_jsxs(_Fragment, {
          children: [/*#__PURE__*/_jsx("b", {
            children: key ? pick.name : name
          }), /*#__PURE__*/_jsx("p", {
            children: key ? groupName(pick.group) : groupName(chosen)
          }), /*#__PURE__*/_jsxs("p", {
            children: [label(pick.id), /*#__PURE__*/_jsx("br", {}), time(pick)]
          })]
        }), (modal === clearLabel || modal === 'Xóa bản nháp' || modal === 'Công bố lịch') && /*#__PURE__*/_jsx("button", {
          type: "button",
          onClick: () => M(''),
          children: "H\u1EE7y"
        }), msg && /*#__PURE__*/_jsx("p", {
          role: "alert",
          children: msg
        }), /*#__PURE__*/_jsx("button", {
          className: modal === clearLabel ? 'erase' : 'primary',
          disabled: busy || modal === clearLabel && stale || modal === 'Chuyển ca trống' && !!moveError || modal === 'Lưu vào dữ liệu' && !courseName.trim() || modal === clearLabel && courseName.trim() !== 'XÓA' || modal === 'Công bố lịch' && (!valid || !saved),
          children: busy ? 'Đang xử lý…' : modal === clearLabel ? 'Xóa vĩnh viễn ' + snapshot.length + ' ca' : modal === 'Chuyển ca trống' ? 'Xác nhận chuyển ca' : modal === 'Xóa bản nháp' ? 'Xóa bản nháp' : modal === 'Công bố lịch' ? 'Mở đăng ký ' + next.length + ' ca' : 'Xác nhận'
        })]
      })]
    })]
  });
}

IL.createRoot(document.getElementById("app"),{onUncaughtError:window.cabinFatal}).render(_jsx(Calendar,{adminPage:document.body.dataset.page==="admin"}));})();})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/calendar-check.mjs:
lucide-react/dist/esm/icons/calendar-days.mjs:
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/chevron-down.mjs:
lucide-react/dist/esm/icons/clock-3.mjs:
lucide-react/dist/esm/icons/download.mjs:
lucide-react/dist/esm/icons/log-out.mjs:
lucide-react/dist/esm/icons/plus.mjs:
lucide-react/dist/esm/icons/shield-check.mjs:
lucide-react/dist/esm/icons/trash-2.mjs:
lucide-react/dist/esm/icons/user-round.mjs:
lucide-react/dist/esm/icons/users-round.mjs:
lucide-react/dist/esm/icons/x.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.31.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/