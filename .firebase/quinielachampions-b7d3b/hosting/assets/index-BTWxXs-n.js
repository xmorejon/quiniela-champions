(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();var Pm={exports:{}},bu={},Cm={exports:{}},xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bw;function d0(){if(bw)return xe;bw=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),w=Symbol.iterator;function E(N){return N===null||typeof N!="object"?null:(N=w&&N[w]||N["@@iterator"],typeof N=="function"?N:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,V={};function F(N,H,ue){this.props=N,this.context=H,this.refs=V,this.updater=ue||R}F.prototype.isReactComponent={},F.prototype.setState=function(N,H){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,H,"setState")},F.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function Y(){}Y.prototype=F.prototype;function K(N,H,ue){this.props=N,this.context=H,this.refs=V,this.updater=ue||R}var re=K.prototype=new Y;re.constructor=K,M(re,F.prototype),re.isPureReactComponent=!0;var he=Array.isArray,Ae=Object.prototype.hasOwnProperty,we={current:null},b={key:!0,ref:!0,__self:!0,__source:!0};function S(N,H,ue){var Ie,ke={},je=null,Fe=null;if(H!=null)for(Ie in H.ref!==void 0&&(Fe=H.ref),H.key!==void 0&&(je=""+H.key),H)Ae.call(H,Ie)&&!b.hasOwnProperty(Ie)&&(ke[Ie]=H[Ie]);var Be=arguments.length-2;if(Be===1)ke.children=ue;else if(1<Be){for(var ze=Array(Be),Xt=0;Xt<Be;Xt++)ze[Xt]=arguments[Xt+2];ke.children=ze}if(N&&N.defaultProps)for(Ie in Be=N.defaultProps,Be)ke[Ie]===void 0&&(ke[Ie]=Be[Ie]);return{$$typeof:r,type:N,key:je,ref:Fe,props:ke,_owner:we.current}}function C(N,H){return{$$typeof:r,type:N.type,key:H,ref:N.ref,props:N.props,_owner:N._owner}}function D(N){return typeof N=="object"&&N!==null&&N.$$typeof===r}function L(N){var H={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(ue){return H[ue]})}var U=/\/+/g;function k(N,H){return typeof N=="object"&&N!==null&&N.key!=null?L(""+N.key):H.toString(36)}function rt(N,H,ue,Ie,ke){var je=typeof N;(je==="undefined"||je==="boolean")&&(N=null);var Fe=!1;if(N===null)Fe=!0;else switch(je){case"string":case"number":Fe=!0;break;case"object":switch(N.$$typeof){case r:case e:Fe=!0}}if(Fe)return Fe=N,ke=ke(Fe),N=Ie===""?"."+k(Fe,0):Ie,he(ke)?(ue="",N!=null&&(ue=N.replace(U,"$&/")+"/"),rt(ke,H,ue,"",function(Xt){return Xt})):ke!=null&&(D(ke)&&(ke=C(ke,ue+(!ke.key||Fe&&Fe.key===ke.key?"":(""+ke.key).replace(U,"$&/")+"/")+N)),H.push(ke)),1;if(Fe=0,Ie=Ie===""?".":Ie+":",he(N))for(var Be=0;Be<N.length;Be++){je=N[Be];var ze=Ie+k(je,Be);Fe+=rt(je,H,ue,ze,ke)}else if(ze=E(N),typeof ze=="function")for(N=ze.call(N),Be=0;!(je=N.next()).done;)je=je.value,ze=Ie+k(je,Be++),Fe+=rt(je,H,ue,ze,ke);else if(je==="object")throw H=String(N),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.");return Fe}function Ct(N,H,ue){if(N==null)return N;var Ie=[],ke=0;return rt(N,Ie,"","",function(je){return H.call(ue,je,ke++)}),Ie}function kt(N){if(N._status===-1){var H=N._result;H=H(),H.then(function(ue){(N._status===0||N._status===-1)&&(N._status=1,N._result=ue)},function(ue){(N._status===0||N._status===-1)&&(N._status=2,N._result=ue)}),N._status===-1&&(N._status=0,N._result=H)}if(N._status===1)return N._result.default;throw N._result}var ce={current:null},Q={transition:null},ae={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:Q,ReactCurrentOwner:we};return xe.Children={map:Ct,forEach:function(N,H,ue){Ct(N,function(){H.apply(this,arguments)},ue)},count:function(N){var H=0;return Ct(N,function(){H++}),H},toArray:function(N){return Ct(N,function(H){return H})||[]},only:function(N){if(!D(N))throw Error("React.Children.only expected to receive a single React element child.");return N}},xe.Component=F,xe.Fragment=t,xe.Profiler=s,xe.PureComponent=K,xe.StrictMode=n,xe.Suspense=f,xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ae,xe.cloneElement=function(N,H,ue){if(N==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+N+".");var Ie=M({},N.props),ke=N.key,je=N.ref,Fe=N._owner;if(H!=null){if(H.ref!==void 0&&(je=H.ref,Fe=we.current),H.key!==void 0&&(ke=""+H.key),N.type&&N.type.defaultProps)var Be=N.type.defaultProps;for(ze in H)Ae.call(H,ze)&&!b.hasOwnProperty(ze)&&(Ie[ze]=H[ze]===void 0&&Be!==void 0?Be[ze]:H[ze])}var ze=arguments.length-2;if(ze===1)Ie.children=ue;else if(1<ze){Be=Array(ze);for(var Xt=0;Xt<ze;Xt++)Be[Xt]=arguments[Xt+2];Ie.children=Be}return{$$typeof:r,type:N.type,key:ke,ref:je,props:Ie,_owner:Fe}},xe.createContext=function(N){return N={$$typeof:u,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},N.Provider={$$typeof:a,_context:N},N.Consumer=N},xe.createElement=S,xe.createFactory=function(N){var H=S.bind(null,N);return H.type=N,H},xe.createRef=function(){return{current:null}},xe.forwardRef=function(N){return{$$typeof:d,render:N}},xe.isValidElement=D,xe.lazy=function(N){return{$$typeof:y,_payload:{_status:-1,_result:N},_init:kt}},xe.memo=function(N,H){return{$$typeof:m,type:N,compare:H===void 0?null:H}},xe.startTransition=function(N){var H=Q.transition;Q.transition={};try{N()}finally{Q.transition=H}},xe.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")},xe.useCallback=function(N,H){return ce.current.useCallback(N,H)},xe.useContext=function(N){return ce.current.useContext(N)},xe.useDebugValue=function(){},xe.useDeferredValue=function(N){return ce.current.useDeferredValue(N)},xe.useEffect=function(N,H){return ce.current.useEffect(N,H)},xe.useId=function(){return ce.current.useId()},xe.useImperativeHandle=function(N,H,ue){return ce.current.useImperativeHandle(N,H,ue)},xe.useInsertionEffect=function(N,H){return ce.current.useInsertionEffect(N,H)},xe.useLayoutEffect=function(N,H){return ce.current.useLayoutEffect(N,H)},xe.useMemo=function(N,H){return ce.current.useMemo(N,H)},xe.useReducer=function(N,H,ue){return ce.current.useReducer(N,H,ue)},xe.useRef=function(N){return ce.current.useRef(N)},xe.useState=function(N){return ce.current.useState(N)},xe.useSyncExternalStore=function(N,H,ue){return ce.current.useSyncExternalStore(N,H,ue)},xe.useTransition=function(){return ce.current.useTransition()},xe.version="18.2.0",xe}var Dw;function Ug(){return Dw||(Dw=1,Cm.exports=d0()),Cm.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vw;function f0(){if(Vw)return bu;Vw=1;var r=Ug(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,s=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function u(d,f,m){var y,w={},E=null,R=null;m!==void 0&&(E=""+m),f.key!==void 0&&(E=""+f.key),f.ref!==void 0&&(R=f.ref);for(y in f)n.call(f,y)&&!a.hasOwnProperty(y)&&(w[y]=f[y]);if(d&&d.defaultProps)for(y in f=d.defaultProps,f)w[y]===void 0&&(w[y]=f[y]);return{$$typeof:e,type:d,key:E,ref:R,props:w,_owner:s.current}}return bu.Fragment=t,bu.jsx=u,bu.jsxs=u,bu}var Ow;function p0(){return Ow||(Ow=1,Pm.exports=f0()),Pm.exports}var A=p0(),Ne=Ug(),vd={},km={exports:{}},An={},Nm={exports:{}},xm={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lw;function m0(){return Lw||(Lw=1,function(r){function e(Q,ae){var N=Q.length;Q.push(ae);e:for(;0<N;){var H=N-1>>>1,ue=Q[H];if(0<s(ue,ae))Q[H]=ae,Q[N]=ue,N=H;else break e}}function t(Q){return Q.length===0?null:Q[0]}function n(Q){if(Q.length===0)return null;var ae=Q[0],N=Q.pop();if(N!==ae){Q[0]=N;e:for(var H=0,ue=Q.length,Ie=ue>>>1;H<Ie;){var ke=2*(H+1)-1,je=Q[ke],Fe=ke+1,Be=Q[Fe];if(0>s(je,N))Fe<ue&&0>s(Be,je)?(Q[H]=Be,Q[Fe]=N,H=Fe):(Q[H]=je,Q[ke]=N,H=ke);else if(Fe<ue&&0>s(Be,N))Q[H]=Be,Q[Fe]=N,H=Fe;else break e}}return ae}function s(Q,ae){var N=Q.sortIndex-ae.sortIndex;return N!==0?N:Q.id-ae.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;r.unstable_now=function(){return a.now()}}else{var u=Date,d=u.now();r.unstable_now=function(){return u.now()-d}}var f=[],m=[],y=1,w=null,E=3,R=!1,M=!1,V=!1,F=typeof setTimeout=="function"?setTimeout:null,Y=typeof clearTimeout=="function"?clearTimeout:null,K=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function re(Q){for(var ae=t(m);ae!==null;){if(ae.callback===null)n(m);else if(ae.startTime<=Q)n(m),ae.sortIndex=ae.expirationTime,e(f,ae);else break;ae=t(m)}}function he(Q){if(V=!1,re(Q),!M)if(t(f)!==null)M=!0,kt(Ae);else{var ae=t(m);ae!==null&&ce(he,ae.startTime-Q)}}function Ae(Q,ae){M=!1,V&&(V=!1,Y(S),S=-1),R=!0;var N=E;try{for(re(ae),w=t(f);w!==null&&(!(w.expirationTime>ae)||Q&&!L());){var H=w.callback;if(typeof H=="function"){w.callback=null,E=w.priorityLevel;var ue=H(w.expirationTime<=ae);ae=r.unstable_now(),typeof ue=="function"?w.callback=ue:w===t(f)&&n(f),re(ae)}else n(f);w=t(f)}if(w!==null)var Ie=!0;else{var ke=t(m);ke!==null&&ce(he,ke.startTime-ae),Ie=!1}return Ie}finally{w=null,E=N,R=!1}}var we=!1,b=null,S=-1,C=5,D=-1;function L(){return!(r.unstable_now()-D<C)}function U(){if(b!==null){var Q=r.unstable_now();D=Q;var ae=!0;try{ae=b(!0,Q)}finally{ae?k():(we=!1,b=null)}}else we=!1}var k;if(typeof K=="function")k=function(){K(U)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,Ct=rt.port2;rt.port1.onmessage=U,k=function(){Ct.postMessage(null)}}else k=function(){F(U,0)};function kt(Q){b=Q,we||(we=!0,k())}function ce(Q,ae){S=F(function(){Q(r.unstable_now())},ae)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(Q){Q.callback=null},r.unstable_continueExecution=function(){M||R||(M=!0,kt(Ae))},r.unstable_forceFrameRate=function(Q){0>Q||125<Q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<Q?Math.floor(1e3/Q):5},r.unstable_getCurrentPriorityLevel=function(){return E},r.unstable_getFirstCallbackNode=function(){return t(f)},r.unstable_next=function(Q){switch(E){case 1:case 2:case 3:var ae=3;break;default:ae=E}var N=E;E=ae;try{return Q()}finally{E=N}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(Q,ae){switch(Q){case 1:case 2:case 3:case 4:case 5:break;default:Q=3}var N=E;E=Q;try{return ae()}finally{E=N}},r.unstable_scheduleCallback=function(Q,ae,N){var H=r.unstable_now();switch(typeof N=="object"&&N!==null?(N=N.delay,N=typeof N=="number"&&0<N?H+N:H):N=H,Q){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=N+ue,Q={id:y++,callback:ae,priorityLevel:Q,startTime:N,expirationTime:ue,sortIndex:-1},N>H?(Q.sortIndex=N,e(m,Q),t(f)===null&&Q===t(m)&&(V?(Y(S),S=-1):V=!0,ce(he,N-H))):(Q.sortIndex=ue,e(f,Q),M||R||(M=!0,kt(Ae))),Q},r.unstable_shouldYield=L,r.unstable_wrapCallback=function(Q){var ae=E;return function(){var N=E;E=ae;try{return Q.apply(this,arguments)}finally{E=N}}}}(xm)),xm}var Mw;function g0(){return Mw||(Mw=1,Nm.exports=m0()),Nm.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fw;function _0(){if(Fw)return An;Fw=1;var r=Ug(),e=g0();function t(i){for(var o="https://reactjs.org/docs/error-decoder.html?invariant="+i,l=1;l<arguments.length;l++)o+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+i+"; visit "+o+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var n=new Set,s={};function a(i,o){u(i,o),u(i+"Capture",o)}function u(i,o){for(s[i]=o,i=0;i<o.length;i++)n.add(o[i])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},w={};function E(i){return f.call(w,i)?!0:f.call(y,i)?!1:m.test(i)?w[i]=!0:(y[i]=!0,!1)}function R(i,o,l,h){if(l!==null&&l.type===0)return!1;switch(typeof o){case"function":case"symbol":return!0;case"boolean":return h?!1:l!==null?!l.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function M(i,o,l,h){if(o===null||typeof o>"u"||R(i,o,l,h))return!0;if(h)return!1;if(l!==null)switch(l.type){case 3:return!o;case 4:return o===!1;case 5:return isNaN(o);case 6:return isNaN(o)||1>o}return!1}function V(i,o,l,h,p,_,I){this.acceptsBooleans=o===2||o===3||o===4,this.attributeName=h,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=i,this.type=o,this.sanitizeURL=_,this.removeEmptyString=I}var F={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){F[i]=new V(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var o=i[0];F[o]=new V(o,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){F[i]=new V(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){F[i]=new V(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){F[i]=new V(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){F[i]=new V(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){F[i]=new V(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){F[i]=new V(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){F[i]=new V(i,5,!1,i.toLowerCase(),null,!1,!1)});var Y=/[\-:]([a-z])/g;function K(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var o=i.replace(Y,K);F[o]=new V(o,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var o=i.replace(Y,K);F[o]=new V(o,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var o=i.replace(Y,K);F[o]=new V(o,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){F[i]=new V(i,1,!1,i.toLowerCase(),null,!1,!1)}),F.xlinkHref=new V("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){F[i]=new V(i,1,!1,i.toLowerCase(),null,!0,!0)});function re(i,o,l,h){var p=F.hasOwnProperty(o)?F[o]:null;(p!==null?p.type!==0:h||!(2<o.length)||o[0]!=="o"&&o[0]!=="O"||o[1]!=="n"&&o[1]!=="N")&&(M(o,l,p,h)&&(l=null),h||p===null?E(o)&&(l===null?i.removeAttribute(o):i.setAttribute(o,""+l)):p.mustUseProperty?i[p.propertyName]=l===null?p.type===3?!1:"":l:(o=p.attributeName,h=p.attributeNamespace,l===null?i.removeAttribute(o):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,h?i.setAttributeNS(h,o,l):i.setAttribute(o,l))))}var he=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ae=Symbol.for("react.element"),we=Symbol.for("react.portal"),b=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),C=Symbol.for("react.profiler"),D=Symbol.for("react.provider"),L=Symbol.for("react.context"),U=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),rt=Symbol.for("react.suspense_list"),Ct=Symbol.for("react.memo"),kt=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),Q=Symbol.iterator;function ae(i){return i===null||typeof i!="object"?null:(i=Q&&i[Q]||i["@@iterator"],typeof i=="function"?i:null)}var N=Object.assign,H;function ue(i){if(H===void 0)try{throw Error()}catch(l){var o=l.stack.trim().match(/\n( *(at )?)/);H=o&&o[1]||""}return`
`+H+i}var Ie=!1;function ke(i,o){if(!i||Ie)return"";Ie=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(o)if(o=function(){throw Error()},Object.defineProperty(o.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(o,[])}catch($){var h=$}Reflect.construct(i,[],o)}else{try{o.call()}catch($){h=$}i.call(o.prototype)}else{try{throw Error()}catch($){h=$}i()}}catch($){if($&&h&&typeof $.stack=="string"){for(var p=$.stack.split(`
`),_=h.stack.split(`
`),I=p.length-1,P=_.length-1;1<=I&&0<=P&&p[I]!==_[P];)P--;for(;1<=I&&0<=P;I--,P--)if(p[I]!==_[P]){if(I!==1||P!==1)do if(I--,P--,0>P||p[I]!==_[P]){var x=`
`+p[I].replace(" at new "," at ");return i.displayName&&x.includes("<anonymous>")&&(x=x.replace("<anonymous>",i.displayName)),x}while(1<=I&&0<=P);break}}}finally{Ie=!1,Error.prepareStackTrace=l}return(i=i?i.displayName||i.name:"")?ue(i):""}function je(i){switch(i.tag){case 5:return ue(i.type);case 16:return ue("Lazy");case 13:return ue("Suspense");case 19:return ue("SuspenseList");case 0:case 2:case 15:return i=ke(i.type,!1),i;case 11:return i=ke(i.type.render,!1),i;case 1:return i=ke(i.type,!0),i;default:return""}}function Fe(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case b:return"Fragment";case we:return"Portal";case C:return"Profiler";case S:return"StrictMode";case k:return"Suspense";case rt:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case L:return(i.displayName||"Context")+".Consumer";case D:return(i._context.displayName||"Context")+".Provider";case U:var o=i.render;return i=i.displayName,i||(i=o.displayName||o.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case Ct:return o=i.displayName||null,o!==null?o:Fe(i.type)||"Memo";case kt:o=i._payload,i=i._init;try{return Fe(i(o))}catch{}}return null}function Be(i){var o=i.type;switch(i.tag){case 24:return"Cache";case 9:return(o.displayName||"Context")+".Consumer";case 10:return(o._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=o.render,i=i.displayName||i.name||"",o.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return o;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Fe(o);case 8:return o===S?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof o=="function")return o.displayName||o.name||null;if(typeof o=="string")return o}return null}function ze(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Xt(i){var o=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(o==="checkbox"||o==="radio")}function qo(i){var o=Xt(i)?"checked":"value",l=Object.getOwnPropertyDescriptor(i.constructor.prototype,o),h=""+i[o];if(!i.hasOwnProperty(o)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,_=l.set;return Object.defineProperty(i,o,{configurable:!0,get:function(){return p.call(this)},set:function(I){h=""+I,_.call(this,I)}}),Object.defineProperty(i,o,{enumerable:l.enumerable}),{getValue:function(){return h},setValue:function(I){h=""+I},stopTracking:function(){i._valueTracker=null,delete i[o]}}}}function Xr(i){i._valueTracker||(i._valueTracker=qo(i))}function $o(i){if(!i)return!1;var o=i._valueTracker;if(!o)return!0;var l=o.getValue(),h="";return i&&(h=Xt(i)?i.checked?"true":"false":i.value),i=h,i!==l?(o.setValue(i),!0):!1}function ki(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function Vs(i,o){var l=o.checked;return N({},o,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??i._wrapperState.initialChecked})}function Wo(i,o){var l=o.defaultValue==null?"":o.defaultValue,h=o.checked!=null?o.checked:o.defaultChecked;l=ze(o.value!=null?o.value:l),i._wrapperState={initialChecked:h,initialValue:l,controlled:o.type==="checkbox"||o.type==="radio"?o.checked!=null:o.value!=null}}function Fl(i,o){o=o.checked,o!=null&&re(i,"checked",o,!1)}function Ul(i,o){Fl(i,o);var l=ze(o.value),h=o.type;if(l!=null)h==="number"?(l===0&&i.value===""||i.value!=l)&&(i.value=""+l):i.value!==""+l&&(i.value=""+l);else if(h==="submit"||h==="reset"){i.removeAttribute("value");return}o.hasOwnProperty("value")?Go(i,o.type,l):o.hasOwnProperty("defaultValue")&&Go(i,o.type,ze(o.defaultValue)),o.checked==null&&o.defaultChecked!=null&&(i.defaultChecked=!!o.defaultChecked)}function ih(i,o,l){if(o.hasOwnProperty("value")||o.hasOwnProperty("defaultValue")){var h=o.type;if(!(h!=="submit"&&h!=="reset"||o.value!==void 0&&o.value!==null))return;o=""+i._wrapperState.initialValue,l||o===i.value||(i.value=o),i.defaultValue=o}l=i.name,l!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,l!==""&&(i.name=l)}function Go(i,o,l){(o!=="number"||ki(i.ownerDocument)!==i)&&(l==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+l&&(i.defaultValue=""+l))}var Zr=Array.isArray;function ei(i,o,l,h){if(i=i.options,o){o={};for(var p=0;p<l.length;p++)o["$"+l[p]]=!0;for(l=0;l<i.length;l++)p=o.hasOwnProperty("$"+i[l].value),i[l].selected!==p&&(i[l].selected=p),p&&h&&(i[l].defaultSelected=!0)}else{for(l=""+ze(l),o=null,p=0;p<i.length;p++){if(i[p].value===l){i[p].selected=!0,h&&(i[p].defaultSelected=!0);return}o!==null||i[p].disabled||(o=i[p])}o!==null&&(o.selected=!0)}}function jl(i,o){if(o.dangerouslySetInnerHTML!=null)throw Error(t(91));return N({},o,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function Ho(i,o){var l=o.value;if(l==null){if(l=o.children,o=o.defaultValue,l!=null){if(o!=null)throw Error(t(92));if(Zr(l)){if(1<l.length)throw Error(t(93));l=l[0]}o=l}o==null&&(o=""),l=o}i._wrapperState={initialValue:ze(l)}}function Ko(i,o){var l=ze(o.value),h=ze(o.defaultValue);l!=null&&(l=""+l,l!==i.value&&(i.value=l),o.defaultValue==null&&i.defaultValue!==l&&(i.defaultValue=l)),h!=null&&(i.defaultValue=""+h)}function Bl(i){var o=i.textContent;o===i._wrapperState.initialValue&&o!==""&&o!==null&&(i.value=o)}function Nt(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function xt(i,o){return i==null||i==="http://www.w3.org/1999/xhtml"?Nt(o):i==="http://www.w3.org/2000/svg"&&o==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var ti,zl=function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(o,l,h,p){MSApp.execUnsafeLocalFunction(function(){return i(o,l,h,p)})}:i}(function(i,o){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=o;else{for(ti=ti||document.createElement("div"),ti.innerHTML="<svg>"+o.valueOf().toString()+"</svg>",o=ti.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;o.firstChild;)i.appendChild(o.firstChild)}});function Ni(i,o){if(o){var l=i.firstChild;if(l&&l===i.lastChild&&l.nodeType===3){l.nodeValue=o;return}}i.textContent=o}var Os={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ls=["Webkit","ms","Moz","O"];Object.keys(Os).forEach(function(i){Ls.forEach(function(o){o=o+i.charAt(0).toUpperCase()+i.substring(1),Os[o]=Os[i]})});function ql(i,o,l){return o==null||typeof o=="boolean"||o===""?"":l||typeof o!="number"||o===0||Os.hasOwnProperty(i)&&Os[i]?(""+o).trim():o+"px"}function $l(i,o){i=i.style;for(var l in o)if(o.hasOwnProperty(l)){var h=l.indexOf("--")===0,p=ql(l,o[l],h);l==="float"&&(l="cssFloat"),h?i.setProperty(l,p):i[l]=p}}var Wl=N({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Gl(i,o){if(o){if(Wl[i]&&(o.children!=null||o.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(o.dangerouslySetInnerHTML!=null){if(o.children!=null)throw Error(t(60));if(typeof o.dangerouslySetInnerHTML!="object"||!("__html"in o.dangerouslySetInnerHTML))throw Error(t(61))}if(o.style!=null&&typeof o.style!="object")throw Error(t(62))}}function Hl(i,o){if(i.indexOf("-")===-1)return typeof o.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ms=null;function Qo(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Jo=null,zn=null,Sr=null;function Yo(i){if(i=_u(i)){if(typeof Jo!="function")throw Error(t(280));var o=i.stateNode;o&&(o=Vh(o),Jo(i.stateNode,i.type,o))}}function Ar(i){zn?Sr?Sr.push(i):Sr=[i]:zn=i}function Kl(){if(zn){var i=zn,o=Sr;if(Sr=zn=null,Yo(i),o)for(i=0;i<o.length;i++)Yo(o[i])}}function Fs(i,o){return i(o)}function Ql(){}var ni=!1;function Jl(i,o,l){if(ni)return i(o,l);ni=!0;try{return Fs(i,o,l)}finally{ni=!1,(zn!==null||Sr!==null)&&(Ql(),Kl())}}function yt(i,o){var l=i.stateNode;if(l===null)return null;var h=Vh(l);if(h===null)return null;l=h[o];e:switch(o){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(h=!h.disabled)||(i=i.type,h=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!h;break e;default:i=!1}if(i)return null;if(l&&typeof l!="function")throw Error(t(231,o,typeof l));return l}var Xo=!1;if(d)try{var tr={};Object.defineProperty(tr,"passive",{get:function(){Xo=!0}}),window.addEventListener("test",tr,tr),window.removeEventListener("test",tr,tr)}catch{Xo=!1}function Us(i,o,l,h,p,_,I,P,x){var $=Array.prototype.slice.call(arguments,3);try{o.apply(l,$)}catch(ee){this.onError(ee)}}var js=!1,Zo=null,nr=!1,Yl=null,tp={onError:function(i){js=!0,Zo=i}};function ea(i,o,l,h,p,_,I,P,x){js=!1,Zo=null,Us.apply(tp,arguments)}function sh(i,o,l,h,p,_,I,P,x){if(ea.apply(this,arguments),js){if(js){var $=Zo;js=!1,Zo=null}else throw Error(t(198));nr||(nr=!0,Yl=$)}}function rr(i){var o=i,l=i;if(i.alternate)for(;o.return;)o=o.return;else{i=o;do o=i,(o.flags&4098)!==0&&(l=o.return),i=o.return;while(i)}return o.tag===3?l:null}function Bs(i){if(i.tag===13){var o=i.memoizedState;if(o===null&&(i=i.alternate,i!==null&&(o=i.memoizedState)),o!==null)return o.dehydrated}return null}function ir(i){if(rr(i)!==i)throw Error(t(188))}function oh(i){var o=i.alternate;if(!o){if(o=rr(i),o===null)throw Error(t(188));return o!==i?null:i}for(var l=i,h=o;;){var p=l.return;if(p===null)break;var _=p.alternate;if(_===null){if(h=p.return,h!==null){l=h;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===l)return ir(p),i;if(_===h)return ir(p),o;_=_.sibling}throw Error(t(188))}if(l.return!==h.return)l=p,h=_;else{for(var I=!1,P=p.child;P;){if(P===l){I=!0,l=p,h=_;break}if(P===h){I=!0,h=p,l=_;break}P=P.sibling}if(!I){for(P=_.child;P;){if(P===l){I=!0,l=_,h=p;break}if(P===h){I=!0,h=_,l=p;break}P=P.sibling}if(!I)throw Error(t(189))}}if(l.alternate!==h)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?i:o}function Xl(i){return i=oh(i),i!==null?ta(i):null}function ta(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var o=ta(i);if(o!==null)return o;i=i.sibling}return null}var na=e.unstable_scheduleCallback,Zl=e.unstable_cancelCallback,ah=e.unstable_shouldYield,np=e.unstable_requestPaint,Je=e.unstable_now,lh=e.unstable_getCurrentPriorityLevel,zs=e.unstable_ImmediatePriority,xi=e.unstable_UserBlockingPriority,qn=e.unstable_NormalPriority,eu=e.unstable_LowPriority,uh=e.unstable_IdlePriority,qs=null,Nn=null;function ch(i){if(Nn&&typeof Nn.onCommitFiberRoot=="function")try{Nn.onCommitFiberRoot(qs,i,void 0,(i.current.flags&128)===128)}catch{}}var un=Math.clz32?Math.clz32:dh,tu=Math.log,hh=Math.LN2;function dh(i){return i>>>=0,i===0?32:31-(tu(i)/hh|0)|0}var ra=64,ia=4194304;function bi(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function $s(i,o){var l=i.pendingLanes;if(l===0)return 0;var h=0,p=i.suspendedLanes,_=i.pingedLanes,I=l&268435455;if(I!==0){var P=I&~p;P!==0?h=bi(P):(_&=I,_!==0&&(h=bi(_)))}else I=l&~p,I!==0?h=bi(I):_!==0&&(h=bi(_));if(h===0)return 0;if(o!==0&&o!==h&&(o&p)===0&&(p=h&-h,_=o&-o,p>=_||p===16&&(_&4194240)!==0))return o;if((h&4)!==0&&(h|=l&16),o=i.entangledLanes,o!==0)for(i=i.entanglements,o&=h;0<o;)l=31-un(o),p=1<<l,h|=i[l],o&=~p;return h}function rp(i,o){switch(i){case 1:case 2:case 4:return o+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return o+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ri(i,o){for(var l=i.suspendedLanes,h=i.pingedLanes,p=i.expirationTimes,_=i.pendingLanes;0<_;){var I=31-un(_),P=1<<I,x=p[I];x===-1?((P&l)===0||(P&h)!==0)&&(p[I]=rp(P,o)):x<=o&&(i.expiredLanes|=P),_&=~P}}function xn(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Ws(){var i=ra;return ra<<=1,(ra&4194240)===0&&(ra=64),i}function Di(i){for(var o=[],l=0;31>l;l++)o.push(i);return o}function Vi(i,o,l){i.pendingLanes|=o,o!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,o=31-un(o),i[o]=l}function Qe(i,o){var l=i.pendingLanes&~o;i.pendingLanes=o,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=o,i.mutableReadLanes&=o,i.entangledLanes&=o,o=i.entanglements;var h=i.eventTimes;for(i=i.expirationTimes;0<l;){var p=31-un(l),_=1<<p;o[p]=0,h[p]=-1,i[p]=-1,l&=~_}}function Oi(i,o){var l=i.entangledLanes|=o;for(i=i.entanglements;l;){var h=31-un(l),p=1<<h;p&o|i[h]&o&&(i[h]|=o),l&=~p}}var Oe=0;function Li(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var fh,sa,ph,mh,gh,nu=!1,Rr=[],$t=null,sr=null,or=null,Mi=new Map,$n=new Map,Pr=[],ip="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _h(i,o){switch(i){case"focusin":case"focusout":$t=null;break;case"dragenter":case"dragleave":sr=null;break;case"mouseover":case"mouseout":or=null;break;case"pointerover":case"pointerout":Mi.delete(o.pointerId);break;case"gotpointercapture":case"lostpointercapture":$n.delete(o.pointerId)}}function yn(i,o,l,h,p,_){return i===null||i.nativeEvent!==_?(i={blockedOn:o,domEventName:l,eventSystemFlags:h,nativeEvent:_,targetContainers:[p]},o!==null&&(o=_u(o),o!==null&&sa(o)),i):(i.eventSystemFlags|=h,o=i.targetContainers,p!==null&&o.indexOf(p)===-1&&o.push(p),i)}function sp(i,o,l,h,p){switch(o){case"focusin":return $t=yn($t,i,o,l,h,p),!0;case"dragenter":return sr=yn(sr,i,o,l,h,p),!0;case"mouseover":return or=yn(or,i,o,l,h,p),!0;case"pointerover":var _=p.pointerId;return Mi.set(_,yn(Mi.get(_)||null,i,o,l,h,p)),!0;case"gotpointercapture":return _=p.pointerId,$n.set(_,yn($n.get(_)||null,i,o,l,h,p)),!0}return!1}function yh(i){var o=Js(i.target);if(o!==null){var l=rr(o);if(l!==null){if(o=l.tag,o===13){if(o=Bs(l),o!==null){i.blockedOn=o,gh(i.priority,function(){ph(l)});return}}else if(o===3&&l.stateNode.current.memoizedState.isDehydrated){i.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}i.blockedOn=null}function ii(i){if(i.blockedOn!==null)return!1;for(var o=i.targetContainers;0<o.length;){var l=oa(i.domEventName,i.eventSystemFlags,o[0],i.nativeEvent);if(l===null){l=i.nativeEvent;var h=new l.constructor(l.type,l);Ms=h,l.target.dispatchEvent(h),Ms=null}else return o=_u(l),o!==null&&sa(o),i.blockedOn=l,!1;o.shift()}return!0}function Gs(i,o,l){ii(i)&&l.delete(o)}function vh(){nu=!1,$t!==null&&ii($t)&&($t=null),sr!==null&&ii(sr)&&(sr=null),or!==null&&ii(or)&&(or=null),Mi.forEach(Gs),$n.forEach(Gs)}function ar(i,o){i.blockedOn===o&&(i.blockedOn=null,nu||(nu=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,vh)))}function lr(i){function o(p){return ar(p,i)}if(0<Rr.length){ar(Rr[0],i);for(var l=1;l<Rr.length;l++){var h=Rr[l];h.blockedOn===i&&(h.blockedOn=null)}}for($t!==null&&ar($t,i),sr!==null&&ar(sr,i),or!==null&&ar(or,i),Mi.forEach(o),$n.forEach(o),l=0;l<Pr.length;l++)h=Pr[l],h.blockedOn===i&&(h.blockedOn=null);for(;0<Pr.length&&(l=Pr[0],l.blockedOn===null);)yh(l),l.blockedOn===null&&Pr.shift()}var si=he.ReactCurrentBatchConfig,Fi=!0;function it(i,o,l,h){var p=Oe,_=si.transition;si.transition=null;try{Oe=1,ru(i,o,l,h)}finally{Oe=p,si.transition=_}}function op(i,o,l,h){var p=Oe,_=si.transition;si.transition=null;try{Oe=4,ru(i,o,l,h)}finally{Oe=p,si.transition=_}}function ru(i,o,l,h){if(Fi){var p=oa(i,o,l,h);if(p===null)_p(i,o,h,Hs,l),_h(i,h);else if(sp(p,i,o,l,h))h.stopPropagation();else if(_h(i,h),o&4&&-1<ip.indexOf(i)){for(;p!==null;){var _=_u(p);if(_!==null&&fh(_),_=oa(i,o,l,h),_===null&&_p(i,o,h,Hs,l),_===p)break;p=_}p!==null&&h.stopPropagation()}else _p(i,o,h,null,l)}}var Hs=null;function oa(i,o,l,h){if(Hs=null,i=Qo(h),i=Js(i),i!==null)if(o=rr(i),o===null)i=null;else if(l=o.tag,l===13){if(i=Bs(o),i!==null)return i;i=null}else if(l===3){if(o.stateNode.current.memoizedState.isDehydrated)return o.tag===3?o.stateNode.containerInfo:null;i=null}else o!==i&&(i=null);return Hs=i,null}function iu(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lh()){case zs:return 1;case xi:return 4;case qn:case eu:return 16;case uh:return 536870912;default:return 16}default:return 16}}var bn=null,aa=null,vn=null;function su(){if(vn)return vn;var i,o=aa,l=o.length,h,p="value"in bn?bn.value:bn.textContent,_=p.length;for(i=0;i<l&&o[i]===p[i];i++);var I=l-i;for(h=1;h<=I&&o[l-h]===p[_-h];h++);return vn=p.slice(i,1<h?1-h:void 0)}function la(i){var o=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&o===13&&(i=13)):i=o,i===10&&(i=13),32<=i||i===13?i:0}function Cr(){return!0}function ou(){return!1}function Wt(i){function o(l,h,p,_,I){this._reactName=l,this._targetInst=p,this.type=h,this.nativeEvent=_,this.target=I,this.currentTarget=null;for(var P in i)i.hasOwnProperty(P)&&(l=i[P],this[P]=l?l(_):_[P]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Cr:ou,this.isPropagationStopped=ou,this}return N(o.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Cr)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Cr)},persist:function(){},isPersistent:Cr}),o}var ur={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ua=Wt(ur),kr=N({},ur,{view:0,detail:0}),ap=Wt(kr),ca,oi,Ui,Ks=N({},kr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Nr,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==Ui&&(Ui&&i.type==="mousemove"?(ca=i.screenX-Ui.screenX,oi=i.screenY-Ui.screenY):oi=ca=0,Ui=i),ca)},movementY:function(i){return"movementY"in i?i.movementY:oi}}),ha=Wt(Ks),au=N({},Ks,{dataTransfer:0}),wh=Wt(au),da=N({},kr,{relatedTarget:0}),fa=Wt(da),Ih=N({},ur,{animationName:0,elapsedTime:0,pseudoElement:0}),ai=Wt(Ih),Eh=N({},ur,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),Th=Wt(Eh),Sh=N({},ur,{data:0}),lu=Wt(Sh),pa={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ah={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Rh(i){var o=this.nativeEvent;return o.getModifierState?o.getModifierState(i):(i=Ah[i])?!!o[i]:!1}function Nr(){return Rh}var c=N({},kr,{key:function(i){if(i.key){var o=pa[i.key]||i.key;if(o!=="Unidentified")return o}return i.type==="keypress"?(i=la(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?cn[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Nr,charCode:function(i){return i.type==="keypress"?la(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?la(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),g=Wt(c),v=N({},Ks,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),T=Wt(v),B=N({},kr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Nr}),G=Wt(B),se=N({},ur,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ge=Wt(se),bt=N({},Ks,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),Le=Wt(bt),Mt=[9,13,27,32],Tt=d&&"CompositionEvent"in window,Wn=null;d&&"documentMode"in document&&(Wn=document.documentMode);var Dn=d&&"TextEvent"in window&&!Wn,Qs=d&&(!Tt||Wn&&8<Wn&&11>=Wn),ma=" ",Ay=!1;function Ry(i,o){switch(i){case"keyup":return Mt.indexOf(o.keyCode)!==-1;case"keydown":return o.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Py(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var ga=!1;function uP(i,o){switch(i){case"compositionend":return Py(o);case"keypress":return o.which!==32?null:(Ay=!0,ma);case"textInput":return i=o.data,i===ma&&Ay?null:i;default:return null}}function cP(i,o){if(ga)return i==="compositionend"||!Tt&&Ry(i,o)?(i=su(),vn=aa=bn=null,ga=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(o.ctrlKey||o.altKey||o.metaKey)||o.ctrlKey&&o.altKey){if(o.char&&1<o.char.length)return o.char;if(o.which)return String.fromCharCode(o.which)}return null;case"compositionend":return Qs&&o.locale!=="ko"?null:o.data;default:return null}}var hP={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cy(i){var o=i&&i.nodeName&&i.nodeName.toLowerCase();return o==="input"?!!hP[i.type]:o==="textarea"}function ky(i,o,l,h){Ar(h),o=xh(o,"onChange"),0<o.length&&(l=new ua("onChange","change",null,l,h),i.push({event:l,listeners:o}))}var uu=null,cu=null;function dP(i){Hy(i,0)}function Ph(i){var o=Ia(i);if($o(o))return i}function fP(i,o){if(i==="change")return o}var Ny=!1;if(d){var lp;if(d){var up="oninput"in document;if(!up){var xy=document.createElement("div");xy.setAttribute("oninput","return;"),up=typeof xy.oninput=="function"}lp=up}else lp=!1;Ny=lp&&(!document.documentMode||9<document.documentMode)}function by(){uu&&(uu.detachEvent("onpropertychange",Dy),cu=uu=null)}function Dy(i){if(i.propertyName==="value"&&Ph(cu)){var o=[];ky(o,cu,i,Qo(i)),Jl(dP,o)}}function pP(i,o,l){i==="focusin"?(by(),uu=o,cu=l,uu.attachEvent("onpropertychange",Dy)):i==="focusout"&&by()}function mP(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return Ph(cu)}function gP(i,o){if(i==="click")return Ph(o)}function _P(i,o){if(i==="input"||i==="change")return Ph(o)}function yP(i,o){return i===o&&(i!==0||1/i===1/o)||i!==i&&o!==o}var cr=typeof Object.is=="function"?Object.is:yP;function hu(i,o){if(cr(i,o))return!0;if(typeof i!="object"||i===null||typeof o!="object"||o===null)return!1;var l=Object.keys(i),h=Object.keys(o);if(l.length!==h.length)return!1;for(h=0;h<l.length;h++){var p=l[h];if(!f.call(o,p)||!cr(i[p],o[p]))return!1}return!0}function Vy(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function Oy(i,o){var l=Vy(i);i=0;for(var h;l;){if(l.nodeType===3){if(h=i+l.textContent.length,i<=o&&h>=o)return{node:l,offset:o-i};i=h}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Vy(l)}}function Ly(i,o){return i&&o?i===o?!0:i&&i.nodeType===3?!1:o&&o.nodeType===3?Ly(i,o.parentNode):"contains"in i?i.contains(o):i.compareDocumentPosition?!!(i.compareDocumentPosition(o)&16):!1:!1}function My(){for(var i=window,o=ki();o instanceof i.HTMLIFrameElement;){try{var l=typeof o.contentWindow.location.href=="string"}catch{l=!1}if(l)i=o.contentWindow;else break;o=ki(i.document)}return o}function cp(i){var o=i&&i.nodeName&&i.nodeName.toLowerCase();return o&&(o==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||o==="textarea"||i.contentEditable==="true")}function vP(i){var o=My(),l=i.focusedElem,h=i.selectionRange;if(o!==l&&l&&l.ownerDocument&&Ly(l.ownerDocument.documentElement,l)){if(h!==null&&cp(l)){if(o=h.start,i=h.end,i===void 0&&(i=o),"selectionStart"in l)l.selectionStart=o,l.selectionEnd=Math.min(i,l.value.length);else if(i=(o=l.ownerDocument||document)&&o.defaultView||window,i.getSelection){i=i.getSelection();var p=l.textContent.length,_=Math.min(h.start,p);h=h.end===void 0?_:Math.min(h.end,p),!i.extend&&_>h&&(p=h,h=_,_=p),p=Oy(l,_);var I=Oy(l,h);p&&I&&(i.rangeCount!==1||i.anchorNode!==p.node||i.anchorOffset!==p.offset||i.focusNode!==I.node||i.focusOffset!==I.offset)&&(o=o.createRange(),o.setStart(p.node,p.offset),i.removeAllRanges(),_>h?(i.addRange(o),i.extend(I.node,I.offset)):(o.setEnd(I.node,I.offset),i.addRange(o)))}}for(o=[],i=l;i=i.parentNode;)i.nodeType===1&&o.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<o.length;l++)i=o[l],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var wP=d&&"documentMode"in document&&11>=document.documentMode,_a=null,hp=null,du=null,dp=!1;function Fy(i,o,l){var h=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;dp||_a==null||_a!==ki(h)||(h=_a,"selectionStart"in h&&cp(h)?h={start:h.selectionStart,end:h.selectionEnd}:(h=(h.ownerDocument&&h.ownerDocument.defaultView||window).getSelection(),h={anchorNode:h.anchorNode,anchorOffset:h.anchorOffset,focusNode:h.focusNode,focusOffset:h.focusOffset}),du&&hu(du,h)||(du=h,h=xh(hp,"onSelect"),0<h.length&&(o=new ua("onSelect","select",null,o,l),i.push({event:o,listeners:h}),o.target=_a)))}function Ch(i,o){var l={};return l[i.toLowerCase()]=o.toLowerCase(),l["Webkit"+i]="webkit"+o,l["Moz"+i]="moz"+o,l}var ya={animationend:Ch("Animation","AnimationEnd"),animationiteration:Ch("Animation","AnimationIteration"),animationstart:Ch("Animation","AnimationStart"),transitionend:Ch("Transition","TransitionEnd")},fp={},Uy={};d&&(Uy=document.createElement("div").style,"AnimationEvent"in window||(delete ya.animationend.animation,delete ya.animationiteration.animation,delete ya.animationstart.animation),"TransitionEvent"in window||delete ya.transitionend.transition);function kh(i){if(fp[i])return fp[i];if(!ya[i])return i;var o=ya[i],l;for(l in o)if(o.hasOwnProperty(l)&&l in Uy)return fp[i]=o[l];return i}var jy=kh("animationend"),By=kh("animationiteration"),zy=kh("animationstart"),qy=kh("transitionend"),$y=new Map,Wy="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ji(i,o){$y.set(i,o),a(o,[i])}for(var pp=0;pp<Wy.length;pp++){var mp=Wy[pp],IP=mp.toLowerCase(),EP=mp[0].toUpperCase()+mp.slice(1);ji(IP,"on"+EP)}ji(jy,"onAnimationEnd"),ji(By,"onAnimationIteration"),ji(zy,"onAnimationStart"),ji("dblclick","onDoubleClick"),ji("focusin","onFocus"),ji("focusout","onBlur"),ji(qy,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),TP=new Set("cancel close invalid load scroll toggle".split(" ").concat(fu));function Gy(i,o,l){var h=i.type||"unknown-event";i.currentTarget=l,sh(h,o,void 0,i),i.currentTarget=null}function Hy(i,o){o=(o&4)!==0;for(var l=0;l<i.length;l++){var h=i[l],p=h.event;h=h.listeners;e:{var _=void 0;if(o)for(var I=h.length-1;0<=I;I--){var P=h[I],x=P.instance,$=P.currentTarget;if(P=P.listener,x!==_&&p.isPropagationStopped())break e;Gy(p,P,$),_=x}else for(I=0;I<h.length;I++){if(P=h[I],x=P.instance,$=P.currentTarget,P=P.listener,x!==_&&p.isPropagationStopped())break e;Gy(p,P,$),_=x}}}if(nr)throw i=Yl,nr=!1,Yl=null,i}function et(i,o){var l=o[Tp];l===void 0&&(l=o[Tp]=new Set);var h=i+"__bubble";l.has(h)||(Ky(o,i,2,!1),l.add(h))}function gp(i,o,l){var h=0;o&&(h|=4),Ky(l,i,h,o)}var Nh="_reactListening"+Math.random().toString(36).slice(2);function pu(i){if(!i[Nh]){i[Nh]=!0,n.forEach(function(l){l!=="selectionchange"&&(TP.has(l)||gp(l,!1,i),gp(l,!0,i))});var o=i.nodeType===9?i:i.ownerDocument;o===null||o[Nh]||(o[Nh]=!0,gp("selectionchange",!1,o))}}function Ky(i,o,l,h){switch(iu(o)){case 1:var p=it;break;case 4:p=op;break;default:p=ru}l=p.bind(null,o,l,i),p=void 0,!Xo||o!=="touchstart"&&o!=="touchmove"&&o!=="wheel"||(p=!0),h?p!==void 0?i.addEventListener(o,l,{capture:!0,passive:p}):i.addEventListener(o,l,!0):p!==void 0?i.addEventListener(o,l,{passive:p}):i.addEventListener(o,l,!1)}function _p(i,o,l,h,p){var _=h;if((o&1)===0&&(o&2)===0&&h!==null)e:for(;;){if(h===null)return;var I=h.tag;if(I===3||I===4){var P=h.stateNode.containerInfo;if(P===p||P.nodeType===8&&P.parentNode===p)break;if(I===4)for(I=h.return;I!==null;){var x=I.tag;if((x===3||x===4)&&(x=I.stateNode.containerInfo,x===p||x.nodeType===8&&x.parentNode===p))return;I=I.return}for(;P!==null;){if(I=Js(P),I===null)return;if(x=I.tag,x===5||x===6){h=_=I;continue e}P=P.parentNode}}h=h.return}Jl(function(){var $=_,ee=Qo(l),ne=[];e:{var X=$y.get(i);if(X!==void 0){var fe=ua,me=i;switch(i){case"keypress":if(la(l)===0)break e;case"keydown":case"keyup":fe=g;break;case"focusin":me="focus",fe=fa;break;case"focusout":me="blur",fe=fa;break;case"beforeblur":case"afterblur":fe=fa;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":fe=ha;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":fe=wh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":fe=G;break;case jy:case By:case zy:fe=ai;break;case qy:fe=Ge;break;case"scroll":fe=ap;break;case"wheel":fe=Le;break;case"copy":case"cut":case"paste":fe=Th;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":fe=T}var _e=(o&4)!==0,vt=!_e&&i==="scroll",z=_e?X!==null?X+"Capture":null:X;_e=[];for(var O=$,q;O!==null;){q=O;var ie=q.stateNode;if(q.tag===5&&ie!==null&&(q=ie,z!==null&&(ie=yt(O,z),ie!=null&&_e.push(mu(O,ie,q)))),vt)break;O=O.return}0<_e.length&&(X=new fe(X,me,null,l,ee),ne.push({event:X,listeners:_e}))}}if((o&7)===0){e:{if(X=i==="mouseover"||i==="pointerover",fe=i==="mouseout"||i==="pointerout",X&&l!==Ms&&(me=l.relatedTarget||l.fromElement)&&(Js(me)||me[li]))break e;if((fe||X)&&(X=ee.window===ee?ee:(X=ee.ownerDocument)?X.defaultView||X.parentWindow:window,fe?(me=l.relatedTarget||l.toElement,fe=$,me=me?Js(me):null,me!==null&&(vt=rr(me),me!==vt||me.tag!==5&&me.tag!==6)&&(me=null)):(fe=null,me=$),fe!==me)){if(_e=ha,ie="onMouseLeave",z="onMouseEnter",O="mouse",(i==="pointerout"||i==="pointerover")&&(_e=T,ie="onPointerLeave",z="onPointerEnter",O="pointer"),vt=fe==null?X:Ia(fe),q=me==null?X:Ia(me),X=new _e(ie,O+"leave",fe,l,ee),X.target=vt,X.relatedTarget=q,ie=null,Js(ee)===$&&(_e=new _e(z,O+"enter",me,l,ee),_e.target=q,_e.relatedTarget=vt,ie=_e),vt=ie,fe&&me)t:{for(_e=fe,z=me,O=0,q=_e;q;q=va(q))O++;for(q=0,ie=z;ie;ie=va(ie))q++;for(;0<O-q;)_e=va(_e),O--;for(;0<q-O;)z=va(z),q--;for(;O--;){if(_e===z||z!==null&&_e===z.alternate)break t;_e=va(_e),z=va(z)}_e=null}else _e=null;fe!==null&&Qy(ne,X,fe,_e,!1),me!==null&&vt!==null&&Qy(ne,vt,me,_e,!0)}}e:{if(X=$?Ia($):window,fe=X.nodeName&&X.nodeName.toLowerCase(),fe==="select"||fe==="input"&&X.type==="file")var ye=fP;else if(Cy(X))if(Ny)ye=_P;else{ye=mP;var Ee=pP}else(fe=X.nodeName)&&fe.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(ye=gP);if(ye&&(ye=ye(i,$))){ky(ne,ye,l,ee);break e}Ee&&Ee(i,X,$),i==="focusout"&&(Ee=X._wrapperState)&&Ee.controlled&&X.type==="number"&&Go(X,"number",X.value)}switch(Ee=$?Ia($):window,i){case"focusin":(Cy(Ee)||Ee.contentEditable==="true")&&(_a=Ee,hp=$,du=null);break;case"focusout":du=hp=_a=null;break;case"mousedown":dp=!0;break;case"contextmenu":case"mouseup":case"dragend":dp=!1,Fy(ne,l,ee);break;case"selectionchange":if(wP)break;case"keydown":case"keyup":Fy(ne,l,ee)}var Te;if(Tt)e:{switch(i){case"compositionstart":var Re="onCompositionStart";break e;case"compositionend":Re="onCompositionEnd";break e;case"compositionupdate":Re="onCompositionUpdate";break e}Re=void 0}else ga?Ry(i,l)&&(Re="onCompositionEnd"):i==="keydown"&&l.keyCode===229&&(Re="onCompositionStart");Re&&(Qs&&l.locale!=="ko"&&(ga||Re!=="onCompositionStart"?Re==="onCompositionEnd"&&ga&&(Te=su()):(bn=ee,aa="value"in bn?bn.value:bn.textContent,ga=!0)),Ee=xh($,Re),0<Ee.length&&(Re=new lu(Re,i,null,l,ee),ne.push({event:Re,listeners:Ee}),Te?Re.data=Te:(Te=Py(l),Te!==null&&(Re.data=Te)))),(Te=Dn?uP(i,l):cP(i,l))&&($=xh($,"onBeforeInput"),0<$.length&&(ee=new lu("onBeforeInput","beforeinput",null,l,ee),ne.push({event:ee,listeners:$}),ee.data=Te))}Hy(ne,o)})}function mu(i,o,l){return{instance:i,listener:o,currentTarget:l}}function xh(i,o){for(var l=o+"Capture",h=[];i!==null;){var p=i,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=yt(i,l),_!=null&&h.unshift(mu(i,_,p)),_=yt(i,o),_!=null&&h.push(mu(i,_,p))),i=i.return}return h}function va(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Qy(i,o,l,h,p){for(var _=o._reactName,I=[];l!==null&&l!==h;){var P=l,x=P.alternate,$=P.stateNode;if(x!==null&&x===h)break;P.tag===5&&$!==null&&(P=$,p?(x=yt(l,_),x!=null&&I.unshift(mu(l,x,P))):p||(x=yt(l,_),x!=null&&I.push(mu(l,x,P)))),l=l.return}I.length!==0&&i.push({event:o,listeners:I})}var SP=/\r\n?/g,AP=/\u0000|\uFFFD/g;function Jy(i){return(typeof i=="string"?i:""+i).replace(SP,`
`).replace(AP,"")}function bh(i,o,l){if(o=Jy(o),Jy(i)!==o&&l)throw Error(t(425))}function Dh(){}var yp=null,vp=null;function wp(i,o){return i==="textarea"||i==="noscript"||typeof o.children=="string"||typeof o.children=="number"||typeof o.dangerouslySetInnerHTML=="object"&&o.dangerouslySetInnerHTML!==null&&o.dangerouslySetInnerHTML.__html!=null}var Ip=typeof setTimeout=="function"?setTimeout:void 0,RP=typeof clearTimeout=="function"?clearTimeout:void 0,Yy=typeof Promise=="function"?Promise:void 0,PP=typeof queueMicrotask=="function"?queueMicrotask:typeof Yy<"u"?function(i){return Yy.resolve(null).then(i).catch(CP)}:Ip;function CP(i){setTimeout(function(){throw i})}function Ep(i,o){var l=o,h=0;do{var p=l.nextSibling;if(i.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(h===0){i.removeChild(p),lr(o);return}h--}else l!=="$"&&l!=="$?"&&l!=="$!"||h++;l=p}while(l);lr(o)}function Bi(i){for(;i!=null;i=i.nextSibling){var o=i.nodeType;if(o===1||o===3)break;if(o===8){if(o=i.data,o==="$"||o==="$!"||o==="$?")break;if(o==="/$")return null}}return i}function Xy(i){i=i.previousSibling;for(var o=0;i;){if(i.nodeType===8){var l=i.data;if(l==="$"||l==="$!"||l==="$?"){if(o===0)return i;o--}else l==="/$"&&o++}i=i.previousSibling}return null}var wa=Math.random().toString(36).slice(2),xr="__reactFiber$"+wa,gu="__reactProps$"+wa,li="__reactContainer$"+wa,Tp="__reactEvents$"+wa,kP="__reactListeners$"+wa,NP="__reactHandles$"+wa;function Js(i){var o=i[xr];if(o)return o;for(var l=i.parentNode;l;){if(o=l[li]||l[xr]){if(l=o.alternate,o.child!==null||l!==null&&l.child!==null)for(i=Xy(i);i!==null;){if(l=i[xr])return l;i=Xy(i)}return o}i=l,l=i.parentNode}return null}function _u(i){return i=i[xr]||i[li],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Ia(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function Vh(i){return i[gu]||null}var Sp=[],Ea=-1;function zi(i){return{current:i}}function tt(i){0>Ea||(i.current=Sp[Ea],Sp[Ea]=null,Ea--)}function Ye(i,o){Ea++,Sp[Ea]=i.current,i.current=o}var qi={},Zt=zi(qi),wn=zi(!1),Ys=qi;function Ta(i,o){var l=i.type.contextTypes;if(!l)return qi;var h=i.stateNode;if(h&&h.__reactInternalMemoizedUnmaskedChildContext===o)return h.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in l)p[_]=o[_];return h&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=o,i.__reactInternalMemoizedMaskedChildContext=p),p}function In(i){return i=i.childContextTypes,i!=null}function Oh(){tt(wn),tt(Zt)}function Zy(i,o,l){if(Zt.current!==qi)throw Error(t(168));Ye(Zt,o),Ye(wn,l)}function ev(i,o,l){var h=i.stateNode;if(o=o.childContextTypes,typeof h.getChildContext!="function")return l;h=h.getChildContext();for(var p in h)if(!(p in o))throw Error(t(108,Be(i)||"Unknown",p));return N({},l,h)}function Lh(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||qi,Ys=Zt.current,Ye(Zt,i),Ye(wn,wn.current),!0}function tv(i,o,l){var h=i.stateNode;if(!h)throw Error(t(169));l?(i=ev(i,o,Ys),h.__reactInternalMemoizedMergedChildContext=i,tt(wn),tt(Zt),Ye(Zt,i)):tt(wn),Ye(wn,l)}var ui=null,Mh=!1,Ap=!1;function nv(i){ui===null?ui=[i]:ui.push(i)}function xP(i){Mh=!0,nv(i)}function $i(){if(!Ap&&ui!==null){Ap=!0;var i=0,o=Oe;try{var l=ui;for(Oe=1;i<l.length;i++){var h=l[i];do h=h(!0);while(h!==null)}ui=null,Mh=!1}catch(p){throw ui!==null&&(ui=ui.slice(i+1)),na(zs,$i),p}finally{Oe=o,Ap=!1}}return null}var Sa=[],Aa=0,Fh=null,Uh=0,Gn=[],Hn=0,Xs=null,ci=1,hi="";function Zs(i,o){Sa[Aa++]=Uh,Sa[Aa++]=Fh,Fh=i,Uh=o}function rv(i,o,l){Gn[Hn++]=ci,Gn[Hn++]=hi,Gn[Hn++]=Xs,Xs=i;var h=ci;i=hi;var p=32-un(h)-1;h&=~(1<<p),l+=1;var _=32-un(o)+p;if(30<_){var I=p-p%5;_=(h&(1<<I)-1).toString(32),h>>=I,p-=I,ci=1<<32-un(o)+p|l<<p|h,hi=_+i}else ci=1<<_|l<<p|h,hi=i}function Rp(i){i.return!==null&&(Zs(i,1),rv(i,1,0))}function Pp(i){for(;i===Fh;)Fh=Sa[--Aa],Sa[Aa]=null,Uh=Sa[--Aa],Sa[Aa]=null;for(;i===Xs;)Xs=Gn[--Hn],Gn[Hn]=null,hi=Gn[--Hn],Gn[Hn]=null,ci=Gn[--Hn],Gn[Hn]=null}var Vn=null,On=null,st=!1,hr=null;function iv(i,o){var l=Yn(5,null,null,0);l.elementType="DELETED",l.stateNode=o,l.return=i,o=i.deletions,o===null?(i.deletions=[l],i.flags|=16):o.push(l)}function sv(i,o){switch(i.tag){case 5:var l=i.type;return o=o.nodeType!==1||l.toLowerCase()!==o.nodeName.toLowerCase()?null:o,o!==null?(i.stateNode=o,Vn=i,On=Bi(o.firstChild),!0):!1;case 6:return o=i.pendingProps===""||o.nodeType!==3?null:o,o!==null?(i.stateNode=o,Vn=i,On=null,!0):!1;case 13:return o=o.nodeType!==8?null:o,o!==null?(l=Xs!==null?{id:ci,overflow:hi}:null,i.memoizedState={dehydrated:o,treeContext:l,retryLane:1073741824},l=Yn(18,null,null,0),l.stateNode=o,l.return=i,i.child=l,Vn=i,On=null,!0):!1;default:return!1}}function Cp(i){return(i.mode&1)!==0&&(i.flags&128)===0}function kp(i){if(st){var o=On;if(o){var l=o;if(!sv(i,o)){if(Cp(i))throw Error(t(418));o=Bi(l.nextSibling);var h=Vn;o&&sv(i,o)?iv(h,l):(i.flags=i.flags&-4097|2,st=!1,Vn=i)}}else{if(Cp(i))throw Error(t(418));i.flags=i.flags&-4097|2,st=!1,Vn=i}}}function ov(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Vn=i}function jh(i){if(i!==Vn)return!1;if(!st)return ov(i),st=!0,!1;var o;if((o=i.tag!==3)&&!(o=i.tag!==5)&&(o=i.type,o=o!=="head"&&o!=="body"&&!wp(i.type,i.memoizedProps)),o&&(o=On)){if(Cp(i))throw av(),Error(t(418));for(;o;)iv(i,o),o=Bi(o.nextSibling)}if(ov(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,o=0;i;){if(i.nodeType===8){var l=i.data;if(l==="/$"){if(o===0){On=Bi(i.nextSibling);break e}o--}else l!=="$"&&l!=="$!"&&l!=="$?"||o++}i=i.nextSibling}On=null}}else On=Vn?Bi(i.stateNode.nextSibling):null;return!0}function av(){for(var i=On;i;)i=Bi(i.nextSibling)}function Ra(){On=Vn=null,st=!1}function Np(i){hr===null?hr=[i]:hr.push(i)}var bP=he.ReactCurrentBatchConfig;function dr(i,o){if(i&&i.defaultProps){o=N({},o),i=i.defaultProps;for(var l in i)o[l]===void 0&&(o[l]=i[l]);return o}return o}var Bh=zi(null),zh=null,Pa=null,xp=null;function bp(){xp=Pa=zh=null}function Dp(i){var o=Bh.current;tt(Bh),i._currentValue=o}function Vp(i,o,l){for(;i!==null;){var h=i.alternate;if((i.childLanes&o)!==o?(i.childLanes|=o,h!==null&&(h.childLanes|=o)):h!==null&&(h.childLanes&o)!==o&&(h.childLanes|=o),i===l)break;i=i.return}}function Ca(i,o){zh=i,xp=Pa=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&o)!==0&&(En=!0),i.firstContext=null)}function Kn(i){var o=i._currentValue;if(xp!==i)if(i={context:i,memoizedValue:o,next:null},Pa===null){if(zh===null)throw Error(t(308));Pa=i,zh.dependencies={lanes:0,firstContext:i}}else Pa=Pa.next=i;return o}var eo=null;function Op(i){eo===null?eo=[i]:eo.push(i)}function lv(i,o,l,h){var p=o.interleaved;return p===null?(l.next=l,Op(o)):(l.next=p.next,p.next=l),o.interleaved=l,di(i,h)}function di(i,o){i.lanes|=o;var l=i.alternate;for(l!==null&&(l.lanes|=o),l=i,i=i.return;i!==null;)i.childLanes|=o,l=i.alternate,l!==null&&(l.childLanes|=o),l=i,i=i.return;return l.tag===3?l.stateNode:null}var Wi=!1;function Lp(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function uv(i,o){i=i.updateQueue,o.updateQueue===i&&(o.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function fi(i,o){return{eventTime:i,lane:o,tag:0,payload:null,callback:null,next:null}}function Gi(i,o,l){var h=i.updateQueue;if(h===null)return null;if(h=h.shared,(Ue&2)!==0){var p=h.pending;return p===null?o.next=o:(o.next=p.next,p.next=o),h.pending=o,di(i,l)}return p=h.interleaved,p===null?(o.next=o,Op(h)):(o.next=p.next,p.next=o),h.interleaved=o,di(i,l)}function qh(i,o,l){if(o=o.updateQueue,o!==null&&(o=o.shared,(l&4194240)!==0)){var h=o.lanes;h&=i.pendingLanes,l|=h,o.lanes=l,Oi(i,l)}}function cv(i,o){var l=i.updateQueue,h=i.alternate;if(h!==null&&(h=h.updateQueue,l===h)){var p=null,_=null;if(l=l.firstBaseUpdate,l!==null){do{var I={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};_===null?p=_=I:_=_.next=I,l=l.next}while(l!==null);_===null?p=_=o:_=_.next=o}else p=_=o;l={baseState:h.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:h.shared,effects:h.effects},i.updateQueue=l;return}i=l.lastBaseUpdate,i===null?l.firstBaseUpdate=o:i.next=o,l.lastBaseUpdate=o}function $h(i,o,l,h){var p=i.updateQueue;Wi=!1;var _=p.firstBaseUpdate,I=p.lastBaseUpdate,P=p.shared.pending;if(P!==null){p.shared.pending=null;var x=P,$=x.next;x.next=null,I===null?_=$:I.next=$,I=x;var ee=i.alternate;ee!==null&&(ee=ee.updateQueue,P=ee.lastBaseUpdate,P!==I&&(P===null?ee.firstBaseUpdate=$:P.next=$,ee.lastBaseUpdate=x))}if(_!==null){var ne=p.baseState;I=0,ee=$=x=null,P=_;do{var X=P.lane,fe=P.eventTime;if((h&X)===X){ee!==null&&(ee=ee.next={eventTime:fe,lane:0,tag:P.tag,payload:P.payload,callback:P.callback,next:null});e:{var me=i,_e=P;switch(X=o,fe=l,_e.tag){case 1:if(me=_e.payload,typeof me=="function"){ne=me.call(fe,ne,X);break e}ne=me;break e;case 3:me.flags=me.flags&-65537|128;case 0:if(me=_e.payload,X=typeof me=="function"?me.call(fe,ne,X):me,X==null)break e;ne=N({},ne,X);break e;case 2:Wi=!0}}P.callback!==null&&P.lane!==0&&(i.flags|=64,X=p.effects,X===null?p.effects=[P]:X.push(P))}else fe={eventTime:fe,lane:X,tag:P.tag,payload:P.payload,callback:P.callback,next:null},ee===null?($=ee=fe,x=ne):ee=ee.next=fe,I|=X;if(P=P.next,P===null){if(P=p.shared.pending,P===null)break;X=P,P=X.next,X.next=null,p.lastBaseUpdate=X,p.shared.pending=null}}while(!0);if(ee===null&&(x=ne),p.baseState=x,p.firstBaseUpdate=$,p.lastBaseUpdate=ee,o=p.shared.interleaved,o!==null){p=o;do I|=p.lane,p=p.next;while(p!==o)}else _===null&&(p.shared.lanes=0);ro|=I,i.lanes=I,i.memoizedState=ne}}function hv(i,o,l){if(i=o.effects,o.effects=null,i!==null)for(o=0;o<i.length;o++){var h=i[o],p=h.callback;if(p!==null){if(h.callback=null,h=l,typeof p!="function")throw Error(t(191,p));p.call(h)}}}var dv=new r.Component().refs;function Mp(i,o,l,h){o=i.memoizedState,l=l(h,o),l=l==null?o:N({},o,l),i.memoizedState=l,i.lanes===0&&(i.updateQueue.baseState=l)}var Wh={isMounted:function(i){return(i=i._reactInternals)?rr(i)===i:!1},enqueueSetState:function(i,o,l){i=i._reactInternals;var h=dn(),p=Ji(i),_=fi(h,p);_.payload=o,l!=null&&(_.callback=l),o=Gi(i,_,p),o!==null&&(mr(o,i,p,h),qh(o,i,p))},enqueueReplaceState:function(i,o,l){i=i._reactInternals;var h=dn(),p=Ji(i),_=fi(h,p);_.tag=1,_.payload=o,l!=null&&(_.callback=l),o=Gi(i,_,p),o!==null&&(mr(o,i,p,h),qh(o,i,p))},enqueueForceUpdate:function(i,o){i=i._reactInternals;var l=dn(),h=Ji(i),p=fi(l,h);p.tag=2,o!=null&&(p.callback=o),o=Gi(i,p,h),o!==null&&(mr(o,i,h,l),qh(o,i,h))}};function fv(i,o,l,h,p,_,I){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(h,_,I):o.prototype&&o.prototype.isPureReactComponent?!hu(l,h)||!hu(p,_):!0}function pv(i,o,l){var h=!1,p=qi,_=o.contextType;return typeof _=="object"&&_!==null?_=Kn(_):(p=In(o)?Ys:Zt.current,h=o.contextTypes,_=(h=h!=null)?Ta(i,p):qi),o=new o(l,_),i.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Wh,i.stateNode=o,o._reactInternals=i,h&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=p,i.__reactInternalMemoizedMaskedChildContext=_),o}function mv(i,o,l,h){i=o.state,typeof o.componentWillReceiveProps=="function"&&o.componentWillReceiveProps(l,h),typeof o.UNSAFE_componentWillReceiveProps=="function"&&o.UNSAFE_componentWillReceiveProps(l,h),o.state!==i&&Wh.enqueueReplaceState(o,o.state,null)}function Fp(i,o,l,h){var p=i.stateNode;p.props=l,p.state=i.memoizedState,p.refs=dv,Lp(i);var _=o.contextType;typeof _=="object"&&_!==null?p.context=Kn(_):(_=In(o)?Ys:Zt.current,p.context=Ta(i,_)),p.state=i.memoizedState,_=o.getDerivedStateFromProps,typeof _=="function"&&(Mp(i,o,_,l),p.state=i.memoizedState),typeof o.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(o=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),o!==p.state&&Wh.enqueueReplaceState(p,p.state,null),$h(i,l,p,h),p.state=i.memoizedState),typeof p.componentDidMount=="function"&&(i.flags|=4194308)}function yu(i,o,l){if(i=l.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var h=l.stateNode}if(!h)throw Error(t(147,i));var p=h,_=""+i;return o!==null&&o.ref!==null&&typeof o.ref=="function"&&o.ref._stringRef===_?o.ref:(o=function(I){var P=p.refs;P===dv&&(P=p.refs={}),I===null?delete P[_]:P[_]=I},o._stringRef=_,o)}if(typeof i!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,i))}return i}function Gh(i,o){throw i=Object.prototype.toString.call(o),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(o).join(", ")+"}":i))}function gv(i){var o=i._init;return o(i._payload)}function _v(i){function o(z,O){if(i){var q=z.deletions;q===null?(z.deletions=[O],z.flags|=16):q.push(O)}}function l(z,O){if(!i)return null;for(;O!==null;)o(z,O),O=O.sibling;return null}function h(z,O){for(z=new Map;O!==null;)O.key!==null?z.set(O.key,O):z.set(O.index,O),O=O.sibling;return z}function p(z,O){return z=Xi(z,O),z.index=0,z.sibling=null,z}function _(z,O,q){return z.index=q,i?(q=z.alternate,q!==null?(q=q.index,q<O?(z.flags|=2,O):q):(z.flags|=2,O)):(z.flags|=1048576,O)}function I(z){return i&&z.alternate===null&&(z.flags|=2),z}function P(z,O,q,ie){return O===null||O.tag!==6?(O=Im(q,z.mode,ie),O.return=z,O):(O=p(O,q),O.return=z,O)}function x(z,O,q,ie){var ye=q.type;return ye===b?ee(z,O,q.props.children,ie,q.key):O!==null&&(O.elementType===ye||typeof ye=="object"&&ye!==null&&ye.$$typeof===kt&&gv(ye)===O.type)?(ie=p(O,q.props),ie.ref=yu(z,O,q),ie.return=z,ie):(ie=hd(q.type,q.key,q.props,null,z.mode,ie),ie.ref=yu(z,O,q),ie.return=z,ie)}function $(z,O,q,ie){return O===null||O.tag!==4||O.stateNode.containerInfo!==q.containerInfo||O.stateNode.implementation!==q.implementation?(O=Em(q,z.mode,ie),O.return=z,O):(O=p(O,q.children||[]),O.return=z,O)}function ee(z,O,q,ie,ye){return O===null||O.tag!==7?(O=ao(q,z.mode,ie,ye),O.return=z,O):(O=p(O,q),O.return=z,O)}function ne(z,O,q){if(typeof O=="string"&&O!==""||typeof O=="number")return O=Im(""+O,z.mode,q),O.return=z,O;if(typeof O=="object"&&O!==null){switch(O.$$typeof){case Ae:return q=hd(O.type,O.key,O.props,null,z.mode,q),q.ref=yu(z,null,O),q.return=z,q;case we:return O=Em(O,z.mode,q),O.return=z,O;case kt:var ie=O._init;return ne(z,ie(O._payload),q)}if(Zr(O)||ae(O))return O=ao(O,z.mode,q,null),O.return=z,O;Gh(z,O)}return null}function X(z,O,q,ie){var ye=O!==null?O.key:null;if(typeof q=="string"&&q!==""||typeof q=="number")return ye!==null?null:P(z,O,""+q,ie);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case Ae:return q.key===ye?x(z,O,q,ie):null;case we:return q.key===ye?$(z,O,q,ie):null;case kt:return ye=q._init,X(z,O,ye(q._payload),ie)}if(Zr(q)||ae(q))return ye!==null?null:ee(z,O,q,ie,null);Gh(z,q)}return null}function fe(z,O,q,ie,ye){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return z=z.get(q)||null,P(O,z,""+ie,ye);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case Ae:return z=z.get(ie.key===null?q:ie.key)||null,x(O,z,ie,ye);case we:return z=z.get(ie.key===null?q:ie.key)||null,$(O,z,ie,ye);case kt:var Ee=ie._init;return fe(z,O,q,Ee(ie._payload),ye)}if(Zr(ie)||ae(ie))return z=z.get(q)||null,ee(O,z,ie,ye,null);Gh(O,ie)}return null}function me(z,O,q,ie){for(var ye=null,Ee=null,Te=O,Re=O=0,jt=null;Te!==null&&Re<q.length;Re++){Te.index>Re?(jt=Te,Te=null):jt=Te.sibling;var qe=X(z,Te,q[Re],ie);if(qe===null){Te===null&&(Te=jt);break}i&&Te&&qe.alternate===null&&o(z,Te),O=_(qe,O,Re),Ee===null?ye=qe:Ee.sibling=qe,Ee=qe,Te=jt}if(Re===q.length)return l(z,Te),st&&Zs(z,Re),ye;if(Te===null){for(;Re<q.length;Re++)Te=ne(z,q[Re],ie),Te!==null&&(O=_(Te,O,Re),Ee===null?ye=Te:Ee.sibling=Te,Ee=Te);return st&&Zs(z,Re),ye}for(Te=h(z,Te);Re<q.length;Re++)jt=fe(Te,z,Re,q[Re],ie),jt!==null&&(i&&jt.alternate!==null&&Te.delete(jt.key===null?Re:jt.key),O=_(jt,O,Re),Ee===null?ye=jt:Ee.sibling=jt,Ee=jt);return i&&Te.forEach(function(Zi){return o(z,Zi)}),st&&Zs(z,Re),ye}function _e(z,O,q,ie){var ye=ae(q);if(typeof ye!="function")throw Error(t(150));if(q=ye.call(q),q==null)throw Error(t(151));for(var Ee=ye=null,Te=O,Re=O=0,jt=null,qe=q.next();Te!==null&&!qe.done;Re++,qe=q.next()){Te.index>Re?(jt=Te,Te=null):jt=Te.sibling;var Zi=X(z,Te,qe.value,ie);if(Zi===null){Te===null&&(Te=jt);break}i&&Te&&Zi.alternate===null&&o(z,Te),O=_(Zi,O,Re),Ee===null?ye=Zi:Ee.sibling=Zi,Ee=Zi,Te=jt}if(qe.done)return l(z,Te),st&&Zs(z,Re),ye;if(Te===null){for(;!qe.done;Re++,qe=q.next())qe=ne(z,qe.value,ie),qe!==null&&(O=_(qe,O,Re),Ee===null?ye=qe:Ee.sibling=qe,Ee=qe);return st&&Zs(z,Re),ye}for(Te=h(z,Te);!qe.done;Re++,qe=q.next())qe=fe(Te,z,Re,qe.value,ie),qe!==null&&(i&&qe.alternate!==null&&Te.delete(qe.key===null?Re:qe.key),O=_(qe,O,Re),Ee===null?ye=qe:Ee.sibling=qe,Ee=qe);return i&&Te.forEach(function(h0){return o(z,h0)}),st&&Zs(z,Re),ye}function vt(z,O,q,ie){if(typeof q=="object"&&q!==null&&q.type===b&&q.key===null&&(q=q.props.children),typeof q=="object"&&q!==null){switch(q.$$typeof){case Ae:e:{for(var ye=q.key,Ee=O;Ee!==null;){if(Ee.key===ye){if(ye=q.type,ye===b){if(Ee.tag===7){l(z,Ee.sibling),O=p(Ee,q.props.children),O.return=z,z=O;break e}}else if(Ee.elementType===ye||typeof ye=="object"&&ye!==null&&ye.$$typeof===kt&&gv(ye)===Ee.type){l(z,Ee.sibling),O=p(Ee,q.props),O.ref=yu(z,Ee,q),O.return=z,z=O;break e}l(z,Ee);break}else o(z,Ee);Ee=Ee.sibling}q.type===b?(O=ao(q.props.children,z.mode,ie,q.key),O.return=z,z=O):(ie=hd(q.type,q.key,q.props,null,z.mode,ie),ie.ref=yu(z,O,q),ie.return=z,z=ie)}return I(z);case we:e:{for(Ee=q.key;O!==null;){if(O.key===Ee)if(O.tag===4&&O.stateNode.containerInfo===q.containerInfo&&O.stateNode.implementation===q.implementation){l(z,O.sibling),O=p(O,q.children||[]),O.return=z,z=O;break e}else{l(z,O);break}else o(z,O);O=O.sibling}O=Em(q,z.mode,ie),O.return=z,z=O}return I(z);case kt:return Ee=q._init,vt(z,O,Ee(q._payload),ie)}if(Zr(q))return me(z,O,q,ie);if(ae(q))return _e(z,O,q,ie);Gh(z,q)}return typeof q=="string"&&q!==""||typeof q=="number"?(q=""+q,O!==null&&O.tag===6?(l(z,O.sibling),O=p(O,q),O.return=z,z=O):(l(z,O),O=Im(q,z.mode,ie),O.return=z,z=O),I(z)):l(z,O)}return vt}var ka=_v(!0),yv=_v(!1),vu={},br=zi(vu),wu=zi(vu),Iu=zi(vu);function to(i){if(i===vu)throw Error(t(174));return i}function Up(i,o){switch(Ye(Iu,o),Ye(wu,i),Ye(br,vu),i=o.nodeType,i){case 9:case 11:o=(o=o.documentElement)?o.namespaceURI:xt(null,"");break;default:i=i===8?o.parentNode:o,o=i.namespaceURI||null,i=i.tagName,o=xt(o,i)}tt(br),Ye(br,o)}function Na(){tt(br),tt(wu),tt(Iu)}function vv(i){to(Iu.current);var o=to(br.current),l=xt(o,i.type);o!==l&&(Ye(wu,i),Ye(br,l))}function jp(i){wu.current===i&&(tt(br),tt(wu))}var ct=zi(0);function Hh(i){for(var o=i;o!==null;){if(o.tag===13){var l=o.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return o}else if(o.tag===19&&o.memoizedProps.revealOrder!==void 0){if((o.flags&128)!==0)return o}else if(o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return null;o=o.return}o.sibling.return=o.return,o=o.sibling}return null}var Bp=[];function zp(){for(var i=0;i<Bp.length;i++)Bp[i]._workInProgressVersionPrimary=null;Bp.length=0}var Kh=he.ReactCurrentDispatcher,qp=he.ReactCurrentBatchConfig,no=0,ht=null,Dt=null,Ft=null,Qh=!1,Eu=!1,Tu=0,DP=0;function en(){throw Error(t(321))}function $p(i,o){if(o===null)return!1;for(var l=0;l<o.length&&l<i.length;l++)if(!cr(i[l],o[l]))return!1;return!0}function Wp(i,o,l,h,p,_){if(no=_,ht=o,o.memoizedState=null,o.updateQueue=null,o.lanes=0,Kh.current=i===null||i.memoizedState===null?MP:FP,i=l(h,p),Eu){_=0;do{if(Eu=!1,Tu=0,25<=_)throw Error(t(301));_+=1,Ft=Dt=null,o.updateQueue=null,Kh.current=UP,i=l(h,p)}while(Eu)}if(Kh.current=Xh,o=Dt!==null&&Dt.next!==null,no=0,Ft=Dt=ht=null,Qh=!1,o)throw Error(t(300));return i}function Gp(){var i=Tu!==0;return Tu=0,i}function Dr(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ft===null?ht.memoizedState=Ft=i:Ft=Ft.next=i,Ft}function Qn(){if(Dt===null){var i=ht.alternate;i=i!==null?i.memoizedState:null}else i=Dt.next;var o=Ft===null?ht.memoizedState:Ft.next;if(o!==null)Ft=o,Dt=i;else{if(i===null)throw Error(t(310));Dt=i,i={memoizedState:Dt.memoizedState,baseState:Dt.baseState,baseQueue:Dt.baseQueue,queue:Dt.queue,next:null},Ft===null?ht.memoizedState=Ft=i:Ft=Ft.next=i}return Ft}function Su(i,o){return typeof o=="function"?o(i):o}function Hp(i){var o=Qn(),l=o.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var h=Dt,p=h.baseQueue,_=l.pending;if(_!==null){if(p!==null){var I=p.next;p.next=_.next,_.next=I}h.baseQueue=p=_,l.pending=null}if(p!==null){_=p.next,h=h.baseState;var P=I=null,x=null,$=_;do{var ee=$.lane;if((no&ee)===ee)x!==null&&(x=x.next={lane:0,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),h=$.hasEagerState?$.eagerState:i(h,$.action);else{var ne={lane:ee,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null};x===null?(P=x=ne,I=h):x=x.next=ne,ht.lanes|=ee,ro|=ee}$=$.next}while($!==null&&$!==_);x===null?I=h:x.next=P,cr(h,o.memoizedState)||(En=!0),o.memoizedState=h,o.baseState=I,o.baseQueue=x,l.lastRenderedState=h}if(i=l.interleaved,i!==null){p=i;do _=p.lane,ht.lanes|=_,ro|=_,p=p.next;while(p!==i)}else p===null&&(l.lanes=0);return[o.memoizedState,l.dispatch]}function Kp(i){var o=Qn(),l=o.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var h=l.dispatch,p=l.pending,_=o.memoizedState;if(p!==null){l.pending=null;var I=p=p.next;do _=i(_,I.action),I=I.next;while(I!==p);cr(_,o.memoizedState)||(En=!0),o.memoizedState=_,o.baseQueue===null&&(o.baseState=_),l.lastRenderedState=_}return[_,h]}function wv(){}function Iv(i,o){var l=ht,h=Qn(),p=o(),_=!cr(h.memoizedState,p);if(_&&(h.memoizedState=p,En=!0),h=h.queue,Qp(Sv.bind(null,l,h,i),[i]),h.getSnapshot!==o||_||Ft!==null&&Ft.memoizedState.tag&1){if(l.flags|=2048,Au(9,Tv.bind(null,l,h,p,o),void 0,null),Ut===null)throw Error(t(349));(no&30)!==0||Ev(l,o,p)}return p}function Ev(i,o,l){i.flags|=16384,i={getSnapshot:o,value:l},o=ht.updateQueue,o===null?(o={lastEffect:null,stores:null},ht.updateQueue=o,o.stores=[i]):(l=o.stores,l===null?o.stores=[i]:l.push(i))}function Tv(i,o,l,h){o.value=l,o.getSnapshot=h,Av(o)&&Rv(i)}function Sv(i,o,l){return l(function(){Av(o)&&Rv(i)})}function Av(i){var o=i.getSnapshot;i=i.value;try{var l=o();return!cr(i,l)}catch{return!0}}function Rv(i){var o=di(i,1);o!==null&&mr(o,i,1,-1)}function Pv(i){var o=Dr();return typeof i=="function"&&(i=i()),o.memoizedState=o.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Su,lastRenderedState:i},o.queue=i,i=i.dispatch=LP.bind(null,ht,i),[o.memoizedState,i]}function Au(i,o,l,h){return i={tag:i,create:o,destroy:l,deps:h,next:null},o=ht.updateQueue,o===null?(o={lastEffect:null,stores:null},ht.updateQueue=o,o.lastEffect=i.next=i):(l=o.lastEffect,l===null?o.lastEffect=i.next=i:(h=l.next,l.next=i,i.next=h,o.lastEffect=i)),i}function Cv(){return Qn().memoizedState}function Jh(i,o,l,h){var p=Dr();ht.flags|=i,p.memoizedState=Au(1|o,l,void 0,h===void 0?null:h)}function Yh(i,o,l,h){var p=Qn();h=h===void 0?null:h;var _=void 0;if(Dt!==null){var I=Dt.memoizedState;if(_=I.destroy,h!==null&&$p(h,I.deps)){p.memoizedState=Au(o,l,_,h);return}}ht.flags|=i,p.memoizedState=Au(1|o,l,_,h)}function kv(i,o){return Jh(8390656,8,i,o)}function Qp(i,o){return Yh(2048,8,i,o)}function Nv(i,o){return Yh(4,2,i,o)}function xv(i,o){return Yh(4,4,i,o)}function bv(i,o){if(typeof o=="function")return i=i(),o(i),function(){o(null)};if(o!=null)return i=i(),o.current=i,function(){o.current=null}}function Dv(i,o,l){return l=l!=null?l.concat([i]):null,Yh(4,4,bv.bind(null,o,i),l)}function Jp(){}function Vv(i,o){var l=Qn();o=o===void 0?null:o;var h=l.memoizedState;return h!==null&&o!==null&&$p(o,h[1])?h[0]:(l.memoizedState=[i,o],i)}function Ov(i,o){var l=Qn();o=o===void 0?null:o;var h=l.memoizedState;return h!==null&&o!==null&&$p(o,h[1])?h[0]:(i=i(),l.memoizedState=[i,o],i)}function Lv(i,o,l){return(no&21)===0?(i.baseState&&(i.baseState=!1,En=!0),i.memoizedState=l):(cr(l,o)||(l=Ws(),ht.lanes|=l,ro|=l,i.baseState=!0),o)}function VP(i,o){var l=Oe;Oe=l!==0&&4>l?l:4,i(!0);var h=qp.transition;qp.transition={};try{i(!1),o()}finally{Oe=l,qp.transition=h}}function Mv(){return Qn().memoizedState}function OP(i,o,l){var h=Ji(i);if(l={lane:h,action:l,hasEagerState:!1,eagerState:null,next:null},Fv(i))Uv(o,l);else if(l=lv(i,o,l,h),l!==null){var p=dn();mr(l,i,h,p),jv(l,o,h)}}function LP(i,o,l){var h=Ji(i),p={lane:h,action:l,hasEagerState:!1,eagerState:null,next:null};if(Fv(i))Uv(o,p);else{var _=i.alternate;if(i.lanes===0&&(_===null||_.lanes===0)&&(_=o.lastRenderedReducer,_!==null))try{var I=o.lastRenderedState,P=_(I,l);if(p.hasEagerState=!0,p.eagerState=P,cr(P,I)){var x=o.interleaved;x===null?(p.next=p,Op(o)):(p.next=x.next,x.next=p),o.interleaved=p;return}}catch{}finally{}l=lv(i,o,p,h),l!==null&&(p=dn(),mr(l,i,h,p),jv(l,o,h))}}function Fv(i){var o=i.alternate;return i===ht||o!==null&&o===ht}function Uv(i,o){Eu=Qh=!0;var l=i.pending;l===null?o.next=o:(o.next=l.next,l.next=o),i.pending=o}function jv(i,o,l){if((l&4194240)!==0){var h=o.lanes;h&=i.pendingLanes,l|=h,o.lanes=l,Oi(i,l)}}var Xh={readContext:Kn,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useInsertionEffect:en,useLayoutEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useMutableSource:en,useSyncExternalStore:en,useId:en,unstable_isNewReconciler:!1},MP={readContext:Kn,useCallback:function(i,o){return Dr().memoizedState=[i,o===void 0?null:o],i},useContext:Kn,useEffect:kv,useImperativeHandle:function(i,o,l){return l=l!=null?l.concat([i]):null,Jh(4194308,4,bv.bind(null,o,i),l)},useLayoutEffect:function(i,o){return Jh(4194308,4,i,o)},useInsertionEffect:function(i,o){return Jh(4,2,i,o)},useMemo:function(i,o){var l=Dr();return o=o===void 0?null:o,i=i(),l.memoizedState=[i,o],i},useReducer:function(i,o,l){var h=Dr();return o=l!==void 0?l(o):o,h.memoizedState=h.baseState=o,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:o},h.queue=i,i=i.dispatch=OP.bind(null,ht,i),[h.memoizedState,i]},useRef:function(i){var o=Dr();return i={current:i},o.memoizedState=i},useState:Pv,useDebugValue:Jp,useDeferredValue:function(i){return Dr().memoizedState=i},useTransition:function(){var i=Pv(!1),o=i[0];return i=VP.bind(null,i[1]),Dr().memoizedState=i,[o,i]},useMutableSource:function(){},useSyncExternalStore:function(i,o,l){var h=ht,p=Dr();if(st){if(l===void 0)throw Error(t(407));l=l()}else{if(l=o(),Ut===null)throw Error(t(349));(no&30)!==0||Ev(h,o,l)}p.memoizedState=l;var _={value:l,getSnapshot:o};return p.queue=_,kv(Sv.bind(null,h,_,i),[i]),h.flags|=2048,Au(9,Tv.bind(null,h,_,l,o),void 0,null),l},useId:function(){var i=Dr(),o=Ut.identifierPrefix;if(st){var l=hi,h=ci;l=(h&~(1<<32-un(h)-1)).toString(32)+l,o=":"+o+"R"+l,l=Tu++,0<l&&(o+="H"+l.toString(32)),o+=":"}else l=DP++,o=":"+o+"r"+l.toString(32)+":";return i.memoizedState=o},unstable_isNewReconciler:!1},FP={readContext:Kn,useCallback:Vv,useContext:Kn,useEffect:Qp,useImperativeHandle:Dv,useInsertionEffect:Nv,useLayoutEffect:xv,useMemo:Ov,useReducer:Hp,useRef:Cv,useState:function(){return Hp(Su)},useDebugValue:Jp,useDeferredValue:function(i){var o=Qn();return Lv(o,Dt.memoizedState,i)},useTransition:function(){var i=Hp(Su)[0],o=Qn().memoizedState;return[i,o]},useMutableSource:wv,useSyncExternalStore:Iv,useId:Mv,unstable_isNewReconciler:!1},UP={readContext:Kn,useCallback:Vv,useContext:Kn,useEffect:Qp,useImperativeHandle:Dv,useInsertionEffect:Nv,useLayoutEffect:xv,useMemo:Ov,useReducer:Kp,useRef:Cv,useState:function(){return Kp(Su)},useDebugValue:Jp,useDeferredValue:function(i){var o=Qn();return Dt===null?o.memoizedState=i:Lv(o,Dt.memoizedState,i)},useTransition:function(){var i=Kp(Su)[0],o=Qn().memoizedState;return[i,o]},useMutableSource:wv,useSyncExternalStore:Iv,useId:Mv,unstable_isNewReconciler:!1};function xa(i,o){try{var l="",h=o;do l+=je(h),h=h.return;while(h);var p=l}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:i,source:o,stack:p,digest:null}}function Yp(i,o,l){return{value:i,source:null,stack:l??null,digest:o??null}}function Xp(i,o){try{console.error(o.value)}catch(l){setTimeout(function(){throw l})}}var jP=typeof WeakMap=="function"?WeakMap:Map;function Bv(i,o,l){l=fi(-1,l),l.tag=3,l.payload={element:null};var h=o.value;return l.callback=function(){sd||(sd=!0,fm=h),Xp(i,o)},l}function zv(i,o,l){l=fi(-1,l),l.tag=3;var h=i.type.getDerivedStateFromError;if(typeof h=="function"){var p=o.value;l.payload=function(){return h(p)},l.callback=function(){Xp(i,o)}}var _=i.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(l.callback=function(){Xp(i,o),typeof h!="function"&&(Ki===null?Ki=new Set([this]):Ki.add(this));var I=o.stack;this.componentDidCatch(o.value,{componentStack:I!==null?I:""})}),l}function qv(i,o,l){var h=i.pingCache;if(h===null){h=i.pingCache=new jP;var p=new Set;h.set(o,p)}else p=h.get(o),p===void 0&&(p=new Set,h.set(o,p));p.has(l)||(p.add(l),i=e0.bind(null,i,o,l),o.then(i,i))}function $v(i){do{var o;if((o=i.tag===13)&&(o=i.memoizedState,o=o!==null?o.dehydrated!==null:!0),o)return i;i=i.return}while(i!==null);return null}function Wv(i,o,l,h,p){return(i.mode&1)===0?(i===o?i.flags|=65536:(i.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(o=fi(-1,1),o.tag=2,Gi(l,o,1))),l.lanes|=1),i):(i.flags|=65536,i.lanes=p,i)}var BP=he.ReactCurrentOwner,En=!1;function hn(i,o,l,h){o.child=i===null?yv(o,null,l,h):ka(o,i.child,l,h)}function Gv(i,o,l,h,p){l=l.render;var _=o.ref;return Ca(o,p),h=Wp(i,o,l,h,_,p),l=Gp(),i!==null&&!En?(o.updateQueue=i.updateQueue,o.flags&=-2053,i.lanes&=~p,pi(i,o,p)):(st&&l&&Rp(o),o.flags|=1,hn(i,o,h,p),o.child)}function Hv(i,o,l,h,p){if(i===null){var _=l.type;return typeof _=="function"&&!wm(_)&&_.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(o.tag=15,o.type=_,Kv(i,o,_,h,p)):(i=hd(l.type,null,h,o,o.mode,p),i.ref=o.ref,i.return=o,o.child=i)}if(_=i.child,(i.lanes&p)===0){var I=_.memoizedProps;if(l=l.compare,l=l!==null?l:hu,l(I,h)&&i.ref===o.ref)return pi(i,o,p)}return o.flags|=1,i=Xi(_,h),i.ref=o.ref,i.return=o,o.child=i}function Kv(i,o,l,h,p){if(i!==null){var _=i.memoizedProps;if(hu(_,h)&&i.ref===o.ref)if(En=!1,o.pendingProps=h=_,(i.lanes&p)!==0)(i.flags&131072)!==0&&(En=!0);else return o.lanes=i.lanes,pi(i,o,p)}return Zp(i,o,l,h,p)}function Qv(i,o,l){var h=o.pendingProps,p=h.children,_=i!==null?i.memoizedState:null;if(h.mode==="hidden")if((o.mode&1)===0)o.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ye(Da,Ln),Ln|=l;else{if((l&1073741824)===0)return i=_!==null?_.baseLanes|l:l,o.lanes=o.childLanes=1073741824,o.memoizedState={baseLanes:i,cachePool:null,transitions:null},o.updateQueue=null,Ye(Da,Ln),Ln|=i,null;o.memoizedState={baseLanes:0,cachePool:null,transitions:null},h=_!==null?_.baseLanes:l,Ye(Da,Ln),Ln|=h}else _!==null?(h=_.baseLanes|l,o.memoizedState=null):h=l,Ye(Da,Ln),Ln|=h;return hn(i,o,p,l),o.child}function Jv(i,o){var l=o.ref;(i===null&&l!==null||i!==null&&i.ref!==l)&&(o.flags|=512,o.flags|=2097152)}function Zp(i,o,l,h,p){var _=In(l)?Ys:Zt.current;return _=Ta(o,_),Ca(o,p),l=Wp(i,o,l,h,_,p),h=Gp(),i!==null&&!En?(o.updateQueue=i.updateQueue,o.flags&=-2053,i.lanes&=~p,pi(i,o,p)):(st&&h&&Rp(o),o.flags|=1,hn(i,o,l,p),o.child)}function Yv(i,o,l,h,p){if(In(l)){var _=!0;Lh(o)}else _=!1;if(Ca(o,p),o.stateNode===null)ed(i,o),pv(o,l,h),Fp(o,l,h,p),h=!0;else if(i===null){var I=o.stateNode,P=o.memoizedProps;I.props=P;var x=I.context,$=l.contextType;typeof $=="object"&&$!==null?$=Kn($):($=In(l)?Ys:Zt.current,$=Ta(o,$));var ee=l.getDerivedStateFromProps,ne=typeof ee=="function"||typeof I.getSnapshotBeforeUpdate=="function";ne||typeof I.UNSAFE_componentWillReceiveProps!="function"&&typeof I.componentWillReceiveProps!="function"||(P!==h||x!==$)&&mv(o,I,h,$),Wi=!1;var X=o.memoizedState;I.state=X,$h(o,h,I,p),x=o.memoizedState,P!==h||X!==x||wn.current||Wi?(typeof ee=="function"&&(Mp(o,l,ee,h),x=o.memoizedState),(P=Wi||fv(o,l,P,h,X,x,$))?(ne||typeof I.UNSAFE_componentWillMount!="function"&&typeof I.componentWillMount!="function"||(typeof I.componentWillMount=="function"&&I.componentWillMount(),typeof I.UNSAFE_componentWillMount=="function"&&I.UNSAFE_componentWillMount()),typeof I.componentDidMount=="function"&&(o.flags|=4194308)):(typeof I.componentDidMount=="function"&&(o.flags|=4194308),o.memoizedProps=h,o.memoizedState=x),I.props=h,I.state=x,I.context=$,h=P):(typeof I.componentDidMount=="function"&&(o.flags|=4194308),h=!1)}else{I=o.stateNode,uv(i,o),P=o.memoizedProps,$=o.type===o.elementType?P:dr(o.type,P),I.props=$,ne=o.pendingProps,X=I.context,x=l.contextType,typeof x=="object"&&x!==null?x=Kn(x):(x=In(l)?Ys:Zt.current,x=Ta(o,x));var fe=l.getDerivedStateFromProps;(ee=typeof fe=="function"||typeof I.getSnapshotBeforeUpdate=="function")||typeof I.UNSAFE_componentWillReceiveProps!="function"&&typeof I.componentWillReceiveProps!="function"||(P!==ne||X!==x)&&mv(o,I,h,x),Wi=!1,X=o.memoizedState,I.state=X,$h(o,h,I,p);var me=o.memoizedState;P!==ne||X!==me||wn.current||Wi?(typeof fe=="function"&&(Mp(o,l,fe,h),me=o.memoizedState),($=Wi||fv(o,l,$,h,X,me,x)||!1)?(ee||typeof I.UNSAFE_componentWillUpdate!="function"&&typeof I.componentWillUpdate!="function"||(typeof I.componentWillUpdate=="function"&&I.componentWillUpdate(h,me,x),typeof I.UNSAFE_componentWillUpdate=="function"&&I.UNSAFE_componentWillUpdate(h,me,x)),typeof I.componentDidUpdate=="function"&&(o.flags|=4),typeof I.getSnapshotBeforeUpdate=="function"&&(o.flags|=1024)):(typeof I.componentDidUpdate!="function"||P===i.memoizedProps&&X===i.memoizedState||(o.flags|=4),typeof I.getSnapshotBeforeUpdate!="function"||P===i.memoizedProps&&X===i.memoizedState||(o.flags|=1024),o.memoizedProps=h,o.memoizedState=me),I.props=h,I.state=me,I.context=x,h=$):(typeof I.componentDidUpdate!="function"||P===i.memoizedProps&&X===i.memoizedState||(o.flags|=4),typeof I.getSnapshotBeforeUpdate!="function"||P===i.memoizedProps&&X===i.memoizedState||(o.flags|=1024),h=!1)}return em(i,o,l,h,_,p)}function em(i,o,l,h,p,_){Jv(i,o);var I=(o.flags&128)!==0;if(!h&&!I)return p&&tv(o,l,!1),pi(i,o,_);h=o.stateNode,BP.current=o;var P=I&&typeof l.getDerivedStateFromError!="function"?null:h.render();return o.flags|=1,i!==null&&I?(o.child=ka(o,i.child,null,_),o.child=ka(o,null,P,_)):hn(i,o,P,_),o.memoizedState=h.state,p&&tv(o,l,!0),o.child}function Xv(i){var o=i.stateNode;o.pendingContext?Zy(i,o.pendingContext,o.pendingContext!==o.context):o.context&&Zy(i,o.context,!1),Up(i,o.containerInfo)}function Zv(i,o,l,h,p){return Ra(),Np(p),o.flags|=256,hn(i,o,l,h),o.child}var tm={dehydrated:null,treeContext:null,retryLane:0};function nm(i){return{baseLanes:i,cachePool:null,transitions:null}}function ew(i,o,l){var h=o.pendingProps,p=ct.current,_=!1,I=(o.flags&128)!==0,P;if((P=I)||(P=i!==null&&i.memoizedState===null?!1:(p&2)!==0),P?(_=!0,o.flags&=-129):(i===null||i.memoizedState!==null)&&(p|=1),Ye(ct,p&1),i===null)return kp(o),i=o.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((o.mode&1)===0?o.lanes=1:i.data==="$!"?o.lanes=8:o.lanes=1073741824,null):(I=h.children,i=h.fallback,_?(h=o.mode,_=o.child,I={mode:"hidden",children:I},(h&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=I):_=dd(I,h,0,null),i=ao(i,h,l,null),_.return=o,i.return=o,_.sibling=i,o.child=_,o.child.memoizedState=nm(l),o.memoizedState=tm,i):rm(o,I));if(p=i.memoizedState,p!==null&&(P=p.dehydrated,P!==null))return zP(i,o,I,h,P,p,l);if(_){_=h.fallback,I=o.mode,p=i.child,P=p.sibling;var x={mode:"hidden",children:h.children};return(I&1)===0&&o.child!==p?(h=o.child,h.childLanes=0,h.pendingProps=x,o.deletions=null):(h=Xi(p,x),h.subtreeFlags=p.subtreeFlags&14680064),P!==null?_=Xi(P,_):(_=ao(_,I,l,null),_.flags|=2),_.return=o,h.return=o,h.sibling=_,o.child=h,h=_,_=o.child,I=i.child.memoizedState,I=I===null?nm(l):{baseLanes:I.baseLanes|l,cachePool:null,transitions:I.transitions},_.memoizedState=I,_.childLanes=i.childLanes&~l,o.memoizedState=tm,h}return _=i.child,i=_.sibling,h=Xi(_,{mode:"visible",children:h.children}),(o.mode&1)===0&&(h.lanes=l),h.return=o,h.sibling=null,i!==null&&(l=o.deletions,l===null?(o.deletions=[i],o.flags|=16):l.push(i)),o.child=h,o.memoizedState=null,h}function rm(i,o){return o=dd({mode:"visible",children:o},i.mode,0,null),o.return=i,i.child=o}function Zh(i,o,l,h){return h!==null&&Np(h),ka(o,i.child,null,l),i=rm(o,o.pendingProps.children),i.flags|=2,o.memoizedState=null,i}function zP(i,o,l,h,p,_,I){if(l)return o.flags&256?(o.flags&=-257,h=Yp(Error(t(422))),Zh(i,o,I,h)):o.memoizedState!==null?(o.child=i.child,o.flags|=128,null):(_=h.fallback,p=o.mode,h=dd({mode:"visible",children:h.children},p,0,null),_=ao(_,p,I,null),_.flags|=2,h.return=o,_.return=o,h.sibling=_,o.child=h,(o.mode&1)!==0&&ka(o,i.child,null,I),o.child.memoizedState=nm(I),o.memoizedState=tm,_);if((o.mode&1)===0)return Zh(i,o,I,null);if(p.data==="$!"){if(h=p.nextSibling&&p.nextSibling.dataset,h)var P=h.dgst;return h=P,_=Error(t(419)),h=Yp(_,h,void 0),Zh(i,o,I,h)}if(P=(I&i.childLanes)!==0,En||P){if(h=Ut,h!==null){switch(I&-I){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(h.suspendedLanes|I))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,di(i,p),mr(h,i,p,-1))}return vm(),h=Yp(Error(t(421))),Zh(i,o,I,h)}return p.data==="$?"?(o.flags|=128,o.child=i.child,o=t0.bind(null,i),p._reactRetry=o,null):(i=_.treeContext,On=Bi(p.nextSibling),Vn=o,st=!0,hr=null,i!==null&&(Gn[Hn++]=ci,Gn[Hn++]=hi,Gn[Hn++]=Xs,ci=i.id,hi=i.overflow,Xs=o),o=rm(o,h.children),o.flags|=4096,o)}function tw(i,o,l){i.lanes|=o;var h=i.alternate;h!==null&&(h.lanes|=o),Vp(i.return,o,l)}function im(i,o,l,h,p){var _=i.memoizedState;_===null?i.memoizedState={isBackwards:o,rendering:null,renderingStartTime:0,last:h,tail:l,tailMode:p}:(_.isBackwards=o,_.rendering=null,_.renderingStartTime=0,_.last=h,_.tail=l,_.tailMode=p)}function nw(i,o,l){var h=o.pendingProps,p=h.revealOrder,_=h.tail;if(hn(i,o,h.children,l),h=ct.current,(h&2)!==0)h=h&1|2,o.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=o.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&tw(i,l,o);else if(i.tag===19)tw(i,l,o);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===o)break e;for(;i.sibling===null;){if(i.return===null||i.return===o)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}h&=1}if(Ye(ct,h),(o.mode&1)===0)o.memoizedState=null;else switch(p){case"forwards":for(l=o.child,p=null;l!==null;)i=l.alternate,i!==null&&Hh(i)===null&&(p=l),l=l.sibling;l=p,l===null?(p=o.child,o.child=null):(p=l.sibling,l.sibling=null),im(o,!1,p,l,_);break;case"backwards":for(l=null,p=o.child,o.child=null;p!==null;){if(i=p.alternate,i!==null&&Hh(i)===null){o.child=p;break}i=p.sibling,p.sibling=l,l=p,p=i}im(o,!0,l,null,_);break;case"together":im(o,!1,null,null,void 0);break;default:o.memoizedState=null}return o.child}function ed(i,o){(o.mode&1)===0&&i!==null&&(i.alternate=null,o.alternate=null,o.flags|=2)}function pi(i,o,l){if(i!==null&&(o.dependencies=i.dependencies),ro|=o.lanes,(l&o.childLanes)===0)return null;if(i!==null&&o.child!==i.child)throw Error(t(153));if(o.child!==null){for(i=o.child,l=Xi(i,i.pendingProps),o.child=l,l.return=o;i.sibling!==null;)i=i.sibling,l=l.sibling=Xi(i,i.pendingProps),l.return=o;l.sibling=null}return o.child}function qP(i,o,l){switch(o.tag){case 3:Xv(o),Ra();break;case 5:vv(o);break;case 1:In(o.type)&&Lh(o);break;case 4:Up(o,o.stateNode.containerInfo);break;case 10:var h=o.type._context,p=o.memoizedProps.value;Ye(Bh,h._currentValue),h._currentValue=p;break;case 13:if(h=o.memoizedState,h!==null)return h.dehydrated!==null?(Ye(ct,ct.current&1),o.flags|=128,null):(l&o.child.childLanes)!==0?ew(i,o,l):(Ye(ct,ct.current&1),i=pi(i,o,l),i!==null?i.sibling:null);Ye(ct,ct.current&1);break;case 19:if(h=(l&o.childLanes)!==0,(i.flags&128)!==0){if(h)return nw(i,o,l);o.flags|=128}if(p=o.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ye(ct,ct.current),h)break;return null;case 22:case 23:return o.lanes=0,Qv(i,o,l)}return pi(i,o,l)}var rw,sm,iw,sw;rw=function(i,o){for(var l=o.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===o)break;for(;l.sibling===null;){if(l.return===null||l.return===o)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},sm=function(){},iw=function(i,o,l,h){var p=i.memoizedProps;if(p!==h){i=o.stateNode,to(br.current);var _=null;switch(l){case"input":p=Vs(i,p),h=Vs(i,h),_=[];break;case"select":p=N({},p,{value:void 0}),h=N({},h,{value:void 0}),_=[];break;case"textarea":p=jl(i,p),h=jl(i,h),_=[];break;default:typeof p.onClick!="function"&&typeof h.onClick=="function"&&(i.onclick=Dh)}Gl(l,h);var I;l=null;for($ in p)if(!h.hasOwnProperty($)&&p.hasOwnProperty($)&&p[$]!=null)if($==="style"){var P=p[$];for(I in P)P.hasOwnProperty(I)&&(l||(l={}),l[I]="")}else $!=="dangerouslySetInnerHTML"&&$!=="children"&&$!=="suppressContentEditableWarning"&&$!=="suppressHydrationWarning"&&$!=="autoFocus"&&(s.hasOwnProperty($)?_||(_=[]):(_=_||[]).push($,null));for($ in h){var x=h[$];if(P=p!=null?p[$]:void 0,h.hasOwnProperty($)&&x!==P&&(x!=null||P!=null))if($==="style")if(P){for(I in P)!P.hasOwnProperty(I)||x&&x.hasOwnProperty(I)||(l||(l={}),l[I]="");for(I in x)x.hasOwnProperty(I)&&P[I]!==x[I]&&(l||(l={}),l[I]=x[I])}else l||(_||(_=[]),_.push($,l)),l=x;else $==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,P=P?P.__html:void 0,x!=null&&P!==x&&(_=_||[]).push($,x)):$==="children"?typeof x!="string"&&typeof x!="number"||(_=_||[]).push($,""+x):$!=="suppressContentEditableWarning"&&$!=="suppressHydrationWarning"&&(s.hasOwnProperty($)?(x!=null&&$==="onScroll"&&et("scroll",i),_||P===x||(_=[])):(_=_||[]).push($,x))}l&&(_=_||[]).push("style",l);var $=_;(o.updateQueue=$)&&(o.flags|=4)}},sw=function(i,o,l,h){l!==h&&(o.flags|=4)};function Ru(i,o){if(!st)switch(i.tailMode){case"hidden":o=i.tail;for(var l=null;o!==null;)o.alternate!==null&&(l=o),o=o.sibling;l===null?i.tail=null:l.sibling=null;break;case"collapsed":l=i.tail;for(var h=null;l!==null;)l.alternate!==null&&(h=l),l=l.sibling;h===null?o||i.tail===null?i.tail=null:i.tail.sibling=null:h.sibling=null}}function tn(i){var o=i.alternate!==null&&i.alternate.child===i.child,l=0,h=0;if(o)for(var p=i.child;p!==null;)l|=p.lanes|p.childLanes,h|=p.subtreeFlags&14680064,h|=p.flags&14680064,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)l|=p.lanes|p.childLanes,h|=p.subtreeFlags,h|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=h,i.childLanes=l,o}function $P(i,o,l){var h=o.pendingProps;switch(Pp(o),o.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(o),null;case 1:return In(o.type)&&Oh(),tn(o),null;case 3:return h=o.stateNode,Na(),tt(wn),tt(Zt),zp(),h.pendingContext&&(h.context=h.pendingContext,h.pendingContext=null),(i===null||i.child===null)&&(jh(o)?o.flags|=4:i===null||i.memoizedState.isDehydrated&&(o.flags&256)===0||(o.flags|=1024,hr!==null&&(gm(hr),hr=null))),sm(i,o),tn(o),null;case 5:jp(o);var p=to(Iu.current);if(l=o.type,i!==null&&o.stateNode!=null)iw(i,o,l,h,p),i.ref!==o.ref&&(o.flags|=512,o.flags|=2097152);else{if(!h){if(o.stateNode===null)throw Error(t(166));return tn(o),null}if(i=to(br.current),jh(o)){h=o.stateNode,l=o.type;var _=o.memoizedProps;switch(h[xr]=o,h[gu]=_,i=(o.mode&1)!==0,l){case"dialog":et("cancel",h),et("close",h);break;case"iframe":case"object":case"embed":et("load",h);break;case"video":case"audio":for(p=0;p<fu.length;p++)et(fu[p],h);break;case"source":et("error",h);break;case"img":case"image":case"link":et("error",h),et("load",h);break;case"details":et("toggle",h);break;case"input":Wo(h,_),et("invalid",h);break;case"select":h._wrapperState={wasMultiple:!!_.multiple},et("invalid",h);break;case"textarea":Ho(h,_),et("invalid",h)}Gl(l,_),p=null;for(var I in _)if(_.hasOwnProperty(I)){var P=_[I];I==="children"?typeof P=="string"?h.textContent!==P&&(_.suppressHydrationWarning!==!0&&bh(h.textContent,P,i),p=["children",P]):typeof P=="number"&&h.textContent!==""+P&&(_.suppressHydrationWarning!==!0&&bh(h.textContent,P,i),p=["children",""+P]):s.hasOwnProperty(I)&&P!=null&&I==="onScroll"&&et("scroll",h)}switch(l){case"input":Xr(h),ih(h,_,!0);break;case"textarea":Xr(h),Bl(h);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(h.onclick=Dh)}h=p,o.updateQueue=h,h!==null&&(o.flags|=4)}else{I=p.nodeType===9?p:p.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=Nt(l)),i==="http://www.w3.org/1999/xhtml"?l==="script"?(i=I.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof h.is=="string"?i=I.createElement(l,{is:h.is}):(i=I.createElement(l),l==="select"&&(I=i,h.multiple?I.multiple=!0:h.size&&(I.size=h.size))):i=I.createElementNS(i,l),i[xr]=o,i[gu]=h,rw(i,o,!1,!1),o.stateNode=i;e:{switch(I=Hl(l,h),l){case"dialog":et("cancel",i),et("close",i),p=h;break;case"iframe":case"object":case"embed":et("load",i),p=h;break;case"video":case"audio":for(p=0;p<fu.length;p++)et(fu[p],i);p=h;break;case"source":et("error",i),p=h;break;case"img":case"image":case"link":et("error",i),et("load",i),p=h;break;case"details":et("toggle",i),p=h;break;case"input":Wo(i,h),p=Vs(i,h),et("invalid",i);break;case"option":p=h;break;case"select":i._wrapperState={wasMultiple:!!h.multiple},p=N({},h,{value:void 0}),et("invalid",i);break;case"textarea":Ho(i,h),p=jl(i,h),et("invalid",i);break;default:p=h}Gl(l,p),P=p;for(_ in P)if(P.hasOwnProperty(_)){var x=P[_];_==="style"?$l(i,x):_==="dangerouslySetInnerHTML"?(x=x?x.__html:void 0,x!=null&&zl(i,x)):_==="children"?typeof x=="string"?(l!=="textarea"||x!=="")&&Ni(i,x):typeof x=="number"&&Ni(i,""+x):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(s.hasOwnProperty(_)?x!=null&&_==="onScroll"&&et("scroll",i):x!=null&&re(i,_,x,I))}switch(l){case"input":Xr(i),ih(i,h,!1);break;case"textarea":Xr(i),Bl(i);break;case"option":h.value!=null&&i.setAttribute("value",""+ze(h.value));break;case"select":i.multiple=!!h.multiple,_=h.value,_!=null?ei(i,!!h.multiple,_,!1):h.defaultValue!=null&&ei(i,!!h.multiple,h.defaultValue,!0);break;default:typeof p.onClick=="function"&&(i.onclick=Dh)}switch(l){case"button":case"input":case"select":case"textarea":h=!!h.autoFocus;break e;case"img":h=!0;break e;default:h=!1}}h&&(o.flags|=4)}o.ref!==null&&(o.flags|=512,o.flags|=2097152)}return tn(o),null;case 6:if(i&&o.stateNode!=null)sw(i,o,i.memoizedProps,h);else{if(typeof h!="string"&&o.stateNode===null)throw Error(t(166));if(l=to(Iu.current),to(br.current),jh(o)){if(h=o.stateNode,l=o.memoizedProps,h[xr]=o,(_=h.nodeValue!==l)&&(i=Vn,i!==null))switch(i.tag){case 3:bh(h.nodeValue,l,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&bh(h.nodeValue,l,(i.mode&1)!==0)}_&&(o.flags|=4)}else h=(l.nodeType===9?l:l.ownerDocument).createTextNode(h),h[xr]=o,o.stateNode=h}return tn(o),null;case 13:if(tt(ct),h=o.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(st&&On!==null&&(o.mode&1)!==0&&(o.flags&128)===0)av(),Ra(),o.flags|=98560,_=!1;else if(_=jh(o),h!==null&&h.dehydrated!==null){if(i===null){if(!_)throw Error(t(318));if(_=o.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[xr]=o}else Ra(),(o.flags&128)===0&&(o.memoizedState=null),o.flags|=4;tn(o),_=!1}else hr!==null&&(gm(hr),hr=null),_=!0;if(!_)return o.flags&65536?o:null}return(o.flags&128)!==0?(o.lanes=l,o):(h=h!==null,h!==(i!==null&&i.memoizedState!==null)&&h&&(o.child.flags|=8192,(o.mode&1)!==0&&(i===null||(ct.current&1)!==0?Vt===0&&(Vt=3):vm())),o.updateQueue!==null&&(o.flags|=4),tn(o),null);case 4:return Na(),sm(i,o),i===null&&pu(o.stateNode.containerInfo),tn(o),null;case 10:return Dp(o.type._context),tn(o),null;case 17:return In(o.type)&&Oh(),tn(o),null;case 19:if(tt(ct),_=o.memoizedState,_===null)return tn(o),null;if(h=(o.flags&128)!==0,I=_.rendering,I===null)if(h)Ru(_,!1);else{if(Vt!==0||i!==null&&(i.flags&128)!==0)for(i=o.child;i!==null;){if(I=Hh(i),I!==null){for(o.flags|=128,Ru(_,!1),h=I.updateQueue,h!==null&&(o.updateQueue=h,o.flags|=4),o.subtreeFlags=0,h=l,l=o.child;l!==null;)_=l,i=h,_.flags&=14680066,I=_.alternate,I===null?(_.childLanes=0,_.lanes=i,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=I.childLanes,_.lanes=I.lanes,_.child=I.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=I.memoizedProps,_.memoizedState=I.memoizedState,_.updateQueue=I.updateQueue,_.type=I.type,i=I.dependencies,_.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),l=l.sibling;return Ye(ct,ct.current&1|2),o.child}i=i.sibling}_.tail!==null&&Je()>Va&&(o.flags|=128,h=!0,Ru(_,!1),o.lanes=4194304)}else{if(!h)if(i=Hh(I),i!==null){if(o.flags|=128,h=!0,l=i.updateQueue,l!==null&&(o.updateQueue=l,o.flags|=4),Ru(_,!0),_.tail===null&&_.tailMode==="hidden"&&!I.alternate&&!st)return tn(o),null}else 2*Je()-_.renderingStartTime>Va&&l!==1073741824&&(o.flags|=128,h=!0,Ru(_,!1),o.lanes=4194304);_.isBackwards?(I.sibling=o.child,o.child=I):(l=_.last,l!==null?l.sibling=I:o.child=I,_.last=I)}return _.tail!==null?(o=_.tail,_.rendering=o,_.tail=o.sibling,_.renderingStartTime=Je(),o.sibling=null,l=ct.current,Ye(ct,h?l&1|2:l&1),o):(tn(o),null);case 22:case 23:return ym(),h=o.memoizedState!==null,i!==null&&i.memoizedState!==null!==h&&(o.flags|=8192),h&&(o.mode&1)!==0?(Ln&1073741824)!==0&&(tn(o),o.subtreeFlags&6&&(o.flags|=8192)):tn(o),null;case 24:return null;case 25:return null}throw Error(t(156,o.tag))}function WP(i,o){switch(Pp(o),o.tag){case 1:return In(o.type)&&Oh(),i=o.flags,i&65536?(o.flags=i&-65537|128,o):null;case 3:return Na(),tt(wn),tt(Zt),zp(),i=o.flags,(i&65536)!==0&&(i&128)===0?(o.flags=i&-65537|128,o):null;case 5:return jp(o),null;case 13:if(tt(ct),i=o.memoizedState,i!==null&&i.dehydrated!==null){if(o.alternate===null)throw Error(t(340));Ra()}return i=o.flags,i&65536?(o.flags=i&-65537|128,o):null;case 19:return tt(ct),null;case 4:return Na(),null;case 10:return Dp(o.type._context),null;case 22:case 23:return ym(),null;case 24:return null;default:return null}}var td=!1,nn=!1,GP=typeof WeakSet=="function"?WeakSet:Set,pe=null;function ba(i,o){var l=i.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(h){pt(i,o,h)}else l.current=null}function om(i,o,l){try{l()}catch(h){pt(i,o,h)}}var ow=!1;function HP(i,o){if(yp=Fi,i=My(),cp(i)){if("selectionStart"in i)var l={start:i.selectionStart,end:i.selectionEnd};else e:{l=(l=i.ownerDocument)&&l.defaultView||window;var h=l.getSelection&&l.getSelection();if(h&&h.rangeCount!==0){l=h.anchorNode;var p=h.anchorOffset,_=h.focusNode;h=h.focusOffset;try{l.nodeType,_.nodeType}catch{l=null;break e}var I=0,P=-1,x=-1,$=0,ee=0,ne=i,X=null;t:for(;;){for(var fe;ne!==l||p!==0&&ne.nodeType!==3||(P=I+p),ne!==_||h!==0&&ne.nodeType!==3||(x=I+h),ne.nodeType===3&&(I+=ne.nodeValue.length),(fe=ne.firstChild)!==null;)X=ne,ne=fe;for(;;){if(ne===i)break t;if(X===l&&++$===p&&(P=I),X===_&&++ee===h&&(x=I),(fe=ne.nextSibling)!==null)break;ne=X,X=ne.parentNode}ne=fe}l=P===-1||x===-1?null:{start:P,end:x}}else l=null}l=l||{start:0,end:0}}else l=null;for(vp={focusedElem:i,selectionRange:l},Fi=!1,pe=o;pe!==null;)if(o=pe,i=o.child,(o.subtreeFlags&1028)!==0&&i!==null)i.return=o,pe=i;else for(;pe!==null;){o=pe;try{var me=o.alternate;if((o.flags&1024)!==0)switch(o.tag){case 0:case 11:case 15:break;case 1:if(me!==null){var _e=me.memoizedProps,vt=me.memoizedState,z=o.stateNode,O=z.getSnapshotBeforeUpdate(o.elementType===o.type?_e:dr(o.type,_e),vt);z.__reactInternalSnapshotBeforeUpdate=O}break;case 3:var q=o.stateNode.containerInfo;q.nodeType===1?q.textContent="":q.nodeType===9&&q.documentElement&&q.removeChild(q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(ie){pt(o,o.return,ie)}if(i=o.sibling,i!==null){i.return=o.return,pe=i;break}pe=o.return}return me=ow,ow=!1,me}function Pu(i,o,l){var h=o.updateQueue;if(h=h!==null?h.lastEffect:null,h!==null){var p=h=h.next;do{if((p.tag&i)===i){var _=p.destroy;p.destroy=void 0,_!==void 0&&om(o,l,_)}p=p.next}while(p!==h)}}function nd(i,o){if(o=o.updateQueue,o=o!==null?o.lastEffect:null,o!==null){var l=o=o.next;do{if((l.tag&i)===i){var h=l.create;l.destroy=h()}l=l.next}while(l!==o)}}function am(i){var o=i.ref;if(o!==null){var l=i.stateNode;switch(i.tag){case 5:i=l;break;default:i=l}typeof o=="function"?o(i):o.current=i}}function aw(i){var o=i.alternate;o!==null&&(i.alternate=null,aw(o)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(o=i.stateNode,o!==null&&(delete o[xr],delete o[gu],delete o[Tp],delete o[kP],delete o[NP])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function lw(i){return i.tag===5||i.tag===3||i.tag===4}function uw(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||lw(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function lm(i,o,l){var h=i.tag;if(h===5||h===6)i=i.stateNode,o?l.nodeType===8?l.parentNode.insertBefore(i,o):l.insertBefore(i,o):(l.nodeType===8?(o=l.parentNode,o.insertBefore(i,l)):(o=l,o.appendChild(i)),l=l._reactRootContainer,l!=null||o.onclick!==null||(o.onclick=Dh));else if(h!==4&&(i=i.child,i!==null))for(lm(i,o,l),i=i.sibling;i!==null;)lm(i,o,l),i=i.sibling}function um(i,o,l){var h=i.tag;if(h===5||h===6)i=i.stateNode,o?l.insertBefore(i,o):l.appendChild(i);else if(h!==4&&(i=i.child,i!==null))for(um(i,o,l),i=i.sibling;i!==null;)um(i,o,l),i=i.sibling}var Gt=null,fr=!1;function Hi(i,o,l){for(l=l.child;l!==null;)cw(i,o,l),l=l.sibling}function cw(i,o,l){if(Nn&&typeof Nn.onCommitFiberUnmount=="function")try{Nn.onCommitFiberUnmount(qs,l)}catch{}switch(l.tag){case 5:nn||ba(l,o);case 6:var h=Gt,p=fr;Gt=null,Hi(i,o,l),Gt=h,fr=p,Gt!==null&&(fr?(i=Gt,l=l.stateNode,i.nodeType===8?i.parentNode.removeChild(l):i.removeChild(l)):Gt.removeChild(l.stateNode));break;case 18:Gt!==null&&(fr?(i=Gt,l=l.stateNode,i.nodeType===8?Ep(i.parentNode,l):i.nodeType===1&&Ep(i,l),lr(i)):Ep(Gt,l.stateNode));break;case 4:h=Gt,p=fr,Gt=l.stateNode.containerInfo,fr=!0,Hi(i,o,l),Gt=h,fr=p;break;case 0:case 11:case 14:case 15:if(!nn&&(h=l.updateQueue,h!==null&&(h=h.lastEffect,h!==null))){p=h=h.next;do{var _=p,I=_.destroy;_=_.tag,I!==void 0&&((_&2)!==0||(_&4)!==0)&&om(l,o,I),p=p.next}while(p!==h)}Hi(i,o,l);break;case 1:if(!nn&&(ba(l,o),h=l.stateNode,typeof h.componentWillUnmount=="function"))try{h.props=l.memoizedProps,h.state=l.memoizedState,h.componentWillUnmount()}catch(P){pt(l,o,P)}Hi(i,o,l);break;case 21:Hi(i,o,l);break;case 22:l.mode&1?(nn=(h=nn)||l.memoizedState!==null,Hi(i,o,l),nn=h):Hi(i,o,l);break;default:Hi(i,o,l)}}function hw(i){var o=i.updateQueue;if(o!==null){i.updateQueue=null;var l=i.stateNode;l===null&&(l=i.stateNode=new GP),o.forEach(function(h){var p=n0.bind(null,i,h);l.has(h)||(l.add(h),h.then(p,p))})}}function pr(i,o){var l=o.deletions;if(l!==null)for(var h=0;h<l.length;h++){var p=l[h];try{var _=i,I=o,P=I;e:for(;P!==null;){switch(P.tag){case 5:Gt=P.stateNode,fr=!1;break e;case 3:Gt=P.stateNode.containerInfo,fr=!0;break e;case 4:Gt=P.stateNode.containerInfo,fr=!0;break e}P=P.return}if(Gt===null)throw Error(t(160));cw(_,I,p),Gt=null,fr=!1;var x=p.alternate;x!==null&&(x.return=null),p.return=null}catch($){pt(p,o,$)}}if(o.subtreeFlags&12854)for(o=o.child;o!==null;)dw(o,i),o=o.sibling}function dw(i,o){var l=i.alternate,h=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(pr(o,i),Vr(i),h&4){try{Pu(3,i,i.return),nd(3,i)}catch(_e){pt(i,i.return,_e)}try{Pu(5,i,i.return)}catch(_e){pt(i,i.return,_e)}}break;case 1:pr(o,i),Vr(i),h&512&&l!==null&&ba(l,l.return);break;case 5:if(pr(o,i),Vr(i),h&512&&l!==null&&ba(l,l.return),i.flags&32){var p=i.stateNode;try{Ni(p,"")}catch(_e){pt(i,i.return,_e)}}if(h&4&&(p=i.stateNode,p!=null)){var _=i.memoizedProps,I=l!==null?l.memoizedProps:_,P=i.type,x=i.updateQueue;if(i.updateQueue=null,x!==null)try{P==="input"&&_.type==="radio"&&_.name!=null&&Fl(p,_),Hl(P,I);var $=Hl(P,_);for(I=0;I<x.length;I+=2){var ee=x[I],ne=x[I+1];ee==="style"?$l(p,ne):ee==="dangerouslySetInnerHTML"?zl(p,ne):ee==="children"?Ni(p,ne):re(p,ee,ne,$)}switch(P){case"input":Ul(p,_);break;case"textarea":Ko(p,_);break;case"select":var X=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var fe=_.value;fe!=null?ei(p,!!_.multiple,fe,!1):X!==!!_.multiple&&(_.defaultValue!=null?ei(p,!!_.multiple,_.defaultValue,!0):ei(p,!!_.multiple,_.multiple?[]:"",!1))}p[gu]=_}catch(_e){pt(i,i.return,_e)}}break;case 6:if(pr(o,i),Vr(i),h&4){if(i.stateNode===null)throw Error(t(162));p=i.stateNode,_=i.memoizedProps;try{p.nodeValue=_}catch(_e){pt(i,i.return,_e)}}break;case 3:if(pr(o,i),Vr(i),h&4&&l!==null&&l.memoizedState.isDehydrated)try{lr(o.containerInfo)}catch(_e){pt(i,i.return,_e)}break;case 4:pr(o,i),Vr(i);break;case 13:pr(o,i),Vr(i),p=i.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(dm=Je())),h&4&&hw(i);break;case 22:if(ee=l!==null&&l.memoizedState!==null,i.mode&1?(nn=($=nn)||ee,pr(o,i),nn=$):pr(o,i),Vr(i),h&8192){if($=i.memoizedState!==null,(i.stateNode.isHidden=$)&&!ee&&(i.mode&1)!==0)for(pe=i,ee=i.child;ee!==null;){for(ne=pe=ee;pe!==null;){switch(X=pe,fe=X.child,X.tag){case 0:case 11:case 14:case 15:Pu(4,X,X.return);break;case 1:ba(X,X.return);var me=X.stateNode;if(typeof me.componentWillUnmount=="function"){h=X,l=X.return;try{o=h,me.props=o.memoizedProps,me.state=o.memoizedState,me.componentWillUnmount()}catch(_e){pt(h,l,_e)}}break;case 5:ba(X,X.return);break;case 22:if(X.memoizedState!==null){mw(ne);continue}}fe!==null?(fe.return=X,pe=fe):mw(ne)}ee=ee.sibling}e:for(ee=null,ne=i;;){if(ne.tag===5){if(ee===null){ee=ne;try{p=ne.stateNode,$?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(P=ne.stateNode,x=ne.memoizedProps.style,I=x!=null&&x.hasOwnProperty("display")?x.display:null,P.style.display=ql("display",I))}catch(_e){pt(i,i.return,_e)}}}else if(ne.tag===6){if(ee===null)try{ne.stateNode.nodeValue=$?"":ne.memoizedProps}catch(_e){pt(i,i.return,_e)}}else if((ne.tag!==22&&ne.tag!==23||ne.memoizedState===null||ne===i)&&ne.child!==null){ne.child.return=ne,ne=ne.child;continue}if(ne===i)break e;for(;ne.sibling===null;){if(ne.return===null||ne.return===i)break e;ee===ne&&(ee=null),ne=ne.return}ee===ne&&(ee=null),ne.sibling.return=ne.return,ne=ne.sibling}}break;case 19:pr(o,i),Vr(i),h&4&&hw(i);break;case 21:break;default:pr(o,i),Vr(i)}}function Vr(i){var o=i.flags;if(o&2){try{e:{for(var l=i.return;l!==null;){if(lw(l)){var h=l;break e}l=l.return}throw Error(t(160))}switch(h.tag){case 5:var p=h.stateNode;h.flags&32&&(Ni(p,""),h.flags&=-33);var _=uw(i);um(i,_,p);break;case 3:case 4:var I=h.stateNode.containerInfo,P=uw(i);lm(i,P,I);break;default:throw Error(t(161))}}catch(x){pt(i,i.return,x)}i.flags&=-3}o&4096&&(i.flags&=-4097)}function KP(i,o,l){pe=i,fw(i)}function fw(i,o,l){for(var h=(i.mode&1)!==0;pe!==null;){var p=pe,_=p.child;if(p.tag===22&&h){var I=p.memoizedState!==null||td;if(!I){var P=p.alternate,x=P!==null&&P.memoizedState!==null||nn;P=td;var $=nn;if(td=I,(nn=x)&&!$)for(pe=p;pe!==null;)I=pe,x=I.child,I.tag===22&&I.memoizedState!==null?gw(p):x!==null?(x.return=I,pe=x):gw(p);for(;_!==null;)pe=_,fw(_),_=_.sibling;pe=p,td=P,nn=$}pw(i)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,pe=_):pw(i)}}function pw(i){for(;pe!==null;){var o=pe;if((o.flags&8772)!==0){var l=o.alternate;try{if((o.flags&8772)!==0)switch(o.tag){case 0:case 11:case 15:nn||nd(5,o);break;case 1:var h=o.stateNode;if(o.flags&4&&!nn)if(l===null)h.componentDidMount();else{var p=o.elementType===o.type?l.memoizedProps:dr(o.type,l.memoizedProps);h.componentDidUpdate(p,l.memoizedState,h.__reactInternalSnapshotBeforeUpdate)}var _=o.updateQueue;_!==null&&hv(o,_,h);break;case 3:var I=o.updateQueue;if(I!==null){if(l=null,o.child!==null)switch(o.child.tag){case 5:l=o.child.stateNode;break;case 1:l=o.child.stateNode}hv(o,I,l)}break;case 5:var P=o.stateNode;if(l===null&&o.flags&4){l=P;var x=o.memoizedProps;switch(o.type){case"button":case"input":case"select":case"textarea":x.autoFocus&&l.focus();break;case"img":x.src&&(l.src=x.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(o.memoizedState===null){var $=o.alternate;if($!==null){var ee=$.memoizedState;if(ee!==null){var ne=ee.dehydrated;ne!==null&&lr(ne)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}nn||o.flags&512&&am(o)}catch(X){pt(o,o.return,X)}}if(o===i){pe=null;break}if(l=o.sibling,l!==null){l.return=o.return,pe=l;break}pe=o.return}}function mw(i){for(;pe!==null;){var o=pe;if(o===i){pe=null;break}var l=o.sibling;if(l!==null){l.return=o.return,pe=l;break}pe=o.return}}function gw(i){for(;pe!==null;){var o=pe;try{switch(o.tag){case 0:case 11:case 15:var l=o.return;try{nd(4,o)}catch(x){pt(o,l,x)}break;case 1:var h=o.stateNode;if(typeof h.componentDidMount=="function"){var p=o.return;try{h.componentDidMount()}catch(x){pt(o,p,x)}}var _=o.return;try{am(o)}catch(x){pt(o,_,x)}break;case 5:var I=o.return;try{am(o)}catch(x){pt(o,I,x)}}}catch(x){pt(o,o.return,x)}if(o===i){pe=null;break}var P=o.sibling;if(P!==null){P.return=o.return,pe=P;break}pe=o.return}}var QP=Math.ceil,rd=he.ReactCurrentDispatcher,cm=he.ReactCurrentOwner,Jn=he.ReactCurrentBatchConfig,Ue=0,Ut=null,St=null,Ht=0,Ln=0,Da=zi(0),Vt=0,Cu=null,ro=0,id=0,hm=0,ku=null,Tn=null,dm=0,Va=1/0,mi=null,sd=!1,fm=null,Ki=null,od=!1,Qi=null,ad=0,Nu=0,pm=null,ld=-1,ud=0;function dn(){return(Ue&6)!==0?Je():ld!==-1?ld:ld=Je()}function Ji(i){return(i.mode&1)===0?1:(Ue&2)!==0&&Ht!==0?Ht&-Ht:bP.transition!==null?(ud===0&&(ud=Ws()),ud):(i=Oe,i!==0||(i=window.event,i=i===void 0?16:iu(i.type)),i)}function mr(i,o,l,h){if(50<Nu)throw Nu=0,pm=null,Error(t(185));Vi(i,l,h),((Ue&2)===0||i!==Ut)&&(i===Ut&&((Ue&2)===0&&(id|=l),Vt===4&&Yi(i,Ht)),Sn(i,h),l===1&&Ue===0&&(o.mode&1)===0&&(Va=Je()+500,Mh&&$i()))}function Sn(i,o){var l=i.callbackNode;ri(i,o);var h=$s(i,i===Ut?Ht:0);if(h===0)l!==null&&Zl(l),i.callbackNode=null,i.callbackPriority=0;else if(o=h&-h,i.callbackPriority!==o){if(l!=null&&Zl(l),o===1)i.tag===0?xP(yw.bind(null,i)):nv(yw.bind(null,i)),PP(function(){(Ue&6)===0&&$i()}),l=null;else{switch(Li(h)){case 1:l=zs;break;case 4:l=xi;break;case 16:l=qn;break;case 536870912:l=uh;break;default:l=qn}l=Rw(l,_w.bind(null,i))}i.callbackPriority=o,i.callbackNode=l}}function _w(i,o){if(ld=-1,ud=0,(Ue&6)!==0)throw Error(t(327));var l=i.callbackNode;if(Oa()&&i.callbackNode!==l)return null;var h=$s(i,i===Ut?Ht:0);if(h===0)return null;if((h&30)!==0||(h&i.expiredLanes)!==0||o)o=cd(i,h);else{o=h;var p=Ue;Ue|=2;var _=ww();(Ut!==i||Ht!==o)&&(mi=null,Va=Je()+500,so(i,o));do try{XP();break}catch(P){vw(i,P)}while(!0);bp(),rd.current=_,Ue=p,St!==null?o=0:(Ut=null,Ht=0,o=Vt)}if(o!==0){if(o===2&&(p=xn(i),p!==0&&(h=p,o=mm(i,p))),o===1)throw l=Cu,so(i,0),Yi(i,h),Sn(i,Je()),l;if(o===6)Yi(i,h);else{if(p=i.current.alternate,(h&30)===0&&!JP(p)&&(o=cd(i,h),o===2&&(_=xn(i),_!==0&&(h=_,o=mm(i,_))),o===1))throw l=Cu,so(i,0),Yi(i,h),Sn(i,Je()),l;switch(i.finishedWork=p,i.finishedLanes=h,o){case 0:case 1:throw Error(t(345));case 2:oo(i,Tn,mi);break;case 3:if(Yi(i,h),(h&130023424)===h&&(o=dm+500-Je(),10<o)){if($s(i,0)!==0)break;if(p=i.suspendedLanes,(p&h)!==h){dn(),i.pingedLanes|=i.suspendedLanes&p;break}i.timeoutHandle=Ip(oo.bind(null,i,Tn,mi),o);break}oo(i,Tn,mi);break;case 4:if(Yi(i,h),(h&4194240)===h)break;for(o=i.eventTimes,p=-1;0<h;){var I=31-un(h);_=1<<I,I=o[I],I>p&&(p=I),h&=~_}if(h=p,h=Je()-h,h=(120>h?120:480>h?480:1080>h?1080:1920>h?1920:3e3>h?3e3:4320>h?4320:1960*QP(h/1960))-h,10<h){i.timeoutHandle=Ip(oo.bind(null,i,Tn,mi),h);break}oo(i,Tn,mi);break;case 5:oo(i,Tn,mi);break;default:throw Error(t(329))}}}return Sn(i,Je()),i.callbackNode===l?_w.bind(null,i):null}function mm(i,o){var l=ku;return i.current.memoizedState.isDehydrated&&(so(i,o).flags|=256),i=cd(i,o),i!==2&&(o=Tn,Tn=l,o!==null&&gm(o)),i}function gm(i){Tn===null?Tn=i:Tn.push.apply(Tn,i)}function JP(i){for(var o=i;;){if(o.flags&16384){var l=o.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var h=0;h<l.length;h++){var p=l[h],_=p.getSnapshot;p=p.value;try{if(!cr(_(),p))return!1}catch{return!1}}}if(l=o.child,o.subtreeFlags&16384&&l!==null)l.return=o,o=l;else{if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return!0;o=o.return}o.sibling.return=o.return,o=o.sibling}}return!0}function Yi(i,o){for(o&=~hm,o&=~id,i.suspendedLanes|=o,i.pingedLanes&=~o,i=i.expirationTimes;0<o;){var l=31-un(o),h=1<<l;i[l]=-1,o&=~h}}function yw(i){if((Ue&6)!==0)throw Error(t(327));Oa();var o=$s(i,0);if((o&1)===0)return Sn(i,Je()),null;var l=cd(i,o);if(i.tag!==0&&l===2){var h=xn(i);h!==0&&(o=h,l=mm(i,h))}if(l===1)throw l=Cu,so(i,0),Yi(i,o),Sn(i,Je()),l;if(l===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=o,oo(i,Tn,mi),Sn(i,Je()),null}function _m(i,o){var l=Ue;Ue|=1;try{return i(o)}finally{Ue=l,Ue===0&&(Va=Je()+500,Mh&&$i())}}function io(i){Qi!==null&&Qi.tag===0&&(Ue&6)===0&&Oa();var o=Ue;Ue|=1;var l=Jn.transition,h=Oe;try{if(Jn.transition=null,Oe=1,i)return i()}finally{Oe=h,Jn.transition=l,Ue=o,(Ue&6)===0&&$i()}}function ym(){Ln=Da.current,tt(Da)}function so(i,o){i.finishedWork=null,i.finishedLanes=0;var l=i.timeoutHandle;if(l!==-1&&(i.timeoutHandle=-1,RP(l)),St!==null)for(l=St.return;l!==null;){var h=l;switch(Pp(h),h.tag){case 1:h=h.type.childContextTypes,h!=null&&Oh();break;case 3:Na(),tt(wn),tt(Zt),zp();break;case 5:jp(h);break;case 4:Na();break;case 13:tt(ct);break;case 19:tt(ct);break;case 10:Dp(h.type._context);break;case 22:case 23:ym()}l=l.return}if(Ut=i,St=i=Xi(i.current,null),Ht=Ln=o,Vt=0,Cu=null,hm=id=ro=0,Tn=ku=null,eo!==null){for(o=0;o<eo.length;o++)if(l=eo[o],h=l.interleaved,h!==null){l.interleaved=null;var p=h.next,_=l.pending;if(_!==null){var I=_.next;_.next=p,h.next=I}l.pending=h}eo=null}return i}function vw(i,o){do{var l=St;try{if(bp(),Kh.current=Xh,Qh){for(var h=ht.memoizedState;h!==null;){var p=h.queue;p!==null&&(p.pending=null),h=h.next}Qh=!1}if(no=0,Ft=Dt=ht=null,Eu=!1,Tu=0,cm.current=null,l===null||l.return===null){Vt=1,Cu=o,St=null;break}e:{var _=i,I=l.return,P=l,x=o;if(o=Ht,P.flags|=32768,x!==null&&typeof x=="object"&&typeof x.then=="function"){var $=x,ee=P,ne=ee.tag;if((ee.mode&1)===0&&(ne===0||ne===11||ne===15)){var X=ee.alternate;X?(ee.updateQueue=X.updateQueue,ee.memoizedState=X.memoizedState,ee.lanes=X.lanes):(ee.updateQueue=null,ee.memoizedState=null)}var fe=$v(I);if(fe!==null){fe.flags&=-257,Wv(fe,I,P,_,o),fe.mode&1&&qv(_,$,o),o=fe,x=$;var me=o.updateQueue;if(me===null){var _e=new Set;_e.add(x),o.updateQueue=_e}else me.add(x);break e}else{if((o&1)===0){qv(_,$,o),vm();break e}x=Error(t(426))}}else if(st&&P.mode&1){var vt=$v(I);if(vt!==null){(vt.flags&65536)===0&&(vt.flags|=256),Wv(vt,I,P,_,o),Np(xa(x,P));break e}}_=x=xa(x,P),Vt!==4&&(Vt=2),ku===null?ku=[_]:ku.push(_),_=I;do{switch(_.tag){case 3:_.flags|=65536,o&=-o,_.lanes|=o;var z=Bv(_,x,o);cv(_,z);break e;case 1:P=x;var O=_.type,q=_.stateNode;if((_.flags&128)===0&&(typeof O.getDerivedStateFromError=="function"||q!==null&&typeof q.componentDidCatch=="function"&&(Ki===null||!Ki.has(q)))){_.flags|=65536,o&=-o,_.lanes|=o;var ie=zv(_,P,o);cv(_,ie);break e}}_=_.return}while(_!==null)}Ew(l)}catch(ye){o=ye,St===l&&l!==null&&(St=l=l.return);continue}break}while(!0)}function ww(){var i=rd.current;return rd.current=Xh,i===null?Xh:i}function vm(){(Vt===0||Vt===3||Vt===2)&&(Vt=4),Ut===null||(ro&268435455)===0&&(id&268435455)===0||Yi(Ut,Ht)}function cd(i,o){var l=Ue;Ue|=2;var h=ww();(Ut!==i||Ht!==o)&&(mi=null,so(i,o));do try{YP();break}catch(p){vw(i,p)}while(!0);if(bp(),Ue=l,rd.current=h,St!==null)throw Error(t(261));return Ut=null,Ht=0,Vt}function YP(){for(;St!==null;)Iw(St)}function XP(){for(;St!==null&&!ah();)Iw(St)}function Iw(i){var o=Aw(i.alternate,i,Ln);i.memoizedProps=i.pendingProps,o===null?Ew(i):St=o,cm.current=null}function Ew(i){var o=i;do{var l=o.alternate;if(i=o.return,(o.flags&32768)===0){if(l=$P(l,o,Ln),l!==null){St=l;return}}else{if(l=WP(l,o),l!==null){l.flags&=32767,St=l;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{Vt=6,St=null;return}}if(o=o.sibling,o!==null){St=o;return}St=o=i}while(o!==null);Vt===0&&(Vt=5)}function oo(i,o,l){var h=Oe,p=Jn.transition;try{Jn.transition=null,Oe=1,ZP(i,o,l,h)}finally{Jn.transition=p,Oe=h}return null}function ZP(i,o,l,h){do Oa();while(Qi!==null);if((Ue&6)!==0)throw Error(t(327));l=i.finishedWork;var p=i.finishedLanes;if(l===null)return null;if(i.finishedWork=null,i.finishedLanes=0,l===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var _=l.lanes|l.childLanes;if(Qe(i,_),i===Ut&&(St=Ut=null,Ht=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||od||(od=!0,Rw(qn,function(){return Oa(),null})),_=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||_){_=Jn.transition,Jn.transition=null;var I=Oe;Oe=1;var P=Ue;Ue|=4,cm.current=null,HP(i,l),dw(l,i),vP(vp),Fi=!!yp,vp=yp=null,i.current=l,KP(l),np(),Ue=P,Oe=I,Jn.transition=_}else i.current=l;if(od&&(od=!1,Qi=i,ad=p),_=i.pendingLanes,_===0&&(Ki=null),ch(l.stateNode),Sn(i,Je()),o!==null)for(h=i.onRecoverableError,l=0;l<o.length;l++)p=o[l],h(p.value,{componentStack:p.stack,digest:p.digest});if(sd)throw sd=!1,i=fm,fm=null,i;return(ad&1)!==0&&i.tag!==0&&Oa(),_=i.pendingLanes,(_&1)!==0?i===pm?Nu++:(Nu=0,pm=i):Nu=0,$i(),null}function Oa(){if(Qi!==null){var i=Li(ad),o=Jn.transition,l=Oe;try{if(Jn.transition=null,Oe=16>i?16:i,Qi===null)var h=!1;else{if(i=Qi,Qi=null,ad=0,(Ue&6)!==0)throw Error(t(331));var p=Ue;for(Ue|=4,pe=i.current;pe!==null;){var _=pe,I=_.child;if((pe.flags&16)!==0){var P=_.deletions;if(P!==null){for(var x=0;x<P.length;x++){var $=P[x];for(pe=$;pe!==null;){var ee=pe;switch(ee.tag){case 0:case 11:case 15:Pu(8,ee,_)}var ne=ee.child;if(ne!==null)ne.return=ee,pe=ne;else for(;pe!==null;){ee=pe;var X=ee.sibling,fe=ee.return;if(aw(ee),ee===$){pe=null;break}if(X!==null){X.return=fe,pe=X;break}pe=fe}}}var me=_.alternate;if(me!==null){var _e=me.child;if(_e!==null){me.child=null;do{var vt=_e.sibling;_e.sibling=null,_e=vt}while(_e!==null)}}pe=_}}if((_.subtreeFlags&2064)!==0&&I!==null)I.return=_,pe=I;else e:for(;pe!==null;){if(_=pe,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:Pu(9,_,_.return)}var z=_.sibling;if(z!==null){z.return=_.return,pe=z;break e}pe=_.return}}var O=i.current;for(pe=O;pe!==null;){I=pe;var q=I.child;if((I.subtreeFlags&2064)!==0&&q!==null)q.return=I,pe=q;else e:for(I=O;pe!==null;){if(P=pe,(P.flags&2048)!==0)try{switch(P.tag){case 0:case 11:case 15:nd(9,P)}}catch(ye){pt(P,P.return,ye)}if(P===I){pe=null;break e}var ie=P.sibling;if(ie!==null){ie.return=P.return,pe=ie;break e}pe=P.return}}if(Ue=p,$i(),Nn&&typeof Nn.onPostCommitFiberRoot=="function")try{Nn.onPostCommitFiberRoot(qs,i)}catch{}h=!0}return h}finally{Oe=l,Jn.transition=o}}return!1}function Tw(i,o,l){o=xa(l,o),o=Bv(i,o,1),i=Gi(i,o,1),o=dn(),i!==null&&(Vi(i,1,o),Sn(i,o))}function pt(i,o,l){if(i.tag===3)Tw(i,i,l);else for(;o!==null;){if(o.tag===3){Tw(o,i,l);break}else if(o.tag===1){var h=o.stateNode;if(typeof o.type.getDerivedStateFromError=="function"||typeof h.componentDidCatch=="function"&&(Ki===null||!Ki.has(h))){i=xa(l,i),i=zv(o,i,1),o=Gi(o,i,1),i=dn(),o!==null&&(Vi(o,1,i),Sn(o,i));break}}o=o.return}}function e0(i,o,l){var h=i.pingCache;h!==null&&h.delete(o),o=dn(),i.pingedLanes|=i.suspendedLanes&l,Ut===i&&(Ht&l)===l&&(Vt===4||Vt===3&&(Ht&130023424)===Ht&&500>Je()-dm?so(i,0):hm|=l),Sn(i,o)}function Sw(i,o){o===0&&((i.mode&1)===0?o=1:(o=ia,ia<<=1,(ia&130023424)===0&&(ia=4194304)));var l=dn();i=di(i,o),i!==null&&(Vi(i,o,l),Sn(i,l))}function t0(i){var o=i.memoizedState,l=0;o!==null&&(l=o.retryLane),Sw(i,l)}function n0(i,o){var l=0;switch(i.tag){case 13:var h=i.stateNode,p=i.memoizedState;p!==null&&(l=p.retryLane);break;case 19:h=i.stateNode;break;default:throw Error(t(314))}h!==null&&h.delete(o),Sw(i,l)}var Aw;Aw=function(i,o,l){if(i!==null)if(i.memoizedProps!==o.pendingProps||wn.current)En=!0;else{if((i.lanes&l)===0&&(o.flags&128)===0)return En=!1,qP(i,o,l);En=(i.flags&131072)!==0}else En=!1,st&&(o.flags&1048576)!==0&&rv(o,Uh,o.index);switch(o.lanes=0,o.tag){case 2:var h=o.type;ed(i,o),i=o.pendingProps;var p=Ta(o,Zt.current);Ca(o,l),p=Wp(null,o,h,i,p,l);var _=Gp();return o.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(o.tag=1,o.memoizedState=null,o.updateQueue=null,In(h)?(_=!0,Lh(o)):_=!1,o.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Lp(o),p.updater=Wh,o.stateNode=p,p._reactInternals=o,Fp(o,h,i,l),o=em(null,o,h,!0,_,l)):(o.tag=0,st&&_&&Rp(o),hn(null,o,p,l),o=o.child),o;case 16:h=o.elementType;e:{switch(ed(i,o),i=o.pendingProps,p=h._init,h=p(h._payload),o.type=h,p=o.tag=i0(h),i=dr(h,i),p){case 0:o=Zp(null,o,h,i,l);break e;case 1:o=Yv(null,o,h,i,l);break e;case 11:o=Gv(null,o,h,i,l);break e;case 14:o=Hv(null,o,h,dr(h.type,i),l);break e}throw Error(t(306,h,""))}return o;case 0:return h=o.type,p=o.pendingProps,p=o.elementType===h?p:dr(h,p),Zp(i,o,h,p,l);case 1:return h=o.type,p=o.pendingProps,p=o.elementType===h?p:dr(h,p),Yv(i,o,h,p,l);case 3:e:{if(Xv(o),i===null)throw Error(t(387));h=o.pendingProps,_=o.memoizedState,p=_.element,uv(i,o),$h(o,h,null,l);var I=o.memoizedState;if(h=I.element,_.isDehydrated)if(_={element:h,isDehydrated:!1,cache:I.cache,pendingSuspenseBoundaries:I.pendingSuspenseBoundaries,transitions:I.transitions},o.updateQueue.baseState=_,o.memoizedState=_,o.flags&256){p=xa(Error(t(423)),o),o=Zv(i,o,h,l,p);break e}else if(h!==p){p=xa(Error(t(424)),o),o=Zv(i,o,h,l,p);break e}else for(On=Bi(o.stateNode.containerInfo.firstChild),Vn=o,st=!0,hr=null,l=yv(o,null,h,l),o.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ra(),h===p){o=pi(i,o,l);break e}hn(i,o,h,l)}o=o.child}return o;case 5:return vv(o),i===null&&kp(o),h=o.type,p=o.pendingProps,_=i!==null?i.memoizedProps:null,I=p.children,wp(h,p)?I=null:_!==null&&wp(h,_)&&(o.flags|=32),Jv(i,o),hn(i,o,I,l),o.child;case 6:return i===null&&kp(o),null;case 13:return ew(i,o,l);case 4:return Up(o,o.stateNode.containerInfo),h=o.pendingProps,i===null?o.child=ka(o,null,h,l):hn(i,o,h,l),o.child;case 11:return h=o.type,p=o.pendingProps,p=o.elementType===h?p:dr(h,p),Gv(i,o,h,p,l);case 7:return hn(i,o,o.pendingProps,l),o.child;case 8:return hn(i,o,o.pendingProps.children,l),o.child;case 12:return hn(i,o,o.pendingProps.children,l),o.child;case 10:e:{if(h=o.type._context,p=o.pendingProps,_=o.memoizedProps,I=p.value,Ye(Bh,h._currentValue),h._currentValue=I,_!==null)if(cr(_.value,I)){if(_.children===p.children&&!wn.current){o=pi(i,o,l);break e}}else for(_=o.child,_!==null&&(_.return=o);_!==null;){var P=_.dependencies;if(P!==null){I=_.child;for(var x=P.firstContext;x!==null;){if(x.context===h){if(_.tag===1){x=fi(-1,l&-l),x.tag=2;var $=_.updateQueue;if($!==null){$=$.shared;var ee=$.pending;ee===null?x.next=x:(x.next=ee.next,ee.next=x),$.pending=x}}_.lanes|=l,x=_.alternate,x!==null&&(x.lanes|=l),Vp(_.return,l,o),P.lanes|=l;break}x=x.next}}else if(_.tag===10)I=_.type===o.type?null:_.child;else if(_.tag===18){if(I=_.return,I===null)throw Error(t(341));I.lanes|=l,P=I.alternate,P!==null&&(P.lanes|=l),Vp(I,l,o),I=_.sibling}else I=_.child;if(I!==null)I.return=_;else for(I=_;I!==null;){if(I===o){I=null;break}if(_=I.sibling,_!==null){_.return=I.return,I=_;break}I=I.return}_=I}hn(i,o,p.children,l),o=o.child}return o;case 9:return p=o.type,h=o.pendingProps.children,Ca(o,l),p=Kn(p),h=h(p),o.flags|=1,hn(i,o,h,l),o.child;case 14:return h=o.type,p=dr(h,o.pendingProps),p=dr(h.type,p),Hv(i,o,h,p,l);case 15:return Kv(i,o,o.type,o.pendingProps,l);case 17:return h=o.type,p=o.pendingProps,p=o.elementType===h?p:dr(h,p),ed(i,o),o.tag=1,In(h)?(i=!0,Lh(o)):i=!1,Ca(o,l),pv(o,h,p),Fp(o,h,p,l),em(null,o,h,!0,i,l);case 19:return nw(i,o,l);case 22:return Qv(i,o,l)}throw Error(t(156,o.tag))};function Rw(i,o){return na(i,o)}function r0(i,o,l,h){this.tag=i,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=o,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=h,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(i,o,l,h){return new r0(i,o,l,h)}function wm(i){return i=i.prototype,!(!i||!i.isReactComponent)}function i0(i){if(typeof i=="function")return wm(i)?1:0;if(i!=null){if(i=i.$$typeof,i===U)return 11;if(i===Ct)return 14}return 2}function Xi(i,o){var l=i.alternate;return l===null?(l=Yn(i.tag,o,i.key,i.mode),l.elementType=i.elementType,l.type=i.type,l.stateNode=i.stateNode,l.alternate=i,i.alternate=l):(l.pendingProps=o,l.type=i.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=i.flags&14680064,l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,o=i.dependencies,l.dependencies=o===null?null:{lanes:o.lanes,firstContext:o.firstContext},l.sibling=i.sibling,l.index=i.index,l.ref=i.ref,l}function hd(i,o,l,h,p,_){var I=2;if(h=i,typeof i=="function")wm(i)&&(I=1);else if(typeof i=="string")I=5;else e:switch(i){case b:return ao(l.children,p,_,o);case S:I=8,p|=8;break;case C:return i=Yn(12,l,o,p|2),i.elementType=C,i.lanes=_,i;case k:return i=Yn(13,l,o,p),i.elementType=k,i.lanes=_,i;case rt:return i=Yn(19,l,o,p),i.elementType=rt,i.lanes=_,i;case ce:return dd(l,p,_,o);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case D:I=10;break e;case L:I=9;break e;case U:I=11;break e;case Ct:I=14;break e;case kt:I=16,h=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return o=Yn(I,l,o,p),o.elementType=i,o.type=h,o.lanes=_,o}function ao(i,o,l,h){return i=Yn(7,i,h,o),i.lanes=l,i}function dd(i,o,l,h){return i=Yn(22,i,h,o),i.elementType=ce,i.lanes=l,i.stateNode={isHidden:!1},i}function Im(i,o,l){return i=Yn(6,i,null,o),i.lanes=l,i}function Em(i,o,l){return o=Yn(4,i.children!==null?i.children:[],i.key,o),o.lanes=l,o.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},o}function s0(i,o,l,h,p){this.tag=o,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Di(0),this.expirationTimes=Di(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Di(0),this.identifierPrefix=h,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Tm(i,o,l,h,p,_,I,P,x){return i=new s0(i,o,l,P,x),o===1?(o=1,_===!0&&(o|=8)):o=0,_=Yn(3,null,null,o),i.current=_,_.stateNode=i,_.memoizedState={element:h,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Lp(_),i}function o0(i,o,l){var h=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:we,key:h==null?null:""+h,children:i,containerInfo:o,implementation:l}}function Pw(i){if(!i)return qi;i=i._reactInternals;e:{if(rr(i)!==i||i.tag!==1)throw Error(t(170));var o=i;do{switch(o.tag){case 3:o=o.stateNode.context;break e;case 1:if(In(o.type)){o=o.stateNode.__reactInternalMemoizedMergedChildContext;break e}}o=o.return}while(o!==null);throw Error(t(171))}if(i.tag===1){var l=i.type;if(In(l))return ev(i,l,o)}return o}function Cw(i,o,l,h,p,_,I,P,x){return i=Tm(l,h,!0,i,p,_,I,P,x),i.context=Pw(null),l=i.current,h=dn(),p=Ji(l),_=fi(h,p),_.callback=o??null,Gi(l,_,p),i.current.lanes=p,Vi(i,p,h),Sn(i,h),i}function fd(i,o,l,h){var p=o.current,_=dn(),I=Ji(p);return l=Pw(l),o.context===null?o.context=l:o.pendingContext=l,o=fi(_,I),o.payload={element:i},h=h===void 0?null:h,h!==null&&(o.callback=h),i=Gi(p,o,I),i!==null&&(mr(i,p,I,_),qh(i,p,I)),I}function pd(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function kw(i,o){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var l=i.retryLane;i.retryLane=l!==0&&l<o?l:o}}function Sm(i,o){kw(i,o),(i=i.alternate)&&kw(i,o)}function a0(){return null}var Nw=typeof reportError=="function"?reportError:function(i){console.error(i)};function Am(i){this._internalRoot=i}md.prototype.render=Am.prototype.render=function(i){var o=this._internalRoot;if(o===null)throw Error(t(409));fd(i,o,null,null)},md.prototype.unmount=Am.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var o=i.containerInfo;io(function(){fd(null,i,null,null)}),o[li]=null}};function md(i){this._internalRoot=i}md.prototype.unstable_scheduleHydration=function(i){if(i){var o=mh();i={blockedOn:null,target:i,priority:o};for(var l=0;l<Pr.length&&o!==0&&o<Pr[l].priority;l++);Pr.splice(l,0,i),l===0&&yh(i)}};function Rm(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function gd(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function xw(){}function l0(i,o,l,h,p){if(p){if(typeof h=="function"){var _=h;h=function(){var $=pd(I);_.call($)}}var I=Cw(o,h,i,0,null,!1,!1,"",xw);return i._reactRootContainer=I,i[li]=I.current,pu(i.nodeType===8?i.parentNode:i),io(),I}for(;p=i.lastChild;)i.removeChild(p);if(typeof h=="function"){var P=h;h=function(){var $=pd(x);P.call($)}}var x=Tm(i,0,!1,null,null,!1,!1,"",xw);return i._reactRootContainer=x,i[li]=x.current,pu(i.nodeType===8?i.parentNode:i),io(function(){fd(o,x,l,h)}),x}function _d(i,o,l,h,p){var _=l._reactRootContainer;if(_){var I=_;if(typeof p=="function"){var P=p;p=function(){var x=pd(I);P.call(x)}}fd(o,I,i,p)}else I=l0(l,o,i,p,h);return pd(I)}fh=function(i){switch(i.tag){case 3:var o=i.stateNode;if(o.current.memoizedState.isDehydrated){var l=bi(o.pendingLanes);l!==0&&(Oi(o,l|1),Sn(o,Je()),(Ue&6)===0&&(Va=Je()+500,$i()))}break;case 13:io(function(){var h=di(i,1);if(h!==null){var p=dn();mr(h,i,1,p)}}),Sm(i,1)}},sa=function(i){if(i.tag===13){var o=di(i,134217728);if(o!==null){var l=dn();mr(o,i,134217728,l)}Sm(i,134217728)}},ph=function(i){if(i.tag===13){var o=Ji(i),l=di(i,o);if(l!==null){var h=dn();mr(l,i,o,h)}Sm(i,o)}},mh=function(){return Oe},gh=function(i,o){var l=Oe;try{return Oe=i,o()}finally{Oe=l}},Jo=function(i,o,l){switch(o){case"input":if(Ul(i,l),o=l.name,l.type==="radio"&&o!=null){for(l=i;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+o)+'][type="radio"]'),o=0;o<l.length;o++){var h=l[o];if(h!==i&&h.form===i.form){var p=Vh(h);if(!p)throw Error(t(90));$o(h),Ul(h,p)}}}break;case"textarea":Ko(i,l);break;case"select":o=l.value,o!=null&&ei(i,!!l.multiple,o,!1)}},Fs=_m,Ql=io;var u0={usingClientEntryPoint:!1,Events:[_u,Ia,Vh,Ar,Kl,_m]},xu={findFiberByHostInstance:Js,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},c0={bundleType:xu.bundleType,version:xu.version,rendererPackageName:xu.rendererPackageName,rendererConfig:xu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:he.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=Xl(i),i===null?null:i.stateNode},findFiberByHostInstance:xu.findFiberByHostInstance||a0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yd.isDisabled&&yd.supportsFiber)try{qs=yd.inject(c0),Nn=yd}catch{}}return An.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=u0,An.createPortal=function(i,o){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Rm(o))throw Error(t(200));return o0(i,o,null,l)},An.createRoot=function(i,o){if(!Rm(i))throw Error(t(299));var l=!1,h="",p=Nw;return o!=null&&(o.unstable_strictMode===!0&&(l=!0),o.identifierPrefix!==void 0&&(h=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),o=Tm(i,1,!1,null,null,l,!1,h,p),i[li]=o.current,pu(i.nodeType===8?i.parentNode:i),new Am(o)},An.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var o=i._reactInternals;if(o===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=Xl(o),i=i===null?null:i.stateNode,i},An.flushSync=function(i){return io(i)},An.hydrate=function(i,o,l){if(!gd(o))throw Error(t(200));return _d(null,i,o,!0,l)},An.hydrateRoot=function(i,o,l){if(!Rm(i))throw Error(t(405));var h=l!=null&&l.hydratedSources||null,p=!1,_="",I=Nw;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(_=l.identifierPrefix),l.onRecoverableError!==void 0&&(I=l.onRecoverableError)),o=Cw(o,null,i,1,l??null,p,!1,_,I),i[li]=o.current,pu(i),h)for(i=0;i<h.length;i++)l=h[i],p=l._getVersion,p=p(l._source),o.mutableSourceEagerHydrationData==null?o.mutableSourceEagerHydrationData=[l,p]:o.mutableSourceEagerHydrationData.push(l,p);return new md(o)},An.render=function(i,o,l){if(!gd(o))throw Error(t(200));return _d(null,i,o,!1,l)},An.unmountComponentAtNode=function(i){if(!gd(i))throw Error(t(40));return i._reactRootContainer?(io(function(){_d(null,null,i,!1,function(){i._reactRootContainer=null,i[li]=null})}),!0):!1},An.unstable_batchedUpdates=_m,An.unstable_renderSubtreeIntoContainer=function(i,o,l,h){if(!gd(l))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return _d(i,o,l,!1,h)},An.version="18.2.0-next-9e3b772b8-20220608",An}var Uw;function y0(){if(Uw)return km.exports;Uw=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),km.exports=_0(),km.exports}var jw;function v0(){if(jw)return vd;jw=1;var r=y0();return vd.createRoot=r.createRoot,vd.hydrateRoot=r.hydrateRoot,vd}var w0=v0();const I0=()=>{};var Bw={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YE=function(r){const e=[];let t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},E0=function(r){const e=[];let t=0,n=0;for(;t<r.length;){const s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){const a=r[t++];e[n++]=String.fromCharCode((s&31)<<6|a&63)}else if(s>239&&s<365){const a=r[t++],u=r[t++],d=r[t++],f=((s&7)<<18|(a&63)<<12|(u&63)<<6|d&63)-65536;e[n++]=String.fromCharCode(55296+(f>>10)),e[n++]=String.fromCharCode(56320+(f&1023))}else{const a=r[t++],u=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(a&63)<<6|u&63)}}return e.join("")},XE={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){const a=r[s],u=s+1<r.length,d=u?r[s+1]:0,f=s+2<r.length,m=f?r[s+2]:0,y=a>>2,w=(a&3)<<4|d>>4;let E=(d&15)<<2|m>>6,R=m&63;f||(R=64,u||(E=64)),n.push(t[y],t[w],t[E],t[R])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(YE(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):E0(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){const a=t[r.charAt(s++)],d=s<r.length?t[r.charAt(s)]:0;++s;const m=s<r.length?t[r.charAt(s)]:64;++s;const w=s<r.length?t[r.charAt(s)]:64;if(++s,a==null||d==null||m==null||w==null)throw new T0;const E=a<<2|d>>4;if(n.push(E),m!==64){const R=d<<4&240|m>>2;if(n.push(R),w!==64){const M=m<<6&192|w;n.push(M)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class T0 extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const S0=function(r){const e=YE(r);return XE.encodeByteArray(e,!0)},qd=function(r){return S0(r).replace(/\./g,"")},jg=function(r){try{return XE.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function $d(r,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const t=e;return new Date(t.getTime());case Object:r===void 0&&(r={});break;case Array:r=[];break;default:return e}for(const t in e)!e.hasOwnProperty(t)||!A0(t)||(r[t]=$d(r[t],e[t]));return r}function A0(r){return r!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R0=()=>Bg().__FIREBASE_DEFAULTS__,P0=()=>{if(typeof process>"u"||typeof Bw>"u")return;const r=Bw.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},C0=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&jg(r[1]);return e&&JSON.parse(e)},zg=()=>{try{return I0()||R0()||P0()||C0()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},qg=()=>{var r;return(r=zg())==null?void 0:r.config},k0=r=>{var e;return(e=zg())==null?void 0:e[`_${r}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N0{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Al(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ZE(r){return(await fetch(r,{credentials:"include"})).ok}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function x0(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,a=r.sub||r.user_id;if(!a)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const u={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:a,user_id:a,firebase:{sign_in_provider:"custom",identities:{}},...r};return[qd(JSON.stringify(t)),qd(JSON.stringify(u)),""].join(".")}const Yu={};function b0(){const r={prod:[],emulator:[]};for(const e of Object.keys(Yu))Yu[e]?r.emulator.push(e):r.prod.push(e);return r}function D0(r){let e=document.getElementById(r),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",r),t=!0),{created:t,element:e}}let zw=!1;function eT(r,e){if(typeof window>"u"||typeof document>"u"||!Al(window.location.host)||Yu[r]===e||Yu[r]||zw)return;Yu[r]=e;function t(E){return`__firebase__banner__${E}`}const n="__firebase__banner",a=b0().prod.length>0;function u(){const E=document.getElementById(n);E&&E.remove()}function d(E){E.style.display="flex",E.style.background="#7faaf0",E.style.position="fixed",E.style.bottom="5px",E.style.left="5px",E.style.padding=".5em",E.style.borderRadius="5px",E.style.alignItems="center"}function f(E,R){E.setAttribute("width","24"),E.setAttribute("id",R),E.setAttribute("height","24"),E.setAttribute("viewBox","0 0 24 24"),E.setAttribute("fill","none"),E.style.marginLeft="-6px"}function m(){const E=document.createElement("span");return E.style.cursor="pointer",E.style.marginLeft="16px",E.style.fontSize="24px",E.innerHTML=" &times;",E.onclick=()=>{zw=!0,u()},E}function y(E,R){E.setAttribute("id",R),E.innerText="Learn more",E.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",E.setAttribute("target","__blank"),E.style.paddingLeft="5px",E.style.textDecoration="underline"}function w(){const E=D0(n),R=t("text"),M=document.getElementById(R)||document.createElement("span"),V=t("learnmore"),F=document.getElementById(V)||document.createElement("a"),Y=t("preprendIcon"),K=document.getElementById(Y)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(E.created){const re=E.element;d(re),y(F,V);const he=m();f(K,Y),re.append(K,M,F,he),document.body.appendChild(re)}a?(M.innerText="Preview backend disconnected.",K.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(K.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,M.innerText="Preview backend running in this workspace."),M.setAttribute("id",R)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",w):w()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function V0(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(dt())}function gf(){var e;const r=(e=zg())==null?void 0:e.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function O0(){return typeof window<"u"||tT()}function tT(){return typeof WorkerGlobalScope<"u"&&typeof self<"u"&&self instanceof WorkerGlobalScope}function L0(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function nT(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function $g(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function rT(){const r=dt();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function iT(){return!gf()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function sT(){return!gf()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function dc(){try{return typeof indexedDB=="object"}catch{return!1}}function M0(){return new Promise((r,e)=>{try{let t=!0;const n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var a;e(((a=s.error)==null?void 0:a.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const F0="FirebaseError";class mn extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=F0,Object.setPrototypeOf(this,mn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Mo.prototype.create)}}class Mo{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},s=`${this.service}/${e}`,a=this.errors[e],u=a?U0(a,n):"Error",d=`${this.serviceName}: ${u} (${s}).`;return new mn(s,d,n)}}function U0(r,e){return r.replace(j0,(t,n)=>{const s=e[n];return s!=null?String(s):`<${n}?>`})}const j0=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qw(r,e){return Object.prototype.hasOwnProperty.call(r,e)}function B0(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function ps(r,e){if(r===e)return!0;const t=Object.keys(r),n=Object.keys(e);for(const s of t){if(!n.includes(s))return!1;const a=r[s],u=e[s];if($w(a)&&$w(u)){if(!ps(a,u))return!1}else if(a!==u)return!1}for(const s of n)if(!t.includes(s))return!1;return!0}function $w(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rl(r){const e=[];for(const[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Ka(r){const e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){const[s,a]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(a)}}),e}function qu(r){const e=r.indexOf("?");if(!e)return"";const t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function oT(r,e){const t=new z0(r,e);return t.subscribe.bind(t)}class z0{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");q0(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=bm),s.error===void 0&&(s.error=bm),s.complete===void 0&&(s.complete=bm);const a=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),a}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function q0(r,e){if(typeof r!="object"||r===null)return!1;for(const t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function bm(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Se(r){return r&&r._delegate?r._delegate:r}class Kr{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uo="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $0{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const n=new N0;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),n=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(G0(e))try{this.getOrInitializeService({instanceIdentifier:uo})}catch{}for(const[t,n]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const a=this.getOrInitializeService({instanceIdentifier:s});n.resolve(a)}catch{}}}}clearInstance(e=uo){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=uo){return this.instances.has(e)}getOptions(e=uo){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[a,u]of this.instancesDeferred.entries()){const d=this.normalizeInstanceIdentifier(a);n===d&&u.resolve(s)}return s}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);const a=this.instances.get(n);return a&&e(a,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:W0(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=uo){return this.component?this.component.multipleInstances?e:uo:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function W0(r){return r===uo?void 0:r}function G0(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aT{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new $0(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wg=[];var be;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(be||(be={}));const lT={debug:be.DEBUG,verbose:be.VERBOSE,info:be.INFO,warn:be.WARN,error:be.ERROR,silent:be.SILENT},H0=be.INFO,K0={[be.DEBUG]:"log",[be.VERBOSE]:"log",[be.INFO]:"info",[be.WARN]:"warn",[be.ERROR]:"error"},Q0=(r,e,...t)=>{if(e<r.logLevel)return;const n=new Date().toISOString(),s=K0[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class _f{constructor(e){this.name=e,this._logLevel=H0,this._logHandler=Q0,this._userLogHandler=null,Wg.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in be))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?lT[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,be.DEBUG,...e),this._logHandler(this,be.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,be.VERBOSE,...e),this._logHandler(this,be.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,be.INFO,...e),this._logHandler(this,be.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,be.WARN,...e),this._logHandler(this,be.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,be.ERROR,...e),this._logHandler(this,be.ERROR,...e)}}function J0(r){Wg.forEach(e=>{e.setLogLevel(r)})}function Y0(r,e){for(const t of Wg){let n=null;e&&e.level&&(n=lT[e.level]),r===null?t.userLogHandler=null:t.userLogHandler=(s,a,...u)=>{const d=u.map(f=>{if(f==null)return null;if(typeof f=="string")return f;if(typeof f=="number"||typeof f=="boolean")return f.toString();if(f instanceof Error)return f.message;try{return JSON.stringify(f)}catch{return null}}).filter(f=>f).join(" ");a>=(n??s.logLevel)&&r({level:be[a].toLowerCase(),message:d,args:u,type:s.name})}}}const X0=(r,e)=>e.some(t=>r instanceof t);let Ww,Gw;function Z0(){return Ww||(Ww=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function eC(){return Gw||(Gw=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const uT=new WeakMap,Xm=new WeakMap,cT=new WeakMap,Dm=new WeakMap,Gg=new WeakMap;function tC(r){const e=new Promise((t,n)=>{const s=()=>{r.removeEventListener("success",a),r.removeEventListener("error",u)},a=()=>{t(us(r.result)),s()},u=()=>{n(r.error),s()};r.addEventListener("success",a),r.addEventListener("error",u)});return e.then(t=>{t instanceof IDBCursor&&uT.set(t,r)}).catch(()=>{}),Gg.set(e,r),e}function nC(r){if(Xm.has(r))return;const e=new Promise((t,n)=>{const s=()=>{r.removeEventListener("complete",a),r.removeEventListener("error",u),r.removeEventListener("abort",u)},a=()=>{t(),s()},u=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",a),r.addEventListener("error",u),r.addEventListener("abort",u)});Xm.set(r,e)}let Zm={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Xm.get(r);if(e==="objectStoreNames")return r.objectStoreNames||cT.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return us(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function rC(r){Zm=r(Zm)}function iC(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const n=r.call(Vm(this),e,...t);return cT.set(n,e.sort?e.sort():[e]),us(n)}:eC().includes(r)?function(...e){return r.apply(Vm(this),e),us(uT.get(this))}:function(...e){return us(r.apply(Vm(this),e))}}function sC(r){return typeof r=="function"?iC(r):(r instanceof IDBTransaction&&nC(r),X0(r,Z0())?new Proxy(r,Zm):r)}function us(r){if(r instanceof IDBRequest)return tC(r);if(Dm.has(r))return Dm.get(r);const e=sC(r);return e!==r&&(Dm.set(r,e),Gg.set(e,r)),e}const Vm=r=>Gg.get(r);function oC(r,e,{blocked:t,upgrade:n,blocking:s,terminated:a}={}){const u=indexedDB.open(r,e),d=us(u);return n&&u.addEventListener("upgradeneeded",f=>{n(us(u.result),f.oldVersion,f.newVersion,us(u.transaction),f)}),t&&u.addEventListener("blocked",f=>t(f.oldVersion,f.newVersion,f)),d.then(f=>{a&&f.addEventListener("close",()=>a()),s&&f.addEventListener("versionchange",m=>s(m.oldVersion,m.newVersion,m))}).catch(()=>{}),d}const aC=["get","getKey","getAll","getAllKeys","count"],lC=["put","add","delete","clear"],Om=new Map;function Hw(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(Om.get(e))return Om.get(e);const t=e.replace(/FromIndex$/,""),n=e!==t,s=lC.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||aC.includes(t)))return;const a=async function(u,...d){const f=this.transaction(u,s?"readwrite":"readonly");let m=f.store;return n&&(m=m.index(d.shift())),(await Promise.all([m[t](...d),s&&f.done]))[0]};return Om.set(e,a),a}rC(r=>({...r,get:(e,t,n)=>Hw(e,t)||r.get(e,t,n),has:(e,t)=>!!Hw(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uC{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(cC(t)){const n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}}function cC(r){const e=r.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Wd="@firebase/app",eg="0.14.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vi=new _f("@firebase/app"),hC="@firebase/app-compat",dC="@firebase/analytics-compat",fC="@firebase/analytics",pC="@firebase/app-check-compat",mC="@firebase/app-check",gC="@firebase/auth",_C="@firebase/auth-compat",yC="@firebase/database",vC="@firebase/data-connect",wC="@firebase/database-compat",IC="@firebase/functions",EC="@firebase/functions-compat",TC="@firebase/installations",SC="@firebase/installations-compat",AC="@firebase/messaging",RC="@firebase/messaging-compat",PC="@firebase/performance",CC="@firebase/performance-compat",kC="@firebase/remote-config",NC="@firebase/remote-config-compat",xC="@firebase/storage",bC="@firebase/storage-compat",DC="@firebase/firestore",VC="@firebase/ai",OC="@firebase/firestore-compat",LC="firebase",MC="12.1.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ms="[DEFAULT]",FC={[Wd]:"fire-core",[hC]:"fire-core-compat",[fC]:"fire-analytics",[dC]:"fire-analytics-compat",[mC]:"fire-app-check",[pC]:"fire-app-check-compat",[gC]:"fire-auth",[_C]:"fire-auth-compat",[yC]:"fire-rtdb",[vC]:"fire-data-connect",[wC]:"fire-rtdb-compat",[IC]:"fire-fn",[EC]:"fire-fn-compat",[TC]:"fire-iid",[SC]:"fire-iid-compat",[AC]:"fire-fcm",[RC]:"fire-fcm-compat",[PC]:"fire-perf",[CC]:"fire-perf-compat",[kC]:"fire-rc",[NC]:"fire-rc-compat",[xC]:"fire-gcs",[bC]:"fire-gcs-compat",[DC]:"fire-fst",[OC]:"fire-fst-compat",[VC]:"fire-vertex","fire-js":"fire-js",[LC]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gs=new Map,tl=new Map,nl=new Map;function fc(r,e){try{r.container.addComponent(e)}catch(t){vi.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function hT(r,e){r.container.addOrOverwriteComponent(e)}function _s(r){const e=r.name;if(nl.has(e))return vi.debug(`There were multiple attempts to register component ${e}.`),!1;nl.set(e,r);for(const t of gs.values())fc(t,r);for(const t of tl.values())fc(t,r);return!0}function dT(r,e){const t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function UC(r,e,t=ms){dT(r,e).clearInstance(t)}function Hg(r){return r.options!==void 0}function fT(r){return Hg(r)?!1:"authIdToken"in r||"appCheckToken"in r||"releaseOnDeref"in r||"automaticDataCollectionEnabled"in r}function at(r){return r==null?!1:r.settings!==void 0}function jC(){nl.clear()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BC={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},jn=new Mo("app","Firebase",BC);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let pT=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Kr("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw jn.create("app-deleted",{appName:this._name})}};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kw(r,e){const t=jg(r.split(".")[1]);if(t===null){console.error(`FirebaseServerApp ${e} is invalid: second part could not be parsed.`);return}if(JSON.parse(t).exp===void 0){console.error(`FirebaseServerApp ${e} is invalid: expiration claim could not be parsed`);return}const s=JSON.parse(t).exp*1e3,a=new Date().getTime();s-a<=0&&console.error(`FirebaseServerApp ${e} is invalid: the token has expired.`)}class zC extends pT{constructor(e,t,n,s){const a=t.automaticDataCollectionEnabled!==void 0?t.automaticDataCollectionEnabled:!0,u={name:n,automaticDataCollectionEnabled:a};if(e.apiKey!==void 0)super(e,u,s);else{const d=e;super(d.options,u,s)}this._serverConfig={automaticDataCollectionEnabled:a,...t},this._serverConfig.authIdToken&&Kw(this._serverConfig.authIdToken,"authIdToken"),this._serverConfig.appCheckToken&&Kw(this._serverConfig.appCheckToken,"appCheckToken"),this._finalizationRegistry=null,typeof FinalizationRegistry<"u"&&(this._finalizationRegistry=new FinalizationRegistry(()=>{this.automaticCleanup()})),this._refCount=0,this.incRefCount(this._serverConfig.releaseOnDeref),this._serverConfig.releaseOnDeref=void 0,t.releaseOnDeref=void 0,vr(Wd,eg,"serverapp")}toJSON(){}get refCount(){return this._refCount}incRefCount(e){this.isDeleted||(this._refCount++,e!==void 0&&this._finalizationRegistry!==null&&this._finalizationRegistry.register(e,this))}decRefCount(){return this.isDeleted?0:--this._refCount}automaticCleanup(){Qg(this)}get settings(){return this.checkDestroyed(),this._serverConfig}checkDestroyed(){if(this.isDeleted)throw jn.create("server-app-deleted")}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ps=MC;function Kg(r,e={}){let t=r;typeof e!="object"&&(e={name:e});const n={name:ms,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw jn.create("bad-app-name",{appName:String(s)});if(t||(t=qg()),!t)throw jn.create("no-options");const a=gs.get(s);if(a){if(ps(t,a.options)&&ps(n,a.config))return a;throw jn.create("duplicate-app",{appName:s})}const u=new aT(s);for(const f of nl.values())u.addComponent(f);const d=new pT(t,n,u);return gs.set(s,d),d}function qC(r,e={}){if(O0()&&!tT())throw jn.create("invalid-server-app-environment");let t,n=e||{};if(r&&(Hg(r)?t=r.options:fT(r)?n=r:t=r),n.automaticDataCollectionEnabled===void 0&&(n.automaticDataCollectionEnabled=!0),t||(t=qg()),!t)throw jn.create("no-options");const s={...n,...t};s.releaseOnDeref!==void 0&&delete s.releaseOnDeref;const a=y=>[...y].reduce((w,E)=>Math.imul(31,w)+E.charCodeAt(0)|0,0);if(n.releaseOnDeref!==void 0&&typeof FinalizationRegistry>"u")throw jn.create("finalization-registry-not-supported",{});const u=""+a(JSON.stringify(s)),d=tl.get(u);if(d)return d.incRefCount(n.releaseOnDeref),d;const f=new aT(u);for(const y of nl.values())f.addComponent(y);const m=new zC(t,n,u,f);return tl.set(u,m),m}function $C(r=ms){const e=gs.get(r);if(!e&&r===ms&&qg())return Kg();if(!e)throw jn.create("no-app",{appName:r});return e}function WC(){return Array.from(gs.values())}async function Qg(r){let e=!1;const t=r.name;gs.has(t)?(e=!0,gs.delete(t)):tl.has(t)&&r.decRefCount()<=0&&(tl.delete(t),e=!0),e&&(await Promise.all(r.container.getProviders().map(n=>n.delete())),r.isDeleted=!0)}function vr(r,e,t){let n=FC[r]??r;t&&(n+=`-${t}`);const s=n.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const u=[`Unable to register library "${n}" with version "${e}":`];s&&u.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&a&&u.push("and"),a&&u.push(`version name "${e}" contains illegal characters (whitespace or "/")`),vi.warn(u.join(" "));return}_s(new Kr(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}function mT(r,e){if(r!==null&&typeof r!="function")throw jn.create("invalid-log-argument");Y0(r,e)}function gT(r){J0(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const GC="firebase-heartbeat-database",HC=1,pc="firebase-heartbeat-store";let Lm=null;function _T(){return Lm||(Lm=oC(GC,HC,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(pc)}catch(t){console.warn(t)}}}}).catch(r=>{throw jn.create("idb-open",{originalErrorMessage:r.message})})),Lm}async function KC(r){try{const t=(await _T()).transaction(pc),n=await t.objectStore(pc).get(yT(r));return await t.done,n}catch(e){if(e instanceof mn)vi.warn(e.message);else{const t=jn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});vi.warn(t.message)}}}async function Qw(r,e){try{const n=(await _T()).transaction(pc,"readwrite");await n.objectStore(pc).put(e,yT(r)),await n.done}catch(t){if(t instanceof mn)vi.warn(t.message);else{const n=jn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});vi.warn(n.message)}}}function yT(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QC=1024,JC=30;class YC{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new ZC(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),a=Jw();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===a||this._heartbeatsCache.heartbeats.some(u=>u.date===a))return;if(this._heartbeatsCache.heartbeats.push({date:a,agent:s}),this._heartbeatsCache.heartbeats.length>JC){const u=ek(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(u,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(n){vi.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Jw(),{heartbeatsToSend:n,unsentEntries:s}=XC(this._heartbeatsCache.heartbeats),a=qd(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),a}catch(t){return vi.warn(t),""}}}function Jw(){return new Date().toISOString().substring(0,10)}function XC(r,e=QC){const t=[];let n=r.slice();for(const s of r){const a=t.find(u=>u.agent===s.agent);if(a){if(a.dates.push(s.date),Yw(t)>e){a.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Yw(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}class ZC{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return dc()?M0().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await KC(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return Qw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return Qw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}}function Yw(r){return qd(JSON.stringify({version:2,heartbeats:r})).length}function ek(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tk(r){_s(new Kr("platform-logger",e=>new uC(e),"PRIVATE")),_s(new Kr("heartbeat",e=>new YC(e),"PRIVATE")),vr(Wd,eg,r),vr(Wd,eg,"esm2020"),vr("fire-js","")}tk("");const nk=Object.freeze(Object.defineProperty({__proto__:null,FirebaseError:mn,SDK_VERSION:Ps,_DEFAULT_ENTRY_NAME:ms,_addComponent:fc,_addOrOverwriteComponent:hT,_apps:gs,_clearComponents:jC,_components:nl,_getProvider:dT,_isFirebaseApp:Hg,_isFirebaseServerApp:at,_isFirebaseServerAppSettings:fT,_registerComponent:_s,_removeServiceInstance:UC,_serverApps:tl,deleteApp:Qg,getApp:$C,getApps:WC,initializeApp:Kg,initializeServerApp:qC,onLog:mT,registerVersion:vr,setLogLevel:gT},Symbol.toStringTag,{value:"Module"}));/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rk{constructor(e,t){this._delegate=e,this.firebase=t,fc(e,new Kr("app-compat",()=>this,"PUBLIC")),this.container=e.container}get automaticDataCollectionEnabled(){return this._delegate.automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this._delegate.automaticDataCollectionEnabled=e}get name(){return this._delegate.name}get options(){return this._delegate.options}delete(){return new Promise(e=>{this._delegate.checkDestroyed(),e()}).then(()=>(this.firebase.INTERNAL.removeApp(this.name),Qg(this._delegate)))}_getService(e,t=ms){var s;this._delegate.checkDestroyed();const n=this._delegate.container.getProvider(e);return!n.isInitialized()&&((s=n.getComponent())==null?void 0:s.instantiationMode)==="EXPLICIT"&&n.initialize(),n.getImmediate({identifier:t})}_removeServiceInstance(e,t=ms){this._delegate.container.getProvider(e).clearInstance(t)}_addComponent(e){fc(this._delegate,e)}_addOrOverwriteComponent(e){hT(this._delegate,e)}toJSON(){return{name:this.name,automaticDataCollectionEnabled:this.automaticDataCollectionEnabled,options:this.options}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ik={"no-app":"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance."},Xw=new Mo("app-compat","Firebase",ik);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sk(r){const e={},t={__esModule:!0,initializeApp:a,app:s,registerVersion:vr,setLogLevel:gT,onLog:mT,apps:null,SDK_VERSION:Ps,INTERNAL:{registerComponent:d,removeApp:n,useAsService:f,modularAPIs:nk}};t.default=t,Object.defineProperty(t,"apps",{get:u});function n(m){delete e[m]}function s(m){if(m=m||ms,!qw(e,m))throw Xw.create("no-app",{appName:m});return e[m]}s.App=r;function a(m,y={}){const w=Kg(m,y);if(qw(e,w.name))return e[w.name];const E=new r(w,t);return e[w.name]=E,E}function u(){return Object.keys(e).map(m=>e[m])}function d(m){const y=m.name,w=y.replace("-compat","");if(_s(m)&&m.type==="PUBLIC"){const E=(R=s())=>{if(typeof R[w]!="function")throw Xw.create("invalid-app-argument",{appName:y});return R[w]()};m.serviceProps!==void 0&&$d(E,m.serviceProps),t[w]=E,r.prototype[w]=function(...R){return this._getService.bind(this,y).apply(this,m.multipleInstances?R:[])}}return m.type==="PUBLIC"?t[w]:null}function f(m,y){return y==="serverAuth"?null:y}return t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vT(){const r=sk(rk);r.INTERNAL={...r.INTERNAL,createFirebaseNamespace:vT,extendNamespace:e,createSubscribe:oT,ErrorFactory:Mo,deepExtend:$d};function e(t){$d(r,t)}return r}const ok=vT();/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zw=new _f("@firebase/app-compat"),ak="@firebase/app-compat",lk="0.5.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uk(r){vr(ak,lk,r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */try{const r=Bg();if(r.firebase!==void 0){Zw.warn(`
      Warning: Firebase is already defined in the global scope. Please make sure
      Firebase library is only loaded once.
    `);const e=r.firebase.SDK_VERSION;e&&e.indexOf("LITE")>=0&&Zw.warn(`
        Warning: You are trying to load Firebase while using Firebase Performance standalone script.
        You should load Firebase Performance with this instance of Firebase to avoid loading duplicate code.
        `)}}catch{}const Er=ok;uk();var ck="firebase",hk="12.1.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Er.registerVersion(ck,hk,"app-compat");const Du={FACEBOOK:"facebook.com",GITHUB:"github.com",GOOGLE:"google.com",PASSWORD:"password",TWITTER:"twitter.com"},La={EMAIL_SIGNIN:"EMAIL_SIGNIN",PASSWORD_RESET:"PASSWORD_RESET",RECOVER_EMAIL:"RECOVER_EMAIL",REVERT_SECOND_FACTOR_ADDITION:"REVERT_SECOND_FACTOR_ADDITION",VERIFY_AND_CHANGE_EMAIL:"VERIFY_AND_CHANGE_EMAIL",VERIFY_EMAIL:"VERIFY_EMAIL"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dk(){return{"admin-restricted-operation":"This operation is restricted to administrators only.","argument-error":"","app-not-authorized":"This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.","app-not-installed":"The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.","captcha-check-failed":"The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.","code-expired":"The SMS code has expired. Please re-send the verification code to try again.","cordova-not-ready":"Cordova framework is not ready.","cors-unsupported":"This browser is not supported.","credential-already-in-use":"This credential is already associated with a different user account.","custom-token-mismatch":"The custom token corresponds to a different audience.","requires-recent-login":"This operation is sensitive and requires recent authentication. Log in again before retrying this request.","dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.","dynamic-link-not-activated":"Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.","email-change-needs-verification":"Multi-factor users must always have a verified email.","email-already-in-use":"The email address is already in use by another account.","emulator-config-failed":'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',"expired-action-code":"The action code has expired.","cancelled-popup-request":"This operation has been cancelled due to another conflicting popup being opened.","internal-error":"An internal AuthError has occurred.","invalid-app-credential":"The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.","invalid-app-id":"The mobile app identifier is not registered for the current project.","invalid-user-token":"This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.","invalid-auth-event":"An internal AuthError has occurred.","invalid-verification-code":"The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.","invalid-continue-uri":"The continue URL provided in the request is invalid.","invalid-cordova-configuration":"The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.","invalid-custom-token":"The custom token format is incorrect. Please check the documentation.","invalid-dynamic-link-domain":"The provided dynamic link domain is not configured or authorized for the current project.","invalid-email":"The email address is badly formatted.","invalid-emulator-scheme":"Emulator URL must start with a valid scheme (http:// or https://).","invalid-api-key":"Your API key is invalid, please check you have copied it correctly.","invalid-cert-hash":"The SHA-1 certificate hash provided is invalid.","invalid-credential":"The supplied auth credential is incorrect, malformed or has expired.","invalid-message-payload":"The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-multi-factor-session":"The request does not contain a valid proof of first factor successful sign-in.","invalid-oauth-provider":"EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.","invalid-oauth-client-id":"The OAuth client ID provided is either invalid or does not match the specified API key.","unauthorized-domain":"This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.","invalid-action-code":"The action code is invalid. This can happen if the code is malformed, expired, or has already been used.","wrong-password":"The password is invalid or the user does not have a password.","invalid-persistence-type":"The specified persistence type is invalid. It can only be local, session or none.","invalid-phone-number":"The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].","invalid-provider-id":"The specified provider ID is invalid.","invalid-recipient-email":"The email corresponding to this action failed to send as the provided recipient email address is invalid.","invalid-sender":"The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-verification-id":"The verification ID used to create the phone auth credential is invalid.","invalid-tenant-id":"The Auth instance's tenant ID is invalid.","login-blocked":"Login blocked by user-provided method: {$originalMessage}","missing-android-pkg-name":"An Android Package Name must be provided if the Android App is required to be installed.","auth-domain-config-required":"Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.","missing-app-credential":"The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.","missing-verification-code":"The phone auth credential was created with an empty SMS verification code.","missing-continue-uri":"A continue URL must be provided in the request.","missing-iframe-start":"An internal AuthError has occurred.","missing-ios-bundle-id":"An iOS Bundle ID must be provided if an App Store ID is provided.","missing-or-invalid-nonce":"The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.","missing-password":"A non-empty password must be provided","missing-multi-factor-info":"No second factor identifier is provided.","missing-multi-factor-session":"The request is missing proof of first factor successful sign-in.","missing-phone-number":"To send verification codes, provide a phone number for the recipient.","missing-verification-id":"The phone auth credential was created with an empty verification ID.","app-deleted":"This instance of FirebaseApp has been deleted.","multi-factor-info-not-found":"The user does not have a second factor matching the identifier provided.","multi-factor-auth-required":"Proof of ownership of a second factor is required to complete sign-in.","account-exists-with-different-credential":"An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.","network-request-failed":"A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.","no-auth-event":"An internal AuthError has occurred.","no-such-provider":"User was not linked to an account with the given provider.","null-user":"A null user object was provided as the argument for an operation which requires a non-null user object.","operation-not-allowed":"The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.","operation-not-supported-in-this-environment":'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',"popup-blocked":"Unable to establish a connection with the popup. It may have been blocked by the browser.","popup-closed-by-user":"The popup has been closed by the user before finalizing the operation.","provider-already-linked":"User can only be linked to one identity for the given provider.","quota-exceeded":"The project's quota for this operation has been exceeded.","redirect-cancelled-by-user":"The redirect operation has been cancelled by the user before finalizing.","redirect-operation-pending":"A redirect sign-in operation is already pending.","rejected-credential":"The request contains malformed or mismatching credentials.","second-factor-already-in-use":"The second factor is already enrolled on this account.","maximum-second-factor-count-exceeded":"The maximum allowed number of second factors on a user has been exceeded.","tenant-id-mismatch":"The provided tenant ID does not match the Auth instance's tenant ID",timeout:"The operation has timed out.","user-token-expired":"The user's credential is no longer valid. The user must sign in again.","too-many-requests":"We have blocked all requests from this device due to unusual activity. Try again later.","unauthorized-continue-uri":"The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.","unsupported-first-factor":"Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.","unsupported-persistence-type":"The current environment does not support the specified persistence type.","unsupported-tenant-operation":"This operation is not supported in a multi-tenant context.","unverified-email":"The operation requires a verified email.","user-cancelled":"The user did not grant your application the permissions it requested.","user-not-found":"There is no user record corresponding to this identifier. The user may have been deleted.","user-disabled":"The user account has been disabled by an administrator.","user-mismatch":"The supplied credentials do not correspond to the previously signed in user.","user-signed-out":"","weak-password":"The password must be 6 characters long or more.","web-storage-unsupported":"This browser is not supported or 3rd party cookies and data may be disabled.","already-initialized":"initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.","missing-recaptcha-token":"The reCAPTCHA token is missing when sending request to the backend.","invalid-recaptcha-token":"The reCAPTCHA token is invalid when sending request to the backend.","invalid-recaptcha-action":"The reCAPTCHA action is invalid when sending request to the backend.","recaptcha-not-enabled":"reCAPTCHA Enterprise integration is not enabled for this project.","missing-client-type":"The reCAPTCHA client type is missing when sending request to the backend.","missing-recaptcha-version":"The reCAPTCHA version is missing when sending request to the backend.","invalid-req-type":"Invalid request parameters.","invalid-recaptcha-version":"The reCAPTCHA version is invalid when sending request to the backend.","unsupported-password-policy-schema-version":"The password policy received from the backend uses a schema version that is not supported by this version of the Firebase SDK.","password-does-not-meet-requirements":"The password does not meet the requirements.","invalid-hosting-link-domain":"The provided Hosting link domain is not configured in Firebase Hosting or is not owned by the current project. This cannot be a default Hosting domain (`web.app` or `firebaseapp.com`)."}}function wT(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const fk=dk,pk=wT,IT=new Mo("auth","Firebase",wT());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gd=new _f("@firebase/auth");function mk(r,...e){Gd.logLevel<=be.WARN&&Gd.warn(`Auth (${Ps}): ${r}`,...e)}function Cd(r,...e){Gd.logLevel<=be.ERROR&&Gd.error(`Auth (${Ps}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yt(r,...e){throw Yg(r,...e)}function Ot(r,...e){return Yg(r,...e)}function Jg(r,e,t){const n={...pk(),[e]:t};return new Mo("auth","Firebase",n).create(e,{appName:r.name})}function qt(r){return Jg(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Pl(r,e,t){const n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&Yt(r,"argument-error"),Jg(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Yg(r,...e){if(typeof r!="string"){const t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return IT.create(r,...e)}function te(r,e,...t){if(!r)throw Yg(e,...t)}function Br(r){const e="INTERNAL ASSERTION FAILED: "+r;throw Cd(e),new Error(e)}function Tr(r,e){r||Br(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mc(){var r;return typeof self<"u"&&((r=self.location)==null?void 0:r.href)||""}function Xg(){return eI()==="http:"||eI()==="https:"}function eI(){var r;return typeof self<"u"&&((r=self.location)==null?void 0:r.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gk(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Xg()||nT()||"connection"in navigator)?navigator.onLine:!0}function _k(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lc{constructor(e,t){this.shortDelay=e,this.longDelay=t,Tr(t>e,"Short delay should be less than long delay!"),this.isMobile=V0()||$g()}get(){return gk()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zg(r,e){Tr(r.emulator,"Emulator should always be set here");const{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ET{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Br("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Br("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Br("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yk={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vk=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],wk=new Lc(3e4,6e4);function gt(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function _t(r,e,t,n,s={}){return TT(r,s,async()=>{let a={},u={};n&&(e==="GET"?u=n:a={body:JSON.stringify(n)});const d=Rl({key:r.config.apiKey,...u}).slice(1),f=await r._getAdditionalHeaders();f["Content-Type"]="application/json",r.languageCode&&(f["X-Firebase-Locale"]=r.languageCode);const m={method:e,headers:f,...a};return L0()||(m.referrerPolicy="no-referrer"),r.emulatorConfig&&Al(r.emulatorConfig.host)&&(m.credentials="include"),ET.fetch()(await ST(r,r.config.apiHost,t,d),m)})}async function TT(r,e,t){r._canInitEmulator=!1;const n={...yk,...e};try{const s=new Ek(r),a=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const u=await a.json();if("needConfirmation"in u)throw $u(r,"account-exists-with-different-credential",u);if(a.ok&&!("errorMessage"in u))return u;{const d=a.ok?u.errorMessage:u.error.message,[f,m]=d.split(" : ");if(f==="FEDERATED_USER_ID_ALREADY_LINKED")throw $u(r,"credential-already-in-use",u);if(f==="EMAIL_EXISTS")throw $u(r,"email-already-in-use",u);if(f==="USER_DISABLED")throw $u(r,"user-disabled",u);const y=n[f]||f.toLowerCase().replace(/[_\s]+/g,"-");if(m)throw Jg(r,y,m);Yt(r,y)}}catch(s){if(s instanceof mn)throw s;Yt(r,"network-request-failed",{message:String(s)})}}async function Ti(r,e,t,n,s={}){const a=await _t(r,e,t,n,s);return"mfaPendingCredential"in a&&Yt(r,"multi-factor-auth-required",{_serverResponse:a}),a}async function ST(r,e,t,n){const s=`${e}${t}?${n}`,a=r,u=a.config.emulator?Zg(r.config,s):`${r.config.apiScheme}://${s}`;return vk.includes(t)&&(await a._persistenceManagerAvailable,a._getPersistenceType()==="COOKIE")?a._getPersistence()._getFinalTarget(u).toString():u}function Ik(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Ek{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Ot(this.auth,"network-request-failed")),wk.get())})}}function $u(r,e,t){const n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);const s=Ot(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tI(r){return r!==void 0&&r.getResponse!==void 0}function nI(r){return r!==void 0&&r.enterprise!==void 0}class AT{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Ik(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Tk(r){return(await _t(r,"GET","/v1/recaptchaParams")).recaptchaSiteKey||""}async function RT(r,e){return _t(r,"GET","/v2/recaptchaConfig",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sk(r,e){return _t(r,"POST","/v1/accounts:delete",e)}async function Ak(r,e){return _t(r,"POST","/v1/accounts:update",e)}async function Hd(r,e){return _t(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xu(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Rk(r,e=!1){const t=Se(r),n=await t.getIdToken(e),s=yf(n);te(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const a=typeof s.firebase=="object"?s.firebase:void 0,u=a==null?void 0:a.sign_in_provider;return{claims:s,token:n,authTime:Xu(Mm(s.auth_time)),issuedAtTime:Xu(Mm(s.iat)),expirationTime:Xu(Mm(s.exp)),signInProvider:u||null,signInSecondFactor:(a==null?void 0:a.sign_in_second_factor)||null}}function Mm(r){return Number(r)*1e3}function yf(r){const[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Cd("JWT malformed, contained fewer than 3 sections"),null;try{const s=jg(t);return s?JSON.parse(s):(Cd("Failed to decode base64 JWT payload"),null)}catch(s){return Cd("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function rI(r){const e=yf(r);return te(e,"internal-error"),te(typeof e.exp<"u","internal-error"),te(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wi(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof mn&&Pk(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Pk({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ck{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tg{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Xu(this.lastLoginAt),this.creationTime=Xu(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gc(r){var w;const e=r.auth,t=await r.getIdToken(),n=await wi(r,Hd(e,{idToken:t}));te(n==null?void 0:n.users.length,e,"internal-error");const s=n.users[0];r._notifyReloadListener(s);const a=(w=s.providerUserInfo)!=null&&w.length?PT(s.providerUserInfo):[],u=Nk(r.providerData,a),d=r.isAnonymous,f=!(r.email&&s.passwordHash)&&!(u!=null&&u.length),m=d?f:!1,y={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:u,metadata:new tg(s.createdAt,s.lastLoginAt),isAnonymous:m};Object.assign(r,y)}async function kk(r){const e=Se(r);await gc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Nk(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function PT(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xk(r,e){const t=await TT(r,{},async()=>{const n=Rl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:a}=r.config,u=await ST(r,s,"/v1/token",`key=${a}`),d=await r._getAdditionalHeaders();d["Content-Type"]="application/x-www-form-urlencoded";const f={method:"POST",headers:d,body:n};return r.emulatorConfig&&Al(r.emulatorConfig.host)&&(f.credentials="include"),ET.fetch()(u,f)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function bk(r,e){return _t(r,"POST","/v2/accounts:revokeToken",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qa{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){te(e.idToken,"internal-error"),te(typeof e.idToken<"u","internal-error"),te(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):rI(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){te(e.length!==0,"internal-error");const t=rI(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(te(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:s,expiresIn:a}=await xk(e,t);this.updateTokensAndExpiration(n,s,Number(a))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){const{refreshToken:n,accessToken:s,expirationTime:a}=t,u=new Qa;return n&&(te(typeof n=="string","internal-error",{appName:e}),u.refreshToken=n),s&&(te(typeof s=="string","internal-error",{appName:e}),u.accessToken=s),a&&(te(typeof a=="number","internal-error",{appName:e}),u.expirationTime=a),u}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Qa,this.toJSON())}_performRefresh(){return Br("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function es(r,e){te(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class yr{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new Ck(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new tg(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await wi(this,this.stsTokenManager.getToken(this.auth,e));return te(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Rk(this,e)}reload(){return kk(this)}_assign(e){this!==e&&(te(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new yr({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){te(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await gc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(at(this.auth.app))return Promise.reject(qt(this.auth));const e=await this.getIdToken();return await wi(this,Sk(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const n=t.displayName??void 0,s=t.email??void 0,a=t.phoneNumber??void 0,u=t.photoURL??void 0,d=t.tenantId??void 0,f=t._redirectEventId??void 0,m=t.createdAt??void 0,y=t.lastLoginAt??void 0,{uid:w,emailVerified:E,isAnonymous:R,providerData:M,stsTokenManager:V}=t;te(w&&V,e,"internal-error");const F=Qa.fromJSON(this.name,V);te(typeof w=="string",e,"internal-error"),es(n,e.name),es(s,e.name),te(typeof E=="boolean",e,"internal-error"),te(typeof R=="boolean",e,"internal-error"),es(a,e.name),es(u,e.name),es(d,e.name),es(f,e.name),es(m,e.name),es(y,e.name);const Y=new yr({uid:w,auth:e,email:s,emailVerified:E,displayName:n,isAnonymous:R,photoURL:u,phoneNumber:a,tenantId:d,stsTokenManager:F,createdAt:m,lastLoginAt:y});return M&&Array.isArray(M)&&(Y.providerData=M.map(K=>({...K}))),f&&(Y._redirectEventId=f),Y}static async _fromIdTokenResponse(e,t,n=!1){const s=new Qa;s.updateFromServerResponse(t);const a=new yr({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await gc(a),a}static async _fromGetAccountInfoResponse(e,t,n){const s=t.users[0];te(s.localId!==void 0,"internal-error");const a=s.providerUserInfo!==void 0?PT(s.providerUserInfo):[],u=!(s.email&&s.passwordHash)&&!(a!=null&&a.length),d=new Qa;d.updateFromIdToken(n);const f=new yr({uid:s.localId,auth:e,stsTokenManager:d,isAnonymous:u}),m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new tg(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(a!=null&&a.length)};return Object.assign(f,m),f}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iI=new Map;function Un(r){Tr(r instanceof Function,"Expected a class definition");let e=iI.get(r);return e?(Tr(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,iI.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CT{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}CT.type="NONE";const rl=CT;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Eo(r,e,t){return`firebase:${r}:${e}:${t}`}class Ja{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;const{config:s,name:a}=this.auth;this.fullUserKey=Eo(this.userKey,s.apiKey,a),this.fullPersistenceKey=Eo("persistence",s.apiKey,a),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Hd(this.auth,{idToken:e}).catch(()=>{});return t?yr._fromGetAccountInfoResponse(this.auth,t,e):null}return yr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new Ja(Un(rl),e,n);const s=(await Promise.all(t.map(async m=>{if(await m._isAvailable())return m}))).filter(m=>m);let a=s[0]||Un(rl);const u=Eo(n,e.config.apiKey,e.name);let d=null;for(const m of t)try{const y=await m._get(u);if(y){let w;if(typeof y=="string"){const E=await Hd(e,{idToken:y}).catch(()=>{});if(!E)break;w=await yr._fromGetAccountInfoResponse(e,E,y)}else w=yr._fromJSON(e,y);m!==a&&(d=w),a=m;break}}catch{}const f=s.filter(m=>m._shouldAllowMigration);return!a._shouldAllowMigration||!f.length?new Ja(a,e,n):(a=f[0],d&&await a._set(u,d.toJSON()),await Promise.all(t.map(async m=>{if(m!==a)try{await m._remove(u)}catch{}})),new Ja(a,e,n))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sI(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(bT(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(kT(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(DT(e))return"Blackberry";if(VT(e))return"Webos";if(NT(e))return"Safari";if((e.includes("chrome/")||xT(e))&&!e.includes("edge/"))return"Chrome";if(Mc(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if((n==null?void 0:n.length)===2)return n[1]}return"Other"}function kT(r=dt()){return/firefox\//i.test(r)}function NT(r=dt()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function xT(r=dt()){return/crios\//i.test(r)}function bT(r=dt()){return/iemobile/i.test(r)}function Mc(r=dt()){return/android/i.test(r)}function DT(r=dt()){return/blackberry/i.test(r)}function VT(r=dt()){return/webos/i.test(r)}function Fc(r=dt()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function Dk(r=dt()){return/(iPad|iPhone|iPod).*OS 7_\d/i.test(r)||/(iPad|iPhone|iPod).*OS 8_\d/i.test(r)}function Vk(r=dt()){var e;return Fc(r)&&!!((e=window.navigator)!=null&&e.standalone)}function Ok(){return rT()&&document.documentMode===10}function OT(r=dt()){return Fc(r)||Mc(r)||VT(r)||DT(r)||/windows phone/i.test(r)||bT(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LT(r,e=[]){let t;switch(r){case"Browser":t=sI(dt());break;case"Worker":t=`${sI(dt())}-${r}`;break;default:t=r}const n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ps}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lk{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=a=>new Promise((u,d)=>{try{const f=e(a);u(f)}catch(f){d(f)}});n.onAbort=t,this.queue.push(n);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n==null?void 0:n.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mk(r,e={}){return _t(r,"GET","/v2/passwordPolicy",gt(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fk=6;class Uk{constructor(e){var n;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??Fk,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((n=e.allowedNonAlphanumericCharacters)==null?void 0:n.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,a){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jk{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new oI(this),this.idTokenSubscription=new oI(this),this.beforeStateQueue=new Lk(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=IT,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(a=>this._resolvePersistenceManagerAvailable=a)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Un(t)),this._initializationPromise=this.queue(async()=>{var n,s,a;if(!this._deleted&&(this.persistenceManager=await Ja.create(this,e),(n=this._resolvePersistenceManagerAvailable)==null||n.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((a=this.currentUser)==null?void 0:a.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Hd(this,{idToken:e}),n=await yr._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var a;if(at(this.app)){const u=this.app.settings.authIdToken;return u?new Promise(d=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(u).then(d,d))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let n=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const u=(a=this.redirectUser)==null?void 0:a._redirectEventId,d=n==null?void 0:n._redirectEventId,f=await this.tryRedirectSignIn(e);(!u||u===d)&&(f!=null&&f.user)&&(n=f.user,s=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(n)}catch(u){n=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(u))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return te(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await gc(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=_k()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(at(this.app))return Promise.reject(qt(this));const t=e?Se(e):null;return t&&te(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&te(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return at(this.app)?Promise.reject(qt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return at(this.app)?Promise.reject(qt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Un(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Mk(this),t=new Uk(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Mo("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await bk(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Un(e)||this._popupRedirectResolver;te(t,this,"argument-error"),this.redirectPersistenceManager=await Ja.create(this,[Un(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)==null?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};const a=typeof t=="function"?t:t.next.bind(t);let u=!1;const d=this._isInitialized?Promise.resolve():this._initializationPromise;if(te(d,this,"internal-error"),d.then(()=>{u||a(this.currentUser)}),typeof t=="function"){const f=e.addObserver(t,n,s);return()=>{u=!0,f()}}else{const f=e.addObserver(t);return()=>{u=!0,f()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return te(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=LT(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){var t;if(at(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&mk(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function ft(r){return Se(r)}class oI{constructor(e){this.auth=e,this.observer=null,this.addObserver=oT(t=>this.observer=t)}get next(){return te(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Uc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Bk(r){Uc=r}function e_(r){return Uc.loadJS(r)}function zk(){return Uc.recaptchaV2Script}function qk(){return Uc.recaptchaEnterpriseScript}function $k(){return Uc.gapiScript}function MT(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wk=500,Gk=6e4,wd=1e12;class Hk{constructor(e){this.auth=e,this.counter=wd,this._widgets=new Map}render(e,t){const n=this.counter;return this._widgets.set(n,new Jk(e,this.auth.name,t||{})),this.counter++,n}reset(e){var n;const t=e||wd;(n=this._widgets.get(t))==null||n.delete(),this._widgets.delete(t)}getResponse(e){var n;const t=e||wd;return((n=this._widgets.get(t))==null?void 0:n.getResponse())||""}async execute(e){var n;const t=e||wd;return(n=this._widgets.get(t))==null||n.execute(),""}}class Kk{constructor(){this.enterprise=new Qk}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Qk{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Jk{constructor(e,t,n){this.params=n,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};const s=typeof e=="string"?document.getElementById(e):e;te(s,"argument-error",{appName:t}),this.container=s,this.isVisible=this.params.size!=="invisible",this.isVisible?this.execute():this.container.addEventListener("click",this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener("click",this.clickHandler)}execute(){this.checkIfDeleted(),!this.timerId&&(this.timerId=window.setTimeout(()=>{this.responseToken=Yk(50);const{callback:e,"expired-callback":t}=this.params;if(e)try{e(this.responseToken)}catch{}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,t)try{t()}catch{}this.isVisible&&this.execute()},Gk)},Wk))}checkIfDeleted(){if(this.deleted)throw new Error("reCAPTCHA mock was already deleted!")}}function Yk(r){const e=[],t="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let n=0;n<r;n++)e.push(t.charAt(Math.floor(Math.random()*t.length)));return e.join("")}const Xk="recaptcha-enterprise",Zu="NO_RECAPTCHA";class FT{constructor(e){this.type=Xk,this.auth=ft(e)}async verify(e="verify",t=!1){async function n(a){if(!t){if(a.tenantId==null&&a._agentRecaptchaConfig!=null)return a._agentRecaptchaConfig.siteKey;if(a.tenantId!=null&&a._tenantRecaptchaConfigs[a.tenantId]!==void 0)return a._tenantRecaptchaConfigs[a.tenantId].siteKey}return new Promise(async(u,d)=>{RT(a,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(f=>{if(f.recaptchaKey===void 0)d(new Error("recaptcha Enterprise site key undefined"));else{const m=new AT(f);return a.tenantId==null?a._agentRecaptchaConfig=m:a._tenantRecaptchaConfigs[a.tenantId]=m,u(m.siteKey)}}).catch(f=>{d(f)})})}function s(a,u,d){const f=window.grecaptcha;nI(f)?f.enterprise.ready(()=>{f.enterprise.execute(a,{action:e}).then(m=>{u(m)}).catch(()=>{u(Zu)})}):d(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Kk().execute("siteKey",{action:"verify"}):new Promise((a,u)=>{n(this.auth).then(d=>{if(!t&&nI(window.grecaptcha))s(d,a,u);else{if(typeof window>"u"){u(new Error("RecaptchaVerifier is only supported in browser"));return}let f=qk();f.length!==0&&(f+=d),e_(f).then(()=>{s(d,a,u)}).catch(m=>{u(m)})}}).catch(d=>{u(d)})})}}async function Vu(r,e,t,n=!1,s=!1){const a=new FT(r);let u;if(s)u=Zu;else try{u=await a.verify(t)}catch{u=await a.verify(t,!0)}const d={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in d){const f=d.phoneEnrollmentInfo.phoneNumber,m=d.phoneEnrollmentInfo.recaptchaToken;Object.assign(d,{phoneEnrollmentInfo:{phoneNumber:f,recaptchaToken:m,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in d){const f=d.phoneSignInInfo.recaptchaToken;Object.assign(d,{phoneSignInInfo:{recaptchaToken:f,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return d}return n?Object.assign(d,{captchaResp:u}):Object.assign(d,{captchaResponse:u}),Object.assign(d,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(d,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),d}async function cs(r,e,t,n,s){var a,u;if(s==="EMAIL_PASSWORD_PROVIDER")if((a=r._getRecaptchaConfig())!=null&&a.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const d=await Vu(r,e,t,t==="getOobCode");return n(r,d)}else return n(r,e).catch(async d=>{if(d.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const f=await Vu(r,e,t,t==="getOobCode");return n(r,f)}else return Promise.reject(d)});else if(s==="PHONE_PROVIDER")if((u=r._getRecaptchaConfig())!=null&&u.isProviderEnabled("PHONE_PROVIDER")){const d=await Vu(r,e,t);return n(r,d).catch(async f=>{var m;if(((m=r._getRecaptchaConfig())==null?void 0:m.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(f.code==="auth/missing-recaptcha-token"||f.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);const y=await Vu(r,e,t,!1,!0);return n(r,y)}return Promise.reject(f)})}else{const d=await Vu(r,e,t,!1,!0);return n(r,d)}else return Promise.reject(s+" provider is not supported.")}async function Zk(r){const e=ft(r),t=await RT(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new AT(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new FT(e).verify()}function e1(r,e){const t=(e==null?void 0:e.persistence)||[],n=(Array.isArray(t)?t:[t]).map(Un);e!=null&&e.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e==null?void 0:e.popupRedirectResolver)}function t1(r,e,t){const n=ft(r);te(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");const s=!!(t!=null&&t.disableWarnings),a=UT(e),{host:u,port:d}=n1(e),f=d===null?"":`:${d}`,m={url:`${a}//${u}${f}/`},y=Object.freeze({host:u,port:d,protocol:a.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){te(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),te(ps(m,n.config.emulator)&&ps(y,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=m,n.emulatorConfig=y,n.settings.appVerificationDisabledForTesting=!0,Al(u)?(ZE(`${a}//${u}${f}`),eT("Auth",!0)):s||r1()}function UT(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function n1(r){const e=UT(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};const n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){const a=s[1];return{host:a,port:aI(n.substr(a.length+1))}}else{const[a,u]=n.split(":");return{host:a,port:aI(u)}}}function aI(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function r1(){function r(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cl{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return Br("not implemented")}_getIdTokenResponse(e){return Br("not implemented")}_linkToIdToken(e,t){return Br("not implemented")}_getReauthenticationResolver(e){return Br("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jT(r,e){return _t(r,"POST","/v1/accounts:resetPassword",gt(r,e))}async function i1(r,e){return _t(r,"POST","/v1/accounts:update",e)}async function s1(r,e){return _t(r,"POST","/v1/accounts:signUp",e)}async function o1(r,e){return _t(r,"POST","/v1/accounts:update",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function a1(r,e){return Ti(r,"POST","/v1/accounts:signInWithPassword",gt(r,e))}async function vf(r,e){return _t(r,"POST","/v1/accounts:sendOobCode",gt(r,e))}async function l1(r,e){return vf(r,e)}async function u1(r,e){return vf(r,e)}async function c1(r,e){return vf(r,e)}async function h1(r,e){return vf(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function d1(r,e){return Ti(r,"POST","/v1/accounts:signInWithEmailLink",gt(r,e))}async function f1(r,e){return Ti(r,"POST","/v1/accounts:signInWithEmailLink",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _c extends Cl{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new _c(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new _c(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return cs(e,t,"signInWithPassword",a1,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return d1(e,{email:this._email,oobCode:this._password});default:Yt(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return cs(e,n,"signUpPassword",s1,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return f1(e,{idToken:t,email:this._email,oobCode:this._password});default:Yt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yi(r,e){return Ti(r,"POST","/v1/accounts:signInWithIdp",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p1="http://localhost";class Qr extends Cl{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Qr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Yt("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...a}=t;if(!n||!s)return null;const u=new Qr(n,s);return u.idToken=a.idToken||void 0,u.accessToken=a.accessToken||void 0,u.secret=a.secret,u.nonce=a.nonce,u.pendingToken=a.pendingToken||null,u}_getIdTokenResponse(e){const t=this.buildRequest();return yi(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,yi(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,yi(e,t)}buildRequest(){const e={requestUri:p1,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Rl(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function lI(r,e){return _t(r,"POST","/v1/accounts:sendVerificationCode",gt(r,e))}async function m1(r,e){return Ti(r,"POST","/v1/accounts:signInWithPhoneNumber",gt(r,e))}async function g1(r,e){const t=await Ti(r,"POST","/v1/accounts:signInWithPhoneNumber",gt(r,e));if(t.temporaryProof)throw $u(r,"account-exists-with-different-credential",t);return t}const _1={USER_NOT_FOUND:"user-not-found"};async function y1(r,e){const t={...e,operation:"REAUTH"};return Ti(r,"POST","/v1/accounts:signInWithPhoneNumber",gt(r,t),_1)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class To extends Cl{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new To({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new To({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return m1(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return g1(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return y1(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));const{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:a}=e;return!n&&!t&&!s&&!a?null:new To({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:a})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function v1(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function w1(r){const e=Ka(qu(r)).link,t=e?Ka(qu(e)).deep_link_id:null,n=Ka(qu(r)).deep_link_id;return(n?Ka(qu(n)).link:null)||n||t||e||r}class wf{constructor(e){const t=Ka(qu(e)),n=t.apiKey??null,s=t.oobCode??null,a=v1(t.mode??null);te(n&&s&&a,"argument-error"),this.apiKey=n,this.operation=a,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=w1(e);try{return new wf(t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cs{constructor(){this.providerId=Cs.PROVIDER_ID}static credential(e,t){return _c._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const n=wf.parseLink(t);return te(n,"argument-error"),_c._fromEmailAndCode(e,n.code,n.tenantId)}}Cs.PROVIDER_ID="password";Cs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Cs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Si{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kl extends Si{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class Ya extends kl{static credentialFromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;return te("providerId"in t&&"signInMethod"in t,"argument-error"),Qr._fromParams(t)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return te(e.idToken||e.accessToken,"argument-error"),Qr._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(e){return Ya.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return Ya.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n,oauthTokenSecret:s,pendingToken:a,nonce:u,providerId:d}=e;if(!n&&!s&&!t&&!a||!d)return null;try{return new Ya(d)._credential({idToken:t,accessToken:n,nonce:u,pendingToken:a})}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mr extends kl{constructor(){super("facebook.com")}static credential(e){return Qr._fromParams({providerId:Mr.PROVIDER_ID,signInMethod:Mr.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Mr.credentialFromTaggedObject(e)}static credentialFromError(e){return Mr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Mr.credential(e.oauthAccessToken)}catch{return null}}}Mr.FACEBOOK_SIGN_IN_METHOD="facebook.com";Mr.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fr extends kl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Qr._fromParams({providerId:Fr.PROVIDER_ID,signInMethod:Fr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Fr.credentialFromTaggedObject(e)}static credentialFromError(e){return Fr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return Fr.credential(t,n)}catch{return null}}}Fr.GOOGLE_SIGN_IN_METHOD="google.com";Fr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur extends kl{constructor(){super("github.com")}static credential(e){return Qr._fromParams({providerId:Ur.PROVIDER_ID,signInMethod:Ur.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ur.credentialFromTaggedObject(e)}static credentialFromError(e){return Ur.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ur.credential(e.oauthAccessToken)}catch{return null}}}Ur.GITHUB_SIGN_IN_METHOD="github.com";Ur.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I1="http://localhost";class il extends Cl{constructor(e,t){super(e,e),this.pendingToken=t}_getIdTokenResponse(e){const t=this.buildRequest();return yi(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,yi(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,yi(e,t)}toJSON(){return{signInMethod:this.signInMethod,providerId:this.providerId,pendingToken:this.pendingToken}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,pendingToken:a}=t;return!n||!s||!a||n!==s?null:new il(n,a)}static _create(e,t){return new il(e,t)}buildRequest(){return{requestUri:I1,returnSecureToken:!0,pendingToken:this.pendingToken}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E1="saml.";class Kd extends Si{constructor(e){te(e.startsWith(E1),"argument-error"),super(e)}static credentialFromResult(e){return Kd.samlCredentialFromTaggedObject(e)}static credentialFromError(e){return Kd.samlCredentialFromTaggedObject(e.customData||{})}static credentialFromJSON(e){const t=il.fromJSON(e);return te(t,"argument-error"),t}static samlCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{pendingToken:t,providerId:n}=e;if(!t||!n)return null;try{return il._create(n,t)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jr extends kl{constructor(){super("twitter.com")}static credential(e,t){return Qr._fromParams({providerId:jr.PROVIDER_ID,signInMethod:jr.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return jr.credentialFromTaggedObject(e)}static credentialFromError(e){return jr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return jr.credential(t,n)}catch{return null}}}jr.TWITTER_SIGN_IN_METHOD="twitter.com";jr.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BT(r,e){return Ti(r,"POST","/v1/accounts:signUp",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class er{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){const a=await yr._fromIdTokenResponse(e,n,s),u=uI(n);return new er({user:a,providerId:u,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const s=uI(n);return new er({user:e,providerId:s,_tokenResponse:n,operationType:t})}}function uI(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function T1(r){var s;if(at(r.app))return Promise.reject(qt(r));const e=ft(r);if(await e._initializationPromise,(s=e.currentUser)!=null&&s.isAnonymous)return new er({user:e.currentUser,providerId:null,operationType:"signIn"});const t=await BT(e,{returnSecureToken:!0}),n=await er._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(n.user),n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qd extends mn{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,Qd.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new Qd(e,t,n,s)}}function zT(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(a=>{throw a.code==="auth/multi-factor-auth-required"?Qd._fromErrorAndOperation(r,a,e,n):a})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qT(r){return new Set(r.map(({providerId:e})=>e).filter(e=>!!e))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function S1(r,e){const t=Se(r);await If(!0,t,e);const{providerUserInfo:n}=await Ak(t.auth,{idToken:await t.getIdToken(),deleteProvider:[e]}),s=qT(n||[]);return t.providerData=t.providerData.filter(a=>s.has(a.providerId)),s.has("phone")||(t.phoneNumber=null),await t.auth._persistUserIfCurrent(t),t}async function t_(r,e,t=!1){const n=await wi(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return er._forOperation(r,"link",n)}async function If(r,e,t){await gc(e);const n=qT(e.providerData),s=r===!1?"provider-already-linked":"no-such-provider";te(n.has(t)===r,e.auth,s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $T(r,e,t=!1){const{auth:n}=r;if(at(n.app))return Promise.reject(qt(n));const s="reauthenticate";try{const a=await wi(r,zT(n,s,e,r),t);te(a.idToken,n,"internal-error");const u=yf(a.idToken);te(u,n,"internal-error");const{sub:d}=u;return te(r.uid===d,n,"user-mismatch"),er._forOperation(r,s,a)}catch(a){throw(a==null?void 0:a.code)==="auth/user-not-found"&&Yt(n,"user-mismatch"),a}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function WT(r,e,t=!1){if(at(r.app))return Promise.reject(qt(r));const n="signIn",s=await zT(r,n,e),a=await er._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(a.user),a}async function Ef(r,e){return WT(ft(r),e)}async function GT(r,e){const t=Se(r);return await If(!1,t,e.providerId),t_(t,e)}async function HT(r,e){return $T(Se(r),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function A1(r,e){return Ti(r,"POST","/v1/accounts:signInWithCustomToken",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function R1(r,e){if(at(r.app))return Promise.reject(qt(r));const t=ft(r),n=await A1(t,{token:e,returnSecureToken:!0}),s=await er._fromIdTokenResponse(t,"signIn",n);return await t._updateCurrentUser(s.user),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jc{constructor(e,t){this.factorId=e,this.uid=t.mfaEnrollmentId,this.enrollmentTime=new Date(t.enrolledAt).toUTCString(),this.displayName=t.displayName}static _fromServerResponse(e,t){return"phoneInfo"in t?n_._fromServerResponse(e,t):"totpInfo"in t?r_._fromServerResponse(e,t):Yt(e,"internal-error")}}class n_ extends jc{constructor(e){super("phone",e),this.phoneNumber=e.phoneInfo}static _fromServerResponse(e,t){return new n_(t)}}class r_ extends jc{constructor(e){super("totp",e)}static _fromServerResponse(e,t){return new r_(t)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tf(r,e,t){var n;te(((n=t.url)==null?void 0:n.length)>0,r,"invalid-continue-uri"),te(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,r,"invalid-dynamic-link-domain"),te(typeof t.linkDomain>"u"||t.linkDomain.length>0,r,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(te(t.iOS.bundleId.length>0,r,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(te(t.android.packageName.length>0,r,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function i_(r){const e=ft(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function P1(r,e,t){const n=ft(r),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&Tf(n,s,t),await cs(n,s,"getOobCode",u1,"EMAIL_PASSWORD_PROVIDER")}async function C1(r,e,t){await jT(Se(r),{oobCode:e,newPassword:t}).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&i_(r),n})}async function k1(r,e){await o1(Se(r),{oobCode:e})}async function KT(r,e){const t=Se(r),n=await jT(t,{oobCode:e}),s=n.requestType;switch(te(s,t,"internal-error"),s){case"EMAIL_SIGNIN":break;case"VERIFY_AND_CHANGE_EMAIL":te(n.newEmail,t,"internal-error");break;case"REVERT_SECOND_FACTOR_ADDITION":te(n.mfaInfo,t,"internal-error");default:te(n.email,t,"internal-error")}let a=null;return n.mfaInfo&&(a=jc._fromServerResponse(ft(t),n.mfaInfo)),{data:{email:(n.requestType==="VERIFY_AND_CHANGE_EMAIL"?n.newEmail:n.email)||null,previousEmail:(n.requestType==="VERIFY_AND_CHANGE_EMAIL"?n.email:n.newEmail)||null,multiFactorInfo:a},operation:s}}async function N1(r,e){const{data:t}=await KT(Se(r),e);return t.email}async function x1(r,e,t){if(at(r.app))return Promise.reject(qt(r));const n=ft(r),u=await cs(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",BT,"EMAIL_PASSWORD_PROVIDER").catch(f=>{throw f.code==="auth/password-does-not-meet-requirements"&&i_(r),f}),d=await er._fromIdTokenResponse(n,"signIn",u);return await n._updateCurrentUser(d.user),d}function b1(r,e,t){return at(r.app)?Promise.reject(qt(r)):Ef(Se(r),Cs.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&i_(r),n})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function D1(r,e,t){const n=ft(r),s={requestType:"EMAIL_SIGNIN",email:e,clientType:"CLIENT_TYPE_WEB"};function a(u,d){te(d.handleCodeInApp,n,"argument-error"),d&&Tf(n,u,d)}a(s,t),await cs(n,s,"getOobCode",c1,"EMAIL_PASSWORD_PROVIDER")}function V1(r,e){const t=wf.parseLink(e);return(t==null?void 0:t.operation)==="EMAIL_SIGNIN"}async function O1(r,e,t){if(at(r.app))return Promise.reject(qt(r));const n=Se(r),s=Cs.credentialWithLink(e,t||mc());return te(s._tenantId===(n.tenantId||null),n,"tenant-id-mismatch"),Ef(n,s)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function L1(r,e){return _t(r,"POST","/v1/accounts:createAuthUri",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function M1(r,e){const t=Xg()?mc():"http://localhost",n={identifier:e,continueUri:t},{signinMethods:s}=await L1(Se(r),n);return s||[]}async function F1(r,e){const t=Se(r),s={requestType:"VERIFY_EMAIL",idToken:await r.getIdToken()};e&&Tf(t.auth,s,e);const{email:a}=await l1(t.auth,s);a!==r.email&&await r.reload()}async function U1(r,e,t){const n=Se(r),a={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:await r.getIdToken(),newEmail:e};t&&Tf(n.auth,a,t);const{email:u}=await h1(n.auth,a);u!==r.email&&await r.reload()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function j1(r,e){return _t(r,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function B1(r,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const n=Se(r),a={idToken:await n.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},u=await wi(n,j1(n.auth,a));n.displayName=u.displayName||null,n.photoURL=u.photoUrl||null;const d=n.providerData.find(({providerId:f})=>f==="password");d&&(d.displayName=n.displayName,d.photoURL=n.photoURL),await n._updateTokensIfNecessary(u)}function z1(r,e){const t=Se(r);return at(t.auth.app)?Promise.reject(qt(t.auth)):QT(t,e,null)}function q1(r,e){return QT(Se(r),null,e)}async function QT(r,e,t){const{auth:n}=r,a={idToken:await r.getIdToken(),returnSecureToken:!0};e&&(a.email=e),t&&(a.password=t);const u=await wi(r,i1(n,a));await r._updateTokensIfNecessary(u,!0)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $1(r){var s,a;if(!r)return null;const{providerId:e}=r,t=r.rawUserInfo?JSON.parse(r.rawUserInfo):{},n=r.isNewUser||r.kind==="identitytoolkit#SignupNewUserResponse";if(!e&&(r!=null&&r.idToken)){const u=(a=(s=yf(r.idToken))==null?void 0:s.firebase)==null?void 0:a.sign_in_provider;if(u){const d=u!=="anonymous"&&u!=="custom"?u:null;return new Xa(n,d)}}if(!e)return null;switch(e){case"facebook.com":return new W1(n,t);case"github.com":return new G1(n,t);case"google.com":return new H1(n,t);case"twitter.com":return new K1(n,t,r.screenName||null);case"custom":case"anonymous":return new Xa(n,null);default:return new Xa(n,e,t)}}class Xa{constructor(e,t,n={}){this.isNewUser=e,this.providerId=t,this.profile=n}}class JT extends Xa{constructor(e,t,n,s){super(e,t,n),this.username=s}}class W1 extends Xa{constructor(e,t){super(e,"facebook.com",t)}}class G1 extends JT{constructor(e,t){super(e,"github.com",t,typeof(t==null?void 0:t.login)=="string"?t==null?void 0:t.login:null)}}class H1 extends Xa{constructor(e,t){super(e,"google.com",t)}}class K1 extends JT{constructor(e,t,n){super(e,"twitter.com",t,n)}}function Q1(r){const{user:e,_tokenResponse:t}=r;return e.isAnonymous&&!t?{providerId:null,isNewUser:!1,profile:null}:$1(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yo{constructor(e,t,n){this.type=e,this.credential=t,this.user=n}static _fromIdtoken(e,t){return new yo("enroll",e,t)}static _fromMfaPendingCredential(e){return new yo("signin",e)}toJSON(){return{multiFactorSession:{[this.type==="enroll"?"idToken":"pendingCredential"]:this.credential}}}static fromJSON(e){var t,n;if(e!=null&&e.multiFactorSession){if((t=e.multiFactorSession)!=null&&t.pendingCredential)return yo._fromMfaPendingCredential(e.multiFactorSession.pendingCredential);if((n=e.multiFactorSession)!=null&&n.idToken)return yo._fromIdtoken(e.multiFactorSession.idToken)}return null}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s_{constructor(e,t,n){this.session=e,this.hints=t,this.signInResolver=n}static _fromError(e,t){const n=ft(e),s=t.customData._serverResponse,a=(s.mfaInfo||[]).map(d=>jc._fromServerResponse(n,d));te(s.mfaPendingCredential,n,"internal-error");const u=yo._fromMfaPendingCredential(s.mfaPendingCredential);return new s_(u,a,async d=>{const f=await d._process(n,u);delete s.mfaInfo,delete s.mfaPendingCredential;const m={...s,idToken:f.idToken,refreshToken:f.refreshToken};switch(t.operationType){case"signIn":const y=await er._fromIdTokenResponse(n,t.operationType,m);return await n._updateCurrentUser(y.user),y;case"reauthenticate":return te(t.user,n,"internal-error"),er._forOperation(t.user,t.operationType,m);default:Yt(n,"internal-error")}})}async resolveSignIn(e){const t=e;return this.signInResolver(t)}}function J1(r,e){var s;const t=Se(r),n=e;return te(e.customData.operationType,t,"argument-error"),te((s=n.customData._serverResponse)==null?void 0:s.mfaPendingCredential,t,"argument-error"),s_._fromError(t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cI(r,e){return _t(r,"POST","/v2/accounts/mfaEnrollment:start",gt(r,e))}function Y1(r,e){return _t(r,"POST","/v2/accounts/mfaEnrollment:finalize",gt(r,e))}function X1(r,e){return _t(r,"POST","/v2/accounts/mfaEnrollment:withdraw",gt(r,e))}class o_{constructor(e){this.user=e,this.enrolledFactors=[],e._onReload(t=>{t.mfaInfo&&(this.enrolledFactors=t.mfaInfo.map(n=>jc._fromServerResponse(e.auth,n)))})}static _fromUser(e){return new o_(e)}async getSession(){return yo._fromIdtoken(await this.user.getIdToken(),this.user)}async enroll(e,t){const n=e,s=await this.getSession(),a=await wi(this.user,n._process(this.user.auth,s,t));return await this.user._updateTokensIfNecessary(a),this.user.reload()}async unenroll(e){const t=typeof e=="string"?e:e.uid,n=await this.user.getIdToken();try{const s=await wi(this.user,X1(this.user.auth,{idToken:n,mfaEnrollmentId:t}));this.enrolledFactors=this.enrolledFactors.filter(({uid:a})=>a!==t),await this.user._updateTokensIfNecessary(s),await this.user.reload()}catch(s){throw s}}}const Fm=new WeakMap;function Z1(r){const e=Se(r);return Fm.has(e)||Fm.set(e,o_._fromUser(e)),Fm.get(e)}const Jd="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YT{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Jd,"1"),this.storage.removeItem(Jd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eN=1e3,tN=10;class XT extends YT{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=OT(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((u,d,f)=>{this.notifyListeners(u,f)});return}const n=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const u=this.storage.getItem(n);!t&&this.localCache[n]===u||this.notifyListeners(n,u)},a=this.storage.getItem(n);Ok()&&a!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,tN):s()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},eN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}XT.type="LOCAL";const a_=XT;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZT extends YT{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}ZT.type="SESSION";const Ao=ZT;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nN(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sf{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const n=new Sf(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:s,data:a}=t.data,u=this.handlersMap[s];if(!(u!=null&&u.size))return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});const d=Array.from(u).map(async m=>m(t.origin,a)),f=await nN(d);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:f})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Sf.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bc(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rN{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let a,u;return new Promise((d,f)=>{const m=Bc("",20);s.port1.start();const y=setTimeout(()=>{f(new Error("unsupported_event"))},n);u={messageChannel:s,onMessage(w){const E=w;if(E.data.eventId===m)switch(E.data.status){case"ack":clearTimeout(y),a=setTimeout(()=>{f(new Error("timeout"))},3e3);break;case"done":clearTimeout(a),d(E.data.response);break;default:clearTimeout(y),clearTimeout(a),f(new Error("invalid_response"));break}}},this.handlers.add(u),s.port1.addEventListener("message",u.onMessage),this.target.postMessage({eventType:e,eventId:m,data:t},[s.port2])}).finally(()=>{u&&this.removeMessageHandler(u)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rt(){return window}function iN(r){Rt().location.href=r}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function l_(){return typeof Rt().WorkerGlobalScope<"u"&&typeof Rt().importScripts=="function"}async function sN(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function oN(){var r;return((r=navigator==null?void 0:navigator.serviceWorker)==null?void 0:r.controller)||null}function aN(){return l_()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eS="firebaseLocalStorageDb",lN=1,Yd="firebaseLocalStorage",tS="fbase_key";class zc{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Af(r,e){return r.transaction([Yd],e?"readwrite":"readonly").objectStore(Yd)}function uN(){const r=indexedDB.deleteDatabase(eS);return new zc(r).toPromise()}function ng(){const r=indexedDB.open(eS,lN);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{const n=r.result;try{n.createObjectStore(Yd,{keyPath:tS})}catch(s){t(s)}}),r.addEventListener("success",async()=>{const n=r.result;n.objectStoreNames.contains(Yd)?e(n):(n.close(),await uN(),e(await ng()))})})}async function hI(r,e,t){const n=Af(r,!0).put({[tS]:e,value:t});return new zc(n).toPromise()}async function cN(r,e){const t=Af(r,!1).get(e),n=await new zc(t).toPromise();return n===void 0?null:n.value}function dI(r,e){const t=Af(r,!0).delete(e);return new zc(t).toPromise()}const hN=800,dN=3;class nS{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ng(),this.db)}async _withRetries(e){let t=0;for(;;)try{const n=await this._openDb();return await e(n)}catch(n){if(t++>dN)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return l_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Sf._getInstance(aN()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,n;if(this.activeServiceWorker=await sN(),!this.activeServiceWorker)return;this.sender=new rN(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(n=e[0])!=null&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||oN()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await ng();return await hI(e,Jd,"1"),await dI(e,Jd),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>hI(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(n=>cN(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>dI(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const a=Af(s,!1).getAll();return new zc(a).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],n=new Set;if(e.length!==0)for(const{fbase_key:s,value:a}of e)n.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(a)&&(this.notifyListeners(s,a),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!n.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const s of Array.from(n))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),hN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}nS.type="LOCAL";const yc=nS;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fI(r,e){return _t(r,"POST","/v2/accounts/mfaSignIn:start",gt(r,e))}function fN(r,e){return _t(r,"POST","/v2/accounts/mfaSignIn:finalize",gt(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Um=MT("rcb"),pN=new Lc(3e4,6e4);class mN{constructor(){var e;this.hostLanguage="",this.counter=0,this.librarySeparatelyLoaded=!!((e=Rt().grecaptcha)!=null&&e.render)}load(e,t=""){return te(gN(t),e,"argument-error"),this.shouldResolveImmediately(t)&&tI(Rt().grecaptcha)?Promise.resolve(Rt().grecaptcha):new Promise((n,s)=>{const a=Rt().setTimeout(()=>{s(Ot(e,"network-request-failed"))},pN.get());Rt()[Um]=()=>{Rt().clearTimeout(a),delete Rt()[Um];const d=Rt().grecaptcha;if(!d||!tI(d)){s(Ot(e,"internal-error"));return}const f=d.render;d.render=(m,y)=>{const w=f(m,y);return this.counter++,w},this.hostLanguage=t,n(d)};const u=`${zk()}?${Rl({onload:Um,render:"explicit",hl:t})}`;e_(u).catch(()=>{clearTimeout(a),s(Ot(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){var t;return!!((t=Rt().grecaptcha)!=null&&t.render)&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}function gN(r){return r.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(r)}class _N{async load(e){return new Hk(e)}clearedOneInstance(){}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ec="recaptcha",yN={theme:"light",type:"image"};let vN=class{constructor(e,t,n={...yN}){this.parameters=n,this.type=ec,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=ft(e),this.isInvisible=this.parameters.size==="invisible",te(typeof document<"u",this.auth,"operation-not-supported-in-this-environment");const s=typeof t=="string"?document.getElementById(t):t;te(s,this.auth,"argument-error"),this.container=s,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new _N:new mN,this.validateStartingState()}async verify(){this.assertNotDestroyed();const e=await this.render(),t=this.getAssertedRecaptcha(),n=t.getResponse(e);return n||new Promise(s=>{const a=u=>{u&&(this.tokenChangeListeners.delete(a),s(u))};this.tokenChangeListeners.add(a),this.isInvisible&&t.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise?this.renderPromise:(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e}),this.renderPromise)}_reset(){this.assertNotDestroyed(),this.widgetId!==null&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){te(!this.parameters.sitekey,this.auth,"argument-error"),te(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),te(typeof document<"u",this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return t=>{if(this.tokenChangeListeners.forEach(n=>n(t)),typeof e=="function")e(t);else if(typeof e=="string"){const n=Rt()[e];typeof n=="function"&&n(t)}}}assertNotDestroyed(){te(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){const t=document.createElement("div");e.appendChild(t),e=t}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){te(Xg()&&!l_(),this.auth,"internal-error"),await wN(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);const e=await Tk(this.auth);te(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return te(this.recaptcha,this.auth,"internal-error"),this.recaptcha}};function wN(){let r=null;return new Promise(e=>{if(document.readyState==="complete"){e();return}r=()=>e(),window.addEventListener("load",r)}).catch(e=>{throw r&&window.removeEventListener("load",r),e})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u_{constructor(e,t){this.verificationId=e,this.onConfirmation=t}confirm(e){const t=To._fromVerification(this.verificationId,e);return this.onConfirmation(t)}}async function IN(r,e,t){if(at(r.app))return Promise.reject(qt(r));const n=ft(r),s=await Rf(n,e,Se(t));return new u_(s,a=>Ef(n,a))}async function EN(r,e,t){const n=Se(r);await If(!1,n,"phone");const s=await Rf(n.auth,e,Se(t));return new u_(s,a=>GT(n,a))}async function TN(r,e,t){const n=Se(r);if(at(n.auth.app))return Promise.reject(qt(n.auth));const s=await Rf(n.auth,e,Se(t));return new u_(s,a=>HT(n,a))}async function Rf(r,e,t){var n;if(!r._getRecaptchaConfig())try{await Zk(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let s;if(typeof e=="string"?s={phoneNumber:e}:s=e,"session"in s){const a=s.session;if("phoneNumber"in s){te(a.type==="enroll",r,"internal-error");const u={idToken:a.credential,phoneEnrollmentInfo:{phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await cs(r,u,"mfaSmsEnrollment",async(y,w)=>{if(w.phoneEnrollmentInfo.captchaResponse===Zu){te((t==null?void 0:t.type)===ec,y,"argument-error");const E=await jm(y,w,t);return cI(y,E)}return cI(y,w)},"PHONE_PROVIDER").catch(y=>Promise.reject(y))).phoneSessionInfo.sessionInfo}else{te(a.type==="signin",r,"internal-error");const u=((n=s.multiFactorHint)==null?void 0:n.uid)||s.multiFactorUid;te(u,r,"missing-multi-factor-info");const d={mfaPendingCredential:a.credential,mfaEnrollmentId:u,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await cs(r,d,"mfaSmsSignIn",async(w,E)=>{if(E.phoneSignInInfo.captchaResponse===Zu){te((t==null?void 0:t.type)===ec,w,"argument-error");const R=await jm(w,E,t);return fI(w,R)}return fI(w,E)},"PHONE_PROVIDER").catch(w=>Promise.reject(w))).phoneResponseInfo.sessionInfo}}else{const a={phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await cs(r,a,"sendVerificationCode",async(m,y)=>{if(y.captchaResponse===Zu){te((t==null?void 0:t.type)===ec,m,"argument-error");const w=await jm(m,y,t);return lI(m,w)}return lI(m,y)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).sessionInfo}}finally{t==null||t._reset()}}async function SN(r,e){const t=Se(r);if(at(t.auth.app))return Promise.reject(qt(t.auth));await t_(t,e)}async function jm(r,e,t){te(t.type===ec,r,"argument-error");const n=await t.verify();te(typeof n=="string",r,"argument-error");const s={...e};if("phoneEnrollmentInfo"in s){const a=s.phoneEnrollmentInfo.phoneNumber,u=s.phoneEnrollmentInfo.captchaResponse,d=s.phoneEnrollmentInfo.clientType,f=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:a,recaptchaToken:n,captchaResponse:u,clientType:d,recaptchaVersion:f}}),s}else if("phoneSignInInfo"in s){const a=s.phoneSignInInfo.captchaResponse,u=s.phoneSignInInfo.clientType,d=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:a,clientType:u,recaptchaVersion:d}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ro=class kd{constructor(e){this.providerId=kd.PROVIDER_ID,this.auth=ft(e)}verifyPhoneNumber(e,t){return Rf(this.auth,e,Se(t))}static credential(e,t){return To._fromVerification(e,t)}static credentialFromResult(e){const t=e;return kd.credentialFromTaggedObject(t)}static credentialFromError(e){return kd.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{phoneNumber:t,temporaryProof:n}=e;return t&&n?To._fromTokenResponse(t,n):null}};Ro.PROVIDER_ID="phone";Ro.PHONE_SIGN_IN_METHOD="phone";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fo(r,e){return e?Un(e):(te(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c_ extends Cl{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return yi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return yi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return yi(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function AN(r){return WT(r.auth,new c_(r),r.bypassAuthState)}function RN(r){const{auth:e,user:t}=r;return te(t,e,"internal-error"),$T(t,new c_(r),r.bypassAuthState)}async function PN(r){const{auth:e,user:t}=r;return te(t,e,"internal-error"),t_(t,new c_(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rS{constructor(e,t,n,s,a=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=a,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:n,postBody:s,tenantId:a,error:u,type:d}=e;if(u){this.reject(u);return}const f={auth:this.auth,requestUri:t,sessionId:n,tenantId:a||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(d)(f))}catch(m){this.reject(m)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return AN;case"linkViaPopup":case"linkViaRedirect":return PN;case"reauthViaPopup":case"reauthViaRedirect":return RN;default:Yt(this.auth,"internal-error")}}resolve(e){Tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Tr(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CN=new Lc(2e3,1e4);async function kN(r,e,t){if(at(r.app))return Promise.reject(Ot(r,"operation-not-supported-in-this-environment"));const n=ft(r);Pl(r,e,Si);const s=Fo(n,t);return new gi(n,"signInViaPopup",e,s).executeNotNull()}async function NN(r,e,t){const n=Se(r);if(at(n.auth.app))return Promise.reject(Ot(n.auth,"operation-not-supported-in-this-environment"));Pl(n.auth,e,Si);const s=Fo(n.auth,t);return new gi(n.auth,"reauthViaPopup",e,s,n).executeNotNull()}async function xN(r,e,t){const n=Se(r);Pl(n.auth,e,Si);const s=Fo(n.auth,t);return new gi(n.auth,"linkViaPopup",e,s,n).executeNotNull()}class gi extends rS{constructor(e,t,n,s,a){super(e,t,s,a),this.provider=n,this.authWindow=null,this.pollId=null,gi.currentPopupAction&&gi.currentPopupAction.cancel(),gi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return te(e,this.auth,"internal-error"),e}async onExecution(){Tr(this.filter.length===1,"Popup operations only handle one event");const e=Bc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ot(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Ot(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,gi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,n;if((n=(t=this.authWindow)==null?void 0:t.window)!=null&&n.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ot(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,CN.get())};e()}}gi.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bN="pendingRedirect",tc=new Map;class DN extends rS{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=tc.get(this.auth._key());if(!e){try{const n=await VN(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}tc.set(this.auth._key(),e)}return this.bypassAuthState||tc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function VN(r,e){const t=sS(e),n=iS(r);if(!await n._isAvailable())return!1;const s=await n._get(t)==="true";return await n._remove(t),s}async function h_(r,e){return iS(r)._set(sS(e),"true")}function ON(){tc.clear()}function d_(r,e){tc.set(r._key(),e)}function iS(r){return Un(r._redirectPersistence)}function sS(r){return Eo(bN,r.config.apiKey,r.name)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LN(r,e,t){return MN(r,e,t)}async function MN(r,e,t){if(at(r.app))return Promise.reject(qt(r));const n=ft(r);Pl(r,e,Si),await n._initializationPromise;const s=Fo(n,t);return await h_(s,n),s._openRedirect(n,e,"signInViaRedirect")}function FN(r,e,t){return UN(r,e,t)}async function UN(r,e,t){const n=Se(r);if(Pl(n.auth,e,Si),at(n.auth.app))return Promise.reject(qt(n.auth));await n.auth._initializationPromise;const s=Fo(n.auth,t);await h_(s,n.auth);const a=await oS(n);return s._openRedirect(n.auth,e,"reauthViaRedirect",a)}function jN(r,e,t){return BN(r,e,t)}async function BN(r,e,t){const n=Se(r);Pl(n.auth,e,Si),await n.auth._initializationPromise;const s=Fo(n.auth,t);await If(!1,n,e.providerId),await h_(s,n.auth);const a=await oS(n);return s._openRedirect(n.auth,e,"linkViaRedirect",a)}async function zN(r,e){return await ft(r)._initializationPromise,Pf(r,e,!1)}async function Pf(r,e,t=!1){if(at(r.app))return Promise.reject(qt(r));const n=ft(r),s=Fo(n,e),u=await new DN(n,s,t).execute();return u&&!t&&(delete u.user._redirectEventId,await n._persistUserIfCurrent(u.user),await n._setRedirectUser(null,e)),u}async function oS(r){const e=Bc(`${r.uid}:::`);return r._redirectEventId=e,await r.auth._setRedirectUser(r),await r.auth._persistUserIfCurrent(r),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qN=600*1e3;class aS{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!$N(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var n;if(e.error&&!lS(e)){const s=((n=e.error.code)==null?void 0:n.split("auth/")[1])||"internal-error";t.onError(Ot(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=qN&&this.cachedEventUids.clear(),this.cachedEventUids.has(pI(e))}saveEventToCache(e){this.cachedEventUids.add(pI(e)),this.lastProcessedEventTime=Date.now()}}function pI(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function lS({type:r,error:e}){return r==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function $N(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return lS(r);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uS(r,e={}){return _t(r,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WN=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,GN=/^https?/;async function HN(r){if(r.config.emulator)return;const{authorizedDomains:e}=await uS(r);for(const t of e)try{if(KN(t))return}catch{}Yt(r,"unauthorized-domain")}function KN(r){const e=mc(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){const u=new URL(r);return u.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&u.hostname===n}if(!GN.test(t))return!1;if(WN.test(r))return n===r;const s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QN=new Lc(3e4,6e4);function mI(){const r=Rt().___jsl;if(r!=null&&r.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function JN(r){return new Promise((e,t)=>{var s,a,u;function n(){mI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{mI(),t(Ot(r,"network-request-failed"))},timeout:QN.get()})}if((a=(s=Rt().gapi)==null?void 0:s.iframes)!=null&&a.Iframe)e(gapi.iframes.getContext());else if((u=Rt().gapi)!=null&&u.load)n();else{const d=MT("iframefcb");return Rt()[d]=()=>{gapi.load?n():t(Ot(r,"network-request-failed"))},e_(`${$k()}?onload=${d}`).catch(f=>t(f))}}).catch(e=>{throw Nd=null,e})}let Nd=null;function YN(r){return Nd=Nd||JN(r),Nd}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XN=new Lc(5e3,15e3),ZN="__/auth/iframe",ex="emulator/auth/iframe",tx={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},nx=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function rx(r){const e=r.config;te(e.authDomain,r,"auth-domain-config-required");const t=e.emulator?Zg(e,ex):`https://${r.config.authDomain}/${ZN}`,n={apiKey:e.apiKey,appName:r.name,v:Ps},s=nx.get(r.config.apiHost);s&&(n.eid=s);const a=r._getFrameworks();return a.length&&(n.fw=a.join(",")),`${t}?${Rl(n).slice(1)}`}async function ix(r){const e=await YN(r),t=Rt().gapi;return te(t,r,"internal-error"),e.open({where:document.body,url:rx(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:tx,dontclear:!0},n=>new Promise(async(s,a)=>{await n.restyle({setHideOnLeave:!1});const u=Ot(r,"network-request-failed"),d=Rt().setTimeout(()=>{a(u)},XN.get());function f(){Rt().clearTimeout(d),s(n)}n.ping(f).then(f,()=>{a(u)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sx={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ox=500,ax=600,lx="_blank",ux="http://localhost";class gI{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function cx(r,e,t,n=ox,s=ax){const a=Math.max((window.screen.availHeight-s)/2,0).toString(),u=Math.max((window.screen.availWidth-n)/2,0).toString();let d="";const f={...sx,width:n.toString(),height:s.toString(),top:a,left:u},m=dt().toLowerCase();t&&(d=xT(m)?lx:t),kT(m)&&(e=e||ux,f.scrollbars="yes");const y=Object.entries(f).reduce((E,[R,M])=>`${E}${R}=${M},`,"");if(Vk(m)&&d!=="_self")return hx(e||"",d),new gI(null);const w=window.open(e||"",d,y);te(w,r,"popup-blocked");try{w.focus()}catch{}return new gI(w)}function hx(r,e){const t=document.createElement("a");t.href=r,t.target=e;const n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dx="__/auth/handler",fx="emulator/auth/handler",px=encodeURIComponent("fac");async function rg(r,e,t,n,s,a){te(r.config.authDomain,r,"auth-domain-config-required"),te(r.config.apiKey,r,"invalid-api-key");const u={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Ps,eventId:s};if(e instanceof Si){e.setDefaultLanguage(r.languageCode),u.providerId=e.providerId||"",B0(e.getCustomParameters())||(u.customParameters=JSON.stringify(e.getCustomParameters()));for(const[y,w]of Object.entries(a||{}))u[y]=w}if(e instanceof kl){const y=e.getScopes().filter(w=>w!=="");y.length>0&&(u.scopes=y.join(","))}r.tenantId&&(u.tid=r.tenantId);const d=u;for(const y of Object.keys(d))d[y]===void 0&&delete d[y];const f=await r._getAppCheckToken(),m=f?`#${px}=${encodeURIComponent(f)}`:"";return`${mx(r)}?${Rl(d).slice(1)}${m}`}function mx({config:r}){return r.emulator?Zg(r,fx):`https://${r.authDomain}/${dx}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bm="webStorageSupport";class gx{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ao,this._completeRedirectFn=Pf,this._overrideRedirectResult=d_}async _openPopup(e,t,n,s){var u;Tr((u=this.eventManagers[e._key()])==null?void 0:u.manager,"_initialize() not called before _openPopup()");const a=await rg(e,t,n,mc(),s);return cx(e,a,Bc())}async _openRedirect(e,t,n,s){await this._originValidation(e);const a=await rg(e,t,n,mc(),s);return iN(a),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:a}=this.eventManagers[t];return s?Promise.resolve(s):(Tr(a,"If manager is not set, promise should be"),a)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await ix(e),n=new aS(e);return t.register("authEvent",s=>(te(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Bm,{type:Bm},s=>{var u;const a=(u=s==null?void 0:s[0])==null?void 0:u[Bm];a!==void 0&&t(!!a),Yt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=HN(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return OT()||NT()||Fc()}}const _x=gx;class yx{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return Br("unexpected MultiFactorSessionType")}}}class f_ extends yx{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new f_(e)}_finalizeEnroll(e,t,n){return Y1(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return fN(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class cS{constructor(){}static assertion(e){return f_._fromCredential(e)}}cS.FACTOR_ID="phone";var _I="@firebase/auth",yI="1.11.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vx{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(n=>{e((n==null?void 0:n.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){te(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wx(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Ix(r){_s(new Kr("auth",(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),a=e.getProvider("app-check-internal"),{apiKey:u,authDomain:d}=n.options;te(u&&!u.includes(":"),"invalid-api-key",{appName:n.name});const f={apiKey:u,authDomain:d,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:LT(r)},m=new jk(n,s,a,f);return e1(m,t),m},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),_s(new Kr("auth-internal",e=>{const t=ft(e.getProvider("auth").getImmediate());return(n=>new vx(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),vr(_I,yI,wx(r)),vr(_I,yI,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ex=300;k0("authIdTokenMaxAge");function Tx(){var r;return((r=document.getElementsByTagName("head"))==null?void 0:r[0])??document}Bk({loadJS(r){return new Promise((e,t)=>{const n=document.createElement("script");n.setAttribute("src",r),n.onload=e,n.onerror=s=>{const a=Ot("internal-error");a.customData=s,t(a)},n.type="text/javascript",n.charset="UTF-8",Tx().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Ix("Browser");/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Po(){return window}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sx=2e3;async function Ax(r,e,t){const{BuildInfo:n}=Po();Tr(e.sessionId,"AuthEvent did not contain a session ID");const s=await Nx(e.sessionId),a={};return Fc()?a.ibi=n.packageName:Mc()?a.apn=n.packageName:Yt(r,"operation-not-supported-in-this-environment"),n.displayName&&(a.appDisplayName=n.displayName),a.sessionId=s,rg(r,t,e.type,void 0,e.eventId??void 0,a)}async function Rx(r){const{BuildInfo:e}=Po(),t={};Fc()?t.iosBundleId=e.packageName:Mc()?t.androidPackageName=e.packageName:Yt(r,"operation-not-supported-in-this-environment"),await uS(r,t)}function Px(r){const{cordova:e}=Po();return new Promise(t=>{e.plugins.browsertab.isAvailable(n=>{let s=null;n?e.plugins.browsertab.openUrl(r):s=e.InAppBrowser.open(r,Dk()?"_blank":"_system","location=yes"),t(s)})})}async function Cx(r,e,t){const{cordova:n}=Po();let s=()=>{};try{await new Promise((a,u)=>{let d=null;function f(){var E;a();const w=(E=n.plugins.browsertab)==null?void 0:E.close;typeof w=="function"&&w(),typeof(t==null?void 0:t.close)=="function"&&t.close()}function m(){d||(d=window.setTimeout(()=>{u(Ot(r,"redirect-cancelled-by-user"))},Sx))}function y(){(document==null?void 0:document.visibilityState)==="visible"&&m()}e.addPassiveListener(f),document.addEventListener("resume",m,!1),Mc()&&document.addEventListener("visibilitychange",y,!1),s=()=>{e.removePassiveListener(f),document.removeEventListener("resume",m,!1),document.removeEventListener("visibilitychange",y,!1),d&&window.clearTimeout(d)}})}finally{s()}}function kx(r){var t,n,s,a,u,d,f,m,y,w;const e=Po();te(typeof((t=e==null?void 0:e.universalLinks)==null?void 0:t.subscribe)=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-universal-links-plugin-fix"}),te(typeof((n=e==null?void 0:e.BuildInfo)==null?void 0:n.packageName)<"u",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-buildInfo"}),te(typeof((u=(a=(s=e==null?void 0:e.cordova)==null?void 0:s.plugins)==null?void 0:a.browsertab)==null?void 0:u.openUrl)=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-browsertab"}),te(typeof((m=(f=(d=e==null?void 0:e.cordova)==null?void 0:d.plugins)==null?void 0:f.browsertab)==null?void 0:m.isAvailable)=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-browsertab"}),te(typeof((w=(y=e==null?void 0:e.cordova)==null?void 0:y.InAppBrowser)==null?void 0:w.open)=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-inappbrowser"})}async function Nx(r){const e=xx(r),t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t)).map(s=>s.toString(16).padStart(2,"0")).join("")}function xx(r){if(Tr(/[0-9a-zA-Z]+/.test(r),"Can only convert alpha-numeric strings"),typeof TextEncoder<"u")return new TextEncoder().encode(r);const e=new ArrayBuffer(r.length),t=new Uint8Array(e);for(let n=0;n<r.length;n++)t[n]=r.charCodeAt(n);return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bx=20;class Dx extends aS{constructor(){super(...arguments),this.passiveListeners=new Set,this.initPromise=new Promise(e=>{this.resolveInitialized=e})}addPassiveListener(e){this.passiveListeners.add(e)}removePassiveListener(e){this.passiveListeners.delete(e)}resetRedirect(){this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1}onEvent(e){return this.resolveInitialized(),this.passiveListeners.forEach(t=>t(e)),super.onEvent(e)}async initialized(){await this.initPromise}}function Vx(r,e,t=null){return{type:e,eventId:t,urlResponse:null,sessionId:Mx(),postBody:null,tenantId:r.tenantId,error:Ot(r,"no-auth-event")}}function Ox(r,e){return ig()._set(sg(r),e)}async function vI(r){const e=await ig()._get(sg(r));return e&&await ig()._remove(sg(r)),e}function Lx(r,e){var n,s;const t=Ux(e);if(t.includes("/__/auth/callback")){const a=xd(t),u=a.firebaseError?Fx(decodeURIComponent(a.firebaseError)):null,d=(s=(n=u==null?void 0:u.code)==null?void 0:n.split("auth/"))==null?void 0:s[1],f=d?Ot(d):null;return f?{type:r.type,eventId:r.eventId,tenantId:r.tenantId,error:f,urlResponse:null,sessionId:null,postBody:null}:{type:r.type,eventId:r.eventId,tenantId:r.tenantId,sessionId:r.sessionId,urlResponse:t,postBody:null}}return null}function Mx(){const r=[],e="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let t=0;t<bx;t++){const n=Math.floor(Math.random()*e.length);r.push(e.charAt(n))}return r.join("")}function ig(){return Un(a_)}function sg(r){return Eo("authEvent",r.config.apiKey,r.name)}function Fx(r){try{return JSON.parse(r)}catch{return null}}function Ux(r){const e=xd(r),t=e.link?decodeURIComponent(e.link):void 0,n=xd(t).link,s=e.deep_link_id?decodeURIComponent(e.deep_link_id):void 0;return xd(s).link||s||n||t||r}function xd(r){if(!(r!=null&&r.includes("?")))return{};const[e,...t]=r.split("?");return Ka(t.join("?"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jx=500;class Bx{constructor(){this._redirectPersistence=Ao,this._shouldInitProactively=!0,this.eventManagers=new Map,this.originValidationPromises={},this._completeRedirectFn=Pf,this._overrideRedirectResult=d_}async _initialize(e){const t=e._key();let n=this.eventManagers.get(t);return n||(n=new Dx(e),this.eventManagers.set(t,n),this.attachCallbackListeners(e,n)),n}_openPopup(e){Yt(e,"operation-not-supported-in-this-environment")}async _openRedirect(e,t,n,s){kx(e);const a=await this._initialize(e);await a.initialized(),a.resetRedirect(),ON(),await this._originValidation(e);const u=Vx(e,n,s);await Ox(e,u);const d=await Ax(e,u,t),f=await Px(d);return Cx(e,a,f)}_isIframeWebStorageSupported(e,t){throw new Error("Method not implemented.")}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Rx(e)),this.originValidationPromises[t]}attachCallbackListeners(e,t){const{universalLinks:n,handleOpenURL:s,BuildInfo:a}=Po(),u=setTimeout(async()=>{await vI(e),t.onEvent(wI())},jx),d=async y=>{clearTimeout(u);const w=await vI(e);let E=null;w&&(y!=null&&y.url)&&(E=Lx(w,y.url)),t.onEvent(E||wI())};typeof n<"u"&&typeof n.subscribe=="function"&&n.subscribe(null,d);const f=s,m=`${a.packageName.toLowerCase()}://`;Po().handleOpenURL=async y=>{if(y.toLowerCase().startsWith(m)&&d({url:y}),typeof f=="function")try{f(y)}catch(w){console.error(w)}}}}const zx=Bx;function wI(){return{type:"unknown",eventId:null,sessionId:null,urlResponse:null,postBody:null,tenantId:null,error:Ot("no-auth-event")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qx(r,e){ft(r)._logFramework(e)}var $x="@firebase/auth-compat",Wx="0.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gx=1e3;function nc(){var r;return((r=self==null?void 0:self.location)==null?void 0:r.protocol)||null}function Hx(){return nc()==="http:"||nc()==="https:"}function hS(r=dt()){return!!((nc()==="file:"||nc()==="ionic:"||nc()==="capacitor:")&&r.toLowerCase().match(/iphone|ipad|ipod|android/))}function Kx(){return $g()||gf()}function Qx(){return rT()&&(document==null?void 0:document.documentMode)===11}function Jx(r=dt()){return/Edge\/\d+/.test(r)}function Yx(r=dt()){return Qx()||Jx(r)}function dS(){try{const r=self.localStorage,e=Bc();if(r)return r.setItem(e,"1"),r.removeItem(e),Yx()?dc():!0}catch{return p_()&&dc()}return!1}function p_(){return typeof global<"u"&&"WorkerGlobalScope"in global&&"importScripts"in global}function zm(){return(Hx()||nT()||hS())&&!Kx()&&dS()&&!p_()}function fS(){return hS()&&typeof document<"u"}async function Xx(){return fS()?new Promise(r=>{const e=setTimeout(()=>{r(!1)},Gx);document.addEventListener("deviceready",()=>{clearTimeout(e),r(!0)})}):!1}function Zx(){return typeof window<"u"?window:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fn={LOCAL:"local",NONE:"none",SESSION:"session"},Ou=te,pS="persistence";function eb(r,e){if(Ou(Object.values(Fn).includes(e),r,"invalid-persistence-type"),$g()){Ou(e!==Fn.SESSION,r,"unsupported-persistence-type");return}if(gf()){Ou(e===Fn.NONE,r,"unsupported-persistence-type");return}if(p_()){Ou(e===Fn.NONE||e===Fn.LOCAL&&dc(),r,"unsupported-persistence-type");return}Ou(e===Fn.NONE||dS(),r,"unsupported-persistence-type")}async function og(r){await r._initializationPromise;const e=mS(),t=Eo(pS,r.config.apiKey,r.name);e&&e.setItem(t,r._getPersistenceType())}function tb(r,e){const t=mS();if(!t)return[];const n=Eo(pS,r,e);switch(t.getItem(n)){case Fn.NONE:return[rl];case Fn.LOCAL:return[yc,Ao];case Fn.SESSION:return[Ao];default:return[]}}function mS(){var r;try{return((r=Zx())==null?void 0:r.sessionStorage)||null}catch{return null}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nb=te;class os{constructor(){this.browserResolver=Un(_x),this.cordovaResolver=Un(zx),this.underlyingResolver=null,this._redirectPersistence=Ao,this._completeRedirectFn=Pf,this._overrideRedirectResult=d_}async _initialize(e){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._initialize(e)}async _openPopup(e,t,n,s){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._openPopup(e,t,n,s)}async _openRedirect(e,t,n,s){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._openRedirect(e,t,n,s)}_isIframeWebStorageSupported(e,t){this.assertedUnderlyingResolver._isIframeWebStorageSupported(e,t)}_originValidation(e){return this.assertedUnderlyingResolver._originValidation(e)}get _shouldInitProactively(){return fS()||this.browserResolver._shouldInitProactively}get assertedUnderlyingResolver(){return nb(this.underlyingResolver,"internal-error"),this.underlyingResolver}async selectUnderlyingResolver(){if(this.underlyingResolver)return;const e=await Xx();this.underlyingResolver=e?this.cordovaResolver:this.browserResolver}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gS(r){return r.unwrap()}function rb(r){return r.wrapped()}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ib(r){return _S(r)}function sb(r,e){var n;const t=(n=e.customData)==null?void 0:n._tokenResponse;if((e==null?void 0:e.code)==="auth/multi-factor-auth-required"){const s=e;s.resolver=new ob(r,J1(r,e))}else if(t){const s=_S(e),a=e;s&&(a.credential=s,a.tenantId=t.tenantId||void 0,a.email=t.email||void 0,a.phoneNumber=t.phoneNumber||void 0)}}function _S(r){const{_tokenResponse:e}=r instanceof mn?r.customData:r;if(!e)return null;if(!(r instanceof mn)&&"temporaryProof"in e&&"phoneNumber"in e)return Ro.credentialFromResult(r);const t=e.providerId;if(!t||t===Du.PASSWORD)return null;let n;switch(t){case Du.GOOGLE:n=Fr;break;case Du.FACEBOOK:n=Mr;break;case Du.GITHUB:n=Ur;break;case Du.TWITTER:n=jr;break;default:const{oauthIdToken:s,oauthAccessToken:a,oauthTokenSecret:u,pendingToken:d,nonce:f}=e;return!a&&!u&&!s&&!d?null:d?t.startsWith("saml.")?il._create(t,d):Qr._fromParams({providerId:t,signInMethod:t,pendingToken:d,idToken:s,accessToken:a}):new Ya(t).credential({idToken:s,accessToken:a,rawNonce:f})}return r instanceof mn?n.credentialFromError(r):n.credentialFromResult(r)}function Rn(r,e){return e.catch(t=>{throw t instanceof mn&&sb(r,t),t}).then(t=>{const n=t.operationType,s=t.user;return{operationType:n,credential:ib(t),additionalUserInfo:Q1(t),user:Cf.getOrCreate(s)}})}async function ag(r,e){const t=await e;return{verificationId:t.verificationId,confirm:n=>Rn(r,t.confirm(n))}}class ob{constructor(e,t){this.resolver=t,this.auth=rb(e)}get session(){return this.resolver.session}get hints(){return this.resolver.hints}resolveSignIn(e){return Rn(gS(this.auth),this.resolver.resolveSignIn(e))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Cf=class Wu{constructor(e){this._delegate=e,this.multiFactor=Z1(e)}static getOrCreate(e){return Wu.USER_MAP.has(e)||Wu.USER_MAP.set(e,new Wu(e)),Wu.USER_MAP.get(e)}delete(){return this._delegate.delete()}reload(){return this._delegate.reload()}toJSON(){return this._delegate.toJSON()}getIdTokenResult(e){return this._delegate.getIdTokenResult(e)}getIdToken(e){return this._delegate.getIdToken(e)}linkAndRetrieveDataWithCredential(e){return this.linkWithCredential(e)}async linkWithCredential(e){return Rn(this.auth,GT(this._delegate,e))}async linkWithPhoneNumber(e,t){return ag(this.auth,EN(this._delegate,e,t))}async linkWithPopup(e){return Rn(this.auth,xN(this._delegate,e,os))}async linkWithRedirect(e){return await og(ft(this.auth)),jN(this._delegate,e,os)}reauthenticateAndRetrieveDataWithCredential(e){return this.reauthenticateWithCredential(e)}async reauthenticateWithCredential(e){return Rn(this.auth,HT(this._delegate,e))}reauthenticateWithPhoneNumber(e,t){return ag(this.auth,TN(this._delegate,e,t))}reauthenticateWithPopup(e){return Rn(this.auth,NN(this._delegate,e,os))}async reauthenticateWithRedirect(e){return await og(ft(this.auth)),FN(this._delegate,e,os)}sendEmailVerification(e){return F1(this._delegate,e)}async unlink(e){return await S1(this._delegate,e),this}updateEmail(e){return z1(this._delegate,e)}updatePassword(e){return q1(this._delegate,e)}updatePhoneNumber(e){return SN(this._delegate,e)}updateProfile(e){return B1(this._delegate,e)}verifyBeforeUpdateEmail(e,t){return U1(this._delegate,e,t)}get emailVerified(){return this._delegate.emailVerified}get isAnonymous(){return this._delegate.isAnonymous}get metadata(){return this._delegate.metadata}get phoneNumber(){return this._delegate.phoneNumber}get providerData(){return this._delegate.providerData}get refreshToken(){return this._delegate.refreshToken}get tenantId(){return this._delegate.tenantId}get displayName(){return this._delegate.displayName}get email(){return this._delegate.email}get photoURL(){return this._delegate.photoURL}get providerId(){return this._delegate.providerId}get uid(){return this._delegate.uid}get auth(){return this._delegate.auth}};Cf.USER_MAP=new WeakMap;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lu=te;class lg{constructor(e,t){if(this.app=e,t.isInitialized()){this._delegate=t.getImmediate(),this.linkUnderlyingAuth();return}const{apiKey:n}=e.options;Lu(n,"invalid-api-key",{appName:e.name}),Lu(n,"invalid-api-key",{appName:e.name});const s=typeof window<"u"?os:void 0;this._delegate=t.initialize({options:{persistence:ab(n,e.name),popupRedirectResolver:s}}),this._delegate._updateErrorMap(fk),this.linkUnderlyingAuth()}get emulatorConfig(){return this._delegate.emulatorConfig}get currentUser(){return this._delegate.currentUser?Cf.getOrCreate(this._delegate.currentUser):null}get languageCode(){return this._delegate.languageCode}set languageCode(e){this._delegate.languageCode=e}get settings(){return this._delegate.settings}get tenantId(){return this._delegate.tenantId}set tenantId(e){this._delegate.tenantId=e}useDeviceLanguage(){this._delegate.useDeviceLanguage()}signOut(){return this._delegate.signOut()}useEmulator(e,t){t1(this._delegate,e,t)}applyActionCode(e){return k1(this._delegate,e)}checkActionCode(e){return KT(this._delegate,e)}confirmPasswordReset(e,t){return C1(this._delegate,e,t)}async createUserWithEmailAndPassword(e,t){return Rn(this._delegate,x1(this._delegate,e,t))}fetchProvidersForEmail(e){return this.fetchSignInMethodsForEmail(e)}fetchSignInMethodsForEmail(e){return M1(this._delegate,e)}isSignInWithEmailLink(e){return V1(this._delegate,e)}async getRedirectResult(){Lu(zm(),this._delegate,"operation-not-supported-in-this-environment");const e=await zN(this._delegate,os);return e?Rn(this._delegate,Promise.resolve(e)):{credential:null,user:null}}addFrameworkForLogging(e){qx(this._delegate,e)}onAuthStateChanged(e,t,n){const{next:s,error:a,complete:u}=II(e,t,n);return this._delegate.onAuthStateChanged(s,a,u)}onIdTokenChanged(e,t,n){const{next:s,error:a,complete:u}=II(e,t,n);return this._delegate.onIdTokenChanged(s,a,u)}sendSignInLinkToEmail(e,t){return D1(this._delegate,e,t)}sendPasswordResetEmail(e,t){return P1(this._delegate,e,t||void 0)}async setPersistence(e){eb(this._delegate,e);let t;switch(e){case Fn.SESSION:t=Ao;break;case Fn.LOCAL:t=await Un(yc)._isAvailable()?yc:a_;break;case Fn.NONE:t=rl;break;default:return Yt("argument-error",{appName:this._delegate.name})}return this._delegate.setPersistence(t)}signInAndRetrieveDataWithCredential(e){return this.signInWithCredential(e)}signInAnonymously(){return Rn(this._delegate,T1(this._delegate))}signInWithCredential(e){return Rn(this._delegate,Ef(this._delegate,e))}signInWithCustomToken(e){return Rn(this._delegate,R1(this._delegate,e))}signInWithEmailAndPassword(e,t){return Rn(this._delegate,b1(this._delegate,e,t))}signInWithEmailLink(e,t){return Rn(this._delegate,O1(this._delegate,e,t))}signInWithPhoneNumber(e,t){return ag(this._delegate,IN(this._delegate,e,t))}async signInWithPopup(e){return Lu(zm(),this._delegate,"operation-not-supported-in-this-environment"),Rn(this._delegate,kN(this._delegate,e,os))}async signInWithRedirect(e){return Lu(zm(),this._delegate,"operation-not-supported-in-this-environment"),await og(this._delegate),LN(this._delegate,e,os)}updateCurrentUser(e){return this._delegate.updateCurrentUser(e)}verifyPasswordResetCode(e){return N1(this._delegate,e)}unwrap(){return this._delegate}_delete(){return this._delegate._delete()}linkUnderlyingAuth(){this._delegate.wrapped=()=>this}}lg.Persistence=Fn;function II(r,e,t){let n=r;typeof r!="function"&&({next:n,error:e,complete:t}=r);const s=n;return{next:u=>s(u&&Cf.getOrCreate(u)),error:e,complete:t}}function ab(r,e){const t=tb(r,e);if(typeof self<"u"&&!t.includes(yc)&&t.push(yc),typeof window<"u")for(const n of[a_,Ao])t.includes(n)||t.push(n);return t.includes(rl)||t.push(rl),t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m_{static credential(e,t){return Ro.credential(e,t)}constructor(){this.providerId="phone",this._delegate=new Ro(gS(Er.auth()))}verifyPhoneNumber(e,t){return this._delegate.verifyPhoneNumber(e,t)}unwrap(){return this._delegate}}m_.PHONE_SIGN_IN_METHOD=Ro.PHONE_SIGN_IN_METHOD;m_.PROVIDER_ID=Ro.PROVIDER_ID;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lb=te;class ub{constructor(e,t,n=Er.app()){var s;lb((s=n.options)==null?void 0:s.apiKey,"invalid-api-key",{appName:n.name}),this._delegate=new vN(n.auth(),e,t),this.type=this._delegate.type}clear(){this._delegate.clear()}render(){return this._delegate.render()}verify(){return this._delegate.verify()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cb="auth-compat";function hb(r){r.INTERNAL.registerComponent(new Kr(cb,e=>{const t=e.getProvider("app-compat").getImmediate(),n=e.getProvider("auth");return new lg(t,n)},"PUBLIC").setServiceProps({ActionCodeInfo:{Operation:{EMAIL_SIGNIN:La.EMAIL_SIGNIN,PASSWORD_RESET:La.PASSWORD_RESET,RECOVER_EMAIL:La.RECOVER_EMAIL,REVERT_SECOND_FACTOR_ADDITION:La.REVERT_SECOND_FACTOR_ADDITION,VERIFY_AND_CHANGE_EMAIL:La.VERIFY_AND_CHANGE_EMAIL,VERIFY_EMAIL:La.VERIFY_EMAIL}},EmailAuthProvider:Cs,FacebookAuthProvider:Mr,GithubAuthProvider:Ur,GoogleAuthProvider:Fr,OAuthProvider:Ya,SAMLAuthProvider:Kd,PhoneAuthProvider:m_,PhoneMultiFactorGenerator:cS,RecaptchaVerifier:ub,TwitterAuthProvider:jr,Auth:lg,AuthCredential:Cl,Error:mn}).setInstantiationMode("LAZY").setMultipleInstances(!1)),r.registerVersion($x,Wx)}hb(Er);var EI=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var hs,yS;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(b,S){function C(){}C.prototype=S.prototype,b.D=S.prototype,b.prototype=new C,b.prototype.constructor=b,b.C=function(D,L,U){for(var k=Array(arguments.length-2),rt=2;rt<arguments.length;rt++)k[rt-2]=arguments[rt];return S.prototype[L].apply(D,k)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(n,t),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(b,S,C){C||(C=0);var D=Array(16);if(typeof S=="string")for(var L=0;16>L;++L)D[L]=S.charCodeAt(C++)|S.charCodeAt(C++)<<8|S.charCodeAt(C++)<<16|S.charCodeAt(C++)<<24;else for(L=0;16>L;++L)D[L]=S[C++]|S[C++]<<8|S[C++]<<16|S[C++]<<24;S=b.g[0],C=b.g[1],L=b.g[2];var U=b.g[3],k=S+(U^C&(L^U))+D[0]+3614090360&4294967295;S=C+(k<<7&4294967295|k>>>25),k=U+(L^S&(C^L))+D[1]+3905402710&4294967295,U=S+(k<<12&4294967295|k>>>20),k=L+(C^U&(S^C))+D[2]+606105819&4294967295,L=U+(k<<17&4294967295|k>>>15),k=C+(S^L&(U^S))+D[3]+3250441966&4294967295,C=L+(k<<22&4294967295|k>>>10),k=S+(U^C&(L^U))+D[4]+4118548399&4294967295,S=C+(k<<7&4294967295|k>>>25),k=U+(L^S&(C^L))+D[5]+1200080426&4294967295,U=S+(k<<12&4294967295|k>>>20),k=L+(C^U&(S^C))+D[6]+2821735955&4294967295,L=U+(k<<17&4294967295|k>>>15),k=C+(S^L&(U^S))+D[7]+4249261313&4294967295,C=L+(k<<22&4294967295|k>>>10),k=S+(U^C&(L^U))+D[8]+1770035416&4294967295,S=C+(k<<7&4294967295|k>>>25),k=U+(L^S&(C^L))+D[9]+2336552879&4294967295,U=S+(k<<12&4294967295|k>>>20),k=L+(C^U&(S^C))+D[10]+4294925233&4294967295,L=U+(k<<17&4294967295|k>>>15),k=C+(S^L&(U^S))+D[11]+2304563134&4294967295,C=L+(k<<22&4294967295|k>>>10),k=S+(U^C&(L^U))+D[12]+1804603682&4294967295,S=C+(k<<7&4294967295|k>>>25),k=U+(L^S&(C^L))+D[13]+4254626195&4294967295,U=S+(k<<12&4294967295|k>>>20),k=L+(C^U&(S^C))+D[14]+2792965006&4294967295,L=U+(k<<17&4294967295|k>>>15),k=C+(S^L&(U^S))+D[15]+1236535329&4294967295,C=L+(k<<22&4294967295|k>>>10),k=S+(L^U&(C^L))+D[1]+4129170786&4294967295,S=C+(k<<5&4294967295|k>>>27),k=U+(C^L&(S^C))+D[6]+3225465664&4294967295,U=S+(k<<9&4294967295|k>>>23),k=L+(S^C&(U^S))+D[11]+643717713&4294967295,L=U+(k<<14&4294967295|k>>>18),k=C+(U^S&(L^U))+D[0]+3921069994&4294967295,C=L+(k<<20&4294967295|k>>>12),k=S+(L^U&(C^L))+D[5]+3593408605&4294967295,S=C+(k<<5&4294967295|k>>>27),k=U+(C^L&(S^C))+D[10]+38016083&4294967295,U=S+(k<<9&4294967295|k>>>23),k=L+(S^C&(U^S))+D[15]+3634488961&4294967295,L=U+(k<<14&4294967295|k>>>18),k=C+(U^S&(L^U))+D[4]+3889429448&4294967295,C=L+(k<<20&4294967295|k>>>12),k=S+(L^U&(C^L))+D[9]+568446438&4294967295,S=C+(k<<5&4294967295|k>>>27),k=U+(C^L&(S^C))+D[14]+3275163606&4294967295,U=S+(k<<9&4294967295|k>>>23),k=L+(S^C&(U^S))+D[3]+4107603335&4294967295,L=U+(k<<14&4294967295|k>>>18),k=C+(U^S&(L^U))+D[8]+1163531501&4294967295,C=L+(k<<20&4294967295|k>>>12),k=S+(L^U&(C^L))+D[13]+2850285829&4294967295,S=C+(k<<5&4294967295|k>>>27),k=U+(C^L&(S^C))+D[2]+4243563512&4294967295,U=S+(k<<9&4294967295|k>>>23),k=L+(S^C&(U^S))+D[7]+1735328473&4294967295,L=U+(k<<14&4294967295|k>>>18),k=C+(U^S&(L^U))+D[12]+2368359562&4294967295,C=L+(k<<20&4294967295|k>>>12),k=S+(C^L^U)+D[5]+4294588738&4294967295,S=C+(k<<4&4294967295|k>>>28),k=U+(S^C^L)+D[8]+2272392833&4294967295,U=S+(k<<11&4294967295|k>>>21),k=L+(U^S^C)+D[11]+1839030562&4294967295,L=U+(k<<16&4294967295|k>>>16),k=C+(L^U^S)+D[14]+4259657740&4294967295,C=L+(k<<23&4294967295|k>>>9),k=S+(C^L^U)+D[1]+2763975236&4294967295,S=C+(k<<4&4294967295|k>>>28),k=U+(S^C^L)+D[4]+1272893353&4294967295,U=S+(k<<11&4294967295|k>>>21),k=L+(U^S^C)+D[7]+4139469664&4294967295,L=U+(k<<16&4294967295|k>>>16),k=C+(L^U^S)+D[10]+3200236656&4294967295,C=L+(k<<23&4294967295|k>>>9),k=S+(C^L^U)+D[13]+681279174&4294967295,S=C+(k<<4&4294967295|k>>>28),k=U+(S^C^L)+D[0]+3936430074&4294967295,U=S+(k<<11&4294967295|k>>>21),k=L+(U^S^C)+D[3]+3572445317&4294967295,L=U+(k<<16&4294967295|k>>>16),k=C+(L^U^S)+D[6]+76029189&4294967295,C=L+(k<<23&4294967295|k>>>9),k=S+(C^L^U)+D[9]+3654602809&4294967295,S=C+(k<<4&4294967295|k>>>28),k=U+(S^C^L)+D[12]+3873151461&4294967295,U=S+(k<<11&4294967295|k>>>21),k=L+(U^S^C)+D[15]+530742520&4294967295,L=U+(k<<16&4294967295|k>>>16),k=C+(L^U^S)+D[2]+3299628645&4294967295,C=L+(k<<23&4294967295|k>>>9),k=S+(L^(C|~U))+D[0]+4096336452&4294967295,S=C+(k<<6&4294967295|k>>>26),k=U+(C^(S|~L))+D[7]+1126891415&4294967295,U=S+(k<<10&4294967295|k>>>22),k=L+(S^(U|~C))+D[14]+2878612391&4294967295,L=U+(k<<15&4294967295|k>>>17),k=C+(U^(L|~S))+D[5]+4237533241&4294967295,C=L+(k<<21&4294967295|k>>>11),k=S+(L^(C|~U))+D[12]+1700485571&4294967295,S=C+(k<<6&4294967295|k>>>26),k=U+(C^(S|~L))+D[3]+2399980690&4294967295,U=S+(k<<10&4294967295|k>>>22),k=L+(S^(U|~C))+D[10]+4293915773&4294967295,L=U+(k<<15&4294967295|k>>>17),k=C+(U^(L|~S))+D[1]+2240044497&4294967295,C=L+(k<<21&4294967295|k>>>11),k=S+(L^(C|~U))+D[8]+1873313359&4294967295,S=C+(k<<6&4294967295|k>>>26),k=U+(C^(S|~L))+D[15]+4264355552&4294967295,U=S+(k<<10&4294967295|k>>>22),k=L+(S^(U|~C))+D[6]+2734768916&4294967295,L=U+(k<<15&4294967295|k>>>17),k=C+(U^(L|~S))+D[13]+1309151649&4294967295,C=L+(k<<21&4294967295|k>>>11),k=S+(L^(C|~U))+D[4]+4149444226&4294967295,S=C+(k<<6&4294967295|k>>>26),k=U+(C^(S|~L))+D[11]+3174756917&4294967295,U=S+(k<<10&4294967295|k>>>22),k=L+(S^(U|~C))+D[2]+718787259&4294967295,L=U+(k<<15&4294967295|k>>>17),k=C+(U^(L|~S))+D[9]+3951481745&4294967295,b.g[0]=b.g[0]+S&4294967295,b.g[1]=b.g[1]+(L+(k<<21&4294967295|k>>>11))&4294967295,b.g[2]=b.g[2]+L&4294967295,b.g[3]=b.g[3]+U&4294967295}n.prototype.u=function(b,S){S===void 0&&(S=b.length);for(var C=S-this.blockSize,D=this.B,L=this.h,U=0;U<S;){if(L==0)for(;U<=C;)s(this,b,U),U+=this.blockSize;if(typeof b=="string"){for(;U<S;)if(D[L++]=b.charCodeAt(U++),L==this.blockSize){s(this,D),L=0;break}}else for(;U<S;)if(D[L++]=b[U++],L==this.blockSize){s(this,D),L=0;break}}this.h=L,this.o+=S},n.prototype.v=function(){var b=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);b[0]=128;for(var S=1;S<b.length-8;++S)b[S]=0;var C=8*this.o;for(S=b.length-8;S<b.length;++S)b[S]=C&255,C/=256;for(this.u(b),b=Array(16),S=C=0;4>S;++S)for(var D=0;32>D;D+=8)b[C++]=this.g[S]>>>D&255;return b};function a(b,S){var C=d;return Object.prototype.hasOwnProperty.call(C,b)?C[b]:C[b]=S(b)}function u(b,S){this.h=S;for(var C=[],D=!0,L=b.length-1;0<=L;L--){var U=b[L]|0;D&&U==S||(C[L]=U,D=!1)}this.g=C}var d={};function f(b){return-128<=b&&128>b?a(b,function(S){return new u([S|0],0>S?-1:0)}):new u([b|0],0>b?-1:0)}function m(b){if(isNaN(b)||!isFinite(b))return w;if(0>b)return F(m(-b));for(var S=[],C=1,D=0;b>=C;D++)S[D]=b/C|0,C*=4294967296;return new u(S,0)}function y(b,S){if(b.length==0)throw Error("number format error: empty string");if(S=S||10,2>S||36<S)throw Error("radix out of range: "+S);if(b.charAt(0)=="-")return F(y(b.substring(1),S));if(0<=b.indexOf("-"))throw Error('number format error: interior "-" character');for(var C=m(Math.pow(S,8)),D=w,L=0;L<b.length;L+=8){var U=Math.min(8,b.length-L),k=parseInt(b.substring(L,L+U),S);8>U?(U=m(Math.pow(S,U)),D=D.j(U).add(m(k))):(D=D.j(C),D=D.add(m(k)))}return D}var w=f(0),E=f(1),R=f(16777216);r=u.prototype,r.m=function(){if(V(this))return-F(this).m();for(var b=0,S=1,C=0;C<this.g.length;C++){var D=this.i(C);b+=(0<=D?D:4294967296+D)*S,S*=4294967296}return b},r.toString=function(b){if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(M(this))return"0";if(V(this))return"-"+F(this).toString(b);for(var S=m(Math.pow(b,6)),C=this,D="";;){var L=he(C,S).g;C=Y(C,L.j(S));var U=((0<C.g.length?C.g[0]:C.h)>>>0).toString(b);if(C=L,M(C))return U+D;for(;6>U.length;)U="0"+U;D=U+D}},r.i=function(b){return 0>b?0:b<this.g.length?this.g[b]:this.h};function M(b){if(b.h!=0)return!1;for(var S=0;S<b.g.length;S++)if(b.g[S]!=0)return!1;return!0}function V(b){return b.h==-1}r.l=function(b){return b=Y(this,b),V(b)?-1:M(b)?0:1};function F(b){for(var S=b.g.length,C=[],D=0;D<S;D++)C[D]=~b.g[D];return new u(C,~b.h).add(E)}r.abs=function(){return V(this)?F(this):this},r.add=function(b){for(var S=Math.max(this.g.length,b.g.length),C=[],D=0,L=0;L<=S;L++){var U=D+(this.i(L)&65535)+(b.i(L)&65535),k=(U>>>16)+(this.i(L)>>>16)+(b.i(L)>>>16);D=k>>>16,U&=65535,k&=65535,C[L]=k<<16|U}return new u(C,C[C.length-1]&-2147483648?-1:0)};function Y(b,S){return b.add(F(S))}r.j=function(b){if(M(this)||M(b))return w;if(V(this))return V(b)?F(this).j(F(b)):F(F(this).j(b));if(V(b))return F(this.j(F(b)));if(0>this.l(R)&&0>b.l(R))return m(this.m()*b.m());for(var S=this.g.length+b.g.length,C=[],D=0;D<2*S;D++)C[D]=0;for(D=0;D<this.g.length;D++)for(var L=0;L<b.g.length;L++){var U=this.i(D)>>>16,k=this.i(D)&65535,rt=b.i(L)>>>16,Ct=b.i(L)&65535;C[2*D+2*L]+=k*Ct,K(C,2*D+2*L),C[2*D+2*L+1]+=U*Ct,K(C,2*D+2*L+1),C[2*D+2*L+1]+=k*rt,K(C,2*D+2*L+1),C[2*D+2*L+2]+=U*rt,K(C,2*D+2*L+2)}for(D=0;D<S;D++)C[D]=C[2*D+1]<<16|C[2*D];for(D=S;D<2*S;D++)C[D]=0;return new u(C,0)};function K(b,S){for(;(b[S]&65535)!=b[S];)b[S+1]+=b[S]>>>16,b[S]&=65535,S++}function re(b,S){this.g=b,this.h=S}function he(b,S){if(M(S))throw Error("division by zero");if(M(b))return new re(w,w);if(V(b))return S=he(F(b),S),new re(F(S.g),F(S.h));if(V(S))return S=he(b,F(S)),new re(F(S.g),S.h);if(30<b.g.length){if(V(b)||V(S))throw Error("slowDivide_ only works with positive integers.");for(var C=E,D=S;0>=D.l(b);)C=Ae(C),D=Ae(D);var L=we(C,1),U=we(D,1);for(D=we(D,2),C=we(C,2);!M(D);){var k=U.add(D);0>=k.l(b)&&(L=L.add(C),U=k),D=we(D,1),C=we(C,1)}return S=Y(b,L.j(S)),new re(L,S)}for(L=w;0<=b.l(S);){for(C=Math.max(1,Math.floor(b.m()/S.m())),D=Math.ceil(Math.log(C)/Math.LN2),D=48>=D?1:Math.pow(2,D-48),U=m(C),k=U.j(S);V(k)||0<k.l(b);)C-=D,U=m(C),k=U.j(S);M(U)&&(U=E),L=L.add(U),b=Y(b,k)}return new re(L,b)}r.A=function(b){return he(this,b).h},r.and=function(b){for(var S=Math.max(this.g.length,b.g.length),C=[],D=0;D<S;D++)C[D]=this.i(D)&b.i(D);return new u(C,this.h&b.h)},r.or=function(b){for(var S=Math.max(this.g.length,b.g.length),C=[],D=0;D<S;D++)C[D]=this.i(D)|b.i(D);return new u(C,this.h|b.h)},r.xor=function(b){for(var S=Math.max(this.g.length,b.g.length),C=[],D=0;D<S;D++)C[D]=this.i(D)^b.i(D);return new u(C,this.h^b.h)};function Ae(b){for(var S=b.g.length+1,C=[],D=0;D<S;D++)C[D]=b.i(D)<<1|b.i(D-1)>>>31;return new u(C,b.h)}function we(b,S){var C=S>>5;S%=32;for(var D=b.g.length-C,L=[],U=0;U<D;U++)L[U]=0<S?b.i(U+C)>>>S|b.i(U+C+1)<<32-S:b.i(U+C);return new u(L,b.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,yS=n,u.prototype.add=u.prototype.add,u.prototype.multiply=u.prototype.j,u.prototype.modulo=u.prototype.A,u.prototype.compare=u.prototype.l,u.prototype.toNumber=u.prototype.m,u.prototype.toString=u.prototype.toString,u.prototype.getBits=u.prototype.i,u.fromNumber=m,u.fromString=y,hs=u}).apply(typeof EI<"u"?EI:typeof self<"u"?self:typeof window<"u"?window:{});var Id=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var vS,Gu,wS,bd,ug,IS,ES,TS;(function(){var r,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(c,g,v){return c==Array.prototype||c==Object.prototype||(c[g]=v.value),c};function t(c){c=[typeof globalThis=="object"&&globalThis,c,typeof window=="object"&&window,typeof self=="object"&&self,typeof Id=="object"&&Id];for(var g=0;g<c.length;++g){var v=c[g];if(v&&v.Math==Math)return v}throw Error("Cannot find global object")}var n=t(this);function s(c,g){if(g)e:{var v=n;c=c.split(".");for(var T=0;T<c.length-1;T++){var B=c[T];if(!(B in v))break e;v=v[B]}c=c[c.length-1],T=v[c],g=g(T),g!=T&&g!=null&&e(v,c,{configurable:!0,writable:!0,value:g})}}function a(c,g){c instanceof String&&(c+="");var v=0,T=!1,B={next:function(){if(!T&&v<c.length){var G=v++;return{value:g(G,c[G]),done:!1}}return T=!0,{done:!0,value:void 0}}};return B[Symbol.iterator]=function(){return B},B}s("Array.prototype.values",function(c){return c||function(){return a(this,function(g,v){return v})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var u=u||{},d=this||self;function f(c){var g=typeof c;return g=g!="object"?g:c?Array.isArray(c)?"array":g:"null",g=="array"||g=="object"&&typeof c.length=="number"}function m(c){var g=typeof c;return g=="object"&&c!=null||g=="function"}function y(c,g,v){return c.call.apply(c.bind,arguments)}function w(c,g,v){if(!c)throw Error();if(2<arguments.length){var T=Array.prototype.slice.call(arguments,2);return function(){var B=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(B,T),c.apply(g,B)}}return function(){return c.apply(g,arguments)}}function E(c,g,v){return E=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?y:w,E.apply(null,arguments)}function R(c,g){var v=Array.prototype.slice.call(arguments,1);return function(){var T=v.slice();return T.push.apply(T,arguments),c.apply(this,T)}}function M(c,g){function v(){}v.prototype=g.prototype,c.aa=g.prototype,c.prototype=new v,c.prototype.constructor=c,c.Qb=function(T,B,G){for(var se=Array(arguments.length-2),Ge=2;Ge<arguments.length;Ge++)se[Ge-2]=arguments[Ge];return g.prototype[B].apply(T,se)}}function V(c){const g=c.length;if(0<g){const v=Array(g);for(let T=0;T<g;T++)v[T]=c[T];return v}return[]}function F(c,g){for(let v=1;v<arguments.length;v++){const T=arguments[v];if(f(T)){const B=c.length||0,G=T.length||0;c.length=B+G;for(let se=0;se<G;se++)c[B+se]=T[se]}else c.push(T)}}class Y{constructor(g,v){this.i=g,this.j=v,this.h=0,this.g=null}get(){let g;return 0<this.h?(this.h--,g=this.g,this.g=g.next,g.next=null):g=this.i(),g}}function K(c){return/^[\s\xa0]*$/.test(c)}function re(){var c=d.navigator;return c&&(c=c.userAgent)?c:""}function he(c){return he[" "](c),c}he[" "]=function(){};var Ae=re().indexOf("Gecko")!=-1&&!(re().toLowerCase().indexOf("webkit")!=-1&&re().indexOf("Edge")==-1)&&!(re().indexOf("Trident")!=-1||re().indexOf("MSIE")!=-1)&&re().indexOf("Edge")==-1;function we(c,g,v){for(const T in c)g.call(v,c[T],T,c)}function b(c,g){for(const v in c)g.call(void 0,c[v],v,c)}function S(c){const g={};for(const v in c)g[v]=c[v];return g}const C="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function D(c,g){let v,T;for(let B=1;B<arguments.length;B++){T=arguments[B];for(v in T)c[v]=T[v];for(let G=0;G<C.length;G++)v=C[G],Object.prototype.hasOwnProperty.call(T,v)&&(c[v]=T[v])}}function L(c){var g=1;c=c.split(":");const v=[];for(;0<g&&c.length;)v.push(c.shift()),g--;return c.length&&v.push(c.join(":")),v}function U(c){d.setTimeout(()=>{throw c},0)}function k(){var c=ae;let g=null;return c.g&&(g=c.g,c.g=c.g.next,c.g||(c.h=null),g.next=null),g}class rt{constructor(){this.h=this.g=null}add(g,v){const T=Ct.get();T.set(g,v),this.h?this.h.next=T:this.g=T,this.h=T}}var Ct=new Y(()=>new kt,c=>c.reset());class kt{constructor(){this.next=this.g=this.h=null}set(g,v){this.h=g,this.g=v,this.next=null}reset(){this.next=this.g=this.h=null}}let ce,Q=!1,ae=new rt,N=()=>{const c=d.Promise.resolve(void 0);ce=()=>{c.then(H)}};var H=()=>{for(var c;c=k();){try{c.h.call(c.g)}catch(v){U(v)}var g=Ct;g.j(c),100>g.h&&(g.h++,c.next=g.g,g.g=c)}Q=!1};function ue(){this.s=this.s,this.C=this.C}ue.prototype.s=!1,ue.prototype.ma=function(){this.s||(this.s=!0,this.N())},ue.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Ie(c,g){this.type=c,this.g=this.target=g,this.defaultPrevented=!1}Ie.prototype.h=function(){this.defaultPrevented=!0};var ke=function(){if(!d.addEventListener||!Object.defineProperty)return!1;var c=!1,g=Object.defineProperty({},"passive",{get:function(){c=!0}});try{const v=()=>{};d.addEventListener("test",v,g),d.removeEventListener("test",v,g)}catch{}return c}();function je(c,g){if(Ie.call(this,c?c.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,c){var v=this.type=c.type,T=c.changedTouches&&c.changedTouches.length?c.changedTouches[0]:null;if(this.target=c.target||c.srcElement,this.g=g,g=c.relatedTarget){if(Ae){e:{try{he(g.nodeName);var B=!0;break e}catch{}B=!1}B||(g=null)}}else v=="mouseover"?g=c.fromElement:v=="mouseout"&&(g=c.toElement);this.relatedTarget=g,T?(this.clientX=T.clientX!==void 0?T.clientX:T.pageX,this.clientY=T.clientY!==void 0?T.clientY:T.pageY,this.screenX=T.screenX||0,this.screenY=T.screenY||0):(this.clientX=c.clientX!==void 0?c.clientX:c.pageX,this.clientY=c.clientY!==void 0?c.clientY:c.pageY,this.screenX=c.screenX||0,this.screenY=c.screenY||0),this.button=c.button,this.key=c.key||"",this.ctrlKey=c.ctrlKey,this.altKey=c.altKey,this.shiftKey=c.shiftKey,this.metaKey=c.metaKey,this.pointerId=c.pointerId||0,this.pointerType=typeof c.pointerType=="string"?c.pointerType:Fe[c.pointerType]||"",this.state=c.state,this.i=c,c.defaultPrevented&&je.aa.h.call(this)}}M(je,Ie);var Fe={2:"touch",3:"pen",4:"mouse"};je.prototype.h=function(){je.aa.h.call(this);var c=this.i;c.preventDefault?c.preventDefault():c.returnValue=!1};var Be="closure_listenable_"+(1e6*Math.random()|0),ze=0;function Xt(c,g,v,T,B){this.listener=c,this.proxy=null,this.src=g,this.type=v,this.capture=!!T,this.ha=B,this.key=++ze,this.da=this.fa=!1}function qo(c){c.da=!0,c.listener=null,c.proxy=null,c.src=null,c.ha=null}function Xr(c){this.src=c,this.g={},this.h=0}Xr.prototype.add=function(c,g,v,T,B){var G=c.toString();c=this.g[G],c||(c=this.g[G]=[],this.h++);var se=ki(c,g,T,B);return-1<se?(g=c[se],v||(g.fa=!1)):(g=new Xt(g,this.src,G,!!T,B),g.fa=v,c.push(g)),g};function $o(c,g){var v=g.type;if(v in c.g){var T=c.g[v],B=Array.prototype.indexOf.call(T,g,void 0),G;(G=0<=B)&&Array.prototype.splice.call(T,B,1),G&&(qo(g),c.g[v].length==0&&(delete c.g[v],c.h--))}}function ki(c,g,v,T){for(var B=0;B<c.length;++B){var G=c[B];if(!G.da&&G.listener==g&&G.capture==!!v&&G.ha==T)return B}return-1}var Vs="closure_lm_"+(1e6*Math.random()|0),Wo={};function Fl(c,g,v,T,B){if(Array.isArray(g)){for(var G=0;G<g.length;G++)Fl(c,g[G],v,T,B);return null}return v=Bl(v),c&&c[Be]?c.K(g,v,m(T)?!!T.capture:!1,B):Ul(c,g,v,!1,T,B)}function Ul(c,g,v,T,B,G){if(!g)throw Error("Invalid event type");var se=m(B)?!!B.capture:!!B,Ge=Ho(c);if(Ge||(c[Vs]=Ge=new Xr(c)),v=Ge.add(g,v,T,se,G),v.proxy)return v;if(T=ih(),v.proxy=T,T.src=c,T.listener=v,c.addEventListener)ke||(B=se),B===void 0&&(B=!1),c.addEventListener(g.toString(),T,B);else if(c.attachEvent)c.attachEvent(ei(g.toString()),T);else if(c.addListener&&c.removeListener)c.addListener(T);else throw Error("addEventListener and attachEvent are unavailable.");return v}function ih(){function c(v){return g.call(c.src,c.listener,v)}const g=jl;return c}function Go(c,g,v,T,B){if(Array.isArray(g))for(var G=0;G<g.length;G++)Go(c,g[G],v,T,B);else T=m(T)?!!T.capture:!!T,v=Bl(v),c&&c[Be]?(c=c.i,g=String(g).toString(),g in c.g&&(G=c.g[g],v=ki(G,v,T,B),-1<v&&(qo(G[v]),Array.prototype.splice.call(G,v,1),G.length==0&&(delete c.g[g],c.h--)))):c&&(c=Ho(c))&&(g=c.g[g.toString()],c=-1,g&&(c=ki(g,v,T,B)),(v=-1<c?g[c]:null)&&Zr(v))}function Zr(c){if(typeof c!="number"&&c&&!c.da){var g=c.src;if(g&&g[Be])$o(g.i,c);else{var v=c.type,T=c.proxy;g.removeEventListener?g.removeEventListener(v,T,c.capture):g.detachEvent?g.detachEvent(ei(v),T):g.addListener&&g.removeListener&&g.removeListener(T),(v=Ho(g))?($o(v,c),v.h==0&&(v.src=null,g[Vs]=null)):qo(c)}}}function ei(c){return c in Wo?Wo[c]:Wo[c]="on"+c}function jl(c,g){if(c.da)c=!0;else{g=new je(g,this);var v=c.listener,T=c.ha||c.src;c.fa&&Zr(c),c=v.call(T,g)}return c}function Ho(c){return c=c[Vs],c instanceof Xr?c:null}var Ko="__closure_events_fn_"+(1e9*Math.random()>>>0);function Bl(c){return typeof c=="function"?c:(c[Ko]||(c[Ko]=function(g){return c.handleEvent(g)}),c[Ko])}function Nt(){ue.call(this),this.i=new Xr(this),this.M=this,this.F=null}M(Nt,ue),Nt.prototype[Be]=!0,Nt.prototype.removeEventListener=function(c,g,v,T){Go(this,c,g,v,T)};function xt(c,g){var v,T=c.F;if(T)for(v=[];T;T=T.F)v.push(T);if(c=c.M,T=g.type||g,typeof g=="string")g=new Ie(g,c);else if(g instanceof Ie)g.target=g.target||c;else{var B=g;g=new Ie(T,c),D(g,B)}if(B=!0,v)for(var G=v.length-1;0<=G;G--){var se=g.g=v[G];B=ti(se,T,!0,g)&&B}if(se=g.g=c,B=ti(se,T,!0,g)&&B,B=ti(se,T,!1,g)&&B,v)for(G=0;G<v.length;G++)se=g.g=v[G],B=ti(se,T,!1,g)&&B}Nt.prototype.N=function(){if(Nt.aa.N.call(this),this.i){var c=this.i,g;for(g in c.g){for(var v=c.g[g],T=0;T<v.length;T++)qo(v[T]);delete c.g[g],c.h--}}this.F=null},Nt.prototype.K=function(c,g,v,T){return this.i.add(String(c),g,!1,v,T)},Nt.prototype.L=function(c,g,v,T){return this.i.add(String(c),g,!0,v,T)};function ti(c,g,v,T){if(g=c.i.g[String(g)],!g)return!0;g=g.concat();for(var B=!0,G=0;G<g.length;++G){var se=g[G];if(se&&!se.da&&se.capture==v){var Ge=se.listener,bt=se.ha||se.src;se.fa&&$o(c.i,se),B=Ge.call(bt,T)!==!1&&B}}return B&&!T.defaultPrevented}function zl(c,g,v){if(typeof c=="function")v&&(c=E(c,v));else if(c&&typeof c.handleEvent=="function")c=E(c.handleEvent,c);else throw Error("Invalid listener argument");return 2147483647<Number(g)?-1:d.setTimeout(c,g||0)}function Ni(c){c.g=zl(()=>{c.g=null,c.i&&(c.i=!1,Ni(c))},c.l);const g=c.h;c.h=null,c.m.apply(null,g)}class Os extends ue{constructor(g,v){super(),this.m=g,this.l=v,this.h=null,this.i=!1,this.g=null}j(g){this.h=arguments,this.g?this.i=!0:Ni(this)}N(){super.N(),this.g&&(d.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ls(c){ue.call(this),this.h=c,this.g={}}M(Ls,ue);var ql=[];function $l(c){we(c.g,function(g,v){this.g.hasOwnProperty(v)&&Zr(g)},c),c.g={}}Ls.prototype.N=function(){Ls.aa.N.call(this),$l(this)},Ls.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Wl=d.JSON.stringify,Gl=d.JSON.parse,Hl=class{stringify(c){return d.JSON.stringify(c,void 0)}parse(c){return d.JSON.parse(c,void 0)}};function Ms(){}Ms.prototype.h=null;function Qo(c){return c.h||(c.h=c.i())}function Jo(){}var zn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Sr(){Ie.call(this,"d")}M(Sr,Ie);function Yo(){Ie.call(this,"c")}M(Yo,Ie);var Ar={},Kl=null;function Fs(){return Kl=Kl||new Nt}Ar.La="serverreachability";function Ql(c){Ie.call(this,Ar.La,c)}M(Ql,Ie);function ni(c){const g=Fs();xt(g,new Ql(g))}Ar.STAT_EVENT="statevent";function Jl(c,g){Ie.call(this,Ar.STAT_EVENT,c),this.stat=g}M(Jl,Ie);function yt(c){const g=Fs();xt(g,new Jl(g,c))}Ar.Ma="timingevent";function Xo(c,g){Ie.call(this,Ar.Ma,c),this.size=g}M(Xo,Ie);function tr(c,g){if(typeof c!="function")throw Error("Fn must not be null and must be a function");return d.setTimeout(function(){c()},g)}function Us(){this.g=!0}Us.prototype.xa=function(){this.g=!1};function js(c,g,v,T,B,G){c.info(function(){if(c.g)if(G)for(var se="",Ge=G.split("&"),bt=0;bt<Ge.length;bt++){var Le=Ge[bt].split("=");if(1<Le.length){var Mt=Le[0];Le=Le[1];var Tt=Mt.split("_");se=2<=Tt.length&&Tt[1]=="type"?se+(Mt+"="+Le+"&"):se+(Mt+"=redacted&")}}else se=null;else se=G;return"XMLHTTP REQ ("+T+") [attempt "+B+"]: "+g+`
`+v+`
`+se})}function Zo(c,g,v,T,B,G,se){c.info(function(){return"XMLHTTP RESP ("+T+") [ attempt "+B+"]: "+g+`
`+v+`
`+G+" "+se})}function nr(c,g,v,T){c.info(function(){return"XMLHTTP TEXT ("+g+"): "+tp(c,v)+(T?" "+T:"")})}function Yl(c,g){c.info(function(){return"TIMEOUT: "+g})}Us.prototype.info=function(){};function tp(c,g){if(!c.g)return g;if(!g)return null;try{var v=JSON.parse(g);if(v){for(c=0;c<v.length;c++)if(Array.isArray(v[c])){var T=v[c];if(!(2>T.length)){var B=T[1];if(Array.isArray(B)&&!(1>B.length)){var G=B[0];if(G!="noop"&&G!="stop"&&G!="close")for(var se=1;se<B.length;se++)B[se]=""}}}}return Wl(v)}catch{return g}}var ea={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},sh={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},rr;function Bs(){}M(Bs,Ms),Bs.prototype.g=function(){return new XMLHttpRequest},Bs.prototype.i=function(){return{}},rr=new Bs;function ir(c,g,v,T){this.j=c,this.i=g,this.l=v,this.R=T||1,this.U=new Ls(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new oh}function oh(){this.i=null,this.g="",this.h=!1}var Xl={},ta={};function na(c,g,v){c.L=1,c.v=Oi(xn(g)),c.m=v,c.P=!0,Zl(c,null)}function Zl(c,g){c.F=Date.now(),Je(c),c.A=xn(c.v);var v=c.A,T=c.R;Array.isArray(T)||(T=[String(T)]),Mi(v.i,"t",T),c.C=0,v=c.j.J,c.h=new oh,c.g=Sh(c.j,v?g:null,!c.m),0<c.O&&(c.M=new Os(E(c.Y,c,c.g),c.O)),g=c.U,v=c.g,T=c.ca;var B="readystatechange";Array.isArray(B)||(B&&(ql[0]=B.toString()),B=ql);for(var G=0;G<B.length;G++){var se=Fl(v,B[G],T||g.handleEvent,!1,g.h||g);if(!se)break;g.g[se.key]=se}g=c.H?S(c.H):{},c.m?(c.u||(c.u="POST"),g["Content-Type"]="application/x-www-form-urlencoded",c.g.ea(c.A,c.u,c.m,g)):(c.u="GET",c.g.ea(c.A,c.u,null,g)),ni(),js(c.i,c.u,c.A,c.l,c.R,c.m)}ir.prototype.ca=function(c){c=c.target;const g=this.M;g&&vn(c)==3?g.j():this.Y(c)},ir.prototype.Y=function(c){try{if(c==this.g)e:{const Tt=vn(this.g);var g=this.g.Ba();const Wn=this.g.Z();if(!(3>Tt)&&(Tt!=3||this.g&&(this.h.h||this.g.oa()||su(this.g)))){this.J||Tt!=4||g==7||(g==8||0>=Wn?ni(3):ni(2)),zs(this);var v=this.g.Z();this.X=v;t:if(ah(this)){var T=su(this.g);c="";var B=T.length,G=vn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){qn(this),xi(this);var se="";break t}this.h.i=new d.TextDecoder}for(g=0;g<B;g++)this.h.h=!0,c+=this.h.i.decode(T[g],{stream:!(G&&g==B-1)});T.length=0,this.h.g+=c,this.C=0,se=this.h.g}else se=this.g.oa();if(this.o=v==200,Zo(this.i,this.u,this.A,this.l,this.R,Tt,v),this.o){if(this.T&&!this.K){t:{if(this.g){var Ge,bt=this.g;if((Ge=bt.g?bt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!K(Ge)){var Le=Ge;break t}}Le=null}if(v=Le)nr(this.i,this.l,v,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,eu(this,v);else{this.o=!1,this.s=3,yt(12),qn(this),xi(this);break e}}if(this.P){v=!0;let Dn;for(;!this.J&&this.C<se.length;)if(Dn=np(this,se),Dn==ta){Tt==4&&(this.s=4,yt(14),v=!1),nr(this.i,this.l,null,"[Incomplete Response]");break}else if(Dn==Xl){this.s=4,yt(15),nr(this.i,this.l,se,"[Invalid Chunk]"),v=!1;break}else nr(this.i,this.l,Dn,null),eu(this,Dn);if(ah(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Tt!=4||se.length!=0||this.h.h||(this.s=1,yt(16),v=!1),this.o=this.o&&v,!v)nr(this.i,this.l,se,"[Invalid Chunked Response]"),qn(this),xi(this);else if(0<se.length&&!this.W){this.W=!0;var Mt=this.j;Mt.g==this&&Mt.ba&&!Mt.M&&(Mt.j.info("Great, no buffering proxy detected. Bytes received: "+se.length),au(Mt),Mt.M=!0,yt(11))}}else nr(this.i,this.l,se,null),eu(this,se);Tt==4&&qn(this),this.o&&!this.J&&(Tt==4?fa(this.j,this):(this.o=!1,Je(this)))}else la(this.g),v==400&&0<se.indexOf("Unknown SID")?(this.s=3,yt(12)):(this.s=0,yt(13)),qn(this),xi(this)}}}catch{}finally{}};function ah(c){return c.g?c.u=="GET"&&c.L!=2&&c.j.Ca:!1}function np(c,g){var v=c.C,T=g.indexOf(`
`,v);return T==-1?ta:(v=Number(g.substring(v,T)),isNaN(v)?Xl:(T+=1,T+v>g.length?ta:(g=g.slice(T,T+v),c.C=T+v,g)))}ir.prototype.cancel=function(){this.J=!0,qn(this)};function Je(c){c.S=Date.now()+c.I,lh(c,c.I)}function lh(c,g){if(c.B!=null)throw Error("WatchDog timer not null");c.B=tr(E(c.ba,c),g)}function zs(c){c.B&&(d.clearTimeout(c.B),c.B=null)}ir.prototype.ba=function(){this.B=null;const c=Date.now();0<=c-this.S?(Yl(this.i,this.A),this.L!=2&&(ni(),yt(17)),qn(this),this.s=2,xi(this)):lh(this,this.S-c)};function xi(c){c.j.G==0||c.J||fa(c.j,c)}function qn(c){zs(c);var g=c.M;g&&typeof g.ma=="function"&&g.ma(),c.M=null,$l(c.U),c.g&&(g=c.g,c.g=null,g.abort(),g.ma())}function eu(c,g){try{var v=c.j;if(v.G!=0&&(v.g==c||un(v.h,c))){if(!c.K&&un(v.h,c)&&v.G==3){try{var T=v.Da.g.parse(g)}catch{T=null}if(Array.isArray(T)&&T.length==3){var B=T;if(B[0]==0){e:if(!v.u){if(v.g)if(v.g.F+3e3<c.F)da(v),ur(v);else break e;ha(v),yt(18)}}else v.za=B[1],0<v.za-v.T&&37500>B[2]&&v.F&&v.v==0&&!v.C&&(v.C=tr(E(v.Za,v),6e3));if(1>=ch(v.h)&&v.ca){try{v.ca()}catch{}v.ca=void 0}}else ai(v,11)}else if((c.K||v.g==c)&&da(v),!K(g))for(B=v.Da.g.parse(g),g=0;g<B.length;g++){let Le=B[g];if(v.T=Le[0],Le=Le[1],v.G==2)if(Le[0]=="c"){v.K=Le[1],v.ia=Le[2];const Mt=Le[3];Mt!=null&&(v.la=Mt,v.j.info("VER="+v.la));const Tt=Le[4];Tt!=null&&(v.Aa=Tt,v.j.info("SVER="+v.Aa));const Wn=Le[5];Wn!=null&&typeof Wn=="number"&&0<Wn&&(T=1.5*Wn,v.L=T,v.j.info("backChannelRequestTimeoutMs_="+T)),T=v;const Dn=c.g;if(Dn){const Qs=Dn.g?Dn.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Qs){var G=T.h;G.g||Qs.indexOf("spdy")==-1&&Qs.indexOf("quic")==-1&&Qs.indexOf("h2")==-1||(G.j=G.l,G.g=new Set,G.h&&(tu(G,G.h),G.h=null))}if(T.D){const ma=Dn.g?Dn.g.getResponseHeader("X-HTTP-Session-Id"):null;ma&&(T.ya=ma,Qe(T.I,T.D,ma))}}v.G=3,v.l&&v.l.ua(),v.ba&&(v.R=Date.now()-c.F,v.j.info("Handshake RTT: "+v.R+"ms")),T=v;var se=c;if(T.qa=Th(T,T.J?T.ia:null,T.W),se.K){hh(T.h,se);var Ge=se,bt=T.L;bt&&(Ge.I=bt),Ge.B&&(zs(Ge),Je(Ge)),T.g=se}else Ks(T);0<v.i.length&&kr(v)}else Le[0]!="stop"&&Le[0]!="close"||ai(v,7);else v.G==3&&(Le[0]=="stop"||Le[0]=="close"?Le[0]=="stop"?ai(v,7):Wt(v):Le[0]!="noop"&&v.l&&v.l.ta(Le),v.v=0)}}ni(4)}catch{}}var uh=class{constructor(c,g){this.g=c,this.map=g}};function qs(c){this.l=c||10,d.PerformanceNavigationTiming?(c=d.performance.getEntriesByType("navigation"),c=0<c.length&&(c[0].nextHopProtocol=="hq"||c[0].nextHopProtocol=="h2")):c=!!(d.chrome&&d.chrome.loadTimes&&d.chrome.loadTimes()&&d.chrome.loadTimes().wasFetchedViaSpdy),this.j=c?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Nn(c){return c.h?!0:c.g?c.g.size>=c.j:!1}function ch(c){return c.h?1:c.g?c.g.size:0}function un(c,g){return c.h?c.h==g:c.g?c.g.has(g):!1}function tu(c,g){c.g?c.g.add(g):c.h=g}function hh(c,g){c.h&&c.h==g?c.h=null:c.g&&c.g.has(g)&&c.g.delete(g)}qs.prototype.cancel=function(){if(this.i=dh(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const c of this.g.values())c.cancel();this.g.clear()}};function dh(c){if(c.h!=null)return c.i.concat(c.h.D);if(c.g!=null&&c.g.size!==0){let g=c.i;for(const v of c.g.values())g=g.concat(v.D);return g}return V(c.i)}function ra(c){if(c.V&&typeof c.V=="function")return c.V();if(typeof Map<"u"&&c instanceof Map||typeof Set<"u"&&c instanceof Set)return Array.from(c.values());if(typeof c=="string")return c.split("");if(f(c)){for(var g=[],v=c.length,T=0;T<v;T++)g.push(c[T]);return g}g=[],v=0;for(T in c)g[v++]=c[T];return g}function ia(c){if(c.na&&typeof c.na=="function")return c.na();if(!c.V||typeof c.V!="function"){if(typeof Map<"u"&&c instanceof Map)return Array.from(c.keys());if(!(typeof Set<"u"&&c instanceof Set)){if(f(c)||typeof c=="string"){var g=[];c=c.length;for(var v=0;v<c;v++)g.push(v);return g}g=[],v=0;for(const T in c)g[v++]=T;return g}}}function bi(c,g){if(c.forEach&&typeof c.forEach=="function")c.forEach(g,void 0);else if(f(c)||typeof c=="string")Array.prototype.forEach.call(c,g,void 0);else for(var v=ia(c),T=ra(c),B=T.length,G=0;G<B;G++)g.call(void 0,T[G],v&&v[G],c)}var $s=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function rp(c,g){if(c){c=c.split("&");for(var v=0;v<c.length;v++){var T=c[v].indexOf("="),B=null;if(0<=T){var G=c[v].substring(0,T);B=c[v].substring(T+1)}else G=c[v];g(G,B?decodeURIComponent(B.replace(/\+/g," ")):"")}}}function ri(c){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,c instanceof ri){this.h=c.h,Ws(this,c.j),this.o=c.o,this.g=c.g,Di(this,c.s),this.l=c.l;var g=c.i,v=new Rr;v.i=g.i,g.g&&(v.g=new Map(g.g),v.h=g.h),Vi(this,v),this.m=c.m}else c&&(g=String(c).match($s))?(this.h=!1,Ws(this,g[1]||"",!0),this.o=Oe(g[2]||""),this.g=Oe(g[3]||"",!0),Di(this,g[4]),this.l=Oe(g[5]||"",!0),Vi(this,g[6]||"",!0),this.m=Oe(g[7]||"")):(this.h=!1,this.i=new Rr(null,this.h))}ri.prototype.toString=function(){var c=[],g=this.j;g&&c.push(Li(g,sa,!0),":");var v=this.g;return(v||g=="file")&&(c.push("//"),(g=this.o)&&c.push(Li(g,sa,!0),"@"),c.push(encodeURIComponent(String(v)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),v=this.s,v!=null&&c.push(":",String(v))),(v=this.l)&&(this.g&&v.charAt(0)!="/"&&c.push("/"),c.push(Li(v,v.charAt(0)=="/"?mh:ph,!0))),(v=this.i.toString())&&c.push("?",v),(v=this.m)&&c.push("#",Li(v,nu)),c.join("")};function xn(c){return new ri(c)}function Ws(c,g,v){c.j=v?Oe(g,!0):g,c.j&&(c.j=c.j.replace(/:$/,""))}function Di(c,g){if(g){if(g=Number(g),isNaN(g)||0>g)throw Error("Bad port number "+g);c.s=g}else c.s=null}function Vi(c,g,v){g instanceof Rr?(c.i=g,Pr(c.i,c.h)):(v||(g=Li(g,gh)),c.i=new Rr(g,c.h))}function Qe(c,g,v){c.i.set(g,v)}function Oi(c){return Qe(c,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),c}function Oe(c,g){return c?g?decodeURI(c.replace(/%25/g,"%2525")):decodeURIComponent(c):""}function Li(c,g,v){return typeof c=="string"?(c=encodeURI(c).replace(g,fh),v&&(c=c.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),c):null}function fh(c){return c=c.charCodeAt(0),"%"+(c>>4&15).toString(16)+(c&15).toString(16)}var sa=/[#\/\?@]/g,ph=/[#\?:]/g,mh=/[#\?]/g,gh=/[#\?@]/g,nu=/#/g;function Rr(c,g){this.h=this.g=null,this.i=c||null,this.j=!!g}function $t(c){c.g||(c.g=new Map,c.h=0,c.i&&rp(c.i,function(g,v){c.add(decodeURIComponent(g.replace(/\+/g," ")),v)}))}r=Rr.prototype,r.add=function(c,g){$t(this),this.i=null,c=$n(this,c);var v=this.g.get(c);return v||this.g.set(c,v=[]),v.push(g),this.h+=1,this};function sr(c,g){$t(c),g=$n(c,g),c.g.has(g)&&(c.i=null,c.h-=c.g.get(g).length,c.g.delete(g))}function or(c,g){return $t(c),g=$n(c,g),c.g.has(g)}r.forEach=function(c,g){$t(this),this.g.forEach(function(v,T){v.forEach(function(B){c.call(g,B,T,this)},this)},this)},r.na=function(){$t(this);const c=Array.from(this.g.values()),g=Array.from(this.g.keys()),v=[];for(let T=0;T<g.length;T++){const B=c[T];for(let G=0;G<B.length;G++)v.push(g[T])}return v},r.V=function(c){$t(this);let g=[];if(typeof c=="string")or(this,c)&&(g=g.concat(this.g.get($n(this,c))));else{c=Array.from(this.g.values());for(let v=0;v<c.length;v++)g=g.concat(c[v])}return g},r.set=function(c,g){return $t(this),this.i=null,c=$n(this,c),or(this,c)&&(this.h-=this.g.get(c).length),this.g.set(c,[g]),this.h+=1,this},r.get=function(c,g){return c?(c=this.V(c),0<c.length?String(c[0]):g):g};function Mi(c,g,v){sr(c,g),0<v.length&&(c.i=null,c.g.set($n(c,g),V(v)),c.h+=v.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";const c=[],g=Array.from(this.g.keys());for(var v=0;v<g.length;v++){var T=g[v];const G=encodeURIComponent(String(T)),se=this.V(T);for(T=0;T<se.length;T++){var B=G;se[T]!==""&&(B+="="+encodeURIComponent(String(se[T]))),c.push(B)}}return this.i=c.join("&")};function $n(c,g){return g=String(g),c.j&&(g=g.toLowerCase()),g}function Pr(c,g){g&&!c.j&&($t(c),c.i=null,c.g.forEach(function(v,T){var B=T.toLowerCase();T!=B&&(sr(this,T),Mi(this,B,v))},c)),c.j=g}function ip(c,g){const v=new Us;if(d.Image){const T=new Image;T.onload=R(yn,v,"TestLoadImage: loaded",!0,g,T),T.onerror=R(yn,v,"TestLoadImage: error",!1,g,T),T.onabort=R(yn,v,"TestLoadImage: abort",!1,g,T),T.ontimeout=R(yn,v,"TestLoadImage: timeout",!1,g,T),d.setTimeout(function(){T.ontimeout&&T.ontimeout()},1e4),T.src=c}else g(!1)}function _h(c,g){const v=new Us,T=new AbortController,B=setTimeout(()=>{T.abort(),yn(v,"TestPingServer: timeout",!1,g)},1e4);fetch(c,{signal:T.signal}).then(G=>{clearTimeout(B),G.ok?yn(v,"TestPingServer: ok",!0,g):yn(v,"TestPingServer: server error",!1,g)}).catch(()=>{clearTimeout(B),yn(v,"TestPingServer: error",!1,g)})}function yn(c,g,v,T,B){try{B&&(B.onload=null,B.onerror=null,B.onabort=null,B.ontimeout=null),T(v)}catch{}}function sp(){this.g=new Hl}function yh(c,g,v){const T=v||"";try{bi(c,function(B,G){let se=B;m(B)&&(se=Wl(B)),g.push(T+G+"="+encodeURIComponent(se))})}catch(B){throw g.push(T+"type="+encodeURIComponent("_badmap")),B}}function ii(c){this.l=c.Ub||null,this.j=c.eb||!1}M(ii,Ms),ii.prototype.g=function(){return new Gs(this.l,this.j)},ii.prototype.i=function(c){return function(){return c}}({});function Gs(c,g){Nt.call(this),this.D=c,this.o=g,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}M(Gs,Nt),r=Gs.prototype,r.open=function(c,g){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=c,this.A=g,this.readyState=1,lr(this)},r.send=function(c){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const g={headers:this.u,method:this.B,credentials:this.m,cache:void 0};c&&(g.body=c),(this.D||d).fetch(new Request(this.A,g)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ar(this)),this.readyState=0},r.Sa=function(c){if(this.g&&(this.l=c,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=c.headers,this.readyState=2,lr(this)),this.g&&(this.readyState=3,lr(this),this.g)))if(this.responseType==="arraybuffer")c.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof d.ReadableStream<"u"&&"body"in c){if(this.j=c.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;vh(this)}else c.text().then(this.Ra.bind(this),this.ga.bind(this))};function vh(c){c.j.read().then(c.Pa.bind(c)).catch(c.ga.bind(c))}r.Pa=function(c){if(this.g){if(this.o&&c.value)this.response.push(c.value);else if(!this.o){var g=c.value?c.value:new Uint8Array(0);(g=this.v.decode(g,{stream:!c.done}))&&(this.response=this.responseText+=g)}c.done?ar(this):lr(this),this.readyState==3&&vh(this)}},r.Ra=function(c){this.g&&(this.response=this.responseText=c,ar(this))},r.Qa=function(c){this.g&&(this.response=c,ar(this))},r.ga=function(){this.g&&ar(this)};function ar(c){c.readyState=4,c.l=null,c.j=null,c.v=null,lr(c)}r.setRequestHeader=function(c,g){this.u.append(c,g)},r.getResponseHeader=function(c){return this.h&&this.h.get(c.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";const c=[],g=this.h.entries();for(var v=g.next();!v.done;)v=v.value,c.push(v[0]+": "+v[1]),v=g.next();return c.join(`\r
`)};function lr(c){c.onreadystatechange&&c.onreadystatechange.call(c)}Object.defineProperty(Gs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(c){this.m=c?"include":"same-origin"}});function si(c){let g="";return we(c,function(v,T){g+=T,g+=":",g+=v,g+=`\r
`}),g}function Fi(c,g,v){e:{for(T in v){var T=!1;break e}T=!0}T||(v=si(v),typeof c=="string"?v!=null&&encodeURIComponent(String(v)):Qe(c,g,v))}function it(c){Nt.call(this),this.headers=new Map,this.o=c||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}M(it,Nt);var op=/^https?$/i,ru=["POST","PUT"];r=it.prototype,r.Ha=function(c){this.J=c},r.ea=function(c,g,v,T){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+c);g=g?g.toUpperCase():"GET",this.D=c,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():rr.g(),this.v=this.o?Qo(this.o):Qo(rr),this.g.onreadystatechange=E(this.Ea,this);try{this.B=!0,this.g.open(g,String(c),!0),this.B=!1}catch(G){Hs(this,G);return}if(c=v||"",v=new Map(this.headers),T)if(Object.getPrototypeOf(T)===Object.prototype)for(var B in T)v.set(B,T[B]);else if(typeof T.keys=="function"&&typeof T.get=="function")for(const G of T.keys())v.set(G,T.get(G));else throw Error("Unknown input type for opt_headers: "+String(T));T=Array.from(v.keys()).find(G=>G.toLowerCase()=="content-type"),B=d.FormData&&c instanceof d.FormData,!(0<=Array.prototype.indexOf.call(ru,g,void 0))||T||B||v.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[G,se]of v)this.g.setRequestHeader(G,se);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{aa(this),this.u=!0,this.g.send(c),this.u=!1}catch(G){Hs(this,G)}};function Hs(c,g){c.h=!1,c.g&&(c.j=!0,c.g.abort(),c.j=!1),c.l=g,c.m=5,oa(c),bn(c)}function oa(c){c.A||(c.A=!0,xt(c,"complete"),xt(c,"error"))}r.abort=function(c){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=c||7,xt(this,"complete"),xt(this,"abort"),bn(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),bn(this,!0)),it.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?iu(this):this.bb())},r.bb=function(){iu(this)};function iu(c){if(c.h&&typeof u<"u"&&(!c.v[1]||vn(c)!=4||c.Z()!=2)){if(c.u&&vn(c)==4)zl(c.Ea,0,c);else if(xt(c,"readystatechange"),vn(c)==4){c.h=!1;try{const se=c.Z();e:switch(se){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var g=!0;break e;default:g=!1}var v;if(!(v=g)){var T;if(T=se===0){var B=String(c.D).match($s)[1]||null;!B&&d.self&&d.self.location&&(B=d.self.location.protocol.slice(0,-1)),T=!op.test(B?B.toLowerCase():"")}v=T}if(v)xt(c,"complete"),xt(c,"success");else{c.m=6;try{var G=2<vn(c)?c.g.statusText:""}catch{G=""}c.l=G+" ["+c.Z()+"]",oa(c)}}finally{bn(c)}}}}function bn(c,g){if(c.g){aa(c);const v=c.g,T=c.v[0]?()=>{}:null;c.g=null,c.v=null,g||xt(c,"ready");try{v.onreadystatechange=T}catch{}}}function aa(c){c.I&&(d.clearTimeout(c.I),c.I=null)}r.isActive=function(){return!!this.g};function vn(c){return c.g?c.g.readyState:0}r.Z=function(){try{return 2<vn(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(c){if(this.g){var g=this.g.responseText;return c&&g.indexOf(c)==0&&(g=g.substring(c.length)),Gl(g)}};function su(c){try{if(!c.g)return null;if("response"in c.g)return c.g.response;switch(c.H){case"":case"text":return c.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in c.g)return c.g.mozResponseArrayBuffer}return null}catch{return null}}function la(c){const g={};c=(c.g&&2<=vn(c)&&c.g.getAllResponseHeaders()||"").split(`\r
`);for(let T=0;T<c.length;T++){if(K(c[T]))continue;var v=L(c[T]);const B=v[0];if(v=v[1],typeof v!="string")continue;v=v.trim();const G=g[B]||[];g[B]=G,G.push(v)}b(g,function(T){return T.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Cr(c,g,v){return v&&v.internalChannelParams&&v.internalChannelParams[c]||g}function ou(c){this.Aa=0,this.i=[],this.j=new Us,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Cr("failFast",!1,c),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Cr("baseRetryDelayMs",5e3,c),this.cb=Cr("retryDelaySeedMs",1e4,c),this.Wa=Cr("forwardChannelMaxRetries",2,c),this.wa=Cr("forwardChannelRequestTimeoutMs",2e4,c),this.pa=c&&c.xmlHttpFactory||void 0,this.Xa=c&&c.Tb||void 0,this.Ca=c&&c.useFetchStreams||!1,this.L=void 0,this.J=c&&c.supportsCrossDomainXhr||!1,this.K="",this.h=new qs(c&&c.concurrentRequestLimit),this.Da=new sp,this.P=c&&c.fastHandshake||!1,this.O=c&&c.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=c&&c.Rb||!1,c&&c.xa&&this.j.xa(),c&&c.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&c&&c.detectBufferingProxy||!1,this.ja=void 0,c&&c.longPollingTimeout&&0<c.longPollingTimeout&&(this.ja=c.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=ou.prototype,r.la=8,r.G=1,r.connect=function(c,g,v,T){yt(0),this.W=c,this.H=g||{},v&&T!==void 0&&(this.H.OSID=v,this.H.OAID=T),this.F=this.X,this.I=Th(this,null,this.W),kr(this)};function Wt(c){if(ua(c),c.G==3){var g=c.U++,v=xn(c.I);if(Qe(v,"SID",c.K),Qe(v,"RID",g),Qe(v,"TYPE","terminate"),oi(c,v),g=new ir(c,c.j,g),g.L=2,g.v=Oi(xn(v)),v=!1,d.navigator&&d.navigator.sendBeacon)try{v=d.navigator.sendBeacon(g.v.toString(),"")}catch{}!v&&d.Image&&(new Image().src=g.v,v=!0),v||(g.g=Sh(g.j,null),g.g.ea(g.v)),g.F=Date.now(),Je(g)}Eh(c)}function ur(c){c.g&&(au(c),c.g.cancel(),c.g=null)}function ua(c){ur(c),c.u&&(d.clearTimeout(c.u),c.u=null),da(c),c.h.cancel(),c.s&&(typeof c.s=="number"&&d.clearTimeout(c.s),c.s=null)}function kr(c){if(!Nn(c.h)&&!c.s){c.s=!0;var g=c.Ga;ce||N(),Q||(ce(),Q=!0),ae.add(g,c),c.B=0}}function ap(c,g){return ch(c.h)>=c.h.j-(c.s?1:0)?!1:c.s?(c.i=g.D.concat(c.i),!0):c.G==1||c.G==2||c.B>=(c.Va?0:c.Wa)?!1:(c.s=tr(E(c.Ga,c,g),Ih(c,c.B)),c.B++,!0)}r.Ga=function(c){if(this.s)if(this.s=null,this.G==1){if(!c){this.U=Math.floor(1e5*Math.random()),c=this.U++;const B=new ir(this,this.j,c);let G=this.o;if(this.S&&(G?(G=S(G),D(G,this.S)):G=this.S),this.m!==null||this.O||(B.H=G,G=null),this.P)e:{for(var g=0,v=0;v<this.i.length;v++){t:{var T=this.i[v];if("__data__"in T.map&&(T=T.map.__data__,typeof T=="string")){T=T.length;break t}T=void 0}if(T===void 0)break;if(g+=T,4096<g){g=v;break e}if(g===4096||v===this.i.length-1){g=v+1;break e}}g=1e3}else g=1e3;g=Ui(this,B,g),v=xn(this.I),Qe(v,"RID",c),Qe(v,"CVER",22),this.D&&Qe(v,"X-HTTP-Session-Id",this.D),oi(this,v),G&&(this.O?g="headers="+encodeURIComponent(String(si(G)))+"&"+g:this.m&&Fi(v,this.m,G)),tu(this.h,B),this.Ua&&Qe(v,"TYPE","init"),this.P?(Qe(v,"$req",g),Qe(v,"SID","null"),B.T=!0,na(B,v,null)):na(B,v,g),this.G=2}}else this.G==3&&(c?ca(this,c):this.i.length==0||Nn(this.h)||ca(this))};function ca(c,g){var v;g?v=g.l:v=c.U++;const T=xn(c.I);Qe(T,"SID",c.K),Qe(T,"RID",v),Qe(T,"AID",c.T),oi(c,T),c.m&&c.o&&Fi(T,c.m,c.o),v=new ir(c,c.j,v,c.B+1),c.m===null&&(v.H=c.o),g&&(c.i=g.D.concat(c.i)),g=Ui(c,v,1e3),v.I=Math.round(.5*c.wa)+Math.round(.5*c.wa*Math.random()),tu(c.h,v),na(v,T,g)}function oi(c,g){c.H&&we(c.H,function(v,T){Qe(g,T,v)}),c.l&&bi({},function(v,T){Qe(g,T,v)})}function Ui(c,g,v){v=Math.min(c.i.length,v);var T=c.l?E(c.l.Na,c.l,c):null;e:{var B=c.i;let G=-1;for(;;){const se=["count="+v];G==-1?0<v?(G=B[0].g,se.push("ofs="+G)):G=0:se.push("ofs="+G);let Ge=!0;for(let bt=0;bt<v;bt++){let Le=B[bt].g;const Mt=B[bt].map;if(Le-=G,0>Le)G=Math.max(0,B[bt].g-100),Ge=!1;else try{yh(Mt,se,"req"+Le+"_")}catch{T&&T(Mt)}}if(Ge){T=se.join("&");break e}}}return c=c.i.splice(0,v),g.D=c,T}function Ks(c){if(!c.g&&!c.u){c.Y=1;var g=c.Fa;ce||N(),Q||(ce(),Q=!0),ae.add(g,c),c.v=0}}function ha(c){return c.g||c.u||3<=c.v?!1:(c.Y++,c.u=tr(E(c.Fa,c),Ih(c,c.v)),c.v++,!0)}r.Fa=function(){if(this.u=null,wh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var c=2*this.R;this.j.info("BP detection timer enabled: "+c),this.A=tr(E(this.ab,this),c)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,yt(10),ur(this),wh(this))};function au(c){c.A!=null&&(d.clearTimeout(c.A),c.A=null)}function wh(c){c.g=new ir(c,c.j,"rpc",c.Y),c.m===null&&(c.g.H=c.o),c.g.O=0;var g=xn(c.qa);Qe(g,"RID","rpc"),Qe(g,"SID",c.K),Qe(g,"AID",c.T),Qe(g,"CI",c.F?"0":"1"),!c.F&&c.ja&&Qe(g,"TO",c.ja),Qe(g,"TYPE","xmlhttp"),oi(c,g),c.m&&c.o&&Fi(g,c.m,c.o),c.L&&(c.g.I=c.L);var v=c.g;c=c.ia,v.L=1,v.v=Oi(xn(g)),v.m=null,v.P=!0,Zl(v,c)}r.Za=function(){this.C!=null&&(this.C=null,ur(this),ha(this),yt(19))};function da(c){c.C!=null&&(d.clearTimeout(c.C),c.C=null)}function fa(c,g){var v=null;if(c.g==g){da(c),au(c),c.g=null;var T=2}else if(un(c.h,g))v=g.D,hh(c.h,g),T=1;else return;if(c.G!=0){if(g.o)if(T==1){v=g.m?g.m.length:0,g=Date.now()-g.F;var B=c.B;T=Fs(),xt(T,new Xo(T,v)),kr(c)}else Ks(c);else if(B=g.s,B==3||B==0&&0<g.X||!(T==1&&ap(c,g)||T==2&&ha(c)))switch(v&&0<v.length&&(g=c.h,g.i=g.i.concat(v)),B){case 1:ai(c,5);break;case 4:ai(c,10);break;case 3:ai(c,6);break;default:ai(c,2)}}}function Ih(c,g){let v=c.Ta+Math.floor(Math.random()*c.cb);return c.isActive()||(v*=2),v*g}function ai(c,g){if(c.j.info("Error code "+g),g==2){var v=E(c.fb,c),T=c.Xa;const B=!T;T=new ri(T||"//www.google.com/images/cleardot.gif"),d.location&&d.location.protocol=="http"||Ws(T,"https"),Oi(T),B?ip(T.toString(),v):_h(T.toString(),v)}else yt(2);c.G=0,c.l&&c.l.sa(g),Eh(c),ua(c)}r.fb=function(c){c?(this.j.info("Successfully pinged google.com"),yt(2)):(this.j.info("Failed to ping google.com"),yt(1))};function Eh(c){if(c.G=0,c.ka=[],c.l){const g=dh(c.h);(g.length!=0||c.i.length!=0)&&(F(c.ka,g),F(c.ka,c.i),c.h.i.length=0,V(c.i),c.i.length=0),c.l.ra()}}function Th(c,g,v){var T=v instanceof ri?xn(v):new ri(v);if(T.g!="")g&&(T.g=g+"."+T.g),Di(T,T.s);else{var B=d.location;T=B.protocol,g=g?g+"."+B.hostname:B.hostname,B=+B.port;var G=new ri(null);T&&Ws(G,T),g&&(G.g=g),B&&Di(G,B),v&&(G.l=v),T=G}return v=c.D,g=c.ya,v&&g&&Qe(T,v,g),Qe(T,"VER",c.la),oi(c,T),T}function Sh(c,g,v){if(g&&!c.J)throw Error("Can't create secondary domain capable XhrIo object.");return g=c.Ca&&!c.pa?new it(new ii({eb:v})):new it(c.pa),g.Ha(c.J),g}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function lu(){}r=lu.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function pa(){}pa.prototype.g=function(c,g){return new cn(c,g)};function cn(c,g){Nt.call(this),this.g=new ou(g),this.l=c,this.h=g&&g.messageUrlParams||null,c=g&&g.messageHeaders||null,g&&g.clientProtocolHeaderRequired&&(c?c["X-Client-Protocol"]="webchannel":c={"X-Client-Protocol":"webchannel"}),this.g.o=c,c=g&&g.initMessageHeaders||null,g&&g.messageContentType&&(c?c["X-WebChannel-Content-Type"]=g.messageContentType:c={"X-WebChannel-Content-Type":g.messageContentType}),g&&g.va&&(c?c["X-WebChannel-Client-Profile"]=g.va:c={"X-WebChannel-Client-Profile":g.va}),this.g.S=c,(c=g&&g.Sb)&&!K(c)&&(this.g.m=c),this.v=g&&g.supportsCrossDomainXhr||!1,this.u=g&&g.sendRawJson||!1,(g=g&&g.httpSessionIdParam)&&!K(g)&&(this.g.D=g,c=this.h,c!==null&&g in c&&(c=this.h,g in c&&delete c[g])),this.j=new Nr(this)}M(cn,Nt),cn.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},cn.prototype.close=function(){Wt(this.g)},cn.prototype.o=function(c){var g=this.g;if(typeof c=="string"){var v={};v.__data__=c,c=v}else this.u&&(v={},v.__data__=Wl(c),c=v);g.i.push(new uh(g.Ya++,c)),g.G==3&&kr(g)},cn.prototype.N=function(){this.g.l=null,delete this.j,Wt(this.g),delete this.g,cn.aa.N.call(this)};function Ah(c){Sr.call(this),c.__headers__&&(this.headers=c.__headers__,this.statusCode=c.__status__,delete c.__headers__,delete c.__status__);var g=c.__sm__;if(g){e:{for(const v in g){c=v;break e}c=void 0}(this.i=c)&&(c=this.i,g=g!==null&&c in g?g[c]:void 0),this.data=g}else this.data=c}M(Ah,Sr);function Rh(){Yo.call(this),this.status=1}M(Rh,Yo);function Nr(c){this.g=c}M(Nr,lu),Nr.prototype.ua=function(){xt(this.g,"a")},Nr.prototype.ta=function(c){xt(this.g,new Ah(c))},Nr.prototype.sa=function(c){xt(this.g,new Rh)},Nr.prototype.ra=function(){xt(this.g,"b")},pa.prototype.createWebChannel=pa.prototype.g,cn.prototype.send=cn.prototype.o,cn.prototype.open=cn.prototype.m,cn.prototype.close=cn.prototype.close,TS=function(){return new pa},ES=function(){return Fs()},IS=Ar,ug={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ea.NO_ERROR=0,ea.TIMEOUT=8,ea.HTTP_ERROR=6,bd=ea,sh.COMPLETE="complete",wS=sh,Jo.EventType=zn,zn.OPEN="a",zn.CLOSE="b",zn.ERROR="c",zn.MESSAGE="d",Nt.prototype.listen=Nt.prototype.K,Gu=Jo,it.prototype.listenOnce=it.prototype.L,it.prototype.getLastError=it.prototype.Ka,it.prototype.getLastErrorCode=it.prototype.Ba,it.prototype.getStatus=it.prototype.Z,it.prototype.getResponseJson=it.prototype.Oa,it.prototype.getResponseText=it.prototype.oa,it.prototype.send=it.prototype.ea,it.prototype.setWithCredentials=it.prototype.Ha,vS=it}).apply(typeof Id<"u"?Id:typeof self<"u"?self:typeof window<"u"?window:{});const TI="@firebase/firestore",SI="4.9.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}zt.UNAUTHENTICATED=new zt(null),zt.GOOGLE_CREDENTIALS=new zt("google-credentials-uid"),zt.FIRST_PARTY=new zt("first-party-uid"),zt.MOCK_USER=new zt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Nl="12.0.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ys=new _f("@firebase/firestore");function qa(){return ys.logLevel}function db(r){ys.setLogLevel(r)}function Z(r,...e){if(ys.logLevel<=be.DEBUG){const t=e.map(g_);ys.debug(`Firestore (${Nl}): ${r}`,...t)}}function wt(r,...e){if(ys.logLevel<=be.ERROR){const t=e.map(g_);ys.error(`Firestore (${Nl}): ${r}`,...t)}}function Jr(r,...e){if(ys.logLevel<=be.WARN){const t=e.map(g_);ys.warn(`Firestore (${Nl}): ${r}`,...t)}}function g_(r){if(typeof r=="string")return r;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(t){return JSON.stringify(t)}(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function de(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,SS(r,n,t)}function SS(r,e,t){let n=`FIRESTORE (${Nl}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw wt(n),new Error(n)}function ge(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||SS(e,s,n)}function fb(r,e){r||de(57014,e)}function le(r,e){return r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const W={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class J extends mn{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jt{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AS{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class pb{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(zt.UNAUTHENTICATED))}shutdown(){}}class mb{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class gb{constructor(e){this.t=e,this.currentUser=zt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ge(this.o===void 0,42304);let n=this.i;const s=f=>this.i!==n?(n=this.i,t(f)):Promise.resolve();let a=new Jt;this.o=()=>{this.i++,this.currentUser=this.u(),a.resolve(),a=new Jt,e.enqueueRetryable(()=>s(this.currentUser))};const u=()=>{const f=a;e.enqueueRetryable(async()=>{await f.promise,await s(this.currentUser)})},d=f=>{Z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=f,this.o&&(this.auth.addAuthTokenListener(this.o),u())};this.t.onInit(f=>d(f)),setTimeout(()=>{if(!this.auth){const f=this.t.getImmediate({optional:!0});f?d(f):(Z("FirebaseAuthCredentialsProvider","Auth not yet detected"),a.resolve(),a=new Jt)}},0),u()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.i!==e?(Z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(ge(typeof n.accessToken=="string",31837,{l:n}),new AS(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ge(e===null||typeof e=="string",2055,{h:e}),new zt(e)}}class _b{constructor(e,t,n){this.P=e,this.T=t,this.I=n,this.type="FirstParty",this.user=zt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class yb{constructor(e,t,n){this.P=e,this.T=t,this.I=n}getToken(){return Promise.resolve(new _b(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(zt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class AI{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class vb{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,at(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ge(this.o===void 0,3512);const n=a=>{a.error!=null&&Z("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${a.error.message}`);const u=a.token!==this.m;return this.m=a.token,Z("FirebaseAppCheckTokenProvider",`Received ${u?"new":"existing"} token.`),u?t(a.token):Promise.resolve()};this.o=a=>{e.enqueueRetryable(()=>n(a))};const s=a=>{Z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=a,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(a=>s(a)),setTimeout(()=>{if(!this.appCheck){const a=this.V.getImmediate({optional:!0});a?s(a):Z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new AI(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(ge(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new AI(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wb(r){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class __{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let n="";for(;n.length<20;){const s=wb(40);for(let a=0;a<s.length;++a)n.length<20&&s[a]<t&&(n+=e.charAt(s[a]%62))}return n}}function Pe(r,e){return r<e?-1:r>e?1:0}function cg(r,e){const t=Math.min(r.length,e.length);for(let n=0;n<t;n++){const s=r.charAt(n),a=e.charAt(n);if(s!==a)return qm(s)===qm(a)?Pe(s,a):qm(s)?1:-1}return Pe(r.length,e.length)}const Ib=55296,Eb=57343;function qm(r){const e=r.charCodeAt(0);return e>=Ib&&e<=Eb}function sl(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function RS(r){return r+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RI="__name__";class Or{constructor(e,t,n){t===void 0?t=0:t>e.length&&de(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&de(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return Or.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Or?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const n=Math.min(e.length,t.length);for(let s=0;s<n;s++){const a=Or.compareSegments(e.get(s),t.get(s));if(a!==0)return a}return Pe(e.length,t.length)}static compareSegments(e,t){const n=Or.isNumericId(e),s=Or.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?Or.extractNumericId(e).compare(Or.extractNumericId(t)):cg(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return hs.fromString(e.substring(4,e.length-2))}}class De extends Or{construct(e,t,n){return new De(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const n of e){if(n.indexOf("//")>=0)throw new J(W.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new De(t)}static emptyPath(){return new De([])}}const Tb=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class lt extends Or{construct(e,t,n){return new lt(e,t,n)}static isValidIdentifier(e){return Tb.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),lt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===RI}static keyField(){return new lt([RI])}static fromServerFormat(e){const t=[];let n="",s=0;const a=()=>{if(n.length===0)throw new J(W.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""};let u=!1;for(;s<e.length;){const d=e[s];if(d==="\\"){if(s+1===e.length)throw new J(W.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const f=e[s+1];if(f!=="\\"&&f!=="."&&f!=="`")throw new J(W.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=f,s+=2}else d==="`"?(u=!u,s++):d!=="."||u?(n+=d,s++):(a(),s++)}if(a(),u)throw new J(W.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new lt(t)}static emptyPath(){return new lt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oe{constructor(e){this.path=e}static fromPath(e){return new oe(De.fromString(e))}static fromName(e){return new oe(De.fromString(e).popFirst(5))}static empty(){return new oe(De.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&De.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return De.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new oe(new De(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function y_(r,e,t){if(!t)throw new J(W.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function PS(r,e,t,n){if(e===!0&&n===!0)throw new J(W.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function PI(r){if(!oe.isDocumentKey(r))throw new J(W.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function CI(r){if(oe.isDocumentKey(r))throw new J(W.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function CS(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function kf(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{const e=function(n){return n.constructor?n.constructor.name:null}(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":de(12329,{type:typeof r})}function $e(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new J(W.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=kf(r);throw new J(W.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function kS(r,e){if(e<=0)throw new J(W.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${e}.`)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pt(r,e){const t={typeString:r};return e&&(t.value=e),t}function qc(r,e){if(!CS(r))throw new J(W.INVALID_ARGUMENT,"JSON must be an object");let t;for(const n in e)if(e[n]){const s=e[n].typeString,a="value"in e[n]?{value:e[n].value}:void 0;if(!(n in r)){t=`JSON missing required field: '${n}'`;break}const u=r[n];if(s&&typeof u!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(a!==void 0&&u!==a.value){t=`Expected '${n}' field to equal '${a.value}'`;break}}if(t)throw new J(W.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kI=-62135596800,NI=1e6;class We{static now(){return We.fromMillis(Date.now())}static fromDate(e){return We.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*NI);return new We(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new J(W.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new J(W.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<kI)throw new J(W.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new J(W.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/NI}_compareTo(e){return this.seconds===e.seconds?Pe(this.nanoseconds,e.nanoseconds):Pe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:We._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(qc(e,We._jsonSchema))return new We(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-kI;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}We._jsonSchemaVersion="firestore/timestamp/1.0",We._jsonSchema={type:Pt("string",We._jsonSchemaVersion),seconds:Pt("number"),nanoseconds:Pt("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ve{static fromTimestamp(e){return new ve(e)}static min(){return new ve(new We(0,0))}static max(){return new ve(new We(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ol=-1;class Xd{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}}function hg(r){return r.fields.find(e=>e.kind===2)}function co(r){return r.fields.filter(e=>e.kind!==2)}Xd.UNKNOWN_ID=-1;class Dd{constructor(e,t){this.fieldPath=e,this.kind=t}}class vc{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new vc(0,Bn.min())}}function NS(r,e){const t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=ve.fromTimestamp(n===1e9?new We(t+1,0):new We(t,n));return new Bn(s,oe.empty(),e)}function xS(r){return new Bn(r.readTime,r.key,ol)}class Bn{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new Bn(ve.min(),oe.empty(),ol)}static max(){return new Bn(ve.max(),oe.empty(),ol)}}function v_(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=oe.comparator(r.documentKey,e.documentKey),t!==0?t:Pe(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bS="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class DS{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ks(r){if(r.code!==W.FAILED_PRECONDITION||r.message!==bS)throw r;Z("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&de(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new j((n,s)=>{this.nextCallback=a=>{this.wrapSuccess(e,a).next(n,s)},this.catchCallback=a=>{this.wrapFailure(t,a).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof j?t:j.resolve(t)}catch(t){return j.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):j.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):j.reject(t)}static resolve(e){return new j((t,n)=>{t(e)})}static reject(e){return new j((t,n)=>{n(e)})}static waitFor(e){return new j((t,n)=>{let s=0,a=0,u=!1;e.forEach(d=>{++s,d.next(()=>{++a,u&&a===s&&t()},f=>n(f))}),u=!0,a===s&&t()})}static or(e){let t=j.resolve(!1);for(const n of e)t=t.next(s=>s?j.resolve(s):n());return t}static forEach(e,t){const n=[];return e.forEach((s,a)=>{n.push(t.call(this,s,a))}),this.waitFor(n)}static mapArray(e,t){return new j((n,s)=>{const a=e.length,u=new Array(a);let d=0;for(let f=0;f<a;f++){const m=f;t(e[m]).next(y=>{u[m]=y,++d,d===a&&n(u)},y=>s(y))}})}static doWhile(e,t){return new j((n,s)=>{const a=()=>{e()===!0?t().next(()=>{a()},s):n()};a()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mn="SimpleDb";class Nf{static open(e,t,n,s){try{return new Nf(t,e.transaction(s,n))}catch(a){throw new rc(t,a)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new Jt,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new rc(e,t.error)):this.S.resolve()},this.transaction.onerror=n=>{const s=w_(n.target.error);this.S.reject(new rc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(Z(Mn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const t=this.transaction.objectStore(e);return new Ab(t)}}class Wr{static delete(e){return Z(Mn,"Removing database:",e),fo(Bg().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!dc())return!1;if(Wr.F())return!0;const e=dt(),t=Wr.M(e),n=0<t&&t<10,s=VS(e),a=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||a)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,t){return e.store(t)}static M(e){const t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.N=n,this.B=null,Wr.M(dt())===12.2&&wt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(Z(Mn,"Opening database:",this.name),this.db=await new Promise((t,n)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=a=>{const u=a.target.result;t(u)},s.onblocked=()=>{n(new rc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=a=>{const u=a.target.error;u.name==="VersionError"?n(new J(W.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):u.name==="InvalidStateError"?n(new J(W.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+u)):n(new rc(e,u))},s.onupgradeneeded=a=>{Z(Mn,'Database "'+this.name+'" requires upgrade from version:',a.oldVersion);const u=a.target.result;this.N.k(u,s.transaction,a.oldVersion,this.version).next(()=>{Z(Mn,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=t=>this.q(t)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){const a=t==="readonly";let u=0;for(;;){++u;try{this.db=await this.L(e);const d=Nf.open(this.db,e,a?"readonly":"readwrite",n),f=s(d).next(m=>(d.C(),m)).catch(m=>(d.abort(m),j.reject(m))).toPromise();return f.catch(()=>{}),await d.D,f}catch(d){const f=d,m=f.name!=="FirebaseError"&&u<3;if(Z(Mn,"Transaction failed with error:",f.message,"Retrying:",m),this.close(),!m)return Promise.reject(f)}}}close(){this.db&&this.db.close(),this.db=void 0}}function VS(r){const e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}class Sb{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return fo(this.U.delete())}}class rc extends J{constructor(e,t){super(W.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}}function Ns(r){return r.name==="IndexedDbTransactionError"}class Ab{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(Z(Mn,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(Z(Mn,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),fo(n)}add(e){return Z(Mn,"ADD",this.store.name,e,e),fo(this.store.add(e))}get(e){return fo(this.store.get(e)).next(t=>(t===void 0&&(t=null),Z(Mn,"GET",this.store.name,e,t),t))}delete(e){return Z(Mn,"DELETE",this.store.name,e),fo(this.store.delete(e))}count(){return Z(Mn,"COUNT",this.store.name),fo(this.store.count())}J(e,t){const n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){const a=s.getAll(n.range);return new j((u,d)=>{a.onerror=f=>{d(f.target.error)},a.onsuccess=f=>{u(f.target.result)}})}{const a=this.cursor(n),u=[];return this.H(a,(d,f)=>{u.push(f)}).next(()=>u)}}Y(e,t){const n=this.store.getAll(e,t===null?void 0:t);return new j((s,a)=>{n.onerror=u=>{a(u.target.error)},n.onsuccess=u=>{s(u.target.result)}})}Z(e,t){Z(Mn,"DELETE ALL",this.store.name);const n=this.options(e,t);n.X=!1;const s=this.cursor(n);return this.H(s,(a,u,d)=>d.delete())}ee(e,t){let n;t?n=e:(n={},t=e);const s=this.cursor(n);return this.H(s,t)}te(e){const t=this.cursor({});return new j((n,s)=>{t.onerror=a=>{const u=w_(a.target.error);s(u)},t.onsuccess=a=>{const u=a.target.result;u?e(u.primaryKey,u.value).next(d=>{d?u.continue():n()}):n()}})}H(e,t){const n=[];return new j((s,a)=>{e.onerror=u=>{a(u.target.error)},e.onsuccess=u=>{const d=u.target.result;if(!d)return void s();const f=new Sb(d),m=t(d.primaryKey,d.value,f);if(m instanceof j){const y=m.catch(w=>(f.done(),j.reject(w)));n.push(y)}f.isDone?s():f.G===null?d.continue():d.continue(f.G)}}).next(()=>j.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){const n=this.store.index(e.index);return e.X?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}}function fo(r){return new j((e,t)=>{r.onsuccess=n=>{const s=n.target.result;e(s)},r.onerror=n=>{const s=w_(n.target.error);t(s)}})}let xI=!1;function w_(r){const e=Wr.M(dt());if(e>=12.2&&e<13){const t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){const n=new J("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return xI||(xI=!0,setTimeout(()=>{throw n},0)),n}}return r}const ic="IndexBackfiller";class Rb{constructor(e,t){this.asyncQueue=e,this.ne=t,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){Z(ic,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const t=await this.ne.ie();Z(ic,`Documents written: ${t}`)}catch(t){Ns(t)?Z(ic,"Ignoring IndexedDB error during index backfill: ",t):await ks(t)}await this.re(6e4)})}}class Pb{constructor(e,t){this.localStore=e,this.persistence=t}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.se(t,e))}se(e,t){const n=new Set;let s=t,a=!0;return j.doWhile(()=>a===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(u=>{if(u!==null&&!n.has(u))return Z(ic,`Processing collection: ${u}`),this.oe(e,u,s).next(d=>{s-=d,n.add(u)});a=!1})).next(()=>t-s)}oe(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(a=>{const u=a.changes;return this.localStore.indexManager.updateIndexEntries(e,u).next(()=>this._e(s,a)).next(d=>(Z(ic,`Updating offset: ${d}`),this.localStore.indexManager.updateCollectionGroup(e,t,d))).next(()=>u.size)}))}_e(e,t){let n=e;return t.changes.forEach((s,a)=>{const u=xS(a);v_(u,n)>0&&(n=u)}),new Bn(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pn{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.ae(n),this.ue=n=>t.writeSequenceNumber(n))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}Pn.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ds=-1;function $c(r){return r==null}function wc(r){return r===0&&1/r==-1/0}function OS(r){return typeof r=="number"&&Number.isInteger(r)&&!wc(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zd="";function an(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=bI(e)),e=Cb(r.get(t),e);return bI(e)}function Cb(r,e){let t=e;const n=r.length;for(let s=0;s<n;s++){const a=r.charAt(s);switch(a){case"\0":t+="";break;case Zd:t+="";break;default:t+=a}}return t}function bI(r){return r+Zd+""}function zr(r){const e=r.length;if(ge(e>=2,64408,{path:r}),e===2)return ge(r.charAt(0)===Zd&&r.charAt(1)==="",56145,{path:r}),De.emptyPath();const t=e-2,n=[];let s="";for(let a=0;a<e;){const u=r.indexOf(Zd,a);switch((u<0||u>t)&&de(50515,{path:r}),r.charAt(u+1)){case"":const d=r.substring(a,u);let f;s.length===0?f=d:(s+=d,f=s,s=""),n.push(f);break;case"":s+=r.substring(a,u),s+="\0";break;case"":s+=r.substring(a,u+1);break;default:de(61167,{path:r})}a=u+2}return new De(n)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ho="remoteDocuments",Wc="owner",Ma="owner",Ic="mutationQueues",kb="userId",_r="mutations",DI="batchId",vo="userMutationsIndex",VI=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vd(r,e){return[r,an(e)]}function LS(r,e,t){return[r,an(e),t]}const Nb={},al="documentMutations",ef="remoteDocumentsV14",xb=["prefixPath","collectionGroup","readTime","documentId"],Od="documentKeyIndex",bb=["prefixPath","collectionGroup","documentId"],MS="collectionGroupIndex",Db=["collectionGroup","readTime","prefixPath","documentId"],Ec="remoteDocumentGlobal",dg="remoteDocumentGlobalKey",ll="targets",FS="queryTargetsIndex",Vb=["canonicalId","targetId"],ul="targetDocuments",Ob=["targetId","path"],I_="documentTargetsIndex",Lb=["path","targetId"],tf="targetGlobalKey",So="targetGlobal",Tc="collectionParents",Mb=["collectionId","parent"],cl="clientMetadata",Fb="clientId",xf="bundles",Ub="bundleId",bf="namedQueries",jb="name",E_="indexConfiguration",Bb="indexId",fg="collectionGroupIndex",zb="collectionGroup",sc="indexState",qb=["indexId","uid"],US="sequenceNumberIndex",$b=["uid","sequenceNumber"],oc="indexEntries",Wb=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],jS="documentKeyIndex",Gb=["indexId","uid","orderedDocumentKey"],Df="documentOverlays",Hb=["userId","collectionPath","documentId"],pg="collectionPathOverlayIndex",Kb=["userId","collectionPath","largestBatchId"],BS="collectionGroupOverlayIndex",Qb=["userId","collectionGroup","largestBatchId"],T_="globals",Jb="name",zS=[Ic,_r,al,ho,ll,Wc,So,ul,cl,Ec,Tc,xf,bf],Yb=[...zS,Df],qS=[Ic,_r,al,ef,ll,Wc,So,ul,cl,Ec,Tc,xf,bf,Df],$S=qS,S_=[...$S,E_,sc,oc],Xb=S_,WS=[...S_,T_],Zb=WS;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mg extends DS{constructor(e,t){super(),this.le=e,this.currentSequenceNumber=t}}function Lt(r,e){const t=le(r);return Wr.O(t.le,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OI(r){let e=0;for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function xs(r,e){for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function GS(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ze{constructor(e,t){this.comparator=e,this.root=t||Kt.EMPTY}insert(e,t){return new Ze(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Kt.BLACK,null,null))}remove(e){return new Ze(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Kt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){const e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ed(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ed(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ed(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ed(this.root,e,this.comparator,!0)}}class Ed{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let a=1;for(;!e.isEmpty();)if(a=t?n(e.key,t):1,t&&s&&(a*=-1),a<0)e=this.isReverse?e.left:e.right;else{if(a===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Kt{constructor(e,t,n,s,a){this.key=e,this.value=t,this.color=n??Kt.RED,this.left=s??Kt.EMPTY,this.right=a??Kt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,a){return new Kt(e??this.key,t??this.value,n??this.color,s??this.left,a??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this;const a=n(e,s.key);return s=a<0?s.copy(null,null,null,s.left.insert(e,t,n),null):a===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Kt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return Kt.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Kt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Kt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw de(43730,{key:this.key,value:this.value});if(this.right.isRed())throw de(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw de(27949);return e+(this.isRed()?0:1)}}Kt.EMPTY=null,Kt.RED=!0,Kt.BLACK=!1;Kt.EMPTY=new class{constructor(){this.size=0}get key(){throw de(57766)}get value(){throw de(16141)}get color(){throw de(16727)}get left(){throw de(29726)}get right(){throw de(36894)}copy(e,t,n,s,a){return this}insert(e,t,n){return new Kt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke{constructor(e){this.comparator=e,this.data=new Ze(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){const n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){const s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new LI(this.data.getIterator())}getIteratorFrom(e){return new LI(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof Ke)||this.size!==e.size)return!1;const t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,a=n.getNext().key;if(this.comparator(s,a)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new Ke(this.comparator);return t.data=e,t}}class LI{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Fa(r){return r.hasNext()?r.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cn{constructor(e){this.fields=e,e.sort(lt.comparator)}static empty(){return new Cn([])}unionWith(e){let t=new Ke(lt.comparator);for(const n of this.fields)t=t.add(n);for(const n of e)t=t.add(n);return new Cn(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return sl(this.fields,e.fields,(t,n)=>t.isEqual(n))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HS extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eD(){return typeof atob<"u"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mt{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(s){try{return atob(s)}catch(a){throw typeof DOMException<"u"&&a instanceof DOMException?new HS("Invalid base64 string: "+a):a}}(e);return new mt(t)}static fromUint8Array(e){const t=function(s){let a="";for(let u=0;u<s.length;++u)a+=String.fromCharCode(s[u]);return a}(e);return new mt(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Pe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}mt.EMPTY_BYTE_STRING=new mt("");const tD=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ii(r){if(ge(!!r,39018),typeof r=="string"){let e=0;const t=tD.exec(r);if(ge(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:ot(r.seconds),nanos:ot(r.nanos)}}function ot(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Ei(r){return typeof r=="string"?mt.fromBase64String(r):mt.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const KS="server_timestamp",QS="__type__",JS="__previous_value__",YS="__local_write_time__";function Vf(r){var t,n;return((n=(((t=r==null?void 0:r.mapValue)==null?void 0:t.fields)||{})[QS])==null?void 0:n.stringValue)===KS}function Of(r){const e=r.mapValue.fields[JS];return Vf(e)?Of(e):e}function Sc(r){const e=Ii(r.mapValue.fields[YS].timestampValue);return new We(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nD{constructor(e,t,n,s,a,u,d,f,m,y){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=a,this.forceLongPolling=u,this.autoDetectLongPolling=d,this.longPollingOptions=f,this.useFetchStreams=m,this.isUsingEmulator=y}}const gg="(default)";class vs{constructor(e,t){this.projectId=e,this.database=t||gg}static empty(){return new vs("","")}get isDefaultDatabase(){return this.database===gg}isEqual(e){return e instanceof vs&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A_="__type__",XS="__max__",as={mapValue:{fields:{__type__:{stringValue:XS}}}},R_="__vector__",hl="value",Ld={nullValue:"NULL_VALUE"};function ws(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Vf(r)?4:ZS(r)?9007199254740991:Lf(r)?10:11:de(28295,{value:r})}function Yr(r,e){if(r===e)return!0;const t=ws(r);if(t!==ws(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return Sc(r).isEqual(Sc(e));case 3:return function(s,a){if(typeof s.timestampValue=="string"&&typeof a.timestampValue=="string"&&s.timestampValue.length===a.timestampValue.length)return s.timestampValue===a.timestampValue;const u=Ii(s.timestampValue),d=Ii(a.timestampValue);return u.seconds===d.seconds&&u.nanos===d.nanos}(r,e);case 5:return r.stringValue===e.stringValue;case 6:return function(s,a){return Ei(s.bytesValue).isEqual(Ei(a.bytesValue))}(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return function(s,a){return ot(s.geoPointValue.latitude)===ot(a.geoPointValue.latitude)&&ot(s.geoPointValue.longitude)===ot(a.geoPointValue.longitude)}(r,e);case 2:return function(s,a){if("integerValue"in s&&"integerValue"in a)return ot(s.integerValue)===ot(a.integerValue);if("doubleValue"in s&&"doubleValue"in a){const u=ot(s.doubleValue),d=ot(a.doubleValue);return u===d?wc(u)===wc(d):isNaN(u)&&isNaN(d)}return!1}(r,e);case 9:return sl(r.arrayValue.values||[],e.arrayValue.values||[],Yr);case 10:case 11:return function(s,a){const u=s.mapValue.fields||{},d=a.mapValue.fields||{};if(OI(u)!==OI(d))return!1;for(const f in u)if(u.hasOwnProperty(f)&&(d[f]===void 0||!Yr(u[f],d[f])))return!1;return!0}(r,e);default:return de(52216,{left:r})}}function Ac(r,e){return(r.values||[]).find(t=>Yr(t,e))!==void 0}function Is(r,e){if(r===e)return 0;const t=ws(r),n=ws(e);if(t!==n)return Pe(t,n);switch(t){case 0:case 9007199254740991:return 0;case 1:return Pe(r.booleanValue,e.booleanValue);case 2:return function(a,u){const d=ot(a.integerValue||a.doubleValue),f=ot(u.integerValue||u.doubleValue);return d<f?-1:d>f?1:d===f?0:isNaN(d)?isNaN(f)?0:-1:1}(r,e);case 3:return MI(r.timestampValue,e.timestampValue);case 4:return MI(Sc(r),Sc(e));case 5:return cg(r.stringValue,e.stringValue);case 6:return function(a,u){const d=Ei(a),f=Ei(u);return d.compareTo(f)}(r.bytesValue,e.bytesValue);case 7:return function(a,u){const d=a.split("/"),f=u.split("/");for(let m=0;m<d.length&&m<f.length;m++){const y=Pe(d[m],f[m]);if(y!==0)return y}return Pe(d.length,f.length)}(r.referenceValue,e.referenceValue);case 8:return function(a,u){const d=Pe(ot(a.latitude),ot(u.latitude));return d!==0?d:Pe(ot(a.longitude),ot(u.longitude))}(r.geoPointValue,e.geoPointValue);case 9:return FI(r.arrayValue,e.arrayValue);case 10:return function(a,u){var E,R,M,V;const d=a.fields||{},f=u.fields||{},m=(E=d[hl])==null?void 0:E.arrayValue,y=(R=f[hl])==null?void 0:R.arrayValue,w=Pe(((M=m==null?void 0:m.values)==null?void 0:M.length)||0,((V=y==null?void 0:y.values)==null?void 0:V.length)||0);return w!==0?w:FI(m,y)}(r.mapValue,e.mapValue);case 11:return function(a,u){if(a===as.mapValue&&u===as.mapValue)return 0;if(a===as.mapValue)return 1;if(u===as.mapValue)return-1;const d=a.fields||{},f=Object.keys(d),m=u.fields||{},y=Object.keys(m);f.sort(),y.sort();for(let w=0;w<f.length&&w<y.length;++w){const E=cg(f[w],y[w]);if(E!==0)return E;const R=Is(d[f[w]],m[y[w]]);if(R!==0)return R}return Pe(f.length,y.length)}(r.mapValue,e.mapValue);default:throw de(23264,{he:t})}}function MI(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return Pe(r,e);const t=Ii(r),n=Ii(e),s=Pe(t.seconds,n.seconds);return s!==0?s:Pe(t.nanos,n.nanos)}function FI(r,e){const t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){const a=Is(t[s],n[s]);if(a)return a}return Pe(t.length,n.length)}function dl(r){return _g(r)}function _g(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?function(t){const n=Ii(t);return`time(${n.seconds},${n.nanos})`}(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?function(t){return Ei(t).toBase64()}(r.bytesValue):"referenceValue"in r?function(t){return oe.fromName(t).toString()}(r.referenceValue):"geoPointValue"in r?function(t){return`geo(${t.latitude},${t.longitude})`}(r.geoPointValue):"arrayValue"in r?function(t){let n="[",s=!0;for(const a of t.values||[])s?s=!1:n+=",",n+=_g(a);return n+"]"}(r.arrayValue):"mapValue"in r?function(t){const n=Object.keys(t.fields||{}).sort();let s="{",a=!0;for(const u of n)a?a=!1:s+=",",s+=`${u}:${_g(t.fields[u])}`;return s+"}"}(r.mapValue):de(61005,{value:r})}function Md(r){switch(ws(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Of(r);return e?16+Md(e):16;case 5:return 2*r.stringValue.length;case 6:return Ei(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return function(n){return(n.values||[]).reduce((s,a)=>s+Md(a),0)}(r.arrayValue);case 10:case 11:return function(n){let s=0;return xs(n.fields,(a,u)=>{s+=a.length+Md(u)}),s}(r.mapValue);default:throw de(13486,{value:r})}}function Co(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function yg(r){return!!r&&"integerValue"in r}function Rc(r){return!!r&&"arrayValue"in r}function UI(r){return!!r&&"nullValue"in r}function jI(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function Fd(r){return!!r&&"mapValue"in r}function Lf(r){var t,n;return((n=(((t=r==null?void 0:r.mapValue)==null?void 0:t.fields)||{})[A_])==null?void 0:n.stringValue)===R_}function ac(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){const e={mapValue:{fields:{}}};return xs(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=ac(n)),e}if(r.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ac(r.arrayValue.values[t]);return e}return{...r}}function ZS(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===XS}const eA={mapValue:{fields:{[A_]:{stringValue:R_},[hl]:{arrayValue:{}}}}};function rD(r){return"nullValue"in r?Ld:"booleanValue"in r?{booleanValue:!1}:"integerValue"in r||"doubleValue"in r?{doubleValue:NaN}:"timestampValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in r?{stringValue:""}:"bytesValue"in r?{bytesValue:""}:"referenceValue"in r?Co(vs.empty(),oe.empty()):"geoPointValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in r?{arrayValue:{}}:"mapValue"in r?Lf(r)?eA:{mapValue:{}}:de(35942,{value:r})}function iD(r){return"nullValue"in r?{booleanValue:!1}:"booleanValue"in r?{doubleValue:NaN}:"integerValue"in r||"doubleValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in r?{stringValue:""}:"stringValue"in r?{bytesValue:""}:"bytesValue"in r?Co(vs.empty(),oe.empty()):"referenceValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in r?{arrayValue:{}}:"arrayValue"in r?eA:"mapValue"in r?Lf(r)?{mapValue:{}}:as:de(61959,{value:r})}function BI(r,e){const t=Is(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function zI(r,e){const t=Is(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt{constructor(e){this.value=e}static empty(){return new Qt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Fd(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ac(t)}setAll(e){let t=lt.emptyPath(),n={},s=[];e.forEach((u,d)=>{if(!t.isImmediateParentOf(d)){const f=this.getFieldsMap(t);this.applyChanges(f,n,s),n={},s=[],t=d.popLast()}u?n[d.lastSegment()]=ac(u):s.push(d.lastSegment())});const a=this.getFieldsMap(t);this.applyChanges(a,n,s)}delete(e){const t=this.field(e.popLast());Fd(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Yr(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];Fd(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){xs(t,(s,a)=>e[s]=a);for(const s of n)delete e[s]}clone(){return new Qt(ac(this.value))}}function tA(r){const e=[];return xs(r.fields,(t,n)=>{const s=new lt([t]);if(Fd(n)){const a=tA(n.mapValue).fields;if(a.length===0)e.push(s);else for(const u of a)e.push(s.child(u))}else e.push(s)}),new Cn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(e,t,n,s,a,u,d){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=a,this.data=u,this.documentState=d}static newInvalidDocument(e){return new nt(e,0,ve.min(),ve.min(),ve.min(),Qt.empty(),0)}static newFoundDocument(e,t,n,s){return new nt(e,1,t,ve.min(),n,s,0)}static newNoDocument(e,t){return new nt(e,2,t,ve.min(),ve.min(),Qt.empty(),0)}static newUnknownDocument(e,t){return new nt(e,3,t,ve.min(),ve.min(),Qt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ve.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Qt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Qt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ve.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof nt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new nt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Es{constructor(e,t){this.position=e,this.inclusive=t}}function qI(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){const a=e[s],u=r.position[s];if(a.field.isKeyField()?n=oe.comparator(oe.fromName(u.referenceValue),t.key):n=Is(u,t.data.field(a.field)),a.dir==="desc"&&(n*=-1),n!==0)break}return n}function $I(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Yr(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pc{constructor(e,t="asc"){this.field=e,this.dir=t}}function sD(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nA{}class Ve extends nA{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new oD(e,t,n):t==="array-contains"?new uD(e,n):t==="in"?new lA(e,n):t==="not-in"?new cD(e,n):t==="array-contains-any"?new hD(e,n):new Ve(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new aD(e,n):new lD(e,n)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Is(t,this.value)):t!==null&&ws(this.value)===ws(t)&&this.matchesComparison(Is(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return de(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class He extends nA{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new He(e,t)}matches(e){return fl(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function fl(r){return r.op==="and"}function vg(r){return r.op==="or"}function P_(r){return rA(r)&&fl(r)}function rA(r){for(const e of r.filters)if(e instanceof He)return!1;return!0}function wg(r){if(r instanceof Ve)return r.field.canonicalString()+r.op.toString()+dl(r.value);if(P_(r))return r.filters.map(e=>wg(e)).join(",");{const e=r.filters.map(t=>wg(t)).join(",");return`${r.op}(${e})`}}function iA(r,e){return r instanceof Ve?function(n,s){return s instanceof Ve&&n.op===s.op&&n.field.isEqual(s.field)&&Yr(n.value,s.value)}(r,e):r instanceof He?function(n,s){return s instanceof He&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((a,u,d)=>a&&iA(u,s.filters[d]),!0):!1}(r,e):void de(19439)}function sA(r,e){const t=r.filters.concat(e);return He.create(t,r.op)}function oA(r){return r instanceof Ve?function(t){return`${t.field.canonicalString()} ${t.op} ${dl(t.value)}`}(r):r instanceof He?function(t){return t.op.toString()+" {"+t.getFilters().map(oA).join(" ,")+"}"}(r):"Filter"}class oD extends Ve{constructor(e,t,n){super(e,t,n),this.key=oe.fromName(n.referenceValue)}matches(e){const t=oe.comparator(e.key,this.key);return this.matchesComparison(t)}}class aD extends Ve{constructor(e,t){super(e,"in",t),this.keys=aA("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class lD extends Ve{constructor(e,t){super(e,"not-in",t),this.keys=aA("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function aA(r,e){var t;return(((t=e.arrayValue)==null?void 0:t.values)||[]).map(n=>oe.fromName(n.referenceValue))}class uD extends Ve{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Rc(t)&&Ac(t.arrayValue,this.value)}}class lA extends Ve{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Ac(this.value.arrayValue,t)}}class cD extends Ve{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ac(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ac(this.value.arrayValue,t)}}class hD extends Ve{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Rc(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Ac(this.value.arrayValue,n))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dD{constructor(e,t=null,n=[],s=[],a=null,u=null,d=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=a,this.startAt=u,this.endAt=d,this.Te=null}}function Ig(r,e=null,t=[],n=[],s=null,a=null,u=null){return new dD(r,e,t,n,s,a,u)}function ko(r){const e=le(r);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>wg(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>function(a){return a.field.canonicalString()+a.dir}(n)).join(","),$c(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>dl(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>dl(n)).join(",")),e.Te=t}return e.Te}function Gc(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!sD(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!iA(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!$I(r.startAt,e.startAt)&&$I(r.endAt,e.endAt)}function nf(r){return oe.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function rf(r,e){return r.filters.filter(t=>t instanceof Ve&&t.field.isEqual(e))}function WI(r,e,t){let n=Ld,s=!0;for(const a of rf(r,e)){let u=Ld,d=!0;switch(a.op){case"<":case"<=":u=rD(a.value);break;case"==":case"in":case">=":u=a.value;break;case">":u=a.value,d=!1;break;case"!=":case"not-in":u=Ld}BI({value:n,inclusive:s},{value:u,inclusive:d})<0&&(n=u,s=d)}if(t!==null){for(let a=0;a<r.orderBy.length;++a)if(r.orderBy[a].field.isEqual(e)){const u=t.position[a];BI({value:n,inclusive:s},{value:u,inclusive:t.inclusive})<0&&(n=u,s=t.inclusive);break}}return{value:n,inclusive:s}}function GI(r,e,t){let n=as,s=!0;for(const a of rf(r,e)){let u=as,d=!0;switch(a.op){case">=":case">":u=iD(a.value),d=!1;break;case"==":case"in":case"<=":u=a.value;break;case"<":u=a.value,d=!1;break;case"!=":case"not-in":u=as}zI({value:n,inclusive:s},{value:u,inclusive:d})>0&&(n=u,s=d)}if(t!==null){for(let a=0;a<r.orderBy.length;++a)if(r.orderBy[a].field.isEqual(e)){const u=t.position[a];zI({value:n,inclusive:s},{value:u,inclusive:t.inclusive})>0&&(n=u,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ai{constructor(e,t=null,n=[],s=[],a=null,u="F",d=null,f=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=a,this.limitType=u,this.startAt=d,this.endAt=f,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function uA(r,e,t,n,s,a,u,d){return new Ai(r,e,t,n,s,a,u,d)}function xl(r){return new Ai(r)}function HI(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function C_(r){return r.collectionGroup!==null}function Za(r){const e=le(r);if(e.Ie===null){e.Ie=[];const t=new Set;for(const a of e.explicitOrderBy)e.Ie.push(a),t.add(a.field.canonicalString());const n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(u){let d=new Ke(lt.comparator);return u.filters.forEach(f=>{f.getFlattenedFilters().forEach(m=>{m.isInequality()&&(d=d.add(m.field))})}),d})(e).forEach(a=>{t.has(a.canonicalString())||a.isKeyField()||e.Ie.push(new Pc(a,n))}),t.has(lt.keyField().canonicalString())||e.Ie.push(new Pc(lt.keyField(),n))}return e.Ie}function gn(r){const e=le(r);return e.Ee||(e.Ee=fD(e,Za(r))),e.Ee}function fD(r,e){if(r.limitType==="F")return Ig(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{const a=s.dir==="desc"?"asc":"desc";return new Pc(s.field,a)});const t=r.endAt?new Es(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Es(r.startAt.position,r.startAt.inclusive):null;return Ig(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function Eg(r,e){const t=r.filters.concat([e]);return new Ai(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function sf(r,e,t){return new Ai(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function Hc(r,e){return Gc(gn(r),gn(e))&&r.limitType===e.limitType}function cA(r){return`${ko(gn(r))}|lt:${r.limitType}`}function $a(r){return`Query(target=${function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>oA(s)).join(", ")}]`),$c(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>function(u){return`${u.field.canonicalString()} (${u.dir})`}(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>dl(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>dl(s)).join(",")),`Target(${n})`}(gn(r))}; limitType=${r.limitType})`}function Kc(r,e){return e.isFoundDocument()&&function(n,s){const a=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(a):oe.isDocumentKey(n.path)?n.path.isEqual(a):n.path.isImmediateParentOf(a)}(r,e)&&function(n,s){for(const a of Za(n))if(!a.field.isKeyField()&&s.data.field(a.field)===null)return!1;return!0}(r,e)&&function(n,s){for(const a of n.filters)if(!a.matches(s))return!1;return!0}(r,e)&&function(n,s){return!(n.startAt&&!function(u,d,f){const m=qI(u,d,f);return u.inclusive?m<=0:m<0}(n.startAt,Za(n),s)||n.endAt&&!function(u,d,f){const m=qI(u,d,f);return u.inclusive?m>=0:m>0}(n.endAt,Za(n),s))}(r,e)}function hA(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function dA(r){return(e,t)=>{let n=!1;for(const s of Za(r)){const a=pD(s,e,t);if(a!==0)return a;n=n||s.field.isKeyField()}return 0}}function pD(r,e,t){const n=r.field.isKeyField()?oe.comparator(e.key,t.key):function(a,u,d){const f=u.data.field(a),m=d.data.field(a);return f!==null&&m!==null?Is(f,m):de(42886)}(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return de(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ri{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(const[s,a]of n)if(this.equalsFn(s,e))return a}}has(e){return this.get(e)!==void 0}set(e,t){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let a=0;a<s.length;a++)if(this.equalsFn(s[a][0],e))return void(s[a]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){xs(this.inner,(t,n)=>{for(const[s,a]of n)e(s,a)})}isEmpty(){return GS(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mD=new Ze(oe.comparator);function kn(){return mD}const fA=new Ze(oe.comparator);function Hu(...r){let e=fA;for(const t of r)e=e.insert(t.key,t);return e}function pA(r){let e=fA;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function qr(){return lc()}function mA(){return lc()}function lc(){return new Ri(r=>r.toString(),(r,e)=>r.isEqual(e))}const gD=new Ze(oe.comparator),_D=new Ke(oe.comparator);function Ce(...r){let e=_D;for(const t of r)e=e.add(t);return e}const yD=new Ke(Pe);function k_(){return yD}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function N_(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:wc(e)?"-0":e}}function gA(r){return{integerValue:""+r}}function _A(r,e){return OS(e)?gA(e):N_(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mf{constructor(){this._=void 0}}function vD(r,e,t){return r instanceof pl?function(s,a){const u={fields:{[QS]:{stringValue:KS},[YS]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return a&&Vf(a)&&(a=Of(a)),a&&(u.fields[JS]=a),{mapValue:u}}(t,e):r instanceof No?vA(r,e):r instanceof xo?wA(r,e):function(s,a){const u=yA(s,a),d=KI(u)+KI(s.Ae);return yg(u)&&yg(s.Ae)?gA(d):N_(s.serializer,d)}(r,e)}function wD(r,e,t){return r instanceof No?vA(r,e):r instanceof xo?wA(r,e):t}function yA(r,e){return r instanceof ml?function(n){return yg(n)||function(a){return!!a&&"doubleValue"in a}(n)}(e)?e:{integerValue:0}:null}class pl extends Mf{}class No extends Mf{constructor(e){super(),this.elements=e}}function vA(r,e){const t=IA(e);for(const n of r.elements)t.some(s=>Yr(s,n))||t.push(n);return{arrayValue:{values:t}}}class xo extends Mf{constructor(e){super(),this.elements=e}}function wA(r,e){let t=IA(e);for(const n of r.elements)t=t.filter(s=>!Yr(s,n));return{arrayValue:{values:t}}}class ml extends Mf{constructor(e,t){super(),this.serializer=e,this.Ae=t}}function KI(r){return ot(r.integerValue||r.doubleValue)}function IA(r){return Rc(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qc{constructor(e,t){this.field=e,this.transform=t}}function ID(r,e){return r.field.isEqual(e.field)&&function(n,s){return n instanceof No&&s instanceof No||n instanceof xo&&s instanceof xo?sl(n.elements,s.elements,Yr):n instanceof ml&&s instanceof ml?Yr(n.Ae,s.Ae):n instanceof pl&&s instanceof pl}(r.transform,e.transform)}class ED{constructor(e,t){this.version=e,this.transformResults=t}}class ut{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new ut}static exists(e){return new ut(void 0,e)}static updateTime(e){return new ut(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ud(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}class Ff{}function EA(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new Dl(r.key,ut.none()):new bl(r.key,r.data,ut.none());{const t=r.data,n=Qt.empty();let s=new Ke(lt.comparator);for(let a of e.fields)if(!s.has(a)){let u=t.field(a);u===null&&a.length>1&&(a=a.popLast(),u=t.field(a)),u===null?n.delete(a):n.set(a,u),s=s.add(a)}return new Pi(r.key,n,new Cn(s.toArray()),ut.none())}}function TD(r,e,t){r instanceof bl?function(s,a,u){const d=s.value.clone(),f=JI(s.fieldTransforms,a,u.transformResults);d.setAll(f),a.convertToFoundDocument(u.version,d).setHasCommittedMutations()}(r,e,t):r instanceof Pi?function(s,a,u){if(!Ud(s.precondition,a))return void a.convertToUnknownDocument(u.version);const d=JI(s.fieldTransforms,a,u.transformResults),f=a.data;f.setAll(TA(s)),f.setAll(d),a.convertToFoundDocument(u.version,f).setHasCommittedMutations()}(r,e,t):function(s,a,u){a.convertToNoDocument(u.version).setHasCommittedMutations()}(0,e,t)}function uc(r,e,t,n){return r instanceof bl?function(a,u,d,f){if(!Ud(a.precondition,u))return d;const m=a.value.clone(),y=YI(a.fieldTransforms,f,u);return m.setAll(y),u.convertToFoundDocument(u.version,m).setHasLocalMutations(),null}(r,e,t,n):r instanceof Pi?function(a,u,d,f){if(!Ud(a.precondition,u))return d;const m=YI(a.fieldTransforms,f,u),y=u.data;return y.setAll(TA(a)),y.setAll(m),u.convertToFoundDocument(u.version,y).setHasLocalMutations(),d===null?null:d.unionWith(a.fieldMask.fields).unionWith(a.fieldTransforms.map(w=>w.field))}(r,e,t,n):function(a,u,d){return Ud(a.precondition,u)?(u.convertToNoDocument(u.version).setHasLocalMutations(),null):d}(r,e,t)}function SD(r,e){let t=null;for(const n of r.fieldTransforms){const s=e.data.field(n.field),a=yA(n.transform,s||null);a!=null&&(t===null&&(t=Qt.empty()),t.set(n.field,a))}return t||null}function QI(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&sl(n,s,(a,u)=>ID(a,u))}(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}class bl extends Ff{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class Pi extends Ff{constructor(e,t,n,s,a=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=a,this.type=1}getFieldMask(){return this.fieldMask}}function TA(r){const e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const n=r.data.field(t);e.set(t,n)}}),e}function JI(r,e,t){const n=new Map;ge(r.length===t.length,32656,{Re:t.length,Ve:r.length});for(let s=0;s<t.length;s++){const a=r[s],u=a.transform,d=e.data.field(a.field);n.set(a.field,wD(u,d,t[s]))}return n}function YI(r,e,t){const n=new Map;for(const s of r){const a=s.transform,u=t.data.field(s.field);n.set(s.field,vD(a,u,e))}return n}class Dl extends Ff{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class x_ extends Ff{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b_{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){const n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const a=this.mutations[s];a.key.isEqual(e.key)&&TD(a,e,n[s])}}applyToLocalView(e,t){for(const n of this.baseMutations)n.key.isEqual(e.key)&&(t=uc(n,e,t,this.localWriteTime));for(const n of this.mutations)n.key.isEqual(e.key)&&(t=uc(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const n=mA();return this.mutations.forEach(s=>{const a=e.get(s.key),u=a.overlayedDocument;let d=this.applyToLocalView(u,a.mutatedFields);d=t.has(s.key)?null:d;const f=EA(u,d);f!==null&&n.set(s.key,f),u.isValidDocument()||u.convertToNoDocument(ve.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Ce())}isEqual(e){return this.batchId===e.batchId&&sl(this.mutations,e.mutations,(t,n)=>QI(t,n))&&sl(this.baseMutations,e.baseMutations,(t,n)=>QI(t,n))}}class D_{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){ge(e.mutations.length===n.length,58842,{me:e.mutations.length,fe:n.length});let s=function(){return gD}();const a=e.mutations;for(let u=0;u<a.length;u++)s=s.insert(a[u].key,n[u].version);return new D_(e,t,n,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V_{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AD{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var At,Me;function SA(r){switch(r){case W.OK:return de(64938);case W.CANCELLED:case W.UNKNOWN:case W.DEADLINE_EXCEEDED:case W.RESOURCE_EXHAUSTED:case W.INTERNAL:case W.UNAVAILABLE:case W.UNAUTHENTICATED:return!1;case W.INVALID_ARGUMENT:case W.NOT_FOUND:case W.ALREADY_EXISTS:case W.PERMISSION_DENIED:case W.FAILED_PRECONDITION:case W.ABORTED:case W.OUT_OF_RANGE:case W.UNIMPLEMENTED:case W.DATA_LOSS:return!0;default:return de(15467,{code:r})}}function AA(r){if(r===void 0)return wt("GRPC error has no .code"),W.UNKNOWN;switch(r){case At.OK:return W.OK;case At.CANCELLED:return W.CANCELLED;case At.UNKNOWN:return W.UNKNOWN;case At.DEADLINE_EXCEEDED:return W.DEADLINE_EXCEEDED;case At.RESOURCE_EXHAUSTED:return W.RESOURCE_EXHAUSTED;case At.INTERNAL:return W.INTERNAL;case At.UNAVAILABLE:return W.UNAVAILABLE;case At.UNAUTHENTICATED:return W.UNAUTHENTICATED;case At.INVALID_ARGUMENT:return W.INVALID_ARGUMENT;case At.NOT_FOUND:return W.NOT_FOUND;case At.ALREADY_EXISTS:return W.ALREADY_EXISTS;case At.PERMISSION_DENIED:return W.PERMISSION_DENIED;case At.FAILED_PRECONDITION:return W.FAILED_PRECONDITION;case At.ABORTED:return W.ABORTED;case At.OUT_OF_RANGE:return W.OUT_OF_RANGE;case At.UNIMPLEMENTED:return W.UNIMPLEMENTED;case At.DATA_LOSS:return W.DATA_LOSS;default:return de(39323,{code:r})}}(Me=At||(At={}))[Me.OK=0]="OK",Me[Me.CANCELLED=1]="CANCELLED",Me[Me.UNKNOWN=2]="UNKNOWN",Me[Me.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Me[Me.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Me[Me.NOT_FOUND=5]="NOT_FOUND",Me[Me.ALREADY_EXISTS=6]="ALREADY_EXISTS",Me[Me.PERMISSION_DENIED=7]="PERMISSION_DENIED",Me[Me.UNAUTHENTICATED=16]="UNAUTHENTICATED",Me[Me.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Me[Me.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Me[Me.ABORTED=10]="ABORTED",Me[Me.OUT_OF_RANGE=11]="OUT_OF_RANGE",Me[Me.UNIMPLEMENTED=12]="UNIMPLEMENTED",Me[Me.INTERNAL=13]="INTERNAL",Me[Me.UNAVAILABLE=14]="UNAVAILABLE",Me[Me.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function RA(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RD=new hs([4294967295,4294967295],0);function XI(r){const e=RA().encode(r),t=new yS;return t.update(e),new Uint8Array(t.digest())}function ZI(r){const e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),a=e.getUint32(12,!0);return[new hs([t,n],0),new hs([s,a],0)]}class O_{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Ku(`Invalid padding: ${t}`);if(n<0)throw new Ku(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Ku(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Ku(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=hs.fromNumber(this.ge)}ye(e,t,n){let s=e.add(t.multiply(hs.fromNumber(n)));return s.compare(RD)===1&&(s=new hs([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const t=XI(e),[n,s]=ZI(t);for(let a=0;a<this.hashCount;a++){const u=this.ye(n,s,a);if(!this.we(u))return!1}return!0}static create(e,t,n){const s=e%8==0?0:8-e%8,a=new Uint8Array(Math.ceil(e/8)),u=new O_(a,s,t);return n.forEach(d=>u.insert(d)),u}insert(e){if(this.ge===0)return;const t=XI(e),[n,s]=ZI(t);for(let a=0;a<this.hashCount;a++){const u=this.ye(n,s,a);this.Se(u)}}Se(e){const t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}}class Ku extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jc{constructor(e,t,n,s,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){const s=new Map;return s.set(e,Yc.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new Jc(ve.min(),s,new Ze(Pe),kn(),Ce())}}class Yc{constructor(e,t,n,s,a){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=a}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new Yc(n,t,Ce(),Ce(),Ce())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jd{constructor(e,t,n,s){this.be=e,this.removedTargetIds=t,this.key=n,this.De=s}}class PA{constructor(e,t){this.targetId=e,this.Ce=t}}class CA{constructor(e,t,n=mt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}}class eE{constructor(){this.ve=0,this.Fe=tE(),this.Me=mt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ce(),t=Ce(),n=Ce();return this.Fe.forEach((s,a)=>{switch(a){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:de(38017,{changeType:a})}}),new Yc(this.Me,this.xe,e,t,n)}qe(){this.Oe=!1,this.Fe=tE()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,ge(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class PD{constructor(e){this.Ge=e,this.ze=new Map,this.je=kn(),this.Je=Td(),this.He=Td(),this.Ye=new Ze(Pe)}Ze(e){for(const t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(const t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,t=>{const n=this.nt(t);switch(e.state){case 0:this.rt(t)&&n.Le(e.resumeToken);break;case 1:n.Ke(),n.Ne||n.qe(),n.Le(e.resumeToken);break;case 2:n.Ke(),n.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(n.We(),n.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),n.Le(e.resumeToken));break;default:de(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach((n,s)=>{this.rt(s)&&t(s)})}st(e){const t=e.targetId,n=e.Ce.count,s=this.ot(t);if(s){const a=s.target;if(nf(a))if(n===0){const u=new oe(a.path);this.et(t,u,nt.newNoDocument(u,ve.min()))}else ge(n===1,20013,{expectedCount:n});else{const u=this._t(t);if(u!==n){const d=this.ut(e),f=d?this.ct(d,e,u):1;if(f!==0){this.it(t);const m=f===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,m)}}}}}ut(e){const t=e.Ce.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:n="",padding:s=0},hashCount:a=0}=t;let u,d;try{u=Ei(n).toUint8Array()}catch(f){if(f instanceof HS)return Jr("Decoding the base64 bloom filter in existence filter failed ("+f.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw f}try{d=new O_(u,s,a)}catch(f){return Jr(f instanceof Ku?"BloomFilter error: ":"Applying bloom filter failed: ",f),null}return d.ge===0?null:d}ct(e,t,n){return t.Ce.count===n-this.Pt(e,t.targetId)?0:2}Pt(e,t){const n=this.Ge.getRemoteKeysForTarget(t);let s=0;return n.forEach(a=>{const u=this.Ge.ht(),d=`projects/${u.projectId}/databases/${u.database}/documents/${a.path.canonicalString()}`;e.mightContain(d)||(this.et(t,a,null),s++)}),s}Tt(e){const t=new Map;this.ze.forEach((a,u)=>{const d=this.ot(u);if(d){if(a.current&&nf(d.target)){const f=new oe(d.target.path);this.It(f).has(u)||this.Et(u,f)||this.et(u,f,nt.newNoDocument(f,e))}a.Be&&(t.set(u,a.ke()),a.qe())}});let n=Ce();this.He.forEach((a,u)=>{let d=!0;u.forEachWhile(f=>{const m=this.ot(f);return!m||m.purpose==="TargetPurposeLimboResolution"||(d=!1,!1)}),d&&(n=n.add(a))}),this.je.forEach((a,u)=>u.setReadTime(e));const s=new Jc(e,t,this.Ye,this.je,n);return this.je=kn(),this.Je=Td(),this.He=Td(),this.Ye=new Ze(Pe),s}Xe(e,t){if(!this.rt(e))return;const n=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,n),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,n){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,t)?s.Qe(t,1):s.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),n&&(this.je=this.je.insert(t,n))}removeTarget(e){this.ze.delete(e)}_t(e){const t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new eE,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new Ke(Pe),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new Ke(Pe),this.Je=this.Je.insert(e,t)),t}rt(e){const t=this.ot(e)!==null;return t||Z("WatchChangeAggregator","Detected inactive target",e),t}ot(e){const t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new eE),this.Ge.getRemoteKeysForTarget(e).forEach(t=>{this.et(e,t,null)})}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}}function Td(){return new Ze(oe.comparator)}function tE(){return new Ze(oe.comparator)}const CD={asc:"ASCENDING",desc:"DESCENDING"},kD={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},ND={and:"AND",or:"OR"};class xD{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Tg(r,e){return r.useProto3Json||$c(e)?e:{value:e}}function gl(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function kA(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function bD(r,e){return gl(r,e.toTimestamp())}function It(r){return ge(!!r,49232),ve.fromTimestamp(function(t){const n=Ii(t);return new We(n.seconds,n.nanos)}(r))}function L_(r,e){return Sg(r,e).canonicalString()}function Sg(r,e){const t=function(s){return new De(["projects",s.projectId,"databases",s.database])}(r).child("documents");return e===void 0?t:t.child(e)}function NA(r){const e=De.fromString(r);return ge(jA(e),10190,{key:e.toString()}),e}function Cc(r,e){return L_(r.databaseId,e.path)}function Gr(r,e){const t=NA(e);if(t.get(1)!==r.databaseId.projectId)throw new J(W.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new J(W.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new oe(DA(t))}function xA(r,e){return L_(r.databaseId,e)}function bA(r){const e=NA(r);return e.length===4?De.emptyPath():DA(e)}function Ag(r){return new De(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function DA(r){return ge(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function nE(r,e,t){return{name:Cc(r,e),fields:t.value.mapValue.fields}}function VA(r,e,t){const n=Gr(r,e.name),s=It(e.updateTime),a=e.createTime?It(e.createTime):ve.min(),u=new Qt({mapValue:{fields:e.fields}}),d=nt.newFoundDocument(n,s,a,u);return t&&d.setHasCommittedMutations(),t?d.setHasCommittedMutations():d}function DD(r,e){return"found"in e?function(n,s){ge(!!s.found,43571),s.found.name,s.found.updateTime;const a=Gr(n,s.found.name),u=It(s.found.updateTime),d=s.found.createTime?It(s.found.createTime):ve.min(),f=new Qt({mapValue:{fields:s.found.fields}});return nt.newFoundDocument(a,u,d,f)}(r,e):"missing"in e?function(n,s){ge(!!s.missing,3894),ge(!!s.readTime,22933);const a=Gr(n,s.missing),u=It(s.readTime);return nt.newNoDocument(a,u)}(r,e):de(7234,{result:e})}function VD(r,e){let t;if("targetChange"in e){e.targetChange;const n=function(m){return m==="NO_CHANGE"?0:m==="ADD"?1:m==="REMOVE"?2:m==="CURRENT"?3:m==="RESET"?4:de(39313,{state:m})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],a=function(m,y){return m.useProto3Json?(ge(y===void 0||typeof y=="string",58123),mt.fromBase64String(y||"")):(ge(y===void 0||y instanceof Buffer||y instanceof Uint8Array,16193),mt.fromUint8Array(y||new Uint8Array))}(r,e.targetChange.resumeToken),u=e.targetChange.cause,d=u&&function(m){const y=m.code===void 0?W.UNKNOWN:AA(m.code);return new J(y,m.message||"")}(u);t=new CA(n,s,a,d||null)}else if("documentChange"in e){e.documentChange;const n=e.documentChange;n.document,n.document.name,n.document.updateTime;const s=Gr(r,n.document.name),a=It(n.document.updateTime),u=n.document.createTime?It(n.document.createTime):ve.min(),d=new Qt({mapValue:{fields:n.document.fields}}),f=nt.newFoundDocument(s,a,u,d),m=n.targetIds||[],y=n.removedTargetIds||[];t=new jd(m,y,f.key,f)}else if("documentDelete"in e){e.documentDelete;const n=e.documentDelete;n.document;const s=Gr(r,n.document),a=n.readTime?It(n.readTime):ve.min(),u=nt.newNoDocument(s,a),d=n.removedTargetIds||[];t=new jd([],d,u.key,u)}else if("documentRemove"in e){e.documentRemove;const n=e.documentRemove;n.document;const s=Gr(r,n.document),a=n.removedTargetIds||[];t=new jd([],a,s,null)}else{if(!("filter"in e))return de(11601,{Rt:e});{e.filter;const n=e.filter;n.targetId;const{count:s=0,unchangedNames:a}=n,u=new AD(s,a),d=n.targetId;t=new PA(d,u)}}return t}function kc(r,e){let t;if(e instanceof bl)t={update:nE(r,e.key,e.value)};else if(e instanceof Dl)t={delete:Cc(r,e.key)};else if(e instanceof Pi)t={update:nE(r,e.key,e.data),updateMask:jD(e.fieldMask)};else{if(!(e instanceof x_))return de(16599,{Vt:e.type});t={verify:Cc(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>function(a,u){const d=u.transform;if(d instanceof pl)return{fieldPath:u.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(d instanceof No)return{fieldPath:u.field.canonicalString(),appendMissingElements:{values:d.elements}};if(d instanceof xo)return{fieldPath:u.field.canonicalString(),removeAllFromArray:{values:d.elements}};if(d instanceof ml)return{fieldPath:u.field.canonicalString(),increment:d.Ae};throw de(20930,{transform:u.transform})}(0,n))),e.precondition.isNone||(t.currentDocument=function(s,a){return a.updateTime!==void 0?{updateTime:bD(s,a.updateTime)}:a.exists!==void 0?{exists:a.exists}:de(27497)}(r,e.precondition)),t}function Rg(r,e){const t=e.currentDocument?function(a){return a.updateTime!==void 0?ut.updateTime(It(a.updateTime)):a.exists!==void 0?ut.exists(a.exists):ut.none()}(e.currentDocument):ut.none(),n=e.updateTransforms?e.updateTransforms.map(s=>function(u,d){let f=null;if("setToServerValue"in d)ge(d.setToServerValue==="REQUEST_TIME",16630,{proto:d}),f=new pl;else if("appendMissingElements"in d){const y=d.appendMissingElements.values||[];f=new No(y)}else if("removeAllFromArray"in d){const y=d.removeAllFromArray.values||[];f=new xo(y)}else"increment"in d?f=new ml(u,d.increment):de(16584,{proto:d});const m=lt.fromServerFormat(d.fieldPath);return new Qc(m,f)}(r,s)):[];if(e.update){e.update.name;const s=Gr(r,e.update.name),a=new Qt({mapValue:{fields:e.update.fields}});if(e.updateMask){const u=function(f){const m=f.fieldPaths||[];return new Cn(m.map(y=>lt.fromServerFormat(y)))}(e.updateMask);return new Pi(s,a,u,t,n)}return new bl(s,a,t,n)}if(e.delete){const s=Gr(r,e.delete);return new Dl(s,t)}if(e.verify){const s=Gr(r,e.verify);return new x_(s,t)}return de(1463,{proto:e})}function OD(r,e){return r&&r.length>0?(ge(e!==void 0,14353),r.map(t=>function(s,a){let u=s.updateTime?It(s.updateTime):It(a);return u.isEqual(ve.min())&&(u=It(a)),new ED(u,s.transformResults||[])}(t,e))):[]}function OA(r,e){return{documents:[xA(r,e.path)]}}function LA(r,e){const t={structuredQuery:{}},n=e.path;let s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=xA(r,s);const a=function(m){if(m.length!==0)return UA(He.create(m,"and"))}(e.filters);a&&(t.structuredQuery.where=a);const u=function(m){if(m.length!==0)return m.map(y=>function(E){return{field:Wa(E.field),direction:MD(E.dir)}}(y))}(e.orderBy);u&&(t.structuredQuery.orderBy=u);const d=Tg(r,e.limit);return d!==null&&(t.structuredQuery.limit=d),e.startAt&&(t.structuredQuery.startAt=function(m){return{before:m.inclusive,values:m.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(m){return{before:!m.inclusive,values:m.position}}(e.endAt)),{ft:t,parent:s}}function MA(r){let e=bA(r.parent);const t=r.structuredQuery,n=t.from?t.from.length:0;let s=null;if(n>0){ge(n===1,65062);const y=t.from[0];y.allDescendants?s=y.collectionId:e=e.child(y.collectionId)}let a=[];t.where&&(a=function(w){const E=FA(w);return E instanceof He&&P_(E)?E.getFilters():[E]}(t.where));let u=[];t.orderBy&&(u=function(w){return w.map(E=>function(M){return new Pc(Ga(M.field),function(F){switch(F){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(M.direction))}(E))}(t.orderBy));let d=null;t.limit&&(d=function(w){let E;return E=typeof w=="object"?w.value:w,$c(E)?null:E}(t.limit));let f=null;t.startAt&&(f=function(w){const E=!!w.before,R=w.values||[];return new Es(R,E)}(t.startAt));let m=null;return t.endAt&&(m=function(w){const E=!w.before,R=w.values||[];return new Es(R,E)}(t.endAt)),uA(e,s,u,a,d,"F",f,m)}function LD(r,e){const t=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return de(28987,{purpose:s})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function FA(r){return r.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const n=Ga(t.unaryFilter.field);return Ve.create(n,"==",{doubleValue:NaN});case"IS_NULL":const s=Ga(t.unaryFilter.field);return Ve.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const a=Ga(t.unaryFilter.field);return Ve.create(a,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const u=Ga(t.unaryFilter.field);return Ve.create(u,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return de(61313);default:return de(60726)}}(r):r.fieldFilter!==void 0?function(t){return Ve.create(Ga(t.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return de(58110);default:return de(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(r):r.compositeFilter!==void 0?function(t){return He.create(t.compositeFilter.filters.map(n=>FA(n)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return de(1026)}}(t.compositeFilter.op))}(r):de(30097,{filter:r})}function MD(r){return CD[r]}function FD(r){return kD[r]}function UD(r){return ND[r]}function Wa(r){return{fieldPath:r.canonicalString()}}function Ga(r){return lt.fromServerFormat(r.fieldPath)}function UA(r){return r instanceof Ve?function(t){if(t.op==="=="){if(jI(t.value))return{unaryFilter:{field:Wa(t.field),op:"IS_NAN"}};if(UI(t.value))return{unaryFilter:{field:Wa(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(jI(t.value))return{unaryFilter:{field:Wa(t.field),op:"IS_NOT_NAN"}};if(UI(t.value))return{unaryFilter:{field:Wa(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Wa(t.field),op:FD(t.op),value:t.value}}}(r):r instanceof He?function(t){const n=t.getFilters().map(s=>UA(s));return n.length===1?n[0]:{compositeFilter:{op:UD(t.op),filters:n}}}(r):de(54877,{filter:r})}function jD(r){const e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function jA(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _i{constructor(e,t,n,s,a=ve.min(),u=ve.min(),d=mt.EMPTY_BYTE_STRING,f=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=a,this.lastLimboFreeSnapshotVersion=u,this.resumeToken=d,this.expectedCount=f}withSequenceNumber(e){return new _i(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new _i(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new _i(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new _i(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BA{constructor(e){this.yt=e}}function BD(r,e){let t;if(e.document)t=VA(r.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const n=oe.fromSegments(e.noDocument.path),s=Do(e.noDocument.readTime);t=nt.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return de(56709);{const n=oe.fromSegments(e.unknownDocument.path),s=Do(e.unknownDocument.version);t=nt.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime(function(s){const a=new We(s[0],s[1]);return ve.fromTimestamp(a)}(e.readTime)),t}function rE(r,e){const t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:of(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=function(a,u){return{name:Cc(a,u.key),fields:u.data.value.mapValue.fields,updateTime:gl(a,u.version.toTimestamp()),createTime:gl(a,u.createTime.toTimestamp())}}(r.yt,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:bo(e.version)};else{if(!e.isUnknownDocument())return de(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:bo(e.version)}}return n}function of(r){const e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function bo(r){const e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Do(r){const e=new We(r.seconds,r.nanoseconds);return ve.fromTimestamp(e)}function po(r,e){const t=(e.baseMutations||[]).map(a=>Rg(r.yt,a));for(let a=0;a<e.mutations.length-1;++a){const u=e.mutations[a];if(a+1<e.mutations.length&&e.mutations[a+1].transform!==void 0){const d=e.mutations[a+1];u.updateTransforms=d.transform.fieldTransforms,e.mutations.splice(a+1,1),++a}}const n=e.mutations.map(a=>Rg(r.yt,a)),s=We.fromMillis(e.localWriteTimeMs);return new b_(e.batchId,s,t,n)}function Qu(r){const e=Do(r.readTime),t=r.lastLimboFreeSnapshotVersion!==void 0?Do(r.lastLimboFreeSnapshotVersion):ve.min();let n;return n=function(a){return a.documents!==void 0}(r.query)?function(a){const u=a.documents.length;return ge(u===1,1966,{count:u}),gn(xl(bA(a.documents[0])))}(r.query):function(a){return gn(MA(a))}(r.query),new _i(n,r.targetId,"TargetPurposeListen",r.lastListenSequenceNumber,e,t,mt.fromBase64String(r.resumeToken))}function zA(r,e){const t=bo(e.snapshotVersion),n=bo(e.lastLimboFreeSnapshotVersion);let s;s=nf(e.target)?OA(r.yt,e.target):LA(r.yt,e.target).ft;const a=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:ko(e.target),readTime:t,resumeToken:a,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function M_(r){const e=MA({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?sf(e,e.limit,"L"):e}function $m(r,e){return new V_(e.largestBatchId,Rg(r.yt,e.overlayMutation))}function iE(r,e){const t=e.path.lastSegment();return[r,an(e.path.popLast()),t]}function sE(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:bo(n.readTime),documentKey:an(n.documentKey.path),largestBatchId:n.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zD{getBundleMetadata(e,t){return oE(e).get(t).next(n=>{if(n)return function(a){return{id:a.bundleId,createTime:Do(a.createTime),version:a.version}}(n)})}saveBundleMetadata(e,t){return oE(e).put(function(s){return{bundleId:s.id,createTime:bo(It(s.createTime)),version:s.version}}(t))}getNamedQuery(e,t){return aE(e).get(t).next(n=>{if(n)return function(a){return{name:a.name,query:M_(a.bundledQuery),readTime:Do(a.readTime)}}(n)})}saveNamedQuery(e,t){return aE(e).put(function(s){return{name:s.name,readTime:bo(It(s.readTime)),bundledQuery:s.bundledQuery}}(t))}}function oE(r){return Lt(r,xf)}function aE(r){return Lt(r,bf)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uf{constructor(e,t){this.serializer=e,this.userId=t}static wt(e,t){const n=t.uid||"";return new Uf(e,n)}getOverlay(e,t){return Mu(e).get(iE(this.userId,t)).next(n=>n?$m(this.serializer,n):null)}getOverlays(e,t){const n=qr();return j.forEach(t,s=>this.getOverlay(e,s).next(a=>{a!==null&&n.set(s,a)})).next(()=>n)}saveOverlays(e,t,n){const s=[];return n.forEach((a,u)=>{const d=new V_(t,u);s.push(this.St(e,d))}),j.waitFor(s)}removeOverlaysForBatchId(e,t,n){const s=new Set;t.forEach(u=>s.add(an(u.getCollectionPath())));const a=[];return s.forEach(u=>{const d=IDBKeyRange.bound([this.userId,u,n],[this.userId,u,n+1],!1,!0);a.push(Mu(e).Z(pg,d))}),j.waitFor(a)}getOverlaysForCollection(e,t,n){const s=qr(),a=an(t),u=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,Number.POSITIVE_INFINITY],!0);return Mu(e).J(pg,u).next(d=>{for(const f of d){const m=$m(this.serializer,f);s.set(m.getKey(),m)}return s})}getOverlaysForCollectionGroup(e,t,n,s){const a=qr();let u;const d=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Mu(e).ee({index:BS,range:d},(f,m,y)=>{const w=$m(this.serializer,m);a.size()<s||w.largestBatchId===u?(a.set(w.getKey(),w),u=w.largestBatchId):y.done()}).next(()=>a)}St(e,t){return Mu(e).put(function(s,a,u){const[d,f,m]=iE(a,u.mutation.key);return{userId:a,collectionPath:f,documentId:m,collectionGroup:u.mutation.key.getCollectionGroup(),largestBatchId:u.largestBatchId,overlayMutation:kc(s.yt,u.mutation)}}(this.serializer,this.userId,t))}}function Mu(r){return Lt(r,Df)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qD{bt(e){return Lt(e,T_)}getSessionToken(e){return this.bt(e).get("sessionToken").next(t=>{const n=t==null?void 0:t.value;return n?mt.fromUint8Array(n):mt.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.bt(e).put({name:"sessionToken",value:t.toUint8Array()})}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mo{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(ot(e.integerValue));else if("doubleValue"in e){const n=ot(e.doubleValue);isNaN(n)?this.Ft(t,13):(this.Ft(t,15),wc(n)?t.Mt(0):t.Mt(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ft(t,20),typeof n=="string"&&(n=Ii(n)),t.xt(`${n.seconds||""}`),t.Mt(n.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(Ei(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){const n=e.geoPointValue;this.Ft(t,45),t.Mt(n.latitude||0),t.Mt(n.longitude||0)}else"mapValue"in e?ZS(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):Lf(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):de(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){const n=e.fields||{};this.Ft(t,55);for(const s of Object.keys(n))this.Ot(s,t),this.Ct(n[s],t)}kt(e,t){var u,d;const n=e.fields||{};this.Ft(t,53);const s=hl,a=((d=(u=n[s].arrayValue)==null?void 0:u.values)==null?void 0:d.length)||0;this.Ft(t,15),t.Mt(ot(a)),this.Ot(s,t),this.Ct(n[s],t)}Qt(e,t){const n=e.values||[];this.Ft(t,50);for(const s of n)this.Ct(s,t)}Lt(e,t){this.Ft(t,37),oe.fromName(e).path.forEach(n=>{this.Ft(t,60),this.Ut(n,t)})}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}}mo.Kt=new mo;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ua=255;function $D(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function lE(r){const e=64-function(n){let s=0;for(let a=0;a<8;++a){const u=$D(255&n[a]);if(s+=u,u!==8)break}return s}(r);return Math.ceil(e/8)}class WD{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const t=e[Symbol.iterator]();let n=t.next();for(;!n.done;)this.Gt(n.value),n=t.next();this.zt()}jt(e){const t=e[Symbol.iterator]();let n=t.next();for(;!n.done;)this.Jt(n.value),n=t.next();this.Ht()}Yt(e){for(const t of e){const n=t.charCodeAt(0);if(n<128)this.Gt(n);else if(n<2048)this.Gt(960|n>>>6),this.Gt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Gt(480|n>>>12),this.Gt(128|63&n>>>6),this.Gt(128|63&n);else{const s=t.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const t of e){const n=t.charCodeAt(0);if(n<128)this.Jt(n);else if(n<2048)this.Jt(960|n>>>6),this.Jt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Jt(480|n>>>12),this.Jt(128|63&n>>>6),this.Jt(128|63&n);else{const s=t.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const t=this.en(e),n=lE(t);this.tn(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}nn(e){const t=this.en(e),n=lE(t);this.tn(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}rn(){this.sn(Ua),this.sn(255)}_n(){this.an(Ua),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const t=function(a){const u=new DataView(new ArrayBuffer(8));return u.setFloat64(0,a,!1),new Uint8Array(u.buffer)}(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}Gt(e){const t=255&e;t===0?(this.sn(0),this.sn(255)):t===Ua?(this.sn(Ua),this.sn(0)):this.sn(t)}Jt(e){const t=255&e;t===0?(this.an(0),this.an(255)):t===Ua?(this.an(Ua),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);const s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}}class GD{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class HD{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class Fu{constructor(){this.cn=new WD,this.ln=new GD(this.cn),this.hn=new HD(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class go{constructor(e,t,n,s){this.Tn=e,this.In=t,this.En=n,this.dn=s}An(){const e=this.dn.length,t=e===0||this.dn[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.dn,0),t!==e?n.set([0],this.dn.length):++n[n.length-1],new go(this.Tn,this.In,this.En,n)}Rn(e,t,n){return{indexId:this.Tn,uid:e,arrayValue:Bd(this.En),directionalValue:Bd(this.dn),orderedDocumentKey:Bd(t),documentKey:n.path.toArray()}}Vn(e,t,n){const s=this.Rn(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function ts(r,e){let t=r.Tn-e.Tn;return t!==0?t:(t=uE(r.En,e.En),t!==0?t:(t=uE(r.dn,e.dn),t!==0?t:oe.comparator(r.In,e.In)))}function uE(r,e){for(let t=0;t<r.length&&t<e.length;++t){const n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Bd(r){return sT()?function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n}(r):r}function cE(r){return typeof r!="string"?r:function(t){const n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n}(r)}class hE{constructor(e){this.mn=new Ke((t,n)=>lt.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const t of e.filters){const n=t;n.isInequality()?this.mn=this.mn.add(n):this.gn.push(n)}}get pn(){return this.mn.size>1}yn(e){if(ge(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const t=hg(e);if(t!==void 0&&!this.wn(t))return!1;const n=co(e);let s=new Set,a=0,u=0;for(;a<n.length&&this.wn(n[a]);++a)s=s.add(n[a].fieldPath.canonicalString());if(a===n.length)return!0;if(this.mn.size>0){const d=this.mn.getIterator().getNext();if(!s.has(d.field.canonicalString())){const f=n[a];if(!this.Sn(d,f)||!this.bn(this.fn[u++],f))return!1}++a}for(;a<n.length;++a){const d=n[a];if(u>=this.fn.length||!this.bn(this.fn[u++],d))return!1}return!0}Dn(){if(this.pn)return null;let e=new Ke(lt.comparator);const t=[];for(const n of this.gn)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new Dd(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new Dd(n.field,0))}for(const n of this.fn)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new Dd(n.field,n.dir==="asc"?0:1)));return new Xd(Xd.UNKNOWN_ID,this.collectionId,t,vc.empty())}wn(e){for(const t of this.gn)if(this.Sn(t,e))return!0;return!1}Sn(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;const n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}bn(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qA(r){var t,n;if(ge(r instanceof Ve||r instanceof He,20012),r instanceof Ve){if(r instanceof lA){const s=((n=(t=r.value.arrayValue)==null?void 0:t.values)==null?void 0:n.map(a=>Ve.create(r.field,"==",a)))||[];return He.create(s,"or")}return r}const e=r.filters.map(s=>qA(s));return He.create(e,r.op)}function KD(r){if(r.getFilters().length===0)return[];const e=kg(qA(r));return ge($A(e),7391),Pg(e)||Cg(e)?[e]:e.getFilters()}function Pg(r){return r instanceof Ve}function Cg(r){return r instanceof He&&P_(r)}function $A(r){return Pg(r)||Cg(r)||function(t){if(t instanceof He&&vg(t)){for(const n of t.getFilters())if(!Pg(n)&&!Cg(n))return!1;return!0}return!1}(r)}function kg(r){if(ge(r instanceof Ve||r instanceof He,34018),r instanceof Ve)return r;if(r.filters.length===1)return kg(r.filters[0]);const e=r.filters.map(n=>kg(n));let t=He.create(e,r.op);return t=af(t),$A(t)?t:(ge(t instanceof He,64498),ge(fl(t),40251),ge(t.filters.length>1,57927),t.filters.reduce((n,s)=>F_(n,s)))}function F_(r,e){let t;return ge(r instanceof Ve||r instanceof He,38388),ge(e instanceof Ve||e instanceof He,25473),t=r instanceof Ve?e instanceof Ve?function(s,a){return He.create([s,a],"and")}(r,e):dE(r,e):e instanceof Ve?dE(e,r):function(s,a){if(ge(s.filters.length>0&&a.filters.length>0,48005),fl(s)&&fl(a))return sA(s,a.getFilters());const u=vg(s)?s:a,d=vg(s)?a:s,f=u.filters.map(m=>F_(m,d));return He.create(f,"or")}(r,e),af(t)}function dE(r,e){if(fl(e))return sA(e,r.getFilters());{const t=e.filters.map(n=>F_(r,n));return He.create(t,"or")}}function af(r){if(ge(r instanceof Ve||r instanceof He,11850),r instanceof Ve)return r;const e=r.getFilters();if(e.length===1)return af(e[0]);if(rA(r))return r;const t=e.map(s=>af(s)),n=[];return t.forEach(s=>{s instanceof Ve?n.push(s):s instanceof He&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:He.create(n,r.op)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QD{constructor(){this.Cn=new U_}addToCollectionParentIndex(e,t){return this.Cn.add(t),j.resolve()}getCollectionParents(e,t){return j.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return j.resolve()}deleteFieldIndex(e,t){return j.resolve()}deleteAllFieldIndexes(e){return j.resolve()}createTargetIndexes(e,t){return j.resolve()}getDocumentsMatchingTarget(e,t){return j.resolve(null)}getIndexType(e,t){return j.resolve(0)}getFieldIndexes(e,t){return j.resolve([])}getNextCollectionGroupToUpdate(e){return j.resolve(null)}getMinOffset(e,t){return j.resolve(Bn.min())}getMinOffsetFromCollectionGroup(e,t){return j.resolve(Bn.min())}updateCollectionGroup(e,t,n){return j.resolve()}updateIndexEntries(e,t){return j.resolve()}}class U_{constructor(){this.index={}}add(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Ke(De.comparator),a=!s.has(n);return this.index[t]=s.add(n),a}has(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Ke(De.comparator)).toArray()}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fE="IndexedDbIndexManager",Sd=new Uint8Array(0);class JD{constructor(e,t){this.databaseId=t,this.vn=new U_,this.Fn=new Ri(n=>ko(n),(n,s)=>Gc(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){const n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});const a={collectionId:n,parent:an(s)};return pE(e).put(a)}return j.resolve()}getCollectionParents(e,t){const n=[],s=IDBKeyRange.bound([t,""],[RS(t),""],!1,!0);return pE(e).J(s).next(a=>{for(const u of a){if(u.collectionId!==t)break;n.push(zr(u.parent))}return n})}addFieldIndex(e,t){const n=Uu(e),s=function(d){return{indexId:d.indexId,collectionGroup:d.collectionGroup,fields:d.fields.map(f=>[f.fieldPath.canonicalString(),f.kind])}}(t);delete s.indexId;const a=n.add(s);if(t.indexState){const u=Ba(e);return a.next(d=>{u.put(sE(d,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return a.next()}deleteFieldIndex(e,t){const n=Uu(e),s=Ba(e),a=ja(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>a.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const t=Uu(e),n=ja(e),s=Ba(e);return t.Z().next(()=>n.Z()).next(()=>s.Z())}createTargetIndexes(e,t){return j.forEach(this.Mn(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){const a=new hE(n).Dn();if(a!=null)return this.addFieldIndex(e,a)}}))}getDocumentsMatchingTarget(e,t){const n=ja(e);let s=!0;const a=new Map;return j.forEach(this.Mn(t),u=>this.xn(e,u).next(d=>{s&&(s=!!d),a.set(u,d)})).next(()=>{if(s){let u=Ce();const d=[];return j.forEach(a,(f,m)=>{Z(fE,`Using index ${function(re){return`id=${re.indexId}|cg=${re.collectionGroup}|f=${re.fields.map(he=>`${he.fieldPath}:${he.kind}`).join(",")}`}(f)} to execute ${ko(t)}`);const y=function(re,he){const Ae=hg(he);if(Ae===void 0)return null;for(const we of rf(re,Ae.fieldPath))switch(we.op){case"array-contains-any":return we.value.arrayValue.values||[];case"array-contains":return[we.value]}return null}(m,f),w=function(re,he){const Ae=new Map;for(const we of co(he))for(const b of rf(re,we.fieldPath))switch(b.op){case"==":case"in":Ae.set(we.fieldPath.canonicalString(),b.value);break;case"not-in":case"!=":return Ae.set(we.fieldPath.canonicalString(),b.value),Array.from(Ae.values())}return null}(m,f),E=function(re,he){const Ae=[];let we=!0;for(const b of co(he)){const S=b.kind===0?WI(re,b.fieldPath,re.startAt):GI(re,b.fieldPath,re.startAt);Ae.push(S.value),we&&(we=S.inclusive)}return new Es(Ae,we)}(m,f),R=function(re,he){const Ae=[];let we=!0;for(const b of co(he)){const S=b.kind===0?GI(re,b.fieldPath,re.endAt):WI(re,b.fieldPath,re.endAt);Ae.push(S.value),we&&(we=S.inclusive)}return new Es(Ae,we)}(m,f),M=this.On(f,m,E),V=this.On(f,m,R),F=this.Nn(f,m,w),Y=this.Bn(f.indexId,y,M,E.inclusive,V,R.inclusive,F);return j.forEach(Y,K=>n.Y(K,t.limit).next(re=>{re.forEach(he=>{const Ae=oe.fromSegments(he.documentKey);u.has(Ae)||(u=u.add(Ae),d.push(Ae))})}))}).next(()=>d)}return j.resolve(null)})}Mn(e){let t=this.Fn.get(e);return t||(e.filters.length===0?t=[e]:t=KD(He.create(e.filters,"and")).map(n=>Ig(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,t),t)}Bn(e,t,n,s,a,u,d){const f=(t!=null?t.length:1)*Math.max(n.length,a.length),m=f/(t!=null?t.length:1),y=[];for(let w=0;w<f;++w){const E=t?this.Ln(t[w/m]):Sd,R=this.kn(e,E,n[w%m],s),M=this.qn(e,E,a[w%m],u),V=d.map(F=>this.kn(e,E,F,!0));y.push(...this.createRange(R,M,V))}return y}kn(e,t,n,s){const a=new go(e,oe.empty(),t,n);return s?a:a.An()}qn(e,t,n,s){const a=new go(e,oe.empty(),t,n);return s?a.An():a}xn(e,t){const n=new hE(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(a=>{let u=null;for(const d of a)n.yn(d)&&(!u||d.fields.length>u.fields.length)&&(u=d);return u})}getIndexType(e,t){let n=2;const s=this.Mn(t);return j.forEach(s,a=>this.xn(e,a).next(u=>{u?n!==0&&u.fields.length<function(f){let m=new Ke(lt.comparator),y=!1;for(const w of f.filters)for(const E of w.getFlattenedFilters())E.field.isKeyField()||(E.op==="array-contains"||E.op==="array-contains-any"?y=!0:m=m.add(E.field));for(const w of f.orderBy)w.field.isKeyField()||(m=m.add(w.field));return m.size+(y?1:0)}(a)&&(n=1):n=0})).next(()=>function(u){return u.limit!==null}(t)&&s.length>1&&n===2?1:n)}Qn(e,t){const n=new Fu;for(const s of co(e)){const a=t.data.field(s.fieldPath);if(a==null)return null;const u=n.Pn(s.kind);mo.Kt.Dt(a,u)}return n.un()}Ln(e){const t=new Fu;return mo.Kt.Dt(e,t.Pn(0)),t.un()}$n(e,t){const n=new Fu;return mo.Kt.Dt(Co(this.databaseId,t),n.Pn(function(a){const u=co(a);return u.length===0?0:u[u.length-1].kind}(e))),n.un()}Nn(e,t,n){if(n===null)return[];let s=[];s.push(new Fu);let a=0;for(const u of co(e)){const d=n[a++];for(const f of s)if(this.Un(t,u.fieldPath)&&Rc(d))s=this.Kn(s,u,d);else{const m=f.Pn(u.kind);mo.Kt.Dt(d,m)}}return this.Wn(s)}On(e,t,n){return this.Nn(e,t,n.position)}Wn(e){const t=[];for(let n=0;n<e.length;++n)t[n]=e[n].un();return t}Kn(e,t,n){const s=[...e],a=[];for(const u of n.arrayValue.values||[])for(const d of s){const f=new Fu;f.seed(d.un()),mo.Kt.Dt(u,f.Pn(t.kind)),a.push(f)}return a}Un(e,t){return!!e.filters.find(n=>n instanceof Ve&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){const n=Uu(e),s=Ba(e);return(t?n.J(fg,IDBKeyRange.bound(t,t)):n.J()).next(a=>{const u=[];return j.forEach(a,d=>s.get([d.indexId,this.uid]).next(f=>{u.push(function(y,w){const E=w?new vc(w.sequenceNumber,new Bn(Do(w.readTime),new oe(zr(w.documentKey)),w.largestBatchId)):vc.empty(),R=y.fields.map(([M,V])=>new Dd(lt.fromServerFormat(M),V));return new Xd(y.indexId,y.collectionGroup,R,E)}(d,f))})).next(()=>u)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{const a=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return a!==0?a:Pe(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){const s=Uu(e),a=Ba(e);return this.Gn(e).next(u=>s.J(fg,IDBKeyRange.bound(t,t)).next(d=>j.forEach(d,f=>a.put(sE(f.indexId,this.uid,u,n)))))}updateIndexEntries(e,t){const n=new Map;return j.forEach(t,(s,a)=>{const u=n.get(s.collectionGroup);return(u?j.resolve(u):this.getFieldIndexes(e,s.collectionGroup)).next(d=>(n.set(s.collectionGroup,d),j.forEach(d,f=>this.zn(e,s,f).next(m=>{const y=this.jn(a,f);return m.isEqual(y)?j.resolve():this.Jn(e,a,f,m,y)}))))})}Hn(e,t,n,s){return ja(e).put(s.Rn(this.uid,this.$n(n,t.key),t.key))}Yn(e,t,n,s){return ja(e).delete(s.Vn(this.uid,this.$n(n,t.key),t.key))}zn(e,t,n){const s=ja(e);let a=new Ke(ts);return s.ee({index:jS,range:IDBKeyRange.only([n.indexId,this.uid,Bd(this.$n(n,t))])},(u,d)=>{a=a.add(new go(n.indexId,t,cE(d.arrayValue),cE(d.directionalValue)))}).next(()=>a)}jn(e,t){let n=new Ke(ts);const s=this.Qn(t,e);if(s==null)return n;const a=hg(t);if(a!=null){const u=e.data.field(a.fieldPath);if(Rc(u))for(const d of u.arrayValue.values||[])n=n.add(new go(t.indexId,e.key,this.Ln(d),s))}else n=n.add(new go(t.indexId,e.key,Sd,s));return n}Jn(e,t,n,s,a){Z(fE,"Updating index entries for document '%s'",t.key);const u=[];return function(f,m,y,w,E){const R=f.getIterator(),M=m.getIterator();let V=Fa(R),F=Fa(M);for(;V||F;){let Y=!1,K=!1;if(V&&F){const re=y(V,F);re<0?K=!0:re>0&&(Y=!0)}else V!=null?K=!0:Y=!0;Y?(w(F),F=Fa(M)):K?(E(V),V=Fa(R)):(V=Fa(R),F=Fa(M))}}(s,a,ts,d=>{u.push(this.Hn(e,t,n,d))},d=>{u.push(this.Yn(e,t,n,d))}),j.waitFor(u)}Gn(e){let t=1;return Ba(e).ee({index:US,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,a)=>{a.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((u,d)=>ts(u,d)).filter((u,d,f)=>!d||ts(u,f[d-1])!==0);const s=[];s.push(e);for(const u of n){const d=ts(u,e),f=ts(u,t);if(d===0)s[0]=e.An();else if(d>0&&f<0)s.push(u),s.push(u.An());else if(f>0)break}s.push(t);const a=[];for(let u=0;u<s.length;u+=2){if(this.Zn(s[u],s[u+1]))return[];const d=s[u].Vn(this.uid,Sd,oe.empty()),f=s[u+1].Vn(this.uid,Sd,oe.empty());a.push(IDBKeyRange.bound(d,f))}return a}Zn(e,t){return ts(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(mE)}getMinOffset(e,t){return j.mapArray(this.Mn(t),n=>this.xn(e,n).next(s=>s||de(44426))).next(mE)}}function pE(r){return Lt(r,Tc)}function ja(r){return Lt(r,oc)}function Uu(r){return Lt(r,E_)}function Ba(r){return Lt(r,sc)}function mE(r){ge(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){const s=r[n].indexState.offset;v_(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new Bn(e.readTime,e.documentKey,t)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gE={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},WA=41943040;class sn{static withCacheSize(e){return new sn(e,sn.DEFAULT_COLLECTION_PERCENTILE,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GA(r,e,t){const n=r.store(_r),s=r.store(al),a=[],u=IDBKeyRange.only(t.batchId);let d=0;const f=n.ee({range:u},(y,w,E)=>(d++,E.delete()));a.push(f.next(()=>{ge(d===1,47070,{batchId:t.batchId})}));const m=[];for(const y of t.mutations){const w=LS(e,y.key.path,t.batchId);a.push(s.delete(w)),m.push(y.key)}return j.waitFor(a).next(()=>m)}function lf(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw de(14731);e=r.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */sn.DEFAULT_COLLECTION_PERCENTILE=10,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,sn.DEFAULT=new sn(WA,sn.DEFAULT_COLLECTION_PERCENTILE,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),sn.DISABLED=new sn(-1,0,0);class jf{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.Xn={}}static wt(e,t,n,s){ge(e.uid!=="",64387);const a=e.isAuthenticated()?e.uid:"";return new jf(a,t,n,s)}checkEmpty(e){let t=!0;const n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return ns(e).ee({index:vo,range:n},(s,a,u)=>{t=!1,u.done()}).next(()=>t)}addMutationBatch(e,t,n,s){const a=Ha(e),u=ns(e);return u.add({}).next(d=>{ge(typeof d=="number",49019);const f=new b_(d,t,n,s),m=function(R,M,V){const F=V.baseMutations.map(K=>kc(R.yt,K)),Y=V.mutations.map(K=>kc(R.yt,K));return{userId:M,batchId:V.batchId,localWriteTimeMs:V.localWriteTime.toMillis(),baseMutations:F,mutations:Y}}(this.serializer,this.userId,f),y=[];let w=new Ke((E,R)=>Pe(E.canonicalString(),R.canonicalString()));for(const E of s){const R=LS(this.userId,E.key.path,d);w=w.add(E.key.path.popLast()),y.push(u.put(m)),y.push(a.put(R,Nb))}return w.forEach(E=>{y.push(this.indexManager.addToCollectionParentIndex(e,E))}),e.addOnCommittedListener(()=>{this.Xn[d]=f.keys()}),j.waitFor(y).next(()=>f)})}lookupMutationBatch(e,t){return ns(e).get(t).next(n=>n?(ge(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),po(this.serializer,n)):null)}er(e,t){return this.Xn[t]?j.resolve(this.Xn[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){const s=n.keys();return this.Xn[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){const n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]);let a=null;return ns(e).ee({index:vo,range:s},(u,d,f)=>{d.userId===this.userId&&(ge(d.batchId>=n,47524,{tr:n}),a=po(this.serializer,d)),f.done()}).next(()=>a)}getHighestUnacknowledgedBatchId(e){const t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let n=ds;return ns(e).ee({index:vo,range:t,reverse:!0},(s,a,u)=>{n=a.batchId,u.done()}).next(()=>n)}getAllMutationBatches(e){const t=IDBKeyRange.bound([this.userId,ds],[this.userId,Number.POSITIVE_INFINITY]);return ns(e).J(vo,t).next(n=>n.map(s=>po(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){const n=Vd(this.userId,t.path),s=IDBKeyRange.lowerBound(n),a=[];return Ha(e).ee({range:s},(u,d,f)=>{const[m,y,w]=u,E=zr(y);if(m===this.userId&&t.path.isEqual(E))return ns(e).get(w).next(R=>{if(!R)throw de(61480,{nr:u,batchId:w});ge(R.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:R.userId,batchId:w}),a.push(po(this.serializer,R))});f.done()}).next(()=>a)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Ke(Pe);const s=[];return t.forEach(a=>{const u=Vd(this.userId,a.path),d=IDBKeyRange.lowerBound(u),f=Ha(e).ee({range:d},(m,y,w)=>{const[E,R,M]=m,V=zr(R);E===this.userId&&a.path.isEqual(V)?n=n.add(M):w.done()});s.push(f)}),j.waitFor(s).next(()=>this.rr(e,n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,s=n.length+1,a=Vd(this.userId,n),u=IDBKeyRange.lowerBound(a);let d=new Ke(Pe);return Ha(e).ee({range:u},(f,m,y)=>{const[w,E,R]=f,M=zr(E);w===this.userId&&n.isPrefixOf(M)?M.length===s&&(d=d.add(R)):y.done()}).next(()=>this.rr(e,d))}rr(e,t){const n=[],s=[];return t.forEach(a=>{s.push(ns(e).get(a).next(u=>{if(u===null)throw de(35274,{batchId:a});ge(u.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:u.userId,batchId:a}),n.push(po(this.serializer,u))}))}),j.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return GA(e.le,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.ir(t.batchId)}),j.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return j.resolve();const n=IDBKeyRange.lowerBound(function(u){return[u]}(this.userId)),s=[];return Ha(e).ee({range:n},(a,u,d)=>{if(a[0]===this.userId){const f=zr(a[1]);s.push(f)}else d.done()}).next(()=>{ge(s.length===0,56720,{sr:s.map(a=>a.canonicalString())})})})}containsKey(e,t){return HA(e,this.userId,t)}_r(e){return KA(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:ds,lastStreamToken:""})}}function HA(r,e,t){const n=Vd(e,t.path),s=n[1],a=IDBKeyRange.lowerBound(n);let u=!1;return Ha(r).ee({range:a,X:!0},(d,f,m)=>{const[y,w,E]=d;y===e&&w===s&&(u=!0),m.done()}).next(()=>u)}function ns(r){return Lt(r,_r)}function Ha(r){return Lt(r,al)}function KA(r){return Lt(r,Ic)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vo{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Vo(0)}static cr(){return new Vo(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YD{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.lr(e).next(t=>{const n=new Vo(t.highestTargetId);return t.highestTargetId=n.next(),this.hr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(t=>ve.fromTimestamp(new We(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.lr(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.hr(e,s)))}addTargetData(e,t){return this.Pr(e,t).next(()=>this.lr(e).next(n=>(n.targetCount+=1,this.Tr(t,n),this.hr(e,n))))}updateTargetData(e,t){return this.Pr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>za(e).delete(t.targetId)).next(()=>this.lr(e)).next(n=>(ge(n.targetCount>0,8065),n.targetCount-=1,this.hr(e,n)))}removeTargets(e,t,n){let s=0;const a=[];return za(e).ee((u,d)=>{const f=Qu(d);f.sequenceNumber<=t&&n.get(f.targetId)===null&&(s++,a.push(this.removeTargetData(e,f)))}).next(()=>j.waitFor(a)).next(()=>s)}forEachTarget(e,t){return za(e).ee((n,s)=>{const a=Qu(s);t(a)})}lr(e){return _E(e).get(tf).next(t=>(ge(t!==null,2888),t))}hr(e,t){return _E(e).put(tf,t)}Pr(e,t){return za(e).put(zA(this.serializer,t))}Tr(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.lr(e).next(t=>t.targetCount)}getTargetData(e,t){const n=ko(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]);let a=null;return za(e).ee({range:s,index:FS},(u,d,f)=>{const m=Qu(d);Gc(t,m.target)&&(a=m,f.done())}).next(()=>a)}addMatchingKeys(e,t,n){const s=[],a=ss(e);return t.forEach(u=>{const d=an(u.path);s.push(a.put({targetId:n,path:d})),s.push(this.referenceDelegate.addReference(e,n,u))}),j.waitFor(s)}removeMatchingKeys(e,t,n){const s=ss(e);return j.forEach(t,a=>{const u=an(a.path);return j.waitFor([s.delete([n,u]),this.referenceDelegate.removeReference(e,n,a)])})}removeMatchingKeysForTargetId(e,t){const n=ss(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){const n=IDBKeyRange.bound([t],[t+1],!1,!0),s=ss(e);let a=Ce();return s.ee({range:n,X:!0},(u,d,f)=>{const m=zr(u[1]),y=new oe(m);a=a.add(y)}).next(()=>a)}containsKey(e,t){const n=an(t.path),s=IDBKeyRange.bound([n],[RS(n)],!1,!0);let a=0;return ss(e).ee({index:I_,X:!0,range:s},([u,d],f,m)=>{u!==0&&(a++,m.done())}).next(()=>a>0)}At(e,t){return za(e).get(t).next(n=>n?Qu(n):null)}}function za(r){return Lt(r,ll)}function _E(r){return Lt(r,So)}function ss(r){return Lt(r,ul)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yE="LruGarbageCollector",XD=1048576;function vE([r,e],[t,n]){const s=Pe(r,t);return s===0?Pe(e,n):s}class ZD{constructor(e){this.Ir=e,this.buffer=new Ke(vE),this.Er=0}dr(){return++this.Er}Ar(e){const t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{const n=this.buffer.last();vE(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}}class QA{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){Z(yE,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Ns(t)?Z(yE,"Ignoring IndexedDB error during garbage collection: ",t):await ks(t)}await this.Vr(3e5)})}}class eV{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return j.resolve(Pn.ce);const n=new ZD(t);return this.mr.forEachTarget(e,s=>n.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>n.Ar(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.mr.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Z("LruGarbageCollector","Garbage collection skipped; disabled"),j.resolve(gE)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(Z("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),gE):this.yr(e,t))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let n,s,a,u,d,f,m;const y=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(w=>(w>this.params.maximumSequenceNumbersToCollect?(Z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${w}`),s=this.params.maximumSequenceNumbersToCollect):s=w,u=Date.now(),this.nthSequenceNumber(e,s))).next(w=>(n=w,d=Date.now(),this.removeTargets(e,n,t))).next(w=>(a=w,f=Date.now(),this.removeOrphanedDocuments(e,n))).next(w=>(m=Date.now(),qa()<=be.DEBUG&&Z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${u-y}ms
	Determined least recently used ${s} in `+(d-u)+`ms
	Removed ${a} targets in `+(f-d)+`ms
	Removed ${w} documents in `+(m-f)+`ms
Total Duration: ${m-y}ms`),j.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:a,documentsRemoved:w})))}}function JA(r,e){return new eV(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tV{constructor(e,t){this.db=e,this.garbageCollector=JA(this,t)}gr(e){const t=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}wr(e){let t=0;return this.pr(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}pr(e,t){return this.Sr(e,(n,s)=>t(s))}addReference(e,t,n){return Ad(e,n)}removeReference(e,t,n){return Ad(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Ad(e,t)}br(e,t){return function(s,a){let u=!1;return KA(s).te(d=>HA(s,d,a).next(f=>(f&&(u=!0),j.resolve(!f)))).next(()=>u)}(e,t)}removeOrphanedDocuments(e,t){const n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let a=0;return this.Sr(e,(u,d)=>{if(d<=t){const f=this.br(e,u).next(m=>{if(!m)return a++,n.getEntry(e,u).next(()=>(n.removeEntry(u,ve.min()),ss(e).delete(function(w){return[0,an(w.path)]}(u))))});s.push(f)}}).next(()=>j.waitFor(s)).next(()=>n.apply(e)).next(()=>a)}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Ad(e,t)}Sr(e,t){const n=ss(e);let s,a=Pn.ce;return n.ee({index:I_},([u,d],{path:f,sequenceNumber:m})=>{u===0?(a!==Pn.ce&&t(new oe(zr(s)),a),a=m,s=f):a=Pn.ce}).next(()=>{a!==Pn.ce&&t(new oe(zr(s)),a)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Ad(r,e){return ss(r).put(function(n,s){return{targetId:0,path:an(n.path),sequenceNumber:s}}(e,r.currentSequenceNumber))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YA{constructor(){this.changes=new Ri(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,nt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const n=this.changes.get(t);return n!==void 0?j.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nV{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return lo(e).put(n)}removeEntry(e,t,n){return lo(e).delete(function(a,u){const d=a.path.toArray();return[d.slice(0,d.length-2),d[d.length-2],of(u),d[d.length-1]]}(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.Dr(e,n)))}getEntry(e,t){let n=nt.newInvalidDocument(t);return lo(e).ee({index:Od,range:IDBKeyRange.only(ju(t))},(s,a)=>{n=this.Cr(t,a)}).next(()=>n)}vr(e,t){let n={size:0,document:nt.newInvalidDocument(t)};return lo(e).ee({index:Od,range:IDBKeyRange.only(ju(t))},(s,a)=>{n={document:this.Cr(t,a),size:lf(a)}}).next(()=>n)}getEntries(e,t){let n=kn();return this.Fr(e,t,(s,a)=>{const u=this.Cr(s,a);n=n.insert(s,u)}).next(()=>n)}Mr(e,t){let n=kn(),s=new Ze(oe.comparator);return this.Fr(e,t,(a,u)=>{const d=this.Cr(a,u);n=n.insert(a,d),s=s.insert(a,lf(u))}).next(()=>({documents:n,Or:s}))}Fr(e,t,n){if(t.isEmpty())return j.resolve();let s=new Ke(EE);t.forEach(f=>s=s.add(f));const a=IDBKeyRange.bound(ju(s.first()),ju(s.last())),u=s.getIterator();let d=u.getNext();return lo(e).ee({index:Od,range:a},(f,m,y)=>{const w=oe.fromSegments([...m.prefixPath,m.collectionGroup,m.documentId]);for(;d&&EE(d,w)<0;)n(d,null),d=u.getNext();d&&d.isEqual(w)&&(n(d,m),d=u.hasNext()?u.getNext():null),d?y.j(ju(d)):y.done()}).next(()=>{for(;d;)n(d,null),d=u.hasNext()?u.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,a){const u=t.path,d=[u.popLast().toArray(),u.lastSegment(),of(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],f=[u.popLast().toArray(),u.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return lo(e).J(IDBKeyRange.bound(d,f,!0)).next(m=>{a==null||a.incrementDocumentReadCount(m.length);let y=kn();for(const w of m){const E=this.Cr(oe.fromSegments(w.prefixPath.concat(w.collectionGroup,w.documentId)),w);E.isFoundDocument()&&(Kc(t,E)||s.has(E.key))&&(y=y.insert(E.key,E))}return y})}getAllFromCollectionGroup(e,t,n,s){let a=kn();const u=IE(t,n),d=IE(t,Bn.max());return lo(e).ee({index:MS,range:IDBKeyRange.bound(u,d,!0)},(f,m,y)=>{const w=this.Cr(oe.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);a=a.insert(w.key,w),a.size===s&&y.done()}).next(()=>a)}newChangeBuffer(e){return new rV(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return wE(e).get(dg).next(t=>(ge(!!t,20021),t))}Dr(e,t){return wE(e).put(dg,t)}Cr(e,t){if(t){const n=BD(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(ve.min())))return n}return nt.newInvalidDocument(e)}}function XA(r){return new nV(r)}class rV extends YA{constructor(e,t){super(),this.Nr=e,this.trackRemovals=t,this.Br=new Ri(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){const t=[];let n=0,s=new Ke((a,u)=>Pe(a.canonicalString(),u.canonicalString()));return this.changes.forEach((a,u)=>{const d=this.Br.get(a);if(t.push(this.Nr.removeEntry(e,a,d.readTime)),u.isValidDocument()){const f=rE(this.Nr.serializer,u);s=s.add(a.path.popLast());const m=lf(f);n+=m-d.size,t.push(this.Nr.addEntry(e,a,f))}else if(n-=d.size,this.trackRemovals){const f=rE(this.Nr.serializer,u.convertToNoDocument(ve.min()));t.push(this.Nr.addEntry(e,a,f))}}),s.forEach(a=>{t.push(this.Nr.indexManager.addToCollectionParentIndex(e,a))}),t.push(this.Nr.updateMetadata(e,n)),j.waitFor(t)}getFromCache(e,t){return this.Nr.vr(e,t).next(n=>(this.Br.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.Nr.Mr(e,t).next(({documents:n,Or:s})=>(s.forEach((a,u)=>{this.Br.set(a,{size:u,readTime:n.get(a).readTime})}),n))}}function wE(r){return Lt(r,Ec)}function lo(r){return Lt(r,ef)}function ju(r){const e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function IE(r,e){const t=e.documentKey.path.toArray();return[r,of(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function EE(r,e){const t=r.path.toArray(),n=e.path.toArray();let s=0;for(let a=0;a<t.length-2&&a<n.length-2;++a)if(s=Pe(t[a],n[a]),s)return s;return s=Pe(t.length,n.length),s||(s=Pe(t[t.length-2],n[n.length-2]),s||Pe(t[t.length-1],n[n.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iV{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZA{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&uc(n.mutation,s,Cn.empty(),We.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Ce()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Ce()){const s=qr();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(a=>{let u=Hu();return a.forEach((d,f)=>{u=u.insert(d,f.overlayedDocument)}),u}))}getOverlayedDocuments(e,t){const n=qr();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Ce()))}populateOverlays(e,t,n){const s=[];return n.forEach(a=>{t.has(a)||s.push(a)}),this.documentOverlayCache.getOverlays(e,s).next(a=>{a.forEach((u,d)=>{t.set(u,d)})})}computeViews(e,t,n,s){let a=kn();const u=lc(),d=function(){return lc()}();return t.forEach((f,m)=>{const y=n.get(m.key);s.has(m.key)&&(y===void 0||y.mutation instanceof Pi)?a=a.insert(m.key,m):y!==void 0?(u.set(m.key,y.mutation.getFieldMask()),uc(y.mutation,m,y.mutation.getFieldMask(),We.now())):u.set(m.key,Cn.empty())}),this.recalculateAndSaveOverlays(e,a).next(f=>(f.forEach((m,y)=>u.set(m,y)),t.forEach((m,y)=>d.set(m,new iV(y,u.get(m)??null))),d))}recalculateAndSaveOverlays(e,t){const n=lc();let s=new Ze((u,d)=>u-d),a=Ce();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(u=>{for(const d of u)d.keys().forEach(f=>{const m=t.get(f);if(m===null)return;let y=n.get(f)||Cn.empty();y=d.applyToLocalView(m,y),n.set(f,y);const w=(s.get(d.batchId)||Ce()).add(f);s=s.insert(d.batchId,w)})}).next(()=>{const u=[],d=s.getReverseIterator();for(;d.hasNext();){const f=d.getNext(),m=f.key,y=f.value,w=mA();y.forEach(E=>{if(!a.has(E)){const R=EA(t.get(E),n.get(E));R!==null&&w.set(E,R),a=a.add(E)}}),u.push(this.documentOverlayCache.saveOverlays(e,m,w))}return j.waitFor(u)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return function(u){return oe.isDocumentKey(u.path)&&u.collectionGroup===null&&u.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):C_(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(a=>{const u=s-a.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-a.size):j.resolve(qr());let d=ol,f=a;return u.next(m=>j.forEach(m,(y,w)=>(d<w.largestBatchId&&(d=w.largestBatchId),a.get(y)?j.resolve():this.remoteDocumentCache.getEntry(e,y).next(E=>{f=f.insert(y,E)}))).next(()=>this.populateOverlays(e,m,a)).next(()=>this.computeViews(e,f,m,Ce())).next(y=>({batchId:d,changes:pA(y)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new oe(t)).next(n=>{let s=Hu();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){const a=t.collectionGroup;let u=Hu();return this.indexManager.getCollectionParents(e,a).next(d=>j.forEach(d,f=>{const m=function(w,E){return new Ai(E,null,w.explicitOrderBy.slice(),w.filters.slice(),w.limit,w.limitType,w.startAt,w.endAt)}(t,f.child(a));return this.getDocumentsMatchingCollectionQuery(e,m,n,s).next(y=>{y.forEach((w,E)=>{u=u.insert(w,E)})})}).next(()=>u))}getDocumentsMatchingCollectionQuery(e,t,n,s){let a;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(u=>(a=u,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,a,s))).next(u=>{a.forEach((f,m)=>{const y=m.getKey();u.get(y)===null&&(u=u.insert(y,nt.newInvalidDocument(y)))});let d=Hu();return u.forEach((f,m)=>{const y=a.get(f);y!==void 0&&uc(y.mutation,m,Cn.empty(),We.now()),Kc(t,m)&&(d=d.insert(f,m))}),d})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sV{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return j.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,function(s){return{id:s.id,version:s.version,createTime:It(s.createTime)}}(t)),j.resolve()}getNamedQuery(e,t){return j.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,function(s){return{name:s.name,query:M_(s.bundledQuery),readTime:It(s.readTime)}}(t)),j.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oV{constructor(){this.overlays=new Ze(oe.comparator),this.qr=new Map}getOverlay(e,t){return j.resolve(this.overlays.get(t))}getOverlays(e,t){const n=qr();return j.forEach(t,s=>this.getOverlay(e,s).next(a=>{a!==null&&n.set(s,a)})).next(()=>n)}saveOverlays(e,t,n){return n.forEach((s,a)=>{this.St(e,t,a)}),j.resolve()}removeOverlaysForBatchId(e,t,n){const s=this.qr.get(n);return s!==void 0&&(s.forEach(a=>this.overlays=this.overlays.remove(a)),this.qr.delete(n)),j.resolve()}getOverlaysForCollection(e,t,n){const s=qr(),a=t.length+1,u=new oe(t.child("")),d=this.overlays.getIteratorFrom(u);for(;d.hasNext();){const f=d.getNext().value,m=f.getKey();if(!t.isPrefixOf(m.path))break;m.path.length===a&&f.largestBatchId>n&&s.set(f.getKey(),f)}return j.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let a=new Ze((m,y)=>m-y);const u=this.overlays.getIterator();for(;u.hasNext();){const m=u.getNext().value;if(m.getKey().getCollectionGroup()===t&&m.largestBatchId>n){let y=a.get(m.largestBatchId);y===null&&(y=qr(),a=a.insert(m.largestBatchId,y)),y.set(m.getKey(),m)}}const d=qr(),f=a.getIterator();for(;f.hasNext()&&(f.getNext().value.forEach((m,y)=>d.set(m,y)),!(d.size()>=s)););return j.resolve(d)}St(e,t,n){const s=this.overlays.get(n.key);if(s!==null){const u=this.qr.get(s.largestBatchId).delete(n.key);this.qr.set(s.largestBatchId,u)}this.overlays=this.overlays.insert(n.key,new V_(t,n));let a=this.qr.get(t);a===void 0&&(a=Ce(),this.qr.set(t,a)),this.qr.set(t,a.add(n.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aV{constructor(){this.sessionToken=mt.EMPTY_BYTE_STRING}getSessionToken(e){return j.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,j.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j_{constructor(){this.Qr=new Ke(Bt.$r),this.Ur=new Ke(Bt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){const n=new Bt(e,t);this.Qr=this.Qr.add(n),this.Ur=this.Ur.add(n)}Wr(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Gr(new Bt(e,t))}zr(e,t){e.forEach(n=>this.removeReference(n,t))}jr(e){const t=new oe(new De([])),n=new Bt(t,e),s=new Bt(t,e+1),a=[];return this.Ur.forEachInRange([n,s],u=>{this.Gr(u),a.push(u.key)}),a}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const t=new oe(new De([])),n=new Bt(t,e),s=new Bt(t,e+1);let a=Ce();return this.Ur.forEachInRange([n,s],u=>{a=a.add(u.key)}),a}containsKey(e){const t=new Bt(e,0),n=this.Qr.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}}class Bt{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return oe.comparator(e.key,t.key)||Pe(e.Yr,t.Yr)}static Kr(e,t){return Pe(e.Yr,t.Yr)||oe.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lV{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new Ke(Bt.$r)}checkEmpty(e){return j.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){const a=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const u=new b_(a,t,n,s);this.mutationQueue.push(u);for(const d of s)this.Zr=this.Zr.add(new Bt(d.key,a)),this.indexManager.addToCollectionParentIndex(e,d.key.path.popLast());return j.resolve(u)}lookupMutationBatch(e,t){return j.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){const n=t+1,s=this.ei(n),a=s<0?0:s;return j.resolve(this.mutationQueue.length>a?this.mutationQueue[a]:null)}getHighestUnacknowledgedBatchId(){return j.resolve(this.mutationQueue.length===0?ds:this.tr-1)}getAllMutationBatches(e){return j.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const n=new Bt(t,0),s=new Bt(t,Number.POSITIVE_INFINITY),a=[];return this.Zr.forEachInRange([n,s],u=>{const d=this.Xr(u.Yr);a.push(d)}),j.resolve(a)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Ke(Pe);return t.forEach(s=>{const a=new Bt(s,0),u=new Bt(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([a,u],d=>{n=n.add(d.Yr)})}),j.resolve(this.ti(n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,s=n.length+1;let a=n;oe.isDocumentKey(a)||(a=a.child(""));const u=new Bt(new oe(a),0);let d=new Ke(Pe);return this.Zr.forEachWhile(f=>{const m=f.key.path;return!!n.isPrefixOf(m)&&(m.length===s&&(d=d.add(f.Yr)),!0)},u),j.resolve(this.ti(d))}ti(e){const t=[];return e.forEach(n=>{const s=this.Xr(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){ge(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Zr;return j.forEach(t.mutations,s=>{const a=new Bt(s.key,t.batchId);return n=n.delete(a),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=n})}ir(e){}containsKey(e,t){const n=new Bt(t,0),s=this.Zr.firstAfterOrEqual(n);return j.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,j.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uV{constructor(e){this.ri=e,this.docs=function(){return new Ze(oe.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const n=t.key,s=this.docs.get(n),a=s?s.size:0,u=this.ri(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:u}),this.size+=u-a,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const n=this.docs.get(t);return j.resolve(n?n.document.mutableCopy():nt.newInvalidDocument(t))}getEntries(e,t){let n=kn();return t.forEach(s=>{const a=this.docs.get(s);n=n.insert(s,a?a.document.mutableCopy():nt.newInvalidDocument(s))}),j.resolve(n)}getDocumentsMatchingQuery(e,t,n,s){let a=kn();const u=t.path,d=new oe(u.child("__id-9223372036854775808__")),f=this.docs.getIteratorFrom(d);for(;f.hasNext();){const{key:m,value:{document:y}}=f.getNext();if(!u.isPrefixOf(m.path))break;m.path.length>u.length+1||v_(xS(y),n)<=0||(s.has(y.key)||Kc(t,y))&&(a=a.insert(y.key,y.mutableCopy()))}return j.resolve(a)}getAllFromCollectionGroup(e,t,n,s){de(9500)}ii(e,t){return j.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new cV(this)}getSize(e){return j.resolve(this.size)}}class cV extends YA{constructor(e){super(),this.Nr=e}applyChanges(e){const t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(n)}),j.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hV{constructor(e){this.persistence=e,this.si=new Ri(t=>ko(t),Gc),this.lastRemoteSnapshotVersion=ve.min(),this.highestTargetId=0,this.oi=0,this._i=new j_,this.targetCount=0,this.ai=Vo.ur()}forEachTarget(e,t){return this.si.forEach((n,s)=>t(s)),j.resolve()}getLastRemoteSnapshotVersion(e){return j.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return j.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),j.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.oi&&(this.oi=t),j.resolve()}Pr(e){this.si.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.ai=new Vo(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,j.resolve()}updateTargetData(e,t){return this.Pr(t),j.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,j.resolve()}removeTargets(e,t,n){let s=0;const a=[];return this.si.forEach((u,d)=>{d.sequenceNumber<=t&&n.get(d.targetId)===null&&(this.si.delete(u),a.push(this.removeMatchingKeysForTargetId(e,d.targetId)),s++)}),j.waitFor(a).next(()=>s)}getTargetCount(e){return j.resolve(this.targetCount)}getTargetData(e,t){const n=this.si.get(t)||null;return j.resolve(n)}addMatchingKeys(e,t,n){return this._i.Wr(t,n),j.resolve()}removeMatchingKeys(e,t,n){this._i.zr(t,n);const s=this.persistence.referenceDelegate,a=[];return s&&t.forEach(u=>{a.push(s.markPotentiallyOrphaned(e,u))}),j.waitFor(a)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),j.resolve()}getMatchingKeysForTargetId(e,t){const n=this._i.Hr(t);return j.resolve(n)}containsKey(e,t){return j.resolve(this._i.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class B_{constructor(e,t){this.ui={},this.overlays={},this.ci=new Pn(0),this.li=!1,this.li=!0,this.hi=new aV,this.referenceDelegate=e(this),this.Pi=new hV(this),this.indexManager=new QD,this.remoteDocumentCache=function(s){return new uV(s)}(n=>this.referenceDelegate.Ti(n)),this.serializer=new BA(t),this.Ii=new sV(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new oV,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.ui[e.toKey()];return n||(n=new lV(t,this.referenceDelegate),this.ui[e.toKey()]=n),n}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,n){Z("MemoryPersistence","Starting transaction:",e);const s=new dV(this.ci.next());return this.referenceDelegate.Ei(),n(s).next(a=>this.referenceDelegate.di(s).next(()=>a)).toPromise().then(a=>(s.raiseOnCommittedEvent(),a))}Ai(e,t){return j.or(Object.values(this.ui).map(n=>()=>n.containsKey(e,t)))}}class dV extends DS{constructor(e){super(),this.currentSequenceNumber=e}}class Bf{constructor(e){this.persistence=e,this.Ri=new j_,this.Vi=null}static mi(e){return new Bf(e)}get fi(){if(this.Vi)return this.Vi;throw de(60996)}addReference(e,t,n){return this.Ri.addReference(n,t),this.fi.delete(n.toString()),j.resolve()}removeReference(e,t,n){return this.Ri.removeReference(n,t),this.fi.add(n.toString()),j.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),j.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach(s=>this.fi.add(s.toString()));const n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(a=>this.fi.add(a.toString()))}).next(()=>n.removeTargetData(e,t))}Ei(){this.Vi=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return j.forEach(this.fi,n=>{const s=oe.fromPath(n);return this.gi(e,s).next(a=>{a||t.removeEntry(s,ve.min())})}).next(()=>(this.Vi=null,t.apply(e)))}updateLimboDocument(e,t){return this.gi(e,t).next(n=>{n?this.fi.delete(t.toString()):this.fi.add(t.toString())})}Ti(e){return 0}gi(e,t){return j.or([()=>j.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}}class uf{constructor(e,t){this.persistence=e,this.pi=new Ri(n=>an(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=JA(this,t)}static mi(e,t){return new uf(e,t)}Ei(){}di(e){return j.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){const t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}wr(e){let t=0;return this.pr(e,n=>{t++}).next(()=>t)}pr(e,t){return j.forEach(this.pi,(n,s)=>this.br(e,n,s).next(a=>a?j.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0;const s=this.persistence.getRemoteDocumentCache(),a=s.newChangeBuffer();return s.ii(e,u=>this.br(e,u,t).next(d=>{d||(n++,a.removeEntry(u,ve.min()))})).next(()=>a.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.pi.set(n,e.currentSequenceNumber),j.resolve()}removeReference(e,t,n){return this.pi.set(n,e.currentSequenceNumber),j.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Md(e.data.value)),t}br(e,t,n){return j.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const s=this.pi.get(t);return j.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fV{constructor(e){this.serializer=e}k(e,t,n,s){const a=new Nf("createOrUpgrade",t);n<1&&s>=1&&(function(f){f.createObjectStore(Wc)}(e),function(f){f.createObjectStore(Ic,{keyPath:kb}),f.createObjectStore(_r,{keyPath:DI,autoIncrement:!0}).createIndex(vo,VI,{unique:!0}),f.createObjectStore(al)}(e),TE(e),function(f){f.createObjectStore(ho)}(e));let u=j.resolve();return n<3&&s>=3&&(n!==0&&(function(f){f.deleteObjectStore(ul),f.deleteObjectStore(ll),f.deleteObjectStore(So)}(e),TE(e)),u=u.next(()=>function(f){const m=f.store(So),y={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ve.min().toTimestamp(),targetCount:0};return m.put(tf,y)}(a))),n<4&&s>=4&&(n!==0&&(u=u.next(()=>function(f,m){return m.store(_r).J().next(w=>{f.deleteObjectStore(_r),f.createObjectStore(_r,{keyPath:DI,autoIncrement:!0}).createIndex(vo,VI,{unique:!0});const E=m.store(_r),R=w.map(M=>E.put(M));return j.waitFor(R)})}(e,a))),u=u.next(()=>{(function(f){f.createObjectStore(cl,{keyPath:Fb})})(e)})),n<5&&s>=5&&(u=u.next(()=>this.yi(a))),n<6&&s>=6&&(u=u.next(()=>(function(f){f.createObjectStore(Ec)}(e),this.wi(a)))),n<7&&s>=7&&(u=u.next(()=>this.Si(a))),n<8&&s>=8&&(u=u.next(()=>this.bi(e,a))),n<9&&s>=9&&(u=u.next(()=>{(function(f){f.objectStoreNames.contains("remoteDocumentChanges")&&f.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(u=u.next(()=>this.Di(a))),n<11&&s>=11&&(u=u.next(()=>{(function(f){f.createObjectStore(xf,{keyPath:Ub})})(e),function(f){f.createObjectStore(bf,{keyPath:jb})}(e)})),n<12&&s>=12&&(u=u.next(()=>{(function(f){const m=f.createObjectStore(Df,{keyPath:Hb});m.createIndex(pg,Kb,{unique:!1}),m.createIndex(BS,Qb,{unique:!1})})(e)})),n<13&&s>=13&&(u=u.next(()=>function(f){const m=f.createObjectStore(ef,{keyPath:xb});m.createIndex(Od,bb),m.createIndex(MS,Db)}(e)).next(()=>this.Ci(e,a)).next(()=>e.deleteObjectStore(ho))),n<14&&s>=14&&(u=u.next(()=>this.Fi(e,a))),n<15&&s>=15&&(u=u.next(()=>function(f){f.createObjectStore(E_,{keyPath:Bb,autoIncrement:!0}).createIndex(fg,zb,{unique:!1}),f.createObjectStore(sc,{keyPath:qb}).createIndex(US,$b,{unique:!1}),f.createObjectStore(oc,{keyPath:Wb}).createIndex(jS,Gb,{unique:!1})}(e))),n<16&&s>=16&&(u=u.next(()=>{t.objectStore(sc).clear()}).next(()=>{t.objectStore(oc).clear()})),n<17&&s>=17&&(u=u.next(()=>{(function(f){f.createObjectStore(T_,{keyPath:Jb})})(e)})),n<18&&s>=18&&sT()&&(u=u.next(()=>{t.objectStore(sc).clear()}).next(()=>{t.objectStore(oc).clear()})),u}wi(e){let t=0;return e.store(ho).ee((n,s)=>{t+=lf(s)}).next(()=>{const n={byteSize:t};return e.store(Ec).put(dg,n)})}yi(e){const t=e.store(Ic),n=e.store(_r);return t.J().next(s=>j.forEach(s,a=>{const u=IDBKeyRange.bound([a.userId,ds],[a.userId,a.lastAcknowledgedBatchId]);return n.J(vo,u).next(d=>j.forEach(d,f=>{ge(f.userId===a.userId,18650,"Cannot process batch from unexpected user",{batchId:f.batchId});const m=po(this.serializer,f);return GA(e,a.userId,m).next(()=>{})}))}))}Si(e){const t=e.store(ul),n=e.store(ho);return e.store(So).get(tf).next(s=>{const a=[];return n.ee((u,d)=>{const f=new De(u),m=function(w){return[0,an(w)]}(f);a.push(t.get(m).next(y=>y?j.resolve():(w=>t.put({targetId:0,path:an(w),sequenceNumber:s.highestListenSequenceNumber}))(f)))}).next(()=>j.waitFor(a))})}bi(e,t){e.createObjectStore(Tc,{keyPath:Mb});const n=t.store(Tc),s=new U_,a=u=>{if(s.add(u)){const d=u.lastSegment(),f=u.popLast();return n.put({collectionId:d,parent:an(f)})}};return t.store(ho).ee({X:!0},(u,d)=>{const f=new De(u);return a(f.popLast())}).next(()=>t.store(al).ee({X:!0},([u,d,f],m)=>{const y=zr(d);return a(y.popLast())}))}Di(e){const t=e.store(ll);return t.ee((n,s)=>{const a=Qu(s),u=zA(this.serializer,a);return t.put(u)})}Ci(e,t){const n=t.store(ho),s=[];return n.ee((a,u)=>{const d=t.store(ef),f=function(w){return w.document?new oe(De.fromString(w.document.name).popFirst(5)):w.noDocument?oe.fromSegments(w.noDocument.path):w.unknownDocument?oe.fromSegments(w.unknownDocument.path):de(36783)}(u).path.toArray(),m={prefixPath:f.slice(0,f.length-2),collectionGroup:f[f.length-2],documentId:f[f.length-1],readTime:u.readTime||[0,0],unknownDocument:u.unknownDocument,noDocument:u.noDocument,document:u.document,hasCommittedMutations:!!u.hasCommittedMutations};s.push(d.put(m))}).next(()=>j.waitFor(s))}Fi(e,t){const n=t.store(_r),s=XA(this.serializer),a=new B_(Bf.mi,this.serializer.yt);return n.J().next(u=>{const d=new Map;return u.forEach(f=>{let m=d.get(f.userId)??Ce();po(this.serializer,f).keys().forEach(y=>m=m.add(y)),d.set(f.userId,m)}),j.forEach(d,(f,m)=>{const y=new zt(m),w=Uf.wt(this.serializer,y),E=a.getIndexManager(y),R=jf.wt(y,this.serializer,E,a.referenceDelegate);return new ZA(s,R,w,E).recalculateAndSaveOverlaysForDocumentKeys(new mg(t,Pn.ce),f).next()})})}}function TE(r){r.createObjectStore(ul,{keyPath:Ob}).createIndex(I_,Lb,{unique:!0}),r.createObjectStore(ll,{keyPath:"targetId"}).createIndex(FS,Vb,{unique:!0}),r.createObjectStore(So)}const rs="IndexedDbPersistence",Wm=18e5,Gm=5e3,Hm="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",eR="main";class z_{constructor(e,t,n,s,a,u,d,f,m,y,w=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Mi=a,this.window=u,this.document=d,this.xi=m,this.Oi=y,this.Ni=w,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=E=>Promise.resolve(),!z_.v())throw new J(W.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new tV(this,s),this.$i=t+eR,this.serializer=new BA(f),this.Ui=new Wr(this.$i,this.Ni,new fV(this.serializer)),this.hi=new qD,this.Pi=new YD(this.referenceDelegate,this.serializer),this.remoteDocumentCache=XA(this.serializer),this.Ii=new zD,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,y===!1&&wt(rs,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new J(W.FAILED_PRECONDITION,Hm);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new Pn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Rd(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(t=>{t||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(t=>this.isPrimary&&!t?this.Zi(e).next(()=>!1):!!t&&this.Xi(e).next(()=>!0))).catch(e=>{if(Ns(e))return Z(rs,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return Z(rs,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return Bu(e).get(Ma).next(t=>j.resolve(this.es(t)))}ts(e){return Rd(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,Wm)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{const n=Lt(t,cl);return n.J().next(s=>{const a=this.ss(s,Wm),u=s.filter(d=>a.indexOf(d)===-1);return j.forEach(u,d=>n.delete(d.clientId)).next(()=>u)})}).catch(()=>[]);if(this.Ki)for(const t of e)this.Ki.removeItem(this._s(t.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?j.resolve(!0):Bu(e).get(Ma).next(t=>{if(t!==null&&this.rs(t.leaseTimestampMs,Gm)&&!this.us(t.ownerId)){if(this.es(t)&&this.networkEnabled)return!0;if(!this.es(t)){if(!t.allowTabSynchronization)throw new J(W.FAILED_PRECONDITION,Hm);return!1}}return!(!this.networkEnabled||!this.inForeground)||Rd(e).J().next(n=>this.ss(n,Gm).find(s=>{if(this.clientId!==s.clientId){const a=!this.networkEnabled&&s.networkEnabled,u=!this.inForeground&&s.inForeground,d=this.networkEnabled===s.networkEnabled;if(a||u&&d)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&Z(rs,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[Wc,cl],e=>{const t=new mg(e,Pn.ce);return this.Zi(t).next(()=>this.ts(t))}),this.Ui.close(),this.Ps()}ss(e,t){return e.filter(n=>this.rs(n.updateTimeMs,t)&&!this.us(n.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>Rd(e).J().next(t=>this.ss(t,Wm).map(n=>n.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,t){return jf.wt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new JD(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return Uf.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,t,n){Z(rs,"Starting transaction:",e);const s=t==="readonly"?"readonly":"readwrite",a=function(f){return f===18?Zb:f===17?WS:f===16?Xb:f===15?S_:f===14?$S:f===13?qS:f===12?Yb:f===11?zS:void de(60245)}(this.Ni);let u;return this.Ui.runTransaction(e,s,a,d=>(u=new mg(d,this.ci?this.ci.next():Pn.ce),t==="readwrite-primary"?this.Hi(u).next(f=>!!f||this.Yi(u)).next(f=>{if(!f)throw wt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new J(W.FAILED_PRECONDITION,bS);return n(u)}).next(f=>this.Xi(u).next(()=>f)):this.Is(u).next(()=>n(u)))).then(d=>(u.raiseOnCommittedEvent(),d))}Is(e){return Bu(e).get(Ma).next(t=>{if(t!==null&&this.rs(t.leaseTimestampMs,Gm)&&!this.us(t.ownerId)&&!this.es(t)&&!(this.Oi||this.allowTabSynchronization&&t.allowTabSynchronization))throw new J(W.FAILED_PRECONDITION,Hm)})}Xi(e){const t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Bu(e).put(Ma,t)}static v(){return Wr.v()}Zi(e){const t=Bu(e);return t.get(Ma).next(n=>this.es(n)?(Z(rs,"Releasing primary lease."),t.delete(Ma)):j.resolve())}rs(e,t){const n=Date.now();return!(e<n-t)&&(!(e>n)||(wt(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const t=/(?:Version|Mobile)\/1[456]/;iT()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var t;try{const n=((t=this.Ki)==null?void 0:t.getItem(this._s(e)))!==null;return Z(rs,`Client '${e}' ${n?"is":"is not"} zombied in LocalStorage`),n}catch(n){return wt(rs,"Failed to get zombied client id.",n),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){wt("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function Bu(r){return Lt(r,Wc)}function Rd(r){return Lt(r,cl)}function q_(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $_{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Es=n,this.ds=s}static As(e,t){let n=Ce(),s=Ce();for(const a of t.docChanges)switch(a.type){case 0:n=n.add(a.doc.key);break;case 1:s=s.add(a.doc.key)}return new $_(e,t.fromCache,n,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pV{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tR{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return iT()?8:VS(dt())>0?6:4}()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,n,s){const a={result:null};return this.ys(e,t).next(u=>{a.result=u}).next(()=>{if(!a.result)return this.ws(e,t,s,n).next(u=>{a.result=u})}).next(()=>{if(a.result)return;const u=new pV;return this.Ss(e,t,u).next(d=>{if(a.result=d,this.Vs)return this.bs(e,t,u,d.size)})}).next(()=>a.result)}bs(e,t,n,s){return n.documentReadCount<this.fs?(qa()<=be.DEBUG&&Z("QueryEngine","SDK will not create cache indexes for query:",$a(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),j.resolve()):(qa()<=be.DEBUG&&Z("QueryEngine","Query:",$a(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.gs*s?(qa()<=be.DEBUG&&Z("QueryEngine","The SDK decides to create cache indexes for query:",$a(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,gn(t))):j.resolve())}ys(e,t){if(HI(t))return j.resolve(null);let n=gn(t);return this.indexManager.getIndexType(e,n).next(s=>s===0?null:(t.limit!==null&&s===1&&(t=sf(t,null,"F"),n=gn(t)),this.indexManager.getDocumentsMatchingTarget(e,n).next(a=>{const u=Ce(...a);return this.ps.getDocuments(e,u).next(d=>this.indexManager.getMinOffset(e,n).next(f=>{const m=this.Ds(t,d);return this.Cs(t,m,u,f.readTime)?this.ys(e,sf(t,null,"F")):this.vs(e,m,t,f)}))})))}ws(e,t,n,s){return HI(t)||s.isEqual(ve.min())?j.resolve(null):this.ps.getDocuments(e,n).next(a=>{const u=this.Ds(t,a);return this.Cs(t,u,n,s)?j.resolve(null):(qa()<=be.DEBUG&&Z("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),$a(t)),this.vs(e,u,t,NS(s,ol)).next(d=>d))})}Ds(e,t){let n=new Ke(dA(e));return t.forEach((s,a)=>{Kc(e,a)&&(n=n.add(a))}),n}Cs(e,t,n,s){if(e.limit===null)return!1;if(n.size!==t.size)return!0;const a=e.limitType==="F"?t.last():t.first();return!!a&&(a.hasPendingWrites||a.version.compareTo(s)>0)}Ss(e,t,n){return qa()<=be.DEBUG&&Z("QueryEngine","Using full collection scan to execute query:",$a(t)),this.ps.getDocumentsMatchingQuery(e,t,Bn.min(),n)}vs(e,t,n,s){return this.ps.getDocumentsMatchingQuery(e,n,s).next(a=>(t.forEach(u=>{a=a.insert(u.key,u)}),a))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const W_="LocalStore",mV=3e8;class gV{constructor(e,t,n,s){this.persistence=e,this.Fs=t,this.serializer=s,this.Ms=new Ze(Pe),this.xs=new Ri(a=>ko(a),Gc),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(n)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new ZA(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Ms))}}function nR(r,e,t,n){return new gV(r,e,t,n)}async function rR(r,e){const t=le(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(a=>(s=a,t.Bs(e),t.mutationQueue.getAllMutationBatches(n))).next(a=>{const u=[],d=[];let f=Ce();for(const m of s){u.push(m.batchId);for(const y of m.mutations)f=f.add(y.key)}for(const m of a){d.push(m.batchId);for(const y of m.mutations)f=f.add(y.key)}return t.localDocuments.getDocuments(n,f).next(m=>({Ls:m,removedBatchIds:u,addedBatchIds:d}))})})}function _V(r,e){const t=le(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{const s=e.batch.keys(),a=t.Ns.newChangeBuffer({trackRemovals:!0});return function(d,f,m,y){const w=m.batch,E=w.keys();let R=j.resolve();return E.forEach(M=>{R=R.next(()=>y.getEntry(f,M)).next(V=>{const F=m.docVersions.get(M);ge(F!==null,48541),V.version.compareTo(F)<0&&(w.applyToRemoteDocument(V,m),V.isValidDocument()&&(V.setReadTime(m.commitVersion),y.addEntry(V)))})}),R.next(()=>d.mutationQueue.removeMutationBatch(f,w))}(t,n,e,a).next(()=>a.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,function(d){let f=Ce();for(let m=0;m<d.mutationResults.length;++m)d.mutationResults[m].transformResults.length>0&&(f=f.add(d.batch.mutations[m].key));return f}(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function iR(r){const e=le(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Pi.getLastRemoteSnapshotVersion(t))}function yV(r,e){const t=le(r),n=e.snapshotVersion;let s=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",a=>{const u=t.Ns.newChangeBuffer({trackRemovals:!0});s=t.Ms;const d=[];e.targetChanges.forEach((y,w)=>{const E=s.get(w);if(!E)return;d.push(t.Pi.removeMatchingKeys(a,y.removedDocuments,w).next(()=>t.Pi.addMatchingKeys(a,y.addedDocuments,w)));let R=E.withSequenceNumber(a.currentSequenceNumber);e.targetMismatches.get(w)!==null?R=R.withResumeToken(mt.EMPTY_BYTE_STRING,ve.min()).withLastLimboFreeSnapshotVersion(ve.min()):y.resumeToken.approximateByteSize()>0&&(R=R.withResumeToken(y.resumeToken,n)),s=s.insert(w,R),function(V,F,Y){return V.resumeToken.approximateByteSize()===0||F.snapshotVersion.toMicroseconds()-V.snapshotVersion.toMicroseconds()>=mV?!0:Y.addedDocuments.size+Y.modifiedDocuments.size+Y.removedDocuments.size>0}(E,R,y)&&d.push(t.Pi.updateTargetData(a,R))});let f=kn(),m=Ce();if(e.documentUpdates.forEach(y=>{e.resolvedLimboDocuments.has(y)&&d.push(t.persistence.referenceDelegate.updateLimboDocument(a,y))}),d.push(sR(a,u,e.documentUpdates).next(y=>{f=y.ks,m=y.qs})),!n.isEqual(ve.min())){const y=t.Pi.getLastRemoteSnapshotVersion(a).next(w=>t.Pi.setTargetsMetadata(a,a.currentSequenceNumber,n));d.push(y)}return j.waitFor(d).next(()=>u.apply(a)).next(()=>t.localDocuments.getLocalViewOfDocuments(a,f,m)).next(()=>f)}).then(a=>(t.Ms=s,a))}function sR(r,e,t){let n=Ce(),s=Ce();return t.forEach(a=>n=n.add(a)),e.getEntries(r,n).next(a=>{let u=kn();return t.forEach((d,f)=>{const m=a.get(d);f.isFoundDocument()!==m.isFoundDocument()&&(s=s.add(d)),f.isNoDocument()&&f.version.isEqual(ve.min())?(e.removeEntry(d,f.readTime),u=u.insert(d,f)):!m.isValidDocument()||f.version.compareTo(m.version)>0||f.version.compareTo(m.version)===0&&m.hasPendingWrites?(e.addEntry(f),u=u.insert(d,f)):Z(W_,"Ignoring outdated watch update for ",d,". Current version:",m.version," Watch version:",f.version)}),{ks:u,qs:s}})}function vV(r,e){const t=le(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=ds),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function _l(r,e){const t=le(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Pi.getTargetData(n,e).next(a=>a?(s=a,j.resolve(s)):t.Pi.allocateTargetId(n).next(u=>(s=new _i(e,u,"TargetPurposeListen",n.currentSequenceNumber),t.Pi.addTargetData(n,s).next(()=>s))))}).then(n=>{const s=t.Ms.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(n.targetId,n),t.xs.set(e,n.targetId)),n})}async function yl(r,e,t){const n=le(r),s=n.Ms.get(e),a=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",a,u=>n.persistence.referenceDelegate.removeTarget(u,s))}catch(u){if(!Ns(u))throw u;Z(W_,`Failed to update sequence numbers for target ${e}: ${u}`)}n.Ms=n.Ms.remove(e),n.xs.delete(s.target)}function cf(r,e,t){const n=le(r);let s=ve.min(),a=Ce();return n.persistence.runTransaction("Execute query","readwrite",u=>function(f,m,y){const w=le(f),E=w.xs.get(y);return E!==void 0?j.resolve(w.Ms.get(E)):w.Pi.getTargetData(m,y)}(n,u,gn(e)).next(d=>{if(d)return s=d.lastLimboFreeSnapshotVersion,n.Pi.getMatchingKeysForTargetId(u,d.targetId).next(f=>{a=f})}).next(()=>n.Fs.getDocumentsMatchingQuery(u,e,t?s:ve.min(),t?a:Ce())).next(d=>(lR(n,hA(e),d),{documents:d,Qs:a})))}function oR(r,e){const t=le(r),n=le(t.Pi),s=t.Ms.get(e);return s?Promise.resolve(s.target):t.persistence.runTransaction("Get target data","readonly",a=>n.At(a,e).next(u=>u?u.target:null))}function aR(r,e){const t=le(r),n=t.Os.get(e)||ve.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.Ns.getAllFromCollectionGroup(s,e,NS(n,ol),Number.MAX_SAFE_INTEGER)).then(s=>(lR(t,e,s),s))}function lR(r,e,t){let n=r.Os.get(e)||ve.min();t.forEach((s,a)=>{a.readTime.compareTo(n)>0&&(n=a.readTime)}),r.Os.set(e,n)}async function wV(r,e,t,n){const s=le(r);let a=Ce(),u=kn();for(const m of t){const y=e.$s(m.metadata.name);m.document&&(a=a.add(y));const w=e.Us(m);w.setReadTime(e.Ks(m.metadata.readTime)),u=u.insert(y,w)}const d=s.Ns.newChangeBuffer({trackRemovals:!0}),f=await _l(s,function(y){return gn(xl(De.fromString(`__bundle__/docs/${y}`)))}(n));return s.persistence.runTransaction("Apply bundle documents","readwrite",m=>sR(m,d,u).next(y=>(d.apply(m),y)).next(y=>s.Pi.removeMatchingKeysForTargetId(m,f.targetId).next(()=>s.Pi.addMatchingKeys(m,a,f.targetId)).next(()=>s.localDocuments.getLocalViewOfDocuments(m,y.ks,y.qs)).next(()=>y.ks)))}async function IV(r,e,t=Ce()){const n=await _l(r,gn(M_(e.bundledQuery))),s=le(r);return s.persistence.runTransaction("Save named query","readwrite",a=>{const u=It(e.readTime);if(n.snapshotVersion.compareTo(u)>=0)return s.Ii.saveNamedQuery(a,e);const d=n.withResumeToken(mt.EMPTY_BYTE_STRING,u);return s.Ms=s.Ms.insert(d.targetId,d),s.Pi.updateTargetData(a,d).next(()=>s.Pi.removeMatchingKeysForTargetId(a,n.targetId)).next(()=>s.Pi.addMatchingKeys(a,t,n.targetId)).next(()=>s.Ii.saveNamedQuery(a,e))})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uR="firestore_clients";function SE(r,e){return`${uR}_${r}_${e}`}const cR="firestore_mutations";function AE(r,e,t){let n=`${cR}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}const hR="firestore_targets";function Km(r,e){return`${hR}_${r}_${e}`}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lr="SharedClientState";class hf{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static Ws(e,t,n){const s=JSON.parse(n);let a,u=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return u&&s.error&&(u=typeof s.error.message=="string"&&typeof s.error.code=="string",u&&(a=new J(s.error.code,s.error.message))),u?new hf(e,t,s.state,a):(wt(Lr,`Failed to parse mutation state for ID '${t}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class cc{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static Ws(e,t){const n=JSON.parse(t);let s,a=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return a&&n.error&&(a=typeof n.error.message=="string"&&typeof n.error.code=="string",a&&(s=new J(n.error.code,n.error.message))),a?new cc(e,n.state,s):(wt(Lr,`Failed to parse target state for ID '${e}': ${t}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class df{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ws(e,t){const n=JSON.parse(t);let s=typeof n=="object"&&n.activeTargetIds instanceof Array,a=k_();for(let u=0;s&&u<n.activeTargetIds.length;++u)s=OS(n.activeTargetIds[u]),a=a.add(n.activeTargetIds[u]);return s?new df(e,a):(wt(Lr,`Failed to parse client data for instance '${e}': ${t}`),null)}}class G_{constructor(e,t){this.clientId=e,this.onlineState=t}static Ws(e){const t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new G_(t.clientId,t.onlineState):(wt(Lr,`Failed to parse online state: ${e}`),null)}}class Ng{constructor(){this.activeTargetIds=k_()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Qm{constructor(e,t,n,s,a){this.window=e,this.Mi=t,this.persistenceKey=n,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new Ze(Pe),this.started=!1,this.Xs=[];const u=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=a,this.eo=SE(this.persistenceKey,this.Js),this.no=function(f){return`firestore_sequence_number_${f}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new Ng),this.ro=new RegExp(`^${uR}_${u}_([^_]*)$`),this.io=new RegExp(`^${cR}_${u}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${hR}_${u}_(\\d+)$`),this.oo=function(f){return`firestore_online_state_${f}`}(this.persistenceKey),this._o=function(f){return`firestore_bundle_loaded_v2_${f}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const n of e){if(n===this.Js)continue;const s=this.getItem(SE(this.persistenceKey,n));if(s){const a=df.Ws(n,s);a&&(this.Zs=this.Zs.insert(a.clientId,a))}}this.ao();const t=this.storage.getItem(this.oo);if(t){const n=this.uo(t);n&&this.co(n)}for(const n of this.Xs)this.Ys(n);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let t=!1;return this.Zs.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,t,n){this.ho(e,t,n),this.Po(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(Km(this.persistenceKey,e));if(s){const a=cc.Ws(e,s);a&&(n=a.state)}}return t&&this.To.zs(e),this.ao(),n}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Km(this.persistenceKey,e))}updateQueryState(e,t,n){this.Io(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.Po(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const t=this.storage.getItem(e);return Z(Lr,"READ",e,t),t}setItem(e,t){Z(Lr,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){Z(Lr,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const t=e;if(t.storageArea===this.storage){if(Z(Lr,"EVENT",t.key,t.newValue),t.key===this.eo)return void wt("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.ro.test(t.key)){if(t.newValue==null){const n=this.Ro(t.key);return this.Vo(n,null)}{const n=this.mo(t.key,t.newValue);if(n)return this.Vo(n.clientId,n)}}else if(this.io.test(t.key)){if(t.newValue!==null){const n=this.fo(t.key,t.newValue);if(n)return this.po(n)}}else if(this.so.test(t.key)){if(t.newValue!==null){const n=this.yo(t.key,t.newValue);if(n)return this.wo(n)}}else if(t.key===this.oo){if(t.newValue!==null){const n=this.uo(t.newValue);if(n)return this.co(n)}}else if(t.key===this.no){const n=function(a){let u=Pn.ce;if(a!=null)try{const d=JSON.parse(a);ge(typeof d=="number",30636,{So:a}),u=d}catch(d){wt(Lr,"Failed to read sequence number from WebStorage",d)}return u}(t.newValue);n!==Pn.ce&&this.sequenceNumberHandler(n)}else if(t.key===this._o){const n=this.bo(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(t)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,t,n){const s=new hf(this.currentUser,e,t,n),a=AE(this.persistenceKey,this.currentUser,e);this.setItem(a,s.Gs())}Po(e){const t=AE(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Eo(e){const t={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(t))}Io(e,t,n){const s=Km(this.persistenceKey,e),a=new cc(e,t,n);this.setItem(s,a.Gs())}Ao(e){const t=JSON.stringify(Array.from(e));this.setItem(this._o,t)}Ro(e){const t=this.ro.exec(e);return t?t[1]:null}mo(e,t){const n=this.Ro(e);return df.Ws(n,t)}fo(e,t){const n=this.io.exec(e),s=Number(n[1]),a=n[2]!==void 0?n[2]:null;return hf.Ws(new zt(a),s,t)}yo(e,t){const n=this.so.exec(e),s=Number(n[1]);return cc.Ws(s,t)}uo(e){return G_.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);Z(Lr,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,t){const n=t?this.Zs.insert(e,t):this.Zs.remove(e),s=this.lo(this.Zs),a=this.lo(n),u=[],d=[];return a.forEach(f=>{s.has(f)||u.push(f)}),s.forEach(f=>{a.has(f)||d.push(f)}),this.syncEngine.Fo(u,d).then(()=>{this.Zs=n})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let t=k_();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}}class dR{constructor(){this.Mo=new Ng,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,n){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Ng,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EV{Oo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RE="ConnectivityMonitor";class PE{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){Z(RE,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){Z(RE,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Pd=null;function xg(){return Pd===null?Pd=function(){return 268435456+Math.round(2147483648*Math.random())}():Pd++,"0x"+Pd.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jm="RestConnection",TV={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class SV{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${n}/databases/${s}`,this.Wo=this.databaseId.database===gg?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Go(e,t,n,s,a){const u=xg(),d=this.zo(e,t.toUriEncodedString());Z(Jm,`Sending RPC '${e}' ${u}:`,d,n);const f={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(f,s,a);const{host:m}=new URL(d),y=Al(m);return this.Jo(e,d,f,n,y).then(w=>(Z(Jm,`Received RPC '${e}' ${u}: `,w),w),w=>{throw Jr(Jm,`RPC '${e}' ${u} failed with error: `,w,"url: ",d,"request:",n),w})}Ho(e,t,n,s,a,u){return this.Go(e,t,n,s,a)}jo(e,t,n){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Nl}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,a)=>e[a]=s),n&&n.headers.forEach((s,a)=>e[a]=s)}zo(e,t){const n=TV[e];return`${this.Uo}/v1/${t}:${n}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AV{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rn="WebChannelConnection";class RV extends SV{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,n,s,a){const u=xg();return new Promise((d,f)=>{const m=new vS;m.setWithCredentials(!0),m.listenOnce(wS.COMPLETE,()=>{try{switch(m.getLastErrorCode()){case bd.NO_ERROR:const w=m.getResponseJson();Z(rn,`XHR for RPC '${e}' ${u} received:`,JSON.stringify(w)),d(w);break;case bd.TIMEOUT:Z(rn,`RPC '${e}' ${u} timed out`),f(new J(W.DEADLINE_EXCEEDED,"Request time out"));break;case bd.HTTP_ERROR:const E=m.getStatus();if(Z(rn,`RPC '${e}' ${u} failed with status:`,E,"response text:",m.getResponseText()),E>0){let R=m.getResponseJson();Array.isArray(R)&&(R=R[0]);const M=R==null?void 0:R.error;if(M&&M.status&&M.message){const V=function(Y){const K=Y.toLowerCase().replace(/_/g,"-");return Object.values(W).indexOf(K)>=0?K:W.UNKNOWN}(M.status);f(new J(V,M.message))}else f(new J(W.UNKNOWN,"Server responded with status "+m.getStatus()))}else f(new J(W.UNAVAILABLE,"Connection failed."));break;default:de(9055,{l_:e,streamId:u,h_:m.getLastErrorCode(),P_:m.getLastError()})}}finally{Z(rn,`RPC '${e}' ${u} completed.`)}});const y=JSON.stringify(s);Z(rn,`RPC '${e}' ${u} sending request:`,s),m.send(t,"POST",y,n,15)})}T_(e,t,n){const s=xg(),a=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],u=TS(),d=ES(),f={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},m=this.longPollingOptions.timeoutSeconds;m!==void 0&&(f.longPollingTimeout=Math.round(1e3*m)),this.useFetchStreams&&(f.useFetchStreams=!0),this.jo(f.initMessageHeaders,t,n),f.encodeInitMessageHeaders=!0;const y=a.join("");Z(rn,`Creating RPC '${e}' stream ${s}: ${y}`,f);const w=u.createWebChannel(y,f);this.I_(w);let E=!1,R=!1;const M=new AV({Yo:F=>{R?Z(rn,`Not sending because RPC '${e}' stream ${s} is closed:`,F):(E||(Z(rn,`Opening RPC '${e}' stream ${s} transport.`),w.open(),E=!0),Z(rn,`RPC '${e}' stream ${s} sending:`,F),w.send(F))},Zo:()=>w.close()}),V=(F,Y,K)=>{F.listen(Y,re=>{try{K(re)}catch(he){setTimeout(()=>{throw he},0)}})};return V(w,Gu.EventType.OPEN,()=>{R||(Z(rn,`RPC '${e}' stream ${s} transport opened.`),M.o_())}),V(w,Gu.EventType.CLOSE,()=>{R||(R=!0,Z(rn,`RPC '${e}' stream ${s} transport closed`),M.a_(),this.E_(w))}),V(w,Gu.EventType.ERROR,F=>{R||(R=!0,Jr(rn,`RPC '${e}' stream ${s} transport errored. Name:`,F.name,"Message:",F.message),M.a_(new J(W.UNAVAILABLE,"The operation could not be completed")))}),V(w,Gu.EventType.MESSAGE,F=>{var Y;if(!R){const K=F.data[0];ge(!!K,16349);const re=K,he=(re==null?void 0:re.error)||((Y=re[0])==null?void 0:Y.error);if(he){Z(rn,`RPC '${e}' stream ${s} received error:`,he);const Ae=he.status;let we=function(C){const D=At[C];if(D!==void 0)return AA(D)}(Ae),b=he.message;we===void 0&&(we=W.INTERNAL,b="Unknown error status: "+Ae+" with message "+he.message),R=!0,M.a_(new J(we,b)),w.close()}else Z(rn,`RPC '${e}' stream ${s} received:`,K),M.u_(K)}}),V(d,IS.STAT_EVENT,F=>{F.stat===ug.PROXY?Z(rn,`RPC '${e}' stream ${s} detected buffering proxy`):F.stat===ug.NOPROXY&&Z(rn,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{M.__()},0),M}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(t=>t===e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fR(){return typeof window<"u"?window:null}function zd(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xc(r){return new xD(r,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H_{constructor(e,t,n=1e3,s=1.5,a=6e4){this.Mi=e,this.timerId=t,this.d_=n,this.A_=s,this.R_=a,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const t=Math.floor(this.V_+this.y_()),n=Math.max(0,Date.now()-this.f_),s=Math.max(0,t-n);s>0&&Z("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const CE="PersistentStream";class pR{constructor(e,t,n,s,a,u,d,f){this.Mi=e,this.S_=n,this.b_=s,this.connection=a,this.authCredentialsProvider=u,this.appCheckCredentialsProvider=d,this.listener=f,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new H_(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===W.RESOURCE_EXHAUSTED?(wt(t.toString()),wt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===W.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.D_===t&&this.G_(n,s)},n=>{e(()=>{const s=new J(W.UNKNOWN,"Fetching auth token failed: "+n.message);return this.z_(s)})})}G_(e,t){const n=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo(()=>{n(()=>this.listener.Xo())}),this.stream.t_(()=>{n(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{n(()=>this.z_(s))}),this.stream.onMessage(s=>{n(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return Z(CE,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget(()=>this.D_===e?t():(Z(CE,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class PV extends pR{constructor(e,t,n,s,a,u){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,u),this.serializer=a}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const t=VD(this.serializer,e),n=function(a){if(!("targetChange"in a))return ve.min();const u=a.targetChange;return u.targetIds&&u.targetIds.length?ve.min():u.readTime?It(u.readTime):ve.min()}(e);return this.listener.H_(t,n)}Y_(e){const t={};t.database=Ag(this.serializer),t.addTarget=function(a,u){let d;const f=u.target;if(d=nf(f)?{documents:OA(a,f)}:{query:LA(a,f).ft},d.targetId=u.targetId,u.resumeToken.approximateByteSize()>0){d.resumeToken=kA(a,u.resumeToken);const m=Tg(a,u.expectedCount);m!==null&&(d.expectedCount=m)}else if(u.snapshotVersion.compareTo(ve.min())>0){d.readTime=gl(a,u.snapshotVersion.toTimestamp());const m=Tg(a,u.expectedCount);m!==null&&(d.expectedCount=m)}return d}(this.serializer,e);const n=LD(this.serializer,e);n&&(t.labels=n),this.q_(t)}Z_(e){const t={};t.database=Ag(this.serializer),t.removeTarget=e,this.q_(t)}}class CV extends pR{constructor(e,t,n,s,a,u){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,u),this.serializer=a}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return ge(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ge(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ge(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const t=OD(e.writeResults,e.commitTime),n=It(e.commitTime);return this.listener.na(n,t)}ra(){const e={};e.database=Ag(this.serializer),this.q_(e)}ea(e){const t={streamToken:this.lastStreamToken,writes:e.map(n=>kc(this.serializer,n))};this.q_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kV{}class NV extends kV{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new J(W.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,n,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,u])=>this.connection.Go(e,Sg(t,n),s,a,u)).catch(a=>{throw a.name==="FirebaseError"?(a.code===W.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new J(W.UNKNOWN,a.toString())})}Ho(e,t,n,s,a){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([u,d])=>this.connection.Ho(e,Sg(t,n),s,u,d,a)).catch(u=>{throw u.name==="FirebaseError"?(u.code===W.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),u):new J(W.UNKNOWN,u.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class xV{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(wt(t),this.aa=!1):Z("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oo="RemoteStore";class bV{constructor(e,t,n,s,a){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=a,this.Aa.Oo(u=>{n.enqueueAndForget(async()=>{bs(this)&&(Z(Oo,"Restarting streams for network reachability change."),await async function(f){const m=le(f);m.Ea.add(4),await Vl(m),m.Ra.set("Unknown"),m.Ea.delete(4),await Zc(m)}(this))})}),this.Ra=new xV(n,s)}}async function Zc(r){if(bs(r))for(const e of r.da)await e(!0)}async function Vl(r){for(const e of r.da)await e(!1)}function zf(r,e){const t=le(r);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),J_(t)?Q_(t):Ll(t).O_()&&K_(t,e))}function vl(r,e){const t=le(r),n=Ll(t);t.Ia.delete(e),n.O_()&&mR(t,e),t.Ia.size===0&&(n.O_()?n.L_():bs(t)&&t.Ra.set("Unknown"))}function K_(r,e){if(r.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ve.min())>0){const t=r.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Ll(r).Y_(e)}function mR(r,e){r.Va.Ue(e),Ll(r).Z_(e)}function Q_(r){r.Va=new PD({getRemoteKeysForTarget:e=>r.remoteSyncer.getRemoteKeysForTarget(e),At:e=>r.Ia.get(e)||null,ht:()=>r.datastore.serializer.databaseId}),Ll(r).start(),r.Ra.ua()}function J_(r){return bs(r)&&!Ll(r).x_()&&r.Ia.size>0}function bs(r){return le(r).Ea.size===0}function gR(r){r.Va=void 0}async function DV(r){r.Ra.set("Online")}async function VV(r){r.Ia.forEach((e,t)=>{K_(r,e)})}async function OV(r,e){gR(r),J_(r)?(r.Ra.ha(e),Q_(r)):r.Ra.set("Unknown")}async function LV(r,e,t){if(r.Ra.set("Online"),e instanceof CA&&e.state===2&&e.cause)try{await async function(s,a){const u=a.cause;for(const d of a.targetIds)s.Ia.has(d)&&(await s.remoteSyncer.rejectListen(d,u),s.Ia.delete(d),s.Va.removeTarget(d))}(r,e)}catch(n){Z(Oo,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await ff(r,n)}else if(e instanceof jd?r.Va.Ze(e):e instanceof PA?r.Va.st(e):r.Va.tt(e),!t.isEqual(ve.min()))try{const n=await iR(r.localStore);t.compareTo(n)>=0&&await function(a,u){const d=a.Va.Tt(u);return d.targetChanges.forEach((f,m)=>{if(f.resumeToken.approximateByteSize()>0){const y=a.Ia.get(m);y&&a.Ia.set(m,y.withResumeToken(f.resumeToken,u))}}),d.targetMismatches.forEach((f,m)=>{const y=a.Ia.get(f);if(!y)return;a.Ia.set(f,y.withResumeToken(mt.EMPTY_BYTE_STRING,y.snapshotVersion)),mR(a,f);const w=new _i(y.target,f,m,y.sequenceNumber);K_(a,w)}),a.remoteSyncer.applyRemoteEvent(d)}(r,t)}catch(n){Z(Oo,"Failed to raise snapshot:",n),await ff(r,n)}}async function ff(r,e,t){if(!Ns(e))throw e;r.Ea.add(1),await Vl(r),r.Ra.set("Offline"),t||(t=()=>iR(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{Z(Oo,"Retrying IndexedDB access"),await t(),r.Ea.delete(1),await Zc(r)})}function _R(r,e){return e().catch(t=>ff(r,t,e))}async function Ol(r){const e=le(r),t=Ts(e);let n=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:ds;for(;MV(e);)try{const s=await vV(e.localStore,n);if(s===null){e.Ta.length===0&&t.L_();break}n=s.batchId,FV(e,s)}catch(s){await ff(e,s)}yR(e)&&vR(e)}function MV(r){return bs(r)&&r.Ta.length<10}function FV(r,e){r.Ta.push(e);const t=Ts(r);t.O_()&&t.X_&&t.ea(e.mutations)}function yR(r){return bs(r)&&!Ts(r).x_()&&r.Ta.length>0}function vR(r){Ts(r).start()}async function UV(r){Ts(r).ra()}async function jV(r){const e=Ts(r);for(const t of r.Ta)e.ea(t.mutations)}async function BV(r,e,t){const n=r.Ta.shift(),s=D_.from(n,e,t);await _R(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Ol(r)}async function zV(r,e){e&&Ts(r).X_&&await async function(n,s){if(function(u){return SA(u)&&u!==W.ABORTED}(s.code)){const a=n.Ta.shift();Ts(n).B_(),await _R(n,()=>n.remoteSyncer.rejectFailedWrite(a.batchId,s)),await Ol(n)}}(r,e),yR(r)&&vR(r)}async function kE(r,e){const t=le(r);t.asyncQueue.verifyOperationInProgress(),Z(Oo,"RemoteStore received new credentials");const n=bs(t);t.Ea.add(3),await Vl(t),n&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Zc(t)}async function bg(r,e){const t=le(r);e?(t.Ea.delete(2),await Zc(t)):e||(t.Ea.add(2),await Vl(t),t.Ra.set("Unknown"))}function Ll(r){return r.ma||(r.ma=function(t,n,s){const a=le(t);return a.sa(),new PV(n,a.connection,a.authCredentials,a.appCheckCredentials,a.serializer,s)}(r.datastore,r.asyncQueue,{Xo:DV.bind(null,r),t_:VV.bind(null,r),r_:OV.bind(null,r),H_:LV.bind(null,r)}),r.da.push(async e=>{e?(r.ma.B_(),J_(r)?Q_(r):r.Ra.set("Unknown")):(await r.ma.stop(),gR(r))})),r.ma}function Ts(r){return r.fa||(r.fa=function(t,n,s){const a=le(t);return a.sa(),new CV(n,a.connection,a.authCredentials,a.appCheckCredentials,a.serializer,s)}(r.datastore,r.asyncQueue,{Xo:()=>Promise.resolve(),t_:UV.bind(null,r),r_:zV.bind(null,r),ta:jV.bind(null,r),na:BV.bind(null,r)}),r.da.push(async e=>{e?(r.fa.B_(),await Ol(r)):(await r.fa.stop(),r.Ta.length>0&&(Z(Oo,`Stopping write stream with ${r.Ta.length} pending writes`),r.Ta=[]))})),r.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Y_{constructor(e,t,n,s,a){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=a,this.deferred=new Jt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(u=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,a){const u=Date.now()+n,d=new Y_(e,t,u,s,a);return d.start(n),d}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new J(W.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Ml(r,e){if(wt("AsyncQueue",`${e}: ${r}`),Ns(r))return new J(W.UNAVAILABLE,`${e}: ${r}`);throw r}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class el{static emptySet(e){return new el(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||oe.comparator(t.key,n.key):(t,n)=>oe.comparator(t.key,n.key),this.keyedMap=Hu(),this.sortedSet=new Ze(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof el)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,a=n.getNext().key;if(!s.isEqual(a))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const n=new el;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NE{constructor(){this.ga=new Ze(oe.comparator)}track(e){const t=e.doc.key,n=this.ga.get(t);n?e.type!==0&&n.type===3?this.ga=this.ga.insert(t,e):e.type===3&&n.type!==1?this.ga=this.ga.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.ga=this.ga.remove(t):e.type===1&&n.type===2?this.ga=this.ga.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):de(63341,{Rt:e,pa:n}):this.ga=this.ga.insert(t,e)}ya(){const e=[];return this.ga.inorderTraversal((t,n)=>{e.push(n)}),e}}class wl{constructor(e,t,n,s,a,u,d,f,m){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=a,this.fromCache=u,this.syncStateChanged=d,this.excludesMetadataChanges=f,this.hasCachedResults=m}static fromInitialDocuments(e,t,n,s,a){const u=[];return t.forEach(d=>{u.push({type:0,doc:d})}),new wl(e,t,el.emptySet(t),u,n,s,!0,!1,a)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Hc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qV{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class $V{constructor(){this.queries=xE(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,n){const s=le(t),a=s.queries;s.queries=xE(),a.forEach((u,d)=>{for(const f of d.Sa)f.onError(n)})})(this,new J(W.ABORTED,"Firestore shutting down"))}}function xE(){return new Ri(r=>cA(r),Hc)}async function X_(r,e){const t=le(r);let n=3;const s=e.query;let a=t.queries.get(s);a?!a.ba()&&e.Da()&&(n=2):(a=new qV,n=e.Da()?0:1);try{switch(n){case 0:a.wa=await t.onListen(s,!0);break;case 1:a.wa=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(u){const d=Ml(u,`Initialization of query '${$a(e.query)}' failed`);return void e.onError(d)}t.queries.set(s,a),a.Sa.push(e),e.va(t.onlineState),a.wa&&e.Fa(a.wa)&&ey(t)}async function Z_(r,e){const t=le(r),n=e.query;let s=3;const a=t.queries.get(n);if(a){const u=a.Sa.indexOf(e);u>=0&&(a.Sa.splice(u,1),a.Sa.length===0?s=e.Da()?0:1:!a.ba()&&e.Da()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function WV(r,e){const t=le(r);let n=!1;for(const s of e){const a=s.query,u=t.queries.get(a);if(u){for(const d of u.Sa)d.Fa(s)&&(n=!0);u.wa=s}}n&&ey(t)}function GV(r,e,t){const n=le(r),s=n.queries.get(e);if(s)for(const a of s.Sa)a.onError(t);n.queries.delete(e)}function ey(r){r.Ca.forEach(e=>{e.next()})}var Dg,bE;(bE=Dg||(Dg={})).Ma="default",bE.Cache="cache";class ty{constructor(e,t,n){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=n||{}}Fa(e){if(!this.options.includeMetadataChanges){const n=[];for(const s of e.docChanges)s.type!==3&&n.push(s);e=new wl(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;const n=t!=="Offline";return(!this.options.qa||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=wl.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Dg.Cache}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HV{constructor(e,t){this.Qa=e,this.byteLength=t}$a(){return"metadata"in this.Qa}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DE{constructor(e){this.serializer=e}$s(e){return Gr(this.serializer,e)}Us(e){return e.metadata.exists?VA(this.serializer,e.document,!1):nt.newNoDocument(this.$s(e.metadata.name),this.Ks(e.metadata.readTime))}Ks(e){return It(e)}}class KV{constructor(e,t){this.Ua=e,this.serializer=t,this.Ka=[],this.Wa=[],this.collectionGroups=new Set,this.progress=wR(e)}get queries(){return this.Ka}get documents(){return this.Wa}Ga(e){this.progress.bytesLoaded+=e.byteLength;let t=this.progress.documentsLoaded;if(e.Qa.namedQuery)this.Ka.push(e.Qa.namedQuery);else if(e.Qa.documentMetadata){this.Wa.push({metadata:e.Qa.documentMetadata}),e.Qa.documentMetadata.exists||++t;const n=De.fromString(e.Qa.documentMetadata.name);this.collectionGroups.add(n.get(n.length-2))}else e.Qa.document&&(this.Wa[this.Wa.length-1].document=e.Qa.document,++t);return t!==this.progress.documentsLoaded?(this.progress.documentsLoaded=t,{...this.progress}):null}za(e){const t=new Map,n=new DE(this.serializer);for(const s of e)if(s.metadata.queries){const a=n.$s(s.metadata.name);for(const u of s.metadata.queries){const d=(t.get(u)||Ce()).add(a);t.set(u,d)}}return t}async ja(e){const t=await wV(e,new DE(this.serializer),this.Wa,this.Ua.id),n=this.za(this.documents);for(const s of this.Ka)await IV(e,s,n.get(s.name));return this.progress.taskState="Success",{progress:this.progress,Ja:this.collectionGroups,Ha:t}}}function wR(r){return{taskState:"Running",documentsLoaded:0,bytesLoaded:0,totalDocuments:r.totalDocuments,totalBytes:r.totalBytes}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IR{constructor(e){this.key=e}}class ER{constructor(e){this.key=e}}class TR{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ce(),this.mutatedKeys=Ce(),this.eu=dA(e),this.tu=new el(this.eu)}get nu(){return this.Ya}ru(e,t){const n=t?t.iu:new NE,s=t?t.tu:this.tu;let a=t?t.mutatedKeys:this.mutatedKeys,u=s,d=!1;const f=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,m=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((y,w)=>{const E=s.get(y),R=Kc(this.query,w)?w:null,M=!!E&&this.mutatedKeys.has(E.key),V=!!R&&(R.hasLocalMutations||this.mutatedKeys.has(R.key)&&R.hasCommittedMutations);let F=!1;E&&R?E.data.isEqual(R.data)?M!==V&&(n.track({type:3,doc:R}),F=!0):this.su(E,R)||(n.track({type:2,doc:R}),F=!0,(f&&this.eu(R,f)>0||m&&this.eu(R,m)<0)&&(d=!0)):!E&&R?(n.track({type:0,doc:R}),F=!0):E&&!R&&(n.track({type:1,doc:E}),F=!0,(f||m)&&(d=!0)),F&&(R?(u=u.add(R),a=V?a.add(y):a.delete(y)):(u=u.delete(y),a=a.delete(y)))}),this.query.limit!==null)for(;u.size>this.query.limit;){const y=this.query.limitType==="F"?u.last():u.first();u=u.delete(y.key),a=a.delete(y.key),n.track({type:1,doc:y})}return{tu:u,iu:n,Cs:d,mutatedKeys:a}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){const a=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const u=e.iu.ya();u.sort((y,w)=>function(R,M){const V=F=>{switch(F){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return de(20277,{Rt:F})}};return V(R)-V(M)}(y.type,w.type)||this.eu(y.doc,w.doc)),this.ou(n),s=s??!1;const d=t&&!s?this._u():[],f=this.Xa.size===0&&this.current&&!s?1:0,m=f!==this.Za;return this.Za=f,u.length!==0||m?{snapshot:new wl(this.query,e.tu,a,u,e.mutatedKeys,f===0,m,!1,!!n&&n.resumeToken.approximateByteSize()>0),au:d}:{au:d}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new NE,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(t=>this.Ya=this.Ya.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ya=this.Ya.delete(t)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ce(),this.tu.forEach(n=>{this.uu(n.key)&&(this.Xa=this.Xa.add(n.key))});const t=[];return e.forEach(n=>{this.Xa.has(n)||t.push(new ER(n))}),this.Xa.forEach(n=>{e.has(n)||t.push(new IR(n))}),t}cu(e){this.Ya=e.Qs,this.Xa=Ce();const t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return wl.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const Ds="SyncEngine";class QV{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}}class JV{constructor(e){this.key=e,this.hu=!1}}class YV{constructor(e,t,n,s,a,u){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=a,this.maxConcurrentLimboResolutions=u,this.Pu={},this.Tu=new Ri(d=>cA(d),Hc),this.Iu=new Map,this.Eu=new Set,this.du=new Ze(oe.comparator),this.Au=new Map,this.Ru=new j_,this.Vu={},this.mu=new Map,this.fu=Vo.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function XV(r,e,t=!0){const n=qf(r);let s;const a=n.Tu.get(e);return a?(n.sharedClientState.addLocalQueryTarget(a.targetId),s=a.view.lu()):s=await SR(n,e,t,!0),s}async function ZV(r,e){const t=qf(r);await SR(t,e,!0,!1)}async function SR(r,e,t,n){const s=await _l(r.localStore,gn(e)),a=s.targetId,u=r.sharedClientState.addLocalQueryTarget(a,t);let d;return n&&(d=await ny(r,e,a,u==="current",s.resumeToken)),r.isPrimaryClient&&t&&zf(r.remoteStore,s),d}async function ny(r,e,t,n,s){r.pu=(w,E,R)=>async function(V,F,Y,K){let re=F.view.ru(Y);re.Cs&&(re=await cf(V.localStore,F.query,!1).then(({documents:b})=>F.view.ru(b,re)));const he=K&&K.targetChanges.get(F.targetId),Ae=K&&K.targetMismatches.get(F.targetId)!=null,we=F.view.applyChanges(re,V.isPrimaryClient,he,Ae);return Vg(V,F.targetId,we.au),we.snapshot}(r,w,E,R);const a=await cf(r.localStore,e,!0),u=new TR(e,a.Qs),d=u.ru(a.documents),f=Yc.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),m=u.applyChanges(d,r.isPrimaryClient,f);Vg(r,t,m.au);const y=new QV(e,t,u);return r.Tu.set(e,y),r.Iu.has(t)?r.Iu.get(t).push(e):r.Iu.set(t,[e]),m.snapshot}async function eO(r,e,t){const n=le(r),s=n.Tu.get(e),a=n.Iu.get(s.targetId);if(a.length>1)return n.Iu.set(s.targetId,a.filter(u=>!Hc(u,e))),void n.Tu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await yl(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&vl(n.remoteStore,s.targetId),Il(n,s.targetId)}).catch(ks)):(Il(n,s.targetId),await yl(n.localStore,s.targetId,!0))}async function tO(r,e){const t=le(r),n=t.Tu.get(e),s=t.Iu.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),vl(t.remoteStore,n.targetId))}async function nO(r,e,t){const n=oy(r);try{const s=await function(u,d){const f=le(u),m=We.now(),y=d.reduce((R,M)=>R.add(M.key),Ce());let w,E;return f.persistence.runTransaction("Locally write mutations","readwrite",R=>{let M=kn(),V=Ce();return f.Ns.getEntries(R,y).next(F=>{M=F,M.forEach((Y,K)=>{K.isValidDocument()||(V=V.add(Y))})}).next(()=>f.localDocuments.getOverlayedDocuments(R,M)).next(F=>{w=F;const Y=[];for(const K of d){const re=SD(K,w.get(K.key).overlayedDocument);re!=null&&Y.push(new Pi(K.key,re,tA(re.value.mapValue),ut.exists(!0)))}return f.mutationQueue.addMutationBatch(R,m,Y,d)}).next(F=>{E=F;const Y=F.applyToLocalDocumentSet(w,V);return f.documentOverlayCache.saveOverlays(R,F.batchId,Y)})}).then(()=>({batchId:E.batchId,changes:pA(w)}))}(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),function(u,d,f){let m=u.Vu[u.currentUser.toKey()];m||(m=new Ze(Pe)),m=m.insert(d,f),u.Vu[u.currentUser.toKey()]=m}(n,s.batchId,t),await Ci(n,s.changes),await Ol(n.remoteStore)}catch(s){const a=Ml(s,"Failed to persist write");t.reject(a)}}async function AR(r,e){const t=le(r);try{const n=await yV(t.localStore,e);e.targetChanges.forEach((s,a)=>{const u=t.Au.get(a);u&&(ge(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?u.hu=!0:s.modifiedDocuments.size>0?ge(u.hu,14607):s.removedDocuments.size>0&&(ge(u.hu,42227),u.hu=!1))}),await Ci(t,n,e)}catch(n){await ks(n)}}function VE(r,e,t){const n=le(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){const s=[];n.Tu.forEach((a,u)=>{const d=u.view.va(e);d.snapshot&&s.push(d.snapshot)}),function(u,d){const f=le(u);f.onlineState=d;let m=!1;f.queries.forEach((y,w)=>{for(const E of w.Sa)E.va(d)&&(m=!0)}),m&&ey(f)}(n.eventManager,e),s.length&&n.Pu.H_(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function rO(r,e,t){const n=le(r);n.sharedClientState.updateQueryState(e,"rejected",t);const s=n.Au.get(e),a=s&&s.key;if(a){let u=new Ze(oe.comparator);u=u.insert(a,nt.newNoDocument(a,ve.min()));const d=Ce().add(a),f=new Jc(ve.min(),new Map,new Ze(Pe),u,d);await AR(n,f),n.du=n.du.remove(a),n.Au.delete(e),sy(n)}else await yl(n.localStore,e,!1).then(()=>Il(n,e,t)).catch(ks)}async function iO(r,e){const t=le(r),n=e.batch.batchId;try{const s=await _V(t.localStore,e);iy(t,n,null),ry(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Ci(t,s)}catch(s){await ks(s)}}async function sO(r,e,t){const n=le(r);try{const s=await function(u,d){const f=le(u);return f.persistence.runTransaction("Reject batch","readwrite-primary",m=>{let y;return f.mutationQueue.lookupMutationBatch(m,d).next(w=>(ge(w!==null,37113),y=w.keys(),f.mutationQueue.removeMutationBatch(m,w))).next(()=>f.mutationQueue.performConsistencyCheck(m)).next(()=>f.documentOverlayCache.removeOverlaysForBatchId(m,y,d)).next(()=>f.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(m,y)).next(()=>f.localDocuments.getDocuments(m,y))})}(n.localStore,e);iy(n,e,t),ry(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Ci(n,s)}catch(s){await ks(s)}}async function oO(r,e){const t=le(r);bs(t.remoteStore)||Z(Ds,"The network is disabled. The task returned by 'awaitPendingWrites()' will not complete until the network is enabled.");try{const n=await function(u){const d=le(u);return d.persistence.runTransaction("Get highest unacknowledged batch id","readonly",f=>d.mutationQueue.getHighestUnacknowledgedBatchId(f))}(t.localStore);if(n===ds)return void e.resolve();const s=t.mu.get(n)||[];s.push(e),t.mu.set(n,s)}catch(n){const s=Ml(n,"Initialization of waitForPendingWrites() operation failed");e.reject(s)}}function ry(r,e){(r.mu.get(e)||[]).forEach(t=>{t.resolve()}),r.mu.delete(e)}function iy(r,e,t){const n=le(r);let s=n.Vu[n.currentUser.toKey()];if(s){const a=s.get(e);a&&(t?a.reject(t):a.resolve(),s=s.remove(e)),n.Vu[n.currentUser.toKey()]=s}}function Il(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(const n of r.Iu.get(e))r.Tu.delete(n),t&&r.Pu.yu(n,t);r.Iu.delete(e),r.isPrimaryClient&&r.Ru.jr(e).forEach(n=>{r.Ru.containsKey(n)||RR(r,n)})}function RR(r,e){r.Eu.delete(e.path.canonicalString());const t=r.du.get(e);t!==null&&(vl(r.remoteStore,t),r.du=r.du.remove(e),r.Au.delete(t),sy(r))}function Vg(r,e,t){for(const n of t)n instanceof IR?(r.Ru.addReference(n.key,e),aO(r,n)):n instanceof ER?(Z(Ds,"Document no longer in limbo: "+n.key),r.Ru.removeReference(n.key,e),r.Ru.containsKey(n.key)||RR(r,n.key)):de(19791,{wu:n})}function aO(r,e){const t=e.key,n=t.path.canonicalString();r.du.get(t)||r.Eu.has(n)||(Z(Ds,"New document in limbo: "+t),r.Eu.add(n),sy(r))}function sy(r){for(;r.Eu.size>0&&r.du.size<r.maxConcurrentLimboResolutions;){const e=r.Eu.values().next().value;r.Eu.delete(e);const t=new oe(De.fromString(e)),n=r.fu.next();r.Au.set(n,new JV(t)),r.du=r.du.insert(t,n),zf(r.remoteStore,new _i(gn(xl(t.path)),n,"TargetPurposeLimboResolution",Pn.ce))}}async function Ci(r,e,t){const n=le(r),s=[],a=[],u=[];n.Tu.isEmpty()||(n.Tu.forEach((d,f)=>{u.push(n.pu(f,e,t).then(m=>{var y;if((m||t)&&n.isPrimaryClient){const w=m?!m.fromCache:(y=t==null?void 0:t.targetChanges.get(f.targetId))==null?void 0:y.current;n.sharedClientState.updateQueryState(f.targetId,w?"current":"not-current")}if(m){s.push(m);const w=$_.As(f.targetId,m);a.push(w)}}))}),await Promise.all(u),n.Pu.H_(s),await async function(f,m){const y=le(f);try{await y.persistence.runTransaction("notifyLocalViewChanges","readwrite",w=>j.forEach(m,E=>j.forEach(E.Es,R=>y.persistence.referenceDelegate.addReference(w,E.targetId,R)).next(()=>j.forEach(E.ds,R=>y.persistence.referenceDelegate.removeReference(w,E.targetId,R)))))}catch(w){if(!Ns(w))throw w;Z(W_,"Failed to update sequence numbers: "+w)}for(const w of m){const E=w.targetId;if(!w.fromCache){const R=y.Ms.get(E),M=R.snapshotVersion,V=R.withLastLimboFreeSnapshotVersion(M);y.Ms=y.Ms.insert(E,V)}}}(n.localStore,a))}async function lO(r,e){const t=le(r);if(!t.currentUser.isEqual(e)){Z(Ds,"User change. New user:",e.toKey());const n=await rR(t.localStore,e);t.currentUser=e,function(a,u){a.mu.forEach(d=>{d.forEach(f=>{f.reject(new J(W.CANCELLED,u))})}),a.mu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Ci(t,n.Ls)}}function uO(r,e){const t=le(r),n=t.Au.get(e);if(n&&n.hu)return Ce().add(n.key);{let s=Ce();const a=t.Iu.get(e);if(!a)return s;for(const u of a){const d=t.Tu.get(u);s=s.unionWith(d.view.nu)}return s}}async function cO(r,e){const t=le(r),n=await cf(t.localStore,e.query,!0),s=e.view.cu(n);return t.isPrimaryClient&&Vg(t,e.targetId,s.au),s}async function hO(r,e){const t=le(r);return aR(t.localStore,e).then(n=>Ci(t,n))}async function dO(r,e,t,n){const s=le(r),a=await function(d,f){const m=le(d),y=le(m.mutationQueue);return m.persistence.runTransaction("Lookup mutation documents","readonly",w=>y.er(w,f).next(E=>E?m.localDocuments.getDocuments(w,E):j.resolve(null)))}(s.localStore,e);a!==null?(t==="pending"?await Ol(s.remoteStore):t==="acknowledged"||t==="rejected"?(iy(s,e,n||null),ry(s,e),function(d,f){le(le(d).mutationQueue).ir(f)}(s.localStore,e)):de(6720,"Unknown batchState",{Su:t}),await Ci(s,a)):Z(Ds,"Cannot apply mutation batch with id: "+e)}async function fO(r,e){const t=le(r);if(qf(t),oy(t),e===!0&&t.gu!==!0){const n=t.sharedClientState.getAllActiveQueryTargets(),s=await OE(t,n.toArray());t.gu=!0,await bg(t.remoteStore,!0);for(const a of s)zf(t.remoteStore,a)}else if(e===!1&&t.gu!==!1){const n=[];let s=Promise.resolve();t.Iu.forEach((a,u)=>{t.sharedClientState.isLocalQueryTarget(u)?n.push(u):s=s.then(()=>(Il(t,u),yl(t.localStore,u,!0))),vl(t.remoteStore,u)}),await s,await OE(t,n),function(u){const d=le(u);d.Au.forEach((f,m)=>{vl(d.remoteStore,m)}),d.Ru.Jr(),d.Au=new Map,d.du=new Ze(oe.comparator)}(t),t.gu=!1,await bg(t.remoteStore,!1)}}async function OE(r,e,t){const n=le(r),s=[],a=[];for(const u of e){let d;const f=n.Iu.get(u);if(f&&f.length!==0){d=await _l(n.localStore,gn(f[0]));for(const m of f){const y=n.Tu.get(m),w=await cO(n,y);w.snapshot&&a.push(w.snapshot)}}else{const m=await oR(n.localStore,u);d=await _l(n.localStore,m),await ny(n,PR(m),u,!1,d.resumeToken)}s.push(d)}return n.Pu.H_(a),s}function PR(r){return uA(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function pO(r){return function(t){return le(le(t).persistence).Ts()}(le(r).localStore)}async function mO(r,e,t,n){const s=le(r);if(s.gu)return void Z(Ds,"Ignoring unexpected query state notification.");const a=s.Iu.get(e);if(a&&a.length>0)switch(t){case"current":case"not-current":{const u=await aR(s.localStore,hA(a[0])),d=Jc.createSynthesizedRemoteEventForCurrentChange(e,t==="current",mt.EMPTY_BYTE_STRING);await Ci(s,u,d);break}case"rejected":await yl(s.localStore,e,!0),Il(s,e,n);break;default:de(64155,t)}}async function gO(r,e,t){const n=qf(r);if(n.gu){for(const s of e){if(n.Iu.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){Z(Ds,"Adding an already active target "+s);continue}const a=await oR(n.localStore,s),u=await _l(n.localStore,a);await ny(n,PR(a),u.targetId,!1,u.resumeToken),zf(n.remoteStore,u)}for(const s of t)n.Iu.has(s)&&await yl(n.localStore,s,!1).then(()=>{vl(n.remoteStore,s),Il(n,s)}).catch(ks)}}function qf(r){const e=le(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=AR.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=uO.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=rO.bind(null,e),e.Pu.H_=WV.bind(null,e.eventManager),e.Pu.yu=GV.bind(null,e.eventManager),e}function oy(r){const e=le(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=iO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=sO.bind(null,e),e}function _O(r,e,t){const n=le(r);(async function(a,u,d){try{const f=await u.getMetadata();if(await function(R,M){const V=le(R),F=It(M.createTime);return V.persistence.runTransaction("hasNewerBundle","readonly",Y=>V.Ii.getBundleMetadata(Y,M.id)).then(Y=>!!Y&&Y.createTime.compareTo(F)>=0)}(a.localStore,f))return await u.close(),d._completeWith(function(R){return{taskState:"Success",documentsLoaded:R.totalDocuments,bytesLoaded:R.totalBytes,totalDocuments:R.totalDocuments,totalBytes:R.totalBytes}}(f)),Promise.resolve(new Set);d._updateProgress(wR(f));const m=new KV(f,u.serializer);let y=await u.bu();for(;y;){const E=await m.Ga(y);E&&d._updateProgress(E),y=await u.bu()}const w=await m.ja(a.localStore);return await Ci(a,w.Ha,void 0),await function(R,M){const V=le(R);return V.persistence.runTransaction("Save bundle","readwrite",F=>V.Ii.saveBundleMetadata(F,M))}(a.localStore,f),d._completeWith(w.progress),Promise.resolve(w.Ja)}catch(f){return Jr(Ds,`Loading bundle failed with ${f}`),d._failWith(f),Promise.resolve(new Set)}})(n,e,t).then(s=>{n.sharedClientState.notifyBundleLoaded(s)})}class Nc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Xc(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return nR(this.persistence,new tR,e.initialUser,this.serializer)}Cu(e){return new B_(Bf.mi,this.serializer)}Du(e){return new dR}async terminate(){var e,t;(e=this.gcScheduler)==null||e.stop(),(t=this.indexBackfillerScheduler)==null||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Nc.provider={build:()=>new Nc};class yO extends Nc{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){ge(this.persistence.referenceDelegate instanceof uf,46915);const n=this.persistence.referenceDelegate.garbageCollector;return new QA(n,e.asyncQueue,t)}Cu(e){const t=this.cacheSizeBytes!==void 0?sn.withCacheSize(this.cacheSizeBytes):sn.DEFAULT;return new B_(n=>uf.mi(n,t),this.serializer)}}class CR extends Nc{constructor(e,t,n){super(),this.xu=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await oy(this.xu.syncEngine),await Ol(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return nR(this.persistence,new tR,e.initialUser,this.serializer)}Fu(e,t){const n=this.persistence.referenceDelegate.garbageCollector;return new QA(n,e.asyncQueue,t)}Mu(e,t){const n=new Pb(t,this.persistence);return new Rb(e.asyncQueue,n)}Cu(e){const t=q_(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?sn.withCacheSize(this.cacheSizeBytes):sn.DEFAULT;return new z_(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,fR(),zd(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new dR}}class vO extends CR{constructor(e,t){super(e,t,!1),this.xu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const t=this.xu.syncEngine;this.sharedClientState instanceof Qm&&(this.sharedClientState.syncEngine={Co:dO.bind(null,t),vo:mO.bind(null,t),Fo:gO.bind(null,t),Ts:pO.bind(null,t),Do:hO.bind(null,t)},await this.sharedClientState.start()),await this.persistence.Ji(async n=>{await fO(this.xu.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}Du(e){const t=fR();if(!Qm.v(t))throw new J(W.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const n=q_(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Qm(t,e.asyncQueue,n,e.clientId,e.initialUser)}}class xc{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>VE(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=lO.bind(null,this.syncEngine),await bg(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new $V}()}createDatastore(e){const t=Xc(e.databaseInfo.databaseId),n=function(a){return new RV(a)}(e.databaseInfo);return function(a,u,d,f){return new NV(a,u,d,f)}(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return function(n,s,a,u,d){return new bV(n,s,a,u,d)}(this.localStore,this.datastore,e.asyncQueue,t=>VE(this.syncEngine,t,0),function(){return PE.v()?new PE:new EV}())}createSyncEngine(e,t){return function(s,a,u,d,f,m,y){const w=new YV(s,a,u,d,f,m);return y&&(w.gu=!0),w}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(s){const a=le(s);Z(Oo,"RemoteStore shutting down."),a.Ea.add(5),await Vl(a),a.Aa.shutdown(),a.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(t=this.eventManager)==null||t.terminate()}}xc.provider={build:()=>new xc};function LE(r,e=10240){let t=0;return{async read(){if(t<r.byteLength){const n={value:r.slice(t,t+e),done:!1};return t+=e,n}return{done:!0}},async cancel(){},releaseLock(){},closed:Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $f{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):wt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wO{constructor(e,t){this.Bu=e,this.serializer=t,this.metadata=new Jt,this.buffer=new Uint8Array,this.Lu=function(){return new TextDecoder("utf-8")}(),this.ku().then(n=>{n&&n.$a()?this.metadata.resolve(n.Qa.metadata):this.metadata.reject(new Error(`The first element of the bundle is not a metadata, it is
             ${JSON.stringify(n==null?void 0:n.Qa)}`))},n=>this.metadata.reject(n))}close(){return this.Bu.cancel()}async getMetadata(){return this.metadata.promise}async bu(){return await this.getMetadata(),this.ku()}async ku(){const e=await this.qu();if(e===null)return null;const t=this.Lu.decode(e),n=Number(t);isNaN(n)&&this.Qu(`length string (${t}) is not valid number`);const s=await this.$u(n);return new HV(JSON.parse(s),e.length+n)}Uu(){return this.buffer.findIndex(e=>e===123)}async qu(){for(;this.Uu()<0&&!await this.Ku(););if(this.buffer.length===0)return null;const e=this.Uu();e<0&&this.Qu("Reached the end of bundle when a length string is expected.");const t=this.buffer.slice(0,e);return this.buffer=this.buffer.slice(e),t}async $u(e){for(;this.buffer.length<e;)await this.Ku()&&this.Qu("Reached the end of bundle when more is expected.");const t=this.Lu.decode(this.buffer.slice(0,e));return this.buffer=this.buffer.slice(e),t}Qu(e){throw this.Bu.cancel(),new Error(`Invalid bundle format: ${e}`)}async Ku(){const e=await this.Bu.read();if(!e.done){const t=new Uint8Array(this.buffer.length+e.value.length);t.set(this.buffer),t.set(e.value,this.buffer.length),this.buffer=t}return e.done}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IO{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new J(W.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await async function(s,a){const u=le(s),d={documents:a.map(w=>Cc(u.serializer,w))},f=await u.Ho("BatchGetDocuments",u.serializer.databaseId,De.emptyPath(),d,a.length),m=new Map;f.forEach(w=>{const E=DD(u.serializer,w);m.set(E.key.toString(),E)});const y=[];return a.forEach(w=>{const E=m.get(w.toString());ge(!!E,55234,{key:w}),y.push(E)}),y}(this.datastore,e);return t.forEach(n=>this.recordVersion(n)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Dl(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,n)=>{const s=oe.fromPath(n);this.mutations.push(new x_(s,this.precondition(s)))}),await async function(n,s){const a=le(n),u={writes:s.map(d=>kc(a.serializer,d))};await a.Go("Commit",a.serializer.databaseId,De.emptyPath(),u)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw de(50498,{Gu:e.constructor.name});t=ve.min()}const n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new J(W.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(ve.min())?ut.exists(!1):ut.updateTime(t):ut.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(ve.min()))throw new J(W.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ut.updateTime(t)}return ut.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EO{constructor(e,t,n,s,a){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=s,this.deferred=a,this.zu=n.maxAttempts,this.M_=new H_(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new IO(this.datastore),t=this.Hu(e);t&&t.then(n=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(n)}).catch(s=>{this.Yu(s)}))}).catch(n=>{this.Yu(n)})})}Hu(e){try{const t=this.updateFunction(e);return!$c(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!SA(t)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ss="FirestoreClient";class TO{constructor(e,t,n,s,a){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this.databaseInfo=s,this.user=zt.UNAUTHENTICATED,this.clientId=__.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=a,this.authCredentials.start(n,async u=>{Z(Ss,"Received user=",u.uid),await this.authCredentialListener(u),this.user=u}),this.appCheckCredentials.start(n,u=>(Z(Ss,"Received new app check token=",u),this.appCheckCredentialListener(u,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Jt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const n=Ml(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}}async function Ym(r,e){r.asyncQueue.verifyOperationInProgress(),Z(Ss,"Initializing OfflineComponentProvider");const t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await rR(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function ME(r,e){r.asyncQueue.verifyOperationInProgress();const t=await ay(r);Z(Ss,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>kE(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>kE(e.remoteStore,s)),r._onlineComponents=e}async function ay(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){Z(Ss,"Using user provided OfflineComponentProvider");try{await Ym(r,r._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(s){return s.name==="FirebaseError"?s.code===W.FAILED_PRECONDITION||s.code===W.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(t))throw t;Jr("Error using user provided cache. Falling back to memory cache: "+t),await Ym(r,new Nc)}}else Z(Ss,"Using default OfflineComponentProvider"),await Ym(r,new yO(void 0));return r._offlineComponents}async function Wf(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(Z(Ss,"Using user provided OnlineComponentProvider"),await ME(r,r._uninitializedComponentsProvider._online)):(Z(Ss,"Using default OnlineComponentProvider"),await ME(r,new xc))),r._onlineComponents}function kR(r){return ay(r).then(e=>e.persistence)}function ly(r){return ay(r).then(e=>e.localStore)}function NR(r){return Wf(r).then(e=>e.remoteStore)}function uy(r){return Wf(r).then(e=>e.syncEngine)}function SO(r){return Wf(r).then(e=>e.datastore)}async function El(r){const e=await Wf(r),t=e.eventManager;return t.onListen=XV.bind(null,e.syncEngine),t.onUnlisten=eO.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=ZV.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=tO.bind(null,e.syncEngine),t}function AO(r){return r.asyncQueue.enqueue(async()=>{const e=await kR(r),t=await NR(r);return e.setNetworkEnabled(!0),function(s){const a=le(s);return a.Ea.delete(0),Zc(a)}(t)})}function RO(r){return r.asyncQueue.enqueue(async()=>{const e=await kR(r),t=await NR(r);return e.setNetworkEnabled(!1),async function(s){const a=le(s);a.Ea.add(0),await Vl(a),a.Ra.set("Offline")}(t)})}function PO(r,e){const t=new Jt;return r.asyncQueue.enqueueAndForget(async()=>async function(s,a,u){try{const d=await function(m,y){const w=le(m);return w.persistence.runTransaction("read document","readonly",E=>w.localDocuments.getDocument(E,y))}(s,a);d.isFoundDocument()?u.resolve(d):d.isNoDocument()?u.resolve(null):u.reject(new J(W.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(d){const f=Ml(d,`Failed to get document '${a} from cache`);u.reject(f)}}(await ly(r),e,t)),t.promise}function xR(r,e,t={}){const n=new Jt;return r.asyncQueue.enqueueAndForget(async()=>function(a,u,d,f,m){const y=new $f({next:E=>{y.Nu(),u.enqueueAndForget(()=>Z_(a,w));const R=E.docs.has(d);!R&&E.fromCache?m.reject(new J(W.UNAVAILABLE,"Failed to get document because the client is offline.")):R&&E.fromCache&&f&&f.source==="server"?m.reject(new J(W.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):m.resolve(E)},error:E=>m.reject(E)}),w=new ty(xl(d.path),y,{includeMetadataChanges:!0,qa:!0});return X_(a,w)}(await El(r),r.asyncQueue,e,t,n)),n.promise}function CO(r,e){const t=new Jt;return r.asyncQueue.enqueueAndForget(async()=>async function(s,a,u){try{const d=await cf(s,a,!0),f=new TR(a,d.Qs),m=f.ru(d.documents),y=f.applyChanges(m,!1);u.resolve(y.snapshot)}catch(d){const f=Ml(d,`Failed to execute query '${a} against cache`);u.reject(f)}}(await ly(r),e,t)),t.promise}function bR(r,e,t={}){const n=new Jt;return r.asyncQueue.enqueueAndForget(async()=>function(a,u,d,f,m){const y=new $f({next:E=>{y.Nu(),u.enqueueAndForget(()=>Z_(a,w)),E.fromCache&&f.source==="server"?m.reject(new J(W.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):m.resolve(E)},error:E=>m.reject(E)}),w=new ty(d,y,{includeMetadataChanges:!0,qa:!0});return X_(a,w)}(await El(r),r.asyncQueue,e,t,n)),n.promise}function kO(r,e){const t=new $f(e);return r.asyncQueue.enqueueAndForget(async()=>function(s,a){le(s).Ca.add(a),a.next()}(await El(r),t)),()=>{t.Nu(),r.asyncQueue.enqueueAndForget(async()=>function(s,a){le(s).Ca.delete(a)}(await El(r),t))}}function NO(r,e,t,n){const s=function(u,d){let f;return f=typeof u=="string"?RA().encode(u):u,function(y,w){return new wO(y,w)}(function(y,w){if(y instanceof Uint8Array)return LE(y,w);if(y instanceof ArrayBuffer)return LE(new Uint8Array(y),w);if(y instanceof ReadableStream)return y.getReader();throw new Error("Source of `toByteStreamReader` has to be a ArrayBuffer or ReadableStream")}(f),d)}(t,Xc(e));r.asyncQueue.enqueueAndForget(async()=>{_O(await uy(r),s,n)})}function xO(r,e){return r.asyncQueue.enqueue(async()=>function(n,s){const a=le(n);return a.persistence.runTransaction("Get named query","readonly",u=>a.Ii.getNamedQuery(u,s))}(await ly(r),e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DR(r){const e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FE=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VR="firestore.googleapis.com",UE=!0;class jE{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new J(W.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=VR,this.ssl=UE}else this.host=e.host,this.ssl=e.ssl??UE;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=WA;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<XD)throw new J(W.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}PS("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=DR(e.experimentalLongPollingOptions??{}),function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new J(W.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new J(W.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new J(W.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(n,s){return n.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class eh{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new jE({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new J(W.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new J(W.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new jE(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new pb;switch(n.type){case"firstParty":return new yb(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new J(W.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const n=FE.get(t);n&&(Z("ComponentProvider","Removing Datastore"),FE.delete(t),n.terminate())}(this),Promise.resolve()}}function bO(r,e,t,n={}){var m;r=$e(r,eh);const s=Al(e),a=r._getSettings(),u={...a,emulatorOptions:r._getEmulatorOptions()},d=`${e}:${t}`;s&&(ZE(`https://${d}`),eT("Firestore",!0)),a.host!==VR&&a.host!==d&&Jr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const f={...a,host:d,ssl:s,emulatorOptions:n};if(!ps(f,u)&&(r._setSettings(f),n.mockUserToken)){let y,w;if(typeof n.mockUserToken=="string")y=n.mockUserToken,w=zt.MOCK_USER;else{y=x0(n.mockUserToken,(m=r._app)==null?void 0:m.options.projectId);const E=n.mockUserToken.sub||n.mockUserToken.user_id;if(!E)throw new J(W.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");w=new zt(E)}r._authCredentials=new mb(new AS(y,w))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _n=class OR{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new OR(this.firestore,e,this._query)}},Xe=class Ju{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new fs(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Ju(this.firestore,e,this._key)}toJSON(){return{type:Ju._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(qc(t,Ju._jsonSchema))return new Ju(e,n||null,new oe(De.fromString(t.referencePath)))}};Xe._jsonSchemaVersion="firestore/documentReference/1.0",Xe._jsonSchema={type:Pt("string",Xe._jsonSchemaVersion),referencePath:Pt("string")};let fs=class LR extends _n{constructor(e,t,n){super(e,t,xl(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Xe(this.firestore,null,new oe(e))}withConverter(e){return new LR(this.firestore,e,this._path)}};function MR(r,e,...t){if(r=Se(r),y_("collection","path",e),r instanceof eh){const n=De.fromString(e,...t);return CI(n),new fs(r,null,n)}{if(!(r instanceof Xe||r instanceof fs))throw new J(W.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(De.fromString(e,...t));return CI(n),new fs(r.firestore,null,n)}}function DO(r,e){if(r=$e(r,eh),y_("collectionGroup","collection id",e),e.indexOf("/")>=0)throw new J(W.INVALID_ARGUMENT,`Invalid collection ID '${e}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new _n(r,null,function(n){return new Ai(De.emptyPath(),n)}(e))}function pf(r,e,...t){if(r=Se(r),arguments.length===1&&(e=__.newId()),y_("doc","path",e),r instanceof eh){const n=De.fromString(e,...t);return PI(n),new Xe(r,null,new oe(n))}{if(!(r instanceof Xe||r instanceof fs))throw new J(W.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(De.fromString(e,...t));return PI(n),new Xe(r.firestore,r instanceof fs?r.converter:null,new oe(n))}}function FR(r,e){return r=Se(r),e=Se(e),(r instanceof Xe||r instanceof fs)&&(e instanceof Xe||e instanceof fs)&&r.firestore===e.firestore&&r.path===e.path&&r.converter===e.converter}function UR(r,e){return r=Se(r),e=Se(e),r instanceof _n&&e instanceof _n&&r.firestore===e.firestore&&Hc(r._query,e._query)&&r.converter===e.converter}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BE="AsyncQueue";class zE{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new H_(this,"async_queue_retry"),this._c=()=>{const n=zd();n&&Z(BE,"Visibility state changed to "+n.visibilityState),this.M_.w_()},this.ac=e;const t=zd();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const t=zd();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const t=new Jt;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Ns(e))throw e;Z(BE,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const t=this.ac.then(()=>(this.rc=!0,e().catch(n=>{throw this.nc=n,this.rc=!1,wt("INTERNAL UNHANDLED ERROR: ",qE(n)),n}).then(n=>(this.rc=!1,n))));return this.ac=t,t}enqueueAfterDelay(e,t,n){this.uc(),this.oc.indexOf(e)>-1&&(t=0);const s=Y_.createAndSchedule(this,e,t,n,a=>this.hc(a));return this.tc.push(s),s}uc(){this.nc&&de(47125,{Pc:qE(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(const t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const t=this.tc.indexOf(e);this.tc.splice(t,1)}}function qE(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Og(r){return function(t,n){if(typeof t!="object"||t===null)return!1;const s=t;for(const a of n)if(a in s&&typeof s[a]=="function")return!0;return!1}(r,["next","error","complete"])}class VO{constructor(){this._progressObserver={},this._taskCompletionResolver=new Jt,this._lastProgress={taskState:"Running",totalBytes:0,totalDocuments:0,bytesLoaded:0,documentsLoaded:0}}onProgress(e,t,n){this._progressObserver={next:e,error:t,complete:n}}catch(e){return this._taskCompletionResolver.promise.catch(e)}then(e,t){return this._taskCompletionResolver.promise.then(e,t)}_completeWith(e){this._updateProgress(e),this._progressObserver.complete&&this._progressObserver.complete(),this._taskCompletionResolver.resolve(e)}_failWith(e){this._lastProgress.taskState="Error",this._progressObserver.next&&this._progressObserver.next(this._lastProgress),this._progressObserver.error&&this._progressObserver.error(e),this._taskCompletionResolver.reject(e)}_updateProgress(e){this._lastProgress=e,this._progressObserver.next&&this._progressObserver.next(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OO=-1;let Et=class extends eh{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new zE,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new zE(e),this._firestoreClient=void 0,await e}}};function ln(r){if(r._terminated)throw new J(W.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||jR(r),r._firestoreClient}function jR(r){var n,s,a;const e=r._freezeSettings(),t=function(d,f,m,y){return new nD(d,f,m,y.host,y.ssl,y.experimentalForceLongPolling,y.experimentalAutoDetectLongPolling,DR(y.experimentalLongPollingOptions),y.useFetchStreams,y.isUsingEmulator)}(r._databaseId,((n=r._app)==null?void 0:n.options.appId)||"",r._persistenceKey,e);r._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((a=e.localCache)!=null&&a._onlineComponentProvider)&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new TO(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&function(d){const f=d==null?void 0:d._online.build();return{_offline:d==null?void 0:d._offline.build(f),_online:f}}(r._componentsProvider))}function LO(r,e){Jr("enableIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");const t=r._freezeSettings();return BR(r,xc.provider,{build:n=>new CR(n,t.cacheSizeBytes,e==null?void 0:e.forceOwnership)}),Promise.resolve()}async function MO(r){Jr("enableMultiTabIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");const e=r._freezeSettings();BR(r,xc.provider,{build:t=>new vO(t,e.cacheSizeBytes)})}function BR(r,e,t){if((r=$e(r,Et))._firestoreClient||r._terminated)throw new J(W.FAILED_PRECONDITION,"Firestore has already been started and persistence can no longer be enabled. You can only enable persistence before calling any other methods on a Firestore object.");if(r._componentsProvider||r._getSettings().localCache)throw new J(W.FAILED_PRECONDITION,"SDK cache is already specified.");r._componentsProvider={_online:e,_offline:t},jR(r)}function FO(r){if(r._initialized&&!r._terminated)throw new J(W.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");const e=new Jt;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await async function(n){if(!Wr.v())return Promise.resolve();const s=n+eR;await Wr.delete(s)}(q_(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function UO(r){return function(t){const n=new Jt;return t.asyncQueue.enqueueAndForget(async()=>oO(await uy(t),n)),n.promise}(ln(r=$e(r,Et)))}function jO(r){return AO(ln(r=$e(r,Et)))}function BO(r){return RO(ln(r=$e(r,Et)))}function zO(r,e){const t=ln(r=$e(r,Et)),n=new VO;return NO(t,r._databaseId,e,n),n}function qO(r,e){return xO(ln(r=$e(r,Et)),e).then(t=>t?new _n(r,null,t.query):null)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class on{constructor(e){this._byteString=e}static fromBase64String(e){try{return new on(mt.fromBase64String(e))}catch(t){throw new J(W.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new on(mt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:on._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(qc(e,on._jsonSchema))return on.fromBase64String(e.bytes)}}on._jsonSchemaVersion="firestore/bytes/1.0",on._jsonSchema={type:Pt("string",on._jsonSchemaVersion),bytes:Pt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let As=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new J(W.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new lt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Uo=class{constructor(e){this._methodName=e}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wr{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new J(W.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new J(W.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Pe(this._lat,e._lat)||Pe(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:wr._jsonSchemaVersion}}static fromJSON(e){if(qc(e,wr._jsonSchema))return new wr(e.latitude,e.longitude)}}wr._jsonSchemaVersion="firestore/geoPoint/1.0",wr._jsonSchema={type:Pt("string",wr._jsonSchemaVersion),latitude:Pt("number"),longitude:Pt("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hr{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(n,s){if(n.length!==s.length)return!1;for(let a=0;a<n.length;++a)if(n[a]!==s[a])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Hr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(qc(e,Hr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new Hr(e.vectorValues);throw new J(W.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Hr._jsonSchemaVersion="firestore/vectorValue/1.0",Hr._jsonSchema={type:Pt("string",Hr._jsonSchemaVersion),vectorValues:Pt("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $O=/^__.*__$/;class WO{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new Pi(e,this.data,this.fieldMask,t,this.fieldTransforms):new bl(e,this.data,t,this.fieldTransforms)}}class zR{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new Pi(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function qR(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw de(40011,{Ac:r})}}class Gf{constructor(e,t,n,s,a,u){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,a===void 0&&this.Rc(),this.fieldTransforms=a||[],this.fieldMask=u||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new Gf({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const t=(s=this.path)==null?void 0:s.child(e),n=this.Vc({path:t,fc:!1});return n.gc(e),n}yc(e){var s;const t=(s=this.path)==null?void 0:s.child(e),n=this.Vc({path:t,fc:!1});return n.Rc(),n}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return mf(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(qR(this.Ac)&&$O.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class GO{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Xc(e)}Cc(e,t,n,s=!1){return new Gf({Ac:e,methodName:t,Dc:n,path:lt.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function jo(r){const e=r._freezeSettings(),t=Xc(r._databaseId);return new GO(r._databaseId,!!e.ignoreUndefinedProperties,t)}function Hf(r,e,t,n,s,a={}){const u=r.Cc(a.merge||a.mergeFields?2:0,e,t,s);gy("Data must be an object, but it was:",u,n);const d=GR(n,u);let f,m;if(a.merge)f=new Cn(u.fieldMask),m=u.fieldTransforms;else if(a.mergeFields){const y=[];for(const w of a.mergeFields){const E=Lg(e,w,t);if(!u.contains(E))throw new J(W.INVALID_ARGUMENT,`Field '${E}' is specified in your field mask but missing from your input data.`);KR(y,E)||y.push(E)}f=new Cn(y),m=u.fieldTransforms.filter(w=>f.covers(w.field))}else f=null,m=u.fieldTransforms;return new WO(new Qt(d),f,m)}class th extends Uo{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof th}}function $R(r,e,t){return new Gf({Ac:3,Dc:e.settings.Dc,methodName:r._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class cy extends Uo{_toFieldTransform(e){return new Qc(e.path,new pl)}isEqual(e){return e instanceof cy}}class hy extends Uo{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=$R(this,e,!0),n=this.vc.map(a=>Bo(a,t)),s=new No(n);return new Qc(e.path,s)}isEqual(e){return e instanceof hy&&ps(this.vc,e.vc)}}class dy extends Uo{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=$R(this,e,!0),n=this.vc.map(a=>Bo(a,t)),s=new xo(n);return new Qc(e.path,s)}isEqual(e){return e instanceof dy&&ps(this.vc,e.vc)}}class fy extends Uo{constructor(e,t){super(e),this.Fc=t}_toFieldTransform(e){const t=new ml(e.serializer,_A(e.serializer,this.Fc));return new Qc(e.path,t)}isEqual(e){return e instanceof fy&&this.Fc===e.Fc}}function py(r,e,t,n){const s=r.Cc(1,e,t);gy("Data must be an object, but it was:",s,n);const a=[],u=Qt.empty();xs(n,(f,m)=>{const y=_y(e,f,t);m=Se(m);const w=s.yc(y);if(m instanceof th)a.push(y);else{const E=Bo(m,w);E!=null&&(a.push(y),u.set(y,E))}});const d=new Cn(a);return new zR(u,d,s.fieldTransforms)}function my(r,e,t,n,s,a){const u=r.Cc(1,e,t),d=[Lg(e,n,t)],f=[s];if(a.length%2!=0)throw new J(W.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let E=0;E<a.length;E+=2)d.push(Lg(e,a[E])),f.push(a[E+1]);const m=[],y=Qt.empty();for(let E=d.length-1;E>=0;--E)if(!KR(m,d[E])){const R=d[E];let M=f[E];M=Se(M);const V=u.yc(R);if(M instanceof th)m.push(R);else{const F=Bo(M,V);F!=null&&(m.push(R),y.set(R,F))}}const w=new Cn(m);return new zR(y,w,u.fieldTransforms)}function WR(r,e,t,n=!1){return Bo(t,r.Cc(n?4:3,e))}function Bo(r,e){if(HR(r=Se(r)))return gy("Unsupported field value:",e,r),GR(r,e);if(r instanceof Uo)return function(n,s){if(!qR(s.Ac))throw s.Sc(`${n._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${n._methodName}() is not currently supported inside arrays`);const a=n._toFieldTransform(s);a&&s.fieldTransforms.push(a)}(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(n,s){const a=[];let u=0;for(const d of n){let f=Bo(d,s.wc(u));f==null&&(f={nullValue:"NULL_VALUE"}),a.push(f),u++}return{arrayValue:{values:a}}}(r,e)}return function(n,s){if((n=Se(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return _A(s.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){const a=We.fromDate(n);return{timestampValue:gl(s.serializer,a)}}if(n instanceof We){const a=new We(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:gl(s.serializer,a)}}if(n instanceof wr)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof on)return{bytesValue:kA(s.serializer,n._byteString)};if(n instanceof Xe){const a=s.databaseId,u=n.firestore._databaseId;if(!u.isEqual(a))throw s.Sc(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:L_(n.firestore._databaseId||s.databaseId,n._key.path)}}if(n instanceof Hr)return function(u,d){return{mapValue:{fields:{[A_]:{stringValue:R_},[hl]:{arrayValue:{values:u.toArray().map(m=>{if(typeof m!="number")throw d.Sc("VectorValues must only contain numeric values.");return N_(d.serializer,m)})}}}}}}(n,s);throw s.Sc(`Unsupported field value: ${kf(n)}`)}(r,e)}function GR(r,e){const t={};return GS(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):xs(r,(n,s)=>{const a=Bo(s,e.mc(n));a!=null&&(t[n]=a)}),{mapValue:{fields:t}}}function HR(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof We||r instanceof wr||r instanceof on||r instanceof Xe||r instanceof Uo||r instanceof Hr)}function gy(r,e,t){if(!HR(t)||!CS(t)){const n=kf(t);throw n==="an object"?e.Sc(r+" a custom object"):e.Sc(r+" "+n)}}function Lg(r,e,t){if((e=Se(e))instanceof As)return e._internalPath;if(typeof e=="string")return _y(r,e);throw mf("Field path arguments must be of type string or ",r,!1,void 0,t)}const HO=new RegExp("[~\\*/\\[\\]]");function _y(r,e,t){if(e.search(HO)>=0)throw mf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new As(...e.split("."))._internalPath}catch{throw mf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function mf(r,e,t,n,s){const a=n&&!n.isEmpty(),u=s!==void 0;let d=`Function ${e}() called with invalid data`;t&&(d+=" (via `toFirestore()`)"),d+=". ";let f="";return(a||u)&&(f+=" (found",a&&(f+=` in field ${n}`),u&&(f+=` in document ${s}`),f+=")"),new J(W.INVALID_ARGUMENT,d+r+f)}function KR(r,e){return r.some(t=>t.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bc{constructor(e,t,n,s,a){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=a}get id(){return this._key.path.lastSegment()}get ref(){return new Xe(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new KO(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Kf("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class KO extends bc{data(){return super.data()}}function Kf(r,e){return typeof e=="string"?_y(r,e):e instanceof As?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QR(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new J(W.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class yy{}class nh extends yy{}function is(r,e,...t){let n=[];e instanceof yy&&n.push(e),n=n.concat(t),function(a){const u=a.filter(f=>f instanceof vy).length,d=a.filter(f=>f instanceof Qf).length;if(u>1||u>0&&d>0)throw new J(W.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(n);for(const s of n)r=s._apply(r);return r}class Qf extends nh{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new Qf(e,t,n)}_apply(e){const t=this._parse(e);return YR(e._query,t),new _n(e.firestore,e.converter,Eg(e._query,t))}_parse(e){const t=jo(e.firestore);return function(a,u,d,f,m,y,w){let E;if(m.isKeyField()){if(y==="array-contains"||y==="array-contains-any")throw new J(W.INVALID_ARGUMENT,`Invalid Query. You can't perform '${y}' queries on documentId().`);if(y==="in"||y==="not-in"){WE(w,y);const M=[];for(const V of w)M.push($E(f,a,V));E={arrayValue:{values:M}}}else E=$E(f,a,w)}else y!=="in"&&y!=="not-in"&&y!=="array-contains-any"||WE(w,y),E=WR(d,u,w,y==="in"||y==="not-in");return Ve.create(m,y,E)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function QO(r,e,t){const n=e,s=Kf("where",r);return Qf._create(s,n,t)}class vy extends yy{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new vy(e,t)}_parse(e){const t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:He.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:(function(s,a){let u=s;const d=a.getFlattenedFilters();for(const f of d)YR(u,f),u=Eg(u,f)}(e._query,t),new _n(e.firestore,e.converter,Eg(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class wy extends nh{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new wy(e,t)}_apply(e){const t=function(s,a,u){if(s.startAt!==null)throw new J(W.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new J(W.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Pc(a,u)}(e._query,this._field,this._direction);return new _n(e.firestore,e.converter,function(s,a){const u=s.explicitOrderBy.concat([a]);return new Ai(s.path,s.collectionGroup,u,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)}(e._query,t))}}function JO(r,e="asc"){const t=e,n=Kf("orderBy",r);return wy._create(n,t)}class Jf extends nh{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new Jf(e,t,n)}_apply(e){return new _n(e.firestore,e.converter,sf(e._query,this._limit,this._limitType))}}function YO(r){return kS("limit",r),Jf._create("limit",r,"F")}function XO(r){return kS("limitToLast",r),Jf._create("limitToLast",r,"L")}class Yf extends nh{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new Yf(e,t,n)}_apply(e){const t=JR(e,this.type,this._docOrFields,this._inclusive);return new _n(e.firestore,e.converter,function(s,a){return new Ai(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),s.limit,s.limitType,a,s.endAt)}(e._query,t))}}function ZO(...r){return Yf._create("startAt",r,!0)}function e2(...r){return Yf._create("startAfter",r,!1)}class Xf extends nh{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new Xf(e,t,n)}_apply(e){const t=JR(e,this.type,this._docOrFields,this._inclusive);return new _n(e.firestore,e.converter,function(s,a){return new Ai(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),s.limit,s.limitType,s.startAt,a)}(e._query,t))}}function t2(...r){return Xf._create("endBefore",r,!1)}function n2(...r){return Xf._create("endAt",r,!0)}function JR(r,e,t,n){if(t[0]=Se(t[0]),t[0]instanceof bc)return function(a,u,d,f,m){if(!f)throw new J(W.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${d}().`);const y=[];for(const w of Za(a))if(w.field.isKeyField())y.push(Co(u,f.key));else{const E=f.data.field(w.field);if(Vf(E))throw new J(W.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+w.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(E===null){const R=w.field.canonicalString();throw new J(W.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${R}' (used as the orderBy) does not exist.`)}y.push(E)}return new Es(y,m)}(r._query,r.firestore._databaseId,e,t[0]._document,n);{const s=jo(r.firestore);return function(u,d,f,m,y,w){const E=u.explicitOrderBy;if(y.length>E.length)throw new J(W.INVALID_ARGUMENT,`Too many arguments provided to ${m}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const R=[];for(let M=0;M<y.length;M++){const V=y[M];if(E[M].field.isKeyField()){if(typeof V!="string")throw new J(W.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${m}(), but got a ${typeof V}`);if(!C_(u)&&V.indexOf("/")!==-1)throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${m}() must be a plain document ID, but '${V}' contains a slash.`);const F=u.path.child(De.fromString(V));if(!oe.isDocumentKey(F))throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${m}() must result in a valid document path, but '${F}' is not because it contains an odd number of segments.`);const Y=new oe(F);R.push(Co(d,Y))}else{const F=WR(f,m,V);R.push(F)}}return new Es(R,w)}(r._query,r.firestore._databaseId,s,e,t,n)}}function $E(r,e,t){if(typeof(t=Se(t))=="string"){if(t==="")throw new J(W.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!C_(e)&&t.indexOf("/")!==-1)throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const n=e.path.child(De.fromString(t));if(!oe.isDocumentKey(n))throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return Co(r,new oe(n))}if(t instanceof Xe)return Co(r,t._key);throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${kf(t)}.`)}function WE(r,e){if(!Array.isArray(r)||r.length===0)throw new J(W.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function YR(r,e){const t=function(s,a){for(const u of s)for(const d of u.getFlattenedFilters())if(a.indexOf(d.op)>=0)return d.op;return null}(r.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new J(W.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new J(W.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Iy{convertValue(e,t="none"){switch(ws(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ot(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Ei(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw de(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const n={};return xs(e,(s,a)=>{n[s]=this.convertValue(a,t)}),n}convertVectorValue(e){var n,s,a;const t=(a=(s=(n=e.fields)==null?void 0:n[hl].arrayValue)==null?void 0:s.values)==null?void 0:a.map(u=>ot(u.doubleValue));return new Hr(t)}convertGeoPoint(e){return new wr(ot(e.latitude),ot(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":const n=Of(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Sc(e));default:return null}}convertTimestamp(e){const t=Ii(e);return new We(t.seconds,t.nanos)}convertDocumentKey(e,t){const n=De.fromString(e);ge(jA(n),9688,{name:e});const s=new vs(n.get(1),n.get(3)),a=new oe(n.popFirst(5));return s.isEqual(t)||wt(`Document ${a} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),a}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zf(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}class r2 extends Iy{constructor(e){super(),this.firestore=e}convertBytes(e){return new on(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Xe(this.firestore,null,t)}}class wo{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}let Zn=class XR extends bc{constructor(e,t,n,s,a,u){super(e,t,n,s,u),this._firestore=e,this._firestoreImpl=e,this.metadata=a}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new hc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const n=this._document.data.field(Kf("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new J(W.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=XR._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};Zn._jsonSchemaVersion="firestore/documentSnapshot/1.0",Zn._jsonSchema={type:Pt("string",Zn._jsonSchemaVersion),bundleSource:Pt("string","DocumentSnapshot"),bundleName:Pt("string"),bundle:Pt("string")};let hc=class extends Zn{data(e={}){return super.data(e)}},Ir=class ZR{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new wo(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new hc(this._firestore,this._userDataWriter,n.key,n,new wo(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new J(W.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(s,a){if(s._snapshot.oldDocs.isEmpty()){let u=0;return s._snapshot.docChanges.map(d=>{const f=new hc(s._firestore,s._userDataWriter,d.doc.key,d.doc,new wo(s._snapshot.mutatedKeys.has(d.doc.key),s._snapshot.fromCache),s.query.converter);return d.doc,{type:"added",doc:f,oldIndex:-1,newIndex:u++}})}{let u=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(d=>a||d.type!==3).map(d=>{const f=new hc(s._firestore,s._userDataWriter,d.doc.key,d.doc,new wo(s._snapshot.mutatedKeys.has(d.doc.key),s._snapshot.fromCache),s.query.converter);let m=-1,y=-1;return d.type!==0&&(m=u.indexOf(d.doc.key),u=u.delete(d.doc.key)),d.type!==1&&(u=u.add(d.doc),y=u.indexOf(d.doc.key)),{type:i2(d.type),doc:f,oldIndex:m,newIndex:y}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new J(W.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=ZR._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=__.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],n=[],s=[];return this.docs.forEach(a=>{a._document!==null&&(t.push(a._document),n.push(this._userDataWriter.convertObjectMap(a._document.data.value.mapValue.fields,"previous")),s.push(a.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function i2(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return de(61501,{type:r})}}function eP(r,e){return r instanceof Zn&&e instanceof Zn?r._firestore===e._firestore&&r._key.isEqual(e._key)&&(r._document===null?e._document===null:r._document.isEqual(e._document))&&r._converter===e._converter:r instanceof Ir&&e instanceof Ir&&r._firestore===e._firestore&&UR(r.query,e.query)&&r.metadata.isEqual(e.metadata)&&r._snapshot.isEqual(e._snapshot)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function s2(r){r=$e(r,Xe);const e=$e(r.firestore,Et);return xR(ln(e),r._key).then(t=>Ey(e,r,t))}Ir._jsonSchemaVersion="firestore/querySnapshot/1.0",Ir._jsonSchema={type:Pt("string",Ir._jsonSchemaVersion),bundleSource:Pt("string","QuerySnapshot"),bundleName:Pt("string"),bundle:Pt("string")};class zo extends Iy{constructor(e){super(),this.firestore=e}convertBytes(e){return new on(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Xe(this.firestore,null,t)}}function o2(r){r=$e(r,Xe);const e=$e(r.firestore,Et),t=ln(e),n=new zo(e);return PO(t,r._key).then(s=>new Zn(e,n,r._key,s,new wo(s!==null&&s.hasLocalMutations,!0),r.converter))}function a2(r){r=$e(r,Xe);const e=$e(r.firestore,Et);return xR(ln(e),r._key,{source:"server"}).then(t=>Ey(e,r,t))}function l2(r){r=$e(r,_n);const e=$e(r.firestore,Et),t=ln(e),n=new zo(e);return QR(r._query),bR(t,r._query).then(s=>new Ir(e,n,r,s))}function u2(r){r=$e(r,_n);const e=$e(r.firestore,Et),t=ln(e),n=new zo(e);return CO(t,r._query).then(s=>new Ir(e,n,r,s))}function c2(r){r=$e(r,_n);const e=$e(r.firestore,Et),t=ln(e),n=new zo(e);return bR(t,r._query,{source:"server"}).then(s=>new Ir(e,n,r,s))}function GE(r,e,t){r=$e(r,Xe);const n=$e(r.firestore,Et),s=Zf(r.converter,e,t);return rh(n,[Hf(jo(n),"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,ut.none())])}function HE(r,e,t,...n){r=$e(r,Xe);const s=$e(r.firestore,Et),a=jo(s);let u;return u=typeof(e=Se(e))=="string"||e instanceof As?my(a,"updateDoc",r._key,e,t,n):py(a,"updateDoc",r._key,e),rh(s,[u.toMutation(r._key,ut.exists(!0))])}function h2(r){return rh($e(r.firestore,Et),[new Dl(r._key,ut.none())])}function d2(r,e){const t=$e(r.firestore,Et),n=pf(r),s=Zf(r.converter,e);return rh(t,[Hf(jo(r.firestore),"addDoc",n._key,s,r.converter!==null,{}).toMutation(n._key,ut.exists(!1))]).then(()=>n)}function tP(r,...e){var f,m,y;r=Se(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||Og(e[n])||(t=e[n++]);const s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(Og(e[n])){const w=e[n];e[n]=(f=w.next)==null?void 0:f.bind(w),e[n+1]=(m=w.error)==null?void 0:m.bind(w),e[n+2]=(y=w.complete)==null?void 0:y.bind(w)}let a,u,d;if(r instanceof Xe)u=$e(r.firestore,Et),d=xl(r._key.path),a={next:w=>{e[n]&&e[n](Ey(u,r,w))},error:e[n+1],complete:e[n+2]};else{const w=$e(r,_n);u=$e(w.firestore,Et),d=w._query;const E=new zo(u);a={next:R=>{e[n]&&e[n](new Ir(u,E,w,R))},error:e[n+1],complete:e[n+2]},QR(r._query)}return function(E,R,M,V){const F=new $f(V),Y=new ty(R,F,M);return E.asyncQueue.enqueueAndForget(async()=>X_(await El(E),Y)),()=>{F.Nu(),E.asyncQueue.enqueueAndForget(async()=>Z_(await El(E),Y))}}(ln(u),d,s,a)}function f2(r,e){return kO(ln(r=$e(r,Et)),Og(e)?e:{next:e})}function rh(r,e){return function(n,s){const a=new Jt;return n.asyncQueue.enqueueAndForget(async()=>nO(await uy(n),s,a)),a.promise}(ln(r),e)}function Ey(r,e,t){const n=t.docs.get(e._key),s=new zo(r);return new Zn(r,s,e._key,n,new wo(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p2={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let m2=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=jo(e)}set(e,t,n){this._verifyNotCommitted();const s=ls(e,this._firestore),a=Zf(s.converter,t,n),u=Hf(this._dataReader,"WriteBatch.set",s._key,a,s.converter!==null,n);return this._mutations.push(u.toMutation(s._key,ut.none())),this}update(e,t,n,...s){this._verifyNotCommitted();const a=ls(e,this._firestore);let u;return u=typeof(t=Se(t))=="string"||t instanceof As?my(this._dataReader,"WriteBatch.update",a._key,t,n,s):py(this._dataReader,"WriteBatch.update",a._key,t),this._mutations.push(u.toMutation(a._key,ut.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=ls(e,this._firestore);return this._mutations=this._mutations.concat(new Dl(t._key,ut.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new J(W.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function ls(r,e){if((r=Se(r)).firestore!==e)throw new J(W.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class g2{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=jo(e)}get(e){const t=ls(e,this._firestore),n=new r2(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return de(24041);const a=s[0];if(a.isFoundDocument())return new bc(this._firestore,n,a.key,a,t.converter);if(a.isNoDocument())return new bc(this._firestore,n,t._key,null,t.converter);throw de(18433,{doc:a})})}set(e,t,n){const s=ls(e,this._firestore),a=Zf(s.converter,t,n),u=Hf(this._dataReader,"Transaction.set",s._key,a,s.converter!==null,n);return this._transaction.set(s._key,u),this}update(e,t,n,...s){const a=ls(e,this._firestore);let u;return u=typeof(t=Se(t))=="string"||t instanceof As?my(this._dataReader,"Transaction.update",a._key,t,n,s):py(this._dataReader,"Transaction.update",a._key,t),this._transaction.update(a._key,u),this}delete(e){const t=ls(e,this._firestore);return this._transaction.delete(t._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let _2=class extends g2{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=ls(e,this._firestore),n=new zo(this._firestore);return super.get(e).then(s=>new Zn(this._firestore,n,t._key,s._document,new wo(!1,!1),t.converter))}};function y2(r,e,t){r=$e(r,Et);const n={...p2,...t};return function(a){if(a.maxAttempts<1)throw new J(W.INVALID_ARGUMENT,"Max attempts must be at least 1")}(n),function(a,u,d){const f=new Jt;return a.asyncQueue.enqueueAndForget(async()=>{const m=await SO(a);new EO(a.asyncQueue,m,d,u,f).ju()}),f.promise}(ln(r),s=>e(new _2(r,s)),n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function v2(){return new th("deleteField")}function w2(){return new cy("serverTimestamp")}function I2(...r){return new hy("arrayUnion",r)}function E2(...r){return new dy("arrayRemove",r)}function T2(r){return new fy("increment",r)}(function(e,t=!0){(function(s){Nl=s})(Ps),_s(new Kr("firestore",(n,{instanceIdentifier:s,options:a})=>{const u=n.getProvider("app").getImmediate(),d=new Et(new gb(n.getProvider("auth-internal")),new vb(u,n.getProvider("app-check-internal")),function(m,y){if(!Object.prototype.hasOwnProperty.apply(m.options,["projectId"]))throw new J(W.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new vs(m.options.projectId,y)}(u,s),u);return a={useFetchStreams:t,...a},d._setSettings(a),d},"PUBLIC").setMultipleInstances(!0)),vr(TI,SI,e),vr(TI,SI,"esm2020")})();const S2="@firebase/firestore-compat",A2="0.4.0";/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ty(r,e){if(e===void 0)return{merge:!1};if(e.mergeFields!==void 0&&e.merge!==void 0)throw new J("invalid-argument",`Invalid options passed to function ${r}(): You cannot specify both "merge" and "mergeFields".`);return e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function KE(){if(typeof Uint8Array>"u")throw new J("unimplemented","Uint8Arrays are not available in this environment.")}function QE(){if(!eD())throw new J("unimplemented","Blobs are unavailable in Firestore in this environment.")}class Dc{constructor(e){this._delegate=e}static fromBase64String(e){return QE(),new Dc(on.fromBase64String(e))}static fromUint8Array(e){return KE(),new Dc(on.fromUint8Array(e))}toBase64(){return QE(),this._delegate.toBase64()}toUint8Array(){return KE(),this._delegate.toUint8Array()}isEqual(e){return this._delegate.isEqual(e._delegate)}toString(){return"Blob(base64: "+this.toBase64()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mg(r){return R2(r,["next","error","complete"])}function R2(r,e){if(typeof r!="object"||r===null)return!1;const t=r;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P2{enableIndexedDbPersistence(e,t){return LO(e._delegate,{forceOwnership:t})}enableMultiTabIndexedDbPersistence(e){return MO(e._delegate)}clearIndexedDbPersistence(e){return FO(e._delegate)}}class nP{constructor(e,t,n){this._delegate=t,this._persistenceProvider=n,this.INTERNAL={delete:()=>this.terminate()},e instanceof vs||(this._appCompat=e)}get _databaseId(){return this._delegate._databaseId}settings(e){const t=this._delegate._getSettings();!e.merge&&t.host!==e.host&&Jr("You are overriding the original host. If you did not intend to override your settings, use {merge: true}."),e.merge&&(e={...t,...e},delete e.merge),this._delegate._setSettings(e)}useEmulator(e,t,n={}){bO(this._delegate,e,t,n)}enableNetwork(){return jO(this._delegate)}disableNetwork(){return BO(this._delegate)}enablePersistence(e){let t=!1,n=!1;return e&&(t=!!e.synchronizeTabs,n=!!e.experimentalForceOwningTab,PS("synchronizeTabs",t,"experimentalForceOwningTab",n)),t?this._persistenceProvider.enableMultiTabIndexedDbPersistence(this):this._persistenceProvider.enableIndexedDbPersistence(this,n)}clearPersistence(){return this._persistenceProvider.clearIndexedDbPersistence(this)}terminate(){return this._appCompat&&(this._appCompat._removeServiceInstance("firestore-compat"),this._appCompat._removeServiceInstance("firestore")),this._delegate._delete()}waitForPendingWrites(){return UO(this._delegate)}onSnapshotsInSync(e){return f2(this._delegate,e)}get app(){if(!this._appCompat)throw new J("failed-precondition","Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._appCompat}collection(e){try{return new Tl(this,MR(this._delegate,e))}catch(t){throw pn(t,"collection()","Firestore.collection()")}}doc(e){try{return new Xn(this,pf(this._delegate,e))}catch(t){throw pn(t,"doc()","Firestore.doc()")}}collectionGroup(e){try{return new fn(this,DO(this._delegate,e))}catch(t){throw pn(t,"collectionGroup()","Firestore.collectionGroup()")}}runTransaction(e){return y2(this._delegate,t=>e(new rP(this,t)))}batch(){return ln(this._delegate),new iP(new m2(this._delegate,e=>rh(this._delegate,e)))}loadBundle(e){return zO(this._delegate,e)}namedQuery(e){return qO(this._delegate,e).then(t=>t?new fn(this,t):null)}}class ep extends Iy{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dc(new on(e))}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return Xn.forKey(t,this.firestore,null)}}function C2(r){db(r)}class rP{constructor(e,t){this._firestore=e,this._delegate=t,this._userDataWriter=new ep(e)}get(e){const t=Io(e);return this._delegate.get(t).then(n=>new Vc(this._firestore,new Zn(this._firestore._delegate,this._userDataWriter,n._key,n._document,n.metadata,t.converter)))}set(e,t,n){const s=Io(e);return n?(Ty("Transaction.set",n),this._delegate.set(s,t,n)):this._delegate.set(s,t),this}update(e,t,n,...s){const a=Io(e);return arguments.length===2?this._delegate.update(a,t):this._delegate.update(a,t,n,...s),this}delete(e){const t=Io(e);return this._delegate.delete(t),this}}class iP{constructor(e){this._delegate=e}set(e,t,n){const s=Io(e);return n?(Ty("WriteBatch.set",n),this._delegate.set(s,t,n)):this._delegate.set(s,t),this}update(e,t,n,...s){const a=Io(e);return arguments.length===2?this._delegate.update(a,t):this._delegate.update(a,t,n,...s),this}delete(e){const t=Io(e);return this._delegate.delete(t),this}commit(){return this._delegate.commit()}}class Lo{constructor(e,t,n){this._firestore=e,this._userDataWriter=t,this._delegate=n}fromFirestore(e,t){const n=new hc(this._firestore._delegate,this._userDataWriter,e._key,e._document,e.metadata,null);return this._delegate.fromFirestore(new Oc(this._firestore,n),t??{})}toFirestore(e,t){return t?this._delegate.toFirestore(e,t):this._delegate.toFirestore(e)}static getInstance(e,t){const n=Lo.INSTANCES;let s=n.get(e);s||(s=new WeakMap,n.set(e,s));let a=s.get(t);return a||(a=new Lo(e,new ep(e),t),s.set(t,a)),a}}Lo.INSTANCES=new WeakMap;class Xn{constructor(e,t){this.firestore=e,this._delegate=t,this._userDataWriter=new ep(e)}static forPath(e,t,n){if(e.length%2!==0)throw new J("invalid-argument",`Invalid document reference. Document references must have an even number of segments, but ${e.canonicalString()} has ${e.length}`);return new Xn(t,new Xe(t._delegate,n,new oe(e)))}static forKey(e,t,n){return new Xn(t,new Xe(t._delegate,n,e))}get id(){return this._delegate.id}get parent(){return new Tl(this.firestore,this._delegate.parent)}get path(){return this._delegate.path}collection(e){try{return new Tl(this.firestore,MR(this._delegate,e))}catch(t){throw pn(t,"collection()","DocumentReference.collection()")}}isEqual(e){return e=Se(e),e instanceof Xe?FR(this._delegate,e):!1}set(e,t){t=Ty("DocumentReference.set",t);try{return t?GE(this._delegate,e,t):GE(this._delegate,e)}catch(n){throw pn(n,"setDoc()","DocumentReference.set()")}}update(e,t,...n){try{return arguments.length===1?HE(this._delegate,e):HE(this._delegate,e,t,...n)}catch(s){throw pn(s,"updateDoc()","DocumentReference.update()")}}delete(){return h2(this._delegate)}onSnapshot(...e){const t=sP(e),n=oP(e,s=>new Vc(this.firestore,new Zn(this.firestore._delegate,this._userDataWriter,s._key,s._document,s.metadata,this._delegate.converter)));return tP(this._delegate,t,n)}get(e){let t;return(e==null?void 0:e.source)==="cache"?t=o2(this._delegate):(e==null?void 0:e.source)==="server"?t=a2(this._delegate):t=s2(this._delegate),t.then(n=>new Vc(this.firestore,new Zn(this.firestore._delegate,this._userDataWriter,n._key,n._document,n.metadata,this._delegate.converter)))}withConverter(e){return new Xn(this.firestore,e?this._delegate.withConverter(Lo.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}function pn(r,e,t){return r.message=r.message.replace(e,t),r}function sP(r){for(const e of r)if(typeof e=="object"&&!Mg(e))return e;return{}}function oP(r,e){var n,s;let t;return Mg(r[0])?t=r[0]:Mg(r[1])?t=r[1]:typeof r[0]=="function"?t={next:r[0],error:r[1],complete:r[2]}:t={next:r[1],error:r[2],complete:r[3]},{next:a=>{t.next&&t.next(e(a))},error:(n=t.error)==null?void 0:n.bind(t),complete:(s=t.complete)==null?void 0:s.bind(t)}}class Vc{constructor(e,t){this._firestore=e,this._delegate=t}get ref(){return new Xn(this._firestore,this._delegate.ref)}get id(){return this._delegate.id}get metadata(){return this._delegate.metadata}get exists(){return this._delegate.exists()}data(e){return this._delegate.data(e)}get(e,t){return this._delegate.get(e,t)}isEqual(e){return eP(this._delegate,e._delegate)}}class Oc extends Vc{data(e){const t=this._delegate.data(e);return this._delegate._converter||fb(t!==void 0,"Document in a QueryDocumentSnapshot should exist"),t}}class fn{constructor(e,t){this.firestore=e,this._delegate=t,this._userDataWriter=new ep(e)}where(e,t,n){try{return new fn(this.firestore,is(this._delegate,QO(e,t,n)))}catch(s){throw pn(s,/(orderBy|where)\(\)/,"Query.$1()")}}orderBy(e,t){try{return new fn(this.firestore,is(this._delegate,JO(e,t)))}catch(n){throw pn(n,/(orderBy|where)\(\)/,"Query.$1()")}}limit(e){try{return new fn(this.firestore,is(this._delegate,YO(e)))}catch(t){throw pn(t,"limit()","Query.limit()")}}limitToLast(e){try{return new fn(this.firestore,is(this._delegate,XO(e)))}catch(t){throw pn(t,"limitToLast()","Query.limitToLast()")}}startAt(...e){try{return new fn(this.firestore,is(this._delegate,ZO(...e)))}catch(t){throw pn(t,"startAt()","Query.startAt()")}}startAfter(...e){try{return new fn(this.firestore,is(this._delegate,e2(...e)))}catch(t){throw pn(t,"startAfter()","Query.startAfter()")}}endBefore(...e){try{return new fn(this.firestore,is(this._delegate,t2(...e)))}catch(t){throw pn(t,"endBefore()","Query.endBefore()")}}endAt(...e){try{return new fn(this.firestore,is(this._delegate,n2(...e)))}catch(t){throw pn(t,"endAt()","Query.endAt()")}}isEqual(e){return UR(this._delegate,e._delegate)}get(e){let t;return(e==null?void 0:e.source)==="cache"?t=u2(this._delegate):(e==null?void 0:e.source)==="server"?t=c2(this._delegate):t=l2(this._delegate),t.then(n=>new Fg(this.firestore,new Ir(this.firestore._delegate,this._userDataWriter,this._delegate,n._snapshot)))}onSnapshot(...e){const t=sP(e),n=oP(e,s=>new Fg(this.firestore,new Ir(this.firestore._delegate,this._userDataWriter,this._delegate,s._snapshot)));return tP(this._delegate,t,n)}withConverter(e){return new fn(this.firestore,e?this._delegate.withConverter(Lo.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}class k2{constructor(e,t){this._firestore=e,this._delegate=t}get type(){return this._delegate.type}get doc(){return new Oc(this._firestore,this._delegate.doc)}get oldIndex(){return this._delegate.oldIndex}get newIndex(){return this._delegate.newIndex}}class Fg{constructor(e,t){this._firestore=e,this._delegate=t}get query(){return new fn(this._firestore,this._delegate.query)}get metadata(){return this._delegate.metadata}get size(){return this._delegate.size}get empty(){return this._delegate.empty}get docs(){return this._delegate.docs.map(e=>new Oc(this._firestore,e))}docChanges(e){return this._delegate.docChanges(e).map(t=>new k2(this._firestore,t))}forEach(e,t){this._delegate.forEach(n=>{e.call(t,new Oc(this._firestore,n))})}isEqual(e){return eP(this._delegate,e._delegate)}}class Tl extends fn{constructor(e,t){super(e,t),this.firestore=e,this._delegate=t}get id(){return this._delegate.id}get path(){return this._delegate.path}get parent(){const e=this._delegate.parent;return e?new Xn(this.firestore,e):null}doc(e){try{return e===void 0?new Xn(this.firestore,pf(this._delegate)):new Xn(this.firestore,pf(this._delegate,e))}catch(t){throw pn(t,"doc()","CollectionReference.doc()")}}add(e){return d2(this._delegate,e).then(t=>new Xn(this.firestore,t))}isEqual(e){return FR(this._delegate,e._delegate)}withConverter(e){return new Tl(this.firestore,e?this._delegate.withConverter(Lo.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}function Io(r){return $e(r,Xe)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sy{constructor(...e){this._delegate=new As(...e)}static documentId(){return new Sy(lt.keyField().canonicalString())}isEqual(e){return e=Se(e),e instanceof As?this._delegate._internalPath.isEqual(e._internalPath):!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _o{static serverTimestamp(){const e=w2();return e._methodName="FieldValue.serverTimestamp",new _o(e)}static delete(){const e=v2();return e._methodName="FieldValue.delete",new _o(e)}static arrayUnion(...e){const t=I2(...e);return t._methodName="FieldValue.arrayUnion",new _o(t)}static arrayRemove(...e){const t=E2(...e);return t._methodName="FieldValue.arrayRemove",new _o(t)}static increment(e){const t=T2(e);return t._methodName="FieldValue.increment",new _o(t)}constructor(e){this._delegate=e}isEqual(e){return this._delegate.isEqual(e._delegate)}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const N2={Firestore:nP,GeoPoint:wr,Timestamp:We,Blob:Dc,Transaction:rP,WriteBatch:iP,DocumentReference:Xn,DocumentSnapshot:Vc,Query:fn,QueryDocumentSnapshot:Oc,QuerySnapshot:Fg,CollectionReference:Tl,FieldPath:Sy,FieldValue:_o,setLogLevel:C2,CACHE_SIZE_UNLIMITED:OO};function x2(r,e){r.INTERNAL.registerComponent(new Kr("firestore-compat",t=>{const n=t.getProvider("app-compat").getImmediate(),s=t.getProvider("firestore").getImmediate();return e(n,s)},"PUBLIC").setServiceProps({...N2}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function b2(r){x2(r,(e,t)=>new nP(e,t,new P2)),r.registerVersion(S2,A2)}b2(Er);const D2={apiKey:"AIzaSyAhe9axUjl5ia1-y-3-yXyMKO3tVgyTLoI",authDomain:"quinielachampions-b7d3b.firebaseapp.com",projectId:"quinielachampions-b7d3b",storageBucket:"quinielachampions-b7d3b.firebasestorage.app",messagingSenderId:"681746890529",appId:"1:681746890529:web:5be7213b31da9ca485c860"};Er.apps.length||Er.initializeApp(D2);const zu=Er.auth(),gr=Er.firestore(),Rs={"Fase de Liga":8,"Play-offs":20,Octavos:30,Quartos:40,Semis:50,Final:75},Sl={"Fase de Liga":4,"Play-offs":10,Octavos:15,Quartos:20,Semis:25,Final:40},$r=r=>r.teamA>r.teamB?"WIN_A":r.teamB>r.teamA?"WIN_B":"DRAW",aP=(r,e,t)=>r.map(a=>{let u=0,d=0,f=0;return e.forEach(m=>{m.matches.forEach(y=>{if(y.result){const w=t.find(E=>E.playerId===a.id&&E.matchId===y.id);w&&(w.score.teamA===y.result.teamA&&w.score.teamB===y.result.teamB?(u+=Rs[m.type]||0,d++):$r(w.score)===$r(y.result)&&(u+=Sl[m.type],f++))}})}),{...a,name:`${a.firstName} ${a.lastName}`,score:u,exactMatches:d,outcomeMatches:f}}).sort((a,u)=>u.score-a.score),V2=(r,e,t)=>{const n=r,s=e.filter(d=>d.matches.some(f=>f.result)),a=s.map(d=>d.name),u=n.map(d=>{let f=0;s.map(w=>(w.matches.forEach(E=>{if(E.result){const R=t.find(M=>M.playerId===d.id&&M.matchId===E.id);R&&(R.score.teamA===E.result.teamA&&R.score.teamB===E.result.teamB?f+=Rs[w.type]||0:$r(R.score)===$r(E.result)&&(f+=Sl[w.type]||0))}}),f));const m=[];let y=0;return s.forEach((w,E)=>{let R=0;w.matches.forEach(M=>{if(M.result){const V=t.find(F=>F.playerId===d.id&&F.matchId===M.id);V&&(V.score.teamA===M.result.teamA&&V.score.teamB===M.result.teamB?R+=Rs[w.type]||0:$r(V.score)===$r(M.result)&&(R+=Sl[w.type]||0))}}),y+=R,m.push(y)}),{label:`${d.firstName} ${d.lastName}`,data:m,id:d.id}});return{labels:a,datasets:u}},O2=({onLogin:r,onRegister:e})=>{const[t,n]=Ne.useState(!1),[s,a]=Ne.useState(""),[u,d]=Ne.useState(""),[f,m]=Ne.useState(""),[y,w]=Ne.useState(""),[E,R]=Ne.useState(""),[M,V]=Ne.useState(""),F=K=>{if(K.preventDefault(),!s||!u){alert("Por favor, introduce email y contraseña.");return}r(s,u)},Y=K=>{if(K.preventDefault(),!f||!y||!E||!M){alert("Por favor, completa todos los campos.");return}e({firstName:f,lastName:y,email:E,password:M})};return A.jsx("div",{className:"login-container",children:A.jsxs("div",{className:"login-box",children:[A.jsx("h1",{children:t?"Crear Cuenta":"Quiniela Champions"}),t?A.jsxs("form",{onSubmit:Y,className:"login-form",children:[A.jsx("input",{type:"text",placeholder:"Nombre",value:f,onChange:K=>m(K.target.value),required:!0}),A.jsx("input",{type:"text",placeholder:"Apellido",value:y,onChange:K=>w(K.target.value),required:!0}),A.jsx("input",{type:"email",placeholder:"Email",value:E,onChange:K=>R(K.target.value),required:!0}),A.jsx("input",{type:"password",placeholder:"Contraseña",value:M,onChange:K=>V(K.target.value),required:!0}),A.jsx("button",{type:"submit",className:"primary",children:"Registrarse"})]}):A.jsxs("form",{onSubmit:F,className:"login-form",children:[A.jsx("input",{type:"email",placeholder:"Email",value:s,onChange:K=>a(K.target.value),required:!0}),A.jsx("input",{type:"password",placeholder:"Contraseña",value:u,onChange:K=>d(K.target.value),required:!0}),A.jsx("button",{type:"submit",className:"primary",children:"Iniciar Sesión"})]}),A.jsx("button",{onClick:()=>n(!t),className:"form-toggle",children:t?"¿Ya tienes una cuenta? Inicia sesión":"¿No tienes cuenta? Regístrate"})]})})},L2=({user:r,onUpdateProfile:e,onUpdatePassword:t})=>{const[n,s]=Ne.useState(r.firstName),[a,u]=Ne.useState(r.lastName),[d,f]=Ne.useState(""),[m,y]=Ne.useState(""),[w,E]=Ne.useState(""),R=V=>{if(V.preventDefault(),!n||!a){alert("Nombre y apellido no pueden estar vacíos.");return}e({firstName:n,lastName:a})},M=V=>{if(V.preventDefault(),!d||!m||!w){alert("Por favor, rellena todos los campos de contraseña.");return}if(m!==w){alert("Las contraseñas nuevas no coinciden.");return}t(d,m),f(""),y(""),E("")};return A.jsxs("div",{className:"profile-view",children:[A.jsx("h2",{children:"Perfil de Usuario"}),A.jsxs("div",{className:"profile-section",children:[A.jsx("h3",{children:"Datos Personales"}),A.jsxs("form",{onSubmit:R,children:[A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"firstName",children:"Nombre"}),A.jsx("input",{id:"firstName",type:"text",value:n,onChange:V=>s(V.target.value)})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"lastName",children:"Apellido"}),A.jsx("input",{id:"lastName",type:"text",value:a,onChange:V=>u(V.target.value)})]}),A.jsx("button",{type:"submit",className:"primary",children:"Actualizar Perfil"})]})]}),A.jsxs("div",{className:"profile-section",children:[A.jsx("h3",{children:"Cambiar Contraseña"}),A.jsxs("form",{onSubmit:M,children:[A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"currentPassword",children:"Contraseña Actual"}),A.jsx("input",{id:"currentPassword",type:"password",value:d,onChange:V=>f(V.target.value)})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"newPassword",children:"Nueva Contraseña"}),A.jsx("input",{id:"newPassword",type:"password",value:m,onChange:V=>y(V.target.value)})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"confirmPassword",children:"Confirmar Nueva Contraseña"}),A.jsx("input",{id:"confirmPassword",type:"password",value:w,onChange:V=>E(V.target.value)})]}),A.jsx("button",{type:"submit",className:"primary",children:"Cambiar Contraseña"})]})]})]})},M2=({match:r,jornadaType:e,jornadaId:t,loggedInUser:n,predictions:s,onPredictionChange:a,onResultChange:u,...d})=>{var Ae,we,b,S;const f=!!r.result,m=Ne.useMemo(()=>{var C;return(C=s.find(D=>D.matchId===r.id))==null?void 0:C.jornada},[s,r.id]),y=n.isAdmin,w=s.find(C=>C.playerId===n.id&&C.matchId===r.id),[E,R]=Ne.useState(((Ae=w==null?void 0:w.score)==null?void 0:Ae.teamA)??""),[M,V]=Ne.useState(((we=w==null?void 0:w.score)==null?void 0:we.teamB)??""),[F,Y]=Ne.useState(((b=r.result)==null?void 0:b.teamA)??""),[K,re]=Ne.useState(((S=r.result)==null?void 0:S.teamB)??"");let he={points:0,message:"Sin acierto"};if(f&&!y&&w){const C=E!==""&&M!==""&&r.result&&Number(E)===r.result.teamA&&Number(M)===r.result.teamB,D=$r(w.score)===$r(r.result);if(C){const L=Rs[e];he={points:L,message:`+${L} Puntos! (Marcador exacto)`}}else if(D){const L=Sl[e];he={points:L,message:`+${L} Puntos! (1X2 acertado)`}}}return A.jsxs("div",{className:"match-card","data-match-id":r.id,children:[" ",A.jsxs("div",{className:"match-info",children:[A.jsx("span",{children:r.teamA}),A.jsx("strong",{children:"VS"}),A.jsx("span",{children:r.teamB})]}),f?A.jsx("div",{className:"match-result",children:A.jsxs("span",{className:"points",style:{color:he.points>0?"green":"gray"},children:["Resultado: ",r.result?`${r.result.teamA} - ${r.result.teamB}`:"N/A - N/A",". ",he.message]})}):A.jsxs(A.Fragment,{children:[A.jsxs("div",{className:"match-prediction","data-match-id":r.id,children:[" ",A.jsx("input",{type:"number",value:E,onChange:C=>R(parseInt(C.target.value)),placeholder:"-",min:"0",disabled:f||(m==null?void 0:m.isClosed)}),A.jsx("span",{children:"-"}),A.jsx("input",{type:"number",value:M,onChange:C=>V(parseInt(C.target.value)),placeholder:"-",min:"0",disabled:f||(m==null?void 0:m.isClosed)})]}),y&&A.jsxs("div",{className:"match-result",children:[A.jsx("span",{children:"***"}),A.jsx("input",{type:"number",value:F,onChange:C=>Y(parseInt(C.target.value)),placeholder:"-",min:"0"}),A.jsx("span",{children:"-"}),A.jsx("input",{type:"number",value:K,onChange:C=>re(C.target.value),placeholder:"-",min:"0"}),A.jsx("span",{children:"***"})]})]}),A.jsxs("div",{className:"match-footer",children:[f?A.jsxs("span",{className:"points",style:{color:he.points>0?"green":"gray"},children:["Resultado: ",r.result?`${r.result.teamA} - ${r.result.teamB}`:"N/A - N/A",". ",he.message]}):A.jsxs("span",{className:"status",children:["Tu predicción: ",w!=null&&w.score?`${w.score.teamA} - ${w.score.teamB}`:"Pendiente"]}),y&&f&&A.jsxs("span",{className:"status",children:["Resultado final: ",r.result.teamA," - ",r.result.teamB]})]})]})},F2=({jornada:r,loggedInUser:e,isAdmin:t,jornadaPredictions:n,onPredictionChange:s,onResultChange:a,onCloseJornada:u})=>{const d=r.isClosed,f=()=>{const w=[],E=document.getElementById(`jornada-${r.id}`);E&&E.querySelectorAll(".match-prediction").forEach(R=>{const M=R.getAttribute("data-match-id"),V=R.querySelector("input:nth-of-type(1)"),F=R.querySelector("input:nth-of-type(2)");M&&V&&F&&V.value!==""&&F.value!==""&&w.push({matchId:M,score:{teamA:Number(V.value),teamB:Number(F.value)}})}),w.forEach(R=>{s(R.matchId,R.score)})},m=()=>{const w=[],E=document.getElementById(`jornada-${r.id}`);E&&E.querySelectorAll(".match-result").forEach(M=>{const V=M.closest(".match-card"),F=V==null?void 0:V.getAttribute("data-match-id"),Y=M.querySelector("input:nth-of-type(1)"),K=M.querySelector("input:nth-of-type(2)");F&&Y&&K&&Y.value!==""&&K.value!==""&&w.push({matchId:F,result:{teamA:Number(Y.value),teamB:Number(K.value)}})});const R=r.matches.map(M=>{const V=w.find(F=>F.matchId===M.id);return V?{...M,result:V.result}:M});a(r.id,R)},y=()=>{u(r.id)};return A.jsxs("div",{className:"jornada-card",id:`jornada-${r.id}`,children:[" ",A.jsxs("div",{className:"jornada-header",children:[A.jsx("h2",{children:r.name}),A.jsx("p",{children:r.date.toDate().toLocaleDateString()}),t&&!d&&A.jsx("button",{onClick:y,children:"Close Matchday"})]}),d&&A.jsx("div",{className:"jornada-closed-overlay",children:"Jornada cerrada!"})," ",A.jsx("div",{children:r.matches.map(w=>A.jsx(M2,{match:w,jornadaType:r.type,jornadaId:r.id,loggedInUser:e,predictions:n,onPredictionChange:s,onResultChange:a},w.id))}),!d&&A.jsx("div",{className:"jornada-footer",children:A.jsx("button",{onClick:f,className:"primary",children:"Guardar Predicciones"})}),e.isAdmin&&r.matches.some(w=>!w.result)&&A.jsx("div",{className:"jornada-footer",children:A.jsx("button",{onClick:m,className:"primary",children:"Guardar Resultados"})})]})},U2=({jornada:r,allUserPredictions:e,users:t,jornadaType:n})=>{const s=e.reduce((a,u)=>(a[u.playerId]||(a[u.playerId]=[]),a[u.playerId].push(u),a),{});return A.jsxs("div",{className:"user-predictions-view",children:[A.jsx("h3",{children:"Predicciones de Jugadores"}),t.map(a=>{const u=s[a.id]||[];return u.length===0?null:A.jsxs("div",{className:"user-predictions-block",children:[A.jsxs("h4",{children:[a.firstName," ",a.lastName]}),A.jsx("div",{className:"user-predictions-matches",children:r.matches.map(d=>{const f=u.find(m=>m.matchId===d.id);return A.jsxs("div",{className:"user-prediction-item",children:[A.jsxs("span",{children:[d.teamA," vs ",d.teamB,":"]}),A.jsx("span",{className:"tab"}),A.jsx("span",{children:f?`${f.score.teamA} - ${f.score.teamB}`:"N/P"})]},d.id)})})]},a.id)})]})},j2=({users:r,jornadas:e,predictions:t})=>{const n=Ne.useMemo(()=>V2(r,e,t),[r,e,t]),[s,a]=Ne.useState(null),u=["#e032ff","#39e3b1","#ffc107","#03a9f4","#ff5722","#673ab7"];if(n.labels.length<1)return A.jsxs("div",{className:"chart-container",children:[A.jsx("h2",{children:"Evolución de la clasificación (puntos)"}),A.jsx("p",{children:"Aún no hay suficientes datos para mostrar el gráfico. Se necesita al menos una jornada con resultados."})]});const d=700,f=400,m=60,y=n.datasets.flatMap(Y=>Y.data),w=Math.max(...y,0),E=Math.ceil((w+1)/25)*25||25,R=Y=>m+Y/(n.labels.length-1||1)*(d-m*2),M=Y=>f-m-Y/E*(f-m*2),V=(Y,K)=>{a({...K,x:Y.clientX,y:Y.clientY})},F=()=>{a(null)};return A.jsxs("div",{className:"chart-container",children:[A.jsx("h2",{children:"Evolución de la Clasificación"}),A.jsx("div",{className:"chart-legend",children:n.datasets.map((Y,K)=>A.jsxs("div",{className:"legend-item",children:[A.jsx("span",{className:"legend-color",style:{backgroundColor:u[K%u.length]}}),A.jsx("span",{children:Y.label})]},Y.id))}),A.jsxs("div",{className:"chart-wrapper",children:[s&&A.jsxs("div",{className:"chart-tooltip",style:{left:s.x,top:s.y},children:[A.jsx("strong",{children:s.label}),A.jsxs("div",{children:["Jornada: ",s.jornada]}),A.jsxs("div",{children:["Puntos: ",s.score]})]}),A.jsxs("svg",{viewBox:`0 0 ${d} ${f}`,role:"img","aria-labelledby":"chart-title",children:[A.jsx("title",{id:"chart-title",children:"Gráfico de evolución de puntuaciones"}),Array.from({length:5}).map((Y,K)=>{const re=f-m-K*(f-m*2)/4,he=K*E/4;return A.jsxs("g",{className:"grid-line",children:[A.jsx("line",{x1:m,y1:re,x2:d-m,y2:re}),A.jsx("text",{x:m-10,y:re+5,textAnchor:"end",children:he})]},K)}),n.labels.map((Y,K)=>A.jsx("text",{x:R(K),y:f-m+25,textAnchor:"middle",children:Y},K)),n.datasets.map((Y,K)=>A.jsx("polyline",{fill:"none",stroke:u[K%u.length],strokeWidth:"3",points:Y.data.map((re,he)=>`${R(he)},${M(re)}`).join(" ")},Y.id)),n.datasets.map((Y,K)=>Y.data.map((re,he)=>A.jsx("circle",{cx:R(he),cy:M(re),r:"5",fill:u[K%u.length],stroke:"var(--secondary-bg)",strokeWidth:"2",onMouseOver:Ae=>V(Ae,{label:Y.label,jornada:n.labels[he],score:re}),onMouseOut:F,style:{cursor:"pointer"}},`${Y.id}-${he}`)))]})]})]})},B2=({users:r,jornadas:e,predictions:t})=>{const n=Ne.useMemo(()=>{const V=r,F=e.filter(re=>re.matches.some(he=>he.result)),Y=F.map(re=>re.name),K=V.map(re=>{const he=F.map(Ae=>{const b=aP(r,e.filter(S=>S.date.toMillis()<=Ae.date.toMillis()),t).findIndex(S=>S.id===re.id);return b!==-1?b+1:r.length+1});return{label:`${re.firstName} ${re.lastName}`,data:he,id:re.id}});return{labels:Y,datasets:K}},[r,e,t]),[s,a]=Ne.useState(null),u=["#e032ff","#39e3b1","#ffc107","#03a9f4","#ff5722","#673ab7"];if(n.labels.length<1)return A.jsxs("div",{className:"chart-container",children:[A.jsx("h2",{children:"Evolución de la clasificación (posición)"}),A.jsx("p",{children:"Aún no hay suficientes datos para mostrar el gráfico. Se necesita al menos una jornada con resultados."})]});const d=700,f=400,m=60,y=r.length+1,w=V=>m+V/(n.labels.length-1||1)*(d-m*2),E=V=>f-m-(y-V)/y*(f-m*2),R=(V,F)=>{a({...F,x:V.clientX,y:V.clientY})},M=()=>{a(null)};return A.jsxs("div",{className:"chart-container",children:[A.jsx("h2",{children:"Evolución de la Posición"}),A.jsx("div",{className:"chart-legend",children:n.datasets.map((V,F)=>A.jsxs("div",{className:"legend-item",children:[A.jsx("span",{className:"legend-color",style:{backgroundColor:u[F%u.length]}}),A.jsx("span",{children:V.label})]},V.id))}),A.jsxs("div",{className:"chart-wrapper",children:[s&&A.jsxs("div",{className:"chart-tooltip",style:{left:s.x,top:s.y},children:[A.jsx("strong",{children:s.label}),A.jsxs("div",{children:["Jornada: ",s.jornada]}),A.jsxs("div",{children:["Posición: ",s.position]})]}),A.jsxs("svg",{viewBox:`0 0 ${d} ${f}`,role:"img","aria-labelledby":"chart-title",children:[A.jsx("title",{id:"chart-title",children:"Gráfico de evolución de posición"}),Array.from({length:r.length}).map((V,F)=>{const Y=F+1,K=E(Y);return A.jsxs("g",{className:"grid-line",children:[A.jsx("line",{x1:m,y1:K,x2:d-m,y2:K}),A.jsx("text",{x:m-10,y:K+5,textAnchor:"end",children:`${Y}º`})]},F)}),n.labels.map((V,F)=>A.jsx("text",{x:w(F),y:f-m+25,textAnchor:"middle",children:V},F)),n.datasets.map((V,F)=>A.jsx("polyline",{fill:"none",stroke:u[F%u.length],strokeWidth:"3",points:V.data.map((Y,K)=>`${w(K)},${E(Y)}`).join(" ")},V.id)),n.datasets.map((V,F)=>V.data.map((Y,K)=>A.jsx("circle",{cx:w(K),cy:E(Y),r:"5",fill:u[F%u.length],stroke:"var(--secondary-bg)",strokeWidth:"2",onMouseOver:re=>R(re,{label:V.label,jornada:n.labels[K],position:Y}),onMouseOut:M,style:{cursor:"pointer"}},`${V.id}-${K}`)))]})]})]})},z2=({onClose:r,onCreate:e})=>{const[t,n]=Ne.useState(""),[s,a]=Ne.useState("Fase de Liga"),[u,d]=Ne.useState(""),[f,m]=Ne.useState([{teamA:"",teamB:""}]),y=()=>{m([...f,{teamA:"",teamB:""}])},w=(R,M,V)=>{const F=[...f];F[R][M]=V,m(F)},E=()=>{if(t&&u&&f.every(R=>R.teamA&&R.teamB)){const R=Er.firestore.Timestamp.fromDate(new Date(u));e({name:t,type:s,matches:f,date:R}),r()}else alert("Por favor, completa todos los campos.")};return A.jsx("div",{className:"modal-overlay",onClick:r,children:A.jsxs("div",{className:"modal-content",onClick:R=>R.stopPropagation(),children:[A.jsxs("div",{className:"modal-header",children:[A.jsx("h2",{children:"Crear Nueva Jornada"}),A.jsx("button",{onClick:r,children:"×"})]}),A.jsxs("div",{className:"modal-body",children:[A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"jornadaName",children:"Nombre de la Jornada"}),A.jsx("input",{id:"jornadaName",type:"text",value:t,onChange:R=>n(R.target.value),placeholder:"Ej: Jornada 3"})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"jornadaType",children:"Tipo de Jornada"}),A.jsx("select",{id:"jornadaType",value:s,onChange:R=>a(R.target.value),children:Object.keys(Rs).map(R=>A.jsx("option",{value:R,children:R},R))})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"jornadaDate",children:"Fecha de la Jornada"}),A.jsx("input",{id:"jornadaDate",type:"date",value:u,onChange:R=>d(R.target.value),required:!0})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{children:"Partidos"}),f.map((R,M)=>A.jsxs("div",{className:"match-inputs",children:[A.jsx("input",{type:"text",value:R.teamA,onChange:V=>w(M,"teamA",V.target.value),placeholder:"Equipo A"}),A.jsx("span",{children:"VS"}),A.jsx("input",{type:"text",value:R.teamB,onChange:V=>w(M,"teamB",V.target.value),placeholder:"Equipo B"})]},M)),A.jsx("button",{onClick:y,children:"+ Añadir Partido"})]})]}),A.jsxs("div",{className:"modal-footer",children:[A.jsx("button",{onClick:r,children:"Cancelar"}),A.jsx("button",{onClick:E,className:"primary",children:"Crear Jornada"})]})]})})},q2=()=>A.jsxs("div",{className:"rules-view",children:[A.jsx("h2",{children:"Reglas del Juego"}),A.jsxs("div",{className:"rules-section",children:[A.jsx("h3",{children:"Sistema de Puntuación"}),A.jsx("p",{children:"Los puntos se otorgan al final de cada partido según la precisión de tu predicción. Hay dos formas de sumar puntos:"}),A.jsxs("ul",{children:[A.jsxs("li",{children:[A.jsx("strong",{children:"Acierto de Marcador Exacto:"})," Adivinas el resultado exacto del partido."]}),A.jsxs("li",{children:[A.jsx("strong",{children:"Acierto de 1X2:"})," No aciertas el marcador exacto, pero sí predices correctamente qué equipo gana, o si el partido termina en empate."]})]}),A.jsx("p",{children:"La cantidad de puntos varía según la importancia de la jornada:"})]}),A.jsxs("div",{className:"rules-section",children:[A.jsx("h3",{children:"Tabla de Puntos"}),A.jsxs("table",{className:"rules-table",children:[A.jsx("thead",{children:A.jsxs("tr",{children:[A.jsx("th",{children:"Tipo de Jornada"}),A.jsx("th",{children:"Puntos por Marcador Exacto"}),A.jsx("th",{children:"Puntos por acierto 1X2"})]})}),A.jsx("tbody",{children:Object.keys(Rs).map(r=>A.jsxs("tr",{children:[A.jsx("td",{children:r}),A.jsx("td",{children:Rs[r]}),A.jsx("td",{children:Sl[r]})]},r))})]})]}),A.jsxs("div",{className:"rules-section",children:[A.jsx("h3",{children:"Notas Adicionales"}),A.jsxs("ul",{children:[A.jsx("li",{children:"Las predicciones deben guardarse antes de que comience el primer partido de la jornada. Una vez que la jornada está en curso, no se pueden modificar."}),A.jsx("li",{children:"El administrador es el único que puede fijar los resultados de los partidos."}),A.jsx("li",{children:"La clasificación se actualiza automáticamente una vez que los resultados son fijados."})]})]})]}),$2=({users:r,loggedInUser:e,jornadas:t,predictions:n,pastJornadaIndex:s,setPastJornadaIndex:a})=>{var f,m,y,w,E;const u=Ne.useMemo(()=>aP(r,t,n),[r,t,n]),d=Ne.useMemo(()=>t.filter(R=>R.matches.some(M=>M.result)),[t]);return A.jsxs("div",{className:"classification-page",children:[A.jsxs("div",{className:"leaderboard",children:[A.jsx("h2",{children:"Clasificación"}),u.length>0?A.jsx("ol",{className:"leaderboard-list",children:u.map((R,M)=>A.jsxs("li",{className:`leaderboard-item ${R.id===e.id?"current-user":""}`,children:[A.jsxs("span",{className:"player-rank",children:["#",M+1]}),A.jsxs("div",{className:"player-name-and-stats",children:[A.jsxs("span",{className:"player-name",children:[R.firstName," ",R.id===e.id?"(Tú)":""]}),A.jsxs("div",{className:"player-stats",children:[A.jsxs("span",{children:["🎯 Resultados exactos: ",R.exactMatches]}),A.jsxs("span",{children:["⚖️ Aciertos 1X2: ",R.outcomeMatches]})]})]}),A.jsxs("span",{className:"player-score",children:[R.score," Pts"]})]},R.id))}):A.jsx("p",{style:{textAlign:"center",color:"var(--text-secondary)"},children:"Aún no hay jugadores registrados."})]}),d.length>0&&A.jsxs("div",{className:"results-viewer-container",children:[A.jsxs("div",{className:"results-header",children:[A.jsx("button",{onClick:()=>a(R=>R-1),disabled:s<=0,children:"<"}),A.jsxs("h3",{children:[" Resultados: ",(f=d[s])==null?void 0:f.name]}),A.jsx("span",{children:((m=d[s])==null?void 0:m.date)&&`${(y=d[s])==null?void 0:y.date.toDate().toLocaleDateString()}`}),A.jsx("button",{onClick:()=>a(R=>R+1),disabled:s>=d.length-1,children:">"})]}),A.jsx("div",{className:"results-body",children:(E=(w=d[s])==null?void 0:w.matches)==null?void 0:E.map(R=>A.jsx(lP,{match:R,jornadaType:d[s].type,predictions:n,users:r},R.id))})]})]})},W2=(r,e,t)=>{if(!r||!e.result)return{message:"",points:0,class:""};if(r.score&&e.result&&r.score.teamA===e.result.teamA&&r.score.teamB===e.result.teamB){const a=Rs[t]||0;return{message:`+${a} pts`,points:a,class:"exact-match"}}if(r.score&&e.result&&$r(r.score)===$r(e.result)){const a=Sl[t];return{message:`+${a} pts`,points:a,class:"outcome-match"}}return{message:"0 pts",points:0,class:"miss"}},lP=({match:r,jornadaType:e,predictions:t,users:n})=>{const s=n;return A.jsxs("div",{className:"results-match-card",children:[A.jsxs("div",{className:"match-teams",children:[A.jsx("span",{children:r.teamA}),A.jsx("span",{className:"match-final-result",children:r.result?`${r.result.teamA} - ${r.result.teamB}`:"N/A - N/A"}),A.jsx("span",{children:r.teamB})]}),A.jsx("ul",{className:"predictions-list",children:s.map(a=>{const u=t.find(f=>f.playerId===a.id&&f.matchId===r.id),d=W2(u,r,e);return A.jsxs("li",{className:`prediction-item ${d.class}`,children:[A.jsx("span",{className:"prediction-player-name",children:a.firstName}),A.jsx("span",{className:"player-prediction",children:u?`${u.score.teamA} - ${u.score.teamB}`:"N/P"}),A.jsx("span",{className:"prediction-points",children:d.message})]},a.id)})})]},r.id)},G2=()=>{var U,k,rt,Ct,kt;const[r,e]=Ne.useState([]),[t,n]=Ne.useState([]),[s,a]=Ne.useState([]),[u,d]=Ne.useState(null),[f,m]=Ne.useState(!1),[y,w]=Ne.useState("jornadas"),[E,R]=Ne.useState(!1),M=Ne.useMemo(()=>t.filter(ce=>ce.matches.some(Q=>Q.result)),[t]),V=Ne.useMemo(()=>t.filter(ce=>!ce.matches.some(Q=>Q.result)),[t]),[F,Y]=Ne.useState(M.length>0?M.length-1:-1);Ne.useEffect(()=>{const ce=zu.onAuthStateChanged(async Q=>{if(Q){const ae=gr.collection("users").doc(Q.uid);try{const N=await ae.get();N.exists?d({id:Q.uid,...N.data()}):(console.error("User document not found for UID:",Q.uid),d(null))}catch(N){console.error("Error fetching user document:",N),d(null)}}else d(null);m(!0)});return()=>ce()},[]),Ne.useEffect(()=>{const ce=gr.collection("users").onSnapshot(N=>{const H=N.docs.map(ue=>({id:ue.id,...ue.data()}));e(H)}),Q=gr.collection("jornadas").onSnapshot(N=>{const H=N.docs.map(ue=>({id:ue.id,...ue.data()})).sort((ue,Ie)=>ue.date.toMillis()-Ie.date.toMillis());n(H)}),ae=gr.collection("predictions").onSnapshot(N=>{const H=N.docs.map(ue=>ue.data());a(H)});return()=>{ce(),Q(),ae()}},[]),Ne.useEffect(()=>{Y(M.length>0?M.length-1:-1)},[M]);const K=async(ce,Q)=>{try{await zu.signInWithEmailAndPassword(ce,Q)}catch(ae){console.error("Login failed:",ae),alert("Email o contraseña incorrectos.")}},re=async ce=>{try{const ae=(await gr.collection("users").get()).empty,H=(await zu.createUserWithEmailAndPassword(ce.email,ce.password)).user;if(H){const ue={email:ce.email,firstName:ce.firstName,lastName:ce.lastName,isAdmin:ae};await gr.collection("users").doc(H.uid).set(ue),alert("¡Registro completado! Has iniciado sesión.")}}catch(Q){console.error("Registration Error:",Q.code),Q.code==="auth/email-already-in-use"?alert("Este email ya está registrado."):alert("Error al registrar. Por favor, inténtalo de nuevo.")}},he=async()=>{await zu.signOut()},Ae=async({firstName:ce,lastName:Q})=>{if(!u)return;const ae=gr.collection("users").doc(u.id);try{await ae.update({firstName:ce,lastName:Q}),alert("Perfil actualizado con éxito.")}catch(N){console.error("Error updating profile:",N),alert("No se pudo actualizar el perfil.")}},we=async(ce,Q)=>{const ae=zu.currentUser;if(!ae||!ae.email)return;const N=Er.auth.EmailAuthProvider.credential(ae.email,ce);try{await ae.reauthenticateWithCredential(N),await ae.updatePassword(Q),alert("Contraseña actualizada con éxito.")}catch(H){console.error("Password update failed:",H),alert("Error al cambiar la contraseña. Asegúrate de que la contraseña actual es correcta.")}},b=async(ce,Q)=>{if(!u)return;const ae=`${u.id}_${ce}`,N={playerId:u.id,matchId:ce,score:Q};try{await gr.collection("predictions").doc(ae).set(N)}catch(H){console.error("Error saving prediction:",H),alert("No se pudo guardar la predicción.")}},S=async(ce,Q)=>{const ae=gr.collection("jornadas").doc(ce);try{await ae.update({matches:Q})}catch(N){console.error("Error updating result: ",N),alert("No se pudo fijar el resultado.")}},C=async ce=>{const Q=gr.collection("jornadas").doc(ce);try{await Q.update({isClosed:!0}),alert("Jornada cerrada con éxito. Los jugadores ya no pueden cambiar sus predicciones.")}catch(ae){console.error("Error closing jornada:",ae),alert("No se pudo cerrar la jornada.")}},D=async ce=>{const Q={name:ce.name,type:ce.type,date:ce.date,matches:ce.matches.map((ae,N)=>({id:`m${Date.now()+N}`,...ae})),isClosed:!1};try{await gr.collection("jornadas").add(Q)}catch(ae){console.error("Error creating jornada:",ae),alert("No se pudo crear la jornada.")}};if(!f)return A.jsx("div",{className:"loading-container",children:"Cargando..."});if(!u)return A.jsx(O2,{onLogin:K,onRegister:re});const L=u.isAdmin;return A.jsxs("div",{children:[A.jsxs("header",{className:"app-header",children:[A.jsxs("div",{className:"header-top",children:[A.jsx("h1",{children:"Quiniela Champions"}),A.jsxs("div",{className:"header-user-info",children:[A.jsxs("span",{children:["Bienvenido, ",A.jsx("strong",{children:u.firstName})]}),A.jsx("button",{onClick:he,children:"Cerrar Sesión"})]})]}),A.jsxs("nav",{className:"navigation",children:[A.jsx("button",{onClick:()=>w("jornadas"),className:y==="jornadas"?"active":"",children:"Jornadas"}),A.jsx("button",{onClick:()=>w("clasificacion"),className:y==="clasificacion"?"active":"",children:"Clasificación"}),A.jsx("button",{onClick:()=>w("grafico"),className:y==="grafico"?"active":"",children:"Gráfico"}),A.jsx("button",{onClick:()=>w("reglas"),className:y==="reglas"?"active":"",children:"Reglas"}),A.jsx("button",{onClick:()=>w("perfil"),className:y==="perfil"?"active":"",children:"Perfil"})]})]}),A.jsxs("main",{children:[L&&y==="jornadas"&&A.jsx("div",{className:"admin-panel",children:A.jsx("button",{className:"primary",onClick:()=>R(!0),children:"+ Crear Nueva Jornada"})}),E&&A.jsx(z2,{onClose:()=>R(!1),onCreate:D}),y==="jornadas"&&A.jsxs("div",{className:"jornadas-section",children:[V.length>0&&A.jsxs("div",{className:"upcoming-jornadas",children:[V.map(ce=>A.jsx(F2,{jornada:ce,isAdmin:L,loggedInUser:u,jornadaPredictions:s.filter(Q=>ce.matches.some(ae=>ae.id===Q.matchId)).map(Q=>({...Q,jornada:ce})),onCloseJornada:C,onPredictionChange:b,onResultChange:S},ce.id)),V.length>0&&V[0].isClosed&&!V[0].matches.some(ce=>ce.result)&&A.jsx(U2,{jornada:V[0],allUserPredictions:s,users:r,jornadaType:V[0].type}),A.jsx("br",{})]}),M.length>0&&A.jsxs("div",{className:"results-viewer-container",children:[A.jsxs("div",{className:"results-header",children:[A.jsx("button",{onClick:()=>Y(ce=>ce-1),disabled:F<=0,children:"<"}),A.jsxs("h3",{children:["Resultados: ",(U=M[F])==null?void 0:U.name]}),A.jsx("span",{children:((k=M[F])==null?void 0:k.date)&&`${(rt=M[F])==null?void 0:rt.date.toDate().toLocaleDateString()}`}),A.jsx("button",{onClick:()=>Y(ce=>ce+1),disabled:F>=M.length-1,children:">"})]}),A.jsx("div",{className:"results-body",children:(kt=(Ct=M[F])==null?void 0:Ct.matches)==null?void 0:kt.map(ce=>A.jsx(lP,{match:ce,jornadaType:M[F].type,predictions:s,users:r},ce.id))})]})]}),y==="clasificacion"&&A.jsx($2,{users:r,loggedInUser:u,jornadas:t,predictions:s,pastJornadaIndex:F,setPastJornadaIndex:Y}),y==="grafico"&&A.jsxs(A.Fragment,{children:[A.jsx(j2,{users:r,jornadas:t,predictions:s}),A.jsx(B2,{users:r,jornadas:t,predictions:s})]}),y==="reglas"&&A.jsx(q2,{}),y==="perfil"&&A.jsx(L2,{user:u,onUpdateProfile:Ae,onUpdatePassword:we})]})]})},JE=document.getElementById("root");JE&&w0.createRoot(JE).render(A.jsx(G2,{}));
