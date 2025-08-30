(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const u of a.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&n(u)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();var Rm={exports:{}},Du={},Cm={exports:{}},be={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bw;function m0(){if(bw)return be;bw=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),n=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),a=Symbol.for("react.provider"),u=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),y=Symbol.for("react.lazy"),w=Symbol.iterator;function E(R){return R===null||typeof R!="object"?null:(R=w&&R[w]||R["@@iterator"],typeof R=="function"?R:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},V=Object.assign,U={};function L(R,H,ue){this.props=R,this.context=H,this.refs=U,this.updater=ue||N}L.prototype.isReactComponent={},L.prototype.setState=function(R,H){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,H,"setState")},L.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function te(){}te.prototype=L.prototype;function Q(R,H,ue){this.props=R,this.context=H,this.refs=U,this.updater=ue||N}var Y=Q.prototype=new te;Y.constructor=Q,V(Y,L.prototype),Y.isPureReactComponent=!0;var le=Array.isArray,ce=Object.prototype.hasOwnProperty,ye={current:null},D={key:!0,ref:!0,__self:!0,__source:!0};function S(R,H,ue){var Ee,ke={},Le=null,xe=null;if(H!=null)for(Ee in H.ref!==void 0&&(xe=H.ref),H.key!==void 0&&(Le=""+H.key),H)ce.call(H,Ee)&&!D.hasOwnProperty(Ee)&&(ke[Ee]=H[Ee]);var Fe=arguments.length-2;if(Fe===1)ke.children=ue;else if(1<Fe){for(var Ue=Array(Fe),Ut=0;Ut<Fe;Ut++)Ue[Ut]=arguments[Ut+2];ke.children=Ue}if(R&&R.defaultProps)for(Ee in Fe=R.defaultProps,Fe)ke[Ee]===void 0&&(ke[Ee]=Fe[Ee]);return{$$typeof:r,type:R,key:Le,ref:xe,props:ke,_owner:ye.current}}function k(R,H){return{$$typeof:r,type:R.type,key:H,ref:R.ref,props:R.props,_owner:R._owner}}function x(R){return typeof R=="object"&&R!==null&&R.$$typeof===r}function M(R){var H={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(ue){return H[ue]})}var F=/\/+/g;function C(R,H){return typeof R=="object"&&R!==null&&R.key!=null?M(""+R.key):H.toString(36)}function nt(R,H,ue,Ee,ke){var Le=typeof R;(Le==="undefined"||Le==="boolean")&&(R=null);var xe=!1;if(R===null)xe=!0;else switch(Le){case"string":case"number":xe=!0;break;case"object":switch(R.$$typeof){case r:case e:xe=!0}}if(xe)return xe=R,ke=ke(xe),R=Ee===""?"."+C(xe,0):Ee,le(ke)?(ue="",R!=null&&(ue=R.replace(F,"$&/")+"/"),nt(ke,H,ue,"",function(Ut){return Ut})):ke!=null&&(x(ke)&&(ke=k(ke,ue+(!ke.key||xe&&xe.key===ke.key?"":(""+ke.key).replace(F,"$&/")+"/")+R)),H.push(ke)),1;if(xe=0,Ee=Ee===""?".":Ee+":",le(R))for(var Fe=0;Fe<R.length;Fe++){Le=R[Fe];var Ue=Ee+C(Le,Fe);xe+=nt(Le,H,ue,Ue,ke)}else if(Ue=E(R),typeof Ue=="function")for(R=Ue.call(R),Fe=0;!(Le=R.next()).done;)Le=Le.value,Ue=Ee+C(Le,Fe++),xe+=nt(Le,H,ue,Ue,ke);else if(Le==="object")throw H=String(R),Error("Objects are not valid as a React child (found: "+(H==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":H)+"). If you meant to render a collection of children, use an array instead.");return xe}function Me(R,H,ue){if(R==null)return R;var Ee=[],ke=0;return nt(R,Ee,"","",function(Le){return H.call(ue,Le,ke++)}),Ee}function ot(R){if(R._status===-1){var H=R._result;H=H(),H.then(function(ue){(R._status===0||R._status===-1)&&(R._status=1,R._result=ue)},function(ue){(R._status===0||R._status===-1)&&(R._status=2,R._result=ue)}),R._status===-1&&(R._status=0,R._result=H)}if(R._status===1)return R._result.default;throw R._result}var pe={current:null},K={transition:null},se={ReactCurrentDispatcher:pe,ReactCurrentBatchConfig:K,ReactCurrentOwner:ye};return be.Children={map:Me,forEach:function(R,H,ue){Me(R,function(){H.apply(this,arguments)},ue)},count:function(R){var H=0;return Me(R,function(){H++}),H},toArray:function(R){return Me(R,function(H){return H})||[]},only:function(R){if(!x(R))throw Error("React.Children.only expected to receive a single React element child.");return R}},be.Component=L,be.Fragment=t,be.Profiler=s,be.PureComponent=Q,be.StrictMode=n,be.Suspense=f,be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=se,be.cloneElement=function(R,H,ue){if(R==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+R+".");var Ee=V({},R.props),ke=R.key,Le=R.ref,xe=R._owner;if(H!=null){if(H.ref!==void 0&&(Le=H.ref,xe=ye.current),H.key!==void 0&&(ke=""+H.key),R.type&&R.type.defaultProps)var Fe=R.type.defaultProps;for(Ue in H)ce.call(H,Ue)&&!D.hasOwnProperty(Ue)&&(Ee[Ue]=H[Ue]===void 0&&Fe!==void 0?Fe[Ue]:H[Ue])}var Ue=arguments.length-2;if(Ue===1)Ee.children=ue;else if(1<Ue){Fe=Array(Ue);for(var Ut=0;Ut<Ue;Ut++)Fe[Ut]=arguments[Ut+2];Ee.children=Fe}return{$$typeof:r,type:R.type,key:ke,ref:Le,props:Ee,_owner:xe}},be.createContext=function(R){return R={$$typeof:u,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},R.Provider={$$typeof:a,_context:R},R.Consumer=R},be.createElement=S,be.createFactory=function(R){var H=S.bind(null,R);return H.type=R,H},be.createRef=function(){return{current:null}},be.forwardRef=function(R){return{$$typeof:h,render:R}},be.isValidElement=x,be.lazy=function(R){return{$$typeof:y,_payload:{_status:-1,_result:R},_init:ot}},be.memo=function(R,H){return{$$typeof:m,type:R,compare:H===void 0?null:H}},be.startTransition=function(R){var H=K.transition;K.transition={};try{R()}finally{K.transition=H}},be.unstable_act=function(){throw Error("act(...) is not supported in production builds of React.")},be.useCallback=function(R,H){return pe.current.useCallback(R,H)},be.useContext=function(R){return pe.current.useContext(R)},be.useDebugValue=function(){},be.useDeferredValue=function(R){return pe.current.useDeferredValue(R)},be.useEffect=function(R,H){return pe.current.useEffect(R,H)},be.useId=function(){return pe.current.useId()},be.useImperativeHandle=function(R,H,ue){return pe.current.useImperativeHandle(R,H,ue)},be.useInsertionEffect=function(R,H){return pe.current.useInsertionEffect(R,H)},be.useLayoutEffect=function(R,H){return pe.current.useLayoutEffect(R,H)},be.useMemo=function(R,H){return pe.current.useMemo(R,H)},be.useReducer=function(R,H,ue){return pe.current.useReducer(R,H,ue)},be.useRef=function(R){return pe.current.useRef(R)},be.useState=function(R){return pe.current.useState(R)},be.useSyncExternalStore=function(R,H,ue){return pe.current.useSyncExternalStore(R,H,ue)},be.useTransition=function(){return pe.current.useTransition()},be.version="18.2.0",be}var Dw;function Ug(){return Dw||(Dw=1,Cm.exports=m0()),Cm.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vw;function g0(){if(Vw)return Du;Vw=1;var r=Ug(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),n=Object.prototype.hasOwnProperty,s=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,a={key:!0,ref:!0,__self:!0,__source:!0};function u(h,f,m){var y,w={},E=null,N=null;m!==void 0&&(E=""+m),f.key!==void 0&&(E=""+f.key),f.ref!==void 0&&(N=f.ref);for(y in f)n.call(f,y)&&!a.hasOwnProperty(y)&&(w[y]=f[y]);if(h&&h.defaultProps)for(y in f=h.defaultProps,f)w[y]===void 0&&(w[y]=f[y]);return{$$typeof:e,type:h,key:E,ref:N,props:w,_owner:s.current}}return Du.Fragment=t,Du.jsx=u,Du.jsxs=u,Du}var Ow;function _0(){return Ow||(Ow=1,Rm.exports=g0()),Rm.exports}var A=_0();const y0="modulepreload",v0=function(r){return"/"+r},Mw={},w0=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let u=function(m){return Promise.all(m.map(y=>Promise.resolve(y).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};document.getElementsByTagName("link");const h=document.querySelector("meta[property=csp-nonce]"),f=(h==null?void 0:h.nonce)||(h==null?void 0:h.getAttribute("nonce"));s=u(t.map(m=>{if(m=v0(m),m in Mw)return;Mw[m]=!0;const y=m.endsWith(".css"),w=y?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${w}`))return;const E=document.createElement("link");if(E.rel=y?"stylesheet":y0,y||(E.as="script"),E.crossOrigin="",E.href=m,f&&E.setAttribute("nonce",f),document.head.appendChild(E),y)return new Promise((N,V)=>{E.addEventListener("load",N),E.addEventListener("error",()=>V(new Error(`Unable to preload CSS for ${m}`)))})}))}function a(u){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=u,window.dispatchEvent(h),!h.defaultPrevented)throw u}return s.then(u=>{for(const h of u||[])h.status==="rejected"&&a(h.reason);return e().catch(a)})};function I0(r={}){const{immediate:e=!1,onNeedRefresh:t,onOfflineReady:n,onRegistered:s,onRegisteredSW:a,onRegisterError:u}=r;let h,f;const m=async(w=!0)=>{await f};async function y(){if("serviceWorker"in navigator){if(h=await w0(async()=>{const{Workbox:w}=await import("./workbox-window.prod.es5-B9K5rw8f.js");return{Workbox:w}},[]).then(({Workbox:w})=>new w("/sw.js",{scope:"/",type:"classic"})).catch(w=>{u==null||u(w)}),!h)return;h.addEventListener("activated",w=>{(w.isUpdate||w.isExternal)&&window.location.reload()}),h.addEventListener("installed",w=>{w.isUpdate||n==null||n()}),h.register({immediate:e}).then(w=>{a?a("/sw.js",w):s==null||s(w)}).catch(w=>{u==null||u(w)})}}return f=y(),m}var Re=Ug();const XE=Re.createContext(void 0),E0=({children:r})=>{const[e,t]=Re.useState("ca");return A.jsx(XE.Provider,{value:{language:e,setLanguage:t},children:r})},T0=()=>{const r=Re.useContext(XE);if(r===void 0)throw new Error("useLanguage must be used within a LanguageProvider");return r},_i={ca:{app_title:"Quiniela Champions",loading:"Carregant...",welcome:"Benvingut/da",logout:"Tancar sessió",languageName:"Català",close:"Tancar",nav_jornadas:"Jornades",nav_clasificacion:"Classificació",nav_grafico:"Gràfic",nav_rules:"Regles",nav_profile:"Perfil",login_title:"Iniciar sessió",register_title:"Crear Compte",login_email:"Correu electrònic",login_password:"Contrasenya",login_button:"Iniciar sessió",register_firstName:"Nom",register_lastName:"Cognom",register_button:"Registrar-se",login_noAccount:"¿No tens compte? Registra't",register_hasAccount:"¿Ja tens compte? Inicia sessió",login_alert_emptyFields:"Si us plau, introdueix correu electrònic i contrasenya.",register_alert_emptyFields:"Si us plau, completa tots els camps.",register_alert_success:"¡Registre completat! Has iniciat sessió.",login_alert_failed:"Correu electrònic o contrasenya incorrectes.",register_alert_emailExists:"Aquest correu electrònic ja està registrat.",register_alert_error:"Error al registrar. Si us plau, torna-ho a intentar.",profile_title:"Perfil d'usuari",profile_personalData:"Dades personals",profile_firstNameLabel:"Nom",profile_lastNameLabel:"Cognom",profile_languageLabel:"Idioma",profile_updateButton:"Actualitzar perfil",profile_passwordSection:"Canviar contrasenya",profile_currentPassword:"Contrasenya actual",profile_newPassword:"Nova contrasenya",profile_newPasswordIntro:"Introdueix la nueva contrasenya",profile_confirmPasswordPlaceholder:"Confirmar la contrasenya",profile_confirmPassword:"Confirmar nova contrasenya",profile_changePasswordButton:"Canviar contrasenya",profile_alert_emptyFields:"Nom i cognom no poden estar buits.",profile_alert_passwordEmptyFields:"Si us plau, omple tots els camps de contrasenya.",profile_alert_passwordMismatch:"Les contrasenyes noves no coincideixen.",profile_alert_updateSuccess:"Perfil actualitzat amb èxit.",profile_alert_updateFailed:"No s'ha pogut actualitzar el perfil.",profile_alert_passwordUpdateSuccess:"Contrasenya actualitzada amb èxit.",profile_alert_passwordUpdateFailed:"Error al canviar la contrasenya. Assegura't que la contrasenya actual és correcta.",jornada_closedOverlay:"Jornada tancada!",jornada_predictionPending:"Pendent",jornada_prediction:"La teva predicció",jornada_savePredictions:"Guardar Prediccions",jornada_saveResults:"Guardar Resultats",jornada_closeJornada:"Tancar Jornada",jornada_createModal_title:"Crear Nova Jornada",jornada_createModal_name:"Nom de la Jornada",jornada_createModal_type:"Tipus de Jornada",jornada_createModal_date:"Data de la Jornada",jornada_createModal_matches:"Partits",jornada_createModal_addMatch:"+ Afegir Partit",jornada_createModal_cancel:"Cancel·lar",jornada_createModal_createButton:"Crear Jornada",jornada_createModal_alert_emptyFields:"Si us plau, completa tots els camps.",jornada_alert_closeSuccess:"Jornada tancada amb èxit. Els jugadors ja no poden canviar les seves prediccions.",jornada_alert_closeFailed:"No s'ha pogut tancar la jornada_",jornada_alert_createFailed:"No s'ha pogut crear la jornada_",jornada_alert_savePredictionFailed:"No s'ha pogut guardar la predicció.",jornada_alert_saveResultFailed:"No s'ha pogut fixar el resultat.",clasificacion_title:"Classificació",clasificacion_noPlayers:"Encara no hi ha jugadors registrats.",clasificacion_currentUser:"(Tu)",clasificacion_exactMatches:"🎯 Resultats exactes:",clasificacion_outcomeMatches:"⚖️ Encerts 1X2:",clasificacion_points:"Pts",clasificacion_resultsTitle:"Resultats",results_resultado:"Resultat",results_noResult:"N/A - N/A",results_noAccuracy:"Sense encert",results_exactMatchPoints:" Punts! (Marcador exacte)",results_outcomeMatchPoints:" Punts! (1X2 encertat)",results_finalResult:"Resultat final:",userPredictions_title:"Prediccions de Jugadors",userPredictions_noPrediction:"N/P",chart_evolution_title:"Evolució de la Classificació",tooltipJornada:"Jornada:",tooltipPoints:"Punts:",chart_evolution_noData:"Encara no hi ha prou dades per mostrar el gràfic. Es necessita almenys una jornada amb resultats.",chart_evolution_title_pos:"Evolució de la Posició",rules_title:"Regles del Joc",scoringSystem_title:"Sistema de Puntuació",scoringSystem_text1:"Els punts s'atorguen al final de cada partit segons la precisió de la teva predicció. Hi ha dues formes de sumar punts:",scoringSystem_exactMatch_title:"Marcador encertat",scoringSystem_exactMatch_text:"Endevines el resultat exacte del partit.",scoringSystem_outcomeMatch_title:"1X2 encertat",scoringSystem_outcomeMatch_text:"No endevines el marcador exacte, però sí predius correctament l'equip que guanya, o si el partit acaba en empat.",scoringSystem_text2:"La quantitat de punts varia segons la importància de la jornada:",pointsTable_title:"Taula de Punts",pointsTable_jornadaType:"Tipus de Jornada",pointsTable_exactScorePoints:"Punts per Marcador Exacte",pointsTable_outcomePoints:"Punts per acierto 1X2",additionalNotes_title:"Notes Addicionals",additionalNotes_note1:"Les prediccions s'han de guardar abans que comenci el primer partit de la jornada_ Una vegada que la jornada està en curs, no es poden modificar.",additionalNotes_note2:"L'administrador és l'únic que pot fixar els resultats dels partits.",additionalNotes_note3:"La classificació s'actualitza automàticament una vegada els resultats són fixats."},es:{app_title:"Quiniela Champions",loading:"Cargando...",welcome:"Bienvenido/a",logout:"Cerrar Sesión",languageName:"Español",close:"Cerrar",nav_jornadas:"Jornadas",nav_clasificacion:"Clasificación",nav_grafico:"Gráfico",nav_rules:"Reglas",nav_profile:"Perfil",login_title:"Iniciar Sesión",register_title:"Crear Cuenta",login_email:"Email",login_password:"Contraseña",login_button:"Iniciar Sesión",register_firstName:"Nombre",register_lastName:"Apellido",register_button:"Registrarse",login_noAccount:"¿No tienes cuenta? Regístrate",register_hasAccount:"¿Ya tienes una cuenta? Inicia sesión",login_alert_emptyFields:"Por favor, introduce email y contraseña.",register_alert_emptyFields:"Por favor, completa todos los campos.",register_alert_success:"¡Registro completado! Has iniciado sesión.",login_alert_failed:"Email o contraseña incorrectos.",register_alert_emailExists:"Este email ya está registrado.",register_alert_error:"Error al registrar. Por favor, inténtalo de nuevo.",profile_title:"Perfil de Usuario",profile_personalData:"Datos Personales",profile_firstNameLabel:"Nombre",profile_lastNameLabel:"Apellido",profile_languageLabel:"Idioma",profile_updateButton:"Actualizar Perfil",profile_passwordSection:"Cambiar Contraseña",profile_currentPassword:"Contraseña Actual",profile_newPassword:"Nueva Contraseña",profile_newPasswordIntro:"Introduce la nueva contraseña",profile_confirmPassword:"Confirmar Nueva Contraseña",profile_confirmPasswordPlaceholder:"Confirmar nueva contraseña",profile_changePasswordButton:"Cambiar Contraseña",profile_alert_emptyFields:"Nombre y apellido no pueden estar vacíos.",profile_alert_passwordEmptyFields:"Por favor, rellena todos los campos de contraseña.",profile_alert_passwordMismatch:"Las contraseñas nuevas no coinciden.",profile_alert_updateSuccess:"Perfil actualizado con éxito.",profile_alert_updateFailed:"No se pudo actualizar el perfil.",profile_alert_passwordUpdateSuccess:"Contraseña actualizada con éxito.",profile_alert_passwordUpdateFailed:"Error al cambiar la contraseña. Asegúrate de que la contraseña actual es correcta.",jornada_closedOverlay:"¡Jornada cerrada!",jornada_predictionPending:"Pendiente",jornada_prediction:"Tu predicción",jornada_savePredictions:"Guardar Predicciones",jornada_saveResults:"Guardar Resultados",jornada_closeJornada:"Cerrar Jornada",jornada_createModal_title:"Crear Nueva Jornada",jornada_createModal_name:"Nombre de la Jornada",jornada_createModal_type:"Tipo de Jornada",jornada_createModal_date:"Fecha de la Jornada",jornada_createModal_matches:"Partidos",jornada_createModal_addMatch:"+ Añadir Partido",jornada_createModal_cancel:"Cancelar",jornada_createModal_createButton:"Crear Jornada",jornada_createModal_alert_emptyFields:"Por favor, completa todos los campos.",jornada_alert_closeSuccess:"Jornada cerrada con éxito. Los jugadores ya no pueden cambiar sus predicciones.",jornada_alert_closeFailed:"No se pudo cerrar la jornada_",jornada_alert_createFailed:"No se pudo crear la jornada_",jornada_alert_savePredictionFailed:"No se pudo guardar la predicción.",jornada_alert_saveResultFailed:"No se pudo fijar el resultado.",clasificacion_title:"Clasificación",clasificacion_noPlayers:"Aún no hay jugadores registrados.",clasificacion_currentUser:"(Tú)",clasificacion_exactMatches:"🎯 Resultados exactos:",clasificacion_outcomeMatches:"⚖️ Aciertos 1X2:",clasificacion_points:"Pts",clasificacion_resultsTitle:"Resultados",results_resultado:"Resultado",results_noResult:"N/A - N/A",results_noAccuracy:"Sin acierto",results_exactMatchPoints:" Puntos! (Marcador exacto)",results_outcomeMatchPoints:" Puntos! (1X2 acertado)",results_finalResult:"Resultado final:",userPredictions_title:"Predicciones de Jugadores",userPredictions_noPrediction:"N/P",chart_evolution_title:"Evolución de la clasificación",tooltipJornada:"Jornada:",tooltipPoints:"Puntos:",chart_evolution_noData:"Aún no hay suficientes datos para mostrar el gráfico. Se necesita al menos una jornada con resultados.",chart_evolution_title_pos:"Evolución de la Posición",rules_title:"Reglas del Juego",scoringSystem_title:"Sistema de Puntuación",scoringSystem_text1:"Los puntos se otorgan al final de cada partido según la precisión de tu predicción. Hay dos formas de sumar puntos:",scoringSystem_exactMatch_title:"Acierto de Marcador",scoringSystem_exactMatch_text:"Adivinas el resultado exacto del partido.",scoringSystem_outcomeMatch_title:"Acierto de 1X2",scoringSystem_outcomeMatch_text:"No aciertas el marcador exacto, pero sí predices correctamente qué equipo gana, o si el partido termina en empate.",scoringSystem_text2:"La cantidad de puntos varía según la importancia de la jornada:",pointsTable_title:"Tabla de Puntos",pointsTable_jornadaType:"Tipo de Jornada",pointsTable_exactScorePoints:"Puntos por Marcador Exacto",pointsTable_outcomePoints:"Puntos por acierto 1X2",additionalNotes_title:"Notas Adicionales",additionalNotes_note1:"Las predicciones deben guardarse antes de que comience el primer partido de la jornada_ Una vez que la jornada está en curso, no se pueden modificar.",additionalNotes_note2:"El administrador es el único que puede fijar los resultados de los partidos.",additionalNotes_note3:"La clasificación se actualiza automáticamente una vez que los resultados son fijados."},en:{app_title:"Champions League Pool",loading:"Loading...",welcome:"Welcome",logout:"Logout",languageName:"English",close:"Close",nav_jornadas:"Matchdays",nav_clasificacion:"Standings",nav_grafico:"Chart",nav_rules:"Rules",nav_profile:"Profile",login_title:"Login",register_title:"Create Account",login_email:"Email",login_password:"Password",login_button:"Login",register_firstName:"First Name",register_lastName:"Last Name",register_button:"Register",login_noAccount:"Don't have an account? Register",register_hasAccount:"Already have an account? Login",login_alert_emptyFields:"Please enter email and password.",register_alert_emptyFields:"Please fill in all fields.",register_alert_success:"Registration complete! You have been logged in.",login_alert_failed:"Incorrect email or password.",register_alert_emailExists:"This email is already registered.",register_alert_error:"Error during registration. Please try again.",profile_title:"User Profile",profile_personalData:"Personal Data",profile_firstNameLabel:"First Name",profile_lastNameLabel:"Last Name",profile_languageLabel:"Language",profile_updateButton:"Update Profile",profile_passwordSection:"Change Password",profile_currentPassword:"Current Password",profile_newPassword:"New Password",profile_newPasswordIntro:"Add a new password",profile_confirmPasswordPlaceholder:"Confirm New Password",profile_confirmPassword:"Confirm New Password",profile_changePasswordButton:"Change Password",profile_alert_emptyFields:"First name and last name cannot be empty.",profile_alert_passwordEmptyFields:"Please fill in all password fields.",profile_alert_passwordMismatch:"New passwords do not match.",profile_alert_updateSuccess:"Profile updated successfully.",profile_alert_updateFailed:"Could not update profile_",profile_alert_passwordUpdateSuccess:"Password updated successfully.",profile_alert_passwordUpdateFailed:"Error changing password. Please ensure your current password is correct.",jornada_closedOverlay:"Matchday Closed!",jornada_predictionPending:"Pending",jornada_prediction:"Your prediction",jornada_savePredictions:"Save Predictions",jornada_saveResults:"Save Results",jornada_closeJornada:"Close Matchday",jornada_createModal_title:"Create New Matchday",jornada_createModal_name:"Matchday Name",jornada_createModal_type:"Matchday Type",jornada_createModal_date:"Matchday Date",jornada_createModal_matches:"Matches",jornada_createModal_addMatch:"+ Add Match",jornada_createModal_cancel:"Cancel",jornada_createModal_createButton:"Create Matchday",jornada_createModal_alert_emptyFields:"Please fill in all fields.",jornada_alert_closeSuccess:"Matchday closed successfully. Players can no longer change their predictions.",jornada_alert_closeFailed:"Could not close matchday.",jornada_alert_createFailed:"Could not create matchday.",jornada_alert_savePredictionFailed:"Could not save prediction.",jornada_alert_saveResultFailed:"Could not set result.",clasificacion_title:"Standings",clasificacion_noPlayers:"No players registered yet.",clasificacion_currentUser:"(You)",clasificacion_exactMatches:"🎯 Exact results:",clasificacion_outcomeMatches:"⚖️ 1X2 correct:",clasificacion_points:"Pts",clasificacion_resultsTitle:"Results",results_resultado:"Result",results_noResult:"N/A - N/A",results_noAccuracy:"No accuracy",results_exactMatchPoints:" Points! (Exact score)",results_outcomeMatchPoints:" Points! (1X2 correct)",results_finalResult:"Final Result:",userPredictions_title:"Player Predictions",userPredictions_noPrediction:"N/P",chart_evolution_title:"Standings Evolution",tooltipJornada:"Matchday:",tooltipPoints:"Points:",chart_evolution_noData:"Not enough data to show the chart yet. At least one matchday with results is needed.",chart_evolution_title_pos:"Position Evolution",rules_title:"Game Rules",scoringSystem_title:"Scoring System",scoringSystem_text1:"Points are awarded at the end of each match based on the accuracy of your prediction. There are two ways to earn points:",scoringSystem_exactMatch_title:"Exact Score",scoringSystem_exactMatch_text:"You predict the exact final score of the match.",scoringSystem_outcomeMatch_title:"1X2 Correct",scoringSystem_outcomeMatch_text:"You don't get the exact score right, but you correctly predict which team wins, or if the match ends in a draw.",scoringSystem_text2:"The number of points varies depending on the importance of the matchday:",pointsTable_title:"Points Table",pointsTable_jornadaType:"Matchday Type",pointsTable_exactScorePoints:"Points for Exact Score",pointsTable_outcomePoints:"Points for 1X2 Correct",additionalNotes_title:"Additional Notes",additionalNotes_note1:"Predictions must be saved before the first match of the matchday begins. Once the matchday is underway, they cannot be changed.",additionalNotes_note2:"The administrator is the only one who can set the match results.",additionalNotes_note3:"The standings are updated automatically once the results are set."}},S0=()=>{};var Lw={};/**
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
 */const ZE=function(r){const e=[];let t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},A0=function(r){const e=[];let t=0,n=0;for(;t<r.length;){const s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){const a=r[t++];e[n++]=String.fromCharCode((s&31)<<6|a&63)}else if(s>239&&s<365){const a=r[t++],u=r[t++],h=r[t++],f=((s&7)<<18|(a&63)<<12|(u&63)<<6|h&63)-65536;e[n++]=String.fromCharCode(55296+(f>>10)),e[n++]=String.fromCharCode(56320+(f&1023))}else{const a=r[t++],u=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(a&63)<<6|u&63)}}return e.join("")},eT={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){const a=r[s],u=s+1<r.length,h=u?r[s+1]:0,f=s+2<r.length,m=f?r[s+2]:0,y=a>>2,w=(a&3)<<4|h>>4;let E=(h&15)<<2|m>>6,N=m&63;f||(N=64,u||(E=64)),n.push(t[y],t[w],t[E],t[N])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(ZE(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):A0(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){const a=t[r.charAt(s++)],h=s<r.length?t[r.charAt(s)]:0;++s;const m=s<r.length?t[r.charAt(s)]:64;++s;const w=s<r.length?t[r.charAt(s)]:64;if(++s,a==null||h==null||m==null||w==null)throw new P0;const E=a<<2|h>>4;if(n.push(E),m!==64){const N=h<<4&240|m>>2;if(n.push(N),w!==64){const V=m<<6&192|w;n.push(V)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class P0 extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const R0=function(r){const e=ZE(r);return eT.encodeByteArray(e,!0)},qd=function(r){return R0(r).replace(/\./g,"")},jg=function(r){try{return eT.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function $d(r,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const t=e;return new Date(t.getTime());case Object:r===void 0&&(r={});break;case Array:r=[];break;default:return e}for(const t in e)!e.hasOwnProperty(t)||!C0(t)||(r[t]=$d(r[t],e[t]));return r}function C0(r){return r!=="__proto__"}/**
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
 */const k0=()=>Bg().__FIREBASE_DEFAULTS__,N0=()=>{if(typeof process>"u"||typeof Lw>"u")return;const r=Lw.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},x0=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&jg(r[1]);return e&&JSON.parse(e)},zg=()=>{try{return S0()||k0()||N0()||x0()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},qg=()=>{var r;return(r=zg())==null?void 0:r.config},b0=r=>{var e;return(e=zg())==null?void 0:e[`_${r}`]};/**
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
 */class D0{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}}/**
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
 */function Pl(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function tT(r){return(await fetch(r,{credentials:"include"})).ok}/**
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
 */function V0(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,a=r.sub||r.user_id;if(!a)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const u={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:a,user_id:a,firebase:{sign_in_provider:"custom",identities:{}},...r};return[qd(JSON.stringify(t)),qd(JSON.stringify(u)),""].join(".")}const Yu={};function O0(){const r={prod:[],emulator:[]};for(const e of Object.keys(Yu))Yu[e]?r.emulator.push(e):r.prod.push(e);return r}function M0(r){let e=document.getElementById(r),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",r),t=!0),{created:t,element:e}}let Fw=!1;function nT(r,e){if(typeof window>"u"||typeof document>"u"||!Pl(window.location.host)||Yu[r]===e||Yu[r]||Fw)return;Yu[r]=e;function t(E){return`__firebase__banner__${E}`}const n="__firebase__banner",a=O0().prod.length>0;function u(){const E=document.getElementById(n);E&&E.remove()}function h(E){E.style.display="flex",E.style.background="#7faaf0",E.style.position="fixed",E.style.bottom="5px",E.style.left="5px",E.style.padding=".5em",E.style.borderRadius="5px",E.style.alignItems="center"}function f(E,N){E.setAttribute("width","24"),E.setAttribute("id",N),E.setAttribute("height","24"),E.setAttribute("viewBox","0 0 24 24"),E.setAttribute("fill","none"),E.style.marginLeft="-6px"}function m(){const E=document.createElement("span");return E.style.cursor="pointer",E.style.marginLeft="16px",E.style.fontSize="24px",E.innerHTML=" &times;",E.onclick=()=>{Fw=!0,u()},E}function y(E,N){E.setAttribute("id",N),E.innerText="Learn more",E.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",E.setAttribute("target","__blank"),E.style.paddingLeft="5px",E.style.textDecoration="underline"}function w(){const E=M0(n),N=t("text"),V=document.getElementById(N)||document.createElement("span"),U=t("learnmore"),L=document.getElementById(U)||document.createElement("a"),te=t("preprendIcon"),Q=document.getElementById(te)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(E.created){const Y=E.element;h(Y),y(L,U);const le=m();f(Q,te),Y.append(Q,V,L,le),document.body.appendChild(Y)}a?(V.innerText="Preview backend disconnected.",Q.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(Q.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,V.innerText="Preview backend running in this workspace."),V.setAttribute("id",N)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",w):w()}/**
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
 */function gt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function L0(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(gt())}function gf(){var e;const r=(e=zg())==null?void 0:e.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function F0(){return typeof window<"u"||rT()}function rT(){return typeof WorkerGlobalScope<"u"&&typeof self<"u"&&self instanceof WorkerGlobalScope}function U0(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function iT(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function $g(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function sT(){const r=gt();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function oT(){return!gf()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function aT(){return!gf()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function dc(){try{return typeof indexedDB=="object"}catch{return!1}}function j0(){return new Promise((r,e)=>{try{let t=!0;const n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var a;e(((a=s.error)==null?void 0:a.message)||"")}}catch(t){e(t)}})}/**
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
 */const B0="FirebaseError";class _n extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=B0,Object.setPrototypeOf(this,_n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,jo.prototype.create)}}class jo{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},s=`${this.service}/${e}`,a=this.errors[e],u=a?z0(a,n):"Error",h=`${this.serviceName}: ${u} (${s}).`;return new _n(s,h,n)}}function z0(r,e){return r.replace(q0,(t,n)=>{const s=e[n];return s!=null?String(s):`<${n}?>`})}const q0=/\{\$([^}]+)}/g;/**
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
 */function Uw(r,e){return Object.prototype.hasOwnProperty.call(r,e)}function $0(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function _s(r,e){if(r===e)return!0;const t=Object.keys(r),n=Object.keys(e);for(const s of t){if(!n.includes(s))return!1;const a=r[s],u=e[s];if(jw(a)&&jw(u)){if(!_s(a,u))return!1}else if(a!==u)return!1}for(const s of n)if(!t.includes(s))return!1;return!0}function jw(r){return r!==null&&typeof r=="object"}/**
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
 */function Rl(r){const e=[];for(const[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Qa(r){const e={};return r.replace(/^\?/,"").split("&").forEach(n=>{if(n){const[s,a]=n.split("=");e[decodeURIComponent(s)]=decodeURIComponent(a)}}),e}function qu(r){const e=r.indexOf("?");if(!e)return"";const t=r.indexOf("#",e);return r.substring(e,t>0?t:void 0)}function lT(r,e){const t=new W0(r,e);return t.subscribe.bind(t)}class W0{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");G0(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=km),s.error===void 0&&(s.error=km),s.complete===void 0&&(s.complete=km);const a=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),a}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function G0(r,e){if(typeof r!="object"||r===null)return!1;for(const t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function km(){}/**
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
 */function Ae(r){return r&&r._delegate?r._delegate:r}class Jr{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const fo="[DEFAULT]";/**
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
 */class H0{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const n=new D0;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),n=(e==null?void 0:e.optional)??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Q0(e))try{this.getOrInitializeService({instanceIdentifier:fo})}catch{}for(const[t,n]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const a=this.getOrInitializeService({instanceIdentifier:s});n.resolve(a)}catch{}}}}clearInstance(e=fo){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=fo){return this.instances.has(e)}getOptions(e=fo){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[a,u]of this.instancesDeferred.entries()){const h=this.normalizeInstanceIdentifier(a);n===h&&u.resolve(s)}return s}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);const a=this.instances.get(n);return a&&e(a,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:K0(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=fo){return this.component?this.component.multipleInstances?e:fo:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function K0(r){return r===fo?void 0:r}function Q0(r){return r.instantiationMode==="EAGER"}/**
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
 */class uT{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new H0(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */const Wg=[];var De;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(De||(De={}));const cT={debug:De.DEBUG,verbose:De.VERBOSE,info:De.INFO,warn:De.WARN,error:De.ERROR,silent:De.SILENT},J0=De.INFO,Y0={[De.DEBUG]:"log",[De.VERBOSE]:"log",[De.INFO]:"info",[De.WARN]:"warn",[De.ERROR]:"error"},X0=(r,e,...t)=>{if(e<r.logLevel)return;const n=new Date().toISOString(),s=Y0[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class _f{constructor(e){this.name=e,this._logLevel=J0,this._logHandler=X0,this._userLogHandler=null,Wg.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in De))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?cT[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,De.DEBUG,...e),this._logHandler(this,De.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,De.VERBOSE,...e),this._logHandler(this,De.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,De.INFO,...e),this._logHandler(this,De.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,De.WARN,...e),this._logHandler(this,De.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,De.ERROR,...e),this._logHandler(this,De.ERROR,...e)}}function Z0(r){Wg.forEach(e=>{e.setLogLevel(r)})}function eC(r,e){for(const t of Wg){let n=null;e&&e.level&&(n=cT[e.level]),r===null?t.userLogHandler=null:t.userLogHandler=(s,a,...u)=>{const h=u.map(f=>{if(f==null)return null;if(typeof f=="string")return f;if(typeof f=="number"||typeof f=="boolean")return f.toString();if(f instanceof Error)return f.message;try{return JSON.stringify(f)}catch{return null}}).filter(f=>f).join(" ");a>=(n??s.logLevel)&&r({level:De[a].toLowerCase(),message:h,args:u,type:s.name})}}}const tC=(r,e)=>e.some(t=>r instanceof t);let Bw,zw;function nC(){return Bw||(Bw=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function rC(){return zw||(zw=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const hT=new WeakMap,Xm=new WeakMap,dT=new WeakMap,Nm=new WeakMap,Gg=new WeakMap;function iC(r){const e=new Promise((t,n)=>{const s=()=>{r.removeEventListener("success",a),r.removeEventListener("error",u)},a=()=>{t(ds(r.result)),s()},u=()=>{n(r.error),s()};r.addEventListener("success",a),r.addEventListener("error",u)});return e.then(t=>{t instanceof IDBCursor&&hT.set(t,r)}).catch(()=>{}),Gg.set(e,r),e}function sC(r){if(Xm.has(r))return;const e=new Promise((t,n)=>{const s=()=>{r.removeEventListener("complete",a),r.removeEventListener("error",u),r.removeEventListener("abort",u)},a=()=>{t(),s()},u=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",a),r.addEventListener("error",u),r.addEventListener("abort",u)});Xm.set(r,e)}let Zm={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return Xm.get(r);if(e==="objectStoreNames")return r.objectStoreNames||dT.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return ds(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function oC(r){Zm=r(Zm)}function aC(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const n=r.call(xm(this),e,...t);return dT.set(n,e.sort?e.sort():[e]),ds(n)}:rC().includes(r)?function(...e){return r.apply(xm(this),e),ds(hT.get(this))}:function(...e){return ds(r.apply(xm(this),e))}}function lC(r){return typeof r=="function"?aC(r):(r instanceof IDBTransaction&&sC(r),tC(r,nC())?new Proxy(r,Zm):r)}function ds(r){if(r instanceof IDBRequest)return iC(r);if(Nm.has(r))return Nm.get(r);const e=lC(r);return e!==r&&(Nm.set(r,e),Gg.set(e,r)),e}const xm=r=>Gg.get(r);function uC(r,e,{blocked:t,upgrade:n,blocking:s,terminated:a}={}){const u=indexedDB.open(r,e),h=ds(u);return n&&u.addEventListener("upgradeneeded",f=>{n(ds(u.result),f.oldVersion,f.newVersion,ds(u.transaction),f)}),t&&u.addEventListener("blocked",f=>t(f.oldVersion,f.newVersion,f)),h.then(f=>{a&&f.addEventListener("close",()=>a()),s&&f.addEventListener("versionchange",m=>s(m.oldVersion,m.newVersion,m))}).catch(()=>{}),h}const cC=["get","getKey","getAll","getAllKeys","count"],hC=["put","add","delete","clear"],bm=new Map;function qw(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(bm.get(e))return bm.get(e);const t=e.replace(/FromIndex$/,""),n=e!==t,s=hC.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||cC.includes(t)))return;const a=async function(u,...h){const f=this.transaction(u,s?"readwrite":"readonly");let m=f.store;return n&&(m=m.index(h.shift())),(await Promise.all([m[t](...h),s&&f.done]))[0]};return bm.set(e,a),a}oC(r=>({...r,get:(e,t,n)=>qw(e,t)||r.get(e,t,n),has:(e,t)=>!!qw(e,t)||r.has(e,t)}));/**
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
 */class dC{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(fC(t)){const n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}}function fC(r){const e=r.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Wd="@firebase/app",eg="0.14.1";/**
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
 */const Ii=new _f("@firebase/app"),pC="@firebase/app-compat",mC="@firebase/analytics-compat",gC="@firebase/analytics",_C="@firebase/app-check-compat",yC="@firebase/app-check",vC="@firebase/auth",wC="@firebase/auth-compat",IC="@firebase/database",EC="@firebase/data-connect",TC="@firebase/database-compat",SC="@firebase/functions",AC="@firebase/functions-compat",PC="@firebase/installations",RC="@firebase/installations-compat",CC="@firebase/messaging",kC="@firebase/messaging-compat",NC="@firebase/performance",xC="@firebase/performance-compat",bC="@firebase/remote-config",DC="@firebase/remote-config-compat",VC="@firebase/storage",OC="@firebase/storage-compat",MC="@firebase/firestore",LC="@firebase/ai",FC="@firebase/firestore-compat",UC="firebase",jC="12.1.0";/**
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
 */const ys="[DEFAULT]",BC={[Wd]:"fire-core",[pC]:"fire-core-compat",[gC]:"fire-analytics",[mC]:"fire-analytics-compat",[yC]:"fire-app-check",[_C]:"fire-app-check-compat",[vC]:"fire-auth",[wC]:"fire-auth-compat",[IC]:"fire-rtdb",[EC]:"fire-data-connect",[TC]:"fire-rtdb-compat",[SC]:"fire-fn",[AC]:"fire-fn-compat",[PC]:"fire-iid",[RC]:"fire-iid-compat",[CC]:"fire-fcm",[kC]:"fire-fcm-compat",[NC]:"fire-perf",[xC]:"fire-perf-compat",[bC]:"fire-rc",[DC]:"fire-rc-compat",[VC]:"fire-gcs",[OC]:"fire-gcs-compat",[MC]:"fire-fst",[FC]:"fire-fst-compat",[LC]:"fire-vertex","fire-js":"fire-js",[UC]:"fire-js-all"};/**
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
 */const vs=new Map,nl=new Map,rl=new Map;function fc(r,e){try{r.container.addComponent(e)}catch(t){Ii.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function fT(r,e){r.container.addOrOverwriteComponent(e)}function ws(r){const e=r.name;if(rl.has(e))return Ii.debug(`There were multiple attempts to register component ${e}.`),!1;rl.set(e,r);for(const t of vs.values())fc(t,r);for(const t of nl.values())fc(t,r);return!0}function pT(r,e){const t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function zC(r,e,t=ys){pT(r,e).clearInstance(t)}function Hg(r){return r.options!==void 0}function mT(r){return Hg(r)?!1:"authIdToken"in r||"appCheckToken"in r||"releaseOnDeref"in r||"automaticDataCollectionEnabled"in r}function ht(r){return r==null?!1:r.settings!==void 0}function qC(){rl.clear()}/**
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
 */const $C={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},zn=new jo("app","Firebase",$C);/**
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
 */let gT=class{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Jr("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw zn.create("app-deleted",{appName:this._name})}};/**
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
 */function $w(r,e){const t=jg(r.split(".")[1]);if(t===null){console.error(`FirebaseServerApp ${e} is invalid: second part could not be parsed.`);return}if(JSON.parse(t).exp===void 0){console.error(`FirebaseServerApp ${e} is invalid: expiration claim could not be parsed`);return}const s=JSON.parse(t).exp*1e3,a=new Date().getTime();s-a<=0&&console.error(`FirebaseServerApp ${e} is invalid: the token has expired.`)}class WC extends gT{constructor(e,t,n,s){const a=t.automaticDataCollectionEnabled!==void 0?t.automaticDataCollectionEnabled:!0,u={name:n,automaticDataCollectionEnabled:a};if(e.apiKey!==void 0)super(e,u,s);else{const h=e;super(h.options,u,s)}this._serverConfig={automaticDataCollectionEnabled:a,...t},this._serverConfig.authIdToken&&$w(this._serverConfig.authIdToken,"authIdToken"),this._serverConfig.appCheckToken&&$w(this._serverConfig.appCheckToken,"appCheckToken"),this._finalizationRegistry=null,typeof FinalizationRegistry<"u"&&(this._finalizationRegistry=new FinalizationRegistry(()=>{this.automaticCleanup()})),this._refCount=0,this.incRefCount(this._serverConfig.releaseOnDeref),this._serverConfig.releaseOnDeref=void 0,t.releaseOnDeref=void 0,Er(Wd,eg,"serverapp")}toJSON(){}get refCount(){return this._refCount}incRefCount(e){this.isDeleted||(this._refCount++,e!==void 0&&this._finalizationRegistry!==null&&this._finalizationRegistry.register(e,this))}decRefCount(){return this.isDeleted?0:--this._refCount}automaticCleanup(){Qg(this)}get settings(){return this.checkDestroyed(),this._serverConfig}checkDestroyed(){if(this.isDeleted)throw zn.create("server-app-deleted")}}/**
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
 */const Ns=jC;function Kg(r,e={}){let t=r;typeof e!="object"&&(e={name:e});const n={name:ys,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw zn.create("bad-app-name",{appName:String(s)});if(t||(t=qg()),!t)throw zn.create("no-options");const a=vs.get(s);if(a){if(_s(t,a.options)&&_s(n,a.config))return a;throw zn.create("duplicate-app",{appName:s})}const u=new uT(s);for(const f of rl.values())u.addComponent(f);const h=new gT(t,n,u);return vs.set(s,h),h}function GC(r,e={}){if(F0()&&!rT())throw zn.create("invalid-server-app-environment");let t,n=e||{};if(r&&(Hg(r)?t=r.options:mT(r)?n=r:t=r),n.automaticDataCollectionEnabled===void 0&&(n.automaticDataCollectionEnabled=!0),t||(t=qg()),!t)throw zn.create("no-options");const s={...n,...t};s.releaseOnDeref!==void 0&&delete s.releaseOnDeref;const a=y=>[...y].reduce((w,E)=>Math.imul(31,w)+E.charCodeAt(0)|0,0);if(n.releaseOnDeref!==void 0&&typeof FinalizationRegistry>"u")throw zn.create("finalization-registry-not-supported",{});const u=""+a(JSON.stringify(s)),h=nl.get(u);if(h)return h.incRefCount(n.releaseOnDeref),h;const f=new uT(u);for(const y of rl.values())f.addComponent(y);const m=new WC(t,n,u,f);return nl.set(u,m),m}function HC(r=ys){const e=vs.get(r);if(!e&&r===ys&&qg())return Kg();if(!e)throw zn.create("no-app",{appName:r});return e}function KC(){return Array.from(vs.values())}async function Qg(r){let e=!1;const t=r.name;vs.has(t)?(e=!0,vs.delete(t)):nl.has(t)&&r.decRefCount()<=0&&(nl.delete(t),e=!0),e&&(await Promise.all(r.container.getProviders().map(n=>n.delete())),r.isDeleted=!0)}function Er(r,e,t){let n=BC[r]??r;t&&(n+=`-${t}`);const s=n.match(/\s|\//),a=e.match(/\s|\//);if(s||a){const u=[`Unable to register library "${n}" with version "${e}":`];s&&u.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&a&&u.push("and"),a&&u.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Ii.warn(u.join(" "));return}ws(new Jr(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}function _T(r,e){if(r!==null&&typeof r!="function")throw zn.create("invalid-log-argument");eC(r,e)}function yT(r){Z0(r)}/**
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
 */const QC="firebase-heartbeat-database",JC=1,pc="firebase-heartbeat-store";let Dm=null;function vT(){return Dm||(Dm=uC(QC,JC,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(pc)}catch(t){console.warn(t)}}}}).catch(r=>{throw zn.create("idb-open",{originalErrorMessage:r.message})})),Dm}async function YC(r){try{const t=(await vT()).transaction(pc),n=await t.objectStore(pc).get(wT(r));return await t.done,n}catch(e){if(e instanceof _n)Ii.warn(e.message);else{const t=zn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Ii.warn(t.message)}}}async function Ww(r,e){try{const n=(await vT()).transaction(pc,"readwrite");await n.objectStore(pc).put(e,wT(r)),await n.done}catch(t){if(t instanceof _n)Ii.warn(t.message);else{const n=zn.create("idb-set",{originalErrorMessage:t==null?void 0:t.message});Ii.warn(n.message)}}}function wT(r){return`${r.name}!${r.options.appId}`}/**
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
 */const XC=1024,ZC=30;class ek{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new nk(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),a=Gw();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)==null?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===a||this._heartbeatsCache.heartbeats.some(u=>u.date===a))return;if(this._heartbeatsCache.heartbeats.push({date:a,agent:s}),this._heartbeatsCache.heartbeats.length>ZC){const u=rk(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(u,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(n){Ii.warn(n)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Gw(),{heartbeatsToSend:n,unsentEntries:s}=tk(this._heartbeatsCache.heartbeats),a=qd(JSON.stringify({version:2,heartbeats:n}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),a}catch(t){return Ii.warn(t),""}}}function Gw(){return new Date().toISOString().substring(0,10)}function tk(r,e=XC){const t=[];let n=r.slice();for(const s of r){const a=t.find(u=>u.agent===s.agent);if(a){if(a.dates.push(s.date),Hw(t)>e){a.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Hw(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}class nk{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return dc()?j0().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await YC(this.app);return t!=null&&t.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return Ww(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return Ww(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}}function Hw(r){return qd(JSON.stringify({version:2,heartbeats:r})).length}function rk(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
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
 */function ik(r){ws(new Jr("platform-logger",e=>new dC(e),"PRIVATE")),ws(new Jr("heartbeat",e=>new ek(e),"PRIVATE")),Er(Wd,eg,r),Er(Wd,eg,"esm2020"),Er("fire-js","")}ik("");const sk=Object.freeze(Object.defineProperty({__proto__:null,FirebaseError:_n,SDK_VERSION:Ns,_DEFAULT_ENTRY_NAME:ys,_addComponent:fc,_addOrOverwriteComponent:fT,_apps:vs,_clearComponents:qC,_components:rl,_getProvider:pT,_isFirebaseApp:Hg,_isFirebaseServerApp:ht,_isFirebaseServerAppSettings:mT,_registerComponent:ws,_removeServiceInstance:zC,_serverApps:nl,deleteApp:Qg,getApp:HC,getApps:KC,initializeApp:Kg,initializeServerApp:GC,onLog:_T,registerVersion:Er,setLogLevel:yT},Symbol.toStringTag,{value:"Module"}));/**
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
 */class ok{constructor(e,t){this._delegate=e,this.firebase=t,fc(e,new Jr("app-compat",()=>this,"PUBLIC")),this.container=e.container}get automaticDataCollectionEnabled(){return this._delegate.automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this._delegate.automaticDataCollectionEnabled=e}get name(){return this._delegate.name}get options(){return this._delegate.options}delete(){return new Promise(e=>{this._delegate.checkDestroyed(),e()}).then(()=>(this.firebase.INTERNAL.removeApp(this.name),Qg(this._delegate)))}_getService(e,t=ys){var s;this._delegate.checkDestroyed();const n=this._delegate.container.getProvider(e);return!n.isInitialized()&&((s=n.getComponent())==null?void 0:s.instantiationMode)==="EXPLICIT"&&n.initialize(),n.getImmediate({identifier:t})}_removeServiceInstance(e,t=ys){this._delegate.container.getProvider(e).clearInstance(t)}_addComponent(e){fc(this._delegate,e)}_addOrOverwriteComponent(e){fT(this._delegate,e)}toJSON(){return{name:this.name,automaticDataCollectionEnabled:this.automaticDataCollectionEnabled,options:this.options}}}/**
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
 */const ak={"no-app":"No Firebase App '{$appName}' has been created - call Firebase App.initializeApp()","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance."},Kw=new jo("app-compat","Firebase",ak);/**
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
 */function lk(r){const e={},t={__esModule:!0,initializeApp:a,app:s,registerVersion:Er,setLogLevel:yT,onLog:_T,apps:null,SDK_VERSION:Ns,INTERNAL:{registerComponent:h,removeApp:n,useAsService:f,modularAPIs:sk}};t.default=t,Object.defineProperty(t,"apps",{get:u});function n(m){delete e[m]}function s(m){if(m=m||ys,!Uw(e,m))throw Kw.create("no-app",{appName:m});return e[m]}s.App=r;function a(m,y={}){const w=Kg(m,y);if(Uw(e,w.name))return e[w.name];const E=new r(w,t);return e[w.name]=E,E}function u(){return Object.keys(e).map(m=>e[m])}function h(m){const y=m.name,w=y.replace("-compat","");if(ws(m)&&m.type==="PUBLIC"){const E=(N=s())=>{if(typeof N[w]!="function")throw Kw.create("invalid-app-argument",{appName:y});return N[w]()};m.serviceProps!==void 0&&$d(E,m.serviceProps),t[w]=E,r.prototype[w]=function(...N){return this._getService.bind(this,y).apply(this,m.multipleInstances?N:[])}}return m.type==="PUBLIC"?t[w]:null}function f(m,y){return y==="serverAuth"?null:y}return t}/**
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
 */function IT(){const r=lk(ok);r.INTERNAL={...r.INTERNAL,createFirebaseNamespace:IT,extendNamespace:e,createSubscribe:lT,ErrorFactory:jo,deepExtend:$d};function e(t){$d(r,t)}return r}const uk=IT();/**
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
 */const Qw=new _f("@firebase/app-compat"),ck="@firebase/app-compat",hk="0.5.1";/**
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
 */function dk(r){Er(ck,hk,r)}/**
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
 */try{const r=Bg();if(r.firebase!==void 0){Qw.warn(`
      Warning: Firebase is already defined in the global scope. Please make sure
      Firebase library is only loaded once.
    `);const e=r.firebase.SDK_VERSION;e&&e.indexOf("LITE")>=0&&Qw.warn(`
        Warning: You are trying to load Firebase while using Firebase Performance standalone script.
        You should load Firebase Performance with this instance of Firebase to avoid loading duplicate code.
        `)}}catch{}const Ye=uk;dk();var fk="firebase",pk="12.1.0";/**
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
 */Ye.registerVersion(fk,pk,"app-compat");const Vu={FACEBOOK:"facebook.com",GITHUB:"github.com",GOOGLE:"google.com",PASSWORD:"password",TWITTER:"twitter.com"},La={EMAIL_SIGNIN:"EMAIL_SIGNIN",PASSWORD_RESET:"PASSWORD_RESET",RECOVER_EMAIL:"RECOVER_EMAIL",REVERT_SECOND_FACTOR_ADDITION:"REVERT_SECOND_FACTOR_ADDITION",VERIFY_AND_CHANGE_EMAIL:"VERIFY_AND_CHANGE_EMAIL",VERIFY_EMAIL:"VERIFY_EMAIL"};/**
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
 */function mk(){return{"admin-restricted-operation":"This operation is restricted to administrators only.","argument-error":"","app-not-authorized":"This app, identified by the domain where it's hosted, is not authorized to use Firebase Authentication with the provided API key. Review your key configuration in the Google API console.","app-not-installed":"The requested mobile application corresponding to the identifier (Android package name or iOS bundle ID) provided is not installed on this device.","captcha-check-failed":"The reCAPTCHA response token provided is either invalid, expired, already used or the domain associated with it does not match the list of whitelisted domains.","code-expired":"The SMS code has expired. Please re-send the verification code to try again.","cordova-not-ready":"Cordova framework is not ready.","cors-unsupported":"This browser is not supported.","credential-already-in-use":"This credential is already associated with a different user account.","custom-token-mismatch":"The custom token corresponds to a different audience.","requires-recent-login":"This operation is sensitive and requires recent authentication. Log in again before retrying this request.","dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.","dynamic-link-not-activated":"Please activate Dynamic Links in the Firebase Console and agree to the terms and conditions.","email-change-needs-verification":"Multi-factor users must always have a verified email.","email-already-in-use":"The email address is already in use by another account.","emulator-config-failed":'Auth instance has already been used to make a network call. Auth can no longer be configured to use the emulator. Try calling "connectAuthEmulator()" sooner.',"expired-action-code":"The action code has expired.","cancelled-popup-request":"This operation has been cancelled due to another conflicting popup being opened.","internal-error":"An internal AuthError has occurred.","invalid-app-credential":"The phone verification request contains an invalid application verifier. The reCAPTCHA token response is either invalid or expired.","invalid-app-id":"The mobile app identifier is not registered for the current project.","invalid-user-token":"This user's credential isn't valid for this project. This can happen if the user's token has been tampered with, or if the user isn't for the project associated with this API key.","invalid-auth-event":"An internal AuthError has occurred.","invalid-verification-code":"The SMS verification code used to create the phone auth credential is invalid. Please resend the verification code sms and be sure to use the verification code provided by the user.","invalid-continue-uri":"The continue URL provided in the request is invalid.","invalid-cordova-configuration":"The following Cordova plugins must be installed to enable OAuth sign-in: cordova-plugin-buildinfo, cordova-universal-links-plugin, cordova-plugin-browsertab, cordova-plugin-inappbrowser and cordova-plugin-customurlscheme.","invalid-custom-token":"The custom token format is incorrect. Please check the documentation.","invalid-dynamic-link-domain":"The provided dynamic link domain is not configured or authorized for the current project.","invalid-email":"The email address is badly formatted.","invalid-emulator-scheme":"Emulator URL must start with a valid scheme (http:// or https://).","invalid-api-key":"Your API key is invalid, please check you have copied it correctly.","invalid-cert-hash":"The SHA-1 certificate hash provided is invalid.","invalid-credential":"The supplied auth credential is incorrect, malformed or has expired.","invalid-message-payload":"The email template corresponding to this action contains invalid characters in its message. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-multi-factor-session":"The request does not contain a valid proof of first factor successful sign-in.","invalid-oauth-provider":"EmailAuthProvider is not supported for this operation. This operation only supports OAuth providers.","invalid-oauth-client-id":"The OAuth client ID provided is either invalid or does not match the specified API key.","unauthorized-domain":"This domain is not authorized for OAuth operations for your Firebase project. Edit the list of authorized domains from the Firebase console.","invalid-action-code":"The action code is invalid. This can happen if the code is malformed, expired, or has already been used.","wrong-password":"The password is invalid or the user does not have a password.","invalid-persistence-type":"The specified persistence type is invalid. It can only be local, session or none.","invalid-phone-number":"The format of the phone number provided is incorrect. Please enter the phone number in a format that can be parsed into E.164 format. E.164 phone numbers are written in the format [+][country code][subscriber number including area code].","invalid-provider-id":"The specified provider ID is invalid.","invalid-recipient-email":"The email corresponding to this action failed to send as the provided recipient email address is invalid.","invalid-sender":"The email template corresponding to this action contains an invalid sender email or name. Please fix by going to the Auth email templates section in the Firebase Console.","invalid-verification-id":"The verification ID used to create the phone auth credential is invalid.","invalid-tenant-id":"The Auth instance's tenant ID is invalid.","login-blocked":"Login blocked by user-provided method: {$originalMessage}","missing-android-pkg-name":"An Android Package Name must be provided if the Android App is required to be installed.","auth-domain-config-required":"Be sure to include authDomain when calling firebase.initializeApp(), by following the instructions in the Firebase console.","missing-app-credential":"The phone verification request is missing an application verifier assertion. A reCAPTCHA response token needs to be provided.","missing-verification-code":"The phone auth credential was created with an empty SMS verification code.","missing-continue-uri":"A continue URL must be provided in the request.","missing-iframe-start":"An internal AuthError has occurred.","missing-ios-bundle-id":"An iOS Bundle ID must be provided if an App Store ID is provided.","missing-or-invalid-nonce":"The request does not contain a valid nonce. This can occur if the SHA-256 hash of the provided raw nonce does not match the hashed nonce in the ID token payload.","missing-password":"A non-empty password must be provided","missing-multi-factor-info":"No second factor identifier is provided.","missing-multi-factor-session":"The request is missing proof of first factor successful sign-in.","missing-phone-number":"To send verification codes, provide a phone number for the recipient.","missing-verification-id":"The phone auth credential was created with an empty verification ID.","app-deleted":"This instance of FirebaseApp has been deleted.","multi-factor-info-not-found":"The user does not have a second factor matching the identifier provided.","multi-factor-auth-required":"Proof of ownership of a second factor is required to complete sign-in.","account-exists-with-different-credential":"An account already exists with the same email address but different sign-in credentials. Sign in using a provider associated with this email address.","network-request-failed":"A network AuthError (such as timeout, interrupted connection or unreachable host) has occurred.","no-auth-event":"An internal AuthError has occurred.","no-such-provider":"User was not linked to an account with the given provider.","null-user":"A null user object was provided as the argument for an operation which requires a non-null user object.","operation-not-allowed":"The given sign-in provider is disabled for this Firebase project. Enable it in the Firebase console, under the sign-in method tab of the Auth section.","operation-not-supported-in-this-environment":'This operation is not supported in the environment this application is running on. "location.protocol" must be http, https or chrome-extension and web storage must be enabled.',"popup-blocked":"Unable to establish a connection with the popup. It may have been blocked by the browser.","popup-closed-by-user":"The popup has been closed by the user before finalizing the operation.","provider-already-linked":"User can only be linked to one identity for the given provider.","quota-exceeded":"The project's quota for this operation has been exceeded.","redirect-cancelled-by-user":"The redirect operation has been cancelled by the user before finalizing.","redirect-operation-pending":"A redirect sign-in operation is already pending.","rejected-credential":"The request contains malformed or mismatching credentials.","second-factor-already-in-use":"The second factor is already enrolled on this account.","maximum-second-factor-count-exceeded":"The maximum allowed number of second factors on a user has been exceeded.","tenant-id-mismatch":"The provided tenant ID does not match the Auth instance's tenant ID",timeout:"The operation has timed out.","user-token-expired":"The user's credential is no longer valid. The user must sign in again.","too-many-requests":"We have blocked all requests from this device due to unusual activity. Try again later.","unauthorized-continue-uri":"The domain of the continue URL is not whitelisted.  Please whitelist the domain in the Firebase console.","unsupported-first-factor":"Enrolling a second factor or signing in with a multi-factor account requires sign-in with a supported first factor.","unsupported-persistence-type":"The current environment does not support the specified persistence type.","unsupported-tenant-operation":"This operation is not supported in a multi-tenant context.","unverified-email":"The operation requires a verified email.","user-cancelled":"The user did not grant your application the permissions it requested.","user-not-found":"There is no user record corresponding to this identifier. The user may have been deleted.","user-disabled":"The user account has been disabled by an administrator.","user-mismatch":"The supplied credentials do not correspond to the previously signed in user.","user-signed-out":"","weak-password":"The password must be 6 characters long or more.","web-storage-unsupported":"This browser is not supported or 3rd party cookies and data may be disabled.","already-initialized":"initializeAuth() has already been called with different options. To avoid this error, call initializeAuth() with the same options as when it was originally called, or call getAuth() to return the already initialized instance.","missing-recaptcha-token":"The reCAPTCHA token is missing when sending request to the backend.","invalid-recaptcha-token":"The reCAPTCHA token is invalid when sending request to the backend.","invalid-recaptcha-action":"The reCAPTCHA action is invalid when sending request to the backend.","recaptcha-not-enabled":"reCAPTCHA Enterprise integration is not enabled for this project.","missing-client-type":"The reCAPTCHA client type is missing when sending request to the backend.","missing-recaptcha-version":"The reCAPTCHA version is missing when sending request to the backend.","invalid-req-type":"Invalid request parameters.","invalid-recaptcha-version":"The reCAPTCHA version is invalid when sending request to the backend.","unsupported-password-policy-schema-version":"The password policy received from the backend uses a schema version that is not supported by this version of the Firebase SDK.","password-does-not-meet-requirements":"The password does not meet the requirements.","invalid-hosting-link-domain":"The provided Hosting link domain is not configured in Firebase Hosting or is not owned by the current project. This cannot be a default Hosting domain (`web.app` or `firebaseapp.com`)."}}function ET(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const gk=mk,_k=ET,TT=new jo("auth","Firebase",ET());/**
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
 */const Gd=new _f("@firebase/auth");function yk(r,...e){Gd.logLevel<=De.WARN&&Gd.warn(`Auth (${Ns}): ${r}`,...e)}function Cd(r,...e){Gd.logLevel<=De.ERROR&&Gd.error(`Auth (${Ns}): ${r}`,...e)}/**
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
 */function en(r,...e){throw Yg(r,...e)}function Lt(r,...e){return Yg(r,...e)}function Jg(r,e,t){const n={..._k(),[e]:t};return new jo("auth","Firebase",n).create(e,{appName:r.name})}function Gt(r){return Jg(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Cl(r,e,t){const n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&en(r,"argument-error"),Jg(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Yg(r,...e){if(typeof r!="string"){const t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return TT.create(r,...e)}function ne(r,e,...t){if(!r)throw Yg(e,...t)}function qr(r){const e="INTERNAL ASSERTION FAILED: "+r;throw Cd(e),new Error(e)}function Ar(r,e){r||qr(e)}/**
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
 */function mc(){var r;return typeof self<"u"&&((r=self.location)==null?void 0:r.href)||""}function Xg(){return Jw()==="http:"||Jw()==="https:"}function Jw(){var r;return typeof self<"u"&&((r=self.location)==null?void 0:r.protocol)||null}/**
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
 */function vk(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Xg()||iT()||"connection"in navigator)?navigator.onLine:!0}function wk(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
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
 */class Mc{constructor(e,t){this.shortDelay=e,this.longDelay=t,Ar(t>e,"Short delay should be less than long delay!"),this.isMobile=L0()||$g()}get(){return vk()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Zg(r,e){Ar(r.emulator,"Emulator should always be set here");const{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class ST{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;qr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;qr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;qr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Ik={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Ek=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Tk=new Mc(3e4,6e4);function wt(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function It(r,e,t,n,s={}){return AT(r,s,async()=>{let a={},u={};n&&(e==="GET"?u=n:a={body:JSON.stringify(n)});const h=Rl({key:r.config.apiKey,...u}).slice(1),f=await r._getAdditionalHeaders();f["Content-Type"]="application/json",r.languageCode&&(f["X-Firebase-Locale"]=r.languageCode);const m={method:e,headers:f,...a};return U0()||(m.referrerPolicy="no-referrer"),r.emulatorConfig&&Pl(r.emulatorConfig.host)&&(m.credentials="include"),ST.fetch()(await PT(r,r.config.apiHost,t,h),m)})}async function AT(r,e,t){r._canInitEmulator=!1;const n={...Ik,...e};try{const s=new Ak(r),a=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const u=await a.json();if("needConfirmation"in u)throw $u(r,"account-exists-with-different-credential",u);if(a.ok&&!("errorMessage"in u))return u;{const h=a.ok?u.errorMessage:u.error.message,[f,m]=h.split(" : ");if(f==="FEDERATED_USER_ID_ALREADY_LINKED")throw $u(r,"credential-already-in-use",u);if(f==="EMAIL_EXISTS")throw $u(r,"email-already-in-use",u);if(f==="USER_DISABLED")throw $u(r,"user-disabled",u);const y=n[f]||f.toLowerCase().replace(/[_\s]+/g,"-");if(m)throw Jg(r,y,m);en(r,y)}}catch(s){if(s instanceof _n)throw s;en(r,"network-request-failed",{message:String(s)})}}async function Ai(r,e,t,n,s={}){const a=await It(r,e,t,n,s);return"mfaPendingCredential"in a&&en(r,"multi-factor-auth-required",{_serverResponse:a}),a}async function PT(r,e,t,n){const s=`${e}${t}?${n}`,a=r,u=a.config.emulator?Zg(r.config,s):`${r.config.apiScheme}://${s}`;return Ek.includes(t)&&(await a._persistenceManagerAvailable,a._getPersistenceType()==="COOKIE")?a._getPersistence()._getFinalTarget(u).toString():u}function Sk(r){switch(r){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class Ak{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(Lt(this.auth,"network-request-failed")),Tk.get())})}}function $u(r,e,t){const n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);const s=Lt(r,e,n);return s.customData._tokenResponse=t,s}/**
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
 */function Yw(r){return r!==void 0&&r.getResponse!==void 0}function Xw(r){return r!==void 0&&r.enterprise!==void 0}class RT{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Sk(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}/**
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
 */async function Pk(r){return(await It(r,"GET","/v1/recaptchaParams")).recaptchaSiteKey||""}async function CT(r,e){return It(r,"GET","/v2/recaptchaConfig",wt(r,e))}/**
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
 */async function Rk(r,e){return It(r,"POST","/v1/accounts:delete",e)}async function Ck(r,e){return It(r,"POST","/v1/accounts:update",e)}async function Hd(r,e){return It(r,"POST","/v1/accounts:lookup",e)}/**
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
 */function Xu(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function kk(r,e=!1){const t=Ae(r),n=await t.getIdToken(e),s=yf(n);ne(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const a=typeof s.firebase=="object"?s.firebase:void 0,u=a==null?void 0:a.sign_in_provider;return{claims:s,token:n,authTime:Xu(Vm(s.auth_time)),issuedAtTime:Xu(Vm(s.iat)),expirationTime:Xu(Vm(s.exp)),signInProvider:u||null,signInSecondFactor:(a==null?void 0:a.sign_in_second_factor)||null}}function Vm(r){return Number(r)*1e3}function yf(r){const[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return Cd("JWT malformed, contained fewer than 3 sections"),null;try{const s=jg(t);return s?JSON.parse(s):(Cd("Failed to decode base64 JWT payload"),null)}catch(s){return Cd("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Zw(r){const e=yf(r);return ne(e,"internal-error"),ne(typeof e.exp<"u","internal-error"),ne(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Ei(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw n instanceof _n&&Nk(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Nk({code:r}){return r==="auth/user-disabled"||r==="auth/user-token-expired"}/**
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
 */class xk{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */async function gc(r){var w;const e=r.auth,t=await r.getIdToken(),n=await Ei(r,Hd(e,{idToken:t}));ne(n==null?void 0:n.users.length,e,"internal-error");const s=n.users[0];r._notifyReloadListener(s);const a=(w=s.providerUserInfo)!=null&&w.length?kT(s.providerUserInfo):[],u=Dk(r.providerData,a),h=r.isAnonymous,f=!(r.email&&s.passwordHash)&&!(u!=null&&u.length),m=h?f:!1,y={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:u,metadata:new tg(s.createdAt,s.lastLoginAt),isAnonymous:m};Object.assign(r,y)}async function bk(r){const e=Ae(r);await gc(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Dk(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function kT(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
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
 */async function Vk(r,e){const t=await AT(r,{},async()=>{const n=Rl({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:a}=r.config,u=await PT(r,s,"/v1/token",`key=${a}`),h=await r._getAdditionalHeaders();h["Content-Type"]="application/x-www-form-urlencoded";const f={method:"POST",headers:h,body:n};return r.emulatorConfig&&Pl(r.emulatorConfig.host)&&(f.credentials="include"),ST.fetch()(u,f)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Ok(r,e){return It(r,"POST","/v2/accounts:revokeToken",wt(r,e))}/**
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
 */class Ja{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ne(e.idToken,"internal-error"),ne(typeof e.idToken<"u","internal-error"),ne(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Zw(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ne(e.length!==0,"internal-error");const t=Zw(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ne(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:s,expiresIn:a}=await Vk(e,t);this.updateTokensAndExpiration(n,s,Number(a))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){const{refreshToken:n,accessToken:s,expirationTime:a}=t,u=new Ja;return n&&(ne(typeof n=="string","internal-error",{appName:e}),u.refreshToken=n),s&&(ne(typeof s=="string","internal-error",{appName:e}),u.accessToken=s),a&&(ne(typeof a=="number","internal-error",{appName:e}),u.expirationTime=a),u}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ja,this.toJSON())}_performRefresh(){return qr("not implemented")}}/**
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
 */function rs(r,e){ne(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class Ir{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new xk(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new tg(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await Ei(this,this.stsTokenManager.getToken(this.auth,e));return ne(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return kk(this,e)}reload(){return bk(this)}_assign(e){this!==e&&(ne(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new Ir({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ne(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await gc(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(ht(this.auth.app))return Promise.reject(Gt(this.auth));const e=await this.getIdToken();return await Ei(this,Rk(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const n=t.displayName??void 0,s=t.email??void 0,a=t.phoneNumber??void 0,u=t.photoURL??void 0,h=t.tenantId??void 0,f=t._redirectEventId??void 0,m=t.createdAt??void 0,y=t.lastLoginAt??void 0,{uid:w,emailVerified:E,isAnonymous:N,providerData:V,stsTokenManager:U}=t;ne(w&&U,e,"internal-error");const L=Ja.fromJSON(this.name,U);ne(typeof w=="string",e,"internal-error"),rs(n,e.name),rs(s,e.name),ne(typeof E=="boolean",e,"internal-error"),ne(typeof N=="boolean",e,"internal-error"),rs(a,e.name),rs(u,e.name),rs(h,e.name),rs(f,e.name),rs(m,e.name),rs(y,e.name);const te=new Ir({uid:w,auth:e,email:s,emailVerified:E,displayName:n,isAnonymous:N,photoURL:u,phoneNumber:a,tenantId:h,stsTokenManager:L,createdAt:m,lastLoginAt:y});return V&&Array.isArray(V)&&(te.providerData=V.map(Q=>({...Q}))),f&&(te._redirectEventId=f),te}static async _fromIdTokenResponse(e,t,n=!1){const s=new Ja;s.updateFromServerResponse(t);const a=new Ir({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await gc(a),a}static async _fromGetAccountInfoResponse(e,t,n){const s=t.users[0];ne(s.localId!==void 0,"internal-error");const a=s.providerUserInfo!==void 0?kT(s.providerUserInfo):[],u=!(s.email&&s.passwordHash)&&!(a!=null&&a.length),h=new Ja;h.updateFromIdToken(n);const f=new Ir({uid:s.localId,auth:e,stsTokenManager:h,isAnonymous:u}),m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new tg(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(a!=null&&a.length)};return Object.assign(f,m),f}}/**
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
 */const eI=new Map;function Bn(r){Ar(r instanceof Function,"Expected a class definition");let e=eI.get(r);return e?(Ar(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,eI.set(r,e),e)}/**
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
 */class NT{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}NT.type="NONE";const il=NT;/**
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
 */function Ao(r,e,t){return`firebase:${r}:${e}:${t}`}class Ya{constructor(e,t,n){this.persistence=e,this.auth=t,this.userKey=n;const{config:s,name:a}=this.auth;this.fullUserKey=Ao(this.userKey,s.apiKey,a),this.fullPersistenceKey=Ao("persistence",s.apiKey,a),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await Hd(this.auth,{idToken:e}).catch(()=>{});return t?Ir._fromGetAccountInfoResponse(this.auth,t,e):null}return Ir._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,n="authUser"){if(!t.length)return new Ya(Bn(il),e,n);const s=(await Promise.all(t.map(async m=>{if(await m._isAvailable())return m}))).filter(m=>m);let a=s[0]||Bn(il);const u=Ao(n,e.config.apiKey,e.name);let h=null;for(const m of t)try{const y=await m._get(u);if(y){let w;if(typeof y=="string"){const E=await Hd(e,{idToken:y}).catch(()=>{});if(!E)break;w=await Ir._fromGetAccountInfoResponse(e,E,y)}else w=Ir._fromJSON(e,y);m!==a&&(h=w),a=m;break}}catch{}const f=s.filter(m=>m._shouldAllowMigration);return!a._shouldAllowMigration||!f.length?new Ya(a,e,n):(a=f[0],h&&await a._set(u,h.toJSON()),await Promise.all(t.map(async m=>{if(m!==a)try{await m._remove(u)}catch{}})),new Ya(a,e,n))}}/**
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
 */function tI(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(VT(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(xT(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(OT(e))return"Blackberry";if(MT(e))return"Webos";if(bT(e))return"Safari";if((e.includes("chrome/")||DT(e))&&!e.includes("edge/"))return"Chrome";if(Lc(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if((n==null?void 0:n.length)===2)return n[1]}return"Other"}function xT(r=gt()){return/firefox\//i.test(r)}function bT(r=gt()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function DT(r=gt()){return/crios\//i.test(r)}function VT(r=gt()){return/iemobile/i.test(r)}function Lc(r=gt()){return/android/i.test(r)}function OT(r=gt()){return/blackberry/i.test(r)}function MT(r=gt()){return/webos/i.test(r)}function Fc(r=gt()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function Mk(r=gt()){return/(iPad|iPhone|iPod).*OS 7_\d/i.test(r)||/(iPad|iPhone|iPod).*OS 8_\d/i.test(r)}function Lk(r=gt()){var e;return Fc(r)&&!!((e=window.navigator)!=null&&e.standalone)}function Fk(){return sT()&&document.documentMode===10}function LT(r=gt()){return Fc(r)||Lc(r)||MT(r)||OT(r)||/windows phone/i.test(r)||VT(r)}/**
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
 */function FT(r,e=[]){let t;switch(r){case"Browser":t=tI(gt());break;case"Worker":t=`${tI(gt())}-${r}`;break;default:t=r}const n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ns}/${n}`}/**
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
 */class Uk{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=a=>new Promise((u,h)=>{try{const f=e(a);u(f)}catch(f){h(f)}});n.onAbort=t,this.queue.push(n);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n==null?void 0:n.message})}}}/**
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
 */async function jk(r,e={}){return It(r,"GET","/v2/passwordPolicy",wt(r,e))}/**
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
 */const Bk=6;class zk{constructor(e){var n;const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??Bk,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((n=e.allowedNonAlphanumericCharacters)==null?void 0:n.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,a){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=a))}}/**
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
 */class qk{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new nI(this),this.idTokenSubscription=new nI(this),this.beforeStateQueue=new Uk(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=TT,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(a=>this._resolvePersistenceManagerAvailable=a)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=Bn(t)),this._initializationPromise=this.queue(async()=>{var n,s,a;if(!this._deleted&&(this.persistenceManager=await Ya.create(this,e),(n=this._resolvePersistenceManagerAvailable)==null||n.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((a=this.currentUser)==null?void 0:a.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await Hd(this,{idToken:e}),n=await Ir._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var a;if(ht(this.app)){const u=this.app.settings.authIdToken;return u?new Promise(h=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(u).then(h,h))}):this.directlySetCurrentUser(null)}const t=await this.assertedPersistence.getCurrentUser();let n=t,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const u=(a=this.redirectUser)==null?void 0:a._redirectEventId,h=n==null?void 0:n._redirectEventId,f=await this.tryRedirectSignIn(e);(!u||u===h)&&(f!=null&&f.user)&&(n=f.user,s=!0)}if(!n)return this.directlySetCurrentUser(null);if(!n._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(n)}catch(u){n=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(u))}return n?this.reloadAndSetCurrentUserOrClear(n):this.directlySetCurrentUser(null)}return ne(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===n._redirectEventId?this.directlySetCurrentUser(n):this.reloadAndSetCurrentUserOrClear(n)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await gc(e)}catch(t){if((t==null?void 0:t.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=wk()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(ht(this.app))return Promise.reject(Gt(this));const t=e?Ae(e):null;return t&&ne(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ne(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return ht(this.app)?Promise.reject(Gt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return ht(this.app)?Promise.reject(Gt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Bn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await jk(this),t=new zk(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new jo("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await Ok(this,n)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&Bn(e)||this._popupRedirectResolver;ne(t,this,"argument-error"),this.redirectPersistenceManager=await Ya.create(this,[Bn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,n;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)==null?void 0:t._redirectEventId)===e?this._currentUser:((n=this.redirectUser)==null?void 0:n._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((t=this.currentUser)==null?void 0:t.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};const a=typeof t=="function"?t:t.next.bind(t);let u=!1;const h=this._isInitialized?Promise.resolve():this._initializationPromise;if(ne(h,this,"internal-error"),h.then(()=>{u||a(this.currentUser)}),typeof t=="function"){const f=e.addObserver(t,n,s);return()=>{u=!0,f()}}else{const f=e.addObserver(t);return()=>{u=!0,f()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ne(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=FT(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){var t;if(ht(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((t=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:t.getToken());return e!=null&&e.error&&yk(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function _t(r){return Ae(r)}class nI{constructor(e){this.auth=e,this.observer=null,this.addObserver=lT(t=>this.observer=t)}get next(){return ne(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Uc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function $k(r){Uc=r}function e_(r){return Uc.loadJS(r)}function Wk(){return Uc.recaptchaV2Script}function Gk(){return Uc.recaptchaEnterpriseScript}function Hk(){return Uc.gapiScript}function UT(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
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
 */const Kk=500,Qk=6e4,vd=1e12;class Jk{constructor(e){this.auth=e,this.counter=vd,this._widgets=new Map}render(e,t){const n=this.counter;return this._widgets.set(n,new Zk(e,this.auth.name,t||{})),this.counter++,n}reset(e){var n;const t=e||vd;(n=this._widgets.get(t))==null||n.delete(),this._widgets.delete(t)}getResponse(e){var n;const t=e||vd;return((n=this._widgets.get(t))==null?void 0:n.getResponse())||""}async execute(e){var n;const t=e||vd;return(n=this._widgets.get(t))==null||n.execute(),""}}class Yk{constructor(){this.enterprise=new Xk}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Xk{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}}class Zk{constructor(e,t,n){this.params=n,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=()=>{this.execute()};const s=typeof e=="string"?document.getElementById(e):e;ne(s,"argument-error",{appName:t}),this.container=s,this.isVisible=this.params.size!=="invisible",this.isVisible?this.execute():this.container.addEventListener("click",this.clickHandler)}getResponse(){return this.checkIfDeleted(),this.responseToken}delete(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener("click",this.clickHandler)}execute(){this.checkIfDeleted(),!this.timerId&&(this.timerId=window.setTimeout(()=>{this.responseToken=e1(50);const{callback:e,"expired-callback":t}=this.params;if(e)try{e(this.responseToken)}catch{}this.timerId=window.setTimeout(()=>{if(this.timerId=null,this.responseToken=null,t)try{t()}catch{}this.isVisible&&this.execute()},Qk)},Kk))}checkIfDeleted(){if(this.deleted)throw new Error("reCAPTCHA mock was already deleted!")}}function e1(r){const e=[],t="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let n=0;n<r;n++)e.push(t.charAt(Math.floor(Math.random()*t.length)));return e.join("")}const t1="recaptcha-enterprise",Zu="NO_RECAPTCHA";class jT{constructor(e){this.type=t1,this.auth=_t(e)}async verify(e="verify",t=!1){async function n(a){if(!t){if(a.tenantId==null&&a._agentRecaptchaConfig!=null)return a._agentRecaptchaConfig.siteKey;if(a.tenantId!=null&&a._tenantRecaptchaConfigs[a.tenantId]!==void 0)return a._tenantRecaptchaConfigs[a.tenantId].siteKey}return new Promise(async(u,h)=>{CT(a,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(f=>{if(f.recaptchaKey===void 0)h(new Error("recaptcha Enterprise site key undefined"));else{const m=new RT(f);return a.tenantId==null?a._agentRecaptchaConfig=m:a._tenantRecaptchaConfigs[a.tenantId]=m,u(m.siteKey)}}).catch(f=>{h(f)})})}function s(a,u,h){const f=window.grecaptcha;Xw(f)?f.enterprise.ready(()=>{f.enterprise.execute(a,{action:e}).then(m=>{u(m)}).catch(()=>{u(Zu)})}):h(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Yk().execute("siteKey",{action:"verify"}):new Promise((a,u)=>{n(this.auth).then(h=>{if(!t&&Xw(window.grecaptcha))s(h,a,u);else{if(typeof window>"u"){u(new Error("RecaptchaVerifier is only supported in browser"));return}let f=Gk();f.length!==0&&(f+=h),e_(f).then(()=>{s(h,a,u)}).catch(m=>{u(m)})}}).catch(h=>{u(h)})})}}async function Ou(r,e,t,n=!1,s=!1){const a=new jT(r);let u;if(s)u=Zu;else try{u=await a.verify(t)}catch{u=await a.verify(t,!0)}const h={...e};if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in h){const f=h.phoneEnrollmentInfo.phoneNumber,m=h.phoneEnrollmentInfo.recaptchaToken;Object.assign(h,{phoneEnrollmentInfo:{phoneNumber:f,recaptchaToken:m,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in h){const f=h.phoneSignInInfo.recaptchaToken;Object.assign(h,{phoneSignInInfo:{recaptchaToken:f,captchaResponse:u,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return h}return n?Object.assign(h,{captchaResp:u}):Object.assign(h,{captchaResponse:u}),Object.assign(h,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(h,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),h}async function fs(r,e,t,n,s){var a,u;if(s==="EMAIL_PASSWORD_PROVIDER")if((a=r._getRecaptchaConfig())!=null&&a.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const h=await Ou(r,e,t,t==="getOobCode");return n(r,h)}else return n(r,e).catch(async h=>{if(h.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const f=await Ou(r,e,t,t==="getOobCode");return n(r,f)}else return Promise.reject(h)});else if(s==="PHONE_PROVIDER")if((u=r._getRecaptchaConfig())!=null&&u.isProviderEnabled("PHONE_PROVIDER")){const h=await Ou(r,e,t);return n(r,h).catch(async f=>{var m;if(((m=r._getRecaptchaConfig())==null?void 0:m.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(f.code==="auth/missing-recaptcha-token"||f.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);const y=await Ou(r,e,t,!1,!0);return n(r,y)}return Promise.reject(f)})}else{const h=await Ou(r,e,t,!1,!0);return n(r,h)}else return Promise.reject(s+" provider is not supported.")}async function n1(r){const e=_t(r),t=await CT(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),n=new RT(t);e.tenantId==null?e._agentRecaptchaConfig=n:e._tenantRecaptchaConfigs[e.tenantId]=n,n.isAnyProviderEnabled()&&new jT(e).verify()}function r1(r,e){const t=(e==null?void 0:e.persistence)||[],n=(Array.isArray(t)?t:[t]).map(Bn);e!=null&&e.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e==null?void 0:e.popupRedirectResolver)}function i1(r,e,t){const n=_t(r);ne(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");const s=!!(t!=null&&t.disableWarnings),a=BT(e),{host:u,port:h}=s1(e),f=h===null?"":`:${h}`,m={url:`${a}//${u}${f}/`},y=Object.freeze({host:u,port:h,protocol:a.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){ne(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),ne(_s(m,n.config.emulator)&&_s(y,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=m,n.emulatorConfig=y,n.settings.appVerificationDisabledForTesting=!0,Pl(u)?(tT(`${a}//${u}${f}`),nT("Auth",!0)):s||o1()}function BT(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function s1(r){const e=BT(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};const n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){const a=s[1];return{host:a,port:rI(n.substr(a.length+1))}}else{const[a,u]=n.split(":");return{host:a,port:rI(u)}}}function rI(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function o1(){function r(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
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
 */class kl{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return qr("not implemented")}_getIdTokenResponse(e){return qr("not implemented")}_linkToIdToken(e,t){return qr("not implemented")}_getReauthenticationResolver(e){return qr("not implemented")}}/**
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
 */async function zT(r,e){return It(r,"POST","/v1/accounts:resetPassword",wt(r,e))}async function a1(r,e){return It(r,"POST","/v1/accounts:update",e)}async function l1(r,e){return It(r,"POST","/v1/accounts:signUp",e)}async function u1(r,e){return It(r,"POST","/v1/accounts:update",wt(r,e))}/**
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
 */async function c1(r,e){return Ai(r,"POST","/v1/accounts:signInWithPassword",wt(r,e))}async function vf(r,e){return It(r,"POST","/v1/accounts:sendOobCode",wt(r,e))}async function h1(r,e){return vf(r,e)}async function d1(r,e){return vf(r,e)}async function f1(r,e){return vf(r,e)}async function p1(r,e){return vf(r,e)}/**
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
 */async function m1(r,e){return Ai(r,"POST","/v1/accounts:signInWithEmailLink",wt(r,e))}async function g1(r,e){return Ai(r,"POST","/v1/accounts:signInWithEmailLink",wt(r,e))}/**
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
 */class _c extends kl{constructor(e,t,n,s=null){super("password",n),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new _c(e,t,"password")}static _fromEmailAndCode(e,t,n=null){return new _c(e,t,"emailLink",n)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;if(t!=null&&t.email&&(t!=null&&t.password)){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return fs(e,t,"signInWithPassword",c1,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return m1(e,{email:this._email,oobCode:this._password});default:en(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":const n={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return fs(e,n,"signUpPassword",l1,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return g1(e,{idToken:t,email:this._email,oobCode:this._password});default:en(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function wi(r,e){return Ai(r,"POST","/v1/accounts:signInWithIdp",wt(r,e))}/**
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
 */const _1="http://localhost";class Yr extends kl{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Yr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):en("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...a}=t;if(!n||!s)return null;const u=new Yr(n,s);return u.idToken=a.idToken||void 0,u.accessToken=a.accessToken||void 0,u.secret=a.secret,u.nonce=a.nonce,u.pendingToken=a.pendingToken||null,u}_getIdTokenResponse(e){const t=this.buildRequest();return wi(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,wi(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,wi(e,t)}buildRequest(){const e={requestUri:_1,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Rl(t)}return e}}/**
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
 */async function iI(r,e){return It(r,"POST","/v1/accounts:sendVerificationCode",wt(r,e))}async function y1(r,e){return Ai(r,"POST","/v1/accounts:signInWithPhoneNumber",wt(r,e))}async function v1(r,e){const t=await Ai(r,"POST","/v1/accounts:signInWithPhoneNumber",wt(r,e));if(t.temporaryProof)throw $u(r,"account-exists-with-different-credential",t);return t}const w1={USER_NOT_FOUND:"user-not-found"};async function I1(r,e){const t={...e,operation:"REAUTH"};return Ai(r,"POST","/v1/accounts:signInWithPhoneNumber",wt(r,t),w1)}/**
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
 */class Po extends kl{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new Po({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new Po({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return y1(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return v1(e,{idToken:t,...this._makeVerificationRequest()})}_getReauthenticationResolver(e){return I1(e,this._makeVerificationRequest())}_makeVerificationRequest(){const{temporaryProof:e,phoneNumber:t,verificationId:n,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:n,code:s}}toJSON(){const e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));const{verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:a}=e;return!n&&!t&&!s&&!a?null:new Po({verificationId:t,verificationCode:n,phoneNumber:s,temporaryProof:a})}}/**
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
 */function E1(r){switch(r){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function T1(r){const e=Qa(qu(r)).link,t=e?Qa(qu(e)).deep_link_id:null,n=Qa(qu(r)).deep_link_id;return(n?Qa(qu(n)).link:null)||n||t||e||r}class wf{constructor(e){const t=Qa(qu(e)),n=t.apiKey??null,s=t.oobCode??null,a=E1(t.mode??null);ne(n&&s&&a,"argument-error"),this.apiKey=n,this.operation=a,this.code=s,this.continueUrl=t.continueUrl??null,this.languageCode=t.lang??null,this.tenantId=t.tenantId??null}static parseLink(e){const t=T1(e);try{return new wf(t)}catch{return null}}}/**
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
 */class xs{constructor(){this.providerId=xs.PROVIDER_ID}static credential(e,t){return _c._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){const n=wf.parseLink(t);return ne(n,"argument-error"),_c._fromEmailAndCode(e,n.code,n.tenantId)}}xs.PROVIDER_ID="password";xs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";xs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class Pi{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Nl extends Pi{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class Xa extends Nl{static credentialFromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;return ne("providerId"in t&&"signInMethod"in t,"argument-error"),Yr._fromParams(t)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return ne(e.idToken||e.accessToken,"argument-error"),Yr._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(e){return Xa.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return Xa.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n,oauthTokenSecret:s,pendingToken:a,nonce:u,providerId:h}=e;if(!n&&!s&&!t&&!a||!h)return null;try{return new Xa(h)._credential({idToken:t,accessToken:n,nonce:u,pendingToken:a})}catch{return null}}}/**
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
 */class Ur extends Nl{constructor(){super("facebook.com")}static credential(e){return Yr._fromParams({providerId:Ur.PROVIDER_ID,signInMethod:Ur.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ur.credentialFromTaggedObject(e)}static credentialFromError(e){return Ur.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ur.credential(e.oauthAccessToken)}catch{return null}}}Ur.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ur.PROVIDER_ID="facebook.com";/**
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
 */class jr extends Nl{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Yr._fromParams({providerId:jr.PROVIDER_ID,signInMethod:jr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return jr.credentialFromTaggedObject(e)}static credentialFromError(e){return jr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return jr.credential(t,n)}catch{return null}}}jr.GOOGLE_SIGN_IN_METHOD="google.com";jr.PROVIDER_ID="google.com";/**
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
 */class Br extends Nl{constructor(){super("github.com")}static credential(e){return Yr._fromParams({providerId:Br.PROVIDER_ID,signInMethod:Br.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Br.credentialFromTaggedObject(e)}static credentialFromError(e){return Br.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Br.credential(e.oauthAccessToken)}catch{return null}}}Br.GITHUB_SIGN_IN_METHOD="github.com";Br.PROVIDER_ID="github.com";/**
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
 */const S1="http://localhost";class sl extends kl{constructor(e,t){super(e,e),this.pendingToken=t}_getIdTokenResponse(e){const t=this.buildRequest();return wi(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,wi(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,wi(e,t)}toJSON(){return{signInMethod:this.signInMethod,providerId:this.providerId,pendingToken:this.pendingToken}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,pendingToken:a}=t;return!n||!s||!a||n!==s?null:new sl(n,a)}static _create(e,t){return new sl(e,t)}buildRequest(){return{requestUri:S1,returnSecureToken:!0,pendingToken:this.pendingToken}}}/**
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
 */const A1="saml.";class Kd extends Pi{constructor(e){ne(e.startsWith(A1),"argument-error"),super(e)}static credentialFromResult(e){return Kd.samlCredentialFromTaggedObject(e)}static credentialFromError(e){return Kd.samlCredentialFromTaggedObject(e.customData||{})}static credentialFromJSON(e){const t=sl.fromJSON(e);return ne(t,"argument-error"),t}static samlCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{pendingToken:t,providerId:n}=e;if(!t||!n)return null;try{return sl._create(n,t)}catch{return null}}}/**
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
 */class zr extends Nl{constructor(){super("twitter.com")}static credential(e,t){return Yr._fromParams({providerId:zr.PROVIDER_ID,signInMethod:zr.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return zr.credentialFromTaggedObject(e)}static credentialFromError(e){return zr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return zr.credential(t,n)}catch{return null}}}zr.TWITTER_SIGN_IN_METHOD="twitter.com";zr.PROVIDER_ID="twitter.com";/**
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
 */async function qT(r,e){return Ai(r,"POST","/v1/accounts:signUp",wt(r,e))}/**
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
 */class rr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){const a=await Ir._fromIdTokenResponse(e,n,s),u=sI(n);return new rr({user:a,providerId:u,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const s=sI(n);return new rr({user:e,providerId:s,_tokenResponse:n,operationType:t})}}function sI(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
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
 */async function P1(r){var s;if(ht(r.app))return Promise.reject(Gt(r));const e=_t(r);if(await e._initializationPromise,(s=e.currentUser)!=null&&s.isAnonymous)return new rr({user:e.currentUser,providerId:null,operationType:"signIn"});const t=await qT(e,{returnSecureToken:!0}),n=await rr._fromIdTokenResponse(e,"signIn",t,!0);return await e._updateCurrentUser(n.user),n}/**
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
 */class Qd extends _n{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,Qd.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new Qd(e,t,n,s)}}function $T(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(a=>{throw a.code==="auth/multi-factor-auth-required"?Qd._fromErrorAndOperation(r,a,e,n):a})}/**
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
 */function WT(r){return new Set(r.map(({providerId:e})=>e).filter(e=>!!e))}/**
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
 */async function R1(r,e){const t=Ae(r);await If(!0,t,e);const{providerUserInfo:n}=await Ck(t.auth,{idToken:await t.getIdToken(),deleteProvider:[e]}),s=WT(n||[]);return t.providerData=t.providerData.filter(a=>s.has(a.providerId)),s.has("phone")||(t.phoneNumber=null),await t.auth._persistUserIfCurrent(t),t}async function t_(r,e,t=!1){const n=await Ei(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return rr._forOperation(r,"link",n)}async function If(r,e,t){await gc(e);const n=WT(e.providerData),s=r===!1?"provider-already-linked":"no-such-provider";ne(n.has(t)===r,e.auth,s)}/**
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
 */async function GT(r,e,t=!1){const{auth:n}=r;if(ht(n.app))return Promise.reject(Gt(n));const s="reauthenticate";try{const a=await Ei(r,$T(n,s,e,r),t);ne(a.idToken,n,"internal-error");const u=yf(a.idToken);ne(u,n,"internal-error");const{sub:h}=u;return ne(r.uid===h,n,"user-mismatch"),rr._forOperation(r,s,a)}catch(a){throw(a==null?void 0:a.code)==="auth/user-not-found"&&en(n,"user-mismatch"),a}}/**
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
 */async function HT(r,e,t=!1){if(ht(r.app))return Promise.reject(Gt(r));const n="signIn",s=await $T(r,n,e),a=await rr._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(a.user),a}async function Ef(r,e){return HT(_t(r),e)}async function KT(r,e){const t=Ae(r);return await If(!1,t,e.providerId),t_(t,e)}async function QT(r,e){return GT(Ae(r),e)}/**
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
 */async function C1(r,e){return Ai(r,"POST","/v1/accounts:signInWithCustomToken",wt(r,e))}/**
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
 */async function k1(r,e){if(ht(r.app))return Promise.reject(Gt(r));const t=_t(r),n=await C1(t,{token:e,returnSecureToken:!0}),s=await rr._fromIdTokenResponse(t,"signIn",n);return await t._updateCurrentUser(s.user),s}/**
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
 */class jc{constructor(e,t){this.factorId=e,this.uid=t.mfaEnrollmentId,this.enrollmentTime=new Date(t.enrolledAt).toUTCString(),this.displayName=t.displayName}static _fromServerResponse(e,t){return"phoneInfo"in t?n_._fromServerResponse(e,t):"totpInfo"in t?r_._fromServerResponse(e,t):en(e,"internal-error")}}class n_ extends jc{constructor(e){super("phone",e),this.phoneNumber=e.phoneInfo}static _fromServerResponse(e,t){return new n_(t)}}class r_ extends jc{constructor(e){super("totp",e)}static _fromServerResponse(e,t){return new r_(t)}}/**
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
 */function Tf(r,e,t){var n;ne(((n=t.url)==null?void 0:n.length)>0,r,"invalid-continue-uri"),ne(typeof t.dynamicLinkDomain>"u"||t.dynamicLinkDomain.length>0,r,"invalid-dynamic-link-domain"),ne(typeof t.linkDomain>"u"||t.linkDomain.length>0,r,"invalid-hosting-link-domain"),e.continueUrl=t.url,e.dynamicLinkDomain=t.dynamicLinkDomain,e.linkDomain=t.linkDomain,e.canHandleCodeInApp=t.handleCodeInApp,t.iOS&&(ne(t.iOS.bundleId.length>0,r,"missing-ios-bundle-id"),e.iOSBundleId=t.iOS.bundleId),t.android&&(ne(t.android.packageName.length>0,r,"missing-android-pkg-name"),e.androidInstallApp=t.android.installApp,e.androidMinimumVersionCode=t.android.minimumVersion,e.androidPackageName=t.android.packageName)}/**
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
 */async function i_(r){const e=_t(r);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function N1(r,e,t){const n=_t(r),s={requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"};t&&Tf(n,s,t),await fs(n,s,"getOobCode",d1,"EMAIL_PASSWORD_PROVIDER")}async function x1(r,e,t){await zT(Ae(r),{oobCode:e,newPassword:t}).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&i_(r),n})}async function b1(r,e){await u1(Ae(r),{oobCode:e})}async function JT(r,e){const t=Ae(r),n=await zT(t,{oobCode:e}),s=n.requestType;switch(ne(s,t,"internal-error"),s){case"EMAIL_SIGNIN":break;case"VERIFY_AND_CHANGE_EMAIL":ne(n.newEmail,t,"internal-error");break;case"REVERT_SECOND_FACTOR_ADDITION":ne(n.mfaInfo,t,"internal-error");default:ne(n.email,t,"internal-error")}let a=null;return n.mfaInfo&&(a=jc._fromServerResponse(_t(t),n.mfaInfo)),{data:{email:(n.requestType==="VERIFY_AND_CHANGE_EMAIL"?n.newEmail:n.email)||null,previousEmail:(n.requestType==="VERIFY_AND_CHANGE_EMAIL"?n.email:n.newEmail)||null,multiFactorInfo:a},operation:s}}async function D1(r,e){const{data:t}=await JT(Ae(r),e);return t.email}async function V1(r,e,t){if(ht(r.app))return Promise.reject(Gt(r));const n=_t(r),u=await fs(n,{returnSecureToken:!0,email:e,password:t,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",qT,"EMAIL_PASSWORD_PROVIDER").catch(f=>{throw f.code==="auth/password-does-not-meet-requirements"&&i_(r),f}),h=await rr._fromIdTokenResponse(n,"signIn",u);return await n._updateCurrentUser(h.user),h}function O1(r,e,t){return ht(r.app)?Promise.reject(Gt(r)):Ef(Ae(r),xs.credential(e,t)).catch(async n=>{throw n.code==="auth/password-does-not-meet-requirements"&&i_(r),n})}/**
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
 */async function M1(r,e,t){const n=_t(r),s={requestType:"EMAIL_SIGNIN",email:e,clientType:"CLIENT_TYPE_WEB"};function a(u,h){ne(h.handleCodeInApp,n,"argument-error"),h&&Tf(n,u,h)}a(s,t),await fs(n,s,"getOobCode",f1,"EMAIL_PASSWORD_PROVIDER")}function L1(r,e){const t=wf.parseLink(e);return(t==null?void 0:t.operation)==="EMAIL_SIGNIN"}async function F1(r,e,t){if(ht(r.app))return Promise.reject(Gt(r));const n=Ae(r),s=xs.credentialWithLink(e,t||mc());return ne(s._tenantId===(n.tenantId||null),n,"tenant-id-mismatch"),Ef(n,s)}/**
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
 */async function U1(r,e){return It(r,"POST","/v1/accounts:createAuthUri",wt(r,e))}/**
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
 */async function j1(r,e){const t=Xg()?mc():"http://localhost",n={identifier:e,continueUri:t},{signinMethods:s}=await U1(Ae(r),n);return s||[]}async function B1(r,e){const t=Ae(r),s={requestType:"VERIFY_EMAIL",idToken:await r.getIdToken()};e&&Tf(t.auth,s,e);const{email:a}=await h1(t.auth,s);a!==r.email&&await r.reload()}async function z1(r,e,t){const n=Ae(r),a={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:await r.getIdToken(),newEmail:e};t&&Tf(n.auth,a,t);const{email:u}=await p1(n.auth,a);u!==r.email&&await r.reload()}/**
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
 */async function q1(r,e){return It(r,"POST","/v1/accounts:update",e)}/**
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
 */async function $1(r,{displayName:e,photoURL:t}){if(e===void 0&&t===void 0)return;const n=Ae(r),a={idToken:await n.getIdToken(),displayName:e,photoUrl:t,returnSecureToken:!0},u=await Ei(n,q1(n.auth,a));n.displayName=u.displayName||null,n.photoURL=u.photoUrl||null;const h=n.providerData.find(({providerId:f})=>f==="password");h&&(h.displayName=n.displayName,h.photoURL=n.photoURL),await n._updateTokensIfNecessary(u)}function W1(r,e){const t=Ae(r);return ht(t.auth.app)?Promise.reject(Gt(t.auth)):YT(t,e,null)}function G1(r,e){return YT(Ae(r),null,e)}async function YT(r,e,t){const{auth:n}=r,a={idToken:await r.getIdToken(),returnSecureToken:!0};e&&(a.email=e),t&&(a.password=t);const u=await Ei(r,a1(n,a));await r._updateTokensIfNecessary(u,!0)}/**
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
 */function H1(r){var s,a;if(!r)return null;const{providerId:e}=r,t=r.rawUserInfo?JSON.parse(r.rawUserInfo):{},n=r.isNewUser||r.kind==="identitytoolkit#SignupNewUserResponse";if(!e&&(r!=null&&r.idToken)){const u=(a=(s=yf(r.idToken))==null?void 0:s.firebase)==null?void 0:a.sign_in_provider;if(u){const h=u!=="anonymous"&&u!=="custom"?u:null;return new Za(n,h)}}if(!e)return null;switch(e){case"facebook.com":return new K1(n,t);case"github.com":return new Q1(n,t);case"google.com":return new J1(n,t);case"twitter.com":return new Y1(n,t,r.screenName||null);case"custom":case"anonymous":return new Za(n,null);default:return new Za(n,e,t)}}class Za{constructor(e,t,n={}){this.isNewUser=e,this.providerId=t,this.profile=n}}class XT extends Za{constructor(e,t,n,s){super(e,t,n),this.username=s}}class K1 extends Za{constructor(e,t){super(e,"facebook.com",t)}}class Q1 extends XT{constructor(e,t){super(e,"github.com",t,typeof(t==null?void 0:t.login)=="string"?t==null?void 0:t.login:null)}}class J1 extends Za{constructor(e,t){super(e,"google.com",t)}}class Y1 extends XT{constructor(e,t,n){super(e,"twitter.com",t,n)}}function X1(r){const{user:e,_tokenResponse:t}=r;return e.isAnonymous&&!t?{providerId:null,isNewUser:!1,profile:null}:H1(t)}/**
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
 */class Io{constructor(e,t,n){this.type=e,this.credential=t,this.user=n}static _fromIdtoken(e,t){return new Io("enroll",e,t)}static _fromMfaPendingCredential(e){return new Io("signin",e)}toJSON(){return{multiFactorSession:{[this.type==="enroll"?"idToken":"pendingCredential"]:this.credential}}}static fromJSON(e){var t,n;if(e!=null&&e.multiFactorSession){if((t=e.multiFactorSession)!=null&&t.pendingCredential)return Io._fromMfaPendingCredential(e.multiFactorSession.pendingCredential);if((n=e.multiFactorSession)!=null&&n.idToken)return Io._fromIdtoken(e.multiFactorSession.idToken)}return null}}/**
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
 */class s_{constructor(e,t,n){this.session=e,this.hints=t,this.signInResolver=n}static _fromError(e,t){const n=_t(e),s=t.customData._serverResponse,a=(s.mfaInfo||[]).map(h=>jc._fromServerResponse(n,h));ne(s.mfaPendingCredential,n,"internal-error");const u=Io._fromMfaPendingCredential(s.mfaPendingCredential);return new s_(u,a,async h=>{const f=await h._process(n,u);delete s.mfaInfo,delete s.mfaPendingCredential;const m={...s,idToken:f.idToken,refreshToken:f.refreshToken};switch(t.operationType){case"signIn":const y=await rr._fromIdTokenResponse(n,t.operationType,m);return await n._updateCurrentUser(y.user),y;case"reauthenticate":return ne(t.user,n,"internal-error"),rr._forOperation(t.user,t.operationType,m);default:en(n,"internal-error")}})}async resolveSignIn(e){const t=e;return this.signInResolver(t)}}function Z1(r,e){var s;const t=Ae(r),n=e;return ne(e.customData.operationType,t,"argument-error"),ne((s=n.customData._serverResponse)==null?void 0:s.mfaPendingCredential,t,"argument-error"),s_._fromError(t,n)}/**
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
 */function oI(r,e){return It(r,"POST","/v2/accounts/mfaEnrollment:start",wt(r,e))}function eN(r,e){return It(r,"POST","/v2/accounts/mfaEnrollment:finalize",wt(r,e))}function tN(r,e){return It(r,"POST","/v2/accounts/mfaEnrollment:withdraw",wt(r,e))}class o_{constructor(e){this.user=e,this.enrolledFactors=[],e._onReload(t=>{t.mfaInfo&&(this.enrolledFactors=t.mfaInfo.map(n=>jc._fromServerResponse(e.auth,n)))})}static _fromUser(e){return new o_(e)}async getSession(){return Io._fromIdtoken(await this.user.getIdToken(),this.user)}async enroll(e,t){const n=e,s=await this.getSession(),a=await Ei(this.user,n._process(this.user.auth,s,t));return await this.user._updateTokensIfNecessary(a),this.user.reload()}async unenroll(e){const t=typeof e=="string"?e:e.uid,n=await this.user.getIdToken();try{const s=await Ei(this.user,tN(this.user.auth,{idToken:n,mfaEnrollmentId:t}));this.enrolledFactors=this.enrolledFactors.filter(({uid:a})=>a!==t),await this.user._updateTokensIfNecessary(s),await this.user.reload()}catch(s){throw s}}}const Om=new WeakMap;function nN(r){const e=Ae(r);return Om.has(e)||Om.set(e,o_._fromUser(e)),Om.get(e)}const Jd="__sak";/**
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
 */class ZT{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Jd,"1"),this.storage.removeItem(Jd),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const rN=1e3,iN=10;class eS extends ZT{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=LT(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((u,h,f)=>{this.notifyListeners(u,f)});return}const n=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const u=this.storage.getItem(n);!t&&this.localCache[n]===u||this.notifyListeners(n,u)},a=this.storage.getItem(n);Fk()&&a!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,iN):s()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},rN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}eS.type="LOCAL";const a_=eS;/**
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
 */class tS extends ZT{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}tS.type="SESSION";const Co=tS;/**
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
 */function sN(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Sf{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const n=new Sf(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:s,data:a}=t.data,u=this.handlersMap[s];if(!(u!=null&&u.size))return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});const h=Array.from(u).map(async m=>m(t.origin,a)),f=await sN(h);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:f})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Sf.receivers=[];/**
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
 */class oN{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let a,u;return new Promise((h,f)=>{const m=Bc("",20);s.port1.start();const y=setTimeout(()=>{f(new Error("unsupported_event"))},n);u={messageChannel:s,onMessage(w){const E=w;if(E.data.eventId===m)switch(E.data.status){case"ack":clearTimeout(y),a=setTimeout(()=>{f(new Error("timeout"))},3e3);break;case"done":clearTimeout(a),h(E.data.response);break;default:clearTimeout(y),clearTimeout(a),f(new Error("invalid_response"));break}}},this.handlers.add(u),s.port1.addEventListener("message",u.onMessage),this.target.postMessage({eventType:e,eventId:m,data:t},[s.port2])}).finally(()=>{u&&this.removeMessageHandler(u)})}}/**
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
 */function Nt(){return window}function aN(r){Nt().location.href=r}/**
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
 */function l_(){return typeof Nt().WorkerGlobalScope<"u"&&typeof Nt().importScripts=="function"}async function lN(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function uN(){var r;return((r=navigator==null?void 0:navigator.serviceWorker)==null?void 0:r.controller)||null}function cN(){return l_()?self:null}/**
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
 */const nS="firebaseLocalStorageDb",hN=1,Yd="firebaseLocalStorage",rS="fbase_key";class zc{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Af(r,e){return r.transaction([Yd],e?"readwrite":"readonly").objectStore(Yd)}function dN(){const r=indexedDB.deleteDatabase(nS);return new zc(r).toPromise()}function ng(){const r=indexedDB.open(nS,hN);return new Promise((e,t)=>{r.addEventListener("error",()=>{t(r.error)}),r.addEventListener("upgradeneeded",()=>{const n=r.result;try{n.createObjectStore(Yd,{keyPath:rS})}catch(s){t(s)}}),r.addEventListener("success",async()=>{const n=r.result;n.objectStoreNames.contains(Yd)?e(n):(n.close(),await dN(),e(await ng()))})})}async function aI(r,e,t){const n=Af(r,!0).put({[rS]:e,value:t});return new zc(n).toPromise()}async function fN(r,e){const t=Af(r,!1).get(e),n=await new zc(t).toPromise();return n===void 0?null:n.value}function lI(r,e){const t=Af(r,!0).delete(e);return new zc(t).toPromise()}const pN=800,mN=3;class iS{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await ng(),this.db)}async _withRetries(e){let t=0;for(;;)try{const n=await this._openDb();return await e(n)}catch(n){if(t++>mN)throw n;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return l_()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Sf._getInstance(cN()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var t,n;if(this.activeServiceWorker=await lN(),!this.activeServiceWorker)return;this.sender=new oN(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(t=e[0])!=null&&t.fulfilled&&(n=e[0])!=null&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||uN()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await ng();return await aI(e,Jd,"1"),await lI(e,Jd),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(n=>aI(n,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(n=>fN(n,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>lI(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const a=Af(s,!1).getAll();return new zc(a).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],n=new Set;if(e.length!==0)for(const{fbase_key:s,value:a}of e)n.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(a)&&(this.notifyListeners(s,a),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!n.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const s of Array.from(n))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),pN)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}iS.type="LOCAL";const yc=iS;/**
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
 */function uI(r,e){return It(r,"POST","/v2/accounts/mfaSignIn:start",wt(r,e))}function gN(r,e){return It(r,"POST","/v2/accounts/mfaSignIn:finalize",wt(r,e))}/**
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
 */const Mm=UT("rcb"),_N=new Mc(3e4,6e4);class yN{constructor(){var e;this.hostLanguage="",this.counter=0,this.librarySeparatelyLoaded=!!((e=Nt().grecaptcha)!=null&&e.render)}load(e,t=""){return ne(vN(t),e,"argument-error"),this.shouldResolveImmediately(t)&&Yw(Nt().grecaptcha)?Promise.resolve(Nt().grecaptcha):new Promise((n,s)=>{const a=Nt().setTimeout(()=>{s(Lt(e,"network-request-failed"))},_N.get());Nt()[Mm]=()=>{Nt().clearTimeout(a),delete Nt()[Mm];const h=Nt().grecaptcha;if(!h||!Yw(h)){s(Lt(e,"internal-error"));return}const f=h.render;h.render=(m,y)=>{const w=f(m,y);return this.counter++,w},this.hostLanguage=t,n(h)};const u=`${Wk()}?${Rl({onload:Mm,render:"explicit",hl:t})}`;e_(u).catch(()=>{clearTimeout(a),s(Lt(e,"internal-error"))})})}clearedOneInstance(){this.counter--}shouldResolveImmediately(e){var t;return!!((t=Nt().grecaptcha)!=null&&t.render)&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}function vN(r){return r.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(r)}class wN{async load(e){return new Jk(e)}clearedOneInstance(){}}/**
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
 */const ec="recaptcha",IN={theme:"light",type:"image"};let EN=class{constructor(e,t,n={...IN}){this.parameters=n,this.type=ec,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=_t(e),this.isInvisible=this.parameters.size==="invisible",ne(typeof document<"u",this.auth,"operation-not-supported-in-this-environment");const s=typeof t=="string"?document.getElementById(t):t;ne(s,this.auth,"argument-error"),this.container=s,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new wN:new yN,this.validateStartingState()}async verify(){this.assertNotDestroyed();const e=await this.render(),t=this.getAssertedRecaptcha(),n=t.getResponse(e);return n||new Promise(s=>{const a=u=>{u&&(this.tokenChangeListeners.delete(a),s(u))};this.tokenChangeListeners.add(a),this.isInvisible&&t.execute(e)})}render(){try{this.assertNotDestroyed()}catch(e){return Promise.reject(e)}return this.renderPromise?this.renderPromise:(this.renderPromise=this.makeRenderPromise().catch(e=>{throw this.renderPromise=null,e}),this.renderPromise)}_reset(){this.assertNotDestroyed(),this.widgetId!==null&&this.getAssertedRecaptcha().reset(this.widgetId)}clear(){this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach(e=>{this.container.removeChild(e)})}validateStartingState(){ne(!this.parameters.sitekey,this.auth,"argument-error"),ne(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),ne(typeof document<"u",this.auth,"operation-not-supported-in-this-environment")}makeTokenCallback(e){return t=>{if(this.tokenChangeListeners.forEach(n=>n(t)),typeof e=="function")e(t);else if(typeof e=="string"){const n=Nt()[e];typeof n=="function"&&n(t)}}}assertNotDestroyed(){ne(!this.destroyed,this.auth,"internal-error")}async makeRenderPromise(){if(await this.init(),!this.widgetId){let e=this.container;if(!this.isInvisible){const t=document.createElement("div");e.appendChild(t),e=t}this.widgetId=this.getAssertedRecaptcha().render(e,this.parameters)}return this.widgetId}async init(){ne(Xg()&&!l_(),this.auth,"internal-error"),await TN(),this.recaptcha=await this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);const e=await Pk(this.auth);ne(e,this.auth,"internal-error"),this.parameters.sitekey=e}getAssertedRecaptcha(){return ne(this.recaptcha,this.auth,"internal-error"),this.recaptcha}};function TN(){let r=null;return new Promise(e=>{if(document.readyState==="complete"){e();return}r=()=>e(),window.addEventListener("load",r)}).catch(e=>{throw r&&window.removeEventListener("load",r),e})}/**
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
 */class u_{constructor(e,t){this.verificationId=e,this.onConfirmation=t}confirm(e){const t=Po._fromVerification(this.verificationId,e);return this.onConfirmation(t)}}async function SN(r,e,t){if(ht(r.app))return Promise.reject(Gt(r));const n=_t(r),s=await Pf(n,e,Ae(t));return new u_(s,a=>Ef(n,a))}async function AN(r,e,t){const n=Ae(r);await If(!1,n,"phone");const s=await Pf(n.auth,e,Ae(t));return new u_(s,a=>KT(n,a))}async function PN(r,e,t){const n=Ae(r);if(ht(n.auth.app))return Promise.reject(Gt(n.auth));const s=await Pf(n.auth,e,Ae(t));return new u_(s,a=>QT(n,a))}async function Pf(r,e,t){var n;if(!r._getRecaptchaConfig())try{await n1(r)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let s;if(typeof e=="string"?s={phoneNumber:e}:s=e,"session"in s){const a=s.session;if("phoneNumber"in s){ne(a.type==="enroll",r,"internal-error");const u={idToken:a.credential,phoneEnrollmentInfo:{phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await fs(r,u,"mfaSmsEnrollment",async(y,w)=>{if(w.phoneEnrollmentInfo.captchaResponse===Zu){ne((t==null?void 0:t.type)===ec,y,"argument-error");const E=await Lm(y,w,t);return oI(y,E)}return oI(y,w)},"PHONE_PROVIDER").catch(y=>Promise.reject(y))).phoneSessionInfo.sessionInfo}else{ne(a.type==="signin",r,"internal-error");const u=((n=s.multiFactorHint)==null?void 0:n.uid)||s.multiFactorUid;ne(u,r,"missing-multi-factor-info");const h={mfaPendingCredential:a.credential,mfaEnrollmentId:u,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await fs(r,h,"mfaSmsSignIn",async(w,E)=>{if(E.phoneSignInInfo.captchaResponse===Zu){ne((t==null?void 0:t.type)===ec,w,"argument-error");const N=await Lm(w,E,t);return uI(w,N)}return uI(w,E)},"PHONE_PROVIDER").catch(w=>Promise.reject(w))).phoneResponseInfo.sessionInfo}}else{const a={phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await fs(r,a,"sendVerificationCode",async(m,y)=>{if(y.captchaResponse===Zu){ne((t==null?void 0:t.type)===ec,m,"argument-error");const w=await Lm(m,y,t);return iI(m,w)}return iI(m,y)},"PHONE_PROVIDER").catch(m=>Promise.reject(m))).sessionInfo}}finally{t==null||t._reset()}}async function RN(r,e){const t=Ae(r);if(ht(t.auth.app))return Promise.reject(Gt(t.auth));await t_(t,e)}async function Lm(r,e,t){ne(t.type===ec,r,"argument-error");const n=await t.verify();ne(typeof n=="string",r,"argument-error");const s={...e};if("phoneEnrollmentInfo"in s){const a=s.phoneEnrollmentInfo.phoneNumber,u=s.phoneEnrollmentInfo.captchaResponse,h=s.phoneEnrollmentInfo.clientType,f=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:a,recaptchaToken:n,captchaResponse:u,clientType:h,recaptchaVersion:f}}),s}else if("phoneSignInInfo"in s){const a=s.phoneSignInInfo.captchaResponse,u=s.phoneSignInInfo.clientType,h=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:n,captchaResponse:a,clientType:u,recaptchaVersion:h}}),s}else return Object.assign(s,{recaptchaToken:n}),s}/**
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
 */let ko=class kd{constructor(e){this.providerId=kd.PROVIDER_ID,this.auth=_t(e)}verifyPhoneNumber(e,t){return Pf(this.auth,e,Ae(t))}static credential(e,t){return Po._fromVerification(e,t)}static credentialFromResult(e){const t=e;return kd.credentialFromTaggedObject(t)}static credentialFromError(e){return kd.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{phoneNumber:t,temporaryProof:n}=e;return t&&n?Po._fromTokenResponse(t,n):null}};ko.PROVIDER_ID="phone";ko.PHONE_SIGN_IN_METHOD="phone";/**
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
 */function Bo(r,e){return e?Bn(e):(ne(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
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
 */class c_ extends kl{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return wi(e,this._buildIdpRequest())}_linkToIdToken(e,t){return wi(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return wi(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function CN(r){return HT(r.auth,new c_(r),r.bypassAuthState)}function kN(r){const{auth:e,user:t}=r;return ne(t,e,"internal-error"),GT(t,new c_(r),r.bypassAuthState)}async function NN(r){const{auth:e,user:t}=r;return ne(t,e,"internal-error"),t_(t,new c_(r),r.bypassAuthState)}/**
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
 */class sS{constructor(e,t,n,s,a=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=a,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:n,postBody:s,tenantId:a,error:u,type:h}=e;if(u){this.reject(u);return}const f={auth:this.auth,requestUri:t,sessionId:n,tenantId:a||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(h)(f))}catch(m){this.reject(m)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return CN;case"linkViaPopup":case"linkViaRedirect":return NN;case"reauthViaPopup":case"reauthViaRedirect":return kN;default:en(this.auth,"internal-error")}}resolve(e){Ar(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Ar(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const xN=new Mc(2e3,1e4);async function bN(r,e,t){if(ht(r.app))return Promise.reject(Lt(r,"operation-not-supported-in-this-environment"));const n=_t(r);Cl(r,e,Pi);const s=Bo(n,t);return new yi(n,"signInViaPopup",e,s).executeNotNull()}async function DN(r,e,t){const n=Ae(r);if(ht(n.auth.app))return Promise.reject(Lt(n.auth,"operation-not-supported-in-this-environment"));Cl(n.auth,e,Pi);const s=Bo(n.auth,t);return new yi(n.auth,"reauthViaPopup",e,s,n).executeNotNull()}async function VN(r,e,t){const n=Ae(r);Cl(n.auth,e,Pi);const s=Bo(n.auth,t);return new yi(n.auth,"linkViaPopup",e,s,n).executeNotNull()}class yi extends sS{constructor(e,t,n,s,a){super(e,t,s,a),this.provider=n,this.authWindow=null,this.pollId=null,yi.currentPopupAction&&yi.currentPopupAction.cancel(),yi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ne(e,this.auth,"internal-error"),e}async onExecution(){Ar(this.filter.length===1,"Popup operations only handle one event");const e=Bc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Lt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Lt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,yi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,n;if((n=(t=this.authWindow)==null?void 0:t.window)!=null&&n.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Lt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,xN.get())};e()}}yi.currentPopupAction=null;/**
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
 */const ON="pendingRedirect",tc=new Map;class MN extends sS{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=tc.get(this.auth._key());if(!e){try{const n=await LN(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}tc.set(this.auth._key(),e)}return this.bypassAuthState||tc.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function LN(r,e){const t=aS(e),n=oS(r);if(!await n._isAvailable())return!1;const s=await n._get(t)==="true";return await n._remove(t),s}async function h_(r,e){return oS(r)._set(aS(e),"true")}function FN(){tc.clear()}function d_(r,e){tc.set(r._key(),e)}function oS(r){return Bn(r._redirectPersistence)}function aS(r){return Ao(ON,r.config.apiKey,r.name)}/**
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
 */function UN(r,e,t){return jN(r,e,t)}async function jN(r,e,t){if(ht(r.app))return Promise.reject(Gt(r));const n=_t(r);Cl(r,e,Pi),await n._initializationPromise;const s=Bo(n,t);return await h_(s,n),s._openRedirect(n,e,"signInViaRedirect")}function BN(r,e,t){return zN(r,e,t)}async function zN(r,e,t){const n=Ae(r);if(Cl(n.auth,e,Pi),ht(n.auth.app))return Promise.reject(Gt(n.auth));await n.auth._initializationPromise;const s=Bo(n.auth,t);await h_(s,n.auth);const a=await lS(n);return s._openRedirect(n.auth,e,"reauthViaRedirect",a)}function qN(r,e,t){return $N(r,e,t)}async function $N(r,e,t){const n=Ae(r);Cl(n.auth,e,Pi),await n.auth._initializationPromise;const s=Bo(n.auth,t);await If(!1,n,e.providerId),await h_(s,n.auth);const a=await lS(n);return s._openRedirect(n.auth,e,"linkViaRedirect",a)}async function WN(r,e){return await _t(r)._initializationPromise,Rf(r,e,!1)}async function Rf(r,e,t=!1){if(ht(r.app))return Promise.reject(Gt(r));const n=_t(r),s=Bo(n,e),u=await new MN(n,s,t).execute();return u&&!t&&(delete u.user._redirectEventId,await n._persistUserIfCurrent(u.user),await n._setRedirectUser(null,e)),u}async function lS(r){const e=Bc(`${r.uid}:::`);return r._redirectEventId=e,await r.auth._setRedirectUser(r),await r.auth._persistUserIfCurrent(r),e}/**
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
 */const GN=600*1e3;class uS{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!HN(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var n;if(e.error&&!cS(e)){const s=((n=e.error.code)==null?void 0:n.split("auth/")[1])||"internal-error";t.onError(Lt(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=GN&&this.cachedEventUids.clear(),this.cachedEventUids.has(cI(e))}saveEventToCache(e){this.cachedEventUids.add(cI(e)),this.lastProcessedEventTime=Date.now()}}function cI(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function cS({type:r,error:e}){return r==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function HN(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return cS(r);default:return!1}}/**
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
 */async function hS(r,e={}){return It(r,"GET","/v1/projects",e)}/**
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
 */const KN=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,QN=/^https?/;async function JN(r){if(r.config.emulator)return;const{authorizedDomains:e}=await hS(r);for(const t of e)try{if(YN(t))return}catch{}en(r,"unauthorized-domain")}function YN(r){const e=mc(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){const u=new URL(r);return u.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&u.hostname===n}if(!QN.test(t))return!1;if(KN.test(r))return n===r;const s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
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
 */const XN=new Mc(3e4,6e4);function hI(){const r=Nt().___jsl;if(r!=null&&r.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function ZN(r){return new Promise((e,t)=>{var s,a,u;function n(){hI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{hI(),t(Lt(r,"network-request-failed"))},timeout:XN.get()})}if((a=(s=Nt().gapi)==null?void 0:s.iframes)!=null&&a.Iframe)e(gapi.iframes.getContext());else if((u=Nt().gapi)!=null&&u.load)n();else{const h=UT("iframefcb");return Nt()[h]=()=>{gapi.load?n():t(Lt(r,"network-request-failed"))},e_(`${Hk()}?onload=${h}`).catch(f=>t(f))}}).catch(e=>{throw Nd=null,e})}let Nd=null;function ex(r){return Nd=Nd||ZN(r),Nd}/**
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
 */const tx=new Mc(5e3,15e3),nx="__/auth/iframe",rx="emulator/auth/iframe",ix={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},sx=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function ox(r){const e=r.config;ne(e.authDomain,r,"auth-domain-config-required");const t=e.emulator?Zg(e,rx):`https://${r.config.authDomain}/${nx}`,n={apiKey:e.apiKey,appName:r.name,v:Ns},s=sx.get(r.config.apiHost);s&&(n.eid=s);const a=r._getFrameworks();return a.length&&(n.fw=a.join(",")),`${t}?${Rl(n).slice(1)}`}async function ax(r){const e=await ex(r),t=Nt().gapi;return ne(t,r,"internal-error"),e.open({where:document.body,url:ox(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:ix,dontclear:!0},n=>new Promise(async(s,a)=>{await n.restyle({setHideOnLeave:!1});const u=Lt(r,"network-request-failed"),h=Nt().setTimeout(()=>{a(u)},tx.get());function f(){Nt().clearTimeout(h),s(n)}n.ping(f).then(f,()=>{a(u)})}))}/**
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
 */const lx={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ux=500,cx=600,hx="_blank",dx="http://localhost";class dI{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function fx(r,e,t,n=ux,s=cx){const a=Math.max((window.screen.availHeight-s)/2,0).toString(),u=Math.max((window.screen.availWidth-n)/2,0).toString();let h="";const f={...lx,width:n.toString(),height:s.toString(),top:a,left:u},m=gt().toLowerCase();t&&(h=DT(m)?hx:t),xT(m)&&(e=e||dx,f.scrollbars="yes");const y=Object.entries(f).reduce((E,[N,V])=>`${E}${N}=${V},`,"");if(Lk(m)&&h!=="_self")return px(e||"",h),new dI(null);const w=window.open(e||"",h,y);ne(w,r,"popup-blocked");try{w.focus()}catch{}return new dI(w)}function px(r,e){const t=document.createElement("a");t.href=r,t.target=e;const n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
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
 */const mx="__/auth/handler",gx="emulator/auth/handler",_x=encodeURIComponent("fac");async function rg(r,e,t,n,s,a){ne(r.config.authDomain,r,"auth-domain-config-required"),ne(r.config.apiKey,r,"invalid-api-key");const u={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Ns,eventId:s};if(e instanceof Pi){e.setDefaultLanguage(r.languageCode),u.providerId=e.providerId||"",$0(e.getCustomParameters())||(u.customParameters=JSON.stringify(e.getCustomParameters()));for(const[y,w]of Object.entries(a||{}))u[y]=w}if(e instanceof Nl){const y=e.getScopes().filter(w=>w!=="");y.length>0&&(u.scopes=y.join(","))}r.tenantId&&(u.tid=r.tenantId);const h=u;for(const y of Object.keys(h))h[y]===void 0&&delete h[y];const f=await r._getAppCheckToken(),m=f?`#${_x}=${encodeURIComponent(f)}`:"";return`${yx(r)}?${Rl(h).slice(1)}${m}`}function yx({config:r}){return r.emulator?Zg(r,gx):`https://${r.authDomain}/${mx}`}/**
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
 */const Fm="webStorageSupport";class vx{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Co,this._completeRedirectFn=Rf,this._overrideRedirectResult=d_}async _openPopup(e,t,n,s){var u;Ar((u=this.eventManagers[e._key()])==null?void 0:u.manager,"_initialize() not called before _openPopup()");const a=await rg(e,t,n,mc(),s);return fx(e,a,Bc())}async _openRedirect(e,t,n,s){await this._originValidation(e);const a=await rg(e,t,n,mc(),s);return aN(a),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:a}=this.eventManagers[t];return s?Promise.resolve(s):(Ar(a,"If manager is not set, promise should be"),a)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await ax(e),n=new uS(e);return t.register("authEvent",s=>(ne(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Fm,{type:Fm},s=>{var u;const a=(u=s==null?void 0:s[0])==null?void 0:u[Fm];a!==void 0&&t(!!a),en(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=JN(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return LT()||bT()||Fc()}}const wx=vx;class Ix{constructor(e){this.factorId=e}_process(e,t,n){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,n);case"signin":return this._finalizeSignIn(e,t.credential);default:return qr("unexpected MultiFactorSessionType")}}}class f_ extends Ix{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new f_(e)}_finalizeEnroll(e,t,n){return eN(e,{idToken:t,displayName:n,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return gN(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}}class dS{constructor(){}static assertion(e){return f_._fromCredential(e)}}dS.FACTOR_ID="phone";var fI="@firebase/auth",pI="1.11.0";/**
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
 */class Ex{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(n=>{e((n==null?void 0:n.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ne(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function Tx(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Sx(r){ws(new Jr("auth",(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),a=e.getProvider("app-check-internal"),{apiKey:u,authDomain:h}=n.options;ne(u&&!u.includes(":"),"invalid-api-key",{appName:n.name});const f={apiKey:u,authDomain:h,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:FT(r)},m=new qk(n,s,a,f);return r1(m,t),m},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),ws(new Jr("auth-internal",e=>{const t=_t(e.getProvider("auth").getImmediate());return(n=>new Ex(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Er(fI,pI,Tx(r)),Er(fI,pI,"esm2020")}/**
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
 */const Ax=300;b0("authIdTokenMaxAge");function Px(){var r;return((r=document.getElementsByTagName("head"))==null?void 0:r[0])??document}$k({loadJS(r){return new Promise((e,t)=>{const n=document.createElement("script");n.setAttribute("src",r),n.onload=e,n.onerror=s=>{const a=Lt("internal-error");a.customData=s,t(a)},n.type="text/javascript",n.charset="UTF-8",Px().appendChild(n)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Sx("Browser");/**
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
 */function No(){return window}/**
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
 */const Rx=2e3;async function Cx(r,e,t){const{BuildInfo:n}=No();Ar(e.sessionId,"AuthEvent did not contain a session ID");const s=await Dx(e.sessionId),a={};return Fc()?a.ibi=n.packageName:Lc()?a.apn=n.packageName:en(r,"operation-not-supported-in-this-environment"),n.displayName&&(a.appDisplayName=n.displayName),a.sessionId=s,rg(r,t,e.type,void 0,e.eventId??void 0,a)}async function kx(r){const{BuildInfo:e}=No(),t={};Fc()?t.iosBundleId=e.packageName:Lc()?t.androidPackageName=e.packageName:en(r,"operation-not-supported-in-this-environment"),await hS(r,t)}function Nx(r){const{cordova:e}=No();return new Promise(t=>{e.plugins.browsertab.isAvailable(n=>{let s=null;n?e.plugins.browsertab.openUrl(r):s=e.InAppBrowser.open(r,Mk()?"_blank":"_system","location=yes"),t(s)})})}async function xx(r,e,t){const{cordova:n}=No();let s=()=>{};try{await new Promise((a,u)=>{let h=null;function f(){var E;a();const w=(E=n.plugins.browsertab)==null?void 0:E.close;typeof w=="function"&&w(),typeof(t==null?void 0:t.close)=="function"&&t.close()}function m(){h||(h=window.setTimeout(()=>{u(Lt(r,"redirect-cancelled-by-user"))},Rx))}function y(){(document==null?void 0:document.visibilityState)==="visible"&&m()}e.addPassiveListener(f),document.addEventListener("resume",m,!1),Lc()&&document.addEventListener("visibilitychange",y,!1),s=()=>{e.removePassiveListener(f),document.removeEventListener("resume",m,!1),document.removeEventListener("visibilitychange",y,!1),h&&window.clearTimeout(h)}})}finally{s()}}function bx(r){var t,n,s,a,u,h,f,m,y,w;const e=No();ne(typeof((t=e==null?void 0:e.universalLinks)==null?void 0:t.subscribe)=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-universal-links-plugin-fix"}),ne(typeof((n=e==null?void 0:e.BuildInfo)==null?void 0:n.packageName)<"u",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-buildInfo"}),ne(typeof((u=(a=(s=e==null?void 0:e.cordova)==null?void 0:s.plugins)==null?void 0:a.browsertab)==null?void 0:u.openUrl)=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-browsertab"}),ne(typeof((m=(f=(h=e==null?void 0:e.cordova)==null?void 0:h.plugins)==null?void 0:f.browsertab)==null?void 0:m.isAvailable)=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-browsertab"}),ne(typeof((w=(y=e==null?void 0:e.cordova)==null?void 0:y.InAppBrowser)==null?void 0:w.open)=="function",r,"invalid-cordova-configuration",{missingPlugin:"cordova-plugin-inappbrowser"})}async function Dx(r){const e=Vx(r),t=await crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t)).map(s=>s.toString(16).padStart(2,"0")).join("")}function Vx(r){if(Ar(/[0-9a-zA-Z]+/.test(r),"Can only convert alpha-numeric strings"),typeof TextEncoder<"u")return new TextEncoder().encode(r);const e=new ArrayBuffer(r.length),t=new Uint8Array(e);for(let n=0;n<r.length;n++)t[n]=r.charCodeAt(n);return t}/**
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
 */const Ox=20;class Mx extends uS{constructor(){super(...arguments),this.passiveListeners=new Set,this.initPromise=new Promise(e=>{this.resolveInitialized=e})}addPassiveListener(e){this.passiveListeners.add(e)}removePassiveListener(e){this.passiveListeners.delete(e)}resetRedirect(){this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1}onEvent(e){return this.resolveInitialized(),this.passiveListeners.forEach(t=>t(e)),super.onEvent(e)}async initialized(){await this.initPromise}}function Lx(r,e,t=null){return{type:e,eventId:t,urlResponse:null,sessionId:jx(),postBody:null,tenantId:r.tenantId,error:Lt(r,"no-auth-event")}}function Fx(r,e){return ig()._set(sg(r),e)}async function mI(r){const e=await ig()._get(sg(r));return e&&await ig()._remove(sg(r)),e}function Ux(r,e){var n,s;const t=zx(e);if(t.includes("/__/auth/callback")){const a=xd(t),u=a.firebaseError?Bx(decodeURIComponent(a.firebaseError)):null,h=(s=(n=u==null?void 0:u.code)==null?void 0:n.split("auth/"))==null?void 0:s[1],f=h?Lt(h):null;return f?{type:r.type,eventId:r.eventId,tenantId:r.tenantId,error:f,urlResponse:null,sessionId:null,postBody:null}:{type:r.type,eventId:r.eventId,tenantId:r.tenantId,sessionId:r.sessionId,urlResponse:t,postBody:null}}return null}function jx(){const r=[],e="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";for(let t=0;t<Ox;t++){const n=Math.floor(Math.random()*e.length);r.push(e.charAt(n))}return r.join("")}function ig(){return Bn(a_)}function sg(r){return Ao("authEvent",r.config.apiKey,r.name)}function Bx(r){try{return JSON.parse(r)}catch{return null}}function zx(r){const e=xd(r),t=e.link?decodeURIComponent(e.link):void 0,n=xd(t).link,s=e.deep_link_id?decodeURIComponent(e.deep_link_id):void 0;return xd(s).link||s||n||t||r}function xd(r){if(!(r!=null&&r.includes("?")))return{};const[e,...t]=r.split("?");return Qa(t.join("?"))}/**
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
 */const qx=500;class $x{constructor(){this._redirectPersistence=Co,this._shouldInitProactively=!0,this.eventManagers=new Map,this.originValidationPromises={},this._completeRedirectFn=Rf,this._overrideRedirectResult=d_}async _initialize(e){const t=e._key();let n=this.eventManagers.get(t);return n||(n=new Mx(e),this.eventManagers.set(t,n),this.attachCallbackListeners(e,n)),n}_openPopup(e){en(e,"operation-not-supported-in-this-environment")}async _openRedirect(e,t,n,s){bx(e);const a=await this._initialize(e);await a.initialized(),a.resetRedirect(),FN(),await this._originValidation(e);const u=Lx(e,n,s);await Fx(e,u);const h=await Cx(e,u,t),f=await Nx(h);return xx(e,a,f)}_isIframeWebStorageSupported(e,t){throw new Error("Method not implemented.")}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=kx(e)),this.originValidationPromises[t]}attachCallbackListeners(e,t){const{universalLinks:n,handleOpenURL:s,BuildInfo:a}=No(),u=setTimeout(async()=>{await mI(e),t.onEvent(gI())},qx),h=async y=>{clearTimeout(u);const w=await mI(e);let E=null;w&&(y!=null&&y.url)&&(E=Ux(w,y.url)),t.onEvent(E||gI())};typeof n<"u"&&typeof n.subscribe=="function"&&n.subscribe(null,h);const f=s,m=`${a.packageName.toLowerCase()}://`;No().handleOpenURL=async y=>{if(y.toLowerCase().startsWith(m)&&h({url:y}),typeof f=="function")try{f(y)}catch(w){console.error(w)}}}}const Wx=$x;function gI(){return{type:"unknown",eventId:null,sessionId:null,urlResponse:null,postBody:null,tenantId:null,error:Lt("no-auth-event")}}/**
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
 */function Gx(r,e){_t(r)._logFramework(e)}var Hx="@firebase/auth-compat",Kx="0.6.0";/**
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
 */const Qx=1e3;function nc(){var r;return((r=self==null?void 0:self.location)==null?void 0:r.protocol)||null}function Jx(){return nc()==="http:"||nc()==="https:"}function fS(r=gt()){return!!((nc()==="file:"||nc()==="ionic:"||nc()==="capacitor:")&&r.toLowerCase().match(/iphone|ipad|ipod|android/))}function Yx(){return $g()||gf()}function Xx(){return sT()&&(document==null?void 0:document.documentMode)===11}function Zx(r=gt()){return/Edge\/\d+/.test(r)}function eb(r=gt()){return Xx()||Zx(r)}function pS(){try{const r=self.localStorage,e=Bc();if(r)return r.setItem(e,"1"),r.removeItem(e),eb()?dc():!0}catch{return p_()&&dc()}return!1}function p_(){return typeof global<"u"&&"WorkerGlobalScope"in global&&"importScripts"in global}function Um(){return(Jx()||iT()||fS())&&!Yx()&&pS()&&!p_()}function mS(){return fS()&&typeof document<"u"}async function tb(){return mS()?new Promise(r=>{const e=setTimeout(()=>{r(!1)},Qx);document.addEventListener("deviceready",()=>{clearTimeout(e),r(!0)})}):!1}function nb(){return typeof window<"u"?window:null}/**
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
 */const jn={LOCAL:"local",NONE:"none",SESSION:"session"},Mu=ne,gS="persistence";function rb(r,e){if(Mu(Object.values(jn).includes(e),r,"invalid-persistence-type"),$g()){Mu(e!==jn.SESSION,r,"unsupported-persistence-type");return}if(gf()){Mu(e===jn.NONE,r,"unsupported-persistence-type");return}if(p_()){Mu(e===jn.NONE||e===jn.LOCAL&&dc(),r,"unsupported-persistence-type");return}Mu(e===jn.NONE||pS(),r,"unsupported-persistence-type")}async function og(r){await r._initializationPromise;const e=_S(),t=Ao(gS,r.config.apiKey,r.name);e&&e.setItem(t,r._getPersistenceType())}function ib(r,e){const t=_S();if(!t)return[];const n=Ao(gS,r,e);switch(t.getItem(n)){case jn.NONE:return[il];case jn.LOCAL:return[yc,Co];case jn.SESSION:return[Co];default:return[]}}function _S(){var r;try{return((r=nb())==null?void 0:r.sessionStorage)||null}catch{return null}}/**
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
 */const sb=ne;class us{constructor(){this.browserResolver=Bn(wx),this.cordovaResolver=Bn(Wx),this.underlyingResolver=null,this._redirectPersistence=Co,this._completeRedirectFn=Rf,this._overrideRedirectResult=d_}async _initialize(e){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._initialize(e)}async _openPopup(e,t,n,s){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._openPopup(e,t,n,s)}async _openRedirect(e,t,n,s){return await this.selectUnderlyingResolver(),this.assertedUnderlyingResolver._openRedirect(e,t,n,s)}_isIframeWebStorageSupported(e,t){this.assertedUnderlyingResolver._isIframeWebStorageSupported(e,t)}_originValidation(e){return this.assertedUnderlyingResolver._originValidation(e)}get _shouldInitProactively(){return mS()||this.browserResolver._shouldInitProactively}get assertedUnderlyingResolver(){return sb(this.underlyingResolver,"internal-error"),this.underlyingResolver}async selectUnderlyingResolver(){if(this.underlyingResolver)return;const e=await tb();this.underlyingResolver=e?this.cordovaResolver:this.browserResolver}}/**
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
 */function yS(r){return r.unwrap()}function ob(r){return r.wrapped()}/**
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
 */function ab(r){return vS(r)}function lb(r,e){var n;const t=(n=e.customData)==null?void 0:n._tokenResponse;if((e==null?void 0:e.code)==="auth/multi-factor-auth-required"){const s=e;s.resolver=new ub(r,Z1(r,e))}else if(t){const s=vS(e),a=e;s&&(a.credential=s,a.tenantId=t.tenantId||void 0,a.email=t.email||void 0,a.phoneNumber=t.phoneNumber||void 0)}}function vS(r){const{_tokenResponse:e}=r instanceof _n?r.customData:r;if(!e)return null;if(!(r instanceof _n)&&"temporaryProof"in e&&"phoneNumber"in e)return ko.credentialFromResult(r);const t=e.providerId;if(!t||t===Vu.PASSWORD)return null;let n;switch(t){case Vu.GOOGLE:n=jr;break;case Vu.FACEBOOK:n=Ur;break;case Vu.GITHUB:n=Br;break;case Vu.TWITTER:n=zr;break;default:const{oauthIdToken:s,oauthAccessToken:a,oauthTokenSecret:u,pendingToken:h,nonce:f}=e;return!a&&!u&&!s&&!h?null:h?t.startsWith("saml.")?sl._create(t,h):Yr._fromParams({providerId:t,signInMethod:t,pendingToken:h,idToken:s,accessToken:a}):new Xa(t).credential({idToken:s,accessToken:a,rawNonce:f})}return r instanceof _n?n.credentialFromError(r):n.credentialFromResult(r)}function Cn(r,e){return e.catch(t=>{throw t instanceof _n&&lb(r,t),t}).then(t=>{const n=t.operationType,s=t.user;return{operationType:n,credential:ab(t),additionalUserInfo:X1(t),user:Cf.getOrCreate(s)}})}async function ag(r,e){const t=await e;return{verificationId:t.verificationId,confirm:n=>Cn(r,t.confirm(n))}}class ub{constructor(e,t){this.resolver=t,this.auth=ob(e)}get session(){return this.resolver.session}get hints(){return this.resolver.hints}resolveSignIn(e){return Cn(yS(this.auth),this.resolver.resolveSignIn(e))}}/**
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
 */let Cf=class Wu{constructor(e){this._delegate=e,this.multiFactor=nN(e)}static getOrCreate(e){return Wu.USER_MAP.has(e)||Wu.USER_MAP.set(e,new Wu(e)),Wu.USER_MAP.get(e)}delete(){return this._delegate.delete()}reload(){return this._delegate.reload()}toJSON(){return this._delegate.toJSON()}getIdTokenResult(e){return this._delegate.getIdTokenResult(e)}getIdToken(e){return this._delegate.getIdToken(e)}linkAndRetrieveDataWithCredential(e){return this.linkWithCredential(e)}async linkWithCredential(e){return Cn(this.auth,KT(this._delegate,e))}async linkWithPhoneNumber(e,t){return ag(this.auth,AN(this._delegate,e,t))}async linkWithPopup(e){return Cn(this.auth,VN(this._delegate,e,us))}async linkWithRedirect(e){return await og(_t(this.auth)),qN(this._delegate,e,us)}reauthenticateAndRetrieveDataWithCredential(e){return this.reauthenticateWithCredential(e)}async reauthenticateWithCredential(e){return Cn(this.auth,QT(this._delegate,e))}reauthenticateWithPhoneNumber(e,t){return ag(this.auth,PN(this._delegate,e,t))}reauthenticateWithPopup(e){return Cn(this.auth,DN(this._delegate,e,us))}async reauthenticateWithRedirect(e){return await og(_t(this.auth)),BN(this._delegate,e,us)}sendEmailVerification(e){return B1(this._delegate,e)}async unlink(e){return await R1(this._delegate,e),this}updateEmail(e){return W1(this._delegate,e)}updatePassword(e){return G1(this._delegate,e)}updatePhoneNumber(e){return RN(this._delegate,e)}updateProfile(e){return $1(this._delegate,e)}verifyBeforeUpdateEmail(e,t){return z1(this._delegate,e,t)}get emailVerified(){return this._delegate.emailVerified}get isAnonymous(){return this._delegate.isAnonymous}get metadata(){return this._delegate.metadata}get phoneNumber(){return this._delegate.phoneNumber}get providerData(){return this._delegate.providerData}get refreshToken(){return this._delegate.refreshToken}get tenantId(){return this._delegate.tenantId}get displayName(){return this._delegate.displayName}get email(){return this._delegate.email}get photoURL(){return this._delegate.photoURL}get providerId(){return this._delegate.providerId}get uid(){return this._delegate.uid}get auth(){return this._delegate.auth}};Cf.USER_MAP=new WeakMap;/**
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
 */const Lu=ne;class lg{constructor(e,t){if(this.app=e,t.isInitialized()){this._delegate=t.getImmediate(),this.linkUnderlyingAuth();return}const{apiKey:n}=e.options;Lu(n,"invalid-api-key",{appName:e.name}),Lu(n,"invalid-api-key",{appName:e.name});const s=typeof window<"u"?us:void 0;this._delegate=t.initialize({options:{persistence:cb(n,e.name),popupRedirectResolver:s}}),this._delegate._updateErrorMap(gk),this.linkUnderlyingAuth()}get emulatorConfig(){return this._delegate.emulatorConfig}get currentUser(){return this._delegate.currentUser?Cf.getOrCreate(this._delegate.currentUser):null}get languageCode(){return this._delegate.languageCode}set languageCode(e){this._delegate.languageCode=e}get settings(){return this._delegate.settings}get tenantId(){return this._delegate.tenantId}set tenantId(e){this._delegate.tenantId=e}useDeviceLanguage(){this._delegate.useDeviceLanguage()}signOut(){return this._delegate.signOut()}useEmulator(e,t){i1(this._delegate,e,t)}applyActionCode(e){return b1(this._delegate,e)}checkActionCode(e){return JT(this._delegate,e)}confirmPasswordReset(e,t){return x1(this._delegate,e,t)}async createUserWithEmailAndPassword(e,t){return Cn(this._delegate,V1(this._delegate,e,t))}fetchProvidersForEmail(e){return this.fetchSignInMethodsForEmail(e)}fetchSignInMethodsForEmail(e){return j1(this._delegate,e)}isSignInWithEmailLink(e){return L1(this._delegate,e)}async getRedirectResult(){Lu(Um(),this._delegate,"operation-not-supported-in-this-environment");const e=await WN(this._delegate,us);return e?Cn(this._delegate,Promise.resolve(e)):{credential:null,user:null}}addFrameworkForLogging(e){Gx(this._delegate,e)}onAuthStateChanged(e,t,n){const{next:s,error:a,complete:u}=_I(e,t,n);return this._delegate.onAuthStateChanged(s,a,u)}onIdTokenChanged(e,t,n){const{next:s,error:a,complete:u}=_I(e,t,n);return this._delegate.onIdTokenChanged(s,a,u)}sendSignInLinkToEmail(e,t){return M1(this._delegate,e,t)}sendPasswordResetEmail(e,t){return N1(this._delegate,e,t||void 0)}async setPersistence(e){rb(this._delegate,e);let t;switch(e){case jn.SESSION:t=Co;break;case jn.LOCAL:t=await Bn(yc)._isAvailable()?yc:a_;break;case jn.NONE:t=il;break;default:return en("argument-error",{appName:this._delegate.name})}return this._delegate.setPersistence(t)}signInAndRetrieveDataWithCredential(e){return this.signInWithCredential(e)}signInAnonymously(){return Cn(this._delegate,P1(this._delegate))}signInWithCredential(e){return Cn(this._delegate,Ef(this._delegate,e))}signInWithCustomToken(e){return Cn(this._delegate,k1(this._delegate,e))}signInWithEmailAndPassword(e,t){return Cn(this._delegate,O1(this._delegate,e,t))}signInWithEmailLink(e,t){return Cn(this._delegate,F1(this._delegate,e,t))}signInWithPhoneNumber(e,t){return ag(this._delegate,SN(this._delegate,e,t))}async signInWithPopup(e){return Lu(Um(),this._delegate,"operation-not-supported-in-this-environment"),Cn(this._delegate,bN(this._delegate,e,us))}async signInWithRedirect(e){return Lu(Um(),this._delegate,"operation-not-supported-in-this-environment"),await og(this._delegate),UN(this._delegate,e,us)}updateCurrentUser(e){return this._delegate.updateCurrentUser(e)}verifyPasswordResetCode(e){return D1(this._delegate,e)}unwrap(){return this._delegate}_delete(){return this._delegate._delete()}linkUnderlyingAuth(){this._delegate.wrapped=()=>this}}lg.Persistence=jn;function _I(r,e,t){let n=r;typeof r!="function"&&({next:n,error:e,complete:t}=r);const s=n;return{next:u=>s(u&&Cf.getOrCreate(u)),error:e,complete:t}}function cb(r,e){const t=ib(r,e);if(typeof self<"u"&&!t.includes(yc)&&t.push(yc),typeof window<"u")for(const n of[a_,Co])t.includes(n)||t.push(n);return t.includes(il)||t.push(il),t}/**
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
 */class m_{static credential(e,t){return ko.credential(e,t)}constructor(){this.providerId="phone",this._delegate=new ko(yS(Ye.auth()))}verifyPhoneNumber(e,t){return this._delegate.verifyPhoneNumber(e,t)}unwrap(){return this._delegate}}m_.PHONE_SIGN_IN_METHOD=ko.PHONE_SIGN_IN_METHOD;m_.PROVIDER_ID=ko.PROVIDER_ID;/**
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
 */const hb=ne;class db{constructor(e,t,n=Ye.app()){var s;hb((s=n.options)==null?void 0:s.apiKey,"invalid-api-key",{appName:n.name}),this._delegate=new EN(n.auth(),e,t),this.type=this._delegate.type}clear(){this._delegate.clear()}render(){return this._delegate.render()}verify(){return this._delegate.verify()}}/**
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
 */const fb="auth-compat";function pb(r){r.INTERNAL.registerComponent(new Jr(fb,e=>{const t=e.getProvider("app-compat").getImmediate(),n=e.getProvider("auth");return new lg(t,n)},"PUBLIC").setServiceProps({ActionCodeInfo:{Operation:{EMAIL_SIGNIN:La.EMAIL_SIGNIN,PASSWORD_RESET:La.PASSWORD_RESET,RECOVER_EMAIL:La.RECOVER_EMAIL,REVERT_SECOND_FACTOR_ADDITION:La.REVERT_SECOND_FACTOR_ADDITION,VERIFY_AND_CHANGE_EMAIL:La.VERIFY_AND_CHANGE_EMAIL,VERIFY_EMAIL:La.VERIFY_EMAIL}},EmailAuthProvider:xs,FacebookAuthProvider:Ur,GithubAuthProvider:Br,GoogleAuthProvider:jr,OAuthProvider:Xa,SAMLAuthProvider:Kd,PhoneAuthProvider:m_,PhoneMultiFactorGenerator:dS,RecaptchaVerifier:db,TwitterAuthProvider:zr,Auth:lg,AuthCredential:kl,Error:_n}).setInstantiationMode("LAZY").setMultipleInstances(!1)),r.registerVersion(Hx,Kx)}pb(Ye);var yI=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ps,wS;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(D,S){function k(){}k.prototype=S.prototype,D.D=S.prototype,D.prototype=new k,D.prototype.constructor=D,D.C=function(x,M,F){for(var C=Array(arguments.length-2),nt=2;nt<arguments.length;nt++)C[nt-2]=arguments[nt];return S.prototype[M].apply(x,C)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(n,t),n.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(D,S,k){k||(k=0);var x=Array(16);if(typeof S=="string")for(var M=0;16>M;++M)x[M]=S.charCodeAt(k++)|S.charCodeAt(k++)<<8|S.charCodeAt(k++)<<16|S.charCodeAt(k++)<<24;else for(M=0;16>M;++M)x[M]=S[k++]|S[k++]<<8|S[k++]<<16|S[k++]<<24;S=D.g[0],k=D.g[1],M=D.g[2];var F=D.g[3],C=S+(F^k&(M^F))+x[0]+3614090360&4294967295;S=k+(C<<7&4294967295|C>>>25),C=F+(M^S&(k^M))+x[1]+3905402710&4294967295,F=S+(C<<12&4294967295|C>>>20),C=M+(k^F&(S^k))+x[2]+606105819&4294967295,M=F+(C<<17&4294967295|C>>>15),C=k+(S^M&(F^S))+x[3]+3250441966&4294967295,k=M+(C<<22&4294967295|C>>>10),C=S+(F^k&(M^F))+x[4]+4118548399&4294967295,S=k+(C<<7&4294967295|C>>>25),C=F+(M^S&(k^M))+x[5]+1200080426&4294967295,F=S+(C<<12&4294967295|C>>>20),C=M+(k^F&(S^k))+x[6]+2821735955&4294967295,M=F+(C<<17&4294967295|C>>>15),C=k+(S^M&(F^S))+x[7]+4249261313&4294967295,k=M+(C<<22&4294967295|C>>>10),C=S+(F^k&(M^F))+x[8]+1770035416&4294967295,S=k+(C<<7&4294967295|C>>>25),C=F+(M^S&(k^M))+x[9]+2336552879&4294967295,F=S+(C<<12&4294967295|C>>>20),C=M+(k^F&(S^k))+x[10]+4294925233&4294967295,M=F+(C<<17&4294967295|C>>>15),C=k+(S^M&(F^S))+x[11]+2304563134&4294967295,k=M+(C<<22&4294967295|C>>>10),C=S+(F^k&(M^F))+x[12]+1804603682&4294967295,S=k+(C<<7&4294967295|C>>>25),C=F+(M^S&(k^M))+x[13]+4254626195&4294967295,F=S+(C<<12&4294967295|C>>>20),C=M+(k^F&(S^k))+x[14]+2792965006&4294967295,M=F+(C<<17&4294967295|C>>>15),C=k+(S^M&(F^S))+x[15]+1236535329&4294967295,k=M+(C<<22&4294967295|C>>>10),C=S+(M^F&(k^M))+x[1]+4129170786&4294967295,S=k+(C<<5&4294967295|C>>>27),C=F+(k^M&(S^k))+x[6]+3225465664&4294967295,F=S+(C<<9&4294967295|C>>>23),C=M+(S^k&(F^S))+x[11]+643717713&4294967295,M=F+(C<<14&4294967295|C>>>18),C=k+(F^S&(M^F))+x[0]+3921069994&4294967295,k=M+(C<<20&4294967295|C>>>12),C=S+(M^F&(k^M))+x[5]+3593408605&4294967295,S=k+(C<<5&4294967295|C>>>27),C=F+(k^M&(S^k))+x[10]+38016083&4294967295,F=S+(C<<9&4294967295|C>>>23),C=M+(S^k&(F^S))+x[15]+3634488961&4294967295,M=F+(C<<14&4294967295|C>>>18),C=k+(F^S&(M^F))+x[4]+3889429448&4294967295,k=M+(C<<20&4294967295|C>>>12),C=S+(M^F&(k^M))+x[9]+568446438&4294967295,S=k+(C<<5&4294967295|C>>>27),C=F+(k^M&(S^k))+x[14]+3275163606&4294967295,F=S+(C<<9&4294967295|C>>>23),C=M+(S^k&(F^S))+x[3]+4107603335&4294967295,M=F+(C<<14&4294967295|C>>>18),C=k+(F^S&(M^F))+x[8]+1163531501&4294967295,k=M+(C<<20&4294967295|C>>>12),C=S+(M^F&(k^M))+x[13]+2850285829&4294967295,S=k+(C<<5&4294967295|C>>>27),C=F+(k^M&(S^k))+x[2]+4243563512&4294967295,F=S+(C<<9&4294967295|C>>>23),C=M+(S^k&(F^S))+x[7]+1735328473&4294967295,M=F+(C<<14&4294967295|C>>>18),C=k+(F^S&(M^F))+x[12]+2368359562&4294967295,k=M+(C<<20&4294967295|C>>>12),C=S+(k^M^F)+x[5]+4294588738&4294967295,S=k+(C<<4&4294967295|C>>>28),C=F+(S^k^M)+x[8]+2272392833&4294967295,F=S+(C<<11&4294967295|C>>>21),C=M+(F^S^k)+x[11]+1839030562&4294967295,M=F+(C<<16&4294967295|C>>>16),C=k+(M^F^S)+x[14]+4259657740&4294967295,k=M+(C<<23&4294967295|C>>>9),C=S+(k^M^F)+x[1]+2763975236&4294967295,S=k+(C<<4&4294967295|C>>>28),C=F+(S^k^M)+x[4]+1272893353&4294967295,F=S+(C<<11&4294967295|C>>>21),C=M+(F^S^k)+x[7]+4139469664&4294967295,M=F+(C<<16&4294967295|C>>>16),C=k+(M^F^S)+x[10]+3200236656&4294967295,k=M+(C<<23&4294967295|C>>>9),C=S+(k^M^F)+x[13]+681279174&4294967295,S=k+(C<<4&4294967295|C>>>28),C=F+(S^k^M)+x[0]+3936430074&4294967295,F=S+(C<<11&4294967295|C>>>21),C=M+(F^S^k)+x[3]+3572445317&4294967295,M=F+(C<<16&4294967295|C>>>16),C=k+(M^F^S)+x[6]+76029189&4294967295,k=M+(C<<23&4294967295|C>>>9),C=S+(k^M^F)+x[9]+3654602809&4294967295,S=k+(C<<4&4294967295|C>>>28),C=F+(S^k^M)+x[12]+3873151461&4294967295,F=S+(C<<11&4294967295|C>>>21),C=M+(F^S^k)+x[15]+530742520&4294967295,M=F+(C<<16&4294967295|C>>>16),C=k+(M^F^S)+x[2]+3299628645&4294967295,k=M+(C<<23&4294967295|C>>>9),C=S+(M^(k|~F))+x[0]+4096336452&4294967295,S=k+(C<<6&4294967295|C>>>26),C=F+(k^(S|~M))+x[7]+1126891415&4294967295,F=S+(C<<10&4294967295|C>>>22),C=M+(S^(F|~k))+x[14]+2878612391&4294967295,M=F+(C<<15&4294967295|C>>>17),C=k+(F^(M|~S))+x[5]+4237533241&4294967295,k=M+(C<<21&4294967295|C>>>11),C=S+(M^(k|~F))+x[12]+1700485571&4294967295,S=k+(C<<6&4294967295|C>>>26),C=F+(k^(S|~M))+x[3]+2399980690&4294967295,F=S+(C<<10&4294967295|C>>>22),C=M+(S^(F|~k))+x[10]+4293915773&4294967295,M=F+(C<<15&4294967295|C>>>17),C=k+(F^(M|~S))+x[1]+2240044497&4294967295,k=M+(C<<21&4294967295|C>>>11),C=S+(M^(k|~F))+x[8]+1873313359&4294967295,S=k+(C<<6&4294967295|C>>>26),C=F+(k^(S|~M))+x[15]+4264355552&4294967295,F=S+(C<<10&4294967295|C>>>22),C=M+(S^(F|~k))+x[6]+2734768916&4294967295,M=F+(C<<15&4294967295|C>>>17),C=k+(F^(M|~S))+x[13]+1309151649&4294967295,k=M+(C<<21&4294967295|C>>>11),C=S+(M^(k|~F))+x[4]+4149444226&4294967295,S=k+(C<<6&4294967295|C>>>26),C=F+(k^(S|~M))+x[11]+3174756917&4294967295,F=S+(C<<10&4294967295|C>>>22),C=M+(S^(F|~k))+x[2]+718787259&4294967295,M=F+(C<<15&4294967295|C>>>17),C=k+(F^(M|~S))+x[9]+3951481745&4294967295,D.g[0]=D.g[0]+S&4294967295,D.g[1]=D.g[1]+(M+(C<<21&4294967295|C>>>11))&4294967295,D.g[2]=D.g[2]+M&4294967295,D.g[3]=D.g[3]+F&4294967295}n.prototype.u=function(D,S){S===void 0&&(S=D.length);for(var k=S-this.blockSize,x=this.B,M=this.h,F=0;F<S;){if(M==0)for(;F<=k;)s(this,D,F),F+=this.blockSize;if(typeof D=="string"){for(;F<S;)if(x[M++]=D.charCodeAt(F++),M==this.blockSize){s(this,x),M=0;break}}else for(;F<S;)if(x[M++]=D[F++],M==this.blockSize){s(this,x),M=0;break}}this.h=M,this.o+=S},n.prototype.v=function(){var D=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);D[0]=128;for(var S=1;S<D.length-8;++S)D[S]=0;var k=8*this.o;for(S=D.length-8;S<D.length;++S)D[S]=k&255,k/=256;for(this.u(D),D=Array(16),S=k=0;4>S;++S)for(var x=0;32>x;x+=8)D[k++]=this.g[S]>>>x&255;return D};function a(D,S){var k=h;return Object.prototype.hasOwnProperty.call(k,D)?k[D]:k[D]=S(D)}function u(D,S){this.h=S;for(var k=[],x=!0,M=D.length-1;0<=M;M--){var F=D[M]|0;x&&F==S||(k[M]=F,x=!1)}this.g=k}var h={};function f(D){return-128<=D&&128>D?a(D,function(S){return new u([S|0],0>S?-1:0)}):new u([D|0],0>D?-1:0)}function m(D){if(isNaN(D)||!isFinite(D))return w;if(0>D)return L(m(-D));for(var S=[],k=1,x=0;D>=k;x++)S[x]=D/k|0,k*=4294967296;return new u(S,0)}function y(D,S){if(D.length==0)throw Error("number format error: empty string");if(S=S||10,2>S||36<S)throw Error("radix out of range: "+S);if(D.charAt(0)=="-")return L(y(D.substring(1),S));if(0<=D.indexOf("-"))throw Error('number format error: interior "-" character');for(var k=m(Math.pow(S,8)),x=w,M=0;M<D.length;M+=8){var F=Math.min(8,D.length-M),C=parseInt(D.substring(M,M+F),S);8>F?(F=m(Math.pow(S,F)),x=x.j(F).add(m(C))):(x=x.j(k),x=x.add(m(C)))}return x}var w=f(0),E=f(1),N=f(16777216);r=u.prototype,r.m=function(){if(U(this))return-L(this).m();for(var D=0,S=1,k=0;k<this.g.length;k++){var x=this.i(k);D+=(0<=x?x:4294967296+x)*S,S*=4294967296}return D},r.toString=function(D){if(D=D||10,2>D||36<D)throw Error("radix out of range: "+D);if(V(this))return"0";if(U(this))return"-"+L(this).toString(D);for(var S=m(Math.pow(D,6)),k=this,x="";;){var M=le(k,S).g;k=te(k,M.j(S));var F=((0<k.g.length?k.g[0]:k.h)>>>0).toString(D);if(k=M,V(k))return F+x;for(;6>F.length;)F="0"+F;x=F+x}},r.i=function(D){return 0>D?0:D<this.g.length?this.g[D]:this.h};function V(D){if(D.h!=0)return!1;for(var S=0;S<D.g.length;S++)if(D.g[S]!=0)return!1;return!0}function U(D){return D.h==-1}r.l=function(D){return D=te(this,D),U(D)?-1:V(D)?0:1};function L(D){for(var S=D.g.length,k=[],x=0;x<S;x++)k[x]=~D.g[x];return new u(k,~D.h).add(E)}r.abs=function(){return U(this)?L(this):this},r.add=function(D){for(var S=Math.max(this.g.length,D.g.length),k=[],x=0,M=0;M<=S;M++){var F=x+(this.i(M)&65535)+(D.i(M)&65535),C=(F>>>16)+(this.i(M)>>>16)+(D.i(M)>>>16);x=C>>>16,F&=65535,C&=65535,k[M]=C<<16|F}return new u(k,k[k.length-1]&-2147483648?-1:0)};function te(D,S){return D.add(L(S))}r.j=function(D){if(V(this)||V(D))return w;if(U(this))return U(D)?L(this).j(L(D)):L(L(this).j(D));if(U(D))return L(this.j(L(D)));if(0>this.l(N)&&0>D.l(N))return m(this.m()*D.m());for(var S=this.g.length+D.g.length,k=[],x=0;x<2*S;x++)k[x]=0;for(x=0;x<this.g.length;x++)for(var M=0;M<D.g.length;M++){var F=this.i(x)>>>16,C=this.i(x)&65535,nt=D.i(M)>>>16,Me=D.i(M)&65535;k[2*x+2*M]+=C*Me,Q(k,2*x+2*M),k[2*x+2*M+1]+=F*Me,Q(k,2*x+2*M+1),k[2*x+2*M+1]+=C*nt,Q(k,2*x+2*M+1),k[2*x+2*M+2]+=F*nt,Q(k,2*x+2*M+2)}for(x=0;x<S;x++)k[x]=k[2*x+1]<<16|k[2*x];for(x=S;x<2*S;x++)k[x]=0;return new u(k,0)};function Q(D,S){for(;(D[S]&65535)!=D[S];)D[S+1]+=D[S]>>>16,D[S]&=65535,S++}function Y(D,S){this.g=D,this.h=S}function le(D,S){if(V(S))throw Error("division by zero");if(V(D))return new Y(w,w);if(U(D))return S=le(L(D),S),new Y(L(S.g),L(S.h));if(U(S))return S=le(D,L(S)),new Y(L(S.g),S.h);if(30<D.g.length){if(U(D)||U(S))throw Error("slowDivide_ only works with positive integers.");for(var k=E,x=S;0>=x.l(D);)k=ce(k),x=ce(x);var M=ye(k,1),F=ye(x,1);for(x=ye(x,2),k=ye(k,2);!V(x);){var C=F.add(x);0>=C.l(D)&&(M=M.add(k),F=C),x=ye(x,1),k=ye(k,1)}return S=te(D,M.j(S)),new Y(M,S)}for(M=w;0<=D.l(S);){for(k=Math.max(1,Math.floor(D.m()/S.m())),x=Math.ceil(Math.log(k)/Math.LN2),x=48>=x?1:Math.pow(2,x-48),F=m(k),C=F.j(S);U(C)||0<C.l(D);)k-=x,F=m(k),C=F.j(S);V(F)&&(F=E),M=M.add(F),D=te(D,C)}return new Y(M,D)}r.A=function(D){return le(this,D).h},r.and=function(D){for(var S=Math.max(this.g.length,D.g.length),k=[],x=0;x<S;x++)k[x]=this.i(x)&D.i(x);return new u(k,this.h&D.h)},r.or=function(D){for(var S=Math.max(this.g.length,D.g.length),k=[],x=0;x<S;x++)k[x]=this.i(x)|D.i(x);return new u(k,this.h|D.h)},r.xor=function(D){for(var S=Math.max(this.g.length,D.g.length),k=[],x=0;x<S;x++)k[x]=this.i(x)^D.i(x);return new u(k,this.h^D.h)};function ce(D){for(var S=D.g.length+1,k=[],x=0;x<S;x++)k[x]=D.i(x)<<1|D.i(x-1)>>>31;return new u(k,D.h)}function ye(D,S){var k=S>>5;S%=32;for(var x=D.g.length-k,M=[],F=0;F<x;F++)M[F]=0<S?D.i(F+k)>>>S|D.i(F+k+1)<<32-S:D.i(F+k);return new u(M,D.h)}n.prototype.digest=n.prototype.v,n.prototype.reset=n.prototype.s,n.prototype.update=n.prototype.u,wS=n,u.prototype.add=u.prototype.add,u.prototype.multiply=u.prototype.j,u.prototype.modulo=u.prototype.A,u.prototype.compare=u.prototype.l,u.prototype.toNumber=u.prototype.m,u.prototype.toString=u.prototype.toString,u.prototype.getBits=u.prototype.i,u.fromNumber=m,u.fromString=y,ps=u}).apply(typeof yI<"u"?yI:typeof self<"u"?self:typeof window<"u"?window:{});var wd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var IS,Gu,ES,bd,ug,TS,SS,AS;(function(){var r,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(c,g,v){return c==Array.prototype||c==Object.prototype||(c[g]=v.value),c};function t(c){c=[typeof globalThis=="object"&&globalThis,c,typeof window=="object"&&window,typeof self=="object"&&self,typeof wd=="object"&&wd];for(var g=0;g<c.length;++g){var v=c[g];if(v&&v.Math==Math)return v}throw Error("Cannot find global object")}var n=t(this);function s(c,g){if(g)e:{var v=n;c=c.split(".");for(var T=0;T<c.length-1;T++){var B=c[T];if(!(B in v))break e;v=v[B]}c=c[c.length-1],T=v[c],g=g(T),g!=T&&g!=null&&e(v,c,{configurable:!0,writable:!0,value:g})}}function a(c,g){c instanceof String&&(c+="");var v=0,T=!1,B={next:function(){if(!T&&v<c.length){var G=v++;return{value:g(G,c[G]),done:!1}}return T=!0,{done:!0,value:void 0}}};return B[Symbol.iterator]=function(){return B},B}s("Array.prototype.values",function(c){return c||function(){return a(this,function(g,v){return v})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var u=u||{},h=this||self;function f(c){var g=typeof c;return g=g!="object"?g:c?Array.isArray(c)?"array":g:"null",g=="array"||g=="object"&&typeof c.length=="number"}function m(c){var g=typeof c;return g=="object"&&c!=null||g=="function"}function y(c,g,v){return c.call.apply(c.bind,arguments)}function w(c,g,v){if(!c)throw Error();if(2<arguments.length){var T=Array.prototype.slice.call(arguments,2);return function(){var B=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(B,T),c.apply(g,B)}}return function(){return c.apply(g,arguments)}}function E(c,g,v){return E=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?y:w,E.apply(null,arguments)}function N(c,g){var v=Array.prototype.slice.call(arguments,1);return function(){var T=v.slice();return T.push.apply(T,arguments),c.apply(this,T)}}function V(c,g){function v(){}v.prototype=g.prototype,c.aa=g.prototype,c.prototype=new v,c.prototype.constructor=c,c.Qb=function(T,B,G){for(var oe=Array(arguments.length-2),He=2;He<arguments.length;He++)oe[He-2]=arguments[He];return g.prototype[B].apply(T,oe)}}function U(c){const g=c.length;if(0<g){const v=Array(g);for(let T=0;T<g;T++)v[T]=c[T];return v}return[]}function L(c,g){for(let v=1;v<arguments.length;v++){const T=arguments[v];if(f(T)){const B=c.length||0,G=T.length||0;c.length=B+G;for(let oe=0;oe<G;oe++)c[B+oe]=T[oe]}else c.push(T)}}class te{constructor(g,v){this.i=g,this.j=v,this.h=0,this.g=null}get(){let g;return 0<this.h?(this.h--,g=this.g,this.g=g.next,g.next=null):g=this.i(),g}}function Q(c){return/^[\s\xa0]*$/.test(c)}function Y(){var c=h.navigator;return c&&(c=c.userAgent)?c:""}function le(c){return le[" "](c),c}le[" "]=function(){};var ce=Y().indexOf("Gecko")!=-1&&!(Y().toLowerCase().indexOf("webkit")!=-1&&Y().indexOf("Edge")==-1)&&!(Y().indexOf("Trident")!=-1||Y().indexOf("MSIE")!=-1)&&Y().indexOf("Edge")==-1;function ye(c,g,v){for(const T in c)g.call(v,c[T],T,c)}function D(c,g){for(const v in c)g.call(void 0,c[v],v,c)}function S(c){const g={};for(const v in c)g[v]=c[v];return g}const k="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function x(c,g){let v,T;for(let B=1;B<arguments.length;B++){T=arguments[B];for(v in T)c[v]=T[v];for(let G=0;G<k.length;G++)v=k[G],Object.prototype.hasOwnProperty.call(T,v)&&(c[v]=T[v])}}function M(c){var g=1;c=c.split(":");const v=[];for(;0<g&&c.length;)v.push(c.shift()),g--;return c.length&&v.push(c.join(":")),v}function F(c){h.setTimeout(()=>{throw c},0)}function C(){var c=se;let g=null;return c.g&&(g=c.g,c.g=c.g.next,c.g||(c.h=null),g.next=null),g}class nt{constructor(){this.h=this.g=null}add(g,v){const T=Me.get();T.set(g,v),this.h?this.h.next=T:this.g=T,this.h=T}}var Me=new te(()=>new ot,c=>c.reset());class ot{constructor(){this.next=this.g=this.h=null}set(g,v){this.h=g,this.g=v,this.next=null}reset(){this.next=this.g=this.h=null}}let pe,K=!1,se=new nt,R=()=>{const c=h.Promise.resolve(void 0);pe=()=>{c.then(H)}};var H=()=>{for(var c;c=C();){try{c.h.call(c.g)}catch(v){F(v)}var g=Me;g.j(c),100>g.h&&(g.h++,c.next=g.g,g.g=c)}K=!1};function ue(){this.s=this.s,this.C=this.C}ue.prototype.s=!1,ue.prototype.ma=function(){this.s||(this.s=!0,this.N())},ue.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function Ee(c,g){this.type=c,this.g=this.target=g,this.defaultPrevented=!1}Ee.prototype.h=function(){this.defaultPrevented=!0};var ke=function(){if(!h.addEventListener||!Object.defineProperty)return!1;var c=!1,g=Object.defineProperty({},"passive",{get:function(){c=!0}});try{const v=()=>{};h.addEventListener("test",v,g),h.removeEventListener("test",v,g)}catch{}return c}();function Le(c,g){if(Ee.call(this,c?c.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,c){var v=this.type=c.type,T=c.changedTouches&&c.changedTouches.length?c.changedTouches[0]:null;if(this.target=c.target||c.srcElement,this.g=g,g=c.relatedTarget){if(ce){e:{try{le(g.nodeName);var B=!0;break e}catch{}B=!1}B||(g=null)}}else v=="mouseover"?g=c.fromElement:v=="mouseout"&&(g=c.toElement);this.relatedTarget=g,T?(this.clientX=T.clientX!==void 0?T.clientX:T.pageX,this.clientY=T.clientY!==void 0?T.clientY:T.pageY,this.screenX=T.screenX||0,this.screenY=T.screenY||0):(this.clientX=c.clientX!==void 0?c.clientX:c.pageX,this.clientY=c.clientY!==void 0?c.clientY:c.pageY,this.screenX=c.screenX||0,this.screenY=c.screenY||0),this.button=c.button,this.key=c.key||"",this.ctrlKey=c.ctrlKey,this.altKey=c.altKey,this.shiftKey=c.shiftKey,this.metaKey=c.metaKey,this.pointerId=c.pointerId||0,this.pointerType=typeof c.pointerType=="string"?c.pointerType:xe[c.pointerType]||"",this.state=c.state,this.i=c,c.defaultPrevented&&Le.aa.h.call(this)}}V(Le,Ee);var xe={2:"touch",3:"pen",4:"mouse"};Le.prototype.h=function(){Le.aa.h.call(this);var c=this.i;c.preventDefault?c.preventDefault():c.returnValue=!1};var Fe="closure_listenable_"+(1e6*Math.random()|0),Ue=0;function Ut(c,g,v,T,B){this.listener=c,this.proxy=null,this.src=g,this.type=v,this.capture=!!T,this.ha=B,this.key=++Ue,this.da=this.fa=!1}function xi(c){c.da=!0,c.listener=null,c.proxy=null,c.src=null,c.ha=null}function ir(c){this.src=c,this.g={},this.h=0}ir.prototype.add=function(c,g,v,T,B){var G=c.toString();c=this.g[G],c||(c=this.g[G]=[],this.h++);var oe=bi(c,g,T,B);return-1<oe?(g=c[oe],v||(g.fa=!1)):(g=new Ut(g,this.src,G,!!T,B),g.fa=v,c.push(g)),g};function at(c,g){var v=g.type;if(v in c.g){var T=c.g[v],B=Array.prototype.indexOf.call(T,g,void 0),G;(G=0<=B)&&Array.prototype.splice.call(T,B,1),G&&(xi(g),c.g[v].length==0&&(delete c.g[v],c.h--))}}function bi(c,g,v,T){for(var B=0;B<c.length;++B){var G=c[B];if(!G.da&&G.listener==g&&G.capture==!!v&&G.ha==T)return B}return-1}var Ls="closure_lm_"+(1e6*Math.random()|0),Go={};function Ul(c,g,v,T,B){if(Array.isArray(g)){for(var G=0;G<g.length;G++)Ul(c,g[G],v,T,B);return null}return v=zl(v),c&&c[Fe]?c.K(g,v,m(T)?!!T.capture:!1,B):jl(c,g,v,!1,T,B)}function jl(c,g,v,T,B,G){if(!g)throw Error("Invalid event type");var oe=m(B)?!!B.capture:!!B,He=Ko(c);if(He||(c[Ls]=He=new ir(c)),v=He.add(g,v,T,oe,G),v.proxy)return v;if(T=ih(),v.proxy=T,T.src=c,T.listener=v,c.addEventListener)ke||(B=oe),B===void 0&&(B=!1),c.addEventListener(g.toString(),T,B);else if(c.attachEvent)c.attachEvent(ti(g.toString()),T);else if(c.addListener&&c.removeListener)c.addListener(T);else throw Error("addEventListener and attachEvent are unavailable.");return v}function ih(){function c(v){return g.call(c.src,c.listener,v)}const g=Bl;return c}function Ho(c,g,v,T,B){if(Array.isArray(g))for(var G=0;G<g.length;G++)Ho(c,g[G],v,T,B);else T=m(T)?!!T.capture:!!T,v=zl(v),c&&c[Fe]?(c=c.i,g=String(g).toString(),g in c.g&&(G=c.g[g],v=bi(G,v,T,B),-1<v&&(xi(G[v]),Array.prototype.splice.call(G,v,1),G.length==0&&(delete c.g[g],c.h--)))):c&&(c=Ko(c))&&(g=c.g[g.toString()],c=-1,g&&(c=bi(g,v,T,B)),(v=-1<c?g[c]:null)&&ei(v))}function ei(c){if(typeof c!="number"&&c&&!c.da){var g=c.src;if(g&&g[Fe])at(g.i,c);else{var v=c.type,T=c.proxy;g.removeEventListener?g.removeEventListener(v,T,c.capture):g.detachEvent?g.detachEvent(ti(v),T):g.addListener&&g.removeListener&&g.removeListener(T),(v=Ko(g))?(at(v,c),v.h==0&&(v.src=null,g[Ls]=null)):xi(c)}}}function ti(c){return c in Go?Go[c]:Go[c]="on"+c}function Bl(c,g){if(c.da)c=!0;else{g=new Le(g,this);var v=c.listener,T=c.ha||c.src;c.fa&&ei(c),c=v.call(T,g)}return c}function Ko(c){return c=c[Ls],c instanceof ir?c:null}var Qo="__closure_events_fn_"+(1e9*Math.random()>>>0);function zl(c){return typeof c=="function"?c:(c[Qo]||(c[Qo]=function(g){return c.handleEvent(g)}),c[Qo])}function bt(){ue.call(this),this.i=new ir(this),this.M=this,this.F=null}V(bt,ue),bt.prototype[Fe]=!0,bt.prototype.removeEventListener=function(c,g,v,T){Ho(this,c,g,v,T)};function Dt(c,g){var v,T=c.F;if(T)for(v=[];T;T=T.F)v.push(T);if(c=c.M,T=g.type||g,typeof g=="string")g=new Ee(g,c);else if(g instanceof Ee)g.target=g.target||c;else{var B=g;g=new Ee(T,c),x(g,B)}if(B=!0,v)for(var G=v.length-1;0<=G;G--){var oe=g.g=v[G];B=ni(oe,T,!0,g)&&B}if(oe=g.g=c,B=ni(oe,T,!0,g)&&B,B=ni(oe,T,!1,g)&&B,v)for(G=0;G<v.length;G++)oe=g.g=v[G],B=ni(oe,T,!1,g)&&B}bt.prototype.N=function(){if(bt.aa.N.call(this),this.i){var c=this.i,g;for(g in c.g){for(var v=c.g[g],T=0;T<v.length;T++)xi(v[T]);delete c.g[g],c.h--}}this.F=null},bt.prototype.K=function(c,g,v,T){return this.i.add(String(c),g,!1,v,T)},bt.prototype.L=function(c,g,v,T){return this.i.add(String(c),g,!0,v,T)};function ni(c,g,v,T){if(g=c.i.g[String(g)],!g)return!0;g=g.concat();for(var B=!0,G=0;G<g.length;++G){var oe=g[G];if(oe&&!oe.da&&oe.capture==v){var He=oe.listener,Vt=oe.ha||oe.src;oe.fa&&at(c.i,oe),B=He.call(Vt,T)!==!1&&B}}return B&&!T.defaultPrevented}function ql(c,g,v){if(typeof c=="function")v&&(c=E(c,v));else if(c&&typeof c.handleEvent=="function")c=E(c.handleEvent,c);else throw Error("Invalid listener argument");return 2147483647<Number(g)?-1:h.setTimeout(c,g||0)}function Di(c){c.g=ql(()=>{c.g=null,c.i&&(c.i=!1,Di(c))},c.l);const g=c.h;c.h=null,c.m.apply(null,g)}class Fs extends ue{constructor(g,v){super(),this.m=g,this.l=v,this.h=null,this.i=!1,this.g=null}j(g){this.h=arguments,this.g?this.i=!0:Di(this)}N(){super.N(),this.g&&(h.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Us(c){ue.call(this),this.h=c,this.g={}}V(Us,ue);var $l=[];function Wl(c){ye(c.g,function(g,v){this.g.hasOwnProperty(v)&&ei(g)},c),c.g={}}Us.prototype.N=function(){Us.aa.N.call(this),Wl(this)},Us.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Gl=h.JSON.stringify,Hl=h.JSON.parse,Kl=class{stringify(c){return h.JSON.stringify(c,void 0)}parse(c){return h.JSON.parse(c,void 0)}};function js(){}js.prototype.h=null;function Jo(c){return c.h||(c.h=c.i())}function Yo(){}var Wn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Pr(){Ee.call(this,"d")}V(Pr,Ee);function Xo(){Ee.call(this,"c")}V(Xo,Ee);var Rr={},Ql=null;function Bs(){return Ql=Ql||new bt}Rr.La="serverreachability";function Jl(c){Ee.call(this,Rr.La,c)}V(Jl,Ee);function ri(c){const g=Bs();Dt(g,new Jl(g))}Rr.STAT_EVENT="statevent";function Yl(c,g){Ee.call(this,Rr.STAT_EVENT,c),this.stat=g}V(Yl,Ee);function Et(c){const g=Bs();Dt(g,new Yl(g,c))}Rr.Ma="timingevent";function Zo(c,g){Ee.call(this,Rr.Ma,c),this.size=g}V(Zo,Ee);function sr(c,g){if(typeof c!="function")throw Error("Fn must not be null and must be a function");return h.setTimeout(function(){c()},g)}function zs(){this.g=!0}zs.prototype.xa=function(){this.g=!1};function qs(c,g,v,T,B,G){c.info(function(){if(c.g)if(G)for(var oe="",He=G.split("&"),Vt=0;Vt<He.length;Vt++){var Be=He[Vt].split("=");if(1<Be.length){var jt=Be[0];Be=Be[1];var Rt=jt.split("_");oe=2<=Rt.length&&Rt[1]=="type"?oe+(jt+"="+Be+"&"):oe+(jt+"=redacted&")}}else oe=null;else oe=G;return"XMLHTTP REQ ("+T+") [attempt "+B+"]: "+g+`
`+v+`
`+oe})}function ea(c,g,v,T,B,G,oe){c.info(function(){return"XMLHTTP RESP ("+T+") [ attempt "+B+"]: "+g+`
`+v+`
`+G+" "+oe})}function or(c,g,v,T){c.info(function(){return"XMLHTTP TEXT ("+g+"): "+tp(c,v)+(T?" "+T:"")})}function Xl(c,g){c.info(function(){return"TIMEOUT: "+g})}zs.prototype.info=function(){};function tp(c,g){if(!c.g)return g;if(!g)return null;try{var v=JSON.parse(g);if(v){for(c=0;c<v.length;c++)if(Array.isArray(v[c])){var T=v[c];if(!(2>T.length)){var B=T[1];if(Array.isArray(B)&&!(1>B.length)){var G=B[0];if(G!="noop"&&G!="stop"&&G!="close")for(var oe=1;oe<B.length;oe++)B[oe]=""}}}}return Gl(v)}catch{return g}}var ta={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},sh={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ar;function $s(){}V($s,js),$s.prototype.g=function(){return new XMLHttpRequest},$s.prototype.i=function(){return{}},ar=new $s;function lr(c,g,v,T){this.j=c,this.i=g,this.l=v,this.R=T||1,this.U=new Us(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new oh}function oh(){this.i=null,this.g="",this.h=!1}var Zl={},na={};function ra(c,g,v){c.L=1,c.v=Fi(Dn(g)),c.m=v,c.P=!0,eu(c,null)}function eu(c,g){c.F=Date.now(),Xe(c),c.A=Dn(c.v);var v=c.A,T=c.R;Array.isArray(T)||(T=[String(T)]),ji(v.i,"t",T),c.C=0,v=c.j.J,c.h=new oh,c.g=Sh(c.j,v?g:null,!c.m),0<c.O&&(c.M=new Fs(E(c.Y,c,c.g),c.O)),g=c.U,v=c.g,T=c.ca;var B="readystatechange";Array.isArray(B)||(B&&($l[0]=B.toString()),B=$l);for(var G=0;G<B.length;G++){var oe=Ul(v,B[G],T||g.handleEvent,!1,g.h||g);if(!oe)break;g.g[oe.key]=oe}g=c.H?S(c.H):{},c.m?(c.u||(c.u="POST"),g["Content-Type"]="application/x-www-form-urlencoded",c.g.ea(c.A,c.u,c.m,g)):(c.u="GET",c.g.ea(c.A,c.u,null,g)),ri(),qs(c.i,c.u,c.A,c.l,c.R,c.m)}lr.prototype.ca=function(c){c=c.target;const g=this.M;g&&In(c)==3?g.j():this.Y(c)},lr.prototype.Y=function(c){try{if(c==this.g)e:{const Rt=In(this.g);var g=this.g.Ba();const Kn=this.g.Z();if(!(3>Rt)&&(Rt!=3||this.g&&(this.h.h||this.g.oa()||ou(this.g)))){this.J||Rt!=4||g==7||(g==8||0>=Kn?ri(3):ri(2)),Ws(this);var v=this.g.Z();this.X=v;t:if(ah(this)){var T=ou(this.g);c="";var B=T.length,G=In(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Gn(this),Vi(this);var oe="";break t}this.h.i=new h.TextDecoder}for(g=0;g<B;g++)this.h.h=!0,c+=this.h.i.decode(T[g],{stream:!(G&&g==B-1)});T.length=0,this.h.g+=c,this.C=0,oe=this.h.g}else oe=this.g.oa();if(this.o=v==200,ea(this.i,this.u,this.A,this.l,this.R,Rt,v),this.o){if(this.T&&!this.K){t:{if(this.g){var He,Vt=this.g;if((He=Vt.g?Vt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!Q(He)){var Be=He;break t}}Be=null}if(v=Be)or(this.i,this.l,v,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,tu(this,v);else{this.o=!1,this.s=3,Et(12),Gn(this),Vi(this);break e}}if(this.P){v=!0;let On;for(;!this.J&&this.C<oe.length;)if(On=np(this,oe),On==na){Rt==4&&(this.s=4,Et(14),v=!1),or(this.i,this.l,null,"[Incomplete Response]");break}else if(On==Zl){this.s=4,Et(15),or(this.i,this.l,oe,"[Invalid Chunk]"),v=!1;break}else or(this.i,this.l,On,null),tu(this,On);if(ah(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Rt!=4||oe.length!=0||this.h.h||(this.s=1,Et(16),v=!1),this.o=this.o&&v,!v)or(this.i,this.l,oe,"[Invalid Chunked Response]"),Gn(this),Vi(this);else if(0<oe.length&&!this.W){this.W=!0;var jt=this.j;jt.g==this&&jt.ba&&!jt.M&&(jt.j.info("Great, no buffering proxy detected. Bytes received: "+oe.length),lu(jt),jt.M=!0,Et(11))}}else or(this.i,this.l,oe,null),tu(this,oe);Rt==4&&Gn(this),this.o&&!this.J&&(Rt==4?pa(this.j,this):(this.o=!1,Xe(this)))}else ua(this.g),v==400&&0<oe.indexOf("Unknown SID")?(this.s=3,Et(12)):(this.s=0,Et(13)),Gn(this),Vi(this)}}}catch{}finally{}};function ah(c){return c.g?c.u=="GET"&&c.L!=2&&c.j.Ca:!1}function np(c,g){var v=c.C,T=g.indexOf(`
`,v);return T==-1?na:(v=Number(g.substring(v,T)),isNaN(v)?Zl:(T+=1,T+v>g.length?na:(g=g.slice(T,T+v),c.C=T+v,g)))}lr.prototype.cancel=function(){this.J=!0,Gn(this)};function Xe(c){c.S=Date.now()+c.I,lh(c,c.I)}function lh(c,g){if(c.B!=null)throw Error("WatchDog timer not null");c.B=sr(E(c.ba,c),g)}function Ws(c){c.B&&(h.clearTimeout(c.B),c.B=null)}lr.prototype.ba=function(){this.B=null;const c=Date.now();0<=c-this.S?(Xl(this.i,this.A),this.L!=2&&(ri(),Et(17)),Gn(this),this.s=2,Vi(this)):lh(this,this.S-c)};function Vi(c){c.j.G==0||c.J||pa(c.j,c)}function Gn(c){Ws(c);var g=c.M;g&&typeof g.ma=="function"&&g.ma(),c.M=null,Wl(c.U),c.g&&(g=c.g,c.g=null,g.abort(),g.ma())}function tu(c,g){try{var v=c.j;if(v.G!=0&&(v.g==c||hn(v.h,c))){if(!c.K&&hn(v.h,c)&&v.G==3){try{var T=v.Da.g.parse(g)}catch{T=null}if(Array.isArray(T)&&T.length==3){var B=T;if(B[0]==0){e:if(!v.u){if(v.g)if(v.g.F+3e3<c.F)fa(v),fr(v);else break e;da(v),Et(18)}}else v.za=B[1],0<v.za-v.T&&37500>B[2]&&v.F&&v.v==0&&!v.C&&(v.C=sr(E(v.Za,v),6e3));if(1>=ch(v.h)&&v.ca){try{v.ca()}catch{}v.ca=void 0}}else li(v,11)}else if((c.K||v.g==c)&&fa(v),!Q(g))for(B=v.Da.g.parse(g),g=0;g<B.length;g++){let Be=B[g];if(v.T=Be[0],Be=Be[1],v.G==2)if(Be[0]=="c"){v.K=Be[1],v.ia=Be[2];const jt=Be[3];jt!=null&&(v.la=jt,v.j.info("VER="+v.la));const Rt=Be[4];Rt!=null&&(v.Aa=Rt,v.j.info("SVER="+v.Aa));const Kn=Be[5];Kn!=null&&typeof Kn=="number"&&0<Kn&&(T=1.5*Kn,v.L=T,v.j.info("backChannelRequestTimeoutMs_="+T)),T=v;const On=c.g;if(On){const Xs=On.g?On.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Xs){var G=T.h;G.g||Xs.indexOf("spdy")==-1&&Xs.indexOf("quic")==-1&&Xs.indexOf("h2")==-1||(G.j=G.l,G.g=new Set,G.h&&(nu(G,G.h),G.h=null))}if(T.D){const ga=On.g?On.g.getResponseHeader("X-HTTP-Session-Id"):null;ga&&(T.ya=ga,Je(T.I,T.D,ga))}}v.G=3,v.l&&v.l.ua(),v.ba&&(v.R=Date.now()-c.F,v.j.info("Handshake RTT: "+v.R+"ms")),T=v;var oe=c;if(T.qa=Th(T,T.J?T.ia:null,T.W),oe.K){hh(T.h,oe);var He=oe,Vt=T.L;Vt&&(He.I=Vt),He.B&&(Ws(He),Xe(He)),T.g=oe}else Ys(T);0<v.i.length&&xr(v)}else Be[0]!="stop"&&Be[0]!="close"||li(v,7);else v.G==3&&(Be[0]=="stop"||Be[0]=="close"?Be[0]=="stop"?li(v,7):Kt(v):Be[0]!="noop"&&v.l&&v.l.ta(Be),v.v=0)}}ri(4)}catch{}}var uh=class{constructor(c,g){this.g=c,this.map=g}};function Gs(c){this.l=c||10,h.PerformanceNavigationTiming?(c=h.performance.getEntriesByType("navigation"),c=0<c.length&&(c[0].nextHopProtocol=="hq"||c[0].nextHopProtocol=="h2")):c=!!(h.chrome&&h.chrome.loadTimes&&h.chrome.loadTimes()&&h.chrome.loadTimes().wasFetchedViaSpdy),this.j=c?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function bn(c){return c.h?!0:c.g?c.g.size>=c.j:!1}function ch(c){return c.h?1:c.g?c.g.size:0}function hn(c,g){return c.h?c.h==g:c.g?c.g.has(g):!1}function nu(c,g){c.g?c.g.add(g):c.h=g}function hh(c,g){c.h&&c.h==g?c.h=null:c.g&&c.g.has(g)&&c.g.delete(g)}Gs.prototype.cancel=function(){if(this.i=dh(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const c of this.g.values())c.cancel();this.g.clear()}};function dh(c){if(c.h!=null)return c.i.concat(c.h.D);if(c.g!=null&&c.g.size!==0){let g=c.i;for(const v of c.g.values())g=g.concat(v.D);return g}return U(c.i)}function ia(c){if(c.V&&typeof c.V=="function")return c.V();if(typeof Map<"u"&&c instanceof Map||typeof Set<"u"&&c instanceof Set)return Array.from(c.values());if(typeof c=="string")return c.split("");if(f(c)){for(var g=[],v=c.length,T=0;T<v;T++)g.push(c[T]);return g}g=[],v=0;for(T in c)g[v++]=c[T];return g}function sa(c){if(c.na&&typeof c.na=="function")return c.na();if(!c.V||typeof c.V!="function"){if(typeof Map<"u"&&c instanceof Map)return Array.from(c.keys());if(!(typeof Set<"u"&&c instanceof Set)){if(f(c)||typeof c=="string"){var g=[];c=c.length;for(var v=0;v<c;v++)g.push(v);return g}g=[],v=0;for(const T in c)g[v++]=T;return g}}}function Oi(c,g){if(c.forEach&&typeof c.forEach=="function")c.forEach(g,void 0);else if(f(c)||typeof c=="string")Array.prototype.forEach.call(c,g,void 0);else for(var v=sa(c),T=ia(c),B=T.length,G=0;G<B;G++)g.call(void 0,T[G],v&&v[G],c)}var Hs=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function rp(c,g){if(c){c=c.split("&");for(var v=0;v<c.length;v++){var T=c[v].indexOf("="),B=null;if(0<=T){var G=c[v].substring(0,T);B=c[v].substring(T+1)}else G=c[v];g(G,B?decodeURIComponent(B.replace(/\+/g," ")):"")}}}function ii(c){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,c instanceof ii){this.h=c.h,Ks(this,c.j),this.o=c.o,this.g=c.g,Mi(this,c.s),this.l=c.l;var g=c.i,v=new Cr;v.i=g.i,g.g&&(v.g=new Map(g.g),v.h=g.h),Li(this,v),this.m=c.m}else c&&(g=String(c).match(Hs))?(this.h=!1,Ks(this,g[1]||"",!0),this.o=je(g[2]||""),this.g=je(g[3]||"",!0),Mi(this,g[4]),this.l=je(g[5]||"",!0),Li(this,g[6]||"",!0),this.m=je(g[7]||"")):(this.h=!1,this.i=new Cr(null,this.h))}ii.prototype.toString=function(){var c=[],g=this.j;g&&c.push(Ui(g,oa,!0),":");var v=this.g;return(v||g=="file")&&(c.push("//"),(g=this.o)&&c.push(Ui(g,oa,!0),"@"),c.push(encodeURIComponent(String(v)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),v=this.s,v!=null&&c.push(":",String(v))),(v=this.l)&&(this.g&&v.charAt(0)!="/"&&c.push("/"),c.push(Ui(v,v.charAt(0)=="/"?mh:ph,!0))),(v=this.i.toString())&&c.push("?",v),(v=this.m)&&c.push("#",Ui(v,ru)),c.join("")};function Dn(c){return new ii(c)}function Ks(c,g,v){c.j=v?je(g,!0):g,c.j&&(c.j=c.j.replace(/:$/,""))}function Mi(c,g){if(g){if(g=Number(g),isNaN(g)||0>g)throw Error("Bad port number "+g);c.s=g}else c.s=null}function Li(c,g,v){g instanceof Cr?(c.i=g,kr(c.i,c.h)):(v||(g=Ui(g,gh)),c.i=new Cr(g,c.h))}function Je(c,g,v){c.i.set(g,v)}function Fi(c){return Je(c,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),c}function je(c,g){return c?g?decodeURI(c.replace(/%25/g,"%2525")):decodeURIComponent(c):""}function Ui(c,g,v){return typeof c=="string"?(c=encodeURI(c).replace(g,fh),v&&(c=c.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),c):null}function fh(c){return c=c.charCodeAt(0),"%"+(c>>4&15).toString(16)+(c&15).toString(16)}var oa=/[#\/\?@]/g,ph=/[#\?:]/g,mh=/[#\?]/g,gh=/[#\?@]/g,ru=/#/g;function Cr(c,g){this.h=this.g=null,this.i=c||null,this.j=!!g}function Ht(c){c.g||(c.g=new Map,c.h=0,c.i&&rp(c.i,function(g,v){c.add(decodeURIComponent(g.replace(/\+/g," ")),v)}))}r=Cr.prototype,r.add=function(c,g){Ht(this),this.i=null,c=Hn(this,c);var v=this.g.get(c);return v||this.g.set(c,v=[]),v.push(g),this.h+=1,this};function ur(c,g){Ht(c),g=Hn(c,g),c.g.has(g)&&(c.i=null,c.h-=c.g.get(g).length,c.g.delete(g))}function cr(c,g){return Ht(c),g=Hn(c,g),c.g.has(g)}r.forEach=function(c,g){Ht(this),this.g.forEach(function(v,T){v.forEach(function(B){c.call(g,B,T,this)},this)},this)},r.na=function(){Ht(this);const c=Array.from(this.g.values()),g=Array.from(this.g.keys()),v=[];for(let T=0;T<g.length;T++){const B=c[T];for(let G=0;G<B.length;G++)v.push(g[T])}return v},r.V=function(c){Ht(this);let g=[];if(typeof c=="string")cr(this,c)&&(g=g.concat(this.g.get(Hn(this,c))));else{c=Array.from(this.g.values());for(let v=0;v<c.length;v++)g=g.concat(c[v])}return g},r.set=function(c,g){return Ht(this),this.i=null,c=Hn(this,c),cr(this,c)&&(this.h-=this.g.get(c).length),this.g.set(c,[g]),this.h+=1,this},r.get=function(c,g){return c?(c=this.V(c),0<c.length?String(c[0]):g):g};function ji(c,g,v){ur(c,g),0<v.length&&(c.i=null,c.g.set(Hn(c,g),U(v)),c.h+=v.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";const c=[],g=Array.from(this.g.keys());for(var v=0;v<g.length;v++){var T=g[v];const G=encodeURIComponent(String(T)),oe=this.V(T);for(T=0;T<oe.length;T++){var B=G;oe[T]!==""&&(B+="="+encodeURIComponent(String(oe[T]))),c.push(B)}}return this.i=c.join("&")};function Hn(c,g){return g=String(g),c.j&&(g=g.toLowerCase()),g}function kr(c,g){g&&!c.j&&(Ht(c),c.i=null,c.g.forEach(function(v,T){var B=T.toLowerCase();T!=B&&(ur(this,T),ji(this,B,v))},c)),c.j=g}function ip(c,g){const v=new zs;if(h.Image){const T=new Image;T.onload=N(wn,v,"TestLoadImage: loaded",!0,g,T),T.onerror=N(wn,v,"TestLoadImage: error",!1,g,T),T.onabort=N(wn,v,"TestLoadImage: abort",!1,g,T),T.ontimeout=N(wn,v,"TestLoadImage: timeout",!1,g,T),h.setTimeout(function(){T.ontimeout&&T.ontimeout()},1e4),T.src=c}else g(!1)}function _h(c,g){const v=new zs,T=new AbortController,B=setTimeout(()=>{T.abort(),wn(v,"TestPingServer: timeout",!1,g)},1e4);fetch(c,{signal:T.signal}).then(G=>{clearTimeout(B),G.ok?wn(v,"TestPingServer: ok",!0,g):wn(v,"TestPingServer: server error",!1,g)}).catch(()=>{clearTimeout(B),wn(v,"TestPingServer: error",!1,g)})}function wn(c,g,v,T,B){try{B&&(B.onload=null,B.onerror=null,B.onabort=null,B.ontimeout=null),T(v)}catch{}}function sp(){this.g=new Kl}function yh(c,g,v){const T=v||"";try{Oi(c,function(B,G){let oe=B;m(B)&&(oe=Gl(B)),g.push(T+G+"="+encodeURIComponent(oe))})}catch(B){throw g.push(T+"type="+encodeURIComponent("_badmap")),B}}function si(c){this.l=c.Ub||null,this.j=c.eb||!1}V(si,js),si.prototype.g=function(){return new Qs(this.l,this.j)},si.prototype.i=function(c){return function(){return c}}({});function Qs(c,g){bt.call(this),this.D=c,this.o=g,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}V(Qs,bt),r=Qs.prototype,r.open=function(c,g){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=c,this.A=g,this.readyState=1,dr(this)},r.send=function(c){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const g={headers:this.u,method:this.B,credentials:this.m,cache:void 0};c&&(g.body=c),(this.D||h).fetch(new Request(this.A,g)).then(this.Sa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,hr(this)),this.readyState=0},r.Sa=function(c){if(this.g&&(this.l=c,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=c.headers,this.readyState=2,dr(this)),this.g&&(this.readyState=3,dr(this),this.g)))if(this.responseType==="arraybuffer")c.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof h.ReadableStream<"u"&&"body"in c){if(this.j=c.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;vh(this)}else c.text().then(this.Ra.bind(this),this.ga.bind(this))};function vh(c){c.j.read().then(c.Pa.bind(c)).catch(c.ga.bind(c))}r.Pa=function(c){if(this.g){if(this.o&&c.value)this.response.push(c.value);else if(!this.o){var g=c.value?c.value:new Uint8Array(0);(g=this.v.decode(g,{stream:!c.done}))&&(this.response=this.responseText+=g)}c.done?hr(this):dr(this),this.readyState==3&&vh(this)}},r.Ra=function(c){this.g&&(this.response=this.responseText=c,hr(this))},r.Qa=function(c){this.g&&(this.response=c,hr(this))},r.ga=function(){this.g&&hr(this)};function hr(c){c.readyState=4,c.l=null,c.j=null,c.v=null,dr(c)}r.setRequestHeader=function(c,g){this.u.append(c,g)},r.getResponseHeader=function(c){return this.h&&this.h.get(c.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";const c=[],g=this.h.entries();for(var v=g.next();!v.done;)v=v.value,c.push(v[0]+": "+v[1]),v=g.next();return c.join(`\r
`)};function dr(c){c.onreadystatechange&&c.onreadystatechange.call(c)}Object.defineProperty(Qs.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(c){this.m=c?"include":"same-origin"}});function oi(c){let g="";return ye(c,function(v,T){g+=T,g+=":",g+=v,g+=`\r
`}),g}function Bi(c,g,v){e:{for(T in v){var T=!1;break e}T=!0}T||(v=oi(v),typeof c=="string"?v!=null&&encodeURIComponent(String(v)):Je(c,g,v))}function lt(c){bt.call(this),this.headers=new Map,this.o=c||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}V(lt,bt);var op=/^https?$/i,iu=["POST","PUT"];r=lt.prototype,r.Ha=function(c){this.J=c},r.ea=function(c,g,v,T){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+c);g=g?g.toUpperCase():"GET",this.D=c,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ar.g(),this.v=this.o?Jo(this.o):Jo(ar),this.g.onreadystatechange=E(this.Ea,this);try{this.B=!0,this.g.open(g,String(c),!0),this.B=!1}catch(G){Js(this,G);return}if(c=v||"",v=new Map(this.headers),T)if(Object.getPrototypeOf(T)===Object.prototype)for(var B in T)v.set(B,T[B]);else if(typeof T.keys=="function"&&typeof T.get=="function")for(const G of T.keys())v.set(G,T.get(G));else throw Error("Unknown input type for opt_headers: "+String(T));T=Array.from(v.keys()).find(G=>G.toLowerCase()=="content-type"),B=h.FormData&&c instanceof h.FormData,!(0<=Array.prototype.indexOf.call(iu,g,void 0))||T||B||v.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[G,oe]of v)this.g.setRequestHeader(G,oe);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{la(this),this.u=!0,this.g.send(c),this.u=!1}catch(G){Js(this,G)}};function Js(c,g){c.h=!1,c.g&&(c.j=!0,c.g.abort(),c.j=!1),c.l=g,c.m=5,aa(c),Vn(c)}function aa(c){c.A||(c.A=!0,Dt(c,"complete"),Dt(c,"error"))}r.abort=function(c){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=c||7,Dt(this,"complete"),Dt(this,"abort"),Vn(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Vn(this,!0)),lt.aa.N.call(this)},r.Ea=function(){this.s||(this.B||this.u||this.j?su(this):this.bb())},r.bb=function(){su(this)};function su(c){if(c.h&&typeof u<"u"&&(!c.v[1]||In(c)!=4||c.Z()!=2)){if(c.u&&In(c)==4)ql(c.Ea,0,c);else if(Dt(c,"readystatechange"),In(c)==4){c.h=!1;try{const oe=c.Z();e:switch(oe){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var g=!0;break e;default:g=!1}var v;if(!(v=g)){var T;if(T=oe===0){var B=String(c.D).match(Hs)[1]||null;!B&&h.self&&h.self.location&&(B=h.self.location.protocol.slice(0,-1)),T=!op.test(B?B.toLowerCase():"")}v=T}if(v)Dt(c,"complete"),Dt(c,"success");else{c.m=6;try{var G=2<In(c)?c.g.statusText:""}catch{G=""}c.l=G+" ["+c.Z()+"]",aa(c)}}finally{Vn(c)}}}}function Vn(c,g){if(c.g){la(c);const v=c.g,T=c.v[0]?()=>{}:null;c.g=null,c.v=null,g||Dt(c,"ready");try{v.onreadystatechange=T}catch{}}}function la(c){c.I&&(h.clearTimeout(c.I),c.I=null)}r.isActive=function(){return!!this.g};function In(c){return c.g?c.g.readyState:0}r.Z=function(){try{return 2<In(this)?this.g.status:-1}catch{return-1}},r.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.Oa=function(c){if(this.g){var g=this.g.responseText;return c&&g.indexOf(c)==0&&(g=g.substring(c.length)),Hl(g)}};function ou(c){try{if(!c.g)return null;if("response"in c.g)return c.g.response;switch(c.H){case"":case"text":return c.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in c.g)return c.g.mozResponseArrayBuffer}return null}catch{return null}}function ua(c){const g={};c=(c.g&&2<=In(c)&&c.g.getAllResponseHeaders()||"").split(`\r
`);for(let T=0;T<c.length;T++){if(Q(c[T]))continue;var v=M(c[T]);const B=v[0];if(v=v[1],typeof v!="string")continue;v=v.trim();const G=g[B]||[];g[B]=G,G.push(v)}D(g,function(T){return T.join(", ")})}r.Ba=function(){return this.m},r.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Nr(c,g,v){return v&&v.internalChannelParams&&v.internalChannelParams[c]||g}function au(c){this.Aa=0,this.i=[],this.j=new zs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Nr("failFast",!1,c),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Nr("baseRetryDelayMs",5e3,c),this.cb=Nr("retryDelaySeedMs",1e4,c),this.Wa=Nr("forwardChannelMaxRetries",2,c),this.wa=Nr("forwardChannelRequestTimeoutMs",2e4,c),this.pa=c&&c.xmlHttpFactory||void 0,this.Xa=c&&c.Tb||void 0,this.Ca=c&&c.useFetchStreams||!1,this.L=void 0,this.J=c&&c.supportsCrossDomainXhr||!1,this.K="",this.h=new Gs(c&&c.concurrentRequestLimit),this.Da=new sp,this.P=c&&c.fastHandshake||!1,this.O=c&&c.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=c&&c.Rb||!1,c&&c.xa&&this.j.xa(),c&&c.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&c&&c.detectBufferingProxy||!1,this.ja=void 0,c&&c.longPollingTimeout&&0<c.longPollingTimeout&&(this.ja=c.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}r=au.prototype,r.la=8,r.G=1,r.connect=function(c,g,v,T){Et(0),this.W=c,this.H=g||{},v&&T!==void 0&&(this.H.OSID=v,this.H.OAID=T),this.F=this.X,this.I=Th(this,null,this.W),xr(this)};function Kt(c){if(ca(c),c.G==3){var g=c.U++,v=Dn(c.I);if(Je(v,"SID",c.K),Je(v,"RID",g),Je(v,"TYPE","terminate"),ai(c,v),g=new lr(c,c.j,g),g.L=2,g.v=Fi(Dn(v)),v=!1,h.navigator&&h.navigator.sendBeacon)try{v=h.navigator.sendBeacon(g.v.toString(),"")}catch{}!v&&h.Image&&(new Image().src=g.v,v=!0),v||(g.g=Sh(g.j,null),g.g.ea(g.v)),g.F=Date.now(),Xe(g)}Eh(c)}function fr(c){c.g&&(lu(c),c.g.cancel(),c.g=null)}function ca(c){fr(c),c.u&&(h.clearTimeout(c.u),c.u=null),fa(c),c.h.cancel(),c.s&&(typeof c.s=="number"&&h.clearTimeout(c.s),c.s=null)}function xr(c){if(!bn(c.h)&&!c.s){c.s=!0;var g=c.Ga;pe||R(),K||(pe(),K=!0),se.add(g,c),c.B=0}}function ap(c,g){return ch(c.h)>=c.h.j-(c.s?1:0)?!1:c.s?(c.i=g.D.concat(c.i),!0):c.G==1||c.G==2||c.B>=(c.Va?0:c.Wa)?!1:(c.s=sr(E(c.Ga,c,g),Ih(c,c.B)),c.B++,!0)}r.Ga=function(c){if(this.s)if(this.s=null,this.G==1){if(!c){this.U=Math.floor(1e5*Math.random()),c=this.U++;const B=new lr(this,this.j,c);let G=this.o;if(this.S&&(G?(G=S(G),x(G,this.S)):G=this.S),this.m!==null||this.O||(B.H=G,G=null),this.P)e:{for(var g=0,v=0;v<this.i.length;v++){t:{var T=this.i[v];if("__data__"in T.map&&(T=T.map.__data__,typeof T=="string")){T=T.length;break t}T=void 0}if(T===void 0)break;if(g+=T,4096<g){g=v;break e}if(g===4096||v===this.i.length-1){g=v+1;break e}}g=1e3}else g=1e3;g=zi(this,B,g),v=Dn(this.I),Je(v,"RID",c),Je(v,"CVER",22),this.D&&Je(v,"X-HTTP-Session-Id",this.D),ai(this,v),G&&(this.O?g="headers="+encodeURIComponent(String(oi(G)))+"&"+g:this.m&&Bi(v,this.m,G)),nu(this.h,B),this.Ua&&Je(v,"TYPE","init"),this.P?(Je(v,"$req",g),Je(v,"SID","null"),B.T=!0,ra(B,v,null)):ra(B,v,g),this.G=2}}else this.G==3&&(c?ha(this,c):this.i.length==0||bn(this.h)||ha(this))};function ha(c,g){var v;g?v=g.l:v=c.U++;const T=Dn(c.I);Je(T,"SID",c.K),Je(T,"RID",v),Je(T,"AID",c.T),ai(c,T),c.m&&c.o&&Bi(T,c.m,c.o),v=new lr(c,c.j,v,c.B+1),c.m===null&&(v.H=c.o),g&&(c.i=g.D.concat(c.i)),g=zi(c,v,1e3),v.I=Math.round(.5*c.wa)+Math.round(.5*c.wa*Math.random()),nu(c.h,v),ra(v,T,g)}function ai(c,g){c.H&&ye(c.H,function(v,T){Je(g,T,v)}),c.l&&Oi({},function(v,T){Je(g,T,v)})}function zi(c,g,v){v=Math.min(c.i.length,v);var T=c.l?E(c.l.Na,c.l,c):null;e:{var B=c.i;let G=-1;for(;;){const oe=["count="+v];G==-1?0<v?(G=B[0].g,oe.push("ofs="+G)):G=0:oe.push("ofs="+G);let He=!0;for(let Vt=0;Vt<v;Vt++){let Be=B[Vt].g;const jt=B[Vt].map;if(Be-=G,0>Be)G=Math.max(0,B[Vt].g-100),He=!1;else try{yh(jt,oe,"req"+Be+"_")}catch{T&&T(jt)}}if(He){T=oe.join("&");break e}}}return c=c.i.splice(0,v),g.D=c,T}function Ys(c){if(!c.g&&!c.u){c.Y=1;var g=c.Fa;pe||R(),K||(pe(),K=!0),se.add(g,c),c.v=0}}function da(c){return c.g||c.u||3<=c.v?!1:(c.Y++,c.u=sr(E(c.Fa,c),Ih(c,c.v)),c.v++,!0)}r.Fa=function(){if(this.u=null,wh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var c=2*this.R;this.j.info("BP detection timer enabled: "+c),this.A=sr(E(this.ab,this),c)}},r.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Et(10),fr(this),wh(this))};function lu(c){c.A!=null&&(h.clearTimeout(c.A),c.A=null)}function wh(c){c.g=new lr(c,c.j,"rpc",c.Y),c.m===null&&(c.g.H=c.o),c.g.O=0;var g=Dn(c.qa);Je(g,"RID","rpc"),Je(g,"SID",c.K),Je(g,"AID",c.T),Je(g,"CI",c.F?"0":"1"),!c.F&&c.ja&&Je(g,"TO",c.ja),Je(g,"TYPE","xmlhttp"),ai(c,g),c.m&&c.o&&Bi(g,c.m,c.o),c.L&&(c.g.I=c.L);var v=c.g;c=c.ia,v.L=1,v.v=Fi(Dn(g)),v.m=null,v.P=!0,eu(v,c)}r.Za=function(){this.C!=null&&(this.C=null,fr(this),da(this),Et(19))};function fa(c){c.C!=null&&(h.clearTimeout(c.C),c.C=null)}function pa(c,g){var v=null;if(c.g==g){fa(c),lu(c),c.g=null;var T=2}else if(hn(c.h,g))v=g.D,hh(c.h,g),T=1;else return;if(c.G!=0){if(g.o)if(T==1){v=g.m?g.m.length:0,g=Date.now()-g.F;var B=c.B;T=Bs(),Dt(T,new Zo(T,v)),xr(c)}else Ys(c);else if(B=g.s,B==3||B==0&&0<g.X||!(T==1&&ap(c,g)||T==2&&da(c)))switch(v&&0<v.length&&(g=c.h,g.i=g.i.concat(v)),B){case 1:li(c,5);break;case 4:li(c,10);break;case 3:li(c,6);break;default:li(c,2)}}}function Ih(c,g){let v=c.Ta+Math.floor(Math.random()*c.cb);return c.isActive()||(v*=2),v*g}function li(c,g){if(c.j.info("Error code "+g),g==2){var v=E(c.fb,c),T=c.Xa;const B=!T;T=new ii(T||"//www.google.com/images/cleardot.gif"),h.location&&h.location.protocol=="http"||Ks(T,"https"),Fi(T),B?ip(T.toString(),v):_h(T.toString(),v)}else Et(2);c.G=0,c.l&&c.l.sa(g),Eh(c),ca(c)}r.fb=function(c){c?(this.j.info("Successfully pinged google.com"),Et(2)):(this.j.info("Failed to ping google.com"),Et(1))};function Eh(c){if(c.G=0,c.ka=[],c.l){const g=dh(c.h);(g.length!=0||c.i.length!=0)&&(L(c.ka,g),L(c.ka,c.i),c.h.i.length=0,U(c.i),c.i.length=0),c.l.ra()}}function Th(c,g,v){var T=v instanceof ii?Dn(v):new ii(v);if(T.g!="")g&&(T.g=g+"."+T.g),Mi(T,T.s);else{var B=h.location;T=B.protocol,g=g?g+"."+B.hostname:B.hostname,B=+B.port;var G=new ii(null);T&&Ks(G,T),g&&(G.g=g),B&&Mi(G,B),v&&(G.l=v),T=G}return v=c.D,g=c.ya,v&&g&&Je(T,v,g),Je(T,"VER",c.la),ai(c,T),T}function Sh(c,g,v){if(g&&!c.J)throw Error("Can't create secondary domain capable XhrIo object.");return g=c.Ca&&!c.pa?new lt(new si({eb:v})):new lt(c.pa),g.Ha(c.J),g}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function uu(){}r=uu.prototype,r.ua=function(){},r.ta=function(){},r.sa=function(){},r.ra=function(){},r.isActive=function(){return!0},r.Na=function(){};function ma(){}ma.prototype.g=function(c,g){return new dn(c,g)};function dn(c,g){bt.call(this),this.g=new au(g),this.l=c,this.h=g&&g.messageUrlParams||null,c=g&&g.messageHeaders||null,g&&g.clientProtocolHeaderRequired&&(c?c["X-Client-Protocol"]="webchannel":c={"X-Client-Protocol":"webchannel"}),this.g.o=c,c=g&&g.initMessageHeaders||null,g&&g.messageContentType&&(c?c["X-WebChannel-Content-Type"]=g.messageContentType:c={"X-WebChannel-Content-Type":g.messageContentType}),g&&g.va&&(c?c["X-WebChannel-Client-Profile"]=g.va:c={"X-WebChannel-Client-Profile":g.va}),this.g.S=c,(c=g&&g.Sb)&&!Q(c)&&(this.g.m=c),this.v=g&&g.supportsCrossDomainXhr||!1,this.u=g&&g.sendRawJson||!1,(g=g&&g.httpSessionIdParam)&&!Q(g)&&(this.g.D=g,c=this.h,c!==null&&g in c&&(c=this.h,g in c&&delete c[g])),this.j=new br(this)}V(dn,bt),dn.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},dn.prototype.close=function(){Kt(this.g)},dn.prototype.o=function(c){var g=this.g;if(typeof c=="string"){var v={};v.__data__=c,c=v}else this.u&&(v={},v.__data__=Gl(c),c=v);g.i.push(new uh(g.Ya++,c)),g.G==3&&xr(g)},dn.prototype.N=function(){this.g.l=null,delete this.j,Kt(this.g),delete this.g,dn.aa.N.call(this)};function Ah(c){Pr.call(this),c.__headers__&&(this.headers=c.__headers__,this.statusCode=c.__status__,delete c.__headers__,delete c.__status__);var g=c.__sm__;if(g){e:{for(const v in g){c=v;break e}c=void 0}(this.i=c)&&(c=this.i,g=g!==null&&c in g?g[c]:void 0),this.data=g}else this.data=c}V(Ah,Pr);function Ph(){Xo.call(this),this.status=1}V(Ph,Xo);function br(c){this.g=c}V(br,uu),br.prototype.ua=function(){Dt(this.g,"a")},br.prototype.ta=function(c){Dt(this.g,new Ah(c))},br.prototype.sa=function(c){Dt(this.g,new Ph)},br.prototype.ra=function(){Dt(this.g,"b")},ma.prototype.createWebChannel=ma.prototype.g,dn.prototype.send=dn.prototype.o,dn.prototype.open=dn.prototype.m,dn.prototype.close=dn.prototype.close,AS=function(){return new ma},SS=function(){return Bs()},TS=Rr,ug={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ta.NO_ERROR=0,ta.TIMEOUT=8,ta.HTTP_ERROR=6,bd=ta,sh.COMPLETE="complete",ES=sh,Yo.EventType=Wn,Wn.OPEN="a",Wn.CLOSE="b",Wn.ERROR="c",Wn.MESSAGE="d",bt.prototype.listen=bt.prototype.K,Gu=Yo,lt.prototype.listenOnce=lt.prototype.L,lt.prototype.getLastError=lt.prototype.Ka,lt.prototype.getLastErrorCode=lt.prototype.Ba,lt.prototype.getStatus=lt.prototype.Z,lt.prototype.getResponseJson=lt.prototype.Oa,lt.prototype.getResponseText=lt.prototype.oa,lt.prototype.send=lt.prototype.ea,lt.prototype.setWithCredentials=lt.prototype.Ha,IS=lt}).apply(typeof wd<"u"?wd:typeof self<"u"?self:typeof window<"u"?window:{});const vI="@firebase/firestore",wI="4.9.0";/**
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
 */class Wt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Wt.UNAUTHENTICATED=new Wt(null),Wt.GOOGLE_CREDENTIALS=new Wt("google-credentials-uid"),Wt.FIRST_PARTY=new Wt("first-party-uid"),Wt.MOCK_USER=new Wt("mock-user");/**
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
 */let xl="12.0.0";/**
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
 */const Is=new _f("@firebase/firestore");function $a(){return Is.logLevel}function mb(r){Is.setLogLevel(r)}function Z(r,...e){if(Is.logLevel<=De.DEBUG){const t=e.map(g_);Is.debug(`Firestore (${xl}): ${r}`,...t)}}function St(r,...e){if(Is.logLevel<=De.ERROR){const t=e.map(g_);Is.error(`Firestore (${xl}): ${r}`,...t)}}function Xr(r,...e){if(Is.logLevel<=De.WARN){const t=e.map(g_);Is.warn(`Firestore (${xl}): ${r}`,...t)}}function g_(r){if(typeof r=="string")return r;try{/**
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
 */function de(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,PS(r,n,t)}function PS(r,e,t){let n=`FIRESTORE (${xl}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw St(n),new Error(n)}function _e(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||PS(e,s,n)}function gb(r,e){r||de(57014,e)}function he(r,e){return r}/**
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
 */const W={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class J extends _n{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Zt{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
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
 */class RS{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class _b{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Wt.UNAUTHENTICATED))}shutdown(){}}class yb{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class vb{constructor(e){this.t=e,this.currentUser=Wt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){_e(this.o===void 0,42304);let n=this.i;const s=f=>this.i!==n?(n=this.i,t(f)):Promise.resolve();let a=new Zt;this.o=()=>{this.i++,this.currentUser=this.u(),a.resolve(),a=new Zt,e.enqueueRetryable(()=>s(this.currentUser))};const u=()=>{const f=a;e.enqueueRetryable(async()=>{await f.promise,await s(this.currentUser)})},h=f=>{Z("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=f,this.o&&(this.auth.addAuthTokenListener(this.o),u())};this.t.onInit(f=>h(f)),setTimeout(()=>{if(!this.auth){const f=this.t.getImmediate({optional:!0});f?h(f):(Z("FirebaseAuthCredentialsProvider","Auth not yet detected"),a.resolve(),a=new Zt)}},0),u()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.i!==e?(Z("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(_e(typeof n.accessToken=="string",31837,{l:n}),new RS(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return _e(e===null||typeof e=="string",2055,{h:e}),new Wt(e)}}class wb{constructor(e,t,n){this.P=e,this.T=t,this.I=n,this.type="FirstParty",this.user=Wt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class Ib{constructor(e,t,n){this.P=e,this.T=t,this.I=n}getToken(){return Promise.resolve(new wb(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable(()=>t(Wt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class II{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class Eb{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,ht(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){_e(this.o===void 0,3512);const n=a=>{a.error!=null&&Z("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${a.error.message}`);const u=a.token!==this.m;return this.m=a.token,Z("FirebaseAppCheckTokenProvider",`Received ${u?"new":"existing"} token.`),u?t(a.token):Promise.resolve()};this.o=a=>{e.enqueueRetryable(()=>n(a))};const s=a=>{Z("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=a,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(a=>s(a)),setTimeout(()=>{if(!this.appCheck){const a=this.V.getImmediate({optional:!0});a?s(a):Z("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new II(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(_e(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new II(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function Tb(r){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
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
 */class __{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let n="";for(;n.length<20;){const s=Tb(40);for(let a=0;a<s.length;++a)n.length<20&&s[a]<t&&(n+=e.charAt(s[a]%62))}return n}}function Ce(r,e){return r<e?-1:r>e?1:0}function cg(r,e){const t=Math.min(r.length,e.length);for(let n=0;n<t;n++){const s=r.charAt(n),a=e.charAt(n);if(s!==a)return jm(s)===jm(a)?Ce(s,a):jm(s)?1:-1}return Ce(r.length,e.length)}const Sb=55296,Ab=57343;function jm(r){const e=r.charCodeAt(0);return e>=Sb&&e<=Ab}function ol(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}function CS(r){return r+"\0"}/**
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
 */const EI="__name__";class Lr{constructor(e,t,n){t===void 0?t=0:t>e.length&&de(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&de(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return Lr.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Lr?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const n=Math.min(e.length,t.length);for(let s=0;s<n;s++){const a=Lr.compareSegments(e.get(s),t.get(s));if(a!==0)return a}return Ce(e.length,t.length)}static compareSegments(e,t){const n=Lr.isNumericId(e),s=Lr.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?Lr.extractNumericId(e).compare(Lr.extractNumericId(t)):cg(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ps.fromString(e.substring(4,e.length-2))}}class Ve extends Lr{construct(e,t,n){return new Ve(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const n of e){if(n.indexOf("//")>=0)throw new J(W.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new Ve(t)}static emptyPath(){return new Ve([])}}const Pb=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class dt extends Lr{construct(e,t,n){return new dt(e,t,n)}static isValidIdentifier(e){return Pb.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),dt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===EI}static keyField(){return new dt([EI])}static fromServerFormat(e){const t=[];let n="",s=0;const a=()=>{if(n.length===0)throw new J(W.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""};let u=!1;for(;s<e.length;){const h=e[s];if(h==="\\"){if(s+1===e.length)throw new J(W.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const f=e[s+1];if(f!=="\\"&&f!=="."&&f!=="`")throw new J(W.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=f,s+=2}else h==="`"?(u=!u,s++):h!=="."||u?(n+=h,s++):(a(),s++)}if(a(),u)throw new J(W.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new dt(t)}static emptyPath(){return new dt([])}}/**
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
 */class ae{constructor(e){this.path=e}static fromPath(e){return new ae(Ve.fromString(e))}static fromName(e){return new ae(Ve.fromString(e).popFirst(5))}static empty(){return new ae(Ve.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ve.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ve.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ae(new Ve(e.slice()))}}/**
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
 */function y_(r,e,t){if(!t)throw new J(W.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function kS(r,e,t,n){if(e===!0&&n===!0)throw new J(W.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function TI(r){if(!ae.isDocumentKey(r))throw new J(W.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function SI(r){if(ae.isDocumentKey(r))throw new J(W.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${r} has ${r.length}.`)}function NS(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function kf(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{const e=function(n){return n.constructor?n.constructor.name:null}(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":de(12329,{type:typeof r})}function We(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new J(W.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=kf(r);throw new J(W.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}function xS(r,e){if(e<=0)throw new J(W.INVALID_ARGUMENT,`Function ${r}() requires a positive number, but it was: ${e}.`)}/**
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
 */function xt(r,e){const t={typeString:r};return e&&(t.value=e),t}function qc(r,e){if(!NS(r))throw new J(W.INVALID_ARGUMENT,"JSON must be an object");let t;for(const n in e)if(e[n]){const s=e[n].typeString,a="value"in e[n]?{value:e[n].value}:void 0;if(!(n in r)){t=`JSON missing required field: '${n}'`;break}const u=r[n];if(s&&typeof u!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(a!==void 0&&u!==a.value){t=`Expected '${n}' field to equal '${a.value}'`;break}}if(t)throw new J(W.INVALID_ARGUMENT,t);return!0}/**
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
 */const AI=-62135596800,PI=1e6;class Ge{static now(){return Ge.fromMillis(Date.now())}static fromDate(e){return Ge.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*PI);return new Ge(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new J(W.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new J(W.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<AI)throw new J(W.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new J(W.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/PI}_compareTo(e){return this.seconds===e.seconds?Ce(this.nanoseconds,e.nanoseconds):Ce(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ge._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(qc(e,Ge._jsonSchema))return new Ge(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-AI;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ge._jsonSchemaVersion="firestore/timestamp/1.0",Ge._jsonSchema={type:xt("string",Ge._jsonSchemaVersion),seconds:xt("number"),nanoseconds:xt("number")};/**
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
 */class Ie{static fromTimestamp(e){return new Ie(e)}static min(){return new Ie(new Ge(0,0))}static max(){return new Ie(new Ge(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const al=-1;class Xd{constructor(e,t,n,s){this.indexId=e,this.collectionGroup=t,this.fields=n,this.indexState=s}}function hg(r){return r.fields.find(e=>e.kind===2)}function po(r){return r.fields.filter(e=>e.kind!==2)}Xd.UNKNOWN_ID=-1;class Dd{constructor(e,t){this.fieldPath=e,this.kind=t}}class vc{constructor(e,t){this.sequenceNumber=e,this.offset=t}static empty(){return new vc(0,qn.min())}}function bS(r,e){const t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=Ie.fromTimestamp(n===1e9?new Ge(t+1,0):new Ge(t,n));return new qn(s,ae.empty(),e)}function DS(r){return new qn(r.readTime,r.key,al)}class qn{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new qn(Ie.min(),ae.empty(),al)}static max(){return new qn(Ie.max(),ae.empty(),al)}}function v_(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=ae.comparator(r.documentKey,e.documentKey),t!==0?t:Ce(r.largestBatchId,e.largestBatchId))}/**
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
 */const VS="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class OS{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function bs(r){if(r.code!==W.FAILED_PRECONDITION||r.message!==VS)throw r;Z("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class j{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&de(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new j((n,s)=>{this.nextCallback=a=>{this.wrapSuccess(e,a).next(n,s)},this.catchCallback=a=>{this.wrapFailure(t,a).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof j?t:j.resolve(t)}catch(t){return j.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):j.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):j.reject(t)}static resolve(e){return new j((t,n)=>{t(e)})}static reject(e){return new j((t,n)=>{n(e)})}static waitFor(e){return new j((t,n)=>{let s=0,a=0,u=!1;e.forEach(h=>{++s,h.next(()=>{++a,u&&a===s&&t()},f=>n(f))}),u=!0,a===s&&t()})}static or(e){let t=j.resolve(!1);for(const n of e)t=t.next(s=>s?j.resolve(s):n());return t}static forEach(e,t){const n=[];return e.forEach((s,a)=>{n.push(t.call(this,s,a))}),this.waitFor(n)}static mapArray(e,t){return new j((n,s)=>{const a=e.length,u=new Array(a);let h=0;for(let f=0;f<a;f++){const m=f;t(e[m]).next(y=>{u[m]=y,++h,h===a&&n(u)},y=>s(y))}})}static doWhile(e,t){return new j((n,s)=>{const a=()=>{e()===!0?t().next(()=>{a()},s):n()};a()})}}/**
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
 */const Un="SimpleDb";class Nf{static open(e,t,n,s){try{return new Nf(t,e.transaction(s,n))}catch(a){throw new rc(t,a)}}constructor(e,t){this.action=e,this.transaction=t,this.aborted=!1,this.S=new Zt,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{t.error?this.S.reject(new rc(e,t.error)):this.S.resolve()},this.transaction.onerror=n=>{const s=w_(n.target.error);this.S.reject(new rc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(Z(Un,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const t=this.transaction.objectStore(e);return new Cb(t)}}class Hr{static delete(e){return Z(Un,"Removing database:",e),go(Bg().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!dc())return!1;if(Hr.F())return!0;const e=gt(),t=Hr.M(e),n=0<t&&t<10,s=MS(e),a=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||n||a)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,t){return e.store(t)}static M(e){const t=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),n=t?t[1].split("_").slice(0,2).join("."):"-1";return Number(n)}constructor(e,t,n){this.name=e,this.version=t,this.N=n,this.B=null,Hr.M(gt())===12.2&&St("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(Z(Un,"Opening database:",this.name),this.db=await new Promise((t,n)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=a=>{const u=a.target.result;t(u)},s.onblocked=()=>{n(new rc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=a=>{const u=a.target.error;u.name==="VersionError"?n(new J(W.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):u.name==="InvalidStateError"?n(new J(W.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+u)):n(new rc(e,u))},s.onupgradeneeded=a=>{Z(Un,'Database "'+this.name+'" requires upgrade from version:',a.oldVersion);const u=a.target.result;this.N.k(u,s.transaction,a.oldVersion,this.version).next(()=>{Z(Un,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=t=>this.q(t)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=t=>e(t))}async runTransaction(e,t,n,s){const a=t==="readonly";let u=0;for(;;){++u;try{this.db=await this.L(e);const h=Nf.open(this.db,e,a?"readonly":"readwrite",n),f=s(h).next(m=>(h.C(),m)).catch(m=>(h.abort(m),j.reject(m))).toPromise();return f.catch(()=>{}),await h.D,f}catch(h){const f=h,m=f.name!=="FirebaseError"&&u<3;if(Z(Un,"Transaction failed with error:",f.message,"Retrying:",m),this.close(),!m)return Promise.reject(f)}}}close(){this.db&&this.db.close(),this.db=void 0}}function MS(r){const e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}class Rb{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return go(this.U.delete())}}class rc extends J{constructor(e,t){super(W.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${t}`),this.name="IndexedDbTransactionError"}}function Ds(r){return r.name==="IndexedDbTransactionError"}class Cb{constructor(e){this.store=e}put(e,t){let n;return t!==void 0?(Z(Un,"PUT",this.store.name,e,t),n=this.store.put(t,e)):(Z(Un,"PUT",this.store.name,"<auto-key>",e),n=this.store.put(e)),go(n)}add(e){return Z(Un,"ADD",this.store.name,e,e),go(this.store.add(e))}get(e){return go(this.store.get(e)).next(t=>(t===void 0&&(t=null),Z(Un,"GET",this.store.name,e,t),t))}delete(e){return Z(Un,"DELETE",this.store.name,e),go(this.store.delete(e))}count(){return Z(Un,"COUNT",this.store.name),go(this.store.count())}J(e,t){const n=this.options(e,t),s=n.index?this.store.index(n.index):this.store;if(typeof s.getAll=="function"){const a=s.getAll(n.range);return new j((u,h)=>{a.onerror=f=>{h(f.target.error)},a.onsuccess=f=>{u(f.target.result)}})}{const a=this.cursor(n),u=[];return this.H(a,(h,f)=>{u.push(f)}).next(()=>u)}}Y(e,t){const n=this.store.getAll(e,t===null?void 0:t);return new j((s,a)=>{n.onerror=u=>{a(u.target.error)},n.onsuccess=u=>{s(u.target.result)}})}Z(e,t){Z(Un,"DELETE ALL",this.store.name);const n=this.options(e,t);n.X=!1;const s=this.cursor(n);return this.H(s,(a,u,h)=>h.delete())}ee(e,t){let n;t?n=e:(n={},t=e);const s=this.cursor(n);return this.H(s,t)}te(e){const t=this.cursor({});return new j((n,s)=>{t.onerror=a=>{const u=w_(a.target.error);s(u)},t.onsuccess=a=>{const u=a.target.result;u?e(u.primaryKey,u.value).next(h=>{h?u.continue():n()}):n()}})}H(e,t){const n=[];return new j((s,a)=>{e.onerror=u=>{a(u.target.error)},e.onsuccess=u=>{const h=u.target.result;if(!h)return void s();const f=new Rb(h),m=t(h.primaryKey,h.value,f);if(m instanceof j){const y=m.catch(w=>(f.done(),j.reject(w)));n.push(y)}f.isDone?s():f.G===null?h.continue():h.continue(f.G)}}).next(()=>j.waitFor(n))}options(e,t){let n;return e!==void 0&&(typeof e=="string"?n=e:t=e),{index:n,range:t}}cursor(e){let t="next";if(e.reverse&&(t="prev"),e.index){const n=this.store.index(e.index);return e.X?n.openKeyCursor(e.range,t):n.openCursor(e.range,t)}return this.store.openCursor(e.range,t)}}function go(r){return new j((e,t)=>{r.onsuccess=n=>{const s=n.target.result;e(s)},r.onerror=n=>{const s=w_(n.target.error);t(s)}})}let RI=!1;function w_(r){const e=Hr.M(gt());if(e>=12.2&&e<13){const t="An internal error was encountered in the Indexed Database server";if(r.message.indexOf(t)>=0){const n=new J("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${t}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return RI||(RI=!0,setTimeout(()=>{throw n},0)),n}}return r}const ic="IndexBackfiller";class kb{constructor(e,t){this.asyncQueue=e,this.ne=t,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){Z(ic,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const t=await this.ne.ie();Z(ic,`Documents written: ${t}`)}catch(t){Ds(t)?Z(ic,"Ignoring IndexedDB error during index backfill: ",t):await bs(t)}await this.re(6e4)})}}class Nb{constructor(e,t){this.localStore=e,this.persistence=t}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",t=>this.se(t,e))}se(e,t){const n=new Set;let s=t,a=!0;return j.doWhile(()=>a===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(u=>{if(u!==null&&!n.has(u))return Z(ic,`Processing collection: ${u}`),this.oe(e,u,s).next(h=>{s-=h,n.add(u)});a=!1})).next(()=>t-s)}oe(e,t,n){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,t).next(s=>this.localStore.localDocuments.getNextDocuments(e,t,s,n).next(a=>{const u=a.changes;return this.localStore.indexManager.updateIndexEntries(e,u).next(()=>this._e(s,a)).next(h=>(Z(ic,`Updating offset: ${h}`),this.localStore.indexManager.updateCollectionGroup(e,t,h))).next(()=>u.size)}))}_e(e,t){let n=e;return t.changes.forEach((s,a)=>{const u=DS(a);v_(u,n)>0&&(n=u)}),new qn(n.readTime,n.documentKey,Math.max(t.batchId,e.largestBatchId))}}/**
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
 */class kn{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.ae(n),this.ue=n=>t.writeSequenceNumber(n))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}kn.ce=-1;/**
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
 */const ms=-1;function $c(r){return r==null}function wc(r){return r===0&&1/r==-1/0}function LS(r){return typeof r=="number"&&Number.isInteger(r)&&!wc(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}/**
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
 */const Zd="";function un(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=CI(e)),e=xb(r.get(t),e);return CI(e)}function xb(r,e){let t=e;const n=r.length;for(let s=0;s<n;s++){const a=r.charAt(s);switch(a){case"\0":t+="";break;case Zd:t+="";break;default:t+=a}}return t}function CI(r){return r+Zd+""}function $r(r){const e=r.length;if(_e(e>=2,64408,{path:r}),e===2)return _e(r.charAt(0)===Zd&&r.charAt(1)==="",56145,{path:r}),Ve.emptyPath();const t=e-2,n=[];let s="";for(let a=0;a<e;){const u=r.indexOf(Zd,a);switch((u<0||u>t)&&de(50515,{path:r}),r.charAt(u+1)){case"":const h=r.substring(a,u);let f;s.length===0?f=h:(s+=h,f=s,s=""),n.push(f);break;case"":s+=r.substring(a,u),s+="\0";break;case"":s+=r.substring(a,u+1);break;default:de(61167,{path:r})}a=u+2}return new Ve(n)}/**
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
 */const mo="remoteDocuments",Wc="owner",Fa="owner",Ic="mutationQueues",bb="userId",wr="mutations",kI="batchId",Eo="userMutationsIndex",NI=["userId","batchId"];/**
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
 */function Vd(r,e){return[r,un(e)]}function FS(r,e,t){return[r,un(e),t]}const Db={},ll="documentMutations",ef="remoteDocumentsV14",Vb=["prefixPath","collectionGroup","readTime","documentId"],Od="documentKeyIndex",Ob=["prefixPath","collectionGroup","documentId"],US="collectionGroupIndex",Mb=["collectionGroup","readTime","prefixPath","documentId"],Ec="remoteDocumentGlobal",dg="remoteDocumentGlobalKey",ul="targets",jS="queryTargetsIndex",Lb=["canonicalId","targetId"],cl="targetDocuments",Fb=["targetId","path"],I_="documentTargetsIndex",Ub=["path","targetId"],tf="targetGlobalKey",Ro="targetGlobal",Tc="collectionParents",jb=["collectionId","parent"],hl="clientMetadata",Bb="clientId",xf="bundles",zb="bundleId",bf="namedQueries",qb="name",E_="indexConfiguration",$b="indexId",fg="collectionGroupIndex",Wb="collectionGroup",sc="indexState",Gb=["indexId","uid"],BS="sequenceNumberIndex",Hb=["uid","sequenceNumber"],oc="indexEntries",Kb=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],zS="documentKeyIndex",Qb=["indexId","uid","orderedDocumentKey"],Df="documentOverlays",Jb=["userId","collectionPath","documentId"],pg="collectionPathOverlayIndex",Yb=["userId","collectionPath","largestBatchId"],qS="collectionGroupOverlayIndex",Xb=["userId","collectionGroup","largestBatchId"],T_="globals",Zb="name",$S=[Ic,wr,ll,mo,ul,Wc,Ro,cl,hl,Ec,Tc,xf,bf],eD=[...$S,Df],WS=[Ic,wr,ll,ef,ul,Wc,Ro,cl,hl,Ec,Tc,xf,bf,Df],GS=WS,S_=[...GS,E_,sc,oc],tD=S_,HS=[...S_,T_],nD=HS;/**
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
 */class mg extends OS{constructor(e,t){super(),this.le=e,this.currentSequenceNumber=t}}function Ft(r,e){const t=he(r);return Hr.O(t.le,e)}/**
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
 */function xI(r){let e=0;for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function Vs(r,e){for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function KS(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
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
 */class tt{constructor(e,t){this.comparator=e,this.root=t||Yt.EMPTY}insert(e,t){return new tt(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Yt.BLACK,null,null))}remove(e){return new tt(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Yt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){const e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Id(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Id(this.root,e,this.comparator,!1)}getReverseIterator(){return new Id(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Id(this.root,e,this.comparator,!0)}}class Id{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let a=1;for(;!e.isEmpty();)if(a=t?n(e.key,t):1,t&&s&&(a*=-1),a<0)e=this.isReverse?e.left:e.right;else{if(a===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Yt{constructor(e,t,n,s,a){this.key=e,this.value=t,this.color=n??Yt.RED,this.left=s??Yt.EMPTY,this.right=a??Yt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,a){return new Yt(e??this.key,t??this.value,n??this.color,s??this.left,a??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this;const a=n(e,s.key);return s=a<0?s.copy(null,null,null,s.left.insert(e,t,n),null):a===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Yt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return Yt.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Yt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Yt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw de(43730,{key:this.key,value:this.value});if(this.right.isRed())throw de(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw de(27949);return e+(this.isRed()?0:1)}}Yt.EMPTY=null,Yt.RED=!0,Yt.BLACK=!1;Yt.EMPTY=new class{constructor(){this.size=0}get key(){throw de(57766)}get value(){throw de(16141)}get color(){throw de(16727)}get left(){throw de(29726)}get right(){throw de(36894)}copy(e,t,n,s,a){return this}insert(e,t,n){return new Yt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Qe{constructor(e){this.comparator=e,this.data=new tt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){const n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){const s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new bI(this.data.getIterator())}getIteratorFrom(e){return new bI(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof Qe)||this.size!==e.size)return!1;const t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,a=n.getNext().key;if(this.comparator(s,a)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new Qe(this.comparator);return t.data=e,t}}class bI{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Ua(r){return r.hasNext()?r.getNext():void 0}/**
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
 */class Nn{constructor(e){this.fields=e,e.sort(dt.comparator)}static empty(){return new Nn([])}unionWith(e){let t=new Qe(dt.comparator);for(const n of this.fields)t=t.add(n);for(const n of e)t=t.add(n);return new Nn(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return ol(this.fields,e.fields,(t,n)=>t.isEqual(n))}}/**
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
 */class QS extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */function rD(){return typeof atob<"u"}/**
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
 */class vt{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(s){try{return atob(s)}catch(a){throw typeof DOMException<"u"&&a instanceof DOMException?new QS("Invalid base64 string: "+a):a}}(e);return new vt(t)}static fromUint8Array(e){const t=function(s){let a="";for(let u=0;u<s.length;++u)a+=String.fromCharCode(s[u]);return a}(e);return new vt(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Ce(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}vt.EMPTY_BYTE_STRING=new vt("");const iD=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Ti(r){if(_e(!!r,39018),typeof r=="string"){let e=0;const t=iD.exec(r);if(_e(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:ct(r.seconds),nanos:ct(r.nanos)}}function ct(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function Si(r){return typeof r=="string"?vt.fromBase64String(r):vt.fromUint8Array(r)}/**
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
 */const JS="server_timestamp",YS="__type__",XS="__previous_value__",ZS="__local_write_time__";function Vf(r){var t,n;return((n=(((t=r==null?void 0:r.mapValue)==null?void 0:t.fields)||{})[YS])==null?void 0:n.stringValue)===JS}function Of(r){const e=r.mapValue.fields[XS];return Vf(e)?Of(e):e}function Sc(r){const e=Ti(r.mapValue.fields[ZS].timestampValue);return new Ge(e.seconds,e.nanos)}/**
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
 */class sD{constructor(e,t,n,s,a,u,h,f,m,y){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=a,this.forceLongPolling=u,this.autoDetectLongPolling=h,this.longPollingOptions=f,this.useFetchStreams=m,this.isUsingEmulator=y}}const gg="(default)";class Es{constructor(e,t){this.projectId=e,this.database=t||gg}static empty(){return new Es("","")}get isDefaultDatabase(){return this.database===gg}isEqual(e){return e instanceof Es&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const A_="__type__",eA="__max__",cs={mapValue:{fields:{__type__:{stringValue:eA}}}},P_="__vector__",dl="value",Md={nullValue:"NULL_VALUE"};function Ts(r){return"nullValue"in r?0:"booleanValue"in r?1:"integerValue"in r||"doubleValue"in r?2:"timestampValue"in r?3:"stringValue"in r?5:"bytesValue"in r?6:"referenceValue"in r?7:"geoPointValue"in r?8:"arrayValue"in r?9:"mapValue"in r?Vf(r)?4:tA(r)?9007199254740991:Mf(r)?10:11:de(28295,{value:r})}function Zr(r,e){if(r===e)return!0;const t=Ts(r);if(t!==Ts(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return r.booleanValue===e.booleanValue;case 4:return Sc(r).isEqual(Sc(e));case 3:return function(s,a){if(typeof s.timestampValue=="string"&&typeof a.timestampValue=="string"&&s.timestampValue.length===a.timestampValue.length)return s.timestampValue===a.timestampValue;const u=Ti(s.timestampValue),h=Ti(a.timestampValue);return u.seconds===h.seconds&&u.nanos===h.nanos}(r,e);case 5:return r.stringValue===e.stringValue;case 6:return function(s,a){return Si(s.bytesValue).isEqual(Si(a.bytesValue))}(r,e);case 7:return r.referenceValue===e.referenceValue;case 8:return function(s,a){return ct(s.geoPointValue.latitude)===ct(a.geoPointValue.latitude)&&ct(s.geoPointValue.longitude)===ct(a.geoPointValue.longitude)}(r,e);case 2:return function(s,a){if("integerValue"in s&&"integerValue"in a)return ct(s.integerValue)===ct(a.integerValue);if("doubleValue"in s&&"doubleValue"in a){const u=ct(s.doubleValue),h=ct(a.doubleValue);return u===h?wc(u)===wc(h):isNaN(u)&&isNaN(h)}return!1}(r,e);case 9:return ol(r.arrayValue.values||[],e.arrayValue.values||[],Zr);case 10:case 11:return function(s,a){const u=s.mapValue.fields||{},h=a.mapValue.fields||{};if(xI(u)!==xI(h))return!1;for(const f in u)if(u.hasOwnProperty(f)&&(h[f]===void 0||!Zr(u[f],h[f])))return!1;return!0}(r,e);default:return de(52216,{left:r})}}function Ac(r,e){return(r.values||[]).find(t=>Zr(t,e))!==void 0}function Ss(r,e){if(r===e)return 0;const t=Ts(r),n=Ts(e);if(t!==n)return Ce(t,n);switch(t){case 0:case 9007199254740991:return 0;case 1:return Ce(r.booleanValue,e.booleanValue);case 2:return function(a,u){const h=ct(a.integerValue||a.doubleValue),f=ct(u.integerValue||u.doubleValue);return h<f?-1:h>f?1:h===f?0:isNaN(h)?isNaN(f)?0:-1:1}(r,e);case 3:return DI(r.timestampValue,e.timestampValue);case 4:return DI(Sc(r),Sc(e));case 5:return cg(r.stringValue,e.stringValue);case 6:return function(a,u){const h=Si(a),f=Si(u);return h.compareTo(f)}(r.bytesValue,e.bytesValue);case 7:return function(a,u){const h=a.split("/"),f=u.split("/");for(let m=0;m<h.length&&m<f.length;m++){const y=Ce(h[m],f[m]);if(y!==0)return y}return Ce(h.length,f.length)}(r.referenceValue,e.referenceValue);case 8:return function(a,u){const h=Ce(ct(a.latitude),ct(u.latitude));return h!==0?h:Ce(ct(a.longitude),ct(u.longitude))}(r.geoPointValue,e.geoPointValue);case 9:return VI(r.arrayValue,e.arrayValue);case 10:return function(a,u){var E,N,V,U;const h=a.fields||{},f=u.fields||{},m=(E=h[dl])==null?void 0:E.arrayValue,y=(N=f[dl])==null?void 0:N.arrayValue,w=Ce(((V=m==null?void 0:m.values)==null?void 0:V.length)||0,((U=y==null?void 0:y.values)==null?void 0:U.length)||0);return w!==0?w:VI(m,y)}(r.mapValue,e.mapValue);case 11:return function(a,u){if(a===cs.mapValue&&u===cs.mapValue)return 0;if(a===cs.mapValue)return 1;if(u===cs.mapValue)return-1;const h=a.fields||{},f=Object.keys(h),m=u.fields||{},y=Object.keys(m);f.sort(),y.sort();for(let w=0;w<f.length&&w<y.length;++w){const E=cg(f[w],y[w]);if(E!==0)return E;const N=Ss(h[f[w]],m[y[w]]);if(N!==0)return N}return Ce(f.length,y.length)}(r.mapValue,e.mapValue);default:throw de(23264,{he:t})}}function DI(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return Ce(r,e);const t=Ti(r),n=Ti(e),s=Ce(t.seconds,n.seconds);return s!==0?s:Ce(t.nanos,n.nanos)}function VI(r,e){const t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){const a=Ss(t[s],n[s]);if(a)return a}return Ce(t.length,n.length)}function fl(r){return _g(r)}function _g(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?function(t){const n=Ti(t);return`time(${n.seconds},${n.nanos})`}(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?function(t){return Si(t).toBase64()}(r.bytesValue):"referenceValue"in r?function(t){return ae.fromName(t).toString()}(r.referenceValue):"geoPointValue"in r?function(t){return`geo(${t.latitude},${t.longitude})`}(r.geoPointValue):"arrayValue"in r?function(t){let n="[",s=!0;for(const a of t.values||[])s?s=!1:n+=",",n+=_g(a);return n+"]"}(r.arrayValue):"mapValue"in r?function(t){const n=Object.keys(t.fields||{}).sort();let s="{",a=!0;for(const u of n)a?a=!1:s+=",",s+=`${u}:${_g(t.fields[u])}`;return s+"}"}(r.mapValue):de(61005,{value:r})}function Ld(r){switch(Ts(r)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Of(r);return e?16+Ld(e):16;case 5:return 2*r.stringValue.length;case 6:return Si(r.bytesValue).approximateByteSize();case 7:return r.referenceValue.length;case 9:return function(n){return(n.values||[]).reduce((s,a)=>s+Ld(a),0)}(r.arrayValue);case 10:case 11:return function(n){let s=0;return Vs(n.fields,(a,u)=>{s+=a.length+Ld(u)}),s}(r.mapValue);default:throw de(13486,{value:r})}}function xo(r,e){return{referenceValue:`projects/${r.projectId}/databases/${r.database}/documents/${e.path.canonicalString()}`}}function yg(r){return!!r&&"integerValue"in r}function Pc(r){return!!r&&"arrayValue"in r}function OI(r){return!!r&&"nullValue"in r}function MI(r){return!!r&&"doubleValue"in r&&isNaN(Number(r.doubleValue))}function Fd(r){return!!r&&"mapValue"in r}function Mf(r){var t,n;return((n=(((t=r==null?void 0:r.mapValue)==null?void 0:t.fields)||{})[A_])==null?void 0:n.stringValue)===P_}function ac(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){const e={mapValue:{fields:{}}};return Vs(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=ac(n)),e}if(r.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ac(r.arrayValue.values[t]);return e}return{...r}}function tA(r){return(((r.mapValue||{}).fields||{}).__type__||{}).stringValue===eA}const nA={mapValue:{fields:{[A_]:{stringValue:P_},[dl]:{arrayValue:{}}}}};function oD(r){return"nullValue"in r?Md:"booleanValue"in r?{booleanValue:!1}:"integerValue"in r||"doubleValue"in r?{doubleValue:NaN}:"timestampValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in r?{stringValue:""}:"bytesValue"in r?{bytesValue:""}:"referenceValue"in r?xo(Es.empty(),ae.empty()):"geoPointValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in r?{arrayValue:{}}:"mapValue"in r?Mf(r)?nA:{mapValue:{}}:de(35942,{value:r})}function aD(r){return"nullValue"in r?{booleanValue:!1}:"booleanValue"in r?{doubleValue:NaN}:"integerValue"in r||"doubleValue"in r?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in r?{stringValue:""}:"stringValue"in r?{bytesValue:""}:"bytesValue"in r?xo(Es.empty(),ae.empty()):"referenceValue"in r?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in r?{arrayValue:{}}:"arrayValue"in r?nA:"mapValue"in r?Mf(r)?{mapValue:{}}:cs:de(61959,{value:r})}function LI(r,e){const t=Ss(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?-1:!r.inclusive&&e.inclusive?1:0}function FI(r,e){const t=Ss(r.value,e.value);return t!==0?t:r.inclusive&&!e.inclusive?1:!r.inclusive&&e.inclusive?-1:0}/**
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
 */class Xt{constructor(e){this.value=e}static empty(){return new Xt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!Fd(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ac(t)}setAll(e){let t=dt.emptyPath(),n={},s=[];e.forEach((u,h)=>{if(!t.isImmediateParentOf(h)){const f=this.getFieldsMap(t);this.applyChanges(f,n,s),n={},s=[],t=h.popLast()}u?n[h.lastSegment()]=ac(u):s.push(h.lastSegment())});const a=this.getFieldsMap(t);this.applyChanges(a,n,s)}delete(e){const t=this.field(e.popLast());Fd(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Zr(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];Fd(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){Vs(t,(s,a)=>e[s]=a);for(const s of n)delete e[s]}clone(){return new Xt(ac(this.value))}}function rA(r){const e=[];return Vs(r.fields,(t,n)=>{const s=new dt([t]);if(Fd(n)){const a=rA(n.mapValue).fields;if(a.length===0)e.push(s);else for(const u of a)e.push(s.child(u))}else e.push(s)}),new Nn(e)}/**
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
 */class st{constructor(e,t,n,s,a,u,h){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=a,this.data=u,this.documentState=h}static newInvalidDocument(e){return new st(e,0,Ie.min(),Ie.min(),Ie.min(),Xt.empty(),0)}static newFoundDocument(e,t,n,s){return new st(e,1,t,Ie.min(),n,s,0)}static newNoDocument(e,t){return new st(e,2,t,Ie.min(),Ie.min(),Xt.empty(),0)}static newUnknownDocument(e,t){return new st(e,3,t,Ie.min(),Ie.min(),Xt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Ie.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Xt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Xt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Ie.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof st&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new st(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class As{constructor(e,t){this.position=e,this.inclusive=t}}function UI(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){const a=e[s],u=r.position[s];if(a.field.isKeyField()?n=ae.comparator(ae.fromName(u.referenceValue),t.key):n=Ss(u,t.data.field(a.field)),a.dir==="desc"&&(n*=-1),n!==0)break}return n}function jI(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Zr(r.position[t],e.position[t]))return!1;return!0}/**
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
 */class Rc{constructor(e,t="asc"){this.field=e,this.dir=t}}function lD(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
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
 */class iA{}class Oe extends iA{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new uD(e,t,n):t==="array-contains"?new dD(e,n):t==="in"?new cA(e,n):t==="not-in"?new fD(e,n):t==="array-contains-any"?new pD(e,n):new Oe(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new cD(e,n):new hD(e,n)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Ss(t,this.value)):t!==null&&Ts(this.value)===Ts(t)&&this.matchesComparison(Ss(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return de(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ke extends iA{constructor(e,t){super(),this.filters=e,this.op=t,this.Pe=null}static create(e,t){return new Ke(e,t)}matches(e){return pl(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function pl(r){return r.op==="and"}function vg(r){return r.op==="or"}function R_(r){return sA(r)&&pl(r)}function sA(r){for(const e of r.filters)if(e instanceof Ke)return!1;return!0}function wg(r){if(r instanceof Oe)return r.field.canonicalString()+r.op.toString()+fl(r.value);if(R_(r))return r.filters.map(e=>wg(e)).join(",");{const e=r.filters.map(t=>wg(t)).join(",");return`${r.op}(${e})`}}function oA(r,e){return r instanceof Oe?function(n,s){return s instanceof Oe&&n.op===s.op&&n.field.isEqual(s.field)&&Zr(n.value,s.value)}(r,e):r instanceof Ke?function(n,s){return s instanceof Ke&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((a,u,h)=>a&&oA(u,s.filters[h]),!0):!1}(r,e):void de(19439)}function aA(r,e){const t=r.filters.concat(e);return Ke.create(t,r.op)}function lA(r){return r instanceof Oe?function(t){return`${t.field.canonicalString()} ${t.op} ${fl(t.value)}`}(r):r instanceof Ke?function(t){return t.op.toString()+" {"+t.getFilters().map(lA).join(" ,")+"}"}(r):"Filter"}class uD extends Oe{constructor(e,t,n){super(e,t,n),this.key=ae.fromName(n.referenceValue)}matches(e){const t=ae.comparator(e.key,this.key);return this.matchesComparison(t)}}class cD extends Oe{constructor(e,t){super(e,"in",t),this.keys=uA("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class hD extends Oe{constructor(e,t){super(e,"not-in",t),this.keys=uA("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function uA(r,e){var t;return(((t=e.arrayValue)==null?void 0:t.values)||[]).map(n=>ae.fromName(n.referenceValue))}class dD extends Oe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Pc(t)&&Ac(t.arrayValue,this.value)}}class cA extends Oe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Ac(this.value.arrayValue,t)}}class fD extends Oe{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ac(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ac(this.value.arrayValue,t)}}class pD extends Oe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Pc(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>Ac(this.value.arrayValue,n))}}/**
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
 */class mD{constructor(e,t=null,n=[],s=[],a=null,u=null,h=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=a,this.startAt=u,this.endAt=h,this.Te=null}}function Ig(r,e=null,t=[],n=[],s=null,a=null,u=null){return new mD(r,e,t,n,s,a,u)}function bo(r){const e=he(r);if(e.Te===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>wg(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>function(a){return a.field.canonicalString()+a.dir}(n)).join(","),$c(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>fl(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>fl(n)).join(",")),e.Te=t}return e.Te}function Gc(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!lD(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!oA(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!jI(r.startAt,e.startAt)&&jI(r.endAt,e.endAt)}function nf(r){return ae.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function rf(r,e){return r.filters.filter(t=>t instanceof Oe&&t.field.isEqual(e))}function BI(r,e,t){let n=Md,s=!0;for(const a of rf(r,e)){let u=Md,h=!0;switch(a.op){case"<":case"<=":u=oD(a.value);break;case"==":case"in":case">=":u=a.value;break;case">":u=a.value,h=!1;break;case"!=":case"not-in":u=Md}LI({value:n,inclusive:s},{value:u,inclusive:h})<0&&(n=u,s=h)}if(t!==null){for(let a=0;a<r.orderBy.length;++a)if(r.orderBy[a].field.isEqual(e)){const u=t.position[a];LI({value:n,inclusive:s},{value:u,inclusive:t.inclusive})<0&&(n=u,s=t.inclusive);break}}return{value:n,inclusive:s}}function zI(r,e,t){let n=cs,s=!0;for(const a of rf(r,e)){let u=cs,h=!0;switch(a.op){case">=":case">":u=aD(a.value),h=!1;break;case"==":case"in":case"<=":u=a.value;break;case"<":u=a.value,h=!1;break;case"!=":case"not-in":u=cs}FI({value:n,inclusive:s},{value:u,inclusive:h})>0&&(n=u,s=h)}if(t!==null){for(let a=0;a<r.orderBy.length;++a)if(r.orderBy[a].field.isEqual(e)){const u=t.position[a];FI({value:n,inclusive:s},{value:u,inclusive:t.inclusive})>0&&(n=u,s=t.inclusive);break}}return{value:n,inclusive:s}}/**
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
 */class Ri{constructor(e,t=null,n=[],s=[],a=null,u="F",h=null,f=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=a,this.limitType=u,this.startAt=h,this.endAt=f,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function hA(r,e,t,n,s,a,u,h){return new Ri(r,e,t,n,s,a,u,h)}function bl(r){return new Ri(r)}function qI(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function C_(r){return r.collectionGroup!==null}function el(r){const e=he(r);if(e.Ie===null){e.Ie=[];const t=new Set;for(const a of e.explicitOrderBy)e.Ie.push(a),t.add(a.field.canonicalString());const n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(u){let h=new Qe(dt.comparator);return u.filters.forEach(f=>{f.getFlattenedFilters().forEach(m=>{m.isInequality()&&(h=h.add(m.field))})}),h})(e).forEach(a=>{t.has(a.canonicalString())||a.isKeyField()||e.Ie.push(new Rc(a,n))}),t.has(dt.keyField().canonicalString())||e.Ie.push(new Rc(dt.keyField(),n))}return e.Ie}function yn(r){const e=he(r);return e.Ee||(e.Ee=gD(e,el(r))),e.Ee}function gD(r,e){if(r.limitType==="F")return Ig(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{const a=s.dir==="desc"?"asc":"desc";return new Rc(s.field,a)});const t=r.endAt?new As(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new As(r.startAt.position,r.startAt.inclusive):null;return Ig(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function Eg(r,e){const t=r.filters.concat([e]);return new Ri(r.path,r.collectionGroup,r.explicitOrderBy.slice(),t,r.limit,r.limitType,r.startAt,r.endAt)}function sf(r,e,t){return new Ri(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function Hc(r,e){return Gc(yn(r),yn(e))&&r.limitType===e.limitType}function dA(r){return`${bo(yn(r))}|lt:${r.limitType}`}function Wa(r){return`Query(target=${function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>lA(s)).join(", ")}]`),$c(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>function(u){return`${u.field.canonicalString()} (${u.dir})`}(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>fl(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>fl(s)).join(",")),`Target(${n})`}(yn(r))}; limitType=${r.limitType})`}function Kc(r,e){return e.isFoundDocument()&&function(n,s){const a=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(a):ae.isDocumentKey(n.path)?n.path.isEqual(a):n.path.isImmediateParentOf(a)}(r,e)&&function(n,s){for(const a of el(n))if(!a.field.isKeyField()&&s.data.field(a.field)===null)return!1;return!0}(r,e)&&function(n,s){for(const a of n.filters)if(!a.matches(s))return!1;return!0}(r,e)&&function(n,s){return!(n.startAt&&!function(u,h,f){const m=UI(u,h,f);return u.inclusive?m<=0:m<0}(n.startAt,el(n),s)||n.endAt&&!function(u,h,f){const m=UI(u,h,f);return u.inclusive?m>=0:m>0}(n.endAt,el(n),s))}(r,e)}function fA(r){return r.collectionGroup||(r.path.length%2==1?r.path.lastSegment():r.path.get(r.path.length-2))}function pA(r){return(e,t)=>{let n=!1;for(const s of el(r)){const a=_D(s,e,t);if(a!==0)return a;n=n||s.field.isKeyField()}return 0}}function _D(r,e,t){const n=r.field.isKeyField()?ae.comparator(e.key,t.key):function(a,u,h){const f=u.data.field(a),m=h.data.field(a);return f!==null&&m!==null?Ss(f,m):de(42886)}(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return de(19790,{direction:r.dir})}}/**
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
 */class Ci{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(const[s,a]of n)if(this.equalsFn(s,e))return a}}has(e){return this.get(e)!==void 0}set(e,t){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let a=0;a<s.length;a++)if(this.equalsFn(s[a][0],e))return void(s[a]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Vs(this.inner,(t,n)=>{for(const[s,a]of n)e(s,a)})}isEmpty(){return KS(this.inner)}size(){return this.innerSize}}/**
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
 */const yD=new tt(ae.comparator);function xn(){return yD}const mA=new tt(ae.comparator);function Hu(...r){let e=mA;for(const t of r)e=e.insert(t.key,t);return e}function gA(r){let e=mA;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function Wr(){return lc()}function _A(){return lc()}function lc(){return new Ci(r=>r.toString(),(r,e)=>r.isEqual(e))}const vD=new tt(ae.comparator),wD=new Qe(ae.comparator);function Ne(...r){let e=wD;for(const t of r)e=e.add(t);return e}const ID=new Qe(Ce);function k_(){return ID}/**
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
 */function N_(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:wc(e)?"-0":e}}function yA(r){return{integerValue:""+r}}function vA(r,e){return LS(e)?yA(e):N_(r,e)}/**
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
 */class Lf{constructor(){this._=void 0}}function ED(r,e,t){return r instanceof ml?function(s,a){const u={fields:{[YS]:{stringValue:JS},[ZS]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return a&&Vf(a)&&(a=Of(a)),a&&(u.fields[XS]=a),{mapValue:u}}(t,e):r instanceof Do?IA(r,e):r instanceof Vo?EA(r,e):function(s,a){const u=wA(s,a),h=$I(u)+$I(s.Ae);return yg(u)&&yg(s.Ae)?yA(h):N_(s.serializer,h)}(r,e)}function TD(r,e,t){return r instanceof Do?IA(r,e):r instanceof Vo?EA(r,e):t}function wA(r,e){return r instanceof gl?function(n){return yg(n)||function(a){return!!a&&"doubleValue"in a}(n)}(e)?e:{integerValue:0}:null}class ml extends Lf{}class Do extends Lf{constructor(e){super(),this.elements=e}}function IA(r,e){const t=TA(e);for(const n of r.elements)t.some(s=>Zr(s,n))||t.push(n);return{arrayValue:{values:t}}}class Vo extends Lf{constructor(e){super(),this.elements=e}}function EA(r,e){let t=TA(e);for(const n of r.elements)t=t.filter(s=>!Zr(s,n));return{arrayValue:{values:t}}}class gl extends Lf{constructor(e,t){super(),this.serializer=e,this.Ae=t}}function $I(r){return ct(r.integerValue||r.doubleValue)}function TA(r){return Pc(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}/**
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
 */class Qc{constructor(e,t){this.field=e,this.transform=t}}function SD(r,e){return r.field.isEqual(e.field)&&function(n,s){return n instanceof Do&&s instanceof Do||n instanceof Vo&&s instanceof Vo?ol(n.elements,s.elements,Zr):n instanceof gl&&s instanceof gl?Zr(n.Ae,s.Ae):n instanceof ml&&s instanceof ml}(r.transform,e.transform)}class AD{constructor(e,t){this.version=e,this.transformResults=t}}class ft{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new ft}static exists(e){return new ft(void 0,e)}static updateTime(e){return new ft(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ud(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}class Ff{}function SA(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new Vl(r.key,ft.none()):new Dl(r.key,r.data,ft.none());{const t=r.data,n=Xt.empty();let s=new Qe(dt.comparator);for(let a of e.fields)if(!s.has(a)){let u=t.field(a);u===null&&a.length>1&&(a=a.popLast(),u=t.field(a)),u===null?n.delete(a):n.set(a,u),s=s.add(a)}return new ki(r.key,n,new Nn(s.toArray()),ft.none())}}function PD(r,e,t){r instanceof Dl?function(s,a,u){const h=s.value.clone(),f=GI(s.fieldTransforms,a,u.transformResults);h.setAll(f),a.convertToFoundDocument(u.version,h).setHasCommittedMutations()}(r,e,t):r instanceof ki?function(s,a,u){if(!Ud(s.precondition,a))return void a.convertToUnknownDocument(u.version);const h=GI(s.fieldTransforms,a,u.transformResults),f=a.data;f.setAll(AA(s)),f.setAll(h),a.convertToFoundDocument(u.version,f).setHasCommittedMutations()}(r,e,t):function(s,a,u){a.convertToNoDocument(u.version).setHasCommittedMutations()}(0,e,t)}function uc(r,e,t,n){return r instanceof Dl?function(a,u,h,f){if(!Ud(a.precondition,u))return h;const m=a.value.clone(),y=HI(a.fieldTransforms,f,u);return m.setAll(y),u.convertToFoundDocument(u.version,m).setHasLocalMutations(),null}(r,e,t,n):r instanceof ki?function(a,u,h,f){if(!Ud(a.precondition,u))return h;const m=HI(a.fieldTransforms,f,u),y=u.data;return y.setAll(AA(a)),y.setAll(m),u.convertToFoundDocument(u.version,y).setHasLocalMutations(),h===null?null:h.unionWith(a.fieldMask.fields).unionWith(a.fieldTransforms.map(w=>w.field))}(r,e,t,n):function(a,u,h){return Ud(a.precondition,u)?(u.convertToNoDocument(u.version).setHasLocalMutations(),null):h}(r,e,t)}function RD(r,e){let t=null;for(const n of r.fieldTransforms){const s=e.data.field(n.field),a=wA(n.transform,s||null);a!=null&&(t===null&&(t=Xt.empty()),t.set(n.field,a))}return t||null}function WI(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&ol(n,s,(a,u)=>SD(a,u))}(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}class Dl extends Ff{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class ki extends Ff{constructor(e,t,n,s,a=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=a,this.type=1}getFieldMask(){return this.fieldMask}}function AA(r){const e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const n=r.data.field(t);e.set(t,n)}}),e}function GI(r,e,t){const n=new Map;_e(r.length===t.length,32656,{Re:t.length,Ve:r.length});for(let s=0;s<t.length;s++){const a=r[s],u=a.transform,h=e.data.field(a.field);n.set(a.field,TD(u,h,t[s]))}return n}function HI(r,e,t){const n=new Map;for(const s of r){const a=s.transform,u=t.data.field(s.field);n.set(s.field,ED(a,u,e))}return n}class Vl extends Ff{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class x_ extends Ff{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class b_{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){const n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const a=this.mutations[s];a.key.isEqual(e.key)&&PD(a,e,n[s])}}applyToLocalView(e,t){for(const n of this.baseMutations)n.key.isEqual(e.key)&&(t=uc(n,e,t,this.localWriteTime));for(const n of this.mutations)n.key.isEqual(e.key)&&(t=uc(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const n=_A();return this.mutations.forEach(s=>{const a=e.get(s.key),u=a.overlayedDocument;let h=this.applyToLocalView(u,a.mutatedFields);h=t.has(s.key)?null:h;const f=SA(u,h);f!==null&&n.set(s.key,f),u.isValidDocument()||u.convertToNoDocument(Ie.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),Ne())}isEqual(e){return this.batchId===e.batchId&&ol(this.mutations,e.mutations,(t,n)=>WI(t,n))&&ol(this.baseMutations,e.baseMutations,(t,n)=>WI(t,n))}}class D_{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){_e(e.mutations.length===n.length,58842,{me:e.mutations.length,fe:n.length});let s=function(){return vD}();const a=e.mutations;for(let u=0;u<a.length;u++)s=s.insert(a[u].key,n[u].version);return new D_(e,t,n,s)}}/**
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
 */class CD{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var kt,ze;function PA(r){switch(r){case W.OK:return de(64938);case W.CANCELLED:case W.UNKNOWN:case W.DEADLINE_EXCEEDED:case W.RESOURCE_EXHAUSTED:case W.INTERNAL:case W.UNAVAILABLE:case W.UNAUTHENTICATED:return!1;case W.INVALID_ARGUMENT:case W.NOT_FOUND:case W.ALREADY_EXISTS:case W.PERMISSION_DENIED:case W.FAILED_PRECONDITION:case W.ABORTED:case W.OUT_OF_RANGE:case W.UNIMPLEMENTED:case W.DATA_LOSS:return!0;default:return de(15467,{code:r})}}function RA(r){if(r===void 0)return St("GRPC error has no .code"),W.UNKNOWN;switch(r){case kt.OK:return W.OK;case kt.CANCELLED:return W.CANCELLED;case kt.UNKNOWN:return W.UNKNOWN;case kt.DEADLINE_EXCEEDED:return W.DEADLINE_EXCEEDED;case kt.RESOURCE_EXHAUSTED:return W.RESOURCE_EXHAUSTED;case kt.INTERNAL:return W.INTERNAL;case kt.UNAVAILABLE:return W.UNAVAILABLE;case kt.UNAUTHENTICATED:return W.UNAUTHENTICATED;case kt.INVALID_ARGUMENT:return W.INVALID_ARGUMENT;case kt.NOT_FOUND:return W.NOT_FOUND;case kt.ALREADY_EXISTS:return W.ALREADY_EXISTS;case kt.PERMISSION_DENIED:return W.PERMISSION_DENIED;case kt.FAILED_PRECONDITION:return W.FAILED_PRECONDITION;case kt.ABORTED:return W.ABORTED;case kt.OUT_OF_RANGE:return W.OUT_OF_RANGE;case kt.UNIMPLEMENTED:return W.UNIMPLEMENTED;case kt.DATA_LOSS:return W.DATA_LOSS;default:return de(39323,{code:r})}}(ze=kt||(kt={}))[ze.OK=0]="OK",ze[ze.CANCELLED=1]="CANCELLED",ze[ze.UNKNOWN=2]="UNKNOWN",ze[ze.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ze[ze.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ze[ze.NOT_FOUND=5]="NOT_FOUND",ze[ze.ALREADY_EXISTS=6]="ALREADY_EXISTS",ze[ze.PERMISSION_DENIED=7]="PERMISSION_DENIED",ze[ze.UNAUTHENTICATED=16]="UNAUTHENTICATED",ze[ze.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ze[ze.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ze[ze.ABORTED=10]="ABORTED",ze[ze.OUT_OF_RANGE=11]="OUT_OF_RANGE",ze[ze.UNIMPLEMENTED=12]="UNIMPLEMENTED",ze[ze.INTERNAL=13]="INTERNAL",ze[ze.UNAVAILABLE=14]="UNAVAILABLE",ze[ze.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function CA(){return new TextEncoder}/**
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
 */const kD=new ps([4294967295,4294967295],0);function KI(r){const e=CA().encode(r),t=new wS;return t.update(e),new Uint8Array(t.digest())}function QI(r){const e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),a=e.getUint32(12,!0);return[new ps([t,n],0),new ps([s,a],0)]}class O_{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Ku(`Invalid padding: ${t}`);if(n<0)throw new Ku(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Ku(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Ku(`Invalid padding when bitmap length is 0: ${t}`);this.ge=8*e.length-t,this.pe=ps.fromNumber(this.ge)}ye(e,t,n){let s=e.add(t.multiply(ps.fromNumber(n)));return s.compare(kD)===1&&(s=new ps([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const t=KI(e),[n,s]=QI(t);for(let a=0;a<this.hashCount;a++){const u=this.ye(n,s,a);if(!this.we(u))return!1}return!0}static create(e,t,n){const s=e%8==0?0:8-e%8,a=new Uint8Array(Math.ceil(e/8)),u=new O_(a,s,t);return n.forEach(h=>u.insert(h)),u}insert(e){if(this.ge===0)return;const t=KI(e),[n,s]=QI(t);for(let a=0;a<this.hashCount;a++){const u=this.ye(n,s,a);this.Se(u)}}Se(e){const t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}}class Ku extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Jc{constructor(e,t,n,s,a){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.resolvedLimboDocuments=a}static createSynthesizedRemoteEventForCurrentChange(e,t,n){const s=new Map;return s.set(e,Yc.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new Jc(Ie.min(),s,new tt(Ce),xn(),Ne())}}class Yc{constructor(e,t,n,s,a){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=a}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new Yc(n,t,Ne(),Ne(),Ne())}}/**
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
 */class jd{constructor(e,t,n,s){this.be=e,this.removedTargetIds=t,this.key=n,this.De=s}}class kA{constructor(e,t){this.targetId=e,this.Ce=t}}class NA{constructor(e,t,n=vt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}}class JI{constructor(){this.ve=0,this.Fe=YI(),this.Me=vt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ne(),t=Ne(),n=Ne();return this.Fe.forEach((s,a)=>{switch(a){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:de(38017,{changeType:a})}}),new Yc(this.Me,this.xe,e,t,n)}qe(){this.Oe=!1,this.Fe=YI()}Qe(e,t){this.Oe=!0,this.Fe=this.Fe.insert(e,t)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,_e(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class ND{constructor(e){this.Ge=e,this.ze=new Map,this.je=xn(),this.Je=Ed(),this.He=Ed(),this.Ye=new tt(Ce)}Ze(e){for(const t of e.be)e.De&&e.De.isFoundDocument()?this.Xe(t,e.De):this.et(t,e.key,e.De);for(const t of e.removedTargetIds)this.et(t,e.key,e.De)}tt(e){this.forEachTarget(e,t=>{const n=this.nt(t);switch(e.state){case 0:this.rt(t)&&n.Le(e.resumeToken);break;case 1:n.Ke(),n.Ne||n.qe(),n.Le(e.resumeToken);break;case 2:n.Ke(),n.Ne||this.removeTarget(t);break;case 3:this.rt(t)&&(n.We(),n.Le(e.resumeToken));break;case 4:this.rt(t)&&(this.it(t),n.Le(e.resumeToken));break;default:de(56790,{state:e.state})}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ze.forEach((n,s)=>{this.rt(s)&&t(s)})}st(e){const t=e.targetId,n=e.Ce.count,s=this.ot(t);if(s){const a=s.target;if(nf(a))if(n===0){const u=new ae(a.path);this.et(t,u,st.newNoDocument(u,Ie.min()))}else _e(n===1,20013,{expectedCount:n});else{const u=this._t(t);if(u!==n){const h=this.ut(e),f=h?this.ct(h,e,u):1;if(f!==0){this.it(t);const m=f===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(t,m)}}}}}ut(e){const t=e.Ce.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:n="",padding:s=0},hashCount:a=0}=t;let u,h;try{u=Si(n).toUint8Array()}catch(f){if(f instanceof QS)return Xr("Decoding the base64 bloom filter in existence filter failed ("+f.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw f}try{h=new O_(u,s,a)}catch(f){return Xr(f instanceof Ku?"BloomFilter error: ":"Applying bloom filter failed: ",f),null}return h.ge===0?null:h}ct(e,t,n){return t.Ce.count===n-this.Pt(e,t.targetId)?0:2}Pt(e,t){const n=this.Ge.getRemoteKeysForTarget(t);let s=0;return n.forEach(a=>{const u=this.Ge.ht(),h=`projects/${u.projectId}/databases/${u.database}/documents/${a.path.canonicalString()}`;e.mightContain(h)||(this.et(t,a,null),s++)}),s}Tt(e){const t=new Map;this.ze.forEach((a,u)=>{const h=this.ot(u);if(h){if(a.current&&nf(h.target)){const f=new ae(h.target.path);this.It(f).has(u)||this.Et(u,f)||this.et(u,f,st.newNoDocument(f,e))}a.Be&&(t.set(u,a.ke()),a.qe())}});let n=Ne();this.He.forEach((a,u)=>{let h=!0;u.forEachWhile(f=>{const m=this.ot(f);return!m||m.purpose==="TargetPurposeLimboResolution"||(h=!1,!1)}),h&&(n=n.add(a))}),this.je.forEach((a,u)=>u.setReadTime(e));const s=new Jc(e,t,this.Ye,this.je,n);return this.je=xn(),this.Je=Ed(),this.He=Ed(),this.Ye=new tt(Ce),s}Xe(e,t){if(!this.rt(e))return;const n=this.Et(e,t.key)?2:0;this.nt(e).Qe(t.key,n),this.je=this.je.insert(t.key,t),this.Je=this.Je.insert(t.key,this.It(t.key).add(e)),this.He=this.He.insert(t.key,this.dt(t.key).add(e))}et(e,t,n){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,t)?s.Qe(t,1):s.$e(t),this.He=this.He.insert(t,this.dt(t).delete(e)),this.He=this.He.insert(t,this.dt(t).add(e)),n&&(this.je=this.je.insert(t,n))}removeTarget(e){this.ze.delete(e)}_t(e){const t=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let t=this.ze.get(e);return t||(t=new JI,this.ze.set(e,t)),t}dt(e){let t=this.He.get(e);return t||(t=new Qe(Ce),this.He=this.He.insert(e,t)),t}It(e){let t=this.Je.get(e);return t||(t=new Qe(Ce),this.Je=this.Je.insert(e,t)),t}rt(e){const t=this.ot(e)!==null;return t||Z("WatchChangeAggregator","Detected inactive target",e),t}ot(e){const t=this.ze.get(e);return t&&t.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new JI),this.Ge.getRemoteKeysForTarget(e).forEach(t=>{this.et(e,t,null)})}Et(e,t){return this.Ge.getRemoteKeysForTarget(e).has(t)}}function Ed(){return new tt(ae.comparator)}function YI(){return new tt(ae.comparator)}const xD={asc:"ASCENDING",desc:"DESCENDING"},bD={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},DD={and:"AND",or:"OR"};class VD{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Tg(r,e){return r.useProto3Json||$c(e)?e:{value:e}}function _l(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function xA(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function OD(r,e){return _l(r,e.toTimestamp())}function At(r){return _e(!!r,49232),Ie.fromTimestamp(function(t){const n=Ti(t);return new Ge(n.seconds,n.nanos)}(r))}function M_(r,e){return Sg(r,e).canonicalString()}function Sg(r,e){const t=function(s){return new Ve(["projects",s.projectId,"databases",s.database])}(r).child("documents");return e===void 0?t:t.child(e)}function bA(r){const e=Ve.fromString(r);return _e(zA(e),10190,{key:e.toString()}),e}function Cc(r,e){return M_(r.databaseId,e.path)}function Kr(r,e){const t=bA(e);if(t.get(1)!==r.databaseId.projectId)throw new J(W.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new J(W.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new ae(OA(t))}function DA(r,e){return M_(r.databaseId,e)}function VA(r){const e=bA(r);return e.length===4?Ve.emptyPath():OA(e)}function Ag(r){return new Ve(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function OA(r){return _e(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function XI(r,e,t){return{name:Cc(r,e),fields:t.value.mapValue.fields}}function MA(r,e,t){const n=Kr(r,e.name),s=At(e.updateTime),a=e.createTime?At(e.createTime):Ie.min(),u=new Xt({mapValue:{fields:e.fields}}),h=st.newFoundDocument(n,s,a,u);return t&&h.setHasCommittedMutations(),t?h.setHasCommittedMutations():h}function MD(r,e){return"found"in e?function(n,s){_e(!!s.found,43571),s.found.name,s.found.updateTime;const a=Kr(n,s.found.name),u=At(s.found.updateTime),h=s.found.createTime?At(s.found.createTime):Ie.min(),f=new Xt({mapValue:{fields:s.found.fields}});return st.newFoundDocument(a,u,h,f)}(r,e):"missing"in e?function(n,s){_e(!!s.missing,3894),_e(!!s.readTime,22933);const a=Kr(n,s.missing),u=At(s.readTime);return st.newNoDocument(a,u)}(r,e):de(7234,{result:e})}function LD(r,e){let t;if("targetChange"in e){e.targetChange;const n=function(m){return m==="NO_CHANGE"?0:m==="ADD"?1:m==="REMOVE"?2:m==="CURRENT"?3:m==="RESET"?4:de(39313,{state:m})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],a=function(m,y){return m.useProto3Json?(_e(y===void 0||typeof y=="string",58123),vt.fromBase64String(y||"")):(_e(y===void 0||y instanceof Buffer||y instanceof Uint8Array,16193),vt.fromUint8Array(y||new Uint8Array))}(r,e.targetChange.resumeToken),u=e.targetChange.cause,h=u&&function(m){const y=m.code===void 0?W.UNKNOWN:RA(m.code);return new J(y,m.message||"")}(u);t=new NA(n,s,a,h||null)}else if("documentChange"in e){e.documentChange;const n=e.documentChange;n.document,n.document.name,n.document.updateTime;const s=Kr(r,n.document.name),a=At(n.document.updateTime),u=n.document.createTime?At(n.document.createTime):Ie.min(),h=new Xt({mapValue:{fields:n.document.fields}}),f=st.newFoundDocument(s,a,u,h),m=n.targetIds||[],y=n.removedTargetIds||[];t=new jd(m,y,f.key,f)}else if("documentDelete"in e){e.documentDelete;const n=e.documentDelete;n.document;const s=Kr(r,n.document),a=n.readTime?At(n.readTime):Ie.min(),u=st.newNoDocument(s,a),h=n.removedTargetIds||[];t=new jd([],h,u.key,u)}else if("documentRemove"in e){e.documentRemove;const n=e.documentRemove;n.document;const s=Kr(r,n.document),a=n.removedTargetIds||[];t=new jd([],a,s,null)}else{if(!("filter"in e))return de(11601,{Rt:e});{e.filter;const n=e.filter;n.targetId;const{count:s=0,unchangedNames:a}=n,u=new CD(s,a),h=n.targetId;t=new kA(h,u)}}return t}function kc(r,e){let t;if(e instanceof Dl)t={update:XI(r,e.key,e.value)};else if(e instanceof Vl)t={delete:Cc(r,e.key)};else if(e instanceof ki)t={update:XI(r,e.key,e.data),updateMask:qD(e.fieldMask)};else{if(!(e instanceof x_))return de(16599,{Vt:e.type});t={verify:Cc(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>function(a,u){const h=u.transform;if(h instanceof ml)return{fieldPath:u.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(h instanceof Do)return{fieldPath:u.field.canonicalString(),appendMissingElements:{values:h.elements}};if(h instanceof Vo)return{fieldPath:u.field.canonicalString(),removeAllFromArray:{values:h.elements}};if(h instanceof gl)return{fieldPath:u.field.canonicalString(),increment:h.Ae};throw de(20930,{transform:u.transform})}(0,n))),e.precondition.isNone||(t.currentDocument=function(s,a){return a.updateTime!==void 0?{updateTime:OD(s,a.updateTime)}:a.exists!==void 0?{exists:a.exists}:de(27497)}(r,e.precondition)),t}function Pg(r,e){const t=e.currentDocument?function(a){return a.updateTime!==void 0?ft.updateTime(At(a.updateTime)):a.exists!==void 0?ft.exists(a.exists):ft.none()}(e.currentDocument):ft.none(),n=e.updateTransforms?e.updateTransforms.map(s=>function(u,h){let f=null;if("setToServerValue"in h)_e(h.setToServerValue==="REQUEST_TIME",16630,{proto:h}),f=new ml;else if("appendMissingElements"in h){const y=h.appendMissingElements.values||[];f=new Do(y)}else if("removeAllFromArray"in h){const y=h.removeAllFromArray.values||[];f=new Vo(y)}else"increment"in h?f=new gl(u,h.increment):de(16584,{proto:h});const m=dt.fromServerFormat(h.fieldPath);return new Qc(m,f)}(r,s)):[];if(e.update){e.update.name;const s=Kr(r,e.update.name),a=new Xt({mapValue:{fields:e.update.fields}});if(e.updateMask){const u=function(f){const m=f.fieldPaths||[];return new Nn(m.map(y=>dt.fromServerFormat(y)))}(e.updateMask);return new ki(s,a,u,t,n)}return new Dl(s,a,t,n)}if(e.delete){const s=Kr(r,e.delete);return new Vl(s,t)}if(e.verify){const s=Kr(r,e.verify);return new x_(s,t)}return de(1463,{proto:e})}function FD(r,e){return r&&r.length>0?(_e(e!==void 0,14353),r.map(t=>function(s,a){let u=s.updateTime?At(s.updateTime):At(a);return u.isEqual(Ie.min())&&(u=At(a)),new AD(u,s.transformResults||[])}(t,e))):[]}function LA(r,e){return{documents:[DA(r,e.path)]}}function FA(r,e){const t={structuredQuery:{}},n=e.path;let s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=DA(r,s);const a=function(m){if(m.length!==0)return BA(Ke.create(m,"and"))}(e.filters);a&&(t.structuredQuery.where=a);const u=function(m){if(m.length!==0)return m.map(y=>function(E){return{field:Ga(E.field),direction:jD(E.dir)}}(y))}(e.orderBy);u&&(t.structuredQuery.orderBy=u);const h=Tg(r,e.limit);return h!==null&&(t.structuredQuery.limit=h),e.startAt&&(t.structuredQuery.startAt=function(m){return{before:m.inclusive,values:m.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(m){return{before:!m.inclusive,values:m.position}}(e.endAt)),{ft:t,parent:s}}function UA(r){let e=VA(r.parent);const t=r.structuredQuery,n=t.from?t.from.length:0;let s=null;if(n>0){_e(n===1,65062);const y=t.from[0];y.allDescendants?s=y.collectionId:e=e.child(y.collectionId)}let a=[];t.where&&(a=function(w){const E=jA(w);return E instanceof Ke&&R_(E)?E.getFilters():[E]}(t.where));let u=[];t.orderBy&&(u=function(w){return w.map(E=>function(V){return new Rc(Ha(V.field),function(L){switch(L){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(V.direction))}(E))}(t.orderBy));let h=null;t.limit&&(h=function(w){let E;return E=typeof w=="object"?w.value:w,$c(E)?null:E}(t.limit));let f=null;t.startAt&&(f=function(w){const E=!!w.before,N=w.values||[];return new As(N,E)}(t.startAt));let m=null;return t.endAt&&(m=function(w){const E=!w.before,N=w.values||[];return new As(N,E)}(t.endAt)),hA(e,s,u,a,h,"F",f,m)}function UD(r,e){const t=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return de(28987,{purpose:s})}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function jA(r){return r.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const n=Ha(t.unaryFilter.field);return Oe.create(n,"==",{doubleValue:NaN});case"IS_NULL":const s=Ha(t.unaryFilter.field);return Oe.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const a=Ha(t.unaryFilter.field);return Oe.create(a,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const u=Ha(t.unaryFilter.field);return Oe.create(u,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return de(61313);default:return de(60726)}}(r):r.fieldFilter!==void 0?function(t){return Oe.create(Ha(t.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return de(58110);default:return de(50506)}}(t.fieldFilter.op),t.fieldFilter.value)}(r):r.compositeFilter!==void 0?function(t){return Ke.create(t.compositeFilter.filters.map(n=>jA(n)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return de(1026)}}(t.compositeFilter.op))}(r):de(30097,{filter:r})}function jD(r){return xD[r]}function BD(r){return bD[r]}function zD(r){return DD[r]}function Ga(r){return{fieldPath:r.canonicalString()}}function Ha(r){return dt.fromServerFormat(r.fieldPath)}function BA(r){return r instanceof Oe?function(t){if(t.op==="=="){if(MI(t.value))return{unaryFilter:{field:Ga(t.field),op:"IS_NAN"}};if(OI(t.value))return{unaryFilter:{field:Ga(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(MI(t.value))return{unaryFilter:{field:Ga(t.field),op:"IS_NOT_NAN"}};if(OI(t.value))return{unaryFilter:{field:Ga(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ga(t.field),op:BD(t.op),value:t.value}}}(r):r instanceof Ke?function(t){const n=t.getFilters().map(s=>BA(s));return n.length===1?n[0]:{compositeFilter:{op:zD(t.op),filters:n}}}(r):de(54877,{filter:r})}function qD(r){const e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function zA(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}/**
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
 */class vi{constructor(e,t,n,s,a=Ie.min(),u=Ie.min(),h=vt.EMPTY_BYTE_STRING,f=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=a,this.lastLimboFreeSnapshotVersion=u,this.resumeToken=h,this.expectedCount=f}withSequenceNumber(e){return new vi(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new vi(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new vi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new vi(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class qA{constructor(e){this.yt=e}}function $D(r,e){let t;if(e.document)t=MA(r.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const n=ae.fromSegments(e.noDocument.path),s=Mo(e.noDocument.readTime);t=st.newNoDocument(n,s),e.hasCommittedMutations&&t.setHasCommittedMutations()}else{if(!e.unknownDocument)return de(56709);{const n=ae.fromSegments(e.unknownDocument.path),s=Mo(e.unknownDocument.version);t=st.newUnknownDocument(n,s)}}return e.readTime&&t.setReadTime(function(s){const a=new Ge(s[0],s[1]);return Ie.fromTimestamp(a)}(e.readTime)),t}function ZI(r,e){const t=e.key,n={prefixPath:t.getCollectionPath().popLast().toArray(),collectionGroup:t.collectionGroup,documentId:t.path.lastSegment(),readTime:of(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())n.document=function(a,u){return{name:Cc(a,u.key),fields:u.data.value.mapValue.fields,updateTime:_l(a,u.version.toTimestamp()),createTime:_l(a,u.createTime.toTimestamp())}}(r.yt,e);else if(e.isNoDocument())n.noDocument={path:t.path.toArray(),readTime:Oo(e.version)};else{if(!e.isUnknownDocument())return de(57904,{document:e});n.unknownDocument={path:t.path.toArray(),version:Oo(e.version)}}return n}function of(r){const e=r.toTimestamp();return[e.seconds,e.nanoseconds]}function Oo(r){const e=r.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Mo(r){const e=new Ge(r.seconds,r.nanoseconds);return Ie.fromTimestamp(e)}function _o(r,e){const t=(e.baseMutations||[]).map(a=>Pg(r.yt,a));for(let a=0;a<e.mutations.length-1;++a){const u=e.mutations[a];if(a+1<e.mutations.length&&e.mutations[a+1].transform!==void 0){const h=e.mutations[a+1];u.updateTransforms=h.transform.fieldTransforms,e.mutations.splice(a+1,1),++a}}const n=e.mutations.map(a=>Pg(r.yt,a)),s=Ge.fromMillis(e.localWriteTimeMs);return new b_(e.batchId,s,t,n)}function Qu(r){const e=Mo(r.readTime),t=r.lastLimboFreeSnapshotVersion!==void 0?Mo(r.lastLimboFreeSnapshotVersion):Ie.min();let n;return n=function(a){return a.documents!==void 0}(r.query)?function(a){const u=a.documents.length;return _e(u===1,1966,{count:u}),yn(bl(VA(a.documents[0])))}(r.query):function(a){return yn(UA(a))}(r.query),new vi(n,r.targetId,"TargetPurposeListen",r.lastListenSequenceNumber,e,t,vt.fromBase64String(r.resumeToken))}function $A(r,e){const t=Oo(e.snapshotVersion),n=Oo(e.lastLimboFreeSnapshotVersion);let s;s=nf(e.target)?LA(r.yt,e.target):FA(r.yt,e.target).ft;const a=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:bo(e.target),readTime:t,resumeToken:a,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:n,query:s}}function L_(r){const e=UA({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?sf(e,e.limit,"L"):e}function Bm(r,e){return new V_(e.largestBatchId,Pg(r.yt,e.overlayMutation))}function eE(r,e){const t=e.path.lastSegment();return[r,un(e.path.popLast()),t]}function tE(r,e,t,n){return{indexId:r,uid:e,sequenceNumber:t,readTime:Oo(n.readTime),documentKey:un(n.documentKey.path),largestBatchId:n.largestBatchId}}/**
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
 */class WD{getBundleMetadata(e,t){return nE(e).get(t).next(n=>{if(n)return function(a){return{id:a.bundleId,createTime:Mo(a.createTime),version:a.version}}(n)})}saveBundleMetadata(e,t){return nE(e).put(function(s){return{bundleId:s.id,createTime:Oo(At(s.createTime)),version:s.version}}(t))}getNamedQuery(e,t){return rE(e).get(t).next(n=>{if(n)return function(a){return{name:a.name,query:L_(a.bundledQuery),readTime:Mo(a.readTime)}}(n)})}saveNamedQuery(e,t){return rE(e).put(function(s){return{name:s.name,readTime:Oo(At(s.readTime)),bundledQuery:s.bundledQuery}}(t))}}function nE(r){return Ft(r,xf)}function rE(r){return Ft(r,bf)}/**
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
 */class Uf{constructor(e,t){this.serializer=e,this.userId=t}static wt(e,t){const n=t.uid||"";return new Uf(e,n)}getOverlay(e,t){return Fu(e).get(eE(this.userId,t)).next(n=>n?Bm(this.serializer,n):null)}getOverlays(e,t){const n=Wr();return j.forEach(t,s=>this.getOverlay(e,s).next(a=>{a!==null&&n.set(s,a)})).next(()=>n)}saveOverlays(e,t,n){const s=[];return n.forEach((a,u)=>{const h=new V_(t,u);s.push(this.St(e,h))}),j.waitFor(s)}removeOverlaysForBatchId(e,t,n){const s=new Set;t.forEach(u=>s.add(un(u.getCollectionPath())));const a=[];return s.forEach(u=>{const h=IDBKeyRange.bound([this.userId,u,n],[this.userId,u,n+1],!1,!0);a.push(Fu(e).Z(pg,h))}),j.waitFor(a)}getOverlaysForCollection(e,t,n){const s=Wr(),a=un(t),u=IDBKeyRange.bound([this.userId,a,n],[this.userId,a,Number.POSITIVE_INFINITY],!0);return Fu(e).J(pg,u).next(h=>{for(const f of h){const m=Bm(this.serializer,f);s.set(m.getKey(),m)}return s})}getOverlaysForCollectionGroup(e,t,n,s){const a=Wr();let u;const h=IDBKeyRange.bound([this.userId,t,n],[this.userId,t,Number.POSITIVE_INFINITY],!0);return Fu(e).ee({index:qS,range:h},(f,m,y)=>{const w=Bm(this.serializer,m);a.size()<s||w.largestBatchId===u?(a.set(w.getKey(),w),u=w.largestBatchId):y.done()}).next(()=>a)}St(e,t){return Fu(e).put(function(s,a,u){const[h,f,m]=eE(a,u.mutation.key);return{userId:a,collectionPath:f,documentId:m,collectionGroup:u.mutation.key.getCollectionGroup(),largestBatchId:u.largestBatchId,overlayMutation:kc(s.yt,u.mutation)}}(this.serializer,this.userId,t))}}function Fu(r){return Ft(r,Df)}/**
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
 */class GD{bt(e){return Ft(e,T_)}getSessionToken(e){return this.bt(e).get("sessionToken").next(t=>{const n=t==null?void 0:t.value;return n?vt.fromUint8Array(n):vt.EMPTY_BYTE_STRING})}setSessionToken(e,t){return this.bt(e).put({name:"sessionToken",value:t.toUint8Array()})}}/**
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
 */class yo{constructor(){}Dt(e,t){this.Ct(e,t),t.vt()}Ct(e,t){if("nullValue"in e)this.Ft(t,5);else if("booleanValue"in e)this.Ft(t,10),t.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(t,15),t.Mt(ct(e.integerValue));else if("doubleValue"in e){const n=ct(e.doubleValue);isNaN(n)?this.Ft(t,13):(this.Ft(t,15),wc(n)?t.Mt(0):t.Mt(n))}else if("timestampValue"in e){let n=e.timestampValue;this.Ft(t,20),typeof n=="string"&&(n=Ti(n)),t.xt(`${n.seconds||""}`),t.Mt(n.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,t),this.Nt(t);else if("bytesValue"in e)this.Ft(t,30),t.Bt(Si(e.bytesValue)),this.Nt(t);else if("referenceValue"in e)this.Lt(e.referenceValue,t);else if("geoPointValue"in e){const n=e.geoPointValue;this.Ft(t,45),t.Mt(n.latitude||0),t.Mt(n.longitude||0)}else"mapValue"in e?tA(e)?this.Ft(t,Number.MAX_SAFE_INTEGER):Mf(e)?this.kt(e.mapValue,t):(this.qt(e.mapValue,t),this.Nt(t)):"arrayValue"in e?(this.Qt(e.arrayValue,t),this.Nt(t)):de(19022,{$t:e})}Ot(e,t){this.Ft(t,25),this.Ut(e,t)}Ut(e,t){t.xt(e)}qt(e,t){const n=e.fields||{};this.Ft(t,55);for(const s of Object.keys(n))this.Ot(s,t),this.Ct(n[s],t)}kt(e,t){var u,h;const n=e.fields||{};this.Ft(t,53);const s=dl,a=((h=(u=n[s].arrayValue)==null?void 0:u.values)==null?void 0:h.length)||0;this.Ft(t,15),t.Mt(ct(a)),this.Ot(s,t),this.Ct(n[s],t)}Qt(e,t){const n=e.values||[];this.Ft(t,50);for(const s of n)this.Ct(s,t)}Lt(e,t){this.Ft(t,37),ae.fromName(e).path.forEach(n=>{this.Ft(t,60),this.Ut(n,t)})}Ft(e,t){e.Mt(t)}Nt(e){e.Mt(2)}}yo.Kt=new yo;/**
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
 */const ja=255;function HD(r){if(r===0)return 8;let e=0;return r>>4||(e+=4,r<<=4),r>>6||(e+=2,r<<=2),r>>7||(e+=1),e}function iE(r){const e=64-function(n){let s=0;for(let a=0;a<8;++a){const u=HD(255&n[a]);if(s+=u,u!==8)break}return s}(r);return Math.ceil(e/8)}class KD{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const t=e[Symbol.iterator]();let n=t.next();for(;!n.done;)this.Gt(n.value),n=t.next();this.zt()}jt(e){const t=e[Symbol.iterator]();let n=t.next();for(;!n.done;)this.Jt(n.value),n=t.next();this.Ht()}Yt(e){for(const t of e){const n=t.charCodeAt(0);if(n<128)this.Gt(n);else if(n<2048)this.Gt(960|n>>>6),this.Gt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Gt(480|n>>>12),this.Gt(128|63&n>>>6),this.Gt(128|63&n);else{const s=t.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const t of e){const n=t.charCodeAt(0);if(n<128)this.Jt(n);else if(n<2048)this.Jt(960|n>>>6),this.Jt(128|63&n);else if(t<"\uD800"||"\uDBFF"<t)this.Jt(480|n>>>12),this.Jt(128|63&n>>>6),this.Jt(128|63&n);else{const s=t.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const t=this.en(e),n=iE(t);this.tn(1+n),this.buffer[this.position++]=255&n;for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=255&t[s]}nn(e){const t=this.en(e),n=iE(t);this.tn(1+n),this.buffer[this.position++]=~(255&n);for(let s=t.length-n;s<t.length;++s)this.buffer[this.position++]=~(255&t[s])}rn(){this.sn(ja),this.sn(255)}_n(){this.an(ja),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const t=function(a){const u=new DataView(new ArrayBuffer(8));return u.setFloat64(0,a,!1),new Uint8Array(u.buffer)}(e),n=!!(128&t[0]);t[0]^=n?255:128;for(let s=1;s<t.length;++s)t[s]^=n?255:0;return t}Gt(e){const t=255&e;t===0?(this.sn(0),this.sn(255)):t===ja?(this.sn(ja),this.sn(0)):this.sn(t)}Jt(e){const t=255&e;t===0?(this.an(0),this.an(255)):t===ja?(this.an(ja),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const t=e+this.position;if(t<=this.buffer.length)return;let n=2*this.buffer.length;n<t&&(n=t);const s=new Uint8Array(n);s.set(this.buffer),this.buffer=s}}class QD{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class JD{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class Uu{constructor(){this.cn=new KD,this.ln=new QD(this.cn),this.hn=new JD(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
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
 */class vo{constructor(e,t,n,s){this.Tn=e,this.In=t,this.En=n,this.dn=s}An(){const e=this.dn.length,t=e===0||this.dn[e-1]===255?e+1:e,n=new Uint8Array(t);return n.set(this.dn,0),t!==e?n.set([0],this.dn.length):++n[n.length-1],new vo(this.Tn,this.In,this.En,n)}Rn(e,t,n){return{indexId:this.Tn,uid:e,arrayValue:Bd(this.En),directionalValue:Bd(this.dn),orderedDocumentKey:Bd(t),documentKey:n.path.toArray()}}Vn(e,t,n){const s=this.Rn(e,t,n);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function is(r,e){let t=r.Tn-e.Tn;return t!==0?t:(t=sE(r.En,e.En),t!==0?t:(t=sE(r.dn,e.dn),t!==0?t:ae.comparator(r.In,e.In)))}function sE(r,e){for(let t=0;t<r.length&&t<e.length;++t){const n=r[t]-e[t];if(n!==0)return n}return r.length-e.length}function Bd(r){return aT()?function(t){let n="";for(let s=0;s<t.length;s++)n+=String.fromCharCode(t[s]);return n}(r):r}function oE(r){return typeof r!="string"?r:function(t){const n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n}(r)}class aE{constructor(e){this.mn=new Qe((t,n)=>dt.comparator(t.field,n.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const t of e.filters){const n=t;n.isInequality()?this.mn=this.mn.add(n):this.gn.push(n)}}get pn(){return this.mn.size>1}yn(e){if(_e(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const t=hg(e);if(t!==void 0&&!this.wn(t))return!1;const n=po(e);let s=new Set,a=0,u=0;for(;a<n.length&&this.wn(n[a]);++a)s=s.add(n[a].fieldPath.canonicalString());if(a===n.length)return!0;if(this.mn.size>0){const h=this.mn.getIterator().getNext();if(!s.has(h.field.canonicalString())){const f=n[a];if(!this.Sn(h,f)||!this.bn(this.fn[u++],f))return!1}++a}for(;a<n.length;++a){const h=n[a];if(u>=this.fn.length||!this.bn(this.fn[u++],h))return!1}return!0}Dn(){if(this.pn)return null;let e=new Qe(dt.comparator);const t=[];for(const n of this.gn)if(!n.field.isKeyField())if(n.op==="array-contains"||n.op==="array-contains-any")t.push(new Dd(n.field,2));else{if(e.has(n.field))continue;e=e.add(n.field),t.push(new Dd(n.field,0))}for(const n of this.fn)n.field.isKeyField()||e.has(n.field)||(e=e.add(n.field),t.push(new Dd(n.field,n.dir==="asc"?0:1)));return new Xd(Xd.UNKNOWN_ID,this.collectionId,t,vc.empty())}wn(e){for(const t of this.gn)if(this.Sn(t,e))return!0;return!1}Sn(e,t){if(e===void 0||!e.field.isEqual(t.fieldPath))return!1;const n=e.op==="array-contains"||e.op==="array-contains-any";return t.kind===2===n}bn(e,t){return!!e.field.isEqual(t.fieldPath)&&(t.kind===0&&e.dir==="asc"||t.kind===1&&e.dir==="desc")}}/**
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
 */function WA(r){var t,n;if(_e(r instanceof Oe||r instanceof Ke,20012),r instanceof Oe){if(r instanceof cA){const s=((n=(t=r.value.arrayValue)==null?void 0:t.values)==null?void 0:n.map(a=>Oe.create(r.field,"==",a)))||[];return Ke.create(s,"or")}return r}const e=r.filters.map(s=>WA(s));return Ke.create(e,r.op)}function YD(r){if(r.getFilters().length===0)return[];const e=kg(WA(r));return _e(GA(e),7391),Rg(e)||Cg(e)?[e]:e.getFilters()}function Rg(r){return r instanceof Oe}function Cg(r){return r instanceof Ke&&R_(r)}function GA(r){return Rg(r)||Cg(r)||function(t){if(t instanceof Ke&&vg(t)){for(const n of t.getFilters())if(!Rg(n)&&!Cg(n))return!1;return!0}return!1}(r)}function kg(r){if(_e(r instanceof Oe||r instanceof Ke,34018),r instanceof Oe)return r;if(r.filters.length===1)return kg(r.filters[0]);const e=r.filters.map(n=>kg(n));let t=Ke.create(e,r.op);return t=af(t),GA(t)?t:(_e(t instanceof Ke,64498),_e(pl(t),40251),_e(t.filters.length>1,57927),t.filters.reduce((n,s)=>F_(n,s)))}function F_(r,e){let t;return _e(r instanceof Oe||r instanceof Ke,38388),_e(e instanceof Oe||e instanceof Ke,25473),t=r instanceof Oe?e instanceof Oe?function(s,a){return Ke.create([s,a],"and")}(r,e):lE(r,e):e instanceof Oe?lE(e,r):function(s,a){if(_e(s.filters.length>0&&a.filters.length>0,48005),pl(s)&&pl(a))return aA(s,a.getFilters());const u=vg(s)?s:a,h=vg(s)?a:s,f=u.filters.map(m=>F_(m,h));return Ke.create(f,"or")}(r,e),af(t)}function lE(r,e){if(pl(e))return aA(e,r.getFilters());{const t=e.filters.map(n=>F_(r,n));return Ke.create(t,"or")}}function af(r){if(_e(r instanceof Oe||r instanceof Ke,11850),r instanceof Oe)return r;const e=r.getFilters();if(e.length===1)return af(e[0]);if(sA(r))return r;const t=e.map(s=>af(s)),n=[];return t.forEach(s=>{s instanceof Oe?n.push(s):s instanceof Ke&&(s.op===r.op?n.push(...s.filters):n.push(s))}),n.length===1?n[0]:Ke.create(n,r.op)}/**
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
 */class XD{constructor(){this.Cn=new U_}addToCollectionParentIndex(e,t){return this.Cn.add(t),j.resolve()}getCollectionParents(e,t){return j.resolve(this.Cn.getEntries(t))}addFieldIndex(e,t){return j.resolve()}deleteFieldIndex(e,t){return j.resolve()}deleteAllFieldIndexes(e){return j.resolve()}createTargetIndexes(e,t){return j.resolve()}getDocumentsMatchingTarget(e,t){return j.resolve(null)}getIndexType(e,t){return j.resolve(0)}getFieldIndexes(e,t){return j.resolve([])}getNextCollectionGroupToUpdate(e){return j.resolve(null)}getMinOffset(e,t){return j.resolve(qn.min())}getMinOffsetFromCollectionGroup(e,t){return j.resolve(qn.min())}updateCollectionGroup(e,t,n){return j.resolve()}updateIndexEntries(e,t){return j.resolve()}}class U_{constructor(){this.index={}}add(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Qe(Ve.comparator),a=!s.has(n);return this.index[t]=s.add(n),a}has(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Qe(Ve.comparator)).toArray()}}/**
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
 */const uE="IndexedDbIndexManager",Td=new Uint8Array(0);class ZD{constructor(e,t){this.databaseId=t,this.vn=new U_,this.Fn=new Ci(n=>bo(n),(n,s)=>Gc(n,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,t){if(!this.vn.has(t)){const n=t.lastSegment(),s=t.popLast();e.addOnCommittedListener(()=>{this.vn.add(t)});const a={collectionId:n,parent:un(s)};return cE(e).put(a)}return j.resolve()}getCollectionParents(e,t){const n=[],s=IDBKeyRange.bound([t,""],[CS(t),""],!1,!0);return cE(e).J(s).next(a=>{for(const u of a){if(u.collectionId!==t)break;n.push($r(u.parent))}return n})}addFieldIndex(e,t){const n=ju(e),s=function(h){return{indexId:h.indexId,collectionGroup:h.collectionGroup,fields:h.fields.map(f=>[f.fieldPath.canonicalString(),f.kind])}}(t);delete s.indexId;const a=n.add(s);if(t.indexState){const u=za(e);return a.next(h=>{u.put(tE(h,this.uid,t.indexState.sequenceNumber,t.indexState.offset))})}return a.next()}deleteFieldIndex(e,t){const n=ju(e),s=za(e),a=Ba(e);return n.delete(t.indexId).next(()=>s.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0))).next(()=>a.delete(IDBKeyRange.bound([t.indexId],[t.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const t=ju(e),n=Ba(e),s=za(e);return t.Z().next(()=>n.Z()).next(()=>s.Z())}createTargetIndexes(e,t){return j.forEach(this.Mn(t),n=>this.getIndexType(e,n).next(s=>{if(s===0||s===1){const a=new aE(n).Dn();if(a!=null)return this.addFieldIndex(e,a)}}))}getDocumentsMatchingTarget(e,t){const n=Ba(e);let s=!0;const a=new Map;return j.forEach(this.Mn(t),u=>this.xn(e,u).next(h=>{s&&(s=!!h),a.set(u,h)})).next(()=>{if(s){let u=Ne();const h=[];return j.forEach(a,(f,m)=>{Z(uE,`Using index ${function(Y){return`id=${Y.indexId}|cg=${Y.collectionGroup}|f=${Y.fields.map(le=>`${le.fieldPath}:${le.kind}`).join(",")}`}(f)} to execute ${bo(t)}`);const y=function(Y,le){const ce=hg(le);if(ce===void 0)return null;for(const ye of rf(Y,ce.fieldPath))switch(ye.op){case"array-contains-any":return ye.value.arrayValue.values||[];case"array-contains":return[ye.value]}return null}(m,f),w=function(Y,le){const ce=new Map;for(const ye of po(le))for(const D of rf(Y,ye.fieldPath))switch(D.op){case"==":case"in":ce.set(ye.fieldPath.canonicalString(),D.value);break;case"not-in":case"!=":return ce.set(ye.fieldPath.canonicalString(),D.value),Array.from(ce.values())}return null}(m,f),E=function(Y,le){const ce=[];let ye=!0;for(const D of po(le)){const S=D.kind===0?BI(Y,D.fieldPath,Y.startAt):zI(Y,D.fieldPath,Y.startAt);ce.push(S.value),ye&&(ye=S.inclusive)}return new As(ce,ye)}(m,f),N=function(Y,le){const ce=[];let ye=!0;for(const D of po(le)){const S=D.kind===0?zI(Y,D.fieldPath,Y.endAt):BI(Y,D.fieldPath,Y.endAt);ce.push(S.value),ye&&(ye=S.inclusive)}return new As(ce,ye)}(m,f),V=this.On(f,m,E),U=this.On(f,m,N),L=this.Nn(f,m,w),te=this.Bn(f.indexId,y,V,E.inclusive,U,N.inclusive,L);return j.forEach(te,Q=>n.Y(Q,t.limit).next(Y=>{Y.forEach(le=>{const ce=ae.fromSegments(le.documentKey);u.has(ce)||(u=u.add(ce),h.push(ce))})}))}).next(()=>h)}return j.resolve(null)})}Mn(e){let t=this.Fn.get(e);return t||(e.filters.length===0?t=[e]:t=YD(Ke.create(e.filters,"and")).map(n=>Ig(e.path,e.collectionGroup,e.orderBy,n.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,t),t)}Bn(e,t,n,s,a,u,h){const f=(t!=null?t.length:1)*Math.max(n.length,a.length),m=f/(t!=null?t.length:1),y=[];for(let w=0;w<f;++w){const E=t?this.Ln(t[w/m]):Td,N=this.kn(e,E,n[w%m],s),V=this.qn(e,E,a[w%m],u),U=h.map(L=>this.kn(e,E,L,!0));y.push(...this.createRange(N,V,U))}return y}kn(e,t,n,s){const a=new vo(e,ae.empty(),t,n);return s?a:a.An()}qn(e,t,n,s){const a=new vo(e,ae.empty(),t,n);return s?a.An():a}xn(e,t){const n=new aE(t),s=t.collectionGroup!=null?t.collectionGroup:t.path.lastSegment();return this.getFieldIndexes(e,s).next(a=>{let u=null;for(const h of a)n.yn(h)&&(!u||h.fields.length>u.fields.length)&&(u=h);return u})}getIndexType(e,t){let n=2;const s=this.Mn(t);return j.forEach(s,a=>this.xn(e,a).next(u=>{u?n!==0&&u.fields.length<function(f){let m=new Qe(dt.comparator),y=!1;for(const w of f.filters)for(const E of w.getFlattenedFilters())E.field.isKeyField()||(E.op==="array-contains"||E.op==="array-contains-any"?y=!0:m=m.add(E.field));for(const w of f.orderBy)w.field.isKeyField()||(m=m.add(w.field));return m.size+(y?1:0)}(a)&&(n=1):n=0})).next(()=>function(u){return u.limit!==null}(t)&&s.length>1&&n===2?1:n)}Qn(e,t){const n=new Uu;for(const s of po(e)){const a=t.data.field(s.fieldPath);if(a==null)return null;const u=n.Pn(s.kind);yo.Kt.Dt(a,u)}return n.un()}Ln(e){const t=new Uu;return yo.Kt.Dt(e,t.Pn(0)),t.un()}$n(e,t){const n=new Uu;return yo.Kt.Dt(xo(this.databaseId,t),n.Pn(function(a){const u=po(a);return u.length===0?0:u[u.length-1].kind}(e))),n.un()}Nn(e,t,n){if(n===null)return[];let s=[];s.push(new Uu);let a=0;for(const u of po(e)){const h=n[a++];for(const f of s)if(this.Un(t,u.fieldPath)&&Pc(h))s=this.Kn(s,u,h);else{const m=f.Pn(u.kind);yo.Kt.Dt(h,m)}}return this.Wn(s)}On(e,t,n){return this.Nn(e,t,n.position)}Wn(e){const t=[];for(let n=0;n<e.length;++n)t[n]=e[n].un();return t}Kn(e,t,n){const s=[...e],a=[];for(const u of n.arrayValue.values||[])for(const h of s){const f=new Uu;f.seed(h.un()),yo.Kt.Dt(u,f.Pn(t.kind)),a.push(f)}return a}Un(e,t){return!!e.filters.find(n=>n instanceof Oe&&n.field.isEqual(t)&&(n.op==="in"||n.op==="not-in"))}getFieldIndexes(e,t){const n=ju(e),s=za(e);return(t?n.J(fg,IDBKeyRange.bound(t,t)):n.J()).next(a=>{const u=[];return j.forEach(a,h=>s.get([h.indexId,this.uid]).next(f=>{u.push(function(y,w){const E=w?new vc(w.sequenceNumber,new qn(Mo(w.readTime),new ae($r(w.documentKey)),w.largestBatchId)):vc.empty(),N=y.fields.map(([V,U])=>new Dd(dt.fromServerFormat(V),U));return new Xd(y.indexId,y.collectionGroup,N,E)}(h,f))})).next(()=>u)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(t=>t.length===0?null:(t.sort((n,s)=>{const a=n.indexState.sequenceNumber-s.indexState.sequenceNumber;return a!==0?a:Ce(n.collectionGroup,s.collectionGroup)}),t[0].collectionGroup))}updateCollectionGroup(e,t,n){const s=ju(e),a=za(e);return this.Gn(e).next(u=>s.J(fg,IDBKeyRange.bound(t,t)).next(h=>j.forEach(h,f=>a.put(tE(f.indexId,this.uid,u,n)))))}updateIndexEntries(e,t){const n=new Map;return j.forEach(t,(s,a)=>{const u=n.get(s.collectionGroup);return(u?j.resolve(u):this.getFieldIndexes(e,s.collectionGroup)).next(h=>(n.set(s.collectionGroup,h),j.forEach(h,f=>this.zn(e,s,f).next(m=>{const y=this.jn(a,f);return m.isEqual(y)?j.resolve():this.Jn(e,a,f,m,y)}))))})}Hn(e,t,n,s){return Ba(e).put(s.Rn(this.uid,this.$n(n,t.key),t.key))}Yn(e,t,n,s){return Ba(e).delete(s.Vn(this.uid,this.$n(n,t.key),t.key))}zn(e,t,n){const s=Ba(e);let a=new Qe(is);return s.ee({index:zS,range:IDBKeyRange.only([n.indexId,this.uid,Bd(this.$n(n,t))])},(u,h)=>{a=a.add(new vo(n.indexId,t,oE(h.arrayValue),oE(h.directionalValue)))}).next(()=>a)}jn(e,t){let n=new Qe(is);const s=this.Qn(t,e);if(s==null)return n;const a=hg(t);if(a!=null){const u=e.data.field(a.fieldPath);if(Pc(u))for(const h of u.arrayValue.values||[])n=n.add(new vo(t.indexId,e.key,this.Ln(h),s))}else n=n.add(new vo(t.indexId,e.key,Td,s));return n}Jn(e,t,n,s,a){Z(uE,"Updating index entries for document '%s'",t.key);const u=[];return function(f,m,y,w,E){const N=f.getIterator(),V=m.getIterator();let U=Ua(N),L=Ua(V);for(;U||L;){let te=!1,Q=!1;if(U&&L){const Y=y(U,L);Y<0?Q=!0:Y>0&&(te=!0)}else U!=null?Q=!0:te=!0;te?(w(L),L=Ua(V)):Q?(E(U),U=Ua(N)):(U=Ua(N),L=Ua(V))}}(s,a,is,h=>{u.push(this.Hn(e,t,n,h))},h=>{u.push(this.Yn(e,t,n,h))}),j.waitFor(u)}Gn(e){let t=1;return za(e).ee({index:BS,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(n,s,a)=>{a.done(),t=s.sequenceNumber+1}).next(()=>t)}createRange(e,t,n){n=n.sort((u,h)=>is(u,h)).filter((u,h,f)=>!h||is(u,f[h-1])!==0);const s=[];s.push(e);for(const u of n){const h=is(u,e),f=is(u,t);if(h===0)s[0]=e.An();else if(h>0&&f<0)s.push(u),s.push(u.An());else if(f>0)break}s.push(t);const a=[];for(let u=0;u<s.length;u+=2){if(this.Zn(s[u],s[u+1]))return[];const h=s[u].Vn(this.uid,Td,ae.empty()),f=s[u+1].Vn(this.uid,Td,ae.empty());a.push(IDBKeyRange.bound(h,f))}return a}Zn(e,t){return is(e,t)>0}getMinOffsetFromCollectionGroup(e,t){return this.getFieldIndexes(e,t).next(hE)}getMinOffset(e,t){return j.mapArray(this.Mn(t),n=>this.xn(e,n).next(s=>s||de(44426))).next(hE)}}function cE(r){return Ft(r,Tc)}function Ba(r){return Ft(r,oc)}function ju(r){return Ft(r,E_)}function za(r){return Ft(r,sc)}function hE(r){_e(r.length!==0,28825);let e=r[0].indexState.offset,t=e.largestBatchId;for(let n=1;n<r.length;n++){const s=r[n].indexState.offset;v_(s,e)<0&&(e=s),t<s.largestBatchId&&(t=s.largestBatchId)}return new qn(e.readTime,e.documentKey,t)}/**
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
 */const dE={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},HA=41943040;class an{static withCacheSize(e){return new an(e,an.DEFAULT_COLLECTION_PERCENTILE,an.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}}/**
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
 */function KA(r,e,t){const n=r.store(wr),s=r.store(ll),a=[],u=IDBKeyRange.only(t.batchId);let h=0;const f=n.ee({range:u},(y,w,E)=>(h++,E.delete()));a.push(f.next(()=>{_e(h===1,47070,{batchId:t.batchId})}));const m=[];for(const y of t.mutations){const w=FS(e,y.key.path,t.batchId);a.push(s.delete(w)),m.push(y.key)}return j.waitFor(a).next(()=>m)}function lf(r){if(!r)return 0;let e;if(r.document)e=r.document;else if(r.unknownDocument)e=r.unknownDocument;else{if(!r.noDocument)throw de(14731);e=r.noDocument}return JSON.stringify(e).length}/**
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
 */an.DEFAULT_COLLECTION_PERCENTILE=10,an.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,an.DEFAULT=new an(HA,an.DEFAULT_COLLECTION_PERCENTILE,an.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),an.DISABLED=new an(-1,0,0);class jf{constructor(e,t,n,s){this.userId=e,this.serializer=t,this.indexManager=n,this.referenceDelegate=s,this.Xn={}}static wt(e,t,n,s){_e(e.uid!=="",64387);const a=e.isAuthenticated()?e.uid:"";return new jf(a,t,n,s)}checkEmpty(e){let t=!0;const n=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return ss(e).ee({index:Eo,range:n},(s,a,u)=>{t=!1,u.done()}).next(()=>t)}addMutationBatch(e,t,n,s){const a=Ka(e),u=ss(e);return u.add({}).next(h=>{_e(typeof h=="number",49019);const f=new b_(h,t,n,s),m=function(N,V,U){const L=U.baseMutations.map(Q=>kc(N.yt,Q)),te=U.mutations.map(Q=>kc(N.yt,Q));return{userId:V,batchId:U.batchId,localWriteTimeMs:U.localWriteTime.toMillis(),baseMutations:L,mutations:te}}(this.serializer,this.userId,f),y=[];let w=new Qe((E,N)=>Ce(E.canonicalString(),N.canonicalString()));for(const E of s){const N=FS(this.userId,E.key.path,h);w=w.add(E.key.path.popLast()),y.push(u.put(m)),y.push(a.put(N,Db))}return w.forEach(E=>{y.push(this.indexManager.addToCollectionParentIndex(e,E))}),e.addOnCommittedListener(()=>{this.Xn[h]=f.keys()}),j.waitFor(y).next(()=>f)})}lookupMutationBatch(e,t){return ss(e).get(t).next(n=>n?(_e(n.userId===this.userId,48,"Unexpected user for mutation batch",{userId:n.userId,batchId:t}),_o(this.serializer,n)):null)}er(e,t){return this.Xn[t]?j.resolve(this.Xn[t]):this.lookupMutationBatch(e,t).next(n=>{if(n){const s=n.keys();return this.Xn[t]=s,s}return null})}getNextMutationBatchAfterBatchId(e,t){const n=t+1,s=IDBKeyRange.lowerBound([this.userId,n]);let a=null;return ss(e).ee({index:Eo,range:s},(u,h,f)=>{h.userId===this.userId&&(_e(h.batchId>=n,47524,{tr:n}),a=_o(this.serializer,h)),f.done()}).next(()=>a)}getHighestUnacknowledgedBatchId(e){const t=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let n=ms;return ss(e).ee({index:Eo,range:t,reverse:!0},(s,a,u)=>{n=a.batchId,u.done()}).next(()=>n)}getAllMutationBatches(e){const t=IDBKeyRange.bound([this.userId,ms],[this.userId,Number.POSITIVE_INFINITY]);return ss(e).J(Eo,t).next(n=>n.map(s=>_o(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,t){const n=Vd(this.userId,t.path),s=IDBKeyRange.lowerBound(n),a=[];return Ka(e).ee({range:s},(u,h,f)=>{const[m,y,w]=u,E=$r(y);if(m===this.userId&&t.path.isEqual(E))return ss(e).get(w).next(N=>{if(!N)throw de(61480,{nr:u,batchId:w});_e(N.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:N.userId,batchId:w}),a.push(_o(this.serializer,N))});f.done()}).next(()=>a)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Qe(Ce);const s=[];return t.forEach(a=>{const u=Vd(this.userId,a.path),h=IDBKeyRange.lowerBound(u),f=Ka(e).ee({range:h},(m,y,w)=>{const[E,N,V]=m,U=$r(N);E===this.userId&&a.path.isEqual(U)?n=n.add(V):w.done()});s.push(f)}),j.waitFor(s).next(()=>this.rr(e,n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,s=n.length+1,a=Vd(this.userId,n),u=IDBKeyRange.lowerBound(a);let h=new Qe(Ce);return Ka(e).ee({range:u},(f,m,y)=>{const[w,E,N]=f,V=$r(E);w===this.userId&&n.isPrefixOf(V)?V.length===s&&(h=h.add(N)):y.done()}).next(()=>this.rr(e,h))}rr(e,t){const n=[],s=[];return t.forEach(a=>{s.push(ss(e).get(a).next(u=>{if(u===null)throw de(35274,{batchId:a});_e(u.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:u.userId,batchId:a}),n.push(_o(this.serializer,u))}))}),j.waitFor(s).next(()=>n)}removeMutationBatch(e,t){return KA(e.le,this.userId,t).next(n=>(e.addOnCommittedListener(()=>{this.ir(t.batchId)}),j.forEach(n,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(t=>{if(!t)return j.resolve();const n=IDBKeyRange.lowerBound(function(u){return[u]}(this.userId)),s=[];return Ka(e).ee({range:n},(a,u,h)=>{if(a[0]===this.userId){const f=$r(a[1]);s.push(f)}else h.done()}).next(()=>{_e(s.length===0,56720,{sr:s.map(a=>a.canonicalString())})})})}containsKey(e,t){return QA(e,this.userId,t)}_r(e){return JA(e).get(this.userId).next(t=>t||{userId:this.userId,lastAcknowledgedBatchId:ms,lastStreamToken:""})}}function QA(r,e,t){const n=Vd(e,t.path),s=n[1],a=IDBKeyRange.lowerBound(n);let u=!1;return Ka(r).ee({range:a,X:!0},(h,f,m)=>{const[y,w,E]=h;y===e&&w===s&&(u=!0),m.done()}).next(()=>u)}function ss(r){return Ft(r,wr)}function Ka(r){return Ft(r,ll)}function JA(r){return Ft(r,Ic)}/**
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
 */class Lo{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Lo(0)}static cr(){return new Lo(-1)}}/**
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
 */class eV{constructor(e,t){this.referenceDelegate=e,this.serializer=t}allocateTargetId(e){return this.lr(e).next(t=>{const n=new Lo(t.highestTargetId);return t.highestTargetId=n.next(),this.hr(e,t).next(()=>t.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(t=>Ie.fromTimestamp(new Ge(t.lastRemoteSnapshotVersion.seconds,t.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(t=>t.highestListenSequenceNumber)}setTargetsMetadata(e,t,n){return this.lr(e).next(s=>(s.highestListenSequenceNumber=t,n&&(s.lastRemoteSnapshotVersion=n.toTimestamp()),t>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=t),this.hr(e,s)))}addTargetData(e,t){return this.Pr(e,t).next(()=>this.lr(e).next(n=>(n.targetCount+=1,this.Tr(t,n),this.hr(e,n))))}updateTargetData(e,t){return this.Pr(e,t)}removeTargetData(e,t){return this.removeMatchingKeysForTargetId(e,t.targetId).next(()=>qa(e).delete(t.targetId)).next(()=>this.lr(e)).next(n=>(_e(n.targetCount>0,8065),n.targetCount-=1,this.hr(e,n)))}removeTargets(e,t,n){let s=0;const a=[];return qa(e).ee((u,h)=>{const f=Qu(h);f.sequenceNumber<=t&&n.get(f.targetId)===null&&(s++,a.push(this.removeTargetData(e,f)))}).next(()=>j.waitFor(a)).next(()=>s)}forEachTarget(e,t){return qa(e).ee((n,s)=>{const a=Qu(s);t(a)})}lr(e){return fE(e).get(tf).next(t=>(_e(t!==null,2888),t))}hr(e,t){return fE(e).put(tf,t)}Pr(e,t){return qa(e).put($A(this.serializer,t))}Tr(e,t){let n=!1;return e.targetId>t.highestTargetId&&(t.highestTargetId=e.targetId,n=!0),e.sequenceNumber>t.highestListenSequenceNumber&&(t.highestListenSequenceNumber=e.sequenceNumber,n=!0),n}getTargetCount(e){return this.lr(e).next(t=>t.targetCount)}getTargetData(e,t){const n=bo(t),s=IDBKeyRange.bound([n,Number.NEGATIVE_INFINITY],[n,Number.POSITIVE_INFINITY]);let a=null;return qa(e).ee({range:s,index:jS},(u,h,f)=>{const m=Qu(h);Gc(t,m.target)&&(a=m,f.done())}).next(()=>a)}addMatchingKeys(e,t,n){const s=[],a=ls(e);return t.forEach(u=>{const h=un(u.path);s.push(a.put({targetId:n,path:h})),s.push(this.referenceDelegate.addReference(e,n,u))}),j.waitFor(s)}removeMatchingKeys(e,t,n){const s=ls(e);return j.forEach(t,a=>{const u=un(a.path);return j.waitFor([s.delete([n,u]),this.referenceDelegate.removeReference(e,n,a)])})}removeMatchingKeysForTargetId(e,t){const n=ls(e),s=IDBKeyRange.bound([t],[t+1],!1,!0);return n.delete(s)}getMatchingKeysForTargetId(e,t){const n=IDBKeyRange.bound([t],[t+1],!1,!0),s=ls(e);let a=Ne();return s.ee({range:n,X:!0},(u,h,f)=>{const m=$r(u[1]),y=new ae(m);a=a.add(y)}).next(()=>a)}containsKey(e,t){const n=un(t.path),s=IDBKeyRange.bound([n],[CS(n)],!1,!0);let a=0;return ls(e).ee({index:I_,X:!0,range:s},([u,h],f,m)=>{u!==0&&(a++,m.done())}).next(()=>a>0)}At(e,t){return qa(e).get(t).next(n=>n?Qu(n):null)}}function qa(r){return Ft(r,ul)}function fE(r){return Ft(r,Ro)}function ls(r){return Ft(r,cl)}/**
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
 */const pE="LruGarbageCollector",tV=1048576;function mE([r,e],[t,n]){const s=Ce(r,t);return s===0?Ce(e,n):s}class nV{constructor(e){this.Ir=e,this.buffer=new Qe(mE),this.Er=0}dr(){return++this.Er}Ar(e){const t=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(t);else{const n=this.buffer.last();mE(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}}class YA{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){Z(pE,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){Ds(t)?Z(pE,"Ignoring IndexedDB error during garbage collection: ",t):await bs(t)}await this.Vr(3e5)})}}class rV{constructor(e,t){this.mr=e,this.params=t}calculateTargetCount(e,t){return this.mr.gr(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return j.resolve(kn.ce);const n=new nV(t);return this.mr.forEachTarget(e,s=>n.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>n.Ar(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.mr.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.mr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(Z("LruGarbageCollector","Garbage collection skipped; disabled"),j.resolve(dE)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(Z("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),dE):this.yr(e,t))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,t){let n,s,a,u,h,f,m;const y=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(w=>(w>this.params.maximumSequenceNumbersToCollect?(Z("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${w}`),s=this.params.maximumSequenceNumbersToCollect):s=w,u=Date.now(),this.nthSequenceNumber(e,s))).next(w=>(n=w,h=Date.now(),this.removeTargets(e,n,t))).next(w=>(a=w,f=Date.now(),this.removeOrphanedDocuments(e,n))).next(w=>(m=Date.now(),$a()<=De.DEBUG&&Z("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${u-y}ms
	Determined least recently used ${s} in `+(h-u)+`ms
	Removed ${a} targets in `+(f-h)+`ms
	Removed ${w} documents in `+(m-f)+`ms
Total Duration: ${m-y}ms`),j.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:a,documentsRemoved:w})))}}function XA(r,e){return new rV(r,e)}/**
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
 */class iV{constructor(e,t){this.db=e,this.garbageCollector=XA(this,t)}gr(e){const t=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}wr(e){let t=0;return this.pr(e,n=>{t++}).next(()=>t)}forEachTarget(e,t){return this.db.getTargetCache().forEachTarget(e,t)}pr(e,t){return this.Sr(e,(n,s)=>t(s))}addReference(e,t,n){return Sd(e,n)}removeReference(e,t,n){return Sd(e,n)}removeTargets(e,t,n){return this.db.getTargetCache().removeTargets(e,t,n)}markPotentiallyOrphaned(e,t){return Sd(e,t)}br(e,t){return function(s,a){let u=!1;return JA(s).te(h=>QA(s,h,a).next(f=>(f&&(u=!0),j.resolve(!f)))).next(()=>u)}(e,t)}removeOrphanedDocuments(e,t){const n=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let a=0;return this.Sr(e,(u,h)=>{if(h<=t){const f=this.br(e,u).next(m=>{if(!m)return a++,n.getEntry(e,u).next(()=>(n.removeEntry(u,Ie.min()),ls(e).delete(function(w){return[0,un(w.path)]}(u))))});s.push(f)}}).next(()=>j.waitFor(s)).next(()=>n.apply(e)).next(()=>a)}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,n)}updateLimboDocument(e,t){return Sd(e,t)}Sr(e,t){const n=ls(e);let s,a=kn.ce;return n.ee({index:I_},([u,h],{path:f,sequenceNumber:m})=>{u===0?(a!==kn.ce&&t(new ae($r(s)),a),a=m,s=f):a=kn.ce}).next(()=>{a!==kn.ce&&t(new ae($r(s)),a)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Sd(r,e){return ls(r).put(function(n,s){return{targetId:0,path:un(n.path),sequenceNumber:s}}(e,r.currentSequenceNumber))}/**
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
 */class ZA{constructor(){this.changes=new Ci(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,st.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const n=this.changes.get(t);return n!==void 0?j.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class sV{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,t,n){return ho(e).put(n)}removeEntry(e,t,n){return ho(e).delete(function(a,u){const h=a.path.toArray();return[h.slice(0,h.length-2),h[h.length-2],of(u),h[h.length-1]]}(t,n))}updateMetadata(e,t){return this.getMetadata(e).next(n=>(n.byteSize+=t,this.Dr(e,n)))}getEntry(e,t){let n=st.newInvalidDocument(t);return ho(e).ee({index:Od,range:IDBKeyRange.only(Bu(t))},(s,a)=>{n=this.Cr(t,a)}).next(()=>n)}vr(e,t){let n={size:0,document:st.newInvalidDocument(t)};return ho(e).ee({index:Od,range:IDBKeyRange.only(Bu(t))},(s,a)=>{n={document:this.Cr(t,a),size:lf(a)}}).next(()=>n)}getEntries(e,t){let n=xn();return this.Fr(e,t,(s,a)=>{const u=this.Cr(s,a);n=n.insert(s,u)}).next(()=>n)}Mr(e,t){let n=xn(),s=new tt(ae.comparator);return this.Fr(e,t,(a,u)=>{const h=this.Cr(a,u);n=n.insert(a,h),s=s.insert(a,lf(u))}).next(()=>({documents:n,Or:s}))}Fr(e,t,n){if(t.isEmpty())return j.resolve();let s=new Qe(yE);t.forEach(f=>s=s.add(f));const a=IDBKeyRange.bound(Bu(s.first()),Bu(s.last())),u=s.getIterator();let h=u.getNext();return ho(e).ee({index:Od,range:a},(f,m,y)=>{const w=ae.fromSegments([...m.prefixPath,m.collectionGroup,m.documentId]);for(;h&&yE(h,w)<0;)n(h,null),h=u.getNext();h&&h.isEqual(w)&&(n(h,m),h=u.hasNext()?u.getNext():null),h?y.j(Bu(h)):y.done()}).next(()=>{for(;h;)n(h,null),h=u.hasNext()?u.getNext():null})}getDocumentsMatchingQuery(e,t,n,s,a){const u=t.path,h=[u.popLast().toArray(),u.lastSegment(),of(n.readTime),n.documentKey.path.isEmpty()?"":n.documentKey.path.lastSegment()],f=[u.popLast().toArray(),u.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return ho(e).J(IDBKeyRange.bound(h,f,!0)).next(m=>{a==null||a.incrementDocumentReadCount(m.length);let y=xn();for(const w of m){const E=this.Cr(ae.fromSegments(w.prefixPath.concat(w.collectionGroup,w.documentId)),w);E.isFoundDocument()&&(Kc(t,E)||s.has(E.key))&&(y=y.insert(E.key,E))}return y})}getAllFromCollectionGroup(e,t,n,s){let a=xn();const u=_E(t,n),h=_E(t,qn.max());return ho(e).ee({index:US,range:IDBKeyRange.bound(u,h,!0)},(f,m,y)=>{const w=this.Cr(ae.fromSegments(m.prefixPath.concat(m.collectionGroup,m.documentId)),m);a=a.insert(w.key,w),a.size===s&&y.done()}).next(()=>a)}newChangeBuffer(e){return new oV(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(t=>t.byteSize)}getMetadata(e){return gE(e).get(dg).next(t=>(_e(!!t,20021),t))}Dr(e,t){return gE(e).put(dg,t)}Cr(e,t){if(t){const n=$D(this.serializer,t);if(!(n.isNoDocument()&&n.version.isEqual(Ie.min())))return n}return st.newInvalidDocument(e)}}function eP(r){return new sV(r)}class oV extends ZA{constructor(e,t){super(),this.Nr=e,this.trackRemovals=t,this.Br=new Ci(n=>n.toString(),(n,s)=>n.isEqual(s))}applyChanges(e){const t=[];let n=0,s=new Qe((a,u)=>Ce(a.canonicalString(),u.canonicalString()));return this.changes.forEach((a,u)=>{const h=this.Br.get(a);if(t.push(this.Nr.removeEntry(e,a,h.readTime)),u.isValidDocument()){const f=ZI(this.Nr.serializer,u);s=s.add(a.path.popLast());const m=lf(f);n+=m-h.size,t.push(this.Nr.addEntry(e,a,f))}else if(n-=h.size,this.trackRemovals){const f=ZI(this.Nr.serializer,u.convertToNoDocument(Ie.min()));t.push(this.Nr.addEntry(e,a,f))}}),s.forEach(a=>{t.push(this.Nr.indexManager.addToCollectionParentIndex(e,a))}),t.push(this.Nr.updateMetadata(e,n)),j.waitFor(t)}getFromCache(e,t){return this.Nr.vr(e,t).next(n=>(this.Br.set(t,{size:n.size,readTime:n.document.readTime}),n.document))}getAllFromCache(e,t){return this.Nr.Mr(e,t).next(({documents:n,Or:s})=>(s.forEach((a,u)=>{this.Br.set(a,{size:u,readTime:n.get(a).readTime})}),n))}}function gE(r){return Ft(r,Ec)}function ho(r){return Ft(r,ef)}function Bu(r){const e=r.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function _E(r,e){const t=e.documentKey.path.toArray();return[r,of(e.readTime),t.slice(0,t.length-2),t.length>0?t[t.length-1]:""]}function yE(r,e){const t=r.path.toArray(),n=e.path.toArray();let s=0;for(let a=0;a<t.length-2&&a<n.length-2;++a)if(s=Ce(t[a],n[a]),s)return s;return s=Ce(t.length,n.length),s||(s=Ce(t[t.length-2],n[n.length-2]),s||Ce(t[t.length-1],n[n.length-1]))}/**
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
 */class aV{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class tP{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&uc(n.mutation,s,Nn.empty(),Ge.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,Ne()).next(()=>n))}getLocalViewOfDocuments(e,t,n=Ne()){const s=Wr();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(a=>{let u=Hu();return a.forEach((h,f)=>{u=u.insert(h,f.overlayedDocument)}),u}))}getOverlayedDocuments(e,t){const n=Wr();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,Ne()))}populateOverlays(e,t,n){const s=[];return n.forEach(a=>{t.has(a)||s.push(a)}),this.documentOverlayCache.getOverlays(e,s).next(a=>{a.forEach((u,h)=>{t.set(u,h)})})}computeViews(e,t,n,s){let a=xn();const u=lc(),h=function(){return lc()}();return t.forEach((f,m)=>{const y=n.get(m.key);s.has(m.key)&&(y===void 0||y.mutation instanceof ki)?a=a.insert(m.key,m):y!==void 0?(u.set(m.key,y.mutation.getFieldMask()),uc(y.mutation,m,y.mutation.getFieldMask(),Ge.now())):u.set(m.key,Nn.empty())}),this.recalculateAndSaveOverlays(e,a).next(f=>(f.forEach((m,y)=>u.set(m,y)),t.forEach((m,y)=>h.set(m,new aV(y,u.get(m)??null))),h))}recalculateAndSaveOverlays(e,t){const n=lc();let s=new tt((u,h)=>u-h),a=Ne();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(u=>{for(const h of u)h.keys().forEach(f=>{const m=t.get(f);if(m===null)return;let y=n.get(f)||Nn.empty();y=h.applyToLocalView(m,y),n.set(f,y);const w=(s.get(h.batchId)||Ne()).add(f);s=s.insert(h.batchId,w)})}).next(()=>{const u=[],h=s.getReverseIterator();for(;h.hasNext();){const f=h.getNext(),m=f.key,y=f.value,w=_A();y.forEach(E=>{if(!a.has(E)){const N=SA(t.get(E),n.get(E));N!==null&&w.set(E,N),a=a.add(E)}}),u.push(this.documentOverlayCache.saveOverlays(e,m,w))}return j.waitFor(u)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return function(u){return ae.isDocumentKey(u.path)&&u.collectionGroup===null&&u.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):C_(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(a=>{const u=s-a.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-a.size):j.resolve(Wr());let h=al,f=a;return u.next(m=>j.forEach(m,(y,w)=>(h<w.largestBatchId&&(h=w.largestBatchId),a.get(y)?j.resolve():this.remoteDocumentCache.getEntry(e,y).next(E=>{f=f.insert(y,E)}))).next(()=>this.populateOverlays(e,m,a)).next(()=>this.computeViews(e,f,m,Ne())).next(y=>({batchId:h,changes:gA(y)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ae(t)).next(n=>{let s=Hu();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){const a=t.collectionGroup;let u=Hu();return this.indexManager.getCollectionParents(e,a).next(h=>j.forEach(h,f=>{const m=function(w,E){return new Ri(E,null,w.explicitOrderBy.slice(),w.filters.slice(),w.limit,w.limitType,w.startAt,w.endAt)}(t,f.child(a));return this.getDocumentsMatchingCollectionQuery(e,m,n,s).next(y=>{y.forEach((w,E)=>{u=u.insert(w,E)})})}).next(()=>u))}getDocumentsMatchingCollectionQuery(e,t,n,s){let a;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(u=>(a=u,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,a,s))).next(u=>{a.forEach((f,m)=>{const y=m.getKey();u.get(y)===null&&(u=u.insert(y,st.newInvalidDocument(y)))});let h=Hu();return u.forEach((f,m)=>{const y=a.get(f);y!==void 0&&uc(y.mutation,m,Nn.empty(),Ge.now()),Kc(t,m)&&(h=h.insert(f,m))}),h})}}/**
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
 */class lV{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,t){return j.resolve(this.Lr.get(t))}saveBundleMetadata(e,t){return this.Lr.set(t.id,function(s){return{id:s.id,version:s.version,createTime:At(s.createTime)}}(t)),j.resolve()}getNamedQuery(e,t){return j.resolve(this.kr.get(t))}saveNamedQuery(e,t){return this.kr.set(t.name,function(s){return{name:s.name,query:L_(s.bundledQuery),readTime:At(s.readTime)}}(t)),j.resolve()}}/**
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
 */class uV{constructor(){this.overlays=new tt(ae.comparator),this.qr=new Map}getOverlay(e,t){return j.resolve(this.overlays.get(t))}getOverlays(e,t){const n=Wr();return j.forEach(t,s=>this.getOverlay(e,s).next(a=>{a!==null&&n.set(s,a)})).next(()=>n)}saveOverlays(e,t,n){return n.forEach((s,a)=>{this.St(e,t,a)}),j.resolve()}removeOverlaysForBatchId(e,t,n){const s=this.qr.get(n);return s!==void 0&&(s.forEach(a=>this.overlays=this.overlays.remove(a)),this.qr.delete(n)),j.resolve()}getOverlaysForCollection(e,t,n){const s=Wr(),a=t.length+1,u=new ae(t.child("")),h=this.overlays.getIteratorFrom(u);for(;h.hasNext();){const f=h.getNext().value,m=f.getKey();if(!t.isPrefixOf(m.path))break;m.path.length===a&&f.largestBatchId>n&&s.set(f.getKey(),f)}return j.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let a=new tt((m,y)=>m-y);const u=this.overlays.getIterator();for(;u.hasNext();){const m=u.getNext().value;if(m.getKey().getCollectionGroup()===t&&m.largestBatchId>n){let y=a.get(m.largestBatchId);y===null&&(y=Wr(),a=a.insert(m.largestBatchId,y)),y.set(m.getKey(),m)}}const h=Wr(),f=a.getIterator();for(;f.hasNext()&&(f.getNext().value.forEach((m,y)=>h.set(m,y)),!(h.size()>=s)););return j.resolve(h)}St(e,t,n){const s=this.overlays.get(n.key);if(s!==null){const u=this.qr.get(s.largestBatchId).delete(n.key);this.qr.set(s.largestBatchId,u)}this.overlays=this.overlays.insert(n.key,new V_(t,n));let a=this.qr.get(t);a===void 0&&(a=Ne(),this.qr.set(t,a)),this.qr.set(t,a.add(n.key))}}/**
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
 */class cV{constructor(){this.sessionToken=vt.EMPTY_BYTE_STRING}getSessionToken(e){return j.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,j.resolve()}}/**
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
 */class j_{constructor(){this.Qr=new Qe($t.$r),this.Ur=new Qe($t.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,t){const n=new $t(e,t);this.Qr=this.Qr.add(n),this.Ur=this.Ur.add(n)}Wr(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Gr(new $t(e,t))}zr(e,t){e.forEach(n=>this.removeReference(n,t))}jr(e){const t=new ae(new Ve([])),n=new $t(t,e),s=new $t(t,e+1),a=[];return this.Ur.forEachInRange([n,s],u=>{this.Gr(u),a.push(u.key)}),a}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const t=new ae(new Ve([])),n=new $t(t,e),s=new $t(t,e+1);let a=Ne();return this.Ur.forEachInRange([n,s],u=>{a=a.add(u.key)}),a}containsKey(e){const t=new $t(e,0),n=this.Qr.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}}class $t{constructor(e,t){this.key=e,this.Yr=t}static $r(e,t){return ae.comparator(e.key,t.key)||Ce(e.Yr,t.Yr)}static Kr(e,t){return Ce(e.Yr,t.Yr)||ae.comparator(e.key,t.key)}}/**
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
 */class hV{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.tr=1,this.Zr=new Qe($t.$r)}checkEmpty(e){return j.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){const a=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const u=new b_(a,t,n,s);this.mutationQueue.push(u);for(const h of s)this.Zr=this.Zr.add(new $t(h.key,a)),this.indexManager.addToCollectionParentIndex(e,h.key.path.popLast());return j.resolve(u)}lookupMutationBatch(e,t){return j.resolve(this.Xr(t))}getNextMutationBatchAfterBatchId(e,t){const n=t+1,s=this.ei(n),a=s<0?0:s;return j.resolve(this.mutationQueue.length>a?this.mutationQueue[a]:null)}getHighestUnacknowledgedBatchId(){return j.resolve(this.mutationQueue.length===0?ms:this.tr-1)}getAllMutationBatches(e){return j.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const n=new $t(t,0),s=new $t(t,Number.POSITIVE_INFINITY),a=[];return this.Zr.forEachInRange([n,s],u=>{const h=this.Xr(u.Yr);a.push(h)}),j.resolve(a)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Qe(Ce);return t.forEach(s=>{const a=new $t(s,0),u=new $t(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([a,u],h=>{n=n.add(h.Yr)})}),j.resolve(this.ti(n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,s=n.length+1;let a=n;ae.isDocumentKey(a)||(a=a.child(""));const u=new $t(new ae(a),0);let h=new Qe(Ce);return this.Zr.forEachWhile(f=>{const m=f.key.path;return!!n.isPrefixOf(m)&&(m.length===s&&(h=h.add(f.Yr)),!0)},u),j.resolve(this.ti(h))}ti(e){const t=[];return e.forEach(n=>{const s=this.Xr(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){_e(this.ni(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.Zr;return j.forEach(t.mutations,s=>{const a=new $t(s.key,t.batchId);return n=n.delete(a),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=n})}ir(e){}containsKey(e,t){const n=new $t(t,0),s=this.Zr.firstAfterOrEqual(n);return j.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,j.resolve()}ni(e,t){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const t=this.ei(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class dV{constructor(e){this.ri=e,this.docs=function(){return new tt(ae.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const n=t.key,s=this.docs.get(n),a=s?s.size:0,u=this.ri(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:u}),this.size+=u-a,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const n=this.docs.get(t);return j.resolve(n?n.document.mutableCopy():st.newInvalidDocument(t))}getEntries(e,t){let n=xn();return t.forEach(s=>{const a=this.docs.get(s);n=n.insert(s,a?a.document.mutableCopy():st.newInvalidDocument(s))}),j.resolve(n)}getDocumentsMatchingQuery(e,t,n,s){let a=xn();const u=t.path,h=new ae(u.child("__id-9223372036854775808__")),f=this.docs.getIteratorFrom(h);for(;f.hasNext();){const{key:m,value:{document:y}}=f.getNext();if(!u.isPrefixOf(m.path))break;m.path.length>u.length+1||v_(DS(y),n)<=0||(s.has(y.key)||Kc(t,y))&&(a=a.insert(y.key,y.mutableCopy()))}return j.resolve(a)}getAllFromCollectionGroup(e,t,n,s){de(9500)}ii(e,t){return j.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new fV(this)}getSize(e){return j.resolve(this.size)}}class fV extends ZA{constructor(e){super(),this.Nr=e}applyChanges(e){const t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(n)}),j.waitFor(t)}getFromCache(e,t){return this.Nr.getEntry(e,t)}getAllFromCache(e,t){return this.Nr.getEntries(e,t)}}/**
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
 */class pV{constructor(e){this.persistence=e,this.si=new Ci(t=>bo(t),Gc),this.lastRemoteSnapshotVersion=Ie.min(),this.highestTargetId=0,this.oi=0,this._i=new j_,this.targetCount=0,this.ai=Lo.ur()}forEachTarget(e,t){return this.si.forEach((n,s)=>t(s)),j.resolve()}getLastRemoteSnapshotVersion(e){return j.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return j.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),j.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.oi&&(this.oi=t),j.resolve()}Pr(e){this.si.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.ai=new Lo(t),this.highestTargetId=t),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,t){return this.Pr(t),this.targetCount+=1,j.resolve()}updateTargetData(e,t){return this.Pr(t),j.resolve()}removeTargetData(e,t){return this.si.delete(t.target),this._i.jr(t.targetId),this.targetCount-=1,j.resolve()}removeTargets(e,t,n){let s=0;const a=[];return this.si.forEach((u,h)=>{h.sequenceNumber<=t&&n.get(h.targetId)===null&&(this.si.delete(u),a.push(this.removeMatchingKeysForTargetId(e,h.targetId)),s++)}),j.waitFor(a).next(()=>s)}getTargetCount(e){return j.resolve(this.targetCount)}getTargetData(e,t){const n=this.si.get(t)||null;return j.resolve(n)}addMatchingKeys(e,t,n){return this._i.Wr(t,n),j.resolve()}removeMatchingKeys(e,t,n){this._i.zr(t,n);const s=this.persistence.referenceDelegate,a=[];return s&&t.forEach(u=>{a.push(s.markPotentiallyOrphaned(e,u))}),j.waitFor(a)}removeMatchingKeysForTargetId(e,t){return this._i.jr(t),j.resolve()}getMatchingKeysForTargetId(e,t){const n=this._i.Hr(t);return j.resolve(n)}containsKey(e,t){return j.resolve(this._i.containsKey(t))}}/**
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
 */class B_{constructor(e,t){this.ui={},this.overlays={},this.ci=new kn(0),this.li=!1,this.li=!0,this.hi=new cV,this.referenceDelegate=e(this),this.Pi=new pV(this),this.indexManager=new XD,this.remoteDocumentCache=function(s){return new dV(s)}(n=>this.referenceDelegate.Ti(n)),this.serializer=new qA(t),this.Ii=new lV(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new uV,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.ui[e.toKey()];return n||(n=new hV(t,this.referenceDelegate),this.ui[e.toKey()]=n),n}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,t,n){Z("MemoryPersistence","Starting transaction:",e);const s=new mV(this.ci.next());return this.referenceDelegate.Ei(),n(s).next(a=>this.referenceDelegate.di(s).next(()=>a)).toPromise().then(a=>(s.raiseOnCommittedEvent(),a))}Ai(e,t){return j.or(Object.values(this.ui).map(n=>()=>n.containsKey(e,t)))}}class mV extends OS{constructor(e){super(),this.currentSequenceNumber=e}}class Bf{constructor(e){this.persistence=e,this.Ri=new j_,this.Vi=null}static mi(e){return new Bf(e)}get fi(){if(this.Vi)return this.Vi;throw de(60996)}addReference(e,t,n){return this.Ri.addReference(n,t),this.fi.delete(n.toString()),j.resolve()}removeReference(e,t,n){return this.Ri.removeReference(n,t),this.fi.add(n.toString()),j.resolve()}markPotentiallyOrphaned(e,t){return this.fi.add(t.toString()),j.resolve()}removeTarget(e,t){this.Ri.jr(t.targetId).forEach(s=>this.fi.add(s.toString()));const n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(a=>this.fi.add(a.toString()))}).next(()=>n.removeTargetData(e,t))}Ei(){this.Vi=new Set}di(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return j.forEach(this.fi,n=>{const s=ae.fromPath(n);return this.gi(e,s).next(a=>{a||t.removeEntry(s,Ie.min())})}).next(()=>(this.Vi=null,t.apply(e)))}updateLimboDocument(e,t){return this.gi(e,t).next(n=>{n?this.fi.delete(t.toString()):this.fi.add(t.toString())})}Ti(e){return 0}gi(e,t){return j.or([()=>j.resolve(this.Ri.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ai(e,t)])}}class uf{constructor(e,t){this.persistence=e,this.pi=new Ci(n=>un(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=XA(this,t)}static mi(e,t){return new uf(e,t)}Ei(){}di(e){return j.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}gr(e){const t=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}wr(e){let t=0;return this.pr(e,n=>{t++}).next(()=>t)}pr(e,t){return j.forEach(this.pi,(n,s)=>this.br(e,n,s).next(a=>a?j.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0;const s=this.persistence.getRemoteDocumentCache(),a=s.newChangeBuffer();return s.ii(e,u=>this.br(e,u,t).next(h=>{h||(n++,a.removeEntry(u,Ie.min()))})).next(()=>a.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.pi.set(n,e.currentSequenceNumber),j.resolve()}removeReference(e,t,n){return this.pi.set(n,e.currentSequenceNumber),j.resolve()}updateLimboDocument(e,t){return this.pi.set(t,e.currentSequenceNumber),j.resolve()}Ti(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Ld(e.data.value)),t}br(e,t,n){return j.or([()=>this.persistence.Ai(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const s=this.pi.get(t);return j.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class gV{constructor(e){this.serializer=e}k(e,t,n,s){const a=new Nf("createOrUpgrade",t);n<1&&s>=1&&(function(f){f.createObjectStore(Wc)}(e),function(f){f.createObjectStore(Ic,{keyPath:bb}),f.createObjectStore(wr,{keyPath:kI,autoIncrement:!0}).createIndex(Eo,NI,{unique:!0}),f.createObjectStore(ll)}(e),vE(e),function(f){f.createObjectStore(mo)}(e));let u=j.resolve();return n<3&&s>=3&&(n!==0&&(function(f){f.deleteObjectStore(cl),f.deleteObjectStore(ul),f.deleteObjectStore(Ro)}(e),vE(e)),u=u.next(()=>function(f){const m=f.store(Ro),y={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:Ie.min().toTimestamp(),targetCount:0};return m.put(tf,y)}(a))),n<4&&s>=4&&(n!==0&&(u=u.next(()=>function(f,m){return m.store(wr).J().next(w=>{f.deleteObjectStore(wr),f.createObjectStore(wr,{keyPath:kI,autoIncrement:!0}).createIndex(Eo,NI,{unique:!0});const E=m.store(wr),N=w.map(V=>E.put(V));return j.waitFor(N)})}(e,a))),u=u.next(()=>{(function(f){f.createObjectStore(hl,{keyPath:Bb})})(e)})),n<5&&s>=5&&(u=u.next(()=>this.yi(a))),n<6&&s>=6&&(u=u.next(()=>(function(f){f.createObjectStore(Ec)}(e),this.wi(a)))),n<7&&s>=7&&(u=u.next(()=>this.Si(a))),n<8&&s>=8&&(u=u.next(()=>this.bi(e,a))),n<9&&s>=9&&(u=u.next(()=>{(function(f){f.objectStoreNames.contains("remoteDocumentChanges")&&f.deleteObjectStore("remoteDocumentChanges")})(e)})),n<10&&s>=10&&(u=u.next(()=>this.Di(a))),n<11&&s>=11&&(u=u.next(()=>{(function(f){f.createObjectStore(xf,{keyPath:zb})})(e),function(f){f.createObjectStore(bf,{keyPath:qb})}(e)})),n<12&&s>=12&&(u=u.next(()=>{(function(f){const m=f.createObjectStore(Df,{keyPath:Jb});m.createIndex(pg,Yb,{unique:!1}),m.createIndex(qS,Xb,{unique:!1})})(e)})),n<13&&s>=13&&(u=u.next(()=>function(f){const m=f.createObjectStore(ef,{keyPath:Vb});m.createIndex(Od,Ob),m.createIndex(US,Mb)}(e)).next(()=>this.Ci(e,a)).next(()=>e.deleteObjectStore(mo))),n<14&&s>=14&&(u=u.next(()=>this.Fi(e,a))),n<15&&s>=15&&(u=u.next(()=>function(f){f.createObjectStore(E_,{keyPath:$b,autoIncrement:!0}).createIndex(fg,Wb,{unique:!1}),f.createObjectStore(sc,{keyPath:Gb}).createIndex(BS,Hb,{unique:!1}),f.createObjectStore(oc,{keyPath:Kb}).createIndex(zS,Qb,{unique:!1})}(e))),n<16&&s>=16&&(u=u.next(()=>{t.objectStore(sc).clear()}).next(()=>{t.objectStore(oc).clear()})),n<17&&s>=17&&(u=u.next(()=>{(function(f){f.createObjectStore(T_,{keyPath:Zb})})(e)})),n<18&&s>=18&&aT()&&(u=u.next(()=>{t.objectStore(sc).clear()}).next(()=>{t.objectStore(oc).clear()})),u}wi(e){let t=0;return e.store(mo).ee((n,s)=>{t+=lf(s)}).next(()=>{const n={byteSize:t};return e.store(Ec).put(dg,n)})}yi(e){const t=e.store(Ic),n=e.store(wr);return t.J().next(s=>j.forEach(s,a=>{const u=IDBKeyRange.bound([a.userId,ms],[a.userId,a.lastAcknowledgedBatchId]);return n.J(Eo,u).next(h=>j.forEach(h,f=>{_e(f.userId===a.userId,18650,"Cannot process batch from unexpected user",{batchId:f.batchId});const m=_o(this.serializer,f);return KA(e,a.userId,m).next(()=>{})}))}))}Si(e){const t=e.store(cl),n=e.store(mo);return e.store(Ro).get(tf).next(s=>{const a=[];return n.ee((u,h)=>{const f=new Ve(u),m=function(w){return[0,un(w)]}(f);a.push(t.get(m).next(y=>y?j.resolve():(w=>t.put({targetId:0,path:un(w),sequenceNumber:s.highestListenSequenceNumber}))(f)))}).next(()=>j.waitFor(a))})}bi(e,t){e.createObjectStore(Tc,{keyPath:jb});const n=t.store(Tc),s=new U_,a=u=>{if(s.add(u)){const h=u.lastSegment(),f=u.popLast();return n.put({collectionId:h,parent:un(f)})}};return t.store(mo).ee({X:!0},(u,h)=>{const f=new Ve(u);return a(f.popLast())}).next(()=>t.store(ll).ee({X:!0},([u,h,f],m)=>{const y=$r(h);return a(y.popLast())}))}Di(e){const t=e.store(ul);return t.ee((n,s)=>{const a=Qu(s),u=$A(this.serializer,a);return t.put(u)})}Ci(e,t){const n=t.store(mo),s=[];return n.ee((a,u)=>{const h=t.store(ef),f=function(w){return w.document?new ae(Ve.fromString(w.document.name).popFirst(5)):w.noDocument?ae.fromSegments(w.noDocument.path):w.unknownDocument?ae.fromSegments(w.unknownDocument.path):de(36783)}(u).path.toArray(),m={prefixPath:f.slice(0,f.length-2),collectionGroup:f[f.length-2],documentId:f[f.length-1],readTime:u.readTime||[0,0],unknownDocument:u.unknownDocument,noDocument:u.noDocument,document:u.document,hasCommittedMutations:!!u.hasCommittedMutations};s.push(h.put(m))}).next(()=>j.waitFor(s))}Fi(e,t){const n=t.store(wr),s=eP(this.serializer),a=new B_(Bf.mi,this.serializer.yt);return n.J().next(u=>{const h=new Map;return u.forEach(f=>{let m=h.get(f.userId)??Ne();_o(this.serializer,f).keys().forEach(y=>m=m.add(y)),h.set(f.userId,m)}),j.forEach(h,(f,m)=>{const y=new Wt(m),w=Uf.wt(this.serializer,y),E=a.getIndexManager(y),N=jf.wt(y,this.serializer,E,a.referenceDelegate);return new tP(s,N,w,E).recalculateAndSaveOverlaysForDocumentKeys(new mg(t,kn.ce),f).next()})})}}function vE(r){r.createObjectStore(cl,{keyPath:Fb}).createIndex(I_,Ub,{unique:!0}),r.createObjectStore(ul,{keyPath:"targetId"}).createIndex(jS,Lb,{unique:!0}),r.createObjectStore(Ro)}const os="IndexedDbPersistence",zm=18e5,qm=5e3,$m="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",nP="main";class z_{constructor(e,t,n,s,a,u,h,f,m,y,w=18){if(this.allowTabSynchronization=e,this.persistenceKey=t,this.clientId=n,this.Mi=a,this.window=u,this.document=h,this.xi=m,this.Oi=y,this.Ni=w,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=E=>Promise.resolve(),!z_.v())throw new J(W.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new iV(this,s),this.$i=t+nP,this.serializer=new qA(f),this.Ui=new Hr(this.$i,this.Ni,new gV(this.serializer)),this.hi=new GD,this.Pi=new eV(this.referenceDelegate,this.serializer),this.remoteDocumentCache=eP(this.serializer),this.Ii=new WD,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,y===!1&&St(os,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new J(W.FAILED_PRECONDITION,$m);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new kn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async t=>{if(this.started)return e(t)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async t=>{t.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Ad(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(t=>{t||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(t=>this.isPrimary&&!t?this.Zi(e).next(()=>!1):!!t&&this.Xi(e).next(()=>!0))).catch(e=>{if(Ds(e))return Z(os,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return Z(os,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return zu(e).get(Fa).next(t=>j.resolve(this.es(t)))}ts(e){return Ad(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,zm)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",t=>{const n=Ft(t,hl);return n.J().next(s=>{const a=this.ss(s,zm),u=s.filter(h=>a.indexOf(h)===-1);return j.forEach(u,h=>n.delete(h.clientId)).next(()=>u)})}).catch(()=>[]);if(this.Ki)for(const t of e)this.Ki.removeItem(this._s(t.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?j.resolve(!0):zu(e).get(Fa).next(t=>{if(t!==null&&this.rs(t.leaseTimestampMs,qm)&&!this.us(t.ownerId)){if(this.es(t)&&this.networkEnabled)return!0;if(!this.es(t)){if(!t.allowTabSynchronization)throw new J(W.FAILED_PRECONDITION,$m);return!1}}return!(!this.networkEnabled||!this.inForeground)||Ad(e).J().next(n=>this.ss(n,qm).find(s=>{if(this.clientId!==s.clientId){const a=!this.networkEnabled&&s.networkEnabled,u=!this.inForeground&&s.inForeground,h=this.networkEnabled===s.networkEnabled;if(a||u&&h)return!0}return!1})===void 0)}).next(t=>(this.isPrimary!==t&&Z(os,`Client ${t?"is":"is not"} eligible for a primary lease.`),t))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[Wc,hl],e=>{const t=new mg(e,kn.ce);return this.Zi(t).next(()=>this.ts(t))}),this.Ui.close(),this.Ps()}ss(e,t){return e.filter(n=>this.rs(n.updateTimeMs,t)&&!this.us(n.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>Ad(e).J().next(t=>this.ss(t,zm).map(n=>n.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,t){return jf.wt(e,this.serializer,t,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new ZD(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return Uf.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,t,n){Z(os,"Starting transaction:",e);const s=t==="readonly"?"readonly":"readwrite",a=function(f){return f===18?nD:f===17?HS:f===16?tD:f===15?S_:f===14?GS:f===13?WS:f===12?eD:f===11?$S:void de(60245)}(this.Ni);let u;return this.Ui.runTransaction(e,s,a,h=>(u=new mg(h,this.ci?this.ci.next():kn.ce),t==="readwrite-primary"?this.Hi(u).next(f=>!!f||this.Yi(u)).next(f=>{if(!f)throw St(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new J(W.FAILED_PRECONDITION,VS);return n(u)}).next(f=>this.Xi(u).next(()=>f)):this.Is(u).next(()=>n(u)))).then(h=>(u.raiseOnCommittedEvent(),h))}Is(e){return zu(e).get(Fa).next(t=>{if(t!==null&&this.rs(t.leaseTimestampMs,qm)&&!this.us(t.ownerId)&&!this.es(t)&&!(this.Oi||this.allowTabSynchronization&&t.allowTabSynchronization))throw new J(W.FAILED_PRECONDITION,$m)})}Xi(e){const t={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return zu(e).put(Fa,t)}static v(){return Hr.v()}Zi(e){const t=zu(e);return t.get(Fa).next(n=>this.es(n)?(Z(os,"Releasing primary lease."),t.delete(Fa)):j.resolve())}rs(e,t){const n=Date.now();return!(e<n-t)&&(!(e>n)||(St(`Detected an update time that is in the future: ${e} > ${n}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const t=/(?:Version|Mobile)\/1[456]/;oT()&&(navigator.appVersion.match(t)||navigator.userAgent.match(t))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var t;try{const n=((t=this.Ki)==null?void 0:t.getItem(this._s(e)))!==null;return Z(os,`Client '${e}' ${n?"is":"is not"} zombied in LocalStorage`),n}catch(n){return St(os,"Failed to get zombied client id.",n),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){St("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function zu(r){return Ft(r,Wc)}function Ad(r){return Ft(r,hl)}function q_(r,e){let t=r.projectId;return r.isDefaultDatabase||(t+="."+r.database),"firestore/"+e+"/"+t+"/"}/**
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
 */class $_{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Es=n,this.ds=s}static As(e,t){let n=Ne(),s=Ne();for(const a of t.docChanges)switch(a.type){case 0:n=n.add(a.doc.key);break;case 1:s=s.add(a.doc.key)}return new $_(e,t.fromCache,n,s)}}/**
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
 */class _V{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class rP{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return oT()?8:MS(gt())>0?6:4}()}initialize(e,t){this.ps=e,this.indexManager=t,this.Rs=!0}getDocumentsMatchingQuery(e,t,n,s){const a={result:null};return this.ys(e,t).next(u=>{a.result=u}).next(()=>{if(!a.result)return this.ws(e,t,s,n).next(u=>{a.result=u})}).next(()=>{if(a.result)return;const u=new _V;return this.Ss(e,t,u).next(h=>{if(a.result=h,this.Vs)return this.bs(e,t,u,h.size)})}).next(()=>a.result)}bs(e,t,n,s){return n.documentReadCount<this.fs?($a()<=De.DEBUG&&Z("QueryEngine","SDK will not create cache indexes for query:",Wa(t),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),j.resolve()):($a()<=De.DEBUG&&Z("QueryEngine","Query:",Wa(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.gs*s?($a()<=De.DEBUG&&Z("QueryEngine","The SDK decides to create cache indexes for query:",Wa(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,yn(t))):j.resolve())}ys(e,t){if(qI(t))return j.resolve(null);let n=yn(t);return this.indexManager.getIndexType(e,n).next(s=>s===0?null:(t.limit!==null&&s===1&&(t=sf(t,null,"F"),n=yn(t)),this.indexManager.getDocumentsMatchingTarget(e,n).next(a=>{const u=Ne(...a);return this.ps.getDocuments(e,u).next(h=>this.indexManager.getMinOffset(e,n).next(f=>{const m=this.Ds(t,h);return this.Cs(t,m,u,f.readTime)?this.ys(e,sf(t,null,"F")):this.vs(e,m,t,f)}))})))}ws(e,t,n,s){return qI(t)||s.isEqual(Ie.min())?j.resolve(null):this.ps.getDocuments(e,n).next(a=>{const u=this.Ds(t,a);return this.Cs(t,u,n,s)?j.resolve(null):($a()<=De.DEBUG&&Z("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Wa(t)),this.vs(e,u,t,bS(s,al)).next(h=>h))})}Ds(e,t){let n=new Qe(pA(e));return t.forEach((s,a)=>{Kc(e,a)&&(n=n.add(a))}),n}Cs(e,t,n,s){if(e.limit===null)return!1;if(n.size!==t.size)return!0;const a=e.limitType==="F"?t.last():t.first();return!!a&&(a.hasPendingWrites||a.version.compareTo(s)>0)}Ss(e,t,n){return $a()<=De.DEBUG&&Z("QueryEngine","Using full collection scan to execute query:",Wa(t)),this.ps.getDocumentsMatchingQuery(e,t,qn.min(),n)}vs(e,t,n,s){return this.ps.getDocumentsMatchingQuery(e,n,s).next(a=>(t.forEach(u=>{a=a.insert(u.key,u)}),a))}}/**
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
 */const W_="LocalStore",yV=3e8;class vV{constructor(e,t,n,s){this.persistence=e,this.Fs=t,this.serializer=s,this.Ms=new tt(Ce),this.xs=new Ci(a=>bo(a),Gc),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(n)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new tP(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.Ms))}}function iP(r,e,t,n){return new vV(r,e,t,n)}async function sP(r,e){const t=he(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(a=>(s=a,t.Bs(e),t.mutationQueue.getAllMutationBatches(n))).next(a=>{const u=[],h=[];let f=Ne();for(const m of s){u.push(m.batchId);for(const y of m.mutations)f=f.add(y.key)}for(const m of a){h.push(m.batchId);for(const y of m.mutations)f=f.add(y.key)}return t.localDocuments.getDocuments(n,f).next(m=>({Ls:m,removedBatchIds:u,addedBatchIds:h}))})})}function wV(r,e){const t=he(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{const s=e.batch.keys(),a=t.Ns.newChangeBuffer({trackRemovals:!0});return function(h,f,m,y){const w=m.batch,E=w.keys();let N=j.resolve();return E.forEach(V=>{N=N.next(()=>y.getEntry(f,V)).next(U=>{const L=m.docVersions.get(V);_e(L!==null,48541),U.version.compareTo(L)<0&&(w.applyToRemoteDocument(U,m),U.isValidDocument()&&(U.setReadTime(m.commitVersion),y.addEntry(U)))})}),N.next(()=>h.mutationQueue.removeMutationBatch(f,w))}(t,n,e,a).next(()=>a.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,function(h){let f=Ne();for(let m=0;m<h.mutationResults.length;++m)h.mutationResults[m].transformResults.length>0&&(f=f.add(h.batch.mutations[m].key));return f}(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function oP(r){const e=he(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Pi.getLastRemoteSnapshotVersion(t))}function IV(r,e){const t=he(r),n=e.snapshotVersion;let s=t.Ms;return t.persistence.runTransaction("Apply remote event","readwrite-primary",a=>{const u=t.Ns.newChangeBuffer({trackRemovals:!0});s=t.Ms;const h=[];e.targetChanges.forEach((y,w)=>{const E=s.get(w);if(!E)return;h.push(t.Pi.removeMatchingKeys(a,y.removedDocuments,w).next(()=>t.Pi.addMatchingKeys(a,y.addedDocuments,w)));let N=E.withSequenceNumber(a.currentSequenceNumber);e.targetMismatches.get(w)!==null?N=N.withResumeToken(vt.EMPTY_BYTE_STRING,Ie.min()).withLastLimboFreeSnapshotVersion(Ie.min()):y.resumeToken.approximateByteSize()>0&&(N=N.withResumeToken(y.resumeToken,n)),s=s.insert(w,N),function(U,L,te){return U.resumeToken.approximateByteSize()===0||L.snapshotVersion.toMicroseconds()-U.snapshotVersion.toMicroseconds()>=yV?!0:te.addedDocuments.size+te.modifiedDocuments.size+te.removedDocuments.size>0}(E,N,y)&&h.push(t.Pi.updateTargetData(a,N))});let f=xn(),m=Ne();if(e.documentUpdates.forEach(y=>{e.resolvedLimboDocuments.has(y)&&h.push(t.persistence.referenceDelegate.updateLimboDocument(a,y))}),h.push(aP(a,u,e.documentUpdates).next(y=>{f=y.ks,m=y.qs})),!n.isEqual(Ie.min())){const y=t.Pi.getLastRemoteSnapshotVersion(a).next(w=>t.Pi.setTargetsMetadata(a,a.currentSequenceNumber,n));h.push(y)}return j.waitFor(h).next(()=>u.apply(a)).next(()=>t.localDocuments.getLocalViewOfDocuments(a,f,m)).next(()=>f)}).then(a=>(t.Ms=s,a))}function aP(r,e,t){let n=Ne(),s=Ne();return t.forEach(a=>n=n.add(a)),e.getEntries(r,n).next(a=>{let u=xn();return t.forEach((h,f)=>{const m=a.get(h);f.isFoundDocument()!==m.isFoundDocument()&&(s=s.add(h)),f.isNoDocument()&&f.version.isEqual(Ie.min())?(e.removeEntry(h,f.readTime),u=u.insert(h,f)):!m.isValidDocument()||f.version.compareTo(m.version)>0||f.version.compareTo(m.version)===0&&m.hasPendingWrites?(e.addEntry(f),u=u.insert(h,f)):Z(W_,"Ignoring outdated watch update for ",h,". Current version:",m.version," Watch version:",f.version)}),{ks:u,qs:s}})}function EV(r,e){const t=he(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=ms),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function yl(r,e){const t=he(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Pi.getTargetData(n,e).next(a=>a?(s=a,j.resolve(s)):t.Pi.allocateTargetId(n).next(u=>(s=new vi(e,u,"TargetPurposeListen",n.currentSequenceNumber),t.Pi.addTargetData(n,s).next(()=>s))))}).then(n=>{const s=t.Ms.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.Ms=t.Ms.insert(n.targetId,n),t.xs.set(e,n.targetId)),n})}async function vl(r,e,t){const n=he(r),s=n.Ms.get(e),a=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",a,u=>n.persistence.referenceDelegate.removeTarget(u,s))}catch(u){if(!Ds(u))throw u;Z(W_,`Failed to update sequence numbers for target ${e}: ${u}`)}n.Ms=n.Ms.remove(e),n.xs.delete(s.target)}function cf(r,e,t){const n=he(r);let s=Ie.min(),a=Ne();return n.persistence.runTransaction("Execute query","readwrite",u=>function(f,m,y){const w=he(f),E=w.xs.get(y);return E!==void 0?j.resolve(w.Ms.get(E)):w.Pi.getTargetData(m,y)}(n,u,yn(e)).next(h=>{if(h)return s=h.lastLimboFreeSnapshotVersion,n.Pi.getMatchingKeysForTargetId(u,h.targetId).next(f=>{a=f})}).next(()=>n.Fs.getDocumentsMatchingQuery(u,e,t?s:Ie.min(),t?a:Ne())).next(h=>(cP(n,fA(e),h),{documents:h,Qs:a})))}function lP(r,e){const t=he(r),n=he(t.Pi),s=t.Ms.get(e);return s?Promise.resolve(s.target):t.persistence.runTransaction("Get target data","readonly",a=>n.At(a,e).next(u=>u?u.target:null))}function uP(r,e){const t=he(r),n=t.Os.get(e)||Ie.min();return t.persistence.runTransaction("Get new document changes","readonly",s=>t.Ns.getAllFromCollectionGroup(s,e,bS(n,al),Number.MAX_SAFE_INTEGER)).then(s=>(cP(t,e,s),s))}function cP(r,e,t){let n=r.Os.get(e)||Ie.min();t.forEach((s,a)=>{a.readTime.compareTo(n)>0&&(n=a.readTime)}),r.Os.set(e,n)}async function TV(r,e,t,n){const s=he(r);let a=Ne(),u=xn();for(const m of t){const y=e.$s(m.metadata.name);m.document&&(a=a.add(y));const w=e.Us(m);w.setReadTime(e.Ks(m.metadata.readTime)),u=u.insert(y,w)}const h=s.Ns.newChangeBuffer({trackRemovals:!0}),f=await yl(s,function(y){return yn(bl(Ve.fromString(`__bundle__/docs/${y}`)))}(n));return s.persistence.runTransaction("Apply bundle documents","readwrite",m=>aP(m,h,u).next(y=>(h.apply(m),y)).next(y=>s.Pi.removeMatchingKeysForTargetId(m,f.targetId).next(()=>s.Pi.addMatchingKeys(m,a,f.targetId)).next(()=>s.localDocuments.getLocalViewOfDocuments(m,y.ks,y.qs)).next(()=>y.ks)))}async function SV(r,e,t=Ne()){const n=await yl(r,yn(L_(e.bundledQuery))),s=he(r);return s.persistence.runTransaction("Save named query","readwrite",a=>{const u=At(e.readTime);if(n.snapshotVersion.compareTo(u)>=0)return s.Ii.saveNamedQuery(a,e);const h=n.withResumeToken(vt.EMPTY_BYTE_STRING,u);return s.Ms=s.Ms.insert(h.targetId,h),s.Pi.updateTargetData(a,h).next(()=>s.Pi.removeMatchingKeysForTargetId(a,n.targetId)).next(()=>s.Pi.addMatchingKeys(a,t,n.targetId)).next(()=>s.Ii.saveNamedQuery(a,e))})}/**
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
 */const hP="firestore_clients";function wE(r,e){return`${hP}_${r}_${e}`}const dP="firestore_mutations";function IE(r,e,t){let n=`${dP}_${r}_${t}`;return e.isAuthenticated()&&(n+=`_${e.uid}`),n}const fP="firestore_targets";function Wm(r,e){return`${fP}_${r}_${e}`}/**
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
 */const Fr="SharedClientState";class hf{constructor(e,t,n,s){this.user=e,this.batchId=t,this.state=n,this.error=s}static Ws(e,t,n){const s=JSON.parse(n);let a,u=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return u&&s.error&&(u=typeof s.error.message=="string"&&typeof s.error.code=="string",u&&(a=new J(s.error.code,s.error.message))),u?new hf(e,t,s.state,a):(St(Fr,`Failed to parse mutation state for ID '${t}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class cc{constructor(e,t,n){this.targetId=e,this.state=t,this.error=n}static Ws(e,t){const n=JSON.parse(t);let s,a=typeof n=="object"&&["not-current","current","rejected"].indexOf(n.state)!==-1&&(n.error===void 0||typeof n.error=="object");return a&&n.error&&(a=typeof n.error.message=="string"&&typeof n.error.code=="string",a&&(s=new J(n.error.code,n.error.message))),a?new cc(e,n.state,s):(St(Fr,`Failed to parse target state for ID '${e}': ${t}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class df{constructor(e,t){this.clientId=e,this.activeTargetIds=t}static Ws(e,t){const n=JSON.parse(t);let s=typeof n=="object"&&n.activeTargetIds instanceof Array,a=k_();for(let u=0;s&&u<n.activeTargetIds.length;++u)s=LS(n.activeTargetIds[u]),a=a.add(n.activeTargetIds[u]);return s?new df(e,a):(St(Fr,`Failed to parse client data for instance '${e}': ${t}`),null)}}class G_{constructor(e,t){this.clientId=e,this.onlineState=t}static Ws(e){const t=JSON.parse(e);return typeof t=="object"&&["Unknown","Online","Offline"].indexOf(t.onlineState)!==-1&&typeof t.clientId=="string"?new G_(t.clientId,t.onlineState):(St(Fr,`Failed to parse online state: ${e}`),null)}}class Ng{constructor(){this.activeTargetIds=k_()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Gm{constructor(e,t,n,s,a){this.window=e,this.Mi=t,this.persistenceKey=n,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new tt(Ce),this.started=!1,this.Xs=[];const u=n.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=a,this.eo=wE(this.persistenceKey,this.Js),this.no=function(f){return`firestore_sequence_number_${f}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new Ng),this.ro=new RegExp(`^${hP}_${u}_([^_]*)$`),this.io=new RegExp(`^${dP}_${u}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${fP}_${u}_(\\d+)$`),this.oo=function(f){return`firestore_online_state_${f}`}(this.persistenceKey),this._o=function(f){return`firestore_bundle_loaded_v2_${f}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const n of e){if(n===this.Js)continue;const s=this.getItem(wE(this.persistenceKey,n));if(s){const a=df.Ws(n,s);a&&(this.Zs=this.Zs.insert(a.clientId,a))}}this.ao();const t=this.storage.getItem(this.oo);if(t){const n=this.uo(t);n&&this.co(n)}for(const n of this.Xs)this.Ys(n);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let t=!1;return this.Zs.forEach((n,s)=>{s.activeTargetIds.has(e)&&(t=!0)}),t}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,t,n){this.ho(e,t,n),this.Po(e)}addLocalQueryTarget(e,t=!0){let n="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(Wm(this.persistenceKey,e));if(s){const a=cc.Ws(e,s);a&&(n=a.state)}}return t&&this.To.zs(e),this.ao(),n}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Wm(this.persistenceKey,e))}updateQueryState(e,t,n){this.Io(e,t,n)}handleUserChange(e,t,n){t.forEach(s=>{this.Po(s)}),this.currentUser=e,n.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const t=this.storage.getItem(e);return Z(Fr,"READ",e,t),t}setItem(e,t){Z(Fr,"SET",e,t),this.storage.setItem(e,t)}removeItem(e){Z(Fr,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const t=e;if(t.storageArea===this.storage){if(Z(Fr,"EVENT",t.key,t.newValue),t.key===this.eo)return void St("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(t.key!==null){if(this.ro.test(t.key)){if(t.newValue==null){const n=this.Ro(t.key);return this.Vo(n,null)}{const n=this.mo(t.key,t.newValue);if(n)return this.Vo(n.clientId,n)}}else if(this.io.test(t.key)){if(t.newValue!==null){const n=this.fo(t.key,t.newValue);if(n)return this.po(n)}}else if(this.so.test(t.key)){if(t.newValue!==null){const n=this.yo(t.key,t.newValue);if(n)return this.wo(n)}}else if(t.key===this.oo){if(t.newValue!==null){const n=this.uo(t.newValue);if(n)return this.co(n)}}else if(t.key===this.no){const n=function(a){let u=kn.ce;if(a!=null)try{const h=JSON.parse(a);_e(typeof h=="number",30636,{So:a}),u=h}catch(h){St(Fr,"Failed to read sequence number from WebStorage",h)}return u}(t.newValue);n!==kn.ce&&this.sequenceNumberHandler(n)}else if(t.key===this._o){const n=this.bo(t.newValue);await Promise.all(n.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(t)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,t,n){const s=new hf(this.currentUser,e,t,n),a=IE(this.persistenceKey,this.currentUser,e);this.setItem(a,s.Gs())}Po(e){const t=IE(this.persistenceKey,this.currentUser,e);this.removeItem(t)}Eo(e){const t={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(t))}Io(e,t,n){const s=Wm(this.persistenceKey,e),a=new cc(e,t,n);this.setItem(s,a.Gs())}Ao(e){const t=JSON.stringify(Array.from(e));this.setItem(this._o,t)}Ro(e){const t=this.ro.exec(e);return t?t[1]:null}mo(e,t){const n=this.Ro(e);return df.Ws(n,t)}fo(e,t){const n=this.io.exec(e),s=Number(n[1]),a=n[2]!==void 0?n[2]:null;return hf.Ws(new Wt(a),s,t)}yo(e,t){const n=this.so.exec(e),s=Number(n[1]);return cc.Ws(s,t)}uo(e){return G_.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);Z(Fr,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,t){const n=t?this.Zs.insert(e,t):this.Zs.remove(e),s=this.lo(this.Zs),a=this.lo(n),u=[],h=[];return a.forEach(f=>{s.has(f)||u.push(f)}),s.forEach(f=>{a.has(f)||h.push(f)}),this.syncEngine.Fo(u,h).then(()=>{this.Zs=n})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let t=k_();return e.forEach((n,s)=>{t=t.unionWith(s.activeTargetIds)}),t}}class pP{constructor(){this.Mo=new Ng,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,t,n){this.xo[e]=t}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Ng,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class AV{Oo(e){}shutdown(){}}/**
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
 */const EE="ConnectivityMonitor";class TE{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){Z(EE,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){Z(EE,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */const Hm="RestConnection",PV={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class RV{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=t+"://"+e.host,this.Ko=`projects/${n}/databases/${s}`,this.Wo=this.databaseId.database===gg?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Go(e,t,n,s,a){const u=xg(),h=this.zo(e,t.toUriEncodedString());Z(Hm,`Sending RPC '${e}' ${u}:`,h,n);const f={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(f,s,a);const{host:m}=new URL(h),y=Pl(m);return this.Jo(e,h,f,n,y).then(w=>(Z(Hm,`Received RPC '${e}' ${u}: `,w),w),w=>{throw Xr(Hm,`RPC '${e}' ${u} failed with error: `,w,"url: ",h,"request:",n),w})}Ho(e,t,n,s,a,u){return this.Go(e,t,n,s,a)}jo(e,t,n){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+xl}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,a)=>e[a]=s),n&&n.headers.forEach((s,a)=>e[a]=s)}zo(e,t){const n=PV[e];return`${this.Uo}/v1/${t}:${n}`}terminate(){}}/**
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
 */class CV{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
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
 */const on="WebChannelConnection";class kV extends RV{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,t,n,s,a){const u=xg();return new Promise((h,f)=>{const m=new IS;m.setWithCredentials(!0),m.listenOnce(ES.COMPLETE,()=>{try{switch(m.getLastErrorCode()){case bd.NO_ERROR:const w=m.getResponseJson();Z(on,`XHR for RPC '${e}' ${u} received:`,JSON.stringify(w)),h(w);break;case bd.TIMEOUT:Z(on,`RPC '${e}' ${u} timed out`),f(new J(W.DEADLINE_EXCEEDED,"Request time out"));break;case bd.HTTP_ERROR:const E=m.getStatus();if(Z(on,`RPC '${e}' ${u} failed with status:`,E,"response text:",m.getResponseText()),E>0){let N=m.getResponseJson();Array.isArray(N)&&(N=N[0]);const V=N==null?void 0:N.error;if(V&&V.status&&V.message){const U=function(te){const Q=te.toLowerCase().replace(/_/g,"-");return Object.values(W).indexOf(Q)>=0?Q:W.UNKNOWN}(V.status);f(new J(U,V.message))}else f(new J(W.UNKNOWN,"Server responded with status "+m.getStatus()))}else f(new J(W.UNAVAILABLE,"Connection failed."));break;default:de(9055,{l_:e,streamId:u,h_:m.getLastErrorCode(),P_:m.getLastError()})}}finally{Z(on,`RPC '${e}' ${u} completed.`)}});const y=JSON.stringify(s);Z(on,`RPC '${e}' ${u} sending request:`,s),m.send(t,"POST",y,n,15)})}T_(e,t,n){const s=xg(),a=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],u=AS(),h=SS(),f={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},m=this.longPollingOptions.timeoutSeconds;m!==void 0&&(f.longPollingTimeout=Math.round(1e3*m)),this.useFetchStreams&&(f.useFetchStreams=!0),this.jo(f.initMessageHeaders,t,n),f.encodeInitMessageHeaders=!0;const y=a.join("");Z(on,`Creating RPC '${e}' stream ${s}: ${y}`,f);const w=u.createWebChannel(y,f);this.I_(w);let E=!1,N=!1;const V=new CV({Yo:L=>{N?Z(on,`Not sending because RPC '${e}' stream ${s} is closed:`,L):(E||(Z(on,`Opening RPC '${e}' stream ${s} transport.`),w.open(),E=!0),Z(on,`RPC '${e}' stream ${s} sending:`,L),w.send(L))},Zo:()=>w.close()}),U=(L,te,Q)=>{L.listen(te,Y=>{try{Q(Y)}catch(le){setTimeout(()=>{throw le},0)}})};return U(w,Gu.EventType.OPEN,()=>{N||(Z(on,`RPC '${e}' stream ${s} transport opened.`),V.o_())}),U(w,Gu.EventType.CLOSE,()=>{N||(N=!0,Z(on,`RPC '${e}' stream ${s} transport closed`),V.a_(),this.E_(w))}),U(w,Gu.EventType.ERROR,L=>{N||(N=!0,Xr(on,`RPC '${e}' stream ${s} transport errored. Name:`,L.name,"Message:",L.message),V.a_(new J(W.UNAVAILABLE,"The operation could not be completed")))}),U(w,Gu.EventType.MESSAGE,L=>{var te;if(!N){const Q=L.data[0];_e(!!Q,16349);const Y=Q,le=(Y==null?void 0:Y.error)||((te=Y[0])==null?void 0:te.error);if(le){Z(on,`RPC '${e}' stream ${s} received error:`,le);const ce=le.status;let ye=function(k){const x=kt[k];if(x!==void 0)return RA(x)}(ce),D=le.message;ye===void 0&&(ye=W.INTERNAL,D="Unknown error status: "+ce+" with message "+le.message),N=!0,V.a_(new J(ye,D)),w.close()}else Z(on,`RPC '${e}' stream ${s} received:`,Q),V.u_(Q)}}),U(h,TS.STAT_EVENT,L=>{L.stat===ug.PROXY?Z(on,`RPC '${e}' stream ${s} detected buffering proxy`):L.stat===ug.NOPROXY&&Z(on,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{V.__()},0),V}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(t=>t===e)}}/**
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
 */function mP(){return typeof window<"u"?window:null}function zd(){return typeof document<"u"?document:null}/**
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
 */function Xc(r){return new VD(r,!0)}/**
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
 */const SE="PersistentStream";class gP{constructor(e,t,n,s,a,u,h,f){this.Mi=e,this.S_=n,this.b_=s,this.connection=a,this.authCredentialsProvider=u,this.appCheckCredentialsProvider=h,this.listener=f,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new H_(e,t)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():t&&t.code===W.RESOURCE_EXHAUSTED?(St(t.toString()),St("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):t&&t.code===W.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(t)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),t=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.D_===t&&this.G_(n,s)},n=>{e(()=>{const s=new J(W.UNKNOWN,"Fetching auth token failed: "+n.message);return this.z_(s)})})}G_(e,t){const n=this.W_(this.D_);this.stream=this.j_(e,t),this.stream.Xo(()=>{n(()=>this.listener.Xo())}),this.stream.t_(()=>{n(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{n(()=>this.z_(s))}),this.stream.onMessage(s=>{n(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return Z(SE,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return t=>{this.Mi.enqueueAndForget(()=>this.D_===e?t():(Z(SE,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class NV extends gP{constructor(e,t,n,s,a,u){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,u),this.serializer=a}j_(e,t){return this.connection.T_("Listen",e,t)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const t=LD(this.serializer,e),n=function(a){if(!("targetChange"in a))return Ie.min();const u=a.targetChange;return u.targetIds&&u.targetIds.length?Ie.min():u.readTime?At(u.readTime):Ie.min()}(e);return this.listener.H_(t,n)}Y_(e){const t={};t.database=Ag(this.serializer),t.addTarget=function(a,u){let h;const f=u.target;if(h=nf(f)?{documents:LA(a,f)}:{query:FA(a,f).ft},h.targetId=u.targetId,u.resumeToken.approximateByteSize()>0){h.resumeToken=xA(a,u.resumeToken);const m=Tg(a,u.expectedCount);m!==null&&(h.expectedCount=m)}else if(u.snapshotVersion.compareTo(Ie.min())>0){h.readTime=_l(a,u.snapshotVersion.toTimestamp());const m=Tg(a,u.expectedCount);m!==null&&(h.expectedCount=m)}return h}(this.serializer,e);const n=UD(this.serializer,e);n&&(t.labels=n),this.q_(t)}Z_(e){const t={};t.database=Ag(this.serializer),t.removeTarget=e,this.q_(t)}}class xV extends gP{constructor(e,t,n,s,a,u){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,u),this.serializer=a}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,t){return this.connection.T_("Write",e,t)}J_(e){return _e(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,_e(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){_e(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const t=FD(e.writeResults,e.commitTime),n=At(e.commitTime);return this.listener.na(n,t)}ra(){const e={};e.database=Ag(this.serializer),this.q_(e)}ea(e){const t={streamToken:this.lastStreamToken,writes:e.map(n=>kc(this.serializer,n))};this.q_(t)}}/**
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
 */class bV{}class DV extends bV{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new J(W.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,t,n,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,u])=>this.connection.Go(e,Sg(t,n),s,a,u)).catch(a=>{throw a.name==="FirebaseError"?(a.code===W.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new J(W.UNKNOWN,a.toString())})}Ho(e,t,n,s,a){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([u,h])=>this.connection.Ho(e,Sg(t,n),s,u,h,a)).catch(u=>{throw u.name==="FirebaseError"?(u.code===W.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),u):new J(W.UNKNOWN,u.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class VV{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(St(t),this.aa=!1):Z("OnlineStateTracker",t)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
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
 */const Fo="RemoteStore";class OV{constructor(e,t,n,s,a){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=a,this.Aa.Oo(u=>{n.enqueueAndForget(async()=>{Os(this)&&(Z(Fo,"Restarting streams for network reachability change."),await async function(f){const m=he(f);m.Ea.add(4),await Ol(m),m.Ra.set("Unknown"),m.Ea.delete(4),await Zc(m)}(this))})}),this.Ra=new VV(n,s)}}async function Zc(r){if(Os(r))for(const e of r.da)await e(!0)}async function Ol(r){for(const e of r.da)await e(!1)}function zf(r,e){const t=he(r);t.Ia.has(e.targetId)||(t.Ia.set(e.targetId,e),J_(t)?Q_(t):Ll(t).O_()&&K_(t,e))}function wl(r,e){const t=he(r),n=Ll(t);t.Ia.delete(e),n.O_()&&_P(t,e),t.Ia.size===0&&(n.O_()?n.L_():Os(t)&&t.Ra.set("Unknown"))}function K_(r,e){if(r.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Ie.min())>0){const t=r.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Ll(r).Y_(e)}function _P(r,e){r.Va.Ue(e),Ll(r).Z_(e)}function Q_(r){r.Va=new ND({getRemoteKeysForTarget:e=>r.remoteSyncer.getRemoteKeysForTarget(e),At:e=>r.Ia.get(e)||null,ht:()=>r.datastore.serializer.databaseId}),Ll(r).start(),r.Ra.ua()}function J_(r){return Os(r)&&!Ll(r).x_()&&r.Ia.size>0}function Os(r){return he(r).Ea.size===0}function yP(r){r.Va=void 0}async function MV(r){r.Ra.set("Online")}async function LV(r){r.Ia.forEach((e,t)=>{K_(r,e)})}async function FV(r,e){yP(r),J_(r)?(r.Ra.ha(e),Q_(r)):r.Ra.set("Unknown")}async function UV(r,e,t){if(r.Ra.set("Online"),e instanceof NA&&e.state===2&&e.cause)try{await async function(s,a){const u=a.cause;for(const h of a.targetIds)s.Ia.has(h)&&(await s.remoteSyncer.rejectListen(h,u),s.Ia.delete(h),s.Va.removeTarget(h))}(r,e)}catch(n){Z(Fo,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await ff(r,n)}else if(e instanceof jd?r.Va.Ze(e):e instanceof kA?r.Va.st(e):r.Va.tt(e),!t.isEqual(Ie.min()))try{const n=await oP(r.localStore);t.compareTo(n)>=0&&await function(a,u){const h=a.Va.Tt(u);return h.targetChanges.forEach((f,m)=>{if(f.resumeToken.approximateByteSize()>0){const y=a.Ia.get(m);y&&a.Ia.set(m,y.withResumeToken(f.resumeToken,u))}}),h.targetMismatches.forEach((f,m)=>{const y=a.Ia.get(f);if(!y)return;a.Ia.set(f,y.withResumeToken(vt.EMPTY_BYTE_STRING,y.snapshotVersion)),_P(a,f);const w=new vi(y.target,f,m,y.sequenceNumber);K_(a,w)}),a.remoteSyncer.applyRemoteEvent(h)}(r,t)}catch(n){Z(Fo,"Failed to raise snapshot:",n),await ff(r,n)}}async function ff(r,e,t){if(!Ds(e))throw e;r.Ea.add(1),await Ol(r),r.Ra.set("Offline"),t||(t=()=>oP(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{Z(Fo,"Retrying IndexedDB access"),await t(),r.Ea.delete(1),await Zc(r)})}function vP(r,e){return e().catch(t=>ff(r,t,e))}async function Ml(r){const e=he(r),t=Ps(e);let n=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:ms;for(;jV(e);)try{const s=await EV(e.localStore,n);if(s===null){e.Ta.length===0&&t.L_();break}n=s.batchId,BV(e,s)}catch(s){await ff(e,s)}wP(e)&&IP(e)}function jV(r){return Os(r)&&r.Ta.length<10}function BV(r,e){r.Ta.push(e);const t=Ps(r);t.O_()&&t.X_&&t.ea(e.mutations)}function wP(r){return Os(r)&&!Ps(r).x_()&&r.Ta.length>0}function IP(r){Ps(r).start()}async function zV(r){Ps(r).ra()}async function qV(r){const e=Ps(r);for(const t of r.Ta)e.ea(t.mutations)}async function $V(r,e,t){const n=r.Ta.shift(),s=D_.from(n,e,t);await vP(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await Ml(r)}async function WV(r,e){e&&Ps(r).X_&&await async function(n,s){if(function(u){return PA(u)&&u!==W.ABORTED}(s.code)){const a=n.Ta.shift();Ps(n).B_(),await vP(n,()=>n.remoteSyncer.rejectFailedWrite(a.batchId,s)),await Ml(n)}}(r,e),wP(r)&&IP(r)}async function AE(r,e){const t=he(r);t.asyncQueue.verifyOperationInProgress(),Z(Fo,"RemoteStore received new credentials");const n=Os(t);t.Ea.add(3),await Ol(t),n&&t.Ra.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ea.delete(3),await Zc(t)}async function bg(r,e){const t=he(r);e?(t.Ea.delete(2),await Zc(t)):e||(t.Ea.add(2),await Ol(t),t.Ra.set("Unknown"))}function Ll(r){return r.ma||(r.ma=function(t,n,s){const a=he(t);return a.sa(),new NV(n,a.connection,a.authCredentials,a.appCheckCredentials,a.serializer,s)}(r.datastore,r.asyncQueue,{Xo:MV.bind(null,r),t_:LV.bind(null,r),r_:FV.bind(null,r),H_:UV.bind(null,r)}),r.da.push(async e=>{e?(r.ma.B_(),J_(r)?Q_(r):r.Ra.set("Unknown")):(await r.ma.stop(),yP(r))})),r.ma}function Ps(r){return r.fa||(r.fa=function(t,n,s){const a=he(t);return a.sa(),new xV(n,a.connection,a.authCredentials,a.appCheckCredentials,a.serializer,s)}(r.datastore,r.asyncQueue,{Xo:()=>Promise.resolve(),t_:zV.bind(null,r),r_:WV.bind(null,r),ta:qV.bind(null,r),na:$V.bind(null,r)}),r.da.push(async e=>{e?(r.fa.B_(),await Ml(r)):(await r.fa.stop(),r.Ta.length>0&&(Z(Fo,`Stopping write stream with ${r.Ta.length} pending writes`),r.Ta=[]))})),r.fa}/**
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
 */class Y_{constructor(e,t,n,s,a){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=a,this.deferred=new Zt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(u=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,a){const u=Date.now()+n,h=new Y_(e,t,u,s,a);return h.start(n),h}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new J(W.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Fl(r,e){if(St("AsyncQueue",`${e}: ${r}`),Ds(r))return new J(W.UNAVAILABLE,`${e}: ${r}`);throw r}/**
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
 */class tl{static emptySet(e){return new tl(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||ae.comparator(t.key,n.key):(t,n)=>ae.comparator(t.key,n.key),this.keyedMap=Hu(),this.sortedSet=new tt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof tl)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,a=n.getNext().key;if(!s.isEqual(a))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const n=new tl;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}}/**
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
 */class PE{constructor(){this.ga=new tt(ae.comparator)}track(e){const t=e.doc.key,n=this.ga.get(t);n?e.type!==0&&n.type===3?this.ga=this.ga.insert(t,e):e.type===3&&n.type!==1?this.ga=this.ga.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.ga=this.ga.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.ga=this.ga.remove(t):e.type===1&&n.type===2?this.ga=this.ga.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.ga=this.ga.insert(t,{type:2,doc:e.doc}):de(63341,{Rt:e,pa:n}):this.ga=this.ga.insert(t,e)}ya(){const e=[];return this.ga.inorderTraversal((t,n)=>{e.push(n)}),e}}class Il{constructor(e,t,n,s,a,u,h,f,m){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=a,this.fromCache=u,this.syncStateChanged=h,this.excludesMetadataChanges=f,this.hasCachedResults=m}static fromInitialDocuments(e,t,n,s,a){const u=[];return t.forEach(h=>{u.push({type:0,doc:h})}),new Il(e,t,tl.emptySet(t),u,n,s,!0,!1,a)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Hc(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}}/**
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
 */class GV{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class HV{constructor(){this.queries=RE(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(t,n){const s=he(t),a=s.queries;s.queries=RE(),a.forEach((u,h)=>{for(const f of h.Sa)f.onError(n)})})(this,new J(W.ABORTED,"Firestore shutting down"))}}function RE(){return new Ci(r=>dA(r),Hc)}async function X_(r,e){const t=he(r);let n=3;const s=e.query;let a=t.queries.get(s);a?!a.ba()&&e.Da()&&(n=2):(a=new GV,n=e.Da()?0:1);try{switch(n){case 0:a.wa=await t.onListen(s,!0);break;case 1:a.wa=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(u){const h=Fl(u,`Initialization of query '${Wa(e.query)}' failed`);return void e.onError(h)}t.queries.set(s,a),a.Sa.push(e),e.va(t.onlineState),a.wa&&e.Fa(a.wa)&&ey(t)}async function Z_(r,e){const t=he(r),n=e.query;let s=3;const a=t.queries.get(n);if(a){const u=a.Sa.indexOf(e);u>=0&&(a.Sa.splice(u,1),a.Sa.length===0?s=e.Da()?0:1:!a.ba()&&e.Da()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function KV(r,e){const t=he(r);let n=!1;for(const s of e){const a=s.query,u=t.queries.get(a);if(u){for(const h of u.Sa)h.Fa(s)&&(n=!0);u.wa=s}}n&&ey(t)}function QV(r,e,t){const n=he(r),s=n.queries.get(e);if(s)for(const a of s.Sa)a.onError(t);n.queries.delete(e)}function ey(r){r.Ca.forEach(e=>{e.next()})}var Dg,CE;(CE=Dg||(Dg={})).Ma="default",CE.Cache="cache";class ty{constructor(e,t,n){this.query=e,this.xa=t,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=n||{}}Fa(e){if(!this.options.includeMetadataChanges){const n=[];for(const s of e.docChanges)s.type!==3&&n.push(s);e=new Il(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),t=!0):this.La(e,this.onlineState)&&(this.ka(e),t=!0),this.Na=e,t}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let t=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),t=!0),t}La(e,t){if(!e.fromCache||!this.Da())return!0;const n=t!=="Offline";return(!this.options.qa||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const t=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}ka(e){e=Il.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Dg.Cache}}/**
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
 */class JV{constructor(e,t){this.Qa=e,this.byteLength=t}$a(){return"metadata"in this.Qa}}/**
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
 */class kE{constructor(e){this.serializer=e}$s(e){return Kr(this.serializer,e)}Us(e){return e.metadata.exists?MA(this.serializer,e.document,!1):st.newNoDocument(this.$s(e.metadata.name),this.Ks(e.metadata.readTime))}Ks(e){return At(e)}}class YV{constructor(e,t){this.Ua=e,this.serializer=t,this.Ka=[],this.Wa=[],this.collectionGroups=new Set,this.progress=EP(e)}get queries(){return this.Ka}get documents(){return this.Wa}Ga(e){this.progress.bytesLoaded+=e.byteLength;let t=this.progress.documentsLoaded;if(e.Qa.namedQuery)this.Ka.push(e.Qa.namedQuery);else if(e.Qa.documentMetadata){this.Wa.push({metadata:e.Qa.documentMetadata}),e.Qa.documentMetadata.exists||++t;const n=Ve.fromString(e.Qa.documentMetadata.name);this.collectionGroups.add(n.get(n.length-2))}else e.Qa.document&&(this.Wa[this.Wa.length-1].document=e.Qa.document,++t);return t!==this.progress.documentsLoaded?(this.progress.documentsLoaded=t,{...this.progress}):null}za(e){const t=new Map,n=new kE(this.serializer);for(const s of e)if(s.metadata.queries){const a=n.$s(s.metadata.name);for(const u of s.metadata.queries){const h=(t.get(u)||Ne()).add(a);t.set(u,h)}}return t}async ja(e){const t=await TV(e,new kE(this.serializer),this.Wa,this.Ua.id),n=this.za(this.documents);for(const s of this.Ka)await SV(e,s,n.get(s.name));return this.progress.taskState="Success",{progress:this.progress,Ja:this.collectionGroups,Ha:t}}}function EP(r){return{taskState:"Running",documentsLoaded:0,bytesLoaded:0,totalDocuments:r.totalDocuments,totalBytes:r.totalBytes}}/**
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
 */class TP{constructor(e){this.key=e}}class SP{constructor(e){this.key=e}}class AP{constructor(e,t){this.query=e,this.Ya=t,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ne(),this.mutatedKeys=Ne(),this.eu=pA(e),this.tu=new tl(this.eu)}get nu(){return this.Ya}ru(e,t){const n=t?t.iu:new PE,s=t?t.tu:this.tu;let a=t?t.mutatedKeys:this.mutatedKeys,u=s,h=!1;const f=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,m=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((y,w)=>{const E=s.get(y),N=Kc(this.query,w)?w:null,V=!!E&&this.mutatedKeys.has(E.key),U=!!N&&(N.hasLocalMutations||this.mutatedKeys.has(N.key)&&N.hasCommittedMutations);let L=!1;E&&N?E.data.isEqual(N.data)?V!==U&&(n.track({type:3,doc:N}),L=!0):this.su(E,N)||(n.track({type:2,doc:N}),L=!0,(f&&this.eu(N,f)>0||m&&this.eu(N,m)<0)&&(h=!0)):!E&&N?(n.track({type:0,doc:N}),L=!0):E&&!N&&(n.track({type:1,doc:E}),L=!0,(f||m)&&(h=!0)),L&&(N?(u=u.add(N),a=U?a.add(y):a.delete(y)):(u=u.delete(y),a=a.delete(y)))}),this.query.limit!==null)for(;u.size>this.query.limit;){const y=this.query.limitType==="F"?u.last():u.first();u=u.delete(y.key),a=a.delete(y.key),n.track({type:1,doc:y})}return{tu:u,iu:n,Cs:h,mutatedKeys:a}}su(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){const a=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const u=e.iu.ya();u.sort((y,w)=>function(N,V){const U=L=>{switch(L){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return de(20277,{Rt:L})}};return U(N)-U(V)}(y.type,w.type)||this.eu(y.doc,w.doc)),this.ou(n),s=s??!1;const h=t&&!s?this._u():[],f=this.Xa.size===0&&this.current&&!s?1:0,m=f!==this.Za;return this.Za=f,u.length!==0||m?{snapshot:new Il(this.query,e.tu,a,u,e.mutatedKeys,f===0,m,!1,!!n&&n.resumeToken.approximateByteSize()>0),au:h}:{au:h}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new PE,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(t=>this.Ya=this.Ya.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ya=this.Ya.delete(t)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ne(),this.tu.forEach(n=>{this.uu(n.key)&&(this.Xa=this.Xa.add(n.key))});const t=[];return e.forEach(n=>{this.Xa.has(n)||t.push(new SP(n))}),this.Xa.forEach(n=>{e.has(n)||t.push(new TP(n))}),t}cu(e){this.Ya=e.Qs,this.Xa=Ne();const t=this.ru(e.documents);return this.applyChanges(t,!0)}lu(){return Il.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const Ms="SyncEngine";class XV{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}}class ZV{constructor(e){this.key=e,this.hu=!1}}class eO{constructor(e,t,n,s,a,u){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=a,this.maxConcurrentLimboResolutions=u,this.Pu={},this.Tu=new Ci(h=>dA(h),Hc),this.Iu=new Map,this.Eu=new Set,this.du=new tt(ae.comparator),this.Au=new Map,this.Ru=new j_,this.Vu={},this.mu=new Map,this.fu=Lo.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function tO(r,e,t=!0){const n=qf(r);let s;const a=n.Tu.get(e);return a?(n.sharedClientState.addLocalQueryTarget(a.targetId),s=a.view.lu()):s=await PP(n,e,t,!0),s}async function nO(r,e){const t=qf(r);await PP(t,e,!0,!1)}async function PP(r,e,t,n){const s=await yl(r.localStore,yn(e)),a=s.targetId,u=r.sharedClientState.addLocalQueryTarget(a,t);let h;return n&&(h=await ny(r,e,a,u==="current",s.resumeToken)),r.isPrimaryClient&&t&&zf(r.remoteStore,s),h}async function ny(r,e,t,n,s){r.pu=(w,E,N)=>async function(U,L,te,Q){let Y=L.view.ru(te);Y.Cs&&(Y=await cf(U.localStore,L.query,!1).then(({documents:D})=>L.view.ru(D,Y)));const le=Q&&Q.targetChanges.get(L.targetId),ce=Q&&Q.targetMismatches.get(L.targetId)!=null,ye=L.view.applyChanges(Y,U.isPrimaryClient,le,ce);return Vg(U,L.targetId,ye.au),ye.snapshot}(r,w,E,N);const a=await cf(r.localStore,e,!0),u=new AP(e,a.Qs),h=u.ru(a.documents),f=Yc.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),m=u.applyChanges(h,r.isPrimaryClient,f);Vg(r,t,m.au);const y=new XV(e,t,u);return r.Tu.set(e,y),r.Iu.has(t)?r.Iu.get(t).push(e):r.Iu.set(t,[e]),m.snapshot}async function rO(r,e,t){const n=he(r),s=n.Tu.get(e),a=n.Iu.get(s.targetId);if(a.length>1)return n.Iu.set(s.targetId,a.filter(u=>!Hc(u,e))),void n.Tu.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await vl(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&wl(n.remoteStore,s.targetId),El(n,s.targetId)}).catch(bs)):(El(n,s.targetId),await vl(n.localStore,s.targetId,!0))}async function iO(r,e){const t=he(r),n=t.Tu.get(e),s=t.Iu.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),wl(t.remoteStore,n.targetId))}async function sO(r,e,t){const n=oy(r);try{const s=await function(u,h){const f=he(u),m=Ge.now(),y=h.reduce((N,V)=>N.add(V.key),Ne());let w,E;return f.persistence.runTransaction("Locally write mutations","readwrite",N=>{let V=xn(),U=Ne();return f.Ns.getEntries(N,y).next(L=>{V=L,V.forEach((te,Q)=>{Q.isValidDocument()||(U=U.add(te))})}).next(()=>f.localDocuments.getOverlayedDocuments(N,V)).next(L=>{w=L;const te=[];for(const Q of h){const Y=RD(Q,w.get(Q.key).overlayedDocument);Y!=null&&te.push(new ki(Q.key,Y,rA(Y.value.mapValue),ft.exists(!0)))}return f.mutationQueue.addMutationBatch(N,m,te,h)}).next(L=>{E=L;const te=L.applyToLocalDocumentSet(w,U);return f.documentOverlayCache.saveOverlays(N,L.batchId,te)})}).then(()=>({batchId:E.batchId,changes:gA(w)}))}(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),function(u,h,f){let m=u.Vu[u.currentUser.toKey()];m||(m=new tt(Ce)),m=m.insert(h,f),u.Vu[u.currentUser.toKey()]=m}(n,s.batchId,t),await Ni(n,s.changes),await Ml(n.remoteStore)}catch(s){const a=Fl(s,"Failed to persist write");t.reject(a)}}async function RP(r,e){const t=he(r);try{const n=await IV(t.localStore,e);e.targetChanges.forEach((s,a)=>{const u=t.Au.get(a);u&&(_e(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?u.hu=!0:s.modifiedDocuments.size>0?_e(u.hu,14607):s.removedDocuments.size>0&&(_e(u.hu,42227),u.hu=!1))}),await Ni(t,n,e)}catch(n){await bs(n)}}function NE(r,e,t){const n=he(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){const s=[];n.Tu.forEach((a,u)=>{const h=u.view.va(e);h.snapshot&&s.push(h.snapshot)}),function(u,h){const f=he(u);f.onlineState=h;let m=!1;f.queries.forEach((y,w)=>{for(const E of w.Sa)E.va(h)&&(m=!0)}),m&&ey(f)}(n.eventManager,e),s.length&&n.Pu.H_(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function oO(r,e,t){const n=he(r);n.sharedClientState.updateQueryState(e,"rejected",t);const s=n.Au.get(e),a=s&&s.key;if(a){let u=new tt(ae.comparator);u=u.insert(a,st.newNoDocument(a,Ie.min()));const h=Ne().add(a),f=new Jc(Ie.min(),new Map,new tt(Ce),u,h);await RP(n,f),n.du=n.du.remove(a),n.Au.delete(e),sy(n)}else await vl(n.localStore,e,!1).then(()=>El(n,e,t)).catch(bs)}async function aO(r,e){const t=he(r),n=e.batch.batchId;try{const s=await wV(t.localStore,e);iy(t,n,null),ry(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Ni(t,s)}catch(s){await bs(s)}}async function lO(r,e,t){const n=he(r);try{const s=await function(u,h){const f=he(u);return f.persistence.runTransaction("Reject batch","readwrite-primary",m=>{let y;return f.mutationQueue.lookupMutationBatch(m,h).next(w=>(_e(w!==null,37113),y=w.keys(),f.mutationQueue.removeMutationBatch(m,w))).next(()=>f.mutationQueue.performConsistencyCheck(m)).next(()=>f.documentOverlayCache.removeOverlaysForBatchId(m,y,h)).next(()=>f.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(m,y)).next(()=>f.localDocuments.getDocuments(m,y))})}(n.localStore,e);iy(n,e,t),ry(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Ni(n,s)}catch(s){await bs(s)}}async function uO(r,e){const t=he(r);Os(t.remoteStore)||Z(Ms,"The network is disabled. The task returned by 'awaitPendingWrites()' will not complete until the network is enabled.");try{const n=await function(u){const h=he(u);return h.persistence.runTransaction("Get highest unacknowledged batch id","readonly",f=>h.mutationQueue.getHighestUnacknowledgedBatchId(f))}(t.localStore);if(n===ms)return void e.resolve();const s=t.mu.get(n)||[];s.push(e),t.mu.set(n,s)}catch(n){const s=Fl(n,"Initialization of waitForPendingWrites() operation failed");e.reject(s)}}function ry(r,e){(r.mu.get(e)||[]).forEach(t=>{t.resolve()}),r.mu.delete(e)}function iy(r,e,t){const n=he(r);let s=n.Vu[n.currentUser.toKey()];if(s){const a=s.get(e);a&&(t?a.reject(t):a.resolve(),s=s.remove(e)),n.Vu[n.currentUser.toKey()]=s}}function El(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(const n of r.Iu.get(e))r.Tu.delete(n),t&&r.Pu.yu(n,t);r.Iu.delete(e),r.isPrimaryClient&&r.Ru.jr(e).forEach(n=>{r.Ru.containsKey(n)||CP(r,n)})}function CP(r,e){r.Eu.delete(e.path.canonicalString());const t=r.du.get(e);t!==null&&(wl(r.remoteStore,t),r.du=r.du.remove(e),r.Au.delete(t),sy(r))}function Vg(r,e,t){for(const n of t)n instanceof TP?(r.Ru.addReference(n.key,e),cO(r,n)):n instanceof SP?(Z(Ms,"Document no longer in limbo: "+n.key),r.Ru.removeReference(n.key,e),r.Ru.containsKey(n.key)||CP(r,n.key)):de(19791,{wu:n})}function cO(r,e){const t=e.key,n=t.path.canonicalString();r.du.get(t)||r.Eu.has(n)||(Z(Ms,"New document in limbo: "+t),r.Eu.add(n),sy(r))}function sy(r){for(;r.Eu.size>0&&r.du.size<r.maxConcurrentLimboResolutions;){const e=r.Eu.values().next().value;r.Eu.delete(e);const t=new ae(Ve.fromString(e)),n=r.fu.next();r.Au.set(n,new ZV(t)),r.du=r.du.insert(t,n),zf(r.remoteStore,new vi(yn(bl(t.path)),n,"TargetPurposeLimboResolution",kn.ce))}}async function Ni(r,e,t){const n=he(r),s=[],a=[],u=[];n.Tu.isEmpty()||(n.Tu.forEach((h,f)=>{u.push(n.pu(f,e,t).then(m=>{var y;if((m||t)&&n.isPrimaryClient){const w=m?!m.fromCache:(y=t==null?void 0:t.targetChanges.get(f.targetId))==null?void 0:y.current;n.sharedClientState.updateQueryState(f.targetId,w?"current":"not-current")}if(m){s.push(m);const w=$_.As(f.targetId,m);a.push(w)}}))}),await Promise.all(u),n.Pu.H_(s),await async function(f,m){const y=he(f);try{await y.persistence.runTransaction("notifyLocalViewChanges","readwrite",w=>j.forEach(m,E=>j.forEach(E.Es,N=>y.persistence.referenceDelegate.addReference(w,E.targetId,N)).next(()=>j.forEach(E.ds,N=>y.persistence.referenceDelegate.removeReference(w,E.targetId,N)))))}catch(w){if(!Ds(w))throw w;Z(W_,"Failed to update sequence numbers: "+w)}for(const w of m){const E=w.targetId;if(!w.fromCache){const N=y.Ms.get(E),V=N.snapshotVersion,U=N.withLastLimboFreeSnapshotVersion(V);y.Ms=y.Ms.insert(E,U)}}}(n.localStore,a))}async function hO(r,e){const t=he(r);if(!t.currentUser.isEqual(e)){Z(Ms,"User change. New user:",e.toKey());const n=await sP(t.localStore,e);t.currentUser=e,function(a,u){a.mu.forEach(h=>{h.forEach(f=>{f.reject(new J(W.CANCELLED,u))})}),a.mu.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Ni(t,n.Ls)}}function dO(r,e){const t=he(r),n=t.Au.get(e);if(n&&n.hu)return Ne().add(n.key);{let s=Ne();const a=t.Iu.get(e);if(!a)return s;for(const u of a){const h=t.Tu.get(u);s=s.unionWith(h.view.nu)}return s}}async function fO(r,e){const t=he(r),n=await cf(t.localStore,e.query,!0),s=e.view.cu(n);return t.isPrimaryClient&&Vg(t,e.targetId,s.au),s}async function pO(r,e){const t=he(r);return uP(t.localStore,e).then(n=>Ni(t,n))}async function mO(r,e,t,n){const s=he(r),a=await function(h,f){const m=he(h),y=he(m.mutationQueue);return m.persistence.runTransaction("Lookup mutation documents","readonly",w=>y.er(w,f).next(E=>E?m.localDocuments.getDocuments(w,E):j.resolve(null)))}(s.localStore,e);a!==null?(t==="pending"?await Ml(s.remoteStore):t==="acknowledged"||t==="rejected"?(iy(s,e,n||null),ry(s,e),function(h,f){he(he(h).mutationQueue).ir(f)}(s.localStore,e)):de(6720,"Unknown batchState",{Su:t}),await Ni(s,a)):Z(Ms,"Cannot apply mutation batch with id: "+e)}async function gO(r,e){const t=he(r);if(qf(t),oy(t),e===!0&&t.gu!==!0){const n=t.sharedClientState.getAllActiveQueryTargets(),s=await xE(t,n.toArray());t.gu=!0,await bg(t.remoteStore,!0);for(const a of s)zf(t.remoteStore,a)}else if(e===!1&&t.gu!==!1){const n=[];let s=Promise.resolve();t.Iu.forEach((a,u)=>{t.sharedClientState.isLocalQueryTarget(u)?n.push(u):s=s.then(()=>(El(t,u),vl(t.localStore,u,!0))),wl(t.remoteStore,u)}),await s,await xE(t,n),function(u){const h=he(u);h.Au.forEach((f,m)=>{wl(h.remoteStore,m)}),h.Ru.Jr(),h.Au=new Map,h.du=new tt(ae.comparator)}(t),t.gu=!1,await bg(t.remoteStore,!1)}}async function xE(r,e,t){const n=he(r),s=[],a=[];for(const u of e){let h;const f=n.Iu.get(u);if(f&&f.length!==0){h=await yl(n.localStore,yn(f[0]));for(const m of f){const y=n.Tu.get(m),w=await fO(n,y);w.snapshot&&a.push(w.snapshot)}}else{const m=await lP(n.localStore,u);h=await yl(n.localStore,m),await ny(n,kP(m),u,!1,h.resumeToken)}s.push(h)}return n.Pu.H_(a),s}function kP(r){return hA(r.path,r.collectionGroup,r.orderBy,r.filters,r.limit,"F",r.startAt,r.endAt)}function _O(r){return function(t){return he(he(t).persistence).Ts()}(he(r).localStore)}async function yO(r,e,t,n){const s=he(r);if(s.gu)return void Z(Ms,"Ignoring unexpected query state notification.");const a=s.Iu.get(e);if(a&&a.length>0)switch(t){case"current":case"not-current":{const u=await uP(s.localStore,fA(a[0])),h=Jc.createSynthesizedRemoteEventForCurrentChange(e,t==="current",vt.EMPTY_BYTE_STRING);await Ni(s,u,h);break}case"rejected":await vl(s.localStore,e,!0),El(s,e,n);break;default:de(64155,t)}}async function vO(r,e,t){const n=qf(r);if(n.gu){for(const s of e){if(n.Iu.has(s)&&n.sharedClientState.isActiveQueryTarget(s)){Z(Ms,"Adding an already active target "+s);continue}const a=await lP(n.localStore,s),u=await yl(n.localStore,a);await ny(n,kP(a),u.targetId,!1,u.resumeToken),zf(n.remoteStore,u)}for(const s of t)n.Iu.has(s)&&await vl(n.localStore,s,!1).then(()=>{wl(n.remoteStore,s),El(n,s)}).catch(bs)}}function qf(r){const e=he(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=RP.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=dO.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=oO.bind(null,e),e.Pu.H_=KV.bind(null,e.eventManager),e.Pu.yu=QV.bind(null,e.eventManager),e}function oy(r){const e=he(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=aO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=lO.bind(null,e),e}function wO(r,e,t){const n=he(r);(async function(a,u,h){try{const f=await u.getMetadata();if(await function(N,V){const U=he(N),L=At(V.createTime);return U.persistence.runTransaction("hasNewerBundle","readonly",te=>U.Ii.getBundleMetadata(te,V.id)).then(te=>!!te&&te.createTime.compareTo(L)>=0)}(a.localStore,f))return await u.close(),h._completeWith(function(N){return{taskState:"Success",documentsLoaded:N.totalDocuments,bytesLoaded:N.totalBytes,totalDocuments:N.totalDocuments,totalBytes:N.totalBytes}}(f)),Promise.resolve(new Set);h._updateProgress(EP(f));const m=new YV(f,u.serializer);let y=await u.bu();for(;y;){const E=await m.Ga(y);E&&h._updateProgress(E),y=await u.bu()}const w=await m.ja(a.localStore);return await Ni(a,w.Ha,void 0),await function(N,V){const U=he(N);return U.persistence.runTransaction("Save bundle","readwrite",L=>U.Ii.saveBundleMetadata(L,V))}(a.localStore,f),h._completeWith(w.progress),Promise.resolve(w.Ja)}catch(f){return Xr(Ms,`Loading bundle failed with ${f}`),h._failWith(f),Promise.resolve(new Set)}})(n,e,t).then(s=>{n.sharedClientState.notifyBundleLoaded(s)})}class Nc{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Xc(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,t){return null}Mu(e,t){return null}vu(e){return iP(this.persistence,new rP,e.initialUser,this.serializer)}Cu(e){return new B_(Bf.mi,this.serializer)}Du(e){return new pP}async terminate(){var e,t;(e=this.gcScheduler)==null||e.stop(),(t=this.indexBackfillerScheduler)==null||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Nc.provider={build:()=>new Nc};class IO extends Nc{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,t){_e(this.persistence.referenceDelegate instanceof uf,46915);const n=this.persistence.referenceDelegate.garbageCollector;return new YA(n,e.asyncQueue,t)}Cu(e){const t=this.cacheSizeBytes!==void 0?an.withCacheSize(this.cacheSizeBytes):an.DEFAULT;return new B_(n=>uf.mi(n,t),this.serializer)}}class NP extends Nc{constructor(e,t,n){super(),this.xu=e,this.cacheSizeBytes=t,this.forceOwnership=n,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await oy(this.xu.syncEngine),await Ml(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return iP(this.persistence,new rP,e.initialUser,this.serializer)}Fu(e,t){const n=this.persistence.referenceDelegate.garbageCollector;return new YA(n,e.asyncQueue,t)}Mu(e,t){const n=new Nb(t,this.persistence);return new kb(e.asyncQueue,n)}Cu(e){const t=q_(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),n=this.cacheSizeBytes!==void 0?an.withCacheSize(this.cacheSizeBytes):an.DEFAULT;return new z_(this.synchronizeTabs,t,e.clientId,n,e.asyncQueue,mP(),zd(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new pP}}class EO extends NP{constructor(e,t){super(e,t,!1),this.xu=e,this.cacheSizeBytes=t,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const t=this.xu.syncEngine;this.sharedClientState instanceof Gm&&(this.sharedClientState.syncEngine={Co:mO.bind(null,t),vo:yO.bind(null,t),Fo:vO.bind(null,t),Ts:_O.bind(null,t),Do:pO.bind(null,t)},await this.sharedClientState.start()),await this.persistence.Ji(async n=>{await gO(this.xu.syncEngine,n),this.gcScheduler&&(n&&!this.gcScheduler.started?this.gcScheduler.start():n||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(n&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():n||this.indexBackfillerScheduler.stop())})}Du(e){const t=mP();if(!Gm.v(t))throw new J(W.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const n=q_(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Gm(t,e.asyncQueue,n,e.clientId,e.initialUser)}}class xc{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>NE(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=hO.bind(null,this.syncEngine),await bg(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new HV}()}createDatastore(e){const t=Xc(e.databaseInfo.databaseId),n=function(a){return new kV(a)}(e.databaseInfo);return function(a,u,h,f){return new DV(a,u,h,f)}(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return function(n,s,a,u,h){return new OV(n,s,a,u,h)}(this.localStore,this.datastore,e.asyncQueue,t=>NE(this.syncEngine,t,0),function(){return TE.v()?new TE:new AV}())}createSyncEngine(e,t){return function(s,a,u,h,f,m,y){const w=new eO(s,a,u,h,f,m);return y&&(w.gu=!0),w}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(s){const a=he(s);Z(Fo,"RemoteStore shutting down."),a.Ea.add(5),await Ol(a),a.Aa.shutdown(),a.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(t=this.eventManager)==null||t.terminate()}}xc.provider={build:()=>new xc};function bE(r,e=10240){let t=0;return{async read(){if(t<r.byteLength){const n={value:r.slice(t,t+e),done:!1};return t+=e,n}return{done:!0}},async cancel(){},releaseLock(){},closed:Promise.resolve()}}/**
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
 */class $f{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):St("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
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
 */class TO{constructor(e,t){this.Bu=e,this.serializer=t,this.metadata=new Zt,this.buffer=new Uint8Array,this.Lu=function(){return new TextDecoder("utf-8")}(),this.ku().then(n=>{n&&n.$a()?this.metadata.resolve(n.Qa.metadata):this.metadata.reject(new Error(`The first element of the bundle is not a metadata, it is
             ${JSON.stringify(n==null?void 0:n.Qa)}`))},n=>this.metadata.reject(n))}close(){return this.Bu.cancel()}async getMetadata(){return this.metadata.promise}async bu(){return await this.getMetadata(),this.ku()}async ku(){const e=await this.qu();if(e===null)return null;const t=this.Lu.decode(e),n=Number(t);isNaN(n)&&this.Qu(`length string (${t}) is not valid number`);const s=await this.$u(n);return new JV(JSON.parse(s),e.length+n)}Uu(){return this.buffer.findIndex(e=>e===123)}async qu(){for(;this.Uu()<0&&!await this.Ku(););if(this.buffer.length===0)return null;const e=this.Uu();e<0&&this.Qu("Reached the end of bundle when a length string is expected.");const t=this.buffer.slice(0,e);return this.buffer=this.buffer.slice(e),t}async $u(e){for(;this.buffer.length<e;)await this.Ku()&&this.Qu("Reached the end of bundle when more is expected.");const t=this.Lu.decode(this.buffer.slice(0,e));return this.buffer=this.buffer.slice(e),t}Qu(e){throw this.Bu.cancel(),new Error(`Invalid bundle format: ${e}`)}async Ku(){const e=await this.Bu.read();if(!e.done){const t=new Uint8Array(this.buffer.length+e.value.length);t.set(this.buffer),t.set(e.value,this.buffer.length),this.buffer=t}return e.done}}/**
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
 */class SO{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new J(W.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const t=await async function(s,a){const u=he(s),h={documents:a.map(w=>Cc(u.serializer,w))},f=await u.Ho("BatchGetDocuments",u.serializer.databaseId,Ve.emptyPath(),h,a.length),m=new Map;f.forEach(w=>{const E=MD(u.serializer,w);m.set(E.key.toString(),E)});const y=[];return a.forEach(w=>{const E=m.get(w.toString());_e(!!E,55234,{key:w}),y.push(E)}),y}(this.datastore,e);return t.forEach(n=>this.recordVersion(n)),t}set(e,t){this.write(t.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,t){try{this.write(t.toMutation(e,this.preconditionForUpdate(e)))}catch(n){this.lastTransactionError=n}this.writtenDocs.add(e.toString())}delete(e){this.write(new Vl(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(t=>{e.delete(t.key.toString())}),e.forEach((t,n)=>{const s=ae.fromPath(n);this.mutations.push(new x_(s,this.precondition(s)))}),await async function(n,s){const a=he(n),u={writes:s.map(h=>kc(a.serializer,h))};await a.Go("Commit",a.serializer.databaseId,Ve.emptyPath(),u)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let t;if(e.isFoundDocument())t=e.version;else{if(!e.isNoDocument())throw de(50498,{Gu:e.constructor.name});t=Ie.min()}const n=this.readVersions.get(e.key.toString());if(n){if(!t.isEqual(n))throw new J(W.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),t)}precondition(e){const t=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&t?t.isEqual(Ie.min())?ft.exists(!1):ft.updateTime(t):ft.none()}preconditionForUpdate(e){const t=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&t){if(t.isEqual(Ie.min()))throw new J(W.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ft.updateTime(t)}return ft.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class AO{constructor(e,t,n,s,a){this.asyncQueue=e,this.datastore=t,this.options=n,this.updateFunction=s,this.deferred=a,this.zu=n.maxAttempts,this.M_=new H_(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new SO(this.datastore),t=this.Hu(e);t&&t.then(n=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(n)}).catch(s=>{this.Yu(s)}))}).catch(n=>{this.Yu(n)})})}Hu(e){try{const t=this.updateFunction(e);return!$c(t)&&t.catch&&t.then?t:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(t){return this.deferred.reject(t),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if(e.name==="FirebaseError"){const t=e.code;return t==="aborted"||t==="failed-precondition"||t==="already-exists"||!PA(t)}return!1}}/**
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
 */const Rs="FirestoreClient";class PO{constructor(e,t,n,s,a){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this.databaseInfo=s,this.user=Wt.UNAUTHENTICATED,this.clientId=__.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=a,this.authCredentials.start(n,async u=>{Z(Rs,"Received user=",u.uid),await this.authCredentialListener(u),this.user=u}),this.appCheckCredentials.start(n,u=>(Z(Rs,"Received new app check token=",u),this.appCheckCredentialListener(u,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Zt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const n=Fl(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}}async function Km(r,e){r.asyncQueue.verifyOperationInProgress(),Z(Rs,"Initializing OfflineComponentProvider");const t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await sP(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function DE(r,e){r.asyncQueue.verifyOperationInProgress();const t=await ay(r);Z(Rs,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>AE(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>AE(e.remoteStore,s)),r._onlineComponents=e}async function ay(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){Z(Rs,"Using user provided OfflineComponentProvider");try{await Km(r,r._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(s){return s.name==="FirebaseError"?s.code===W.FAILED_PRECONDITION||s.code===W.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(t))throw t;Xr("Error using user provided cache. Falling back to memory cache: "+t),await Km(r,new Nc)}}else Z(Rs,"Using default OfflineComponentProvider"),await Km(r,new IO(void 0));return r._offlineComponents}async function Wf(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(Z(Rs,"Using user provided OnlineComponentProvider"),await DE(r,r._uninitializedComponentsProvider._online)):(Z(Rs,"Using default OnlineComponentProvider"),await DE(r,new xc))),r._onlineComponents}function xP(r){return ay(r).then(e=>e.persistence)}function ly(r){return ay(r).then(e=>e.localStore)}function bP(r){return Wf(r).then(e=>e.remoteStore)}function uy(r){return Wf(r).then(e=>e.syncEngine)}function RO(r){return Wf(r).then(e=>e.datastore)}async function Tl(r){const e=await Wf(r),t=e.eventManager;return t.onListen=tO.bind(null,e.syncEngine),t.onUnlisten=rO.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=nO.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=iO.bind(null,e.syncEngine),t}function CO(r){return r.asyncQueue.enqueue(async()=>{const e=await xP(r),t=await bP(r);return e.setNetworkEnabled(!0),function(s){const a=he(s);return a.Ea.delete(0),Zc(a)}(t)})}function kO(r){return r.asyncQueue.enqueue(async()=>{const e=await xP(r),t=await bP(r);return e.setNetworkEnabled(!1),async function(s){const a=he(s);a.Ea.add(0),await Ol(a),a.Ra.set("Offline")}(t)})}function NO(r,e){const t=new Zt;return r.asyncQueue.enqueueAndForget(async()=>async function(s,a,u){try{const h=await function(m,y){const w=he(m);return w.persistence.runTransaction("read document","readonly",E=>w.localDocuments.getDocument(E,y))}(s,a);h.isFoundDocument()?u.resolve(h):h.isNoDocument()?u.resolve(null):u.reject(new J(W.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(h){const f=Fl(h,`Failed to get document '${a} from cache`);u.reject(f)}}(await ly(r),e,t)),t.promise}function DP(r,e,t={}){const n=new Zt;return r.asyncQueue.enqueueAndForget(async()=>function(a,u,h,f,m){const y=new $f({next:E=>{y.Nu(),u.enqueueAndForget(()=>Z_(a,w));const N=E.docs.has(h);!N&&E.fromCache?m.reject(new J(W.UNAVAILABLE,"Failed to get document because the client is offline.")):N&&E.fromCache&&f&&f.source==="server"?m.reject(new J(W.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):m.resolve(E)},error:E=>m.reject(E)}),w=new ty(bl(h.path),y,{includeMetadataChanges:!0,qa:!0});return X_(a,w)}(await Tl(r),r.asyncQueue,e,t,n)),n.promise}function xO(r,e){const t=new Zt;return r.asyncQueue.enqueueAndForget(async()=>async function(s,a,u){try{const h=await cf(s,a,!0),f=new AP(a,h.Qs),m=f.ru(h.documents),y=f.applyChanges(m,!1);u.resolve(y.snapshot)}catch(h){const f=Fl(h,`Failed to execute query '${a} against cache`);u.reject(f)}}(await ly(r),e,t)),t.promise}function VP(r,e,t={}){const n=new Zt;return r.asyncQueue.enqueueAndForget(async()=>function(a,u,h,f,m){const y=new $f({next:E=>{y.Nu(),u.enqueueAndForget(()=>Z_(a,w)),E.fromCache&&f.source==="server"?m.reject(new J(W.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):m.resolve(E)},error:E=>m.reject(E)}),w=new ty(h,y,{includeMetadataChanges:!0,qa:!0});return X_(a,w)}(await Tl(r),r.asyncQueue,e,t,n)),n.promise}function bO(r,e){const t=new $f(e);return r.asyncQueue.enqueueAndForget(async()=>function(s,a){he(s).Ca.add(a),a.next()}(await Tl(r),t)),()=>{t.Nu(),r.asyncQueue.enqueueAndForget(async()=>function(s,a){he(s).Ca.delete(a)}(await Tl(r),t))}}function DO(r,e,t,n){const s=function(u,h){let f;return f=typeof u=="string"?CA().encode(u):u,function(y,w){return new TO(y,w)}(function(y,w){if(y instanceof Uint8Array)return bE(y,w);if(y instanceof ArrayBuffer)return bE(new Uint8Array(y),w);if(y instanceof ReadableStream)return y.getReader();throw new Error("Source of `toByteStreamReader` has to be a ArrayBuffer or ReadableStream")}(f),h)}(t,Xc(e));r.asyncQueue.enqueueAndForget(async()=>{wO(await uy(r),s,n)})}function VO(r,e){return r.asyncQueue.enqueue(async()=>function(n,s){const a=he(n);return a.persistence.runTransaction("Get named query","readonly",u=>a.Ii.getNamedQuery(u,s))}(await ly(r),e))}/**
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
 */function OP(r){const e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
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
 */const VE=new Map;/**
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
 */const MP="firestore.googleapis.com",OE=!0;class ME{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new J(W.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=MP,this.ssl=OE}else this.host=e.host,this.ssl=e.ssl??OE;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=HA;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<tV)throw new J(W.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}kS("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=OP(e.experimentalLongPollingOptions??{}),function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new J(W.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new J(W.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new J(W.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(n,s){return n.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class eh{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ME({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new J(W.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new J(W.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ME(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(n){if(!n)return new _b;switch(n.type){case"firstParty":return new Ib(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new J(W.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const n=VE.get(t);n&&(Z("ComponentProvider","Removing Datastore"),VE.delete(t),n.terminate())}(this),Promise.resolve()}}function OO(r,e,t,n={}){var m;r=We(r,eh);const s=Pl(e),a=r._getSettings(),u={...a,emulatorOptions:r._getEmulatorOptions()},h=`${e}:${t}`;s&&(tT(`https://${h}`),nT("Firestore",!0)),a.host!==MP&&a.host!==h&&Xr("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const f={...a,host:h,ssl:s,emulatorOptions:n};if(!_s(f,u)&&(r._setSettings(f),n.mockUserToken)){let y,w;if(typeof n.mockUserToken=="string")y=n.mockUserToken,w=Wt.MOCK_USER;else{y=V0(n.mockUserToken,(m=r._app)==null?void 0:m.options.projectId);const E=n.mockUserToken.sub||n.mockUserToken.user_id;if(!E)throw new J(W.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");w=new Wt(E)}r._authCredentials=new yb(new RS(y,w))}}/**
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
 */let vn=class LP{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new LP(this.firestore,e,this._query)}},et=class Ju{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new gs(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Ju(this.firestore,e,this._key)}toJSON(){return{type:Ju._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(qc(t,Ju._jsonSchema))return new Ju(e,n||null,new ae(Ve.fromString(t.referencePath)))}};et._jsonSchemaVersion="firestore/documentReference/1.0",et._jsonSchema={type:xt("string",et._jsonSchemaVersion),referencePath:xt("string")};let gs=class FP extends vn{constructor(e,t,n){super(e,t,bl(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new et(this.firestore,null,new ae(e))}withConverter(e){return new FP(this.firestore,e,this._path)}};function UP(r,e,...t){if(r=Ae(r),y_("collection","path",e),r instanceof eh){const n=Ve.fromString(e,...t);return SI(n),new gs(r,null,n)}{if(!(r instanceof et||r instanceof gs))throw new J(W.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(Ve.fromString(e,...t));return SI(n),new gs(r.firestore,null,n)}}function MO(r,e){if(r=We(r,eh),y_("collectionGroup","collection id",e),e.indexOf("/")>=0)throw new J(W.INVALID_ARGUMENT,`Invalid collection ID '${e}' passed to function collectionGroup(). Collection IDs must not contain '/'.`);return new vn(r,null,function(n){return new Ri(Ve.emptyPath(),n)}(e))}function pf(r,e,...t){if(r=Ae(r),arguments.length===1&&(e=__.newId()),y_("doc","path",e),r instanceof eh){const n=Ve.fromString(e,...t);return TI(n),new et(r,null,new ae(n))}{if(!(r instanceof et||r instanceof gs))throw new J(W.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(Ve.fromString(e,...t));return TI(n),new et(r.firestore,r instanceof gs?r.converter:null,new ae(n))}}function jP(r,e){return r=Ae(r),e=Ae(e),(r instanceof et||r instanceof gs)&&(e instanceof et||e instanceof gs)&&r.firestore===e.firestore&&r.path===e.path&&r.converter===e.converter}function BP(r,e){return r=Ae(r),e=Ae(e),r instanceof vn&&e instanceof vn&&r.firestore===e.firestore&&Hc(r._query,e._query)&&r.converter===e.converter}/**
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
 */const LE="AsyncQueue";class FE{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new H_(this,"async_queue_retry"),this._c=()=>{const n=zd();n&&Z(LE,"Visibility state changed to "+n.visibilityState),this.M_.w_()},this.ac=e;const t=zd();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const t=zd();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const t=new Zt;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Ds(e))throw e;Z(LE,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const t=this.ac.then(()=>(this.rc=!0,e().catch(n=>{throw this.nc=n,this.rc=!1,St("INTERNAL UNHANDLED ERROR: ",UE(n)),n}).then(n=>(this.rc=!1,n))));return this.ac=t,t}enqueueAfterDelay(e,t,n){this.uc(),this.oc.indexOf(e)>-1&&(t=0);const s=Y_.createAndSchedule(this,e,t,n,a=>this.hc(a));return this.tc.push(s),s}uc(){this.nc&&de(47125,{Pc:UE(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const t of this.tc)if(t.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(const t of this.tc)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const t=this.tc.indexOf(e);this.tc.splice(t,1)}}function UE(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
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
 */function Og(r){return function(t,n){if(typeof t!="object"||t===null)return!1;const s=t;for(const a of n)if(a in s&&typeof s[a]=="function")return!0;return!1}(r,["next","error","complete"])}class LO{constructor(){this._progressObserver={},this._taskCompletionResolver=new Zt,this._lastProgress={taskState:"Running",totalBytes:0,totalDocuments:0,bytesLoaded:0,documentsLoaded:0}}onProgress(e,t,n){this._progressObserver={next:e,error:t,complete:n}}catch(e){return this._taskCompletionResolver.promise.catch(e)}then(e,t){return this._taskCompletionResolver.promise.then(e,t)}_completeWith(e){this._updateProgress(e),this._progressObserver.complete&&this._progressObserver.complete(),this._taskCompletionResolver.resolve(e)}_failWith(e){this._lastProgress.taskState="Error",this._progressObserver.next&&this._progressObserver.next(this._lastProgress),this._progressObserver.error&&this._progressObserver.error(e),this._taskCompletionResolver.reject(e)}_updateProgress(e){this._lastProgress=e,this._progressObserver.next&&this._progressObserver.next(e)}}/**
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
 */const FO=-1;let Pt=class extends eh{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new FE,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new FE(e),this._firestoreClient=void 0,await e}}};function cn(r){if(r._terminated)throw new J(W.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||zP(r),r._firestoreClient}function zP(r){var n,s,a;const e=r._freezeSettings(),t=function(h,f,m,y){return new sD(h,f,m,y.host,y.ssl,y.experimentalForceLongPolling,y.experimentalAutoDetectLongPolling,OP(y.experimentalLongPollingOptions),y.useFetchStreams,y.isUsingEmulator)}(r._databaseId,((n=r._app)==null?void 0:n.options.appId)||"",r._persistenceKey,e);r._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((a=e.localCache)!=null&&a._onlineComponentProvider)&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new PO(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&function(h){const f=h==null?void 0:h._online.build();return{_offline:h==null?void 0:h._offline.build(f),_online:f}}(r._componentsProvider))}function UO(r,e){Xr("enableIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");const t=r._freezeSettings();return qP(r,xc.provider,{build:n=>new NP(n,t.cacheSizeBytes,e==null?void 0:e.forceOwnership)}),Promise.resolve()}async function jO(r){Xr("enableMultiTabIndexedDbPersistence() will be deprecated in the future, you can use `FirestoreSettings.cache` instead.");const e=r._freezeSettings();qP(r,xc.provider,{build:t=>new EO(t,e.cacheSizeBytes)})}function qP(r,e,t){if((r=We(r,Pt))._firestoreClient||r._terminated)throw new J(W.FAILED_PRECONDITION,"Firestore has already been started and persistence can no longer be enabled. You can only enable persistence before calling any other methods on a Firestore object.");if(r._componentsProvider||r._getSettings().localCache)throw new J(W.FAILED_PRECONDITION,"SDK cache is already specified.");r._componentsProvider={_online:e,_offline:t},zP(r)}function BO(r){if(r._initialized&&!r._terminated)throw new J(W.FAILED_PRECONDITION,"Persistence can only be cleared before a Firestore instance is initialized or after it is terminated.");const e=new Zt;return r._queue.enqueueAndForgetEvenWhileRestricted(async()=>{try{await async function(n){if(!Hr.v())return Promise.resolve();const s=n+nP;await Hr.delete(s)}(q_(r._databaseId,r._persistenceKey)),e.resolve()}catch(t){e.reject(t)}}),e.promise}function zO(r){return function(t){const n=new Zt;return t.asyncQueue.enqueueAndForget(async()=>uO(await uy(t),n)),n.promise}(cn(r=We(r,Pt)))}function qO(r){return CO(cn(r=We(r,Pt)))}function $O(r){return kO(cn(r=We(r,Pt)))}function WO(r,e){const t=cn(r=We(r,Pt)),n=new LO;return DO(t,r._databaseId,e,n),n}function GO(r,e){return VO(cn(r=We(r,Pt)),e).then(t=>t?new vn(r,null,t.query):null)}/**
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
 */class ln{constructor(e){this._byteString=e}static fromBase64String(e){try{return new ln(vt.fromBase64String(e))}catch(t){throw new J(W.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new ln(vt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:ln._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(qc(e,ln._jsonSchema))return ln.fromBase64String(e.bytes)}}ln._jsonSchemaVersion="firestore/bytes/1.0",ln._jsonSchema={type:xt("string",ln._jsonSchemaVersion),bytes:xt("string")};/**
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
 */let Cs=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new J(W.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new dt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};/**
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
 */let zo=class{constructor(e){this._methodName=e}};/**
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
 */class Tr{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new J(W.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new J(W.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Ce(this._lat,e._lat)||Ce(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Tr._jsonSchemaVersion}}static fromJSON(e){if(qc(e,Tr._jsonSchema))return new Tr(e.latitude,e.longitude)}}Tr._jsonSchemaVersion="firestore/geoPoint/1.0",Tr._jsonSchema={type:xt("string",Tr._jsonSchemaVersion),latitude:xt("number"),longitude:xt("number")};/**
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
 */class Qr{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(n,s){if(n.length!==s.length)return!1;for(let a=0;a<n.length;++a)if(n[a]!==s[a])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Qr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(qc(e,Qr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new Qr(e.vectorValues);throw new J(W.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Qr._jsonSchemaVersion="firestore/vectorValue/1.0",Qr._jsonSchema={type:xt("string",Qr._jsonSchemaVersion),vectorValues:xt("object")};/**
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
 */const HO=/^__.*__$/;class KO{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new ki(e,this.data,this.fieldMask,t,this.fieldTransforms):new Dl(e,this.data,t,this.fieldTransforms)}}class $P{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return new ki(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function WP(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw de(40011,{Ac:r})}}class Gf{constructor(e,t,n,s,a,u){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,a===void 0&&this.Rc(),this.fieldTransforms=a||[],this.fieldMask=u||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new Gf({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const t=(s=this.path)==null?void 0:s.child(e),n=this.Vc({path:t,fc:!1});return n.gc(e),n}yc(e){var s;const t=(s=this.path)==null?void 0:s.child(e),n=this.Vc({path:t,fc:!1});return n.Rc(),n}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return mf(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(WP(this.Ac)&&HO.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class QO{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Xc(e)}Cc(e,t,n,s=!1){return new Gf({Ac:e,methodName:t,Dc:n,path:dt.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function qo(r){const e=r._freezeSettings(),t=Xc(r._databaseId);return new QO(r._databaseId,!!e.ignoreUndefinedProperties,t)}function Hf(r,e,t,n,s,a={}){const u=r.Cc(a.merge||a.mergeFields?2:0,e,t,s);gy("Data must be an object, but it was:",u,n);const h=KP(n,u);let f,m;if(a.merge)f=new Nn(u.fieldMask),m=u.fieldTransforms;else if(a.mergeFields){const y=[];for(const w of a.mergeFields){const E=Mg(e,w,t);if(!u.contains(E))throw new J(W.INVALID_ARGUMENT,`Field '${E}' is specified in your field mask but missing from your input data.`);JP(y,E)||y.push(E)}f=new Nn(y),m=u.fieldTransforms.filter(w=>f.covers(w.field))}else f=null,m=u.fieldTransforms;return new KO(new Xt(h),f,m)}class th extends zo{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof th}}function GP(r,e,t){return new Gf({Ac:3,Dc:e.settings.Dc,methodName:r._methodName,fc:t},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class cy extends zo{_toFieldTransform(e){return new Qc(e.path,new ml)}isEqual(e){return e instanceof cy}}class hy extends zo{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=GP(this,e,!0),n=this.vc.map(a=>$o(a,t)),s=new Do(n);return new Qc(e.path,s)}isEqual(e){return e instanceof hy&&_s(this.vc,e.vc)}}class dy extends zo{constructor(e,t){super(e),this.vc=t}_toFieldTransform(e){const t=GP(this,e,!0),n=this.vc.map(a=>$o(a,t)),s=new Vo(n);return new Qc(e.path,s)}isEqual(e){return e instanceof dy&&_s(this.vc,e.vc)}}class fy extends zo{constructor(e,t){super(e),this.Fc=t}_toFieldTransform(e){const t=new gl(e.serializer,vA(e.serializer,this.Fc));return new Qc(e.path,t)}isEqual(e){return e instanceof fy&&this.Fc===e.Fc}}function py(r,e,t,n){const s=r.Cc(1,e,t);gy("Data must be an object, but it was:",s,n);const a=[],u=Xt.empty();Vs(n,(f,m)=>{const y=_y(e,f,t);m=Ae(m);const w=s.yc(y);if(m instanceof th)a.push(y);else{const E=$o(m,w);E!=null&&(a.push(y),u.set(y,E))}});const h=new Nn(a);return new $P(u,h,s.fieldTransforms)}function my(r,e,t,n,s,a){const u=r.Cc(1,e,t),h=[Mg(e,n,t)],f=[s];if(a.length%2!=0)throw new J(W.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let E=0;E<a.length;E+=2)h.push(Mg(e,a[E])),f.push(a[E+1]);const m=[],y=Xt.empty();for(let E=h.length-1;E>=0;--E)if(!JP(m,h[E])){const N=h[E];let V=f[E];V=Ae(V);const U=u.yc(N);if(V instanceof th)m.push(N);else{const L=$o(V,U);L!=null&&(m.push(N),y.set(N,L))}}const w=new Nn(m);return new $P(y,w,u.fieldTransforms)}function HP(r,e,t,n=!1){return $o(t,r.Cc(n?4:3,e))}function $o(r,e){if(QP(r=Ae(r)))return gy("Unsupported field value:",e,r),KP(r,e);if(r instanceof zo)return function(n,s){if(!WP(s.Ac))throw s.Sc(`${n._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${n._methodName}() is not currently supported inside arrays`);const a=n._toFieldTransform(s);a&&s.fieldTransforms.push(a)}(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(n,s){const a=[];let u=0;for(const h of n){let f=$o(h,s.wc(u));f==null&&(f={nullValue:"NULL_VALUE"}),a.push(f),u++}return{arrayValue:{values:a}}}(r,e)}return function(n,s){if((n=Ae(n))===null)return{nullValue:"NULL_VALUE"};if(typeof n=="number")return vA(s.serializer,n);if(typeof n=="boolean")return{booleanValue:n};if(typeof n=="string")return{stringValue:n};if(n instanceof Date){const a=Ge.fromDate(n);return{timestampValue:_l(s.serializer,a)}}if(n instanceof Ge){const a=new Ge(n.seconds,1e3*Math.floor(n.nanoseconds/1e3));return{timestampValue:_l(s.serializer,a)}}if(n instanceof Tr)return{geoPointValue:{latitude:n.latitude,longitude:n.longitude}};if(n instanceof ln)return{bytesValue:xA(s.serializer,n._byteString)};if(n instanceof et){const a=s.databaseId,u=n.firestore._databaseId;if(!u.isEqual(a))throw s.Sc(`Document reference is for database ${u.projectId}/${u.database} but should be for database ${a.projectId}/${a.database}`);return{referenceValue:M_(n.firestore._databaseId||s.databaseId,n._key.path)}}if(n instanceof Qr)return function(u,h){return{mapValue:{fields:{[A_]:{stringValue:P_},[dl]:{arrayValue:{values:u.toArray().map(m=>{if(typeof m!="number")throw h.Sc("VectorValues must only contain numeric values.");return N_(h.serializer,m)})}}}}}}(n,s);throw s.Sc(`Unsupported field value: ${kf(n)}`)}(r,e)}function KP(r,e){const t={};return KS(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Vs(r,(n,s)=>{const a=$o(s,e.mc(n));a!=null&&(t[n]=a)}),{mapValue:{fields:t}}}function QP(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof Ge||r instanceof Tr||r instanceof ln||r instanceof et||r instanceof zo||r instanceof Qr)}function gy(r,e,t){if(!QP(t)||!NS(t)){const n=kf(t);throw n==="an object"?e.Sc(r+" a custom object"):e.Sc(r+" "+n)}}function Mg(r,e,t){if((e=Ae(e))instanceof Cs)return e._internalPath;if(typeof e=="string")return _y(r,e);throw mf("Field path arguments must be of type string or ",r,!1,void 0,t)}const JO=new RegExp("[~\\*/\\[\\]]");function _y(r,e,t){if(e.search(JO)>=0)throw mf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Cs(...e.split("."))._internalPath}catch{throw mf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function mf(r,e,t,n,s){const a=n&&!n.isEmpty(),u=s!==void 0;let h=`Function ${e}() called with invalid data`;t&&(h+=" (via `toFirestore()`)"),h+=". ";let f="";return(a||u)&&(f+=" (found",a&&(f+=` in field ${n}`),u&&(f+=` in document ${s}`),f+=")"),new J(W.INVALID_ARGUMENT,h+r+f)}function JP(r,e){return r.some(t=>t.isEqual(e))}/**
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
 */class bc{constructor(e,t,n,s,a){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=a}get id(){return this._key.path.lastSegment()}get ref(){return new et(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new YO(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(Kf("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class YO extends bc{data(){return super.data()}}function Kf(r,e){return typeof e=="string"?_y(r,e):e instanceof Cs?e._internalPath:e._delegate._internalPath}/**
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
 */function YP(r){if(r.limitType==="L"&&r.explicitOrderBy.length===0)throw new J(W.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class yy{}class nh extends yy{}function as(r,e,...t){let n=[];e instanceof yy&&n.push(e),n=n.concat(t),function(a){const u=a.filter(f=>f instanceof vy).length,h=a.filter(f=>f instanceof Qf).length;if(u>1||u>0&&h>0)throw new J(W.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(n);for(const s of n)r=s._apply(r);return r}class Qf extends nh{constructor(e,t,n){super(),this._field=e,this._op=t,this._value=n,this.type="where"}static _create(e,t,n){return new Qf(e,t,n)}_apply(e){const t=this._parse(e);return ZP(e._query,t),new vn(e.firestore,e.converter,Eg(e._query,t))}_parse(e){const t=qo(e.firestore);return function(a,u,h,f,m,y,w){let E;if(m.isKeyField()){if(y==="array-contains"||y==="array-contains-any")throw new J(W.INVALID_ARGUMENT,`Invalid Query. You can't perform '${y}' queries on documentId().`);if(y==="in"||y==="not-in"){BE(w,y);const V=[];for(const U of w)V.push(jE(f,a,U));E={arrayValue:{values:V}}}else E=jE(f,a,w)}else y!=="in"&&y!=="not-in"&&y!=="array-contains-any"||BE(w,y),E=HP(h,u,w,y==="in"||y==="not-in");return Oe.create(m,y,E)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function XO(r,e,t){const n=e,s=Kf("where",r);return Qf._create(s,n,t)}class vy extends yy{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new vy(e,t)}_parse(e){const t=this._queryConstraints.map(n=>n._parse(e)).filter(n=>n.getFilters().length>0);return t.length===1?t[0]:Ke.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:(function(s,a){let u=s;const h=a.getFlattenedFilters();for(const f of h)ZP(u,f),u=Eg(u,f)}(e._query,t),new vn(e.firestore,e.converter,Eg(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class wy extends nh{constructor(e,t){super(),this._field=e,this._direction=t,this.type="orderBy"}static _create(e,t){return new wy(e,t)}_apply(e){const t=function(s,a,u){if(s.startAt!==null)throw new J(W.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(s.endAt!==null)throw new J(W.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new Rc(a,u)}(e._query,this._field,this._direction);return new vn(e.firestore,e.converter,function(s,a){const u=s.explicitOrderBy.concat([a]);return new Ri(s.path,s.collectionGroup,u,s.filters.slice(),s.limit,s.limitType,s.startAt,s.endAt)}(e._query,t))}}function ZO(r,e="asc"){const t=e,n=Kf("orderBy",r);return wy._create(n,t)}class Jf extends nh{constructor(e,t,n){super(),this.type=e,this._limit=t,this._limitType=n}static _create(e,t,n){return new Jf(e,t,n)}_apply(e){return new vn(e.firestore,e.converter,sf(e._query,this._limit,this._limitType))}}function eM(r){return xS("limit",r),Jf._create("limit",r,"F")}function tM(r){return xS("limitToLast",r),Jf._create("limitToLast",r,"L")}class Yf extends nh{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new Yf(e,t,n)}_apply(e){const t=XP(e,this.type,this._docOrFields,this._inclusive);return new vn(e.firestore,e.converter,function(s,a){return new Ri(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),s.limit,s.limitType,a,s.endAt)}(e._query,t))}}function nM(...r){return Yf._create("startAt",r,!0)}function rM(...r){return Yf._create("startAfter",r,!1)}class Xf extends nh{constructor(e,t,n){super(),this.type=e,this._docOrFields=t,this._inclusive=n}static _create(e,t,n){return new Xf(e,t,n)}_apply(e){const t=XP(e,this.type,this._docOrFields,this._inclusive);return new vn(e.firestore,e.converter,function(s,a){return new Ri(s.path,s.collectionGroup,s.explicitOrderBy.slice(),s.filters.slice(),s.limit,s.limitType,s.startAt,a)}(e._query,t))}}function iM(...r){return Xf._create("endBefore",r,!1)}function sM(...r){return Xf._create("endAt",r,!0)}function XP(r,e,t,n){if(t[0]=Ae(t[0]),t[0]instanceof bc)return function(a,u,h,f,m){if(!f)throw new J(W.NOT_FOUND,`Can't use a DocumentSnapshot that doesn't exist for ${h}().`);const y=[];for(const w of el(a))if(w.field.isKeyField())y.push(xo(u,f.key));else{const E=f.data.field(w.field);if(Vf(E))throw new J(W.INVALID_ARGUMENT,'Invalid query. You are trying to start or end a query using a document for which the field "'+w.field+'" is an uncommitted server timestamp. (Since the value of this field is unknown, you cannot start/end a query with it.)');if(E===null){const N=w.field.canonicalString();throw new J(W.INVALID_ARGUMENT,`Invalid query. You are trying to start or end a query using a document for which the field '${N}' (used as the orderBy) does not exist.`)}y.push(E)}return new As(y,m)}(r._query,r.firestore._databaseId,e,t[0]._document,n);{const s=qo(r.firestore);return function(u,h,f,m,y,w){const E=u.explicitOrderBy;if(y.length>E.length)throw new J(W.INVALID_ARGUMENT,`Too many arguments provided to ${m}(). The number of arguments must be less than or equal to the number of orderBy() clauses`);const N=[];for(let V=0;V<y.length;V++){const U=y[V];if(E[V].field.isKeyField()){if(typeof U!="string")throw new J(W.INVALID_ARGUMENT,`Invalid query. Expected a string for document ID in ${m}(), but got a ${typeof U}`);if(!C_(u)&&U.indexOf("/")!==-1)throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying a collection and ordering by documentId(), the value passed to ${m}() must be a plain document ID, but '${U}' contains a slash.`);const L=u.path.child(Ve.fromString(U));if(!ae.isDocumentKey(L))throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying a collection group and ordering by documentId(), the value passed to ${m}() must result in a valid document path, but '${L}' is not because it contains an odd number of segments.`);const te=new ae(L);N.push(xo(h,te))}else{const L=HP(f,m,U);N.push(L)}}return new As(N,w)}(r._query,r.firestore._databaseId,s,e,t,n)}}function jE(r,e,t){if(typeof(t=Ae(t))=="string"){if(t==="")throw new J(W.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!C_(e)&&t.indexOf("/")!==-1)throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const n=e.path.child(Ve.fromString(t));if(!ae.isDocumentKey(n))throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${n}' is not because it has an odd number of segments (${n.length}).`);return xo(r,new ae(n))}if(t instanceof et)return xo(r,t._key);throw new J(W.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${kf(t)}.`)}function BE(r,e){if(!Array.isArray(r)||r.length===0)throw new J(W.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function ZP(r,e){const t=function(s,a){for(const u of s)for(const h of u.getFlattenedFilters())if(a.indexOf(h.op)>=0)return h.op;return null}(r.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new J(W.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new J(W.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class Iy{convertValue(e,t="none"){switch(Ts(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ct(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Si(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw de(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const n={};return Vs(e,(s,a)=>{n[s]=this.convertValue(a,t)}),n}convertVectorValue(e){var n,s,a;const t=(a=(s=(n=e.fields)==null?void 0:n[dl].arrayValue)==null?void 0:s.values)==null?void 0:a.map(u=>ct(u.doubleValue));return new Qr(t)}convertGeoPoint(e){return new Tr(ct(e.latitude),ct(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":const n=Of(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(Sc(e));default:return null}}convertTimestamp(e){const t=Ti(e);return new Ge(t.seconds,t.nanos)}convertDocumentKey(e,t){const n=Ve.fromString(e);_e(zA(n),9688,{name:e});const s=new Es(n.get(1),n.get(3)),a=new ae(n.popFirst(5));return s.isEqual(t)||St(`Document ${a} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),a}}/**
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
 */function Zf(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}class oM extends Iy{constructor(e){super(),this.firestore=e}convertBytes(e){return new ln(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new et(this.firestore,null,t)}}class To{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}let nr=class eR extends bc{constructor(e,t,n,s,a,u){super(e,t,n,s,u),this._firestore=e,this._firestoreImpl=e,this.metadata=a}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new hc(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const n=this._document.data.field(Kf("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new J(W.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=eR._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};nr._jsonSchemaVersion="firestore/documentSnapshot/1.0",nr._jsonSchema={type:xt("string",nr._jsonSchemaVersion),bundleSource:xt("string","DocumentSnapshot"),bundleName:xt("string"),bundle:xt("string")};let hc=class extends nr{data(e={}){return super.data(e)}},Sr=class tR{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new To(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new hc(this._firestore,this._userDataWriter,n.key,n,new To(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new J(W.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(s,a){if(s._snapshot.oldDocs.isEmpty()){let u=0;return s._snapshot.docChanges.map(h=>{const f=new hc(s._firestore,s._userDataWriter,h.doc.key,h.doc,new To(s._snapshot.mutatedKeys.has(h.doc.key),s._snapshot.fromCache),s.query.converter);return h.doc,{type:"added",doc:f,oldIndex:-1,newIndex:u++}})}{let u=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(h=>a||h.type!==3).map(h=>{const f=new hc(s._firestore,s._userDataWriter,h.doc.key,h.doc,new To(s._snapshot.mutatedKeys.has(h.doc.key),s._snapshot.fromCache),s.query.converter);let m=-1,y=-1;return h.type!==0&&(m=u.indexOf(h.doc.key),u=u.delete(h.doc.key)),h.type!==1&&(u=u.add(h.doc),y=u.indexOf(h.doc.key)),{type:aM(h.type),doc:f,oldIndex:m,newIndex:y}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new J(W.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=tR._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=__.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],n=[],s=[];return this.docs.forEach(a=>{a._document!==null&&(t.push(a._document),n.push(this._userDataWriter.convertObjectMap(a._document.data.value.mapValue.fields,"previous")),s.push(a.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function aM(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return de(61501,{type:r})}}function nR(r,e){return r instanceof nr&&e instanceof nr?r._firestore===e._firestore&&r._key.isEqual(e._key)&&(r._document===null?e._document===null:r._document.isEqual(e._document))&&r._converter===e._converter:r instanceof Sr&&e instanceof Sr&&r._firestore===e._firestore&&BP(r.query,e.query)&&r.metadata.isEqual(e.metadata)&&r._snapshot.isEqual(e._snapshot)}/**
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
 */function lM(r){r=We(r,et);const e=We(r.firestore,Pt);return DP(cn(e),r._key).then(t=>Ey(e,r,t))}Sr._jsonSchemaVersion="firestore/querySnapshot/1.0",Sr._jsonSchema={type:xt("string",Sr._jsonSchemaVersion),bundleSource:xt("string","QuerySnapshot"),bundleName:xt("string"),bundle:xt("string")};class Wo extends Iy{constructor(e){super(),this.firestore=e}convertBytes(e){return new ln(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new et(this.firestore,null,t)}}function uM(r){r=We(r,et);const e=We(r.firestore,Pt),t=cn(e),n=new Wo(e);return NO(t,r._key).then(s=>new nr(e,n,r._key,s,new To(s!==null&&s.hasLocalMutations,!0),r.converter))}function cM(r){r=We(r,et);const e=We(r.firestore,Pt);return DP(cn(e),r._key,{source:"server"}).then(t=>Ey(e,r,t))}function hM(r){r=We(r,vn);const e=We(r.firestore,Pt),t=cn(e),n=new Wo(e);return YP(r._query),VP(t,r._query).then(s=>new Sr(e,n,r,s))}function dM(r){r=We(r,vn);const e=We(r.firestore,Pt),t=cn(e),n=new Wo(e);return xO(t,r._query).then(s=>new Sr(e,n,r,s))}function fM(r){r=We(r,vn);const e=We(r.firestore,Pt),t=cn(e),n=new Wo(e);return VP(t,r._query,{source:"server"}).then(s=>new Sr(e,n,r,s))}function zE(r,e,t){r=We(r,et);const n=We(r.firestore,Pt),s=Zf(r.converter,e,t);return rh(n,[Hf(qo(n),"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,ft.none())])}function qE(r,e,t,...n){r=We(r,et);const s=We(r.firestore,Pt),a=qo(s);let u;return u=typeof(e=Ae(e))=="string"||e instanceof Cs?my(a,"updateDoc",r._key,e,t,n):py(a,"updateDoc",r._key,e),rh(s,[u.toMutation(r._key,ft.exists(!0))])}function pM(r){return rh(We(r.firestore,Pt),[new Vl(r._key,ft.none())])}function mM(r,e){const t=We(r.firestore,Pt),n=pf(r),s=Zf(r.converter,e);return rh(t,[Hf(qo(r.firestore),"addDoc",n._key,s,r.converter!==null,{}).toMutation(n._key,ft.exists(!1))]).then(()=>n)}function rR(r,...e){var f,m,y;r=Ae(r);let t={includeMetadataChanges:!1,source:"default"},n=0;typeof e[n]!="object"||Og(e[n])||(t=e[n++]);const s={includeMetadataChanges:t.includeMetadataChanges,source:t.source};if(Og(e[n])){const w=e[n];e[n]=(f=w.next)==null?void 0:f.bind(w),e[n+1]=(m=w.error)==null?void 0:m.bind(w),e[n+2]=(y=w.complete)==null?void 0:y.bind(w)}let a,u,h;if(r instanceof et)u=We(r.firestore,Pt),h=bl(r._key.path),a={next:w=>{e[n]&&e[n](Ey(u,r,w))},error:e[n+1],complete:e[n+2]};else{const w=We(r,vn);u=We(w.firestore,Pt),h=w._query;const E=new Wo(u);a={next:N=>{e[n]&&e[n](new Sr(u,E,w,N))},error:e[n+1],complete:e[n+2]},YP(r._query)}return function(E,N,V,U){const L=new $f(U),te=new ty(N,L,V);return E.asyncQueue.enqueueAndForget(async()=>X_(await Tl(E),te)),()=>{L.Nu(),E.asyncQueue.enqueueAndForget(async()=>Z_(await Tl(E),te))}}(cn(u),h,s,a)}function gM(r,e){return bO(cn(r=We(r,Pt)),Og(e)?e:{next:e})}function rh(r,e){return function(n,s){const a=new Zt;return n.asyncQueue.enqueueAndForget(async()=>sO(await uy(n),s,a)),a.promise}(cn(r),e)}function Ey(r,e,t){const n=t.docs.get(e._key),s=new Wo(r);return new nr(r,s,e._key,n,new To(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */const _M={maxAttempts:5};/**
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
 */let yM=class{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=qo(e)}set(e,t,n){this._verifyNotCommitted();const s=hs(e,this._firestore),a=Zf(s.converter,t,n),u=Hf(this._dataReader,"WriteBatch.set",s._key,a,s.converter!==null,n);return this._mutations.push(u.toMutation(s._key,ft.none())),this}update(e,t,n,...s){this._verifyNotCommitted();const a=hs(e,this._firestore);let u;return u=typeof(t=Ae(t))=="string"||t instanceof Cs?my(this._dataReader,"WriteBatch.update",a._key,t,n,s):py(this._dataReader,"WriteBatch.update",a._key,t),this._mutations.push(u.toMutation(a._key,ft.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=hs(e,this._firestore);return this._mutations=this._mutations.concat(new Vl(t._key,ft.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new J(W.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}};function hs(r,e){if((r=Ae(r)).firestore!==e)throw new J(W.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return r}/**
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
 */class vM{constructor(e,t){this._firestore=e,this._transaction=t,this._dataReader=qo(e)}get(e){const t=hs(e,this._firestore),n=new oM(this._firestore);return this._transaction.lookup([t._key]).then(s=>{if(!s||s.length!==1)return de(24041);const a=s[0];if(a.isFoundDocument())return new bc(this._firestore,n,a.key,a,t.converter);if(a.isNoDocument())return new bc(this._firestore,n,t._key,null,t.converter);throw de(18433,{doc:a})})}set(e,t,n){const s=hs(e,this._firestore),a=Zf(s.converter,t,n),u=Hf(this._dataReader,"Transaction.set",s._key,a,s.converter!==null,n);return this._transaction.set(s._key,u),this}update(e,t,n,...s){const a=hs(e,this._firestore);let u;return u=typeof(t=Ae(t))=="string"||t instanceof Cs?my(this._dataReader,"Transaction.update",a._key,t,n,s):py(this._dataReader,"Transaction.update",a._key,t),this._transaction.update(a._key,u),this}delete(e){const t=hs(e,this._firestore);return this._transaction.delete(t._key),this}}/**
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
 */let wM=class extends vM{constructor(e,t){super(e,t),this._firestore=e}get(e){const t=hs(e,this._firestore),n=new Wo(this._firestore);return super.get(e).then(s=>new nr(this._firestore,n,t._key,s._document,new To(!1,!1),t.converter))}};function IM(r,e,t){r=We(r,Pt);const n={..._M,...t};return function(a){if(a.maxAttempts<1)throw new J(W.INVALID_ARGUMENT,"Max attempts must be at least 1")}(n),function(a,u,h){const f=new Zt;return a.asyncQueue.enqueueAndForget(async()=>{const m=await RO(a);new AO(a.asyncQueue,m,h,u,f).ju()}),f.promise}(cn(r),s=>e(new wM(r,s)),n)}/**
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
 */function EM(){return new th("deleteField")}function TM(){return new cy("serverTimestamp")}function SM(...r){return new hy("arrayUnion",r)}function AM(...r){return new dy("arrayRemove",r)}function PM(r){return new fy("increment",r)}(function(e,t=!0){(function(s){xl=s})(Ns),ws(new Jr("firestore",(n,{instanceIdentifier:s,options:a})=>{const u=n.getProvider("app").getImmediate(),h=new Pt(new vb(n.getProvider("auth-internal")),new Eb(u,n.getProvider("app-check-internal")),function(m,y){if(!Object.prototype.hasOwnProperty.apply(m.options,["projectId"]))throw new J(W.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Es(m.options.projectId,y)}(u,s),u);return a={useFetchStreams:t,...a},h._setSettings(a),h},"PUBLIC").setMultipleInstances(!0)),Er(vI,wI,e),Er(vI,wI,"esm2020")})();const RM="@firebase/firestore-compat",CM="0.4.0";/**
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
 */function $E(){if(typeof Uint8Array>"u")throw new J("unimplemented","Uint8Arrays are not available in this environment.")}function WE(){if(!rD())throw new J("unimplemented","Blobs are unavailable in Firestore in this environment.")}class Dc{constructor(e){this._delegate=e}static fromBase64String(e){return WE(),new Dc(ln.fromBase64String(e))}static fromUint8Array(e){return $E(),new Dc(ln.fromUint8Array(e))}toBase64(){return WE(),this._delegate.toBase64()}toUint8Array(){return $E(),this._delegate.toUint8Array()}isEqual(e){return this._delegate.isEqual(e._delegate)}toString(){return"Blob(base64: "+this.toBase64()+")"}}/**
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
 */function Lg(r){return kM(r,["next","error","complete"])}function kM(r,e){if(typeof r!="object"||r===null)return!1;const t=r;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}/**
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
 */class NM{enableIndexedDbPersistence(e,t){return UO(e._delegate,{forceOwnership:t})}enableMultiTabIndexedDbPersistence(e){return jO(e._delegate)}clearIndexedDbPersistence(e){return BO(e._delegate)}}class iR{constructor(e,t,n){this._delegate=t,this._persistenceProvider=n,this.INTERNAL={delete:()=>this.terminate()},e instanceof Es||(this._appCompat=e)}get _databaseId(){return this._delegate._databaseId}settings(e){const t=this._delegate._getSettings();!e.merge&&t.host!==e.host&&Xr("You are overriding the original host. If you did not intend to override your settings, use {merge: true}."),e.merge&&(e={...t,...e},delete e.merge),this._delegate._setSettings(e)}useEmulator(e,t,n={}){OO(this._delegate,e,t,n)}enableNetwork(){return qO(this._delegate)}disableNetwork(){return $O(this._delegate)}enablePersistence(e){let t=!1,n=!1;return e&&(t=!!e.synchronizeTabs,n=!!e.experimentalForceOwningTab,kS("synchronizeTabs",t,"experimentalForceOwningTab",n)),t?this._persistenceProvider.enableMultiTabIndexedDbPersistence(this):this._persistenceProvider.enableIndexedDbPersistence(this,n)}clearPersistence(){return this._persistenceProvider.clearIndexedDbPersistence(this)}terminate(){return this._appCompat&&(this._appCompat._removeServiceInstance("firestore-compat"),this._appCompat._removeServiceInstance("firestore")),this._delegate._delete()}waitForPendingWrites(){return zO(this._delegate)}onSnapshotsInSync(e){return gM(this._delegate,e)}get app(){if(!this._appCompat)throw new J("failed-precondition","Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._appCompat}collection(e){try{return new Sl(this,UP(this._delegate,e))}catch(t){throw gn(t,"collection()","Firestore.collection()")}}doc(e){try{return new tr(this,pf(this._delegate,e))}catch(t){throw gn(t,"doc()","Firestore.doc()")}}collectionGroup(e){try{return new mn(this,MO(this._delegate,e))}catch(t){throw gn(t,"collectionGroup()","Firestore.collectionGroup()")}}runTransaction(e){return IM(this._delegate,t=>e(new sR(this,t)))}batch(){return cn(this._delegate),new oR(new yM(this._delegate,e=>rh(this._delegate,e)))}loadBundle(e){return WO(this._delegate,e)}namedQuery(e){return GO(this._delegate,e).then(t=>t?new mn(this,t):null)}}class ep extends Iy{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dc(new ln(e))}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return tr.forKey(t,this.firestore,null)}}function xM(r){mb(r)}class sR{constructor(e,t){this._firestore=e,this._delegate=t,this._userDataWriter=new ep(e)}get(e){const t=So(e);return this._delegate.get(t).then(n=>new Vc(this._firestore,new nr(this._firestore._delegate,this._userDataWriter,n._key,n._document,n.metadata,t.converter)))}set(e,t,n){const s=So(e);return n?(Ty("Transaction.set",n),this._delegate.set(s,t,n)):this._delegate.set(s,t),this}update(e,t,n,...s){const a=So(e);return arguments.length===2?this._delegate.update(a,t):this._delegate.update(a,t,n,...s),this}delete(e){const t=So(e);return this._delegate.delete(t),this}}class oR{constructor(e){this._delegate=e}set(e,t,n){const s=So(e);return n?(Ty("WriteBatch.set",n),this._delegate.set(s,t,n)):this._delegate.set(s,t),this}update(e,t,n,...s){const a=So(e);return arguments.length===2?this._delegate.update(a,t):this._delegate.update(a,t,n,...s),this}delete(e){const t=So(e);return this._delegate.delete(t),this}commit(){return this._delegate.commit()}}class Uo{constructor(e,t,n){this._firestore=e,this._userDataWriter=t,this._delegate=n}fromFirestore(e,t){const n=new hc(this._firestore._delegate,this._userDataWriter,e._key,e._document,e.metadata,null);return this._delegate.fromFirestore(new Oc(this._firestore,n),t??{})}toFirestore(e,t){return t?this._delegate.toFirestore(e,t):this._delegate.toFirestore(e)}static getInstance(e,t){const n=Uo.INSTANCES;let s=n.get(e);s||(s=new WeakMap,n.set(e,s));let a=s.get(t);return a||(a=new Uo(e,new ep(e),t),s.set(t,a)),a}}Uo.INSTANCES=new WeakMap;class tr{constructor(e,t){this.firestore=e,this._delegate=t,this._userDataWriter=new ep(e)}static forPath(e,t,n){if(e.length%2!==0)throw new J("invalid-argument",`Invalid document reference. Document references must have an even number of segments, but ${e.canonicalString()} has ${e.length}`);return new tr(t,new et(t._delegate,n,new ae(e)))}static forKey(e,t,n){return new tr(t,new et(t._delegate,n,e))}get id(){return this._delegate.id}get parent(){return new Sl(this.firestore,this._delegate.parent)}get path(){return this._delegate.path}collection(e){try{return new Sl(this.firestore,UP(this._delegate,e))}catch(t){throw gn(t,"collection()","DocumentReference.collection()")}}isEqual(e){return e=Ae(e),e instanceof et?jP(this._delegate,e):!1}set(e,t){t=Ty("DocumentReference.set",t);try{return t?zE(this._delegate,e,t):zE(this._delegate,e)}catch(n){throw gn(n,"setDoc()","DocumentReference.set()")}}update(e,t,...n){try{return arguments.length===1?qE(this._delegate,e):qE(this._delegate,e,t,...n)}catch(s){throw gn(s,"updateDoc()","DocumentReference.update()")}}delete(){return pM(this._delegate)}onSnapshot(...e){const t=aR(e),n=lR(e,s=>new Vc(this.firestore,new nr(this.firestore._delegate,this._userDataWriter,s._key,s._document,s.metadata,this._delegate.converter)));return rR(this._delegate,t,n)}get(e){let t;return(e==null?void 0:e.source)==="cache"?t=uM(this._delegate):(e==null?void 0:e.source)==="server"?t=cM(this._delegate):t=lM(this._delegate),t.then(n=>new Vc(this.firestore,new nr(this.firestore._delegate,this._userDataWriter,n._key,n._document,n.metadata,this._delegate.converter)))}withConverter(e){return new tr(this.firestore,e?this._delegate.withConverter(Uo.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}function gn(r,e,t){return r.message=r.message.replace(e,t),r}function aR(r){for(const e of r)if(typeof e=="object"&&!Lg(e))return e;return{}}function lR(r,e){var n,s;let t;return Lg(r[0])?t=r[0]:Lg(r[1])?t=r[1]:typeof r[0]=="function"?t={next:r[0],error:r[1],complete:r[2]}:t={next:r[1],error:r[2],complete:r[3]},{next:a=>{t.next&&t.next(e(a))},error:(n=t.error)==null?void 0:n.bind(t),complete:(s=t.complete)==null?void 0:s.bind(t)}}class Vc{constructor(e,t){this._firestore=e,this._delegate=t}get ref(){return new tr(this._firestore,this._delegate.ref)}get id(){return this._delegate.id}get metadata(){return this._delegate.metadata}get exists(){return this._delegate.exists()}data(e){return this._delegate.data(e)}get(e,t){return this._delegate.get(e,t)}isEqual(e){return nR(this._delegate,e._delegate)}}class Oc extends Vc{data(e){const t=this._delegate.data(e);return this._delegate._converter||gb(t!==void 0,"Document in a QueryDocumentSnapshot should exist"),t}}class mn{constructor(e,t){this.firestore=e,this._delegate=t,this._userDataWriter=new ep(e)}where(e,t,n){try{return new mn(this.firestore,as(this._delegate,XO(e,t,n)))}catch(s){throw gn(s,/(orderBy|where)\(\)/,"Query.$1()")}}orderBy(e,t){try{return new mn(this.firestore,as(this._delegate,ZO(e,t)))}catch(n){throw gn(n,/(orderBy|where)\(\)/,"Query.$1()")}}limit(e){try{return new mn(this.firestore,as(this._delegate,eM(e)))}catch(t){throw gn(t,"limit()","Query.limit()")}}limitToLast(e){try{return new mn(this.firestore,as(this._delegate,tM(e)))}catch(t){throw gn(t,"limitToLast()","Query.limitToLast()")}}startAt(...e){try{return new mn(this.firestore,as(this._delegate,nM(...e)))}catch(t){throw gn(t,"startAt()","Query.startAt()")}}startAfter(...e){try{return new mn(this.firestore,as(this._delegate,rM(...e)))}catch(t){throw gn(t,"startAfter()","Query.startAfter()")}}endBefore(...e){try{return new mn(this.firestore,as(this._delegate,iM(...e)))}catch(t){throw gn(t,"endBefore()","Query.endBefore()")}}endAt(...e){try{return new mn(this.firestore,as(this._delegate,sM(...e)))}catch(t){throw gn(t,"endAt()","Query.endAt()")}}isEqual(e){return BP(this._delegate,e._delegate)}get(e){let t;return(e==null?void 0:e.source)==="cache"?t=dM(this._delegate):(e==null?void 0:e.source)==="server"?t=fM(this._delegate):t=hM(this._delegate),t.then(n=>new Fg(this.firestore,new Sr(this.firestore._delegate,this._userDataWriter,this._delegate,n._snapshot)))}onSnapshot(...e){const t=aR(e),n=lR(e,s=>new Fg(this.firestore,new Sr(this.firestore._delegate,this._userDataWriter,this._delegate,s._snapshot)));return rR(this._delegate,t,n)}withConverter(e){return new mn(this.firestore,e?this._delegate.withConverter(Uo.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}class bM{constructor(e,t){this._firestore=e,this._delegate=t}get type(){return this._delegate.type}get doc(){return new Oc(this._firestore,this._delegate.doc)}get oldIndex(){return this._delegate.oldIndex}get newIndex(){return this._delegate.newIndex}}class Fg{constructor(e,t){this._firestore=e,this._delegate=t}get query(){return new mn(this._firestore,this._delegate.query)}get metadata(){return this._delegate.metadata}get size(){return this._delegate.size}get empty(){return this._delegate.empty}get docs(){return this._delegate.docs.map(e=>new Oc(this._firestore,e))}docChanges(e){return this._delegate.docChanges(e).map(t=>new bM(this._firestore,t))}forEach(e,t){this._delegate.forEach(n=>{e.call(t,new Oc(this._firestore,n))})}isEqual(e){return nR(this._delegate,e._delegate)}}class Sl extends mn{constructor(e,t){super(e,t),this.firestore=e,this._delegate=t}get id(){return this._delegate.id}get path(){return this._delegate.path}get parent(){const e=this._delegate.parent;return e?new tr(this.firestore,e):null}doc(e){try{return e===void 0?new tr(this.firestore,pf(this._delegate)):new tr(this.firestore,pf(this._delegate,e))}catch(t){throw gn(t,"doc()","CollectionReference.doc()")}}add(e){return mM(this._delegate,e).then(t=>new tr(this.firestore,t))}isEqual(e){return jP(this._delegate,e._delegate)}withConverter(e){return new Sl(this.firestore,e?this._delegate.withConverter(Uo.getInstance(this.firestore,e)):this._delegate.withConverter(null))}}function So(r){return We(r,et)}/**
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
 */class Sy{constructor(...e){this._delegate=new Cs(...e)}static documentId(){return new Sy(dt.keyField().canonicalString())}isEqual(e){return e=Ae(e),e instanceof Cs?this._delegate._internalPath.isEqual(e._internalPath):!1}}/**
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
 */class wo{static serverTimestamp(){const e=TM();return e._methodName="FieldValue.serverTimestamp",new wo(e)}static delete(){const e=EM();return e._methodName="FieldValue.delete",new wo(e)}static arrayUnion(...e){const t=SM(...e);return t._methodName="FieldValue.arrayUnion",new wo(t)}static arrayRemove(...e){const t=AM(...e);return t._methodName="FieldValue.arrayRemove",new wo(t)}static increment(e){const t=PM(e);return t._methodName="FieldValue.increment",new wo(t)}constructor(e){this._delegate=e}isEqual(e){return this._delegate.isEqual(e._delegate)}}/**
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
 */const DM={Firestore:iR,GeoPoint:Tr,Timestamp:Ge,Blob:Dc,Transaction:sR,WriteBatch:oR,DocumentReference:tr,DocumentSnapshot:Vc,Query:mn,QueryDocumentSnapshot:Oc,QuerySnapshot:Fg,CollectionReference:Sl,FieldPath:Sy,FieldValue:wo,setLogLevel:xM,CACHE_SIZE_UNLIMITED:FO};function VM(r,e){r.INTERNAL.registerComponent(new Jr("firestore-compat",t=>{const n=t.getProvider("app-compat").getImmediate(),s=t.getProvider("firestore").getImmediate();return e(n,s)},"PUBLIC").setServiceProps({...DM}))}/**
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
 */function OM(r){VM(r,(e,t)=>new iR(e,t,new NM)),r.registerVersion(RM,CM)}OM(Ye);const uR=Re.createContext(void 0),MM=({children:r})=>{const{language:e,setLanguage:t}=T0(),n=pe=>{const K=_i[e];return K&&K[pe]!==void 0?K[pe]:pe},[s,a]=Re.useState(null),[u,h]=Re.useState(!1),[f,m]=Re.useState([]),[y,w]=Re.useState([]),[E,N]=Re.useState([]),[V,U]=Re.useState("jornadas"),[L,te]=Re.useState(!1),Q=Re.useMemo(()=>y.filter(pe=>pe.matches.some(K=>K.result)),[y]),[Y,le]=Re.useState(-1),ce=Re.useMemo(()=>y.filter(pe=>!pe.matches.some(K=>K.result)),[y]),ye=(s==null?void 0:s.isAdmin)||!1;Re.useEffect(()=>{Q.length>0&&le(Q.length-1)},[Q]),Re.useEffect(()=>{const pe=Ye.auth().onAuthStateChanged(async K=>{if(K){const se=Ye.firestore().collection("users").doc(K.uid);try{const R=await se.get();R.exists?a({id:K.uid,...R.data()}):(console.error("User document not found for UID:",K.uid),a(null))}catch(R){console.error("Error fetching user document:",R),a(null)}}else a(null);h(!0)});return()=>pe()},[]),Re.useEffect(()=>{const pe=Ye.firestore().collection("users").onSnapshot(R=>{const H=R.docs.map(ue=>({id:ue.id,...ue.data()}));m(H)}),K=Ye.firestore().collection("jornadas").onSnapshot(R=>{const H=R.docs.map(ue=>({id:ue.id,...ue.data()})).sort((ue,Ee)=>ue.date.toMillis()-Ee.date.toMillis());w(H)}),se=Ye.firestore().collection("predictions").onSnapshot(R=>{const H=R.docs.map(ue=>ue.data());N(H)});return()=>{pe(),K(),se()}},[]),Re.useEffect(()=>{s&&t((s==null?void 0:s.language)||"ca")},[s,t]);const ot={t:n,language:e,setLanguage:t,loggedInUser:s,authReady:u,users:f,jornadas:y,predictions:E,isAdmin:ye,finishedJornadas:Q,upcomingOrCurrentJornadas:ce,pastJornadaIndex:Y,setPastJornadaIndex:le,activeView:V,setActiveView:U,isModalOpen:L,setIsModalOpen:te,handleLogin:async(pe,K)=>{try{await Ye.auth().signInWithEmailAndPassword(pe,K)}catch(se){console.error("Login failed:",se),alert("Email o contraseña incorrectos.")}},handleLogout:async()=>{await Ye.auth().signOut()},handleRegister:async pe=>{try{const se=(await Ye.firestore().collection("users").get()).empty,H=(await Ye.auth().createUserWithEmailAndPassword(pe.email,pe.password)).user;if(H){const ue={email:pe.email,firstName:pe.firstName,lastName:pe.lastName,isAdmin:se,language:"ca"};await Ye.firestore().collection("users").doc(H.uid).set(ue),alert("¡Registro completado! Has iniciado sesión.")}}catch(K){console.error("Registration Error:",K.code),K.code==="auth/email-already-in-use"?alert(n("alerts.emailAlreadyInUse")):alert(n("alerts.registrationError"))}},handleUpdateProfile:async pe=>{if(!s)return;const K=Ye.firestore().collection("users").doc(s.id);try{await K.update(pe),a(se=>se?{...se,...pe}:null),alert(n("alerts.profileUpdateSuccess"))}catch(se){console.error("Error updating profile:",se),alert("No se pudo actualizar el perfil.")}},handleUpdatePassword:async(pe,K)=>{const se=Ye.auth().currentUser;if(!se||!se.email)return;const R=Ye.auth.EmailAuthProvider.credential(se.email,pe);try{await se.reauthenticateWithCredential(R),await se.updatePassword(K),alert("Contraseña actualizada con éxito.")}catch(H){console.error("Password update failed:",H),alert("Error al cambiar la contraseña. Asegúrate de que la contraseña actual es correcta.")}},handlePredictionChange:async(pe,K)=>{if(!s)return;const se=`${s.id}_${pe}`,R={playerId:s.id,matchId:pe,score:K};try{await Ye.firestore().collection("predictions").doc(se).set(R)}catch(H){console.error("Error saving prediction:",H),alert("No se pudo guardar la predicción.")}},handleResultChange:async(pe,K)=>{const se=Ye.firestore().collection("jornadas").doc(pe);try{await se.update({matches:K})}catch(R){console.error("Error updating result: ",R),alert("No se pudo guardar el resultado.")}},handleCloseJornada:async pe=>{const K=Ye.firestore().collection("jornadas").doc(pe);try{await K.update({isClosed:!0}),alert("Jornada cerrada con éxito.")}catch(se){console.error("Error closing jornada:",se),alert("No se pudo cerrar la jornada.")}},handleCreateJornada:async pe=>{const K={name:pe.name,type:pe.type,date:pe.date,matches:pe.matches.map((se,R)=>({id:`m${Date.now()+R}`,...se})),isClosed:!1};try{await Ye.firestore().collection("jornadas").add(K)}catch(se){console.error("Error creating jornada:",se),alert("No se pudo crear la jornada.")}}};return A.jsx(uR.Provider,{value:ot,children:r})},$n=()=>{const r=Re.useContext(uR);if(r===void 0)throw new Error("useAppContext must be used within an AppProvider");return r};var Rd={},Qm={exports:{}},Rn={},Jm={exports:{}},Ym={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var GE;function LM(){return GE||(GE=1,function(r){function e(K,se){var R=K.length;K.push(se);e:for(;0<R;){var H=R-1>>>1,ue=K[H];if(0<s(ue,se))K[H]=se,K[R]=ue,R=H;else break e}}function t(K){return K.length===0?null:K[0]}function n(K){if(K.length===0)return null;var se=K[0],R=K.pop();if(R!==se){K[0]=R;e:for(var H=0,ue=K.length,Ee=ue>>>1;H<Ee;){var ke=2*(H+1)-1,Le=K[ke],xe=ke+1,Fe=K[xe];if(0>s(Le,R))xe<ue&&0>s(Fe,Le)?(K[H]=Fe,K[xe]=R,H=xe):(K[H]=Le,K[ke]=R,H=ke);else if(xe<ue&&0>s(Fe,R))K[H]=Fe,K[xe]=R,H=xe;else break e}}return se}function s(K,se){var R=K.sortIndex-se.sortIndex;return R!==0?R:K.id-se.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;r.unstable_now=function(){return a.now()}}else{var u=Date,h=u.now();r.unstable_now=function(){return u.now()-h}}var f=[],m=[],y=1,w=null,E=3,N=!1,V=!1,U=!1,L=typeof setTimeout=="function"?setTimeout:null,te=typeof clearTimeout=="function"?clearTimeout:null,Q=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function Y(K){for(var se=t(m);se!==null;){if(se.callback===null)n(m);else if(se.startTime<=K)n(m),se.sortIndex=se.expirationTime,e(f,se);else break;se=t(m)}}function le(K){if(U=!1,Y(K),!V)if(t(f)!==null)V=!0,ot(ce);else{var se=t(m);se!==null&&pe(le,se.startTime-K)}}function ce(K,se){V=!1,U&&(U=!1,te(S),S=-1),N=!0;var R=E;try{for(Y(se),w=t(f);w!==null&&(!(w.expirationTime>se)||K&&!M());){var H=w.callback;if(typeof H=="function"){w.callback=null,E=w.priorityLevel;var ue=H(w.expirationTime<=se);se=r.unstable_now(),typeof ue=="function"?w.callback=ue:w===t(f)&&n(f),Y(se)}else n(f);w=t(f)}if(w!==null)var Ee=!0;else{var ke=t(m);ke!==null&&pe(le,ke.startTime-se),Ee=!1}return Ee}finally{w=null,E=R,N=!1}}var ye=!1,D=null,S=-1,k=5,x=-1;function M(){return!(r.unstable_now()-x<k)}function F(){if(D!==null){var K=r.unstable_now();x=K;var se=!0;try{se=D(!0,K)}finally{se?C():(ye=!1,D=null)}}else ye=!1}var C;if(typeof Q=="function")C=function(){Q(F)};else if(typeof MessageChannel<"u"){var nt=new MessageChannel,Me=nt.port2;nt.port1.onmessage=F,C=function(){Me.postMessage(null)}}else C=function(){L(F,0)};function ot(K){D=K,ye||(ye=!0,C())}function pe(K,se){S=L(function(){K(r.unstable_now())},se)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(K){K.callback=null},r.unstable_continueExecution=function(){V||N||(V=!0,ot(ce))},r.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<K?Math.floor(1e3/K):5},r.unstable_getCurrentPriorityLevel=function(){return E},r.unstable_getFirstCallbackNode=function(){return t(f)},r.unstable_next=function(K){switch(E){case 1:case 2:case 3:var se=3;break;default:se=E}var R=E;E=se;try{return K()}finally{E=R}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(K,se){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var R=E;E=K;try{return se()}finally{E=R}},r.unstable_scheduleCallback=function(K,se,R){var H=r.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?H+R:H):R=H,K){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=R+ue,K={id:y++,callback:se,priorityLevel:K,startTime:R,expirationTime:ue,sortIndex:-1},R>H?(K.sortIndex=R,e(m,K),t(f)===null&&K===t(m)&&(U?(te(S),S=-1):U=!0,pe(le,R-H))):(K.sortIndex=ue,e(f,K),V||N||(V=!0,ot(ce))),K},r.unstable_shouldYield=M,r.unstable_wrapCallback=function(K){var se=E;return function(){var R=E;E=se;try{return K.apply(this,arguments)}finally{E=R}}}}(Ym)),Ym}var HE;function FM(){return HE||(HE=1,Jm.exports=LM()),Jm.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var KE;function UM(){if(KE)return Rn;KE=1;var r=Ug(),e=FM();function t(i){for(var o="https://reactjs.org/docs/error-decoder.html?invariant="+i,l=1;l<arguments.length;l++)o+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+i+"; visit "+o+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var n=new Set,s={};function a(i,o){u(i,o),u(i+"Capture",o)}function u(i,o){for(s[i]=o,i=0;i<o.length;i++)n.add(o[i])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,y={},w={};function E(i){return f.call(w,i)?!0:f.call(y,i)?!1:m.test(i)?w[i]=!0:(y[i]=!0,!1)}function N(i,o,l,d){if(l!==null&&l.type===0)return!1;switch(typeof o){case"function":case"symbol":return!0;case"boolean":return d?!1:l!==null?!l.acceptsBooleans:(i=i.toLowerCase().slice(0,5),i!=="data-"&&i!=="aria-");default:return!1}}function V(i,o,l,d){if(o===null||typeof o>"u"||N(i,o,l,d))return!0;if(d)return!1;if(l!==null)switch(l.type){case 3:return!o;case 4:return o===!1;case 5:return isNaN(o);case 6:return isNaN(o)||1>o}return!1}function U(i,o,l,d,p,_,I){this.acceptsBooleans=o===2||o===3||o===4,this.attributeName=d,this.attributeNamespace=p,this.mustUseProperty=l,this.propertyName=i,this.type=o,this.sanitizeURL=_,this.removeEmptyString=I}var L={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(i){L[i]=new U(i,0,!1,i,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(i){var o=i[0];L[o]=new U(o,1,!1,i[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(i){L[i]=new U(i,2,!1,i.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(i){L[i]=new U(i,2,!1,i,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(i){L[i]=new U(i,3,!1,i.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(i){L[i]=new U(i,3,!0,i,null,!1,!1)}),["capture","download"].forEach(function(i){L[i]=new U(i,4,!1,i,null,!1,!1)}),["cols","rows","size","span"].forEach(function(i){L[i]=new U(i,6,!1,i,null,!1,!1)}),["rowSpan","start"].forEach(function(i){L[i]=new U(i,5,!1,i.toLowerCase(),null,!1,!1)});var te=/[\-:]([a-z])/g;function Q(i){return i[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(i){var o=i.replace(te,Q);L[o]=new U(o,1,!1,i,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(i){var o=i.replace(te,Q);L[o]=new U(o,1,!1,i,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(i){var o=i.replace(te,Q);L[o]=new U(o,1,!1,i,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(i){L[i]=new U(i,1,!1,i.toLowerCase(),null,!1,!1)}),L.xlinkHref=new U("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(i){L[i]=new U(i,1,!1,i.toLowerCase(),null,!0,!0)});function Y(i,o,l,d){var p=L.hasOwnProperty(o)?L[o]:null;(p!==null?p.type!==0:d||!(2<o.length)||o[0]!=="o"&&o[0]!=="O"||o[1]!=="n"&&o[1]!=="N")&&(V(o,l,p,d)&&(l=null),d||p===null?E(o)&&(l===null?i.removeAttribute(o):i.setAttribute(o,""+l)):p.mustUseProperty?i[p.propertyName]=l===null?p.type===3?!1:"":l:(o=p.attributeName,d=p.attributeNamespace,l===null?i.removeAttribute(o):(p=p.type,l=p===3||p===4&&l===!0?"":""+l,d?i.setAttributeNS(d,o,l):i.setAttribute(o,l))))}var le=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ce=Symbol.for("react.element"),ye=Symbol.for("react.portal"),D=Symbol.for("react.fragment"),S=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),x=Symbol.for("react.provider"),M=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),C=Symbol.for("react.suspense"),nt=Symbol.for("react.suspense_list"),Me=Symbol.for("react.memo"),ot=Symbol.for("react.lazy"),pe=Symbol.for("react.offscreen"),K=Symbol.iterator;function se(i){return i===null||typeof i!="object"?null:(i=K&&i[K]||i["@@iterator"],typeof i=="function"?i:null)}var R=Object.assign,H;function ue(i){if(H===void 0)try{throw Error()}catch(l){var o=l.stack.trim().match(/\n( *(at )?)/);H=o&&o[1]||""}return`
`+H+i}var Ee=!1;function ke(i,o){if(!i||Ee)return"";Ee=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(o)if(o=function(){throw Error()},Object.defineProperty(o.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(o,[])}catch($){var d=$}Reflect.construct(i,[],o)}else{try{o.call()}catch($){d=$}i.call(o.prototype)}else{try{throw Error()}catch($){d=$}i()}}catch($){if($&&d&&typeof $.stack=="string"){for(var p=$.stack.split(`
`),_=d.stack.split(`
`),I=p.length-1,P=_.length-1;1<=I&&0<=P&&p[I]!==_[P];)P--;for(;1<=I&&0<=P;I--,P--)if(p[I]!==_[P]){if(I!==1||P!==1)do if(I--,P--,0>P||p[I]!==_[P]){var b=`
`+p[I].replace(" at new "," at ");return i.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",i.displayName)),b}while(1<=I&&0<=P);break}}}finally{Ee=!1,Error.prepareStackTrace=l}return(i=i?i.displayName||i.name:"")?ue(i):""}function Le(i){switch(i.tag){case 5:return ue(i.type);case 16:return ue("Lazy");case 13:return ue("Suspense");case 19:return ue("SuspenseList");case 0:case 2:case 15:return i=ke(i.type,!1),i;case 11:return i=ke(i.type.render,!1),i;case 1:return i=ke(i.type,!0),i;default:return""}}function xe(i){if(i==null)return null;if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i;switch(i){case D:return"Fragment";case ye:return"Portal";case k:return"Profiler";case S:return"StrictMode";case C:return"Suspense";case nt:return"SuspenseList"}if(typeof i=="object")switch(i.$$typeof){case M:return(i.displayName||"Context")+".Consumer";case x:return(i._context.displayName||"Context")+".Provider";case F:var o=i.render;return i=i.displayName,i||(i=o.displayName||o.name||"",i=i!==""?"ForwardRef("+i+")":"ForwardRef"),i;case Me:return o=i.displayName||null,o!==null?o:xe(i.type)||"Memo";case ot:o=i._payload,i=i._init;try{return xe(i(o))}catch{}}return null}function Fe(i){var o=i.type;switch(i.tag){case 24:return"Cache";case 9:return(o.displayName||"Context")+".Consumer";case 10:return(o._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return i=o.render,i=i.displayName||i.name||"",o.displayName||(i!==""?"ForwardRef("+i+")":"ForwardRef");case 7:return"Fragment";case 5:return o;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xe(o);case 8:return o===S?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof o=="function")return o.displayName||o.name||null;if(typeof o=="string")return o}return null}function Ue(i){switch(typeof i){case"boolean":case"number":case"string":case"undefined":return i;case"object":return i;default:return""}}function Ut(i){var o=i.type;return(i=i.nodeName)&&i.toLowerCase()==="input"&&(o==="checkbox"||o==="radio")}function xi(i){var o=Ut(i)?"checked":"value",l=Object.getOwnPropertyDescriptor(i.constructor.prototype,o),d=""+i[o];if(!i.hasOwnProperty(o)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var p=l.get,_=l.set;return Object.defineProperty(i,o,{configurable:!0,get:function(){return p.call(this)},set:function(I){d=""+I,_.call(this,I)}}),Object.defineProperty(i,o,{enumerable:l.enumerable}),{getValue:function(){return d},setValue:function(I){d=""+I},stopTracking:function(){i._valueTracker=null,delete i[o]}}}}function ir(i){i._valueTracker||(i._valueTracker=xi(i))}function at(i){if(!i)return!1;var o=i._valueTracker;if(!o)return!0;var l=o.getValue(),d="";return i&&(d=Ut(i)?i.checked?"true":"false":i.value),i=d,i!==l?(o.setValue(i),!0):!1}function bi(i){if(i=i||(typeof document<"u"?document:void 0),typeof i>"u")return null;try{return i.activeElement||i.body}catch{return i.body}}function Ls(i,o){var l=o.checked;return R({},o,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??i._wrapperState.initialChecked})}function Go(i,o){var l=o.defaultValue==null?"":o.defaultValue,d=o.checked!=null?o.checked:o.defaultChecked;l=Ue(o.value!=null?o.value:l),i._wrapperState={initialChecked:d,initialValue:l,controlled:o.type==="checkbox"||o.type==="radio"?o.checked!=null:o.value!=null}}function Ul(i,o){o=o.checked,o!=null&&Y(i,"checked",o,!1)}function jl(i,o){Ul(i,o);var l=Ue(o.value),d=o.type;if(l!=null)d==="number"?(l===0&&i.value===""||i.value!=l)&&(i.value=""+l):i.value!==""+l&&(i.value=""+l);else if(d==="submit"||d==="reset"){i.removeAttribute("value");return}o.hasOwnProperty("value")?Ho(i,o.type,l):o.hasOwnProperty("defaultValue")&&Ho(i,o.type,Ue(o.defaultValue)),o.checked==null&&o.defaultChecked!=null&&(i.defaultChecked=!!o.defaultChecked)}function ih(i,o,l){if(o.hasOwnProperty("value")||o.hasOwnProperty("defaultValue")){var d=o.type;if(!(d!=="submit"&&d!=="reset"||o.value!==void 0&&o.value!==null))return;o=""+i._wrapperState.initialValue,l||o===i.value||(i.value=o),i.defaultValue=o}l=i.name,l!==""&&(i.name=""),i.defaultChecked=!!i._wrapperState.initialChecked,l!==""&&(i.name=l)}function Ho(i,o,l){(o!=="number"||bi(i.ownerDocument)!==i)&&(l==null?i.defaultValue=""+i._wrapperState.initialValue:i.defaultValue!==""+l&&(i.defaultValue=""+l))}var ei=Array.isArray;function ti(i,o,l,d){if(i=i.options,o){o={};for(var p=0;p<l.length;p++)o["$"+l[p]]=!0;for(l=0;l<i.length;l++)p=o.hasOwnProperty("$"+i[l].value),i[l].selected!==p&&(i[l].selected=p),p&&d&&(i[l].defaultSelected=!0)}else{for(l=""+Ue(l),o=null,p=0;p<i.length;p++){if(i[p].value===l){i[p].selected=!0,d&&(i[p].defaultSelected=!0);return}o!==null||i[p].disabled||(o=i[p])}o!==null&&(o.selected=!0)}}function Bl(i,o){if(o.dangerouslySetInnerHTML!=null)throw Error(t(91));return R({},o,{value:void 0,defaultValue:void 0,children:""+i._wrapperState.initialValue})}function Ko(i,o){var l=o.value;if(l==null){if(l=o.children,o=o.defaultValue,l!=null){if(o!=null)throw Error(t(92));if(ei(l)){if(1<l.length)throw Error(t(93));l=l[0]}o=l}o==null&&(o=""),l=o}i._wrapperState={initialValue:Ue(l)}}function Qo(i,o){var l=Ue(o.value),d=Ue(o.defaultValue);l!=null&&(l=""+l,l!==i.value&&(i.value=l),o.defaultValue==null&&i.defaultValue!==l&&(i.defaultValue=l)),d!=null&&(i.defaultValue=""+d)}function zl(i){var o=i.textContent;o===i._wrapperState.initialValue&&o!==""&&o!==null&&(i.value=o)}function bt(i){switch(i){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Dt(i,o){return i==null||i==="http://www.w3.org/1999/xhtml"?bt(o):i==="http://www.w3.org/2000/svg"&&o==="foreignObject"?"http://www.w3.org/1999/xhtml":i}var ni,ql=function(i){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(o,l,d,p){MSApp.execUnsafeLocalFunction(function(){return i(o,l,d,p)})}:i}(function(i,o){if(i.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in i)i.innerHTML=o;else{for(ni=ni||document.createElement("div"),ni.innerHTML="<svg>"+o.valueOf().toString()+"</svg>",o=ni.firstChild;i.firstChild;)i.removeChild(i.firstChild);for(;o.firstChild;)i.appendChild(o.firstChild)}});function Di(i,o){if(o){var l=i.firstChild;if(l&&l===i.lastChild&&l.nodeType===3){l.nodeValue=o;return}}i.textContent=o}var Fs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Us=["Webkit","ms","Moz","O"];Object.keys(Fs).forEach(function(i){Us.forEach(function(o){o=o+i.charAt(0).toUpperCase()+i.substring(1),Fs[o]=Fs[i]})});function $l(i,o,l){return o==null||typeof o=="boolean"||o===""?"":l||typeof o!="number"||o===0||Fs.hasOwnProperty(i)&&Fs[i]?(""+o).trim():o+"px"}function Wl(i,o){i=i.style;for(var l in o)if(o.hasOwnProperty(l)){var d=l.indexOf("--")===0,p=$l(l,o[l],d);l==="float"&&(l="cssFloat"),d?i.setProperty(l,p):i[l]=p}}var Gl=R({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hl(i,o){if(o){if(Gl[i]&&(o.children!=null||o.dangerouslySetInnerHTML!=null))throw Error(t(137,i));if(o.dangerouslySetInnerHTML!=null){if(o.children!=null)throw Error(t(60));if(typeof o.dangerouslySetInnerHTML!="object"||!("__html"in o.dangerouslySetInnerHTML))throw Error(t(61))}if(o.style!=null&&typeof o.style!="object")throw Error(t(62))}}function Kl(i,o){if(i.indexOf("-")===-1)return typeof o.is=="string";switch(i){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var js=null;function Jo(i){return i=i.target||i.srcElement||window,i.correspondingUseElement&&(i=i.correspondingUseElement),i.nodeType===3?i.parentNode:i}var Yo=null,Wn=null,Pr=null;function Xo(i){if(i=yu(i)){if(typeof Yo!="function")throw Error(t(280));var o=i.stateNode;o&&(o=Vh(o),Yo(i.stateNode,i.type,o))}}function Rr(i){Wn?Pr?Pr.push(i):Pr=[i]:Wn=i}function Ql(){if(Wn){var i=Wn,o=Pr;if(Pr=Wn=null,Xo(i),o)for(i=0;i<o.length;i++)Xo(o[i])}}function Bs(i,o){return i(o)}function Jl(){}var ri=!1;function Yl(i,o,l){if(ri)return i(o,l);ri=!0;try{return Bs(i,o,l)}finally{ri=!1,(Wn!==null||Pr!==null)&&(Jl(),Ql())}}function Et(i,o){var l=i.stateNode;if(l===null)return null;var d=Vh(l);if(d===null)return null;l=d[o];e:switch(o){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(d=!d.disabled)||(i=i.type,d=!(i==="button"||i==="input"||i==="select"||i==="textarea")),i=!d;break e;default:i=!1}if(i)return null;if(l&&typeof l!="function")throw Error(t(231,o,typeof l));return l}var Zo=!1;if(h)try{var sr={};Object.defineProperty(sr,"passive",{get:function(){Zo=!0}}),window.addEventListener("test",sr,sr),window.removeEventListener("test",sr,sr)}catch{Zo=!1}function zs(i,o,l,d,p,_,I,P,b){var $=Array.prototype.slice.call(arguments,3);try{o.apply(l,$)}catch(ee){this.onError(ee)}}var qs=!1,ea=null,or=!1,Xl=null,tp={onError:function(i){qs=!0,ea=i}};function ta(i,o,l,d,p,_,I,P,b){qs=!1,ea=null,zs.apply(tp,arguments)}function sh(i,o,l,d,p,_,I,P,b){if(ta.apply(this,arguments),qs){if(qs){var $=ea;qs=!1,ea=null}else throw Error(t(198));or||(or=!0,Xl=$)}}function ar(i){var o=i,l=i;if(i.alternate)for(;o.return;)o=o.return;else{i=o;do o=i,(o.flags&4098)!==0&&(l=o.return),i=o.return;while(i)}return o.tag===3?l:null}function $s(i){if(i.tag===13){var o=i.memoizedState;if(o===null&&(i=i.alternate,i!==null&&(o=i.memoizedState)),o!==null)return o.dehydrated}return null}function lr(i){if(ar(i)!==i)throw Error(t(188))}function oh(i){var o=i.alternate;if(!o){if(o=ar(i),o===null)throw Error(t(188));return o!==i?null:i}for(var l=i,d=o;;){var p=l.return;if(p===null)break;var _=p.alternate;if(_===null){if(d=p.return,d!==null){l=d;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===l)return lr(p),i;if(_===d)return lr(p),o;_=_.sibling}throw Error(t(188))}if(l.return!==d.return)l=p,d=_;else{for(var I=!1,P=p.child;P;){if(P===l){I=!0,l=p,d=_;break}if(P===d){I=!0,d=p,l=_;break}P=P.sibling}if(!I){for(P=_.child;P;){if(P===l){I=!0,l=_,d=p;break}if(P===d){I=!0,d=_,l=p;break}P=P.sibling}if(!I)throw Error(t(189))}}if(l.alternate!==d)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?i:o}function Zl(i){return i=oh(i),i!==null?na(i):null}function na(i){if(i.tag===5||i.tag===6)return i;for(i=i.child;i!==null;){var o=na(i);if(o!==null)return o;i=i.sibling}return null}var ra=e.unstable_scheduleCallback,eu=e.unstable_cancelCallback,ah=e.unstable_shouldYield,np=e.unstable_requestPaint,Xe=e.unstable_now,lh=e.unstable_getCurrentPriorityLevel,Ws=e.unstable_ImmediatePriority,Vi=e.unstable_UserBlockingPriority,Gn=e.unstable_NormalPriority,tu=e.unstable_LowPriority,uh=e.unstable_IdlePriority,Gs=null,bn=null;function ch(i){if(bn&&typeof bn.onCommitFiberRoot=="function")try{bn.onCommitFiberRoot(Gs,i,void 0,(i.current.flags&128)===128)}catch{}}var hn=Math.clz32?Math.clz32:dh,nu=Math.log,hh=Math.LN2;function dh(i){return i>>>=0,i===0?32:31-(nu(i)/hh|0)|0}var ia=64,sa=4194304;function Oi(i){switch(i&-i){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return i&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return i}}function Hs(i,o){var l=i.pendingLanes;if(l===0)return 0;var d=0,p=i.suspendedLanes,_=i.pingedLanes,I=l&268435455;if(I!==0){var P=I&~p;P!==0?d=Oi(P):(_&=I,_!==0&&(d=Oi(_)))}else I=l&~p,I!==0?d=Oi(I):_!==0&&(d=Oi(_));if(d===0)return 0;if(o!==0&&o!==d&&(o&p)===0&&(p=d&-d,_=o&-o,p>=_||p===16&&(_&4194240)!==0))return o;if((d&4)!==0&&(d|=l&16),o=i.entangledLanes,o!==0)for(i=i.entanglements,o&=d;0<o;)l=31-hn(o),p=1<<l,d|=i[l],o&=~p;return d}function rp(i,o){switch(i){case 1:case 2:case 4:return o+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return o+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ii(i,o){for(var l=i.suspendedLanes,d=i.pingedLanes,p=i.expirationTimes,_=i.pendingLanes;0<_;){var I=31-hn(_),P=1<<I,b=p[I];b===-1?((P&l)===0||(P&d)!==0)&&(p[I]=rp(P,o)):b<=o&&(i.expiredLanes|=P),_&=~P}}function Dn(i){return i=i.pendingLanes&-1073741825,i!==0?i:i&1073741824?1073741824:0}function Ks(){var i=ia;return ia<<=1,(ia&4194240)===0&&(ia=64),i}function Mi(i){for(var o=[],l=0;31>l;l++)o.push(i);return o}function Li(i,o,l){i.pendingLanes|=o,o!==536870912&&(i.suspendedLanes=0,i.pingedLanes=0),i=i.eventTimes,o=31-hn(o),i[o]=l}function Je(i,o){var l=i.pendingLanes&~o;i.pendingLanes=o,i.suspendedLanes=0,i.pingedLanes=0,i.expiredLanes&=o,i.mutableReadLanes&=o,i.entangledLanes&=o,o=i.entanglements;var d=i.eventTimes;for(i=i.expirationTimes;0<l;){var p=31-hn(l),_=1<<p;o[p]=0,d[p]=-1,i[p]=-1,l&=~_}}function Fi(i,o){var l=i.entangledLanes|=o;for(i=i.entanglements;l;){var d=31-hn(l),p=1<<d;p&o|i[d]&o&&(i[d]|=o),l&=~p}}var je=0;function Ui(i){return i&=-i,1<i?4<i?(i&268435455)!==0?16:536870912:4:1}var fh,oa,ph,mh,gh,ru=!1,Cr=[],Ht=null,ur=null,cr=null,ji=new Map,Hn=new Map,kr=[],ip="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _h(i,o){switch(i){case"focusin":case"focusout":Ht=null;break;case"dragenter":case"dragleave":ur=null;break;case"mouseover":case"mouseout":cr=null;break;case"pointerover":case"pointerout":ji.delete(o.pointerId);break;case"gotpointercapture":case"lostpointercapture":Hn.delete(o.pointerId)}}function wn(i,o,l,d,p,_){return i===null||i.nativeEvent!==_?(i={blockedOn:o,domEventName:l,eventSystemFlags:d,nativeEvent:_,targetContainers:[p]},o!==null&&(o=yu(o),o!==null&&oa(o)),i):(i.eventSystemFlags|=d,o=i.targetContainers,p!==null&&o.indexOf(p)===-1&&o.push(p),i)}function sp(i,o,l,d,p){switch(o){case"focusin":return Ht=wn(Ht,i,o,l,d,p),!0;case"dragenter":return ur=wn(ur,i,o,l,d,p),!0;case"mouseover":return cr=wn(cr,i,o,l,d,p),!0;case"pointerover":var _=p.pointerId;return ji.set(_,wn(ji.get(_)||null,i,o,l,d,p)),!0;case"gotpointercapture":return _=p.pointerId,Hn.set(_,wn(Hn.get(_)||null,i,o,l,d,p)),!0}return!1}function yh(i){var o=Zs(i.target);if(o!==null){var l=ar(o);if(l!==null){if(o=l.tag,o===13){if(o=$s(l),o!==null){i.blockedOn=o,gh(i.priority,function(){ph(l)});return}}else if(o===3&&l.stateNode.current.memoizedState.isDehydrated){i.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}i.blockedOn=null}function si(i){if(i.blockedOn!==null)return!1;for(var o=i.targetContainers;0<o.length;){var l=aa(i.domEventName,i.eventSystemFlags,o[0],i.nativeEvent);if(l===null){l=i.nativeEvent;var d=new l.constructor(l.type,l);js=d,l.target.dispatchEvent(d),js=null}else return o=yu(l),o!==null&&oa(o),i.blockedOn=l,!1;o.shift()}return!0}function Qs(i,o,l){si(i)&&l.delete(o)}function vh(){ru=!1,Ht!==null&&si(Ht)&&(Ht=null),ur!==null&&si(ur)&&(ur=null),cr!==null&&si(cr)&&(cr=null),ji.forEach(Qs),Hn.forEach(Qs)}function hr(i,o){i.blockedOn===o&&(i.blockedOn=null,ru||(ru=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,vh)))}function dr(i){function o(p){return hr(p,i)}if(0<Cr.length){hr(Cr[0],i);for(var l=1;l<Cr.length;l++){var d=Cr[l];d.blockedOn===i&&(d.blockedOn=null)}}for(Ht!==null&&hr(Ht,i),ur!==null&&hr(ur,i),cr!==null&&hr(cr,i),ji.forEach(o),Hn.forEach(o),l=0;l<kr.length;l++)d=kr[l],d.blockedOn===i&&(d.blockedOn=null);for(;0<kr.length&&(l=kr[0],l.blockedOn===null);)yh(l),l.blockedOn===null&&kr.shift()}var oi=le.ReactCurrentBatchConfig,Bi=!0;function lt(i,o,l,d){var p=je,_=oi.transition;oi.transition=null;try{je=1,iu(i,o,l,d)}finally{je=p,oi.transition=_}}function op(i,o,l,d){var p=je,_=oi.transition;oi.transition=null;try{je=4,iu(i,o,l,d)}finally{je=p,oi.transition=_}}function iu(i,o,l,d){if(Bi){var p=aa(i,o,l,d);if(p===null)_p(i,o,d,Js,l),_h(i,d);else if(sp(p,i,o,l,d))d.stopPropagation();else if(_h(i,d),o&4&&-1<ip.indexOf(i)){for(;p!==null;){var _=yu(p);if(_!==null&&fh(_),_=aa(i,o,l,d),_===null&&_p(i,o,d,Js,l),_===p)break;p=_}p!==null&&d.stopPropagation()}else _p(i,o,d,null,l)}}var Js=null;function aa(i,o,l,d){if(Js=null,i=Jo(d),i=Zs(i),i!==null)if(o=ar(i),o===null)i=null;else if(l=o.tag,l===13){if(i=$s(o),i!==null)return i;i=null}else if(l===3){if(o.stateNode.current.memoizedState.isDehydrated)return o.tag===3?o.stateNode.containerInfo:null;i=null}else o!==i&&(i=null);return Js=i,null}function su(i){switch(i){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(lh()){case Ws:return 1;case Vi:return 4;case Gn:case tu:return 16;case uh:return 536870912;default:return 16}default:return 16}}var Vn=null,la=null,In=null;function ou(){if(In)return In;var i,o=la,l=o.length,d,p="value"in Vn?Vn.value:Vn.textContent,_=p.length;for(i=0;i<l&&o[i]===p[i];i++);var I=l-i;for(d=1;d<=I&&o[l-d]===p[_-d];d++);return In=p.slice(i,1<d?1-d:void 0)}function ua(i){var o=i.keyCode;return"charCode"in i?(i=i.charCode,i===0&&o===13&&(i=13)):i=o,i===10&&(i=13),32<=i||i===13?i:0}function Nr(){return!0}function au(){return!1}function Kt(i){function o(l,d,p,_,I){this._reactName=l,this._targetInst=p,this.type=d,this.nativeEvent=_,this.target=I,this.currentTarget=null;for(var P in i)i.hasOwnProperty(P)&&(l=i[P],this[P]=l?l(_):_[P]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Nr:au,this.isPropagationStopped=au,this}return R(o.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Nr)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Nr)},persist:function(){},isPersistent:Nr}),o}var fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(i){return i.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ca=Kt(fr),xr=R({},fr,{view:0,detail:0}),ap=Kt(xr),ha,ai,zi,Ys=R({},xr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:br,button:0,buttons:0,relatedTarget:function(i){return i.relatedTarget===void 0?i.fromElement===i.srcElement?i.toElement:i.fromElement:i.relatedTarget},movementX:function(i){return"movementX"in i?i.movementX:(i!==zi&&(zi&&i.type==="mousemove"?(ha=i.screenX-zi.screenX,ai=i.screenY-zi.screenY):ai=ha=0,zi=i),ha)},movementY:function(i){return"movementY"in i?i.movementY:ai}}),da=Kt(Ys),lu=R({},Ys,{dataTransfer:0}),wh=Kt(lu),fa=R({},xr,{relatedTarget:0}),pa=Kt(fa),Ih=R({},fr,{animationName:0,elapsedTime:0,pseudoElement:0}),li=Kt(Ih),Eh=R({},fr,{clipboardData:function(i){return"clipboardData"in i?i.clipboardData:window.clipboardData}}),Th=Kt(Eh),Sh=R({},fr,{data:0}),uu=Kt(Sh),ma={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ah={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ph(i){var o=this.nativeEvent;return o.getModifierState?o.getModifierState(i):(i=Ah[i])?!!o[i]:!1}function br(){return Ph}var c=R({},xr,{key:function(i){if(i.key){var o=ma[i.key]||i.key;if(o!=="Unidentified")return o}return i.type==="keypress"?(i=ua(i),i===13?"Enter":String.fromCharCode(i)):i.type==="keydown"||i.type==="keyup"?dn[i.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:br,charCode:function(i){return i.type==="keypress"?ua(i):0},keyCode:function(i){return i.type==="keydown"||i.type==="keyup"?i.keyCode:0},which:function(i){return i.type==="keypress"?ua(i):i.type==="keydown"||i.type==="keyup"?i.keyCode:0}}),g=Kt(c),v=R({},Ys,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),T=Kt(v),B=R({},xr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:br}),G=Kt(B),oe=R({},fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),He=Kt(oe),Vt=R({},Ys,{deltaX:function(i){return"deltaX"in i?i.deltaX:"wheelDeltaX"in i?-i.wheelDeltaX:0},deltaY:function(i){return"deltaY"in i?i.deltaY:"wheelDeltaY"in i?-i.wheelDeltaY:"wheelDelta"in i?-i.wheelDelta:0},deltaZ:0,deltaMode:0}),Be=Kt(Vt),jt=[9,13,27,32],Rt=h&&"CompositionEvent"in window,Kn=null;h&&"documentMode"in document&&(Kn=document.documentMode);var On=h&&"TextEvent"in window&&!Kn,Xs=h&&(!Rt||Kn&&8<Kn&&11>=Kn),ga=" ",Ay=!1;function Py(i,o){switch(i){case"keyup":return jt.indexOf(o.keyCode)!==-1;case"keydown":return o.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ry(i){return i=i.detail,typeof i=="object"&&"data"in i?i.data:null}var _a=!1;function dR(i,o){switch(i){case"compositionend":return Ry(o);case"keypress":return o.which!==32?null:(Ay=!0,ga);case"textInput":return i=o.data,i===ga&&Ay?null:i;default:return null}}function fR(i,o){if(_a)return i==="compositionend"||!Rt&&Py(i,o)?(i=ou(),In=la=Vn=null,_a=!1,i):null;switch(i){case"paste":return null;case"keypress":if(!(o.ctrlKey||o.altKey||o.metaKey)||o.ctrlKey&&o.altKey){if(o.char&&1<o.char.length)return o.char;if(o.which)return String.fromCharCode(o.which)}return null;case"compositionend":return Xs&&o.locale!=="ko"?null:o.data;default:return null}}var pR={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cy(i){var o=i&&i.nodeName&&i.nodeName.toLowerCase();return o==="input"?!!pR[i.type]:o==="textarea"}function ky(i,o,l,d){Rr(d),o=xh(o,"onChange"),0<o.length&&(l=new ca("onChange","change",null,l,d),i.push({event:l,listeners:o}))}var cu=null,hu=null;function mR(i){Hy(i,0)}function Rh(i){var o=Ea(i);if(at(o))return i}function gR(i,o){if(i==="change")return o}var Ny=!1;if(h){var lp;if(h){var up="oninput"in document;if(!up){var xy=document.createElement("div");xy.setAttribute("oninput","return;"),up=typeof xy.oninput=="function"}lp=up}else lp=!1;Ny=lp&&(!document.documentMode||9<document.documentMode)}function by(){cu&&(cu.detachEvent("onpropertychange",Dy),hu=cu=null)}function Dy(i){if(i.propertyName==="value"&&Rh(hu)){var o=[];ky(o,hu,i,Jo(i)),Yl(mR,o)}}function _R(i,o,l){i==="focusin"?(by(),cu=o,hu=l,cu.attachEvent("onpropertychange",Dy)):i==="focusout"&&by()}function yR(i){if(i==="selectionchange"||i==="keyup"||i==="keydown")return Rh(hu)}function vR(i,o){if(i==="click")return Rh(o)}function wR(i,o){if(i==="input"||i==="change")return Rh(o)}function IR(i,o){return i===o&&(i!==0||1/i===1/o)||i!==i&&o!==o}var pr=typeof Object.is=="function"?Object.is:IR;function du(i,o){if(pr(i,o))return!0;if(typeof i!="object"||i===null||typeof o!="object"||o===null)return!1;var l=Object.keys(i),d=Object.keys(o);if(l.length!==d.length)return!1;for(d=0;d<l.length;d++){var p=l[d];if(!f.call(o,p)||!pr(i[p],o[p]))return!1}return!0}function Vy(i){for(;i&&i.firstChild;)i=i.firstChild;return i}function Oy(i,o){var l=Vy(i);i=0;for(var d;l;){if(l.nodeType===3){if(d=i+l.textContent.length,i<=o&&d>=o)return{node:l,offset:o-i};i=d}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Vy(l)}}function My(i,o){return i&&o?i===o?!0:i&&i.nodeType===3?!1:o&&o.nodeType===3?My(i,o.parentNode):"contains"in i?i.contains(o):i.compareDocumentPosition?!!(i.compareDocumentPosition(o)&16):!1:!1}function Ly(){for(var i=window,o=bi();o instanceof i.HTMLIFrameElement;){try{var l=typeof o.contentWindow.location.href=="string"}catch{l=!1}if(l)i=o.contentWindow;else break;o=bi(i.document)}return o}function cp(i){var o=i&&i.nodeName&&i.nodeName.toLowerCase();return o&&(o==="input"&&(i.type==="text"||i.type==="search"||i.type==="tel"||i.type==="url"||i.type==="password")||o==="textarea"||i.contentEditable==="true")}function ER(i){var o=Ly(),l=i.focusedElem,d=i.selectionRange;if(o!==l&&l&&l.ownerDocument&&My(l.ownerDocument.documentElement,l)){if(d!==null&&cp(l)){if(o=d.start,i=d.end,i===void 0&&(i=o),"selectionStart"in l)l.selectionStart=o,l.selectionEnd=Math.min(i,l.value.length);else if(i=(o=l.ownerDocument||document)&&o.defaultView||window,i.getSelection){i=i.getSelection();var p=l.textContent.length,_=Math.min(d.start,p);d=d.end===void 0?_:Math.min(d.end,p),!i.extend&&_>d&&(p=d,d=_,_=p),p=Oy(l,_);var I=Oy(l,d);p&&I&&(i.rangeCount!==1||i.anchorNode!==p.node||i.anchorOffset!==p.offset||i.focusNode!==I.node||i.focusOffset!==I.offset)&&(o=o.createRange(),o.setStart(p.node,p.offset),i.removeAllRanges(),_>d?(i.addRange(o),i.extend(I.node,I.offset)):(o.setEnd(I.node,I.offset),i.addRange(o)))}}for(o=[],i=l;i=i.parentNode;)i.nodeType===1&&o.push({element:i,left:i.scrollLeft,top:i.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<o.length;l++)i=o[l],i.element.scrollLeft=i.left,i.element.scrollTop=i.top}}var TR=h&&"documentMode"in document&&11>=document.documentMode,ya=null,hp=null,fu=null,dp=!1;function Fy(i,o,l){var d=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;dp||ya==null||ya!==bi(d)||(d=ya,"selectionStart"in d&&cp(d)?d={start:d.selectionStart,end:d.selectionEnd}:(d=(d.ownerDocument&&d.ownerDocument.defaultView||window).getSelection(),d={anchorNode:d.anchorNode,anchorOffset:d.anchorOffset,focusNode:d.focusNode,focusOffset:d.focusOffset}),fu&&du(fu,d)||(fu=d,d=xh(hp,"onSelect"),0<d.length&&(o=new ca("onSelect","select",null,o,l),i.push({event:o,listeners:d}),o.target=ya)))}function Ch(i,o){var l={};return l[i.toLowerCase()]=o.toLowerCase(),l["Webkit"+i]="webkit"+o,l["Moz"+i]="moz"+o,l}var va={animationend:Ch("Animation","AnimationEnd"),animationiteration:Ch("Animation","AnimationIteration"),animationstart:Ch("Animation","AnimationStart"),transitionend:Ch("Transition","TransitionEnd")},fp={},Uy={};h&&(Uy=document.createElement("div").style,"AnimationEvent"in window||(delete va.animationend.animation,delete va.animationiteration.animation,delete va.animationstart.animation),"TransitionEvent"in window||delete va.transitionend.transition);function kh(i){if(fp[i])return fp[i];if(!va[i])return i;var o=va[i],l;for(l in o)if(o.hasOwnProperty(l)&&l in Uy)return fp[i]=o[l];return i}var jy=kh("animationend"),By=kh("animationiteration"),zy=kh("animationstart"),qy=kh("transitionend"),$y=new Map,Wy="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qi(i,o){$y.set(i,o),a(o,[i])}for(var pp=0;pp<Wy.length;pp++){var mp=Wy[pp],SR=mp.toLowerCase(),AR=mp[0].toUpperCase()+mp.slice(1);qi(SR,"on"+AR)}qi(jy,"onAnimationEnd"),qi(By,"onAnimationIteration"),qi(zy,"onAnimationStart"),qi("dblclick","onDoubleClick"),qi("focusin","onFocus"),qi("focusout","onBlur"),qi(qy,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),a("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),a("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),a("onBeforeInput",["compositionend","keypress","textInput","paste"]),a("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),a("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pu="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),PR=new Set("cancel close invalid load scroll toggle".split(" ").concat(pu));function Gy(i,o,l){var d=i.type||"unknown-event";i.currentTarget=l,sh(d,o,void 0,i),i.currentTarget=null}function Hy(i,o){o=(o&4)!==0;for(var l=0;l<i.length;l++){var d=i[l],p=d.event;d=d.listeners;e:{var _=void 0;if(o)for(var I=d.length-1;0<=I;I--){var P=d[I],b=P.instance,$=P.currentTarget;if(P=P.listener,b!==_&&p.isPropagationStopped())break e;Gy(p,P,$),_=b}else for(I=0;I<d.length;I++){if(P=d[I],b=P.instance,$=P.currentTarget,P=P.listener,b!==_&&p.isPropagationStopped())break e;Gy(p,P,$),_=b}}}if(or)throw i=Xl,or=!1,Xl=null,i}function rt(i,o){var l=o[Tp];l===void 0&&(l=o[Tp]=new Set);var d=i+"__bubble";l.has(d)||(Ky(o,i,2,!1),l.add(d))}function gp(i,o,l){var d=0;o&&(d|=4),Ky(l,i,d,o)}var Nh="_reactListening"+Math.random().toString(36).slice(2);function mu(i){if(!i[Nh]){i[Nh]=!0,n.forEach(function(l){l!=="selectionchange"&&(PR.has(l)||gp(l,!1,i),gp(l,!0,i))});var o=i.nodeType===9?i:i.ownerDocument;o===null||o[Nh]||(o[Nh]=!0,gp("selectionchange",!1,o))}}function Ky(i,o,l,d){switch(su(o)){case 1:var p=lt;break;case 4:p=op;break;default:p=iu}l=p.bind(null,o,l,i),p=void 0,!Zo||o!=="touchstart"&&o!=="touchmove"&&o!=="wheel"||(p=!0),d?p!==void 0?i.addEventListener(o,l,{capture:!0,passive:p}):i.addEventListener(o,l,!0):p!==void 0?i.addEventListener(o,l,{passive:p}):i.addEventListener(o,l,!1)}function _p(i,o,l,d,p){var _=d;if((o&1)===0&&(o&2)===0&&d!==null)e:for(;;){if(d===null)return;var I=d.tag;if(I===3||I===4){var P=d.stateNode.containerInfo;if(P===p||P.nodeType===8&&P.parentNode===p)break;if(I===4)for(I=d.return;I!==null;){var b=I.tag;if((b===3||b===4)&&(b=I.stateNode.containerInfo,b===p||b.nodeType===8&&b.parentNode===p))return;I=I.return}for(;P!==null;){if(I=Zs(P),I===null)return;if(b=I.tag,b===5||b===6){d=_=I;continue e}P=P.parentNode}}d=d.return}Yl(function(){var $=_,ee=Jo(l),re=[];e:{var X=$y.get(i);if(X!==void 0){var fe=ca,ge=i;switch(i){case"keypress":if(ua(l)===0)break e;case"keydown":case"keyup":fe=g;break;case"focusin":ge="focus",fe=pa;break;case"focusout":ge="blur",fe=pa;break;case"beforeblur":case"afterblur":fe=pa;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":fe=da;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":fe=wh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":fe=G;break;case jy:case By:case zy:fe=li;break;case qy:fe=He;break;case"scroll":fe=ap;break;case"wheel":fe=Be;break;case"copy":case"cut":case"paste":fe=Th;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":fe=T}var ve=(o&4)!==0,Tt=!ve&&i==="scroll",z=ve?X!==null?X+"Capture":null:X;ve=[];for(var O=$,q;O!==null;){q=O;var ie=q.stateNode;if(q.tag===5&&ie!==null&&(q=ie,z!==null&&(ie=Et(O,z),ie!=null&&ve.push(gu(O,ie,q)))),Tt)break;O=O.return}0<ve.length&&(X=new fe(X,ge,null,l,ee),re.push({event:X,listeners:ve}))}}if((o&7)===0){e:{if(X=i==="mouseover"||i==="pointerover",fe=i==="mouseout"||i==="pointerout",X&&l!==js&&(ge=l.relatedTarget||l.fromElement)&&(Zs(ge)||ge[ui]))break e;if((fe||X)&&(X=ee.window===ee?ee:(X=ee.ownerDocument)?X.defaultView||X.parentWindow:window,fe?(ge=l.relatedTarget||l.toElement,fe=$,ge=ge?Zs(ge):null,ge!==null&&(Tt=ar(ge),ge!==Tt||ge.tag!==5&&ge.tag!==6)&&(ge=null)):(fe=null,ge=$),fe!==ge)){if(ve=da,ie="onMouseLeave",z="onMouseEnter",O="mouse",(i==="pointerout"||i==="pointerover")&&(ve=T,ie="onPointerLeave",z="onPointerEnter",O="pointer"),Tt=fe==null?X:Ea(fe),q=ge==null?X:Ea(ge),X=new ve(ie,O+"leave",fe,l,ee),X.target=Tt,X.relatedTarget=q,ie=null,Zs(ee)===$&&(ve=new ve(z,O+"enter",ge,l,ee),ve.target=q,ve.relatedTarget=Tt,ie=ve),Tt=ie,fe&&ge)t:{for(ve=fe,z=ge,O=0,q=ve;q;q=wa(q))O++;for(q=0,ie=z;ie;ie=wa(ie))q++;for(;0<O-q;)ve=wa(ve),O--;for(;0<q-O;)z=wa(z),q--;for(;O--;){if(ve===z||z!==null&&ve===z.alternate)break t;ve=wa(ve),z=wa(z)}ve=null}else ve=null;fe!==null&&Qy(re,X,fe,ve,!1),ge!==null&&Tt!==null&&Qy(re,Tt,ge,ve,!0)}}e:{if(X=$?Ea($):window,fe=X.nodeName&&X.nodeName.toLowerCase(),fe==="select"||fe==="input"&&X.type==="file")var we=gR;else if(Cy(X))if(Ny)we=wR;else{we=yR;var Te=_R}else(fe=X.nodeName)&&fe.toLowerCase()==="input"&&(X.type==="checkbox"||X.type==="radio")&&(we=vR);if(we&&(we=we(i,$))){ky(re,we,l,ee);break e}Te&&Te(i,X,$),i==="focusout"&&(Te=X._wrapperState)&&Te.controlled&&X.type==="number"&&Ho(X,"number",X.value)}switch(Te=$?Ea($):window,i){case"focusin":(Cy(Te)||Te.contentEditable==="true")&&(ya=Te,hp=$,fu=null);break;case"focusout":fu=hp=ya=null;break;case"mousedown":dp=!0;break;case"contextmenu":case"mouseup":case"dragend":dp=!1,Fy(re,l,ee);break;case"selectionchange":if(TR)break;case"keydown":case"keyup":Fy(re,l,ee)}var Se;if(Rt)e:{switch(i){case"compositionstart":var Pe="onCompositionStart";break e;case"compositionend":Pe="onCompositionEnd";break e;case"compositionupdate":Pe="onCompositionUpdate";break e}Pe=void 0}else _a?Py(i,l)&&(Pe="onCompositionEnd"):i==="keydown"&&l.keyCode===229&&(Pe="onCompositionStart");Pe&&(Xs&&l.locale!=="ko"&&(_a||Pe!=="onCompositionStart"?Pe==="onCompositionEnd"&&_a&&(Se=ou()):(Vn=ee,la="value"in Vn?Vn.value:Vn.textContent,_a=!0)),Te=xh($,Pe),0<Te.length&&(Pe=new uu(Pe,i,null,l,ee),re.push({event:Pe,listeners:Te}),Se?Pe.data=Se:(Se=Ry(l),Se!==null&&(Pe.data=Se)))),(Se=On?dR(i,l):fR(i,l))&&($=xh($,"onBeforeInput"),0<$.length&&(ee=new uu("onBeforeInput","beforeinput",null,l,ee),re.push({event:ee,listeners:$}),ee.data=Se))}Hy(re,o)})}function gu(i,o,l){return{instance:i,listener:o,currentTarget:l}}function xh(i,o){for(var l=o+"Capture",d=[];i!==null;){var p=i,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=Et(i,l),_!=null&&d.unshift(gu(i,_,p)),_=Et(i,o),_!=null&&d.push(gu(i,_,p))),i=i.return}return d}function wa(i){if(i===null)return null;do i=i.return;while(i&&i.tag!==5);return i||null}function Qy(i,o,l,d,p){for(var _=o._reactName,I=[];l!==null&&l!==d;){var P=l,b=P.alternate,$=P.stateNode;if(b!==null&&b===d)break;P.tag===5&&$!==null&&(P=$,p?(b=Et(l,_),b!=null&&I.unshift(gu(l,b,P))):p||(b=Et(l,_),b!=null&&I.push(gu(l,b,P)))),l=l.return}I.length!==0&&i.push({event:o,listeners:I})}var RR=/\r\n?/g,CR=/\u0000|\uFFFD/g;function Jy(i){return(typeof i=="string"?i:""+i).replace(RR,`
`).replace(CR,"")}function bh(i,o,l){if(o=Jy(o),Jy(i)!==o&&l)throw Error(t(425))}function Dh(){}var yp=null,vp=null;function wp(i,o){return i==="textarea"||i==="noscript"||typeof o.children=="string"||typeof o.children=="number"||typeof o.dangerouslySetInnerHTML=="object"&&o.dangerouslySetInnerHTML!==null&&o.dangerouslySetInnerHTML.__html!=null}var Ip=typeof setTimeout=="function"?setTimeout:void 0,kR=typeof clearTimeout=="function"?clearTimeout:void 0,Yy=typeof Promise=="function"?Promise:void 0,NR=typeof queueMicrotask=="function"?queueMicrotask:typeof Yy<"u"?function(i){return Yy.resolve(null).then(i).catch(xR)}:Ip;function xR(i){setTimeout(function(){throw i})}function Ep(i,o){var l=o,d=0;do{var p=l.nextSibling;if(i.removeChild(l),p&&p.nodeType===8)if(l=p.data,l==="/$"){if(d===0){i.removeChild(p),dr(o);return}d--}else l!=="$"&&l!=="$?"&&l!=="$!"||d++;l=p}while(l);dr(o)}function $i(i){for(;i!=null;i=i.nextSibling){var o=i.nodeType;if(o===1||o===3)break;if(o===8){if(o=i.data,o==="$"||o==="$!"||o==="$?")break;if(o==="/$")return null}}return i}function Xy(i){i=i.previousSibling;for(var o=0;i;){if(i.nodeType===8){var l=i.data;if(l==="$"||l==="$!"||l==="$?"){if(o===0)return i;o--}else l==="/$"&&o++}i=i.previousSibling}return null}var Ia=Math.random().toString(36).slice(2),Dr="__reactFiber$"+Ia,_u="__reactProps$"+Ia,ui="__reactContainer$"+Ia,Tp="__reactEvents$"+Ia,bR="__reactListeners$"+Ia,DR="__reactHandles$"+Ia;function Zs(i){var o=i[Dr];if(o)return o;for(var l=i.parentNode;l;){if(o=l[ui]||l[Dr]){if(l=o.alternate,o.child!==null||l!==null&&l.child!==null)for(i=Xy(i);i!==null;){if(l=i[Dr])return l;i=Xy(i)}return o}i=l,l=i.parentNode}return null}function yu(i){return i=i[Dr]||i[ui],!i||i.tag!==5&&i.tag!==6&&i.tag!==13&&i.tag!==3?null:i}function Ea(i){if(i.tag===5||i.tag===6)return i.stateNode;throw Error(t(33))}function Vh(i){return i[_u]||null}var Sp=[],Ta=-1;function Wi(i){return{current:i}}function it(i){0>Ta||(i.current=Sp[Ta],Sp[Ta]=null,Ta--)}function Ze(i,o){Ta++,Sp[Ta]=i.current,i.current=o}var Gi={},tn=Wi(Gi),En=Wi(!1),eo=Gi;function Sa(i,o){var l=i.type.contextTypes;if(!l)return Gi;var d=i.stateNode;if(d&&d.__reactInternalMemoizedUnmaskedChildContext===o)return d.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in l)p[_]=o[_];return d&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=o,i.__reactInternalMemoizedMaskedChildContext=p),p}function Tn(i){return i=i.childContextTypes,i!=null}function Oh(){it(En),it(tn)}function Zy(i,o,l){if(tn.current!==Gi)throw Error(t(168));Ze(tn,o),Ze(En,l)}function ev(i,o,l){var d=i.stateNode;if(o=o.childContextTypes,typeof d.getChildContext!="function")return l;d=d.getChildContext();for(var p in d)if(!(p in o))throw Error(t(108,Fe(i)||"Unknown",p));return R({},l,d)}function Mh(i){return i=(i=i.stateNode)&&i.__reactInternalMemoizedMergedChildContext||Gi,eo=tn.current,Ze(tn,i),Ze(En,En.current),!0}function tv(i,o,l){var d=i.stateNode;if(!d)throw Error(t(169));l?(i=ev(i,o,eo),d.__reactInternalMemoizedMergedChildContext=i,it(En),it(tn),Ze(tn,i)):it(En),Ze(En,l)}var ci=null,Lh=!1,Ap=!1;function nv(i){ci===null?ci=[i]:ci.push(i)}function VR(i){Lh=!0,nv(i)}function Hi(){if(!Ap&&ci!==null){Ap=!0;var i=0,o=je;try{var l=ci;for(je=1;i<l.length;i++){var d=l[i];do d=d(!0);while(d!==null)}ci=null,Lh=!1}catch(p){throw ci!==null&&(ci=ci.slice(i+1)),ra(Ws,Hi),p}finally{je=o,Ap=!1}}return null}var Aa=[],Pa=0,Fh=null,Uh=0,Qn=[],Jn=0,to=null,hi=1,di="";function no(i,o){Aa[Pa++]=Uh,Aa[Pa++]=Fh,Fh=i,Uh=o}function rv(i,o,l){Qn[Jn++]=hi,Qn[Jn++]=di,Qn[Jn++]=to,to=i;var d=hi;i=di;var p=32-hn(d)-1;d&=~(1<<p),l+=1;var _=32-hn(o)+p;if(30<_){var I=p-p%5;_=(d&(1<<I)-1).toString(32),d>>=I,p-=I,hi=1<<32-hn(o)+p|l<<p|d,di=_+i}else hi=1<<_|l<<p|d,di=i}function Pp(i){i.return!==null&&(no(i,1),rv(i,1,0))}function Rp(i){for(;i===Fh;)Fh=Aa[--Pa],Aa[Pa]=null,Uh=Aa[--Pa],Aa[Pa]=null;for(;i===to;)to=Qn[--Jn],Qn[Jn]=null,di=Qn[--Jn],Qn[Jn]=null,hi=Qn[--Jn],Qn[Jn]=null}var Mn=null,Ln=null,ut=!1,mr=null;function iv(i,o){var l=er(5,null,null,0);l.elementType="DELETED",l.stateNode=o,l.return=i,o=i.deletions,o===null?(i.deletions=[l],i.flags|=16):o.push(l)}function sv(i,o){switch(i.tag){case 5:var l=i.type;return o=o.nodeType!==1||l.toLowerCase()!==o.nodeName.toLowerCase()?null:o,o!==null?(i.stateNode=o,Mn=i,Ln=$i(o.firstChild),!0):!1;case 6:return o=i.pendingProps===""||o.nodeType!==3?null:o,o!==null?(i.stateNode=o,Mn=i,Ln=null,!0):!1;case 13:return o=o.nodeType!==8?null:o,o!==null?(l=to!==null?{id:hi,overflow:di}:null,i.memoizedState={dehydrated:o,treeContext:l,retryLane:1073741824},l=er(18,null,null,0),l.stateNode=o,l.return=i,i.child=l,Mn=i,Ln=null,!0):!1;default:return!1}}function Cp(i){return(i.mode&1)!==0&&(i.flags&128)===0}function kp(i){if(ut){var o=Ln;if(o){var l=o;if(!sv(i,o)){if(Cp(i))throw Error(t(418));o=$i(l.nextSibling);var d=Mn;o&&sv(i,o)?iv(d,l):(i.flags=i.flags&-4097|2,ut=!1,Mn=i)}}else{if(Cp(i))throw Error(t(418));i.flags=i.flags&-4097|2,ut=!1,Mn=i}}}function ov(i){for(i=i.return;i!==null&&i.tag!==5&&i.tag!==3&&i.tag!==13;)i=i.return;Mn=i}function jh(i){if(i!==Mn)return!1;if(!ut)return ov(i),ut=!0,!1;var o;if((o=i.tag!==3)&&!(o=i.tag!==5)&&(o=i.type,o=o!=="head"&&o!=="body"&&!wp(i.type,i.memoizedProps)),o&&(o=Ln)){if(Cp(i))throw av(),Error(t(418));for(;o;)iv(i,o),o=$i(o.nextSibling)}if(ov(i),i.tag===13){if(i=i.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(t(317));e:{for(i=i.nextSibling,o=0;i;){if(i.nodeType===8){var l=i.data;if(l==="/$"){if(o===0){Ln=$i(i.nextSibling);break e}o--}else l!=="$"&&l!=="$!"&&l!=="$?"||o++}i=i.nextSibling}Ln=null}}else Ln=Mn?$i(i.stateNode.nextSibling):null;return!0}function av(){for(var i=Ln;i;)i=$i(i.nextSibling)}function Ra(){Ln=Mn=null,ut=!1}function Np(i){mr===null?mr=[i]:mr.push(i)}var OR=le.ReactCurrentBatchConfig;function gr(i,o){if(i&&i.defaultProps){o=R({},o),i=i.defaultProps;for(var l in i)o[l]===void 0&&(o[l]=i[l]);return o}return o}var Bh=Wi(null),zh=null,Ca=null,xp=null;function bp(){xp=Ca=zh=null}function Dp(i){var o=Bh.current;it(Bh),i._currentValue=o}function Vp(i,o,l){for(;i!==null;){var d=i.alternate;if((i.childLanes&o)!==o?(i.childLanes|=o,d!==null&&(d.childLanes|=o)):d!==null&&(d.childLanes&o)!==o&&(d.childLanes|=o),i===l)break;i=i.return}}function ka(i,o){zh=i,xp=Ca=null,i=i.dependencies,i!==null&&i.firstContext!==null&&((i.lanes&o)!==0&&(Sn=!0),i.firstContext=null)}function Yn(i){var o=i._currentValue;if(xp!==i)if(i={context:i,memoizedValue:o,next:null},Ca===null){if(zh===null)throw Error(t(308));Ca=i,zh.dependencies={lanes:0,firstContext:i}}else Ca=Ca.next=i;return o}var ro=null;function Op(i){ro===null?ro=[i]:ro.push(i)}function lv(i,o,l,d){var p=o.interleaved;return p===null?(l.next=l,Op(o)):(l.next=p.next,p.next=l),o.interleaved=l,fi(i,d)}function fi(i,o){i.lanes|=o;var l=i.alternate;for(l!==null&&(l.lanes|=o),l=i,i=i.return;i!==null;)i.childLanes|=o,l=i.alternate,l!==null&&(l.childLanes|=o),l=i,i=i.return;return l.tag===3?l.stateNode:null}var Ki=!1;function Mp(i){i.updateQueue={baseState:i.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function uv(i,o){i=i.updateQueue,o.updateQueue===i&&(o.updateQueue={baseState:i.baseState,firstBaseUpdate:i.firstBaseUpdate,lastBaseUpdate:i.lastBaseUpdate,shared:i.shared,effects:i.effects})}function pi(i,o){return{eventTime:i,lane:o,tag:0,payload:null,callback:null,next:null}}function Qi(i,o,l){var d=i.updateQueue;if(d===null)return null;if(d=d.shared,(qe&2)!==0){var p=d.pending;return p===null?o.next=o:(o.next=p.next,p.next=o),d.pending=o,fi(i,l)}return p=d.interleaved,p===null?(o.next=o,Op(d)):(o.next=p.next,p.next=o),d.interleaved=o,fi(i,l)}function qh(i,o,l){if(o=o.updateQueue,o!==null&&(o=o.shared,(l&4194240)!==0)){var d=o.lanes;d&=i.pendingLanes,l|=d,o.lanes=l,Fi(i,l)}}function cv(i,o){var l=i.updateQueue,d=i.alternate;if(d!==null&&(d=d.updateQueue,l===d)){var p=null,_=null;if(l=l.firstBaseUpdate,l!==null){do{var I={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};_===null?p=_=I:_=_.next=I,l=l.next}while(l!==null);_===null?p=_=o:_=_.next=o}else p=_=o;l={baseState:d.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:d.shared,effects:d.effects},i.updateQueue=l;return}i=l.lastBaseUpdate,i===null?l.firstBaseUpdate=o:i.next=o,l.lastBaseUpdate=o}function $h(i,o,l,d){var p=i.updateQueue;Ki=!1;var _=p.firstBaseUpdate,I=p.lastBaseUpdate,P=p.shared.pending;if(P!==null){p.shared.pending=null;var b=P,$=b.next;b.next=null,I===null?_=$:I.next=$,I=b;var ee=i.alternate;ee!==null&&(ee=ee.updateQueue,P=ee.lastBaseUpdate,P!==I&&(P===null?ee.firstBaseUpdate=$:P.next=$,ee.lastBaseUpdate=b))}if(_!==null){var re=p.baseState;I=0,ee=$=b=null,P=_;do{var X=P.lane,fe=P.eventTime;if((d&X)===X){ee!==null&&(ee=ee.next={eventTime:fe,lane:0,tag:P.tag,payload:P.payload,callback:P.callback,next:null});e:{var ge=i,ve=P;switch(X=o,fe=l,ve.tag){case 1:if(ge=ve.payload,typeof ge=="function"){re=ge.call(fe,re,X);break e}re=ge;break e;case 3:ge.flags=ge.flags&-65537|128;case 0:if(ge=ve.payload,X=typeof ge=="function"?ge.call(fe,re,X):ge,X==null)break e;re=R({},re,X);break e;case 2:Ki=!0}}P.callback!==null&&P.lane!==0&&(i.flags|=64,X=p.effects,X===null?p.effects=[P]:X.push(P))}else fe={eventTime:fe,lane:X,tag:P.tag,payload:P.payload,callback:P.callback,next:null},ee===null?($=ee=fe,b=re):ee=ee.next=fe,I|=X;if(P=P.next,P===null){if(P=p.shared.pending,P===null)break;X=P,P=X.next,X.next=null,p.lastBaseUpdate=X,p.shared.pending=null}}while(!0);if(ee===null&&(b=re),p.baseState=b,p.firstBaseUpdate=$,p.lastBaseUpdate=ee,o=p.shared.interleaved,o!==null){p=o;do I|=p.lane,p=p.next;while(p!==o)}else _===null&&(p.shared.lanes=0);oo|=I,i.lanes=I,i.memoizedState=re}}function hv(i,o,l){if(i=o.effects,o.effects=null,i!==null)for(o=0;o<i.length;o++){var d=i[o],p=d.callback;if(p!==null){if(d.callback=null,d=l,typeof p!="function")throw Error(t(191,p));p.call(d)}}}var dv=new r.Component().refs;function Lp(i,o,l,d){o=i.memoizedState,l=l(d,o),l=l==null?o:R({},o,l),i.memoizedState=l,i.lanes===0&&(i.updateQueue.baseState=l)}var Wh={isMounted:function(i){return(i=i._reactInternals)?ar(i)===i:!1},enqueueSetState:function(i,o,l){i=i._reactInternals;var d=pn(),p=Zi(i),_=pi(d,p);_.payload=o,l!=null&&(_.callback=l),o=Qi(i,_,p),o!==null&&(vr(o,i,p,d),qh(o,i,p))},enqueueReplaceState:function(i,o,l){i=i._reactInternals;var d=pn(),p=Zi(i),_=pi(d,p);_.tag=1,_.payload=o,l!=null&&(_.callback=l),o=Qi(i,_,p),o!==null&&(vr(o,i,p,d),qh(o,i,p))},enqueueForceUpdate:function(i,o){i=i._reactInternals;var l=pn(),d=Zi(i),p=pi(l,d);p.tag=2,o!=null&&(p.callback=o),o=Qi(i,p,d),o!==null&&(vr(o,i,d,l),qh(o,i,d))}};function fv(i,o,l,d,p,_,I){return i=i.stateNode,typeof i.shouldComponentUpdate=="function"?i.shouldComponentUpdate(d,_,I):o.prototype&&o.prototype.isPureReactComponent?!du(l,d)||!du(p,_):!0}function pv(i,o,l){var d=!1,p=Gi,_=o.contextType;return typeof _=="object"&&_!==null?_=Yn(_):(p=Tn(o)?eo:tn.current,d=o.contextTypes,_=(d=d!=null)?Sa(i,p):Gi),o=new o(l,_),i.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Wh,i.stateNode=o,o._reactInternals=i,d&&(i=i.stateNode,i.__reactInternalMemoizedUnmaskedChildContext=p,i.__reactInternalMemoizedMaskedChildContext=_),o}function mv(i,o,l,d){i=o.state,typeof o.componentWillReceiveProps=="function"&&o.componentWillReceiveProps(l,d),typeof o.UNSAFE_componentWillReceiveProps=="function"&&o.UNSAFE_componentWillReceiveProps(l,d),o.state!==i&&Wh.enqueueReplaceState(o,o.state,null)}function Fp(i,o,l,d){var p=i.stateNode;p.props=l,p.state=i.memoizedState,p.refs=dv,Mp(i);var _=o.contextType;typeof _=="object"&&_!==null?p.context=Yn(_):(_=Tn(o)?eo:tn.current,p.context=Sa(i,_)),p.state=i.memoizedState,_=o.getDerivedStateFromProps,typeof _=="function"&&(Lp(i,o,_,l),p.state=i.memoizedState),typeof o.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(o=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),o!==p.state&&Wh.enqueueReplaceState(p,p.state,null),$h(i,l,p,d),p.state=i.memoizedState),typeof p.componentDidMount=="function"&&(i.flags|=4194308)}function vu(i,o,l){if(i=l.ref,i!==null&&typeof i!="function"&&typeof i!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var d=l.stateNode}if(!d)throw Error(t(147,i));var p=d,_=""+i;return o!==null&&o.ref!==null&&typeof o.ref=="function"&&o.ref._stringRef===_?o.ref:(o=function(I){var P=p.refs;P===dv&&(P=p.refs={}),I===null?delete P[_]:P[_]=I},o._stringRef=_,o)}if(typeof i!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,i))}return i}function Gh(i,o){throw i=Object.prototype.toString.call(o),Error(t(31,i==="[object Object]"?"object with keys {"+Object.keys(o).join(", ")+"}":i))}function gv(i){var o=i._init;return o(i._payload)}function _v(i){function o(z,O){if(i){var q=z.deletions;q===null?(z.deletions=[O],z.flags|=16):q.push(O)}}function l(z,O){if(!i)return null;for(;O!==null;)o(z,O),O=O.sibling;return null}function d(z,O){for(z=new Map;O!==null;)O.key!==null?z.set(O.key,O):z.set(O.index,O),O=O.sibling;return z}function p(z,O){return z=ts(z,O),z.index=0,z.sibling=null,z}function _(z,O,q){return z.index=q,i?(q=z.alternate,q!==null?(q=q.index,q<O?(z.flags|=2,O):q):(z.flags|=2,O)):(z.flags|=1048576,O)}function I(z){return i&&z.alternate===null&&(z.flags|=2),z}function P(z,O,q,ie){return O===null||O.tag!==6?(O=Im(q,z.mode,ie),O.return=z,O):(O=p(O,q),O.return=z,O)}function b(z,O,q,ie){var we=q.type;return we===D?ee(z,O,q.props.children,ie,q.key):O!==null&&(O.elementType===we||typeof we=="object"&&we!==null&&we.$$typeof===ot&&gv(we)===O.type)?(ie=p(O,q.props),ie.ref=vu(z,O,q),ie.return=z,ie):(ie=hd(q.type,q.key,q.props,null,z.mode,ie),ie.ref=vu(z,O,q),ie.return=z,ie)}function $(z,O,q,ie){return O===null||O.tag!==4||O.stateNode.containerInfo!==q.containerInfo||O.stateNode.implementation!==q.implementation?(O=Em(q,z.mode,ie),O.return=z,O):(O=p(O,q.children||[]),O.return=z,O)}function ee(z,O,q,ie,we){return O===null||O.tag!==7?(O=co(q,z.mode,ie,we),O.return=z,O):(O=p(O,q),O.return=z,O)}function re(z,O,q){if(typeof O=="string"&&O!==""||typeof O=="number")return O=Im(""+O,z.mode,q),O.return=z,O;if(typeof O=="object"&&O!==null){switch(O.$$typeof){case ce:return q=hd(O.type,O.key,O.props,null,z.mode,q),q.ref=vu(z,null,O),q.return=z,q;case ye:return O=Em(O,z.mode,q),O.return=z,O;case ot:var ie=O._init;return re(z,ie(O._payload),q)}if(ei(O)||se(O))return O=co(O,z.mode,q,null),O.return=z,O;Gh(z,O)}return null}function X(z,O,q,ie){var we=O!==null?O.key:null;if(typeof q=="string"&&q!==""||typeof q=="number")return we!==null?null:P(z,O,""+q,ie);if(typeof q=="object"&&q!==null){switch(q.$$typeof){case ce:return q.key===we?b(z,O,q,ie):null;case ye:return q.key===we?$(z,O,q,ie):null;case ot:return we=q._init,X(z,O,we(q._payload),ie)}if(ei(q)||se(q))return we!==null?null:ee(z,O,q,ie,null);Gh(z,q)}return null}function fe(z,O,q,ie,we){if(typeof ie=="string"&&ie!==""||typeof ie=="number")return z=z.get(q)||null,P(O,z,""+ie,we);if(typeof ie=="object"&&ie!==null){switch(ie.$$typeof){case ce:return z=z.get(ie.key===null?q:ie.key)||null,b(O,z,ie,we);case ye:return z=z.get(ie.key===null?q:ie.key)||null,$(O,z,ie,we);case ot:var Te=ie._init;return fe(z,O,q,Te(ie._payload),we)}if(ei(ie)||se(ie))return z=z.get(q)||null,ee(O,z,ie,we,null);Gh(O,ie)}return null}function ge(z,O,q,ie){for(var we=null,Te=null,Se=O,Pe=O=0,qt=null;Se!==null&&Pe<q.length;Pe++){Se.index>Pe?(qt=Se,Se=null):qt=Se.sibling;var $e=X(z,Se,q[Pe],ie);if($e===null){Se===null&&(Se=qt);break}i&&Se&&$e.alternate===null&&o(z,Se),O=_($e,O,Pe),Te===null?we=$e:Te.sibling=$e,Te=$e,Se=qt}if(Pe===q.length)return l(z,Se),ut&&no(z,Pe),we;if(Se===null){for(;Pe<q.length;Pe++)Se=re(z,q[Pe],ie),Se!==null&&(O=_(Se,O,Pe),Te===null?we=Se:Te.sibling=Se,Te=Se);return ut&&no(z,Pe),we}for(Se=d(z,Se);Pe<q.length;Pe++)qt=fe(Se,z,Pe,q[Pe],ie),qt!==null&&(i&&qt.alternate!==null&&Se.delete(qt.key===null?Pe:qt.key),O=_(qt,O,Pe),Te===null?we=qt:Te.sibling=qt,Te=qt);return i&&Se.forEach(function(ns){return o(z,ns)}),ut&&no(z,Pe),we}function ve(z,O,q,ie){var we=se(q);if(typeof we!="function")throw Error(t(150));if(q=we.call(q),q==null)throw Error(t(151));for(var Te=we=null,Se=O,Pe=O=0,qt=null,$e=q.next();Se!==null&&!$e.done;Pe++,$e=q.next()){Se.index>Pe?(qt=Se,Se=null):qt=Se.sibling;var ns=X(z,Se,$e.value,ie);if(ns===null){Se===null&&(Se=qt);break}i&&Se&&ns.alternate===null&&o(z,Se),O=_(ns,O,Pe),Te===null?we=ns:Te.sibling=ns,Te=ns,Se=qt}if($e.done)return l(z,Se),ut&&no(z,Pe),we;if(Se===null){for(;!$e.done;Pe++,$e=q.next())$e=re(z,$e.value,ie),$e!==null&&(O=_($e,O,Pe),Te===null?we=$e:Te.sibling=$e,Te=$e);return ut&&no(z,Pe),we}for(Se=d(z,Se);!$e.done;Pe++,$e=q.next())$e=fe(Se,z,Pe,$e.value,ie),$e!==null&&(i&&$e.alternate!==null&&Se.delete($e.key===null?Pe:$e.key),O=_($e,O,Pe),Te===null?we=$e:Te.sibling=$e,Te=$e);return i&&Se.forEach(function(p0){return o(z,p0)}),ut&&no(z,Pe),we}function Tt(z,O,q,ie){if(typeof q=="object"&&q!==null&&q.type===D&&q.key===null&&(q=q.props.children),typeof q=="object"&&q!==null){switch(q.$$typeof){case ce:e:{for(var we=q.key,Te=O;Te!==null;){if(Te.key===we){if(we=q.type,we===D){if(Te.tag===7){l(z,Te.sibling),O=p(Te,q.props.children),O.return=z,z=O;break e}}else if(Te.elementType===we||typeof we=="object"&&we!==null&&we.$$typeof===ot&&gv(we)===Te.type){l(z,Te.sibling),O=p(Te,q.props),O.ref=vu(z,Te,q),O.return=z,z=O;break e}l(z,Te);break}else o(z,Te);Te=Te.sibling}q.type===D?(O=co(q.props.children,z.mode,ie,q.key),O.return=z,z=O):(ie=hd(q.type,q.key,q.props,null,z.mode,ie),ie.ref=vu(z,O,q),ie.return=z,z=ie)}return I(z);case ye:e:{for(Te=q.key;O!==null;){if(O.key===Te)if(O.tag===4&&O.stateNode.containerInfo===q.containerInfo&&O.stateNode.implementation===q.implementation){l(z,O.sibling),O=p(O,q.children||[]),O.return=z,z=O;break e}else{l(z,O);break}else o(z,O);O=O.sibling}O=Em(q,z.mode,ie),O.return=z,z=O}return I(z);case ot:return Te=q._init,Tt(z,O,Te(q._payload),ie)}if(ei(q))return ge(z,O,q,ie);if(se(q))return ve(z,O,q,ie);Gh(z,q)}return typeof q=="string"&&q!==""||typeof q=="number"?(q=""+q,O!==null&&O.tag===6?(l(z,O.sibling),O=p(O,q),O.return=z,z=O):(l(z,O),O=Im(q,z.mode,ie),O.return=z,z=O),I(z)):l(z,O)}return Tt}var Na=_v(!0),yv=_v(!1),wu={},Vr=Wi(wu),Iu=Wi(wu),Eu=Wi(wu);function io(i){if(i===wu)throw Error(t(174));return i}function Up(i,o){switch(Ze(Eu,o),Ze(Iu,i),Ze(Vr,wu),i=o.nodeType,i){case 9:case 11:o=(o=o.documentElement)?o.namespaceURI:Dt(null,"");break;default:i=i===8?o.parentNode:o,o=i.namespaceURI||null,i=i.tagName,o=Dt(o,i)}it(Vr),Ze(Vr,o)}function xa(){it(Vr),it(Iu),it(Eu)}function vv(i){io(Eu.current);var o=io(Vr.current),l=Dt(o,i.type);o!==l&&(Ze(Iu,i),Ze(Vr,l))}function jp(i){Iu.current===i&&(it(Vr),it(Iu))}var pt=Wi(0);function Hh(i){for(var o=i;o!==null;){if(o.tag===13){var l=o.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return o}else if(o.tag===19&&o.memoizedProps.revealOrder!==void 0){if((o.flags&128)!==0)return o}else if(o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return null;o=o.return}o.sibling.return=o.return,o=o.sibling}return null}var Bp=[];function zp(){for(var i=0;i<Bp.length;i++)Bp[i]._workInProgressVersionPrimary=null;Bp.length=0}var Kh=le.ReactCurrentDispatcher,qp=le.ReactCurrentBatchConfig,so=0,mt=null,Ot=null,Bt=null,Qh=!1,Tu=!1,Su=0,MR=0;function nn(){throw Error(t(321))}function $p(i,o){if(o===null)return!1;for(var l=0;l<o.length&&l<i.length;l++)if(!pr(i[l],o[l]))return!1;return!0}function Wp(i,o,l,d,p,_){if(so=_,mt=o,o.memoizedState=null,o.updateQueue=null,o.lanes=0,Kh.current=i===null||i.memoizedState===null?jR:BR,i=l(d,p),Tu){_=0;do{if(Tu=!1,Su=0,25<=_)throw Error(t(301));_+=1,Bt=Ot=null,o.updateQueue=null,Kh.current=zR,i=l(d,p)}while(Tu)}if(Kh.current=Xh,o=Ot!==null&&Ot.next!==null,so=0,Bt=Ot=mt=null,Qh=!1,o)throw Error(t(300));return i}function Gp(){var i=Su!==0;return Su=0,i}function Or(){var i={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Bt===null?mt.memoizedState=Bt=i:Bt=Bt.next=i,Bt}function Xn(){if(Ot===null){var i=mt.alternate;i=i!==null?i.memoizedState:null}else i=Ot.next;var o=Bt===null?mt.memoizedState:Bt.next;if(o!==null)Bt=o,Ot=i;else{if(i===null)throw Error(t(310));Ot=i,i={memoizedState:Ot.memoizedState,baseState:Ot.baseState,baseQueue:Ot.baseQueue,queue:Ot.queue,next:null},Bt===null?mt.memoizedState=Bt=i:Bt=Bt.next=i}return Bt}function Au(i,o){return typeof o=="function"?o(i):o}function Hp(i){var o=Xn(),l=o.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var d=Ot,p=d.baseQueue,_=l.pending;if(_!==null){if(p!==null){var I=p.next;p.next=_.next,_.next=I}d.baseQueue=p=_,l.pending=null}if(p!==null){_=p.next,d=d.baseState;var P=I=null,b=null,$=_;do{var ee=$.lane;if((so&ee)===ee)b!==null&&(b=b.next={lane:0,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),d=$.hasEagerState?$.eagerState:i(d,$.action);else{var re={lane:ee,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null};b===null?(P=b=re,I=d):b=b.next=re,mt.lanes|=ee,oo|=ee}$=$.next}while($!==null&&$!==_);b===null?I=d:b.next=P,pr(d,o.memoizedState)||(Sn=!0),o.memoizedState=d,o.baseState=I,o.baseQueue=b,l.lastRenderedState=d}if(i=l.interleaved,i!==null){p=i;do _=p.lane,mt.lanes|=_,oo|=_,p=p.next;while(p!==i)}else p===null&&(l.lanes=0);return[o.memoizedState,l.dispatch]}function Kp(i){var o=Xn(),l=o.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=i;var d=l.dispatch,p=l.pending,_=o.memoizedState;if(p!==null){l.pending=null;var I=p=p.next;do _=i(_,I.action),I=I.next;while(I!==p);pr(_,o.memoizedState)||(Sn=!0),o.memoizedState=_,o.baseQueue===null&&(o.baseState=_),l.lastRenderedState=_}return[_,d]}function wv(){}function Iv(i,o){var l=mt,d=Xn(),p=o(),_=!pr(d.memoizedState,p);if(_&&(d.memoizedState=p,Sn=!0),d=d.queue,Qp(Sv.bind(null,l,d,i),[i]),d.getSnapshot!==o||_||Bt!==null&&Bt.memoizedState.tag&1){if(l.flags|=2048,Pu(9,Tv.bind(null,l,d,p,o),void 0,null),zt===null)throw Error(t(349));(so&30)!==0||Ev(l,o,p)}return p}function Ev(i,o,l){i.flags|=16384,i={getSnapshot:o,value:l},o=mt.updateQueue,o===null?(o={lastEffect:null,stores:null},mt.updateQueue=o,o.stores=[i]):(l=o.stores,l===null?o.stores=[i]:l.push(i))}function Tv(i,o,l,d){o.value=l,o.getSnapshot=d,Av(o)&&Pv(i)}function Sv(i,o,l){return l(function(){Av(o)&&Pv(i)})}function Av(i){var o=i.getSnapshot;i=i.value;try{var l=o();return!pr(i,l)}catch{return!0}}function Pv(i){var o=fi(i,1);o!==null&&vr(o,i,1,-1)}function Rv(i){var o=Or();return typeof i=="function"&&(i=i()),o.memoizedState=o.baseState=i,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Au,lastRenderedState:i},o.queue=i,i=i.dispatch=UR.bind(null,mt,i),[o.memoizedState,i]}function Pu(i,o,l,d){return i={tag:i,create:o,destroy:l,deps:d,next:null},o=mt.updateQueue,o===null?(o={lastEffect:null,stores:null},mt.updateQueue=o,o.lastEffect=i.next=i):(l=o.lastEffect,l===null?o.lastEffect=i.next=i:(d=l.next,l.next=i,i.next=d,o.lastEffect=i)),i}function Cv(){return Xn().memoizedState}function Jh(i,o,l,d){var p=Or();mt.flags|=i,p.memoizedState=Pu(1|o,l,void 0,d===void 0?null:d)}function Yh(i,o,l,d){var p=Xn();d=d===void 0?null:d;var _=void 0;if(Ot!==null){var I=Ot.memoizedState;if(_=I.destroy,d!==null&&$p(d,I.deps)){p.memoizedState=Pu(o,l,_,d);return}}mt.flags|=i,p.memoizedState=Pu(1|o,l,_,d)}function kv(i,o){return Jh(8390656,8,i,o)}function Qp(i,o){return Yh(2048,8,i,o)}function Nv(i,o){return Yh(4,2,i,o)}function xv(i,o){return Yh(4,4,i,o)}function bv(i,o){if(typeof o=="function")return i=i(),o(i),function(){o(null)};if(o!=null)return i=i(),o.current=i,function(){o.current=null}}function Dv(i,o,l){return l=l!=null?l.concat([i]):null,Yh(4,4,bv.bind(null,o,i),l)}function Jp(){}function Vv(i,o){var l=Xn();o=o===void 0?null:o;var d=l.memoizedState;return d!==null&&o!==null&&$p(o,d[1])?d[0]:(l.memoizedState=[i,o],i)}function Ov(i,o){var l=Xn();o=o===void 0?null:o;var d=l.memoizedState;return d!==null&&o!==null&&$p(o,d[1])?d[0]:(i=i(),l.memoizedState=[i,o],i)}function Mv(i,o,l){return(so&21)===0?(i.baseState&&(i.baseState=!1,Sn=!0),i.memoizedState=l):(pr(l,o)||(l=Ks(),mt.lanes|=l,oo|=l,i.baseState=!0),o)}function LR(i,o){var l=je;je=l!==0&&4>l?l:4,i(!0);var d=qp.transition;qp.transition={};try{i(!1),o()}finally{je=l,qp.transition=d}}function Lv(){return Xn().memoizedState}function FR(i,o,l){var d=Zi(i);if(l={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null},Fv(i))Uv(o,l);else if(l=lv(i,o,l,d),l!==null){var p=pn();vr(l,i,d,p),jv(l,o,d)}}function UR(i,o,l){var d=Zi(i),p={lane:d,action:l,hasEagerState:!1,eagerState:null,next:null};if(Fv(i))Uv(o,p);else{var _=i.alternate;if(i.lanes===0&&(_===null||_.lanes===0)&&(_=o.lastRenderedReducer,_!==null))try{var I=o.lastRenderedState,P=_(I,l);if(p.hasEagerState=!0,p.eagerState=P,pr(P,I)){var b=o.interleaved;b===null?(p.next=p,Op(o)):(p.next=b.next,b.next=p),o.interleaved=p;return}}catch{}finally{}l=lv(i,o,p,d),l!==null&&(p=pn(),vr(l,i,d,p),jv(l,o,d))}}function Fv(i){var o=i.alternate;return i===mt||o!==null&&o===mt}function Uv(i,o){Tu=Qh=!0;var l=i.pending;l===null?o.next=o:(o.next=l.next,l.next=o),i.pending=o}function jv(i,o,l){if((l&4194240)!==0){var d=o.lanes;d&=i.pendingLanes,l|=d,o.lanes=l,Fi(i,l)}}var Xh={readContext:Yn,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useInsertionEffect:nn,useLayoutEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useMutableSource:nn,useSyncExternalStore:nn,useId:nn,unstable_isNewReconciler:!1},jR={readContext:Yn,useCallback:function(i,o){return Or().memoizedState=[i,o===void 0?null:o],i},useContext:Yn,useEffect:kv,useImperativeHandle:function(i,o,l){return l=l!=null?l.concat([i]):null,Jh(4194308,4,bv.bind(null,o,i),l)},useLayoutEffect:function(i,o){return Jh(4194308,4,i,o)},useInsertionEffect:function(i,o){return Jh(4,2,i,o)},useMemo:function(i,o){var l=Or();return o=o===void 0?null:o,i=i(),l.memoizedState=[i,o],i},useReducer:function(i,o,l){var d=Or();return o=l!==void 0?l(o):o,d.memoizedState=d.baseState=o,i={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:i,lastRenderedState:o},d.queue=i,i=i.dispatch=FR.bind(null,mt,i),[d.memoizedState,i]},useRef:function(i){var o=Or();return i={current:i},o.memoizedState=i},useState:Rv,useDebugValue:Jp,useDeferredValue:function(i){return Or().memoizedState=i},useTransition:function(){var i=Rv(!1),o=i[0];return i=LR.bind(null,i[1]),Or().memoizedState=i,[o,i]},useMutableSource:function(){},useSyncExternalStore:function(i,o,l){var d=mt,p=Or();if(ut){if(l===void 0)throw Error(t(407));l=l()}else{if(l=o(),zt===null)throw Error(t(349));(so&30)!==0||Ev(d,o,l)}p.memoizedState=l;var _={value:l,getSnapshot:o};return p.queue=_,kv(Sv.bind(null,d,_,i),[i]),d.flags|=2048,Pu(9,Tv.bind(null,d,_,l,o),void 0,null),l},useId:function(){var i=Or(),o=zt.identifierPrefix;if(ut){var l=di,d=hi;l=(d&~(1<<32-hn(d)-1)).toString(32)+l,o=":"+o+"R"+l,l=Su++,0<l&&(o+="H"+l.toString(32)),o+=":"}else l=MR++,o=":"+o+"r"+l.toString(32)+":";return i.memoizedState=o},unstable_isNewReconciler:!1},BR={readContext:Yn,useCallback:Vv,useContext:Yn,useEffect:Qp,useImperativeHandle:Dv,useInsertionEffect:Nv,useLayoutEffect:xv,useMemo:Ov,useReducer:Hp,useRef:Cv,useState:function(){return Hp(Au)},useDebugValue:Jp,useDeferredValue:function(i){var o=Xn();return Mv(o,Ot.memoizedState,i)},useTransition:function(){var i=Hp(Au)[0],o=Xn().memoizedState;return[i,o]},useMutableSource:wv,useSyncExternalStore:Iv,useId:Lv,unstable_isNewReconciler:!1},zR={readContext:Yn,useCallback:Vv,useContext:Yn,useEffect:Qp,useImperativeHandle:Dv,useInsertionEffect:Nv,useLayoutEffect:xv,useMemo:Ov,useReducer:Kp,useRef:Cv,useState:function(){return Kp(Au)},useDebugValue:Jp,useDeferredValue:function(i){var o=Xn();return Ot===null?o.memoizedState=i:Mv(o,Ot.memoizedState,i)},useTransition:function(){var i=Kp(Au)[0],o=Xn().memoizedState;return[i,o]},useMutableSource:wv,useSyncExternalStore:Iv,useId:Lv,unstable_isNewReconciler:!1};function ba(i,o){try{var l="",d=o;do l+=Le(d),d=d.return;while(d);var p=l}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:i,source:o,stack:p,digest:null}}function Yp(i,o,l){return{value:i,source:null,stack:l??null,digest:o??null}}function Xp(i,o){try{console.error(o.value)}catch(l){setTimeout(function(){throw l})}}var qR=typeof WeakMap=="function"?WeakMap:Map;function Bv(i,o,l){l=pi(-1,l),l.tag=3,l.payload={element:null};var d=o.value;return l.callback=function(){sd||(sd=!0,fm=d),Xp(i,o)},l}function zv(i,o,l){l=pi(-1,l),l.tag=3;var d=i.type.getDerivedStateFromError;if(typeof d=="function"){var p=o.value;l.payload=function(){return d(p)},l.callback=function(){Xp(i,o)}}var _=i.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(l.callback=function(){Xp(i,o),typeof d!="function"&&(Yi===null?Yi=new Set([this]):Yi.add(this));var I=o.stack;this.componentDidCatch(o.value,{componentStack:I!==null?I:""})}),l}function qv(i,o,l){var d=i.pingCache;if(d===null){d=i.pingCache=new qR;var p=new Set;d.set(o,p)}else p=d.get(o),p===void 0&&(p=new Set,d.set(o,p));p.has(l)||(p.add(l),i=r0.bind(null,i,o,l),o.then(i,i))}function $v(i){do{var o;if((o=i.tag===13)&&(o=i.memoizedState,o=o!==null?o.dehydrated!==null:!0),o)return i;i=i.return}while(i!==null);return null}function Wv(i,o,l,d,p){return(i.mode&1)===0?(i===o?i.flags|=65536:(i.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(o=pi(-1,1),o.tag=2,Qi(l,o,1))),l.lanes|=1),i):(i.flags|=65536,i.lanes=p,i)}var $R=le.ReactCurrentOwner,Sn=!1;function fn(i,o,l,d){o.child=i===null?yv(o,null,l,d):Na(o,i.child,l,d)}function Gv(i,o,l,d,p){l=l.render;var _=o.ref;return ka(o,p),d=Wp(i,o,l,d,_,p),l=Gp(),i!==null&&!Sn?(o.updateQueue=i.updateQueue,o.flags&=-2053,i.lanes&=~p,mi(i,o,p)):(ut&&l&&Pp(o),o.flags|=1,fn(i,o,d,p),o.child)}function Hv(i,o,l,d,p){if(i===null){var _=l.type;return typeof _=="function"&&!wm(_)&&_.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(o.tag=15,o.type=_,Kv(i,o,_,d,p)):(i=hd(l.type,null,d,o,o.mode,p),i.ref=o.ref,i.return=o,o.child=i)}if(_=i.child,(i.lanes&p)===0){var I=_.memoizedProps;if(l=l.compare,l=l!==null?l:du,l(I,d)&&i.ref===o.ref)return mi(i,o,p)}return o.flags|=1,i=ts(_,d),i.ref=o.ref,i.return=o,o.child=i}function Kv(i,o,l,d,p){if(i!==null){var _=i.memoizedProps;if(du(_,d)&&i.ref===o.ref)if(Sn=!1,o.pendingProps=d=_,(i.lanes&p)!==0)(i.flags&131072)!==0&&(Sn=!0);else return o.lanes=i.lanes,mi(i,o,p)}return Zp(i,o,l,d,p)}function Qv(i,o,l){var d=o.pendingProps,p=d.children,_=i!==null?i.memoizedState:null;if(d.mode==="hidden")if((o.mode&1)===0)o.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ze(Va,Fn),Fn|=l;else{if((l&1073741824)===0)return i=_!==null?_.baseLanes|l:l,o.lanes=o.childLanes=1073741824,o.memoizedState={baseLanes:i,cachePool:null,transitions:null},o.updateQueue=null,Ze(Va,Fn),Fn|=i,null;o.memoizedState={baseLanes:0,cachePool:null,transitions:null},d=_!==null?_.baseLanes:l,Ze(Va,Fn),Fn|=d}else _!==null?(d=_.baseLanes|l,o.memoizedState=null):d=l,Ze(Va,Fn),Fn|=d;return fn(i,o,p,l),o.child}function Jv(i,o){var l=o.ref;(i===null&&l!==null||i!==null&&i.ref!==l)&&(o.flags|=512,o.flags|=2097152)}function Zp(i,o,l,d,p){var _=Tn(l)?eo:tn.current;return _=Sa(o,_),ka(o,p),l=Wp(i,o,l,d,_,p),d=Gp(),i!==null&&!Sn?(o.updateQueue=i.updateQueue,o.flags&=-2053,i.lanes&=~p,mi(i,o,p)):(ut&&d&&Pp(o),o.flags|=1,fn(i,o,l,p),o.child)}function Yv(i,o,l,d,p){if(Tn(l)){var _=!0;Mh(o)}else _=!1;if(ka(o,p),o.stateNode===null)ed(i,o),pv(o,l,d),Fp(o,l,d,p),d=!0;else if(i===null){var I=o.stateNode,P=o.memoizedProps;I.props=P;var b=I.context,$=l.contextType;typeof $=="object"&&$!==null?$=Yn($):($=Tn(l)?eo:tn.current,$=Sa(o,$));var ee=l.getDerivedStateFromProps,re=typeof ee=="function"||typeof I.getSnapshotBeforeUpdate=="function";re||typeof I.UNSAFE_componentWillReceiveProps!="function"&&typeof I.componentWillReceiveProps!="function"||(P!==d||b!==$)&&mv(o,I,d,$),Ki=!1;var X=o.memoizedState;I.state=X,$h(o,d,I,p),b=o.memoizedState,P!==d||X!==b||En.current||Ki?(typeof ee=="function"&&(Lp(o,l,ee,d),b=o.memoizedState),(P=Ki||fv(o,l,P,d,X,b,$))?(re||typeof I.UNSAFE_componentWillMount!="function"&&typeof I.componentWillMount!="function"||(typeof I.componentWillMount=="function"&&I.componentWillMount(),typeof I.UNSAFE_componentWillMount=="function"&&I.UNSAFE_componentWillMount()),typeof I.componentDidMount=="function"&&(o.flags|=4194308)):(typeof I.componentDidMount=="function"&&(o.flags|=4194308),o.memoizedProps=d,o.memoizedState=b),I.props=d,I.state=b,I.context=$,d=P):(typeof I.componentDidMount=="function"&&(o.flags|=4194308),d=!1)}else{I=o.stateNode,uv(i,o),P=o.memoizedProps,$=o.type===o.elementType?P:gr(o.type,P),I.props=$,re=o.pendingProps,X=I.context,b=l.contextType,typeof b=="object"&&b!==null?b=Yn(b):(b=Tn(l)?eo:tn.current,b=Sa(o,b));var fe=l.getDerivedStateFromProps;(ee=typeof fe=="function"||typeof I.getSnapshotBeforeUpdate=="function")||typeof I.UNSAFE_componentWillReceiveProps!="function"&&typeof I.componentWillReceiveProps!="function"||(P!==re||X!==b)&&mv(o,I,d,b),Ki=!1,X=o.memoizedState,I.state=X,$h(o,d,I,p);var ge=o.memoizedState;P!==re||X!==ge||En.current||Ki?(typeof fe=="function"&&(Lp(o,l,fe,d),ge=o.memoizedState),($=Ki||fv(o,l,$,d,X,ge,b)||!1)?(ee||typeof I.UNSAFE_componentWillUpdate!="function"&&typeof I.componentWillUpdate!="function"||(typeof I.componentWillUpdate=="function"&&I.componentWillUpdate(d,ge,b),typeof I.UNSAFE_componentWillUpdate=="function"&&I.UNSAFE_componentWillUpdate(d,ge,b)),typeof I.componentDidUpdate=="function"&&(o.flags|=4),typeof I.getSnapshotBeforeUpdate=="function"&&(o.flags|=1024)):(typeof I.componentDidUpdate!="function"||P===i.memoizedProps&&X===i.memoizedState||(o.flags|=4),typeof I.getSnapshotBeforeUpdate!="function"||P===i.memoizedProps&&X===i.memoizedState||(o.flags|=1024),o.memoizedProps=d,o.memoizedState=ge),I.props=d,I.state=ge,I.context=b,d=$):(typeof I.componentDidUpdate!="function"||P===i.memoizedProps&&X===i.memoizedState||(o.flags|=4),typeof I.getSnapshotBeforeUpdate!="function"||P===i.memoizedProps&&X===i.memoizedState||(o.flags|=1024),d=!1)}return em(i,o,l,d,_,p)}function em(i,o,l,d,p,_){Jv(i,o);var I=(o.flags&128)!==0;if(!d&&!I)return p&&tv(o,l,!1),mi(i,o,_);d=o.stateNode,$R.current=o;var P=I&&typeof l.getDerivedStateFromError!="function"?null:d.render();return o.flags|=1,i!==null&&I?(o.child=Na(o,i.child,null,_),o.child=Na(o,null,P,_)):fn(i,o,P,_),o.memoizedState=d.state,p&&tv(o,l,!0),o.child}function Xv(i){var o=i.stateNode;o.pendingContext?Zy(i,o.pendingContext,o.pendingContext!==o.context):o.context&&Zy(i,o.context,!1),Up(i,o.containerInfo)}function Zv(i,o,l,d,p){return Ra(),Np(p),o.flags|=256,fn(i,o,l,d),o.child}var tm={dehydrated:null,treeContext:null,retryLane:0};function nm(i){return{baseLanes:i,cachePool:null,transitions:null}}function ew(i,o,l){var d=o.pendingProps,p=pt.current,_=!1,I=(o.flags&128)!==0,P;if((P=I)||(P=i!==null&&i.memoizedState===null?!1:(p&2)!==0),P?(_=!0,o.flags&=-129):(i===null||i.memoizedState!==null)&&(p|=1),Ze(pt,p&1),i===null)return kp(o),i=o.memoizedState,i!==null&&(i=i.dehydrated,i!==null)?((o.mode&1)===0?o.lanes=1:i.data==="$!"?o.lanes=8:o.lanes=1073741824,null):(I=d.children,i=d.fallback,_?(d=o.mode,_=o.child,I={mode:"hidden",children:I},(d&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=I):_=dd(I,d,0,null),i=co(i,d,l,null),_.return=o,i.return=o,_.sibling=i,o.child=_,o.child.memoizedState=nm(l),o.memoizedState=tm,i):rm(o,I));if(p=i.memoizedState,p!==null&&(P=p.dehydrated,P!==null))return WR(i,o,I,d,P,p,l);if(_){_=d.fallback,I=o.mode,p=i.child,P=p.sibling;var b={mode:"hidden",children:d.children};return(I&1)===0&&o.child!==p?(d=o.child,d.childLanes=0,d.pendingProps=b,o.deletions=null):(d=ts(p,b),d.subtreeFlags=p.subtreeFlags&14680064),P!==null?_=ts(P,_):(_=co(_,I,l,null),_.flags|=2),_.return=o,d.return=o,d.sibling=_,o.child=d,d=_,_=o.child,I=i.child.memoizedState,I=I===null?nm(l):{baseLanes:I.baseLanes|l,cachePool:null,transitions:I.transitions},_.memoizedState=I,_.childLanes=i.childLanes&~l,o.memoizedState=tm,d}return _=i.child,i=_.sibling,d=ts(_,{mode:"visible",children:d.children}),(o.mode&1)===0&&(d.lanes=l),d.return=o,d.sibling=null,i!==null&&(l=o.deletions,l===null?(o.deletions=[i],o.flags|=16):l.push(i)),o.child=d,o.memoizedState=null,d}function rm(i,o){return o=dd({mode:"visible",children:o},i.mode,0,null),o.return=i,i.child=o}function Zh(i,o,l,d){return d!==null&&Np(d),Na(o,i.child,null,l),i=rm(o,o.pendingProps.children),i.flags|=2,o.memoizedState=null,i}function WR(i,o,l,d,p,_,I){if(l)return o.flags&256?(o.flags&=-257,d=Yp(Error(t(422))),Zh(i,o,I,d)):o.memoizedState!==null?(o.child=i.child,o.flags|=128,null):(_=d.fallback,p=o.mode,d=dd({mode:"visible",children:d.children},p,0,null),_=co(_,p,I,null),_.flags|=2,d.return=o,_.return=o,d.sibling=_,o.child=d,(o.mode&1)!==0&&Na(o,i.child,null,I),o.child.memoizedState=nm(I),o.memoizedState=tm,_);if((o.mode&1)===0)return Zh(i,o,I,null);if(p.data==="$!"){if(d=p.nextSibling&&p.nextSibling.dataset,d)var P=d.dgst;return d=P,_=Error(t(419)),d=Yp(_,d,void 0),Zh(i,o,I,d)}if(P=(I&i.childLanes)!==0,Sn||P){if(d=zt,d!==null){switch(I&-I){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(d.suspendedLanes|I))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,fi(i,p),vr(d,i,p,-1))}return vm(),d=Yp(Error(t(421))),Zh(i,o,I,d)}return p.data==="$?"?(o.flags|=128,o.child=i.child,o=i0.bind(null,i),p._reactRetry=o,null):(i=_.treeContext,Ln=$i(p.nextSibling),Mn=o,ut=!0,mr=null,i!==null&&(Qn[Jn++]=hi,Qn[Jn++]=di,Qn[Jn++]=to,hi=i.id,di=i.overflow,to=o),o=rm(o,d.children),o.flags|=4096,o)}function tw(i,o,l){i.lanes|=o;var d=i.alternate;d!==null&&(d.lanes|=o),Vp(i.return,o,l)}function im(i,o,l,d,p){var _=i.memoizedState;_===null?i.memoizedState={isBackwards:o,rendering:null,renderingStartTime:0,last:d,tail:l,tailMode:p}:(_.isBackwards=o,_.rendering=null,_.renderingStartTime=0,_.last=d,_.tail=l,_.tailMode=p)}function nw(i,o,l){var d=o.pendingProps,p=d.revealOrder,_=d.tail;if(fn(i,o,d.children,l),d=pt.current,(d&2)!==0)d=d&1|2,o.flags|=128;else{if(i!==null&&(i.flags&128)!==0)e:for(i=o.child;i!==null;){if(i.tag===13)i.memoizedState!==null&&tw(i,l,o);else if(i.tag===19)tw(i,l,o);else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===o)break e;for(;i.sibling===null;){if(i.return===null||i.return===o)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}d&=1}if(Ze(pt,d),(o.mode&1)===0)o.memoizedState=null;else switch(p){case"forwards":for(l=o.child,p=null;l!==null;)i=l.alternate,i!==null&&Hh(i)===null&&(p=l),l=l.sibling;l=p,l===null?(p=o.child,o.child=null):(p=l.sibling,l.sibling=null),im(o,!1,p,l,_);break;case"backwards":for(l=null,p=o.child,o.child=null;p!==null;){if(i=p.alternate,i!==null&&Hh(i)===null){o.child=p;break}i=p.sibling,p.sibling=l,l=p,p=i}im(o,!0,l,null,_);break;case"together":im(o,!1,null,null,void 0);break;default:o.memoizedState=null}return o.child}function ed(i,o){(o.mode&1)===0&&i!==null&&(i.alternate=null,o.alternate=null,o.flags|=2)}function mi(i,o,l){if(i!==null&&(o.dependencies=i.dependencies),oo|=o.lanes,(l&o.childLanes)===0)return null;if(i!==null&&o.child!==i.child)throw Error(t(153));if(o.child!==null){for(i=o.child,l=ts(i,i.pendingProps),o.child=l,l.return=o;i.sibling!==null;)i=i.sibling,l=l.sibling=ts(i,i.pendingProps),l.return=o;l.sibling=null}return o.child}function GR(i,o,l){switch(o.tag){case 3:Xv(o),Ra();break;case 5:vv(o);break;case 1:Tn(o.type)&&Mh(o);break;case 4:Up(o,o.stateNode.containerInfo);break;case 10:var d=o.type._context,p=o.memoizedProps.value;Ze(Bh,d._currentValue),d._currentValue=p;break;case 13:if(d=o.memoizedState,d!==null)return d.dehydrated!==null?(Ze(pt,pt.current&1),o.flags|=128,null):(l&o.child.childLanes)!==0?ew(i,o,l):(Ze(pt,pt.current&1),i=mi(i,o,l),i!==null?i.sibling:null);Ze(pt,pt.current&1);break;case 19:if(d=(l&o.childLanes)!==0,(i.flags&128)!==0){if(d)return nw(i,o,l);o.flags|=128}if(p=o.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Ze(pt,pt.current),d)break;return null;case 22:case 23:return o.lanes=0,Qv(i,o,l)}return mi(i,o,l)}var rw,sm,iw,sw;rw=function(i,o){for(var l=o.child;l!==null;){if(l.tag===5||l.tag===6)i.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===o)break;for(;l.sibling===null;){if(l.return===null||l.return===o)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},sm=function(){},iw=function(i,o,l,d){var p=i.memoizedProps;if(p!==d){i=o.stateNode,io(Vr.current);var _=null;switch(l){case"input":p=Ls(i,p),d=Ls(i,d),_=[];break;case"select":p=R({},p,{value:void 0}),d=R({},d,{value:void 0}),_=[];break;case"textarea":p=Bl(i,p),d=Bl(i,d),_=[];break;default:typeof p.onClick!="function"&&typeof d.onClick=="function"&&(i.onclick=Dh)}Hl(l,d);var I;l=null;for($ in p)if(!d.hasOwnProperty($)&&p.hasOwnProperty($)&&p[$]!=null)if($==="style"){var P=p[$];for(I in P)P.hasOwnProperty(I)&&(l||(l={}),l[I]="")}else $!=="dangerouslySetInnerHTML"&&$!=="children"&&$!=="suppressContentEditableWarning"&&$!=="suppressHydrationWarning"&&$!=="autoFocus"&&(s.hasOwnProperty($)?_||(_=[]):(_=_||[]).push($,null));for($ in d){var b=d[$];if(P=p!=null?p[$]:void 0,d.hasOwnProperty($)&&b!==P&&(b!=null||P!=null))if($==="style")if(P){for(I in P)!P.hasOwnProperty(I)||b&&b.hasOwnProperty(I)||(l||(l={}),l[I]="");for(I in b)b.hasOwnProperty(I)&&P[I]!==b[I]&&(l||(l={}),l[I]=b[I])}else l||(_||(_=[]),_.push($,l)),l=b;else $==="dangerouslySetInnerHTML"?(b=b?b.__html:void 0,P=P?P.__html:void 0,b!=null&&P!==b&&(_=_||[]).push($,b)):$==="children"?typeof b!="string"&&typeof b!="number"||(_=_||[]).push($,""+b):$!=="suppressContentEditableWarning"&&$!=="suppressHydrationWarning"&&(s.hasOwnProperty($)?(b!=null&&$==="onScroll"&&rt("scroll",i),_||P===b||(_=[])):(_=_||[]).push($,b))}l&&(_=_||[]).push("style",l);var $=_;(o.updateQueue=$)&&(o.flags|=4)}},sw=function(i,o,l,d){l!==d&&(o.flags|=4)};function Ru(i,o){if(!ut)switch(i.tailMode){case"hidden":o=i.tail;for(var l=null;o!==null;)o.alternate!==null&&(l=o),o=o.sibling;l===null?i.tail=null:l.sibling=null;break;case"collapsed":l=i.tail;for(var d=null;l!==null;)l.alternate!==null&&(d=l),l=l.sibling;d===null?o||i.tail===null?i.tail=null:i.tail.sibling=null:d.sibling=null}}function rn(i){var o=i.alternate!==null&&i.alternate.child===i.child,l=0,d=0;if(o)for(var p=i.child;p!==null;)l|=p.lanes|p.childLanes,d|=p.subtreeFlags&14680064,d|=p.flags&14680064,p.return=i,p=p.sibling;else for(p=i.child;p!==null;)l|=p.lanes|p.childLanes,d|=p.subtreeFlags,d|=p.flags,p.return=i,p=p.sibling;return i.subtreeFlags|=d,i.childLanes=l,o}function HR(i,o,l){var d=o.pendingProps;switch(Rp(o),o.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(o),null;case 1:return Tn(o.type)&&Oh(),rn(o),null;case 3:return d=o.stateNode,xa(),it(En),it(tn),zp(),d.pendingContext&&(d.context=d.pendingContext,d.pendingContext=null),(i===null||i.child===null)&&(jh(o)?o.flags|=4:i===null||i.memoizedState.isDehydrated&&(o.flags&256)===0||(o.flags|=1024,mr!==null&&(gm(mr),mr=null))),sm(i,o),rn(o),null;case 5:jp(o);var p=io(Eu.current);if(l=o.type,i!==null&&o.stateNode!=null)iw(i,o,l,d,p),i.ref!==o.ref&&(o.flags|=512,o.flags|=2097152);else{if(!d){if(o.stateNode===null)throw Error(t(166));return rn(o),null}if(i=io(Vr.current),jh(o)){d=o.stateNode,l=o.type;var _=o.memoizedProps;switch(d[Dr]=o,d[_u]=_,i=(o.mode&1)!==0,l){case"dialog":rt("cancel",d),rt("close",d);break;case"iframe":case"object":case"embed":rt("load",d);break;case"video":case"audio":for(p=0;p<pu.length;p++)rt(pu[p],d);break;case"source":rt("error",d);break;case"img":case"image":case"link":rt("error",d),rt("load",d);break;case"details":rt("toggle",d);break;case"input":Go(d,_),rt("invalid",d);break;case"select":d._wrapperState={wasMultiple:!!_.multiple},rt("invalid",d);break;case"textarea":Ko(d,_),rt("invalid",d)}Hl(l,_),p=null;for(var I in _)if(_.hasOwnProperty(I)){var P=_[I];I==="children"?typeof P=="string"?d.textContent!==P&&(_.suppressHydrationWarning!==!0&&bh(d.textContent,P,i),p=["children",P]):typeof P=="number"&&d.textContent!==""+P&&(_.suppressHydrationWarning!==!0&&bh(d.textContent,P,i),p=["children",""+P]):s.hasOwnProperty(I)&&P!=null&&I==="onScroll"&&rt("scroll",d)}switch(l){case"input":ir(d),ih(d,_,!0);break;case"textarea":ir(d),zl(d);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(d.onclick=Dh)}d=p,o.updateQueue=d,d!==null&&(o.flags|=4)}else{I=p.nodeType===9?p:p.ownerDocument,i==="http://www.w3.org/1999/xhtml"&&(i=bt(l)),i==="http://www.w3.org/1999/xhtml"?l==="script"?(i=I.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild)):typeof d.is=="string"?i=I.createElement(l,{is:d.is}):(i=I.createElement(l),l==="select"&&(I=i,d.multiple?I.multiple=!0:d.size&&(I.size=d.size))):i=I.createElementNS(i,l),i[Dr]=o,i[_u]=d,rw(i,o,!1,!1),o.stateNode=i;e:{switch(I=Kl(l,d),l){case"dialog":rt("cancel",i),rt("close",i),p=d;break;case"iframe":case"object":case"embed":rt("load",i),p=d;break;case"video":case"audio":for(p=0;p<pu.length;p++)rt(pu[p],i);p=d;break;case"source":rt("error",i),p=d;break;case"img":case"image":case"link":rt("error",i),rt("load",i),p=d;break;case"details":rt("toggle",i),p=d;break;case"input":Go(i,d),p=Ls(i,d),rt("invalid",i);break;case"option":p=d;break;case"select":i._wrapperState={wasMultiple:!!d.multiple},p=R({},d,{value:void 0}),rt("invalid",i);break;case"textarea":Ko(i,d),p=Bl(i,d),rt("invalid",i);break;default:p=d}Hl(l,p),P=p;for(_ in P)if(P.hasOwnProperty(_)){var b=P[_];_==="style"?Wl(i,b):_==="dangerouslySetInnerHTML"?(b=b?b.__html:void 0,b!=null&&ql(i,b)):_==="children"?typeof b=="string"?(l!=="textarea"||b!=="")&&Di(i,b):typeof b=="number"&&Di(i,""+b):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(s.hasOwnProperty(_)?b!=null&&_==="onScroll"&&rt("scroll",i):b!=null&&Y(i,_,b,I))}switch(l){case"input":ir(i),ih(i,d,!1);break;case"textarea":ir(i),zl(i);break;case"option":d.value!=null&&i.setAttribute("value",""+Ue(d.value));break;case"select":i.multiple=!!d.multiple,_=d.value,_!=null?ti(i,!!d.multiple,_,!1):d.defaultValue!=null&&ti(i,!!d.multiple,d.defaultValue,!0);break;default:typeof p.onClick=="function"&&(i.onclick=Dh)}switch(l){case"button":case"input":case"select":case"textarea":d=!!d.autoFocus;break e;case"img":d=!0;break e;default:d=!1}}d&&(o.flags|=4)}o.ref!==null&&(o.flags|=512,o.flags|=2097152)}return rn(o),null;case 6:if(i&&o.stateNode!=null)sw(i,o,i.memoizedProps,d);else{if(typeof d!="string"&&o.stateNode===null)throw Error(t(166));if(l=io(Eu.current),io(Vr.current),jh(o)){if(d=o.stateNode,l=o.memoizedProps,d[Dr]=o,(_=d.nodeValue!==l)&&(i=Mn,i!==null))switch(i.tag){case 3:bh(d.nodeValue,l,(i.mode&1)!==0);break;case 5:i.memoizedProps.suppressHydrationWarning!==!0&&bh(d.nodeValue,l,(i.mode&1)!==0)}_&&(o.flags|=4)}else d=(l.nodeType===9?l:l.ownerDocument).createTextNode(d),d[Dr]=o,o.stateNode=d}return rn(o),null;case 13:if(it(pt),d=o.memoizedState,i===null||i.memoizedState!==null&&i.memoizedState.dehydrated!==null){if(ut&&Ln!==null&&(o.mode&1)!==0&&(o.flags&128)===0)av(),Ra(),o.flags|=98560,_=!1;else if(_=jh(o),d!==null&&d.dehydrated!==null){if(i===null){if(!_)throw Error(t(318));if(_=o.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Dr]=o}else Ra(),(o.flags&128)===0&&(o.memoizedState=null),o.flags|=4;rn(o),_=!1}else mr!==null&&(gm(mr),mr=null),_=!0;if(!_)return o.flags&65536?o:null}return(o.flags&128)!==0?(o.lanes=l,o):(d=d!==null,d!==(i!==null&&i.memoizedState!==null)&&d&&(o.child.flags|=8192,(o.mode&1)!==0&&(i===null||(pt.current&1)!==0?Mt===0&&(Mt=3):vm())),o.updateQueue!==null&&(o.flags|=4),rn(o),null);case 4:return xa(),sm(i,o),i===null&&mu(o.stateNode.containerInfo),rn(o),null;case 10:return Dp(o.type._context),rn(o),null;case 17:return Tn(o.type)&&Oh(),rn(o),null;case 19:if(it(pt),_=o.memoizedState,_===null)return rn(o),null;if(d=(o.flags&128)!==0,I=_.rendering,I===null)if(d)Ru(_,!1);else{if(Mt!==0||i!==null&&(i.flags&128)!==0)for(i=o.child;i!==null;){if(I=Hh(i),I!==null){for(o.flags|=128,Ru(_,!1),d=I.updateQueue,d!==null&&(o.updateQueue=d,o.flags|=4),o.subtreeFlags=0,d=l,l=o.child;l!==null;)_=l,i=d,_.flags&=14680066,I=_.alternate,I===null?(_.childLanes=0,_.lanes=i,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=I.childLanes,_.lanes=I.lanes,_.child=I.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=I.memoizedProps,_.memoizedState=I.memoizedState,_.updateQueue=I.updateQueue,_.type=I.type,i=I.dependencies,_.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),l=l.sibling;return Ze(pt,pt.current&1|2),o.child}i=i.sibling}_.tail!==null&&Xe()>Oa&&(o.flags|=128,d=!0,Ru(_,!1),o.lanes=4194304)}else{if(!d)if(i=Hh(I),i!==null){if(o.flags|=128,d=!0,l=i.updateQueue,l!==null&&(o.updateQueue=l,o.flags|=4),Ru(_,!0),_.tail===null&&_.tailMode==="hidden"&&!I.alternate&&!ut)return rn(o),null}else 2*Xe()-_.renderingStartTime>Oa&&l!==1073741824&&(o.flags|=128,d=!0,Ru(_,!1),o.lanes=4194304);_.isBackwards?(I.sibling=o.child,o.child=I):(l=_.last,l!==null?l.sibling=I:o.child=I,_.last=I)}return _.tail!==null?(o=_.tail,_.rendering=o,_.tail=o.sibling,_.renderingStartTime=Xe(),o.sibling=null,l=pt.current,Ze(pt,d?l&1|2:l&1),o):(rn(o),null);case 22:case 23:return ym(),d=o.memoizedState!==null,i!==null&&i.memoizedState!==null!==d&&(o.flags|=8192),d&&(o.mode&1)!==0?(Fn&1073741824)!==0&&(rn(o),o.subtreeFlags&6&&(o.flags|=8192)):rn(o),null;case 24:return null;case 25:return null}throw Error(t(156,o.tag))}function KR(i,o){switch(Rp(o),o.tag){case 1:return Tn(o.type)&&Oh(),i=o.flags,i&65536?(o.flags=i&-65537|128,o):null;case 3:return xa(),it(En),it(tn),zp(),i=o.flags,(i&65536)!==0&&(i&128)===0?(o.flags=i&-65537|128,o):null;case 5:return jp(o),null;case 13:if(it(pt),i=o.memoizedState,i!==null&&i.dehydrated!==null){if(o.alternate===null)throw Error(t(340));Ra()}return i=o.flags,i&65536?(o.flags=i&-65537|128,o):null;case 19:return it(pt),null;case 4:return xa(),null;case 10:return Dp(o.type._context),null;case 22:case 23:return ym(),null;case 24:return null;default:return null}}var td=!1,sn=!1,QR=typeof WeakSet=="function"?WeakSet:Set,me=null;function Da(i,o){var l=i.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(d){yt(i,o,d)}else l.current=null}function om(i,o,l){try{l()}catch(d){yt(i,o,d)}}var ow=!1;function JR(i,o){if(yp=Bi,i=Ly(),cp(i)){if("selectionStart"in i)var l={start:i.selectionStart,end:i.selectionEnd};else e:{l=(l=i.ownerDocument)&&l.defaultView||window;var d=l.getSelection&&l.getSelection();if(d&&d.rangeCount!==0){l=d.anchorNode;var p=d.anchorOffset,_=d.focusNode;d=d.focusOffset;try{l.nodeType,_.nodeType}catch{l=null;break e}var I=0,P=-1,b=-1,$=0,ee=0,re=i,X=null;t:for(;;){for(var fe;re!==l||p!==0&&re.nodeType!==3||(P=I+p),re!==_||d!==0&&re.nodeType!==3||(b=I+d),re.nodeType===3&&(I+=re.nodeValue.length),(fe=re.firstChild)!==null;)X=re,re=fe;for(;;){if(re===i)break t;if(X===l&&++$===p&&(P=I),X===_&&++ee===d&&(b=I),(fe=re.nextSibling)!==null)break;re=X,X=re.parentNode}re=fe}l=P===-1||b===-1?null:{start:P,end:b}}else l=null}l=l||{start:0,end:0}}else l=null;for(vp={focusedElem:i,selectionRange:l},Bi=!1,me=o;me!==null;)if(o=me,i=o.child,(o.subtreeFlags&1028)!==0&&i!==null)i.return=o,me=i;else for(;me!==null;){o=me;try{var ge=o.alternate;if((o.flags&1024)!==0)switch(o.tag){case 0:case 11:case 15:break;case 1:if(ge!==null){var ve=ge.memoizedProps,Tt=ge.memoizedState,z=o.stateNode,O=z.getSnapshotBeforeUpdate(o.elementType===o.type?ve:gr(o.type,ve),Tt);z.__reactInternalSnapshotBeforeUpdate=O}break;case 3:var q=o.stateNode.containerInfo;q.nodeType===1?q.textContent="":q.nodeType===9&&q.documentElement&&q.removeChild(q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(ie){yt(o,o.return,ie)}if(i=o.sibling,i!==null){i.return=o.return,me=i;break}me=o.return}return ge=ow,ow=!1,ge}function Cu(i,o,l){var d=o.updateQueue;if(d=d!==null?d.lastEffect:null,d!==null){var p=d=d.next;do{if((p.tag&i)===i){var _=p.destroy;p.destroy=void 0,_!==void 0&&om(o,l,_)}p=p.next}while(p!==d)}}function nd(i,o){if(o=o.updateQueue,o=o!==null?o.lastEffect:null,o!==null){var l=o=o.next;do{if((l.tag&i)===i){var d=l.create;l.destroy=d()}l=l.next}while(l!==o)}}function am(i){var o=i.ref;if(o!==null){var l=i.stateNode;switch(i.tag){case 5:i=l;break;default:i=l}typeof o=="function"?o(i):o.current=i}}function aw(i){var o=i.alternate;o!==null&&(i.alternate=null,aw(o)),i.child=null,i.deletions=null,i.sibling=null,i.tag===5&&(o=i.stateNode,o!==null&&(delete o[Dr],delete o[_u],delete o[Tp],delete o[bR],delete o[DR])),i.stateNode=null,i.return=null,i.dependencies=null,i.memoizedProps=null,i.memoizedState=null,i.pendingProps=null,i.stateNode=null,i.updateQueue=null}function lw(i){return i.tag===5||i.tag===3||i.tag===4}function uw(i){e:for(;;){for(;i.sibling===null;){if(i.return===null||lw(i.return))return null;i=i.return}for(i.sibling.return=i.return,i=i.sibling;i.tag!==5&&i.tag!==6&&i.tag!==18;){if(i.flags&2||i.child===null||i.tag===4)continue e;i.child.return=i,i=i.child}if(!(i.flags&2))return i.stateNode}}function lm(i,o,l){var d=i.tag;if(d===5||d===6)i=i.stateNode,o?l.nodeType===8?l.parentNode.insertBefore(i,o):l.insertBefore(i,o):(l.nodeType===8?(o=l.parentNode,o.insertBefore(i,l)):(o=l,o.appendChild(i)),l=l._reactRootContainer,l!=null||o.onclick!==null||(o.onclick=Dh));else if(d!==4&&(i=i.child,i!==null))for(lm(i,o,l),i=i.sibling;i!==null;)lm(i,o,l),i=i.sibling}function um(i,o,l){var d=i.tag;if(d===5||d===6)i=i.stateNode,o?l.insertBefore(i,o):l.appendChild(i);else if(d!==4&&(i=i.child,i!==null))for(um(i,o,l),i=i.sibling;i!==null;)um(i,o,l),i=i.sibling}var Qt=null,_r=!1;function Ji(i,o,l){for(l=l.child;l!==null;)cw(i,o,l),l=l.sibling}function cw(i,o,l){if(bn&&typeof bn.onCommitFiberUnmount=="function")try{bn.onCommitFiberUnmount(Gs,l)}catch{}switch(l.tag){case 5:sn||Da(l,o);case 6:var d=Qt,p=_r;Qt=null,Ji(i,o,l),Qt=d,_r=p,Qt!==null&&(_r?(i=Qt,l=l.stateNode,i.nodeType===8?i.parentNode.removeChild(l):i.removeChild(l)):Qt.removeChild(l.stateNode));break;case 18:Qt!==null&&(_r?(i=Qt,l=l.stateNode,i.nodeType===8?Ep(i.parentNode,l):i.nodeType===1&&Ep(i,l),dr(i)):Ep(Qt,l.stateNode));break;case 4:d=Qt,p=_r,Qt=l.stateNode.containerInfo,_r=!0,Ji(i,o,l),Qt=d,_r=p;break;case 0:case 11:case 14:case 15:if(!sn&&(d=l.updateQueue,d!==null&&(d=d.lastEffect,d!==null))){p=d=d.next;do{var _=p,I=_.destroy;_=_.tag,I!==void 0&&((_&2)!==0||(_&4)!==0)&&om(l,o,I),p=p.next}while(p!==d)}Ji(i,o,l);break;case 1:if(!sn&&(Da(l,o),d=l.stateNode,typeof d.componentWillUnmount=="function"))try{d.props=l.memoizedProps,d.state=l.memoizedState,d.componentWillUnmount()}catch(P){yt(l,o,P)}Ji(i,o,l);break;case 21:Ji(i,o,l);break;case 22:l.mode&1?(sn=(d=sn)||l.memoizedState!==null,Ji(i,o,l),sn=d):Ji(i,o,l);break;default:Ji(i,o,l)}}function hw(i){var o=i.updateQueue;if(o!==null){i.updateQueue=null;var l=i.stateNode;l===null&&(l=i.stateNode=new QR),o.forEach(function(d){var p=s0.bind(null,i,d);l.has(d)||(l.add(d),d.then(p,p))})}}function yr(i,o){var l=o.deletions;if(l!==null)for(var d=0;d<l.length;d++){var p=l[d];try{var _=i,I=o,P=I;e:for(;P!==null;){switch(P.tag){case 5:Qt=P.stateNode,_r=!1;break e;case 3:Qt=P.stateNode.containerInfo,_r=!0;break e;case 4:Qt=P.stateNode.containerInfo,_r=!0;break e}P=P.return}if(Qt===null)throw Error(t(160));cw(_,I,p),Qt=null,_r=!1;var b=p.alternate;b!==null&&(b.return=null),p.return=null}catch($){yt(p,o,$)}}if(o.subtreeFlags&12854)for(o=o.child;o!==null;)dw(o,i),o=o.sibling}function dw(i,o){var l=i.alternate,d=i.flags;switch(i.tag){case 0:case 11:case 14:case 15:if(yr(o,i),Mr(i),d&4){try{Cu(3,i,i.return),nd(3,i)}catch(ve){yt(i,i.return,ve)}try{Cu(5,i,i.return)}catch(ve){yt(i,i.return,ve)}}break;case 1:yr(o,i),Mr(i),d&512&&l!==null&&Da(l,l.return);break;case 5:if(yr(o,i),Mr(i),d&512&&l!==null&&Da(l,l.return),i.flags&32){var p=i.stateNode;try{Di(p,"")}catch(ve){yt(i,i.return,ve)}}if(d&4&&(p=i.stateNode,p!=null)){var _=i.memoizedProps,I=l!==null?l.memoizedProps:_,P=i.type,b=i.updateQueue;if(i.updateQueue=null,b!==null)try{P==="input"&&_.type==="radio"&&_.name!=null&&Ul(p,_),Kl(P,I);var $=Kl(P,_);for(I=0;I<b.length;I+=2){var ee=b[I],re=b[I+1];ee==="style"?Wl(p,re):ee==="dangerouslySetInnerHTML"?ql(p,re):ee==="children"?Di(p,re):Y(p,ee,re,$)}switch(P){case"input":jl(p,_);break;case"textarea":Qo(p,_);break;case"select":var X=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var fe=_.value;fe!=null?ti(p,!!_.multiple,fe,!1):X!==!!_.multiple&&(_.defaultValue!=null?ti(p,!!_.multiple,_.defaultValue,!0):ti(p,!!_.multiple,_.multiple?[]:"",!1))}p[_u]=_}catch(ve){yt(i,i.return,ve)}}break;case 6:if(yr(o,i),Mr(i),d&4){if(i.stateNode===null)throw Error(t(162));p=i.stateNode,_=i.memoizedProps;try{p.nodeValue=_}catch(ve){yt(i,i.return,ve)}}break;case 3:if(yr(o,i),Mr(i),d&4&&l!==null&&l.memoizedState.isDehydrated)try{dr(o.containerInfo)}catch(ve){yt(i,i.return,ve)}break;case 4:yr(o,i),Mr(i);break;case 13:yr(o,i),Mr(i),p=i.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(dm=Xe())),d&4&&hw(i);break;case 22:if(ee=l!==null&&l.memoizedState!==null,i.mode&1?(sn=($=sn)||ee,yr(o,i),sn=$):yr(o,i),Mr(i),d&8192){if($=i.memoizedState!==null,(i.stateNode.isHidden=$)&&!ee&&(i.mode&1)!==0)for(me=i,ee=i.child;ee!==null;){for(re=me=ee;me!==null;){switch(X=me,fe=X.child,X.tag){case 0:case 11:case 14:case 15:Cu(4,X,X.return);break;case 1:Da(X,X.return);var ge=X.stateNode;if(typeof ge.componentWillUnmount=="function"){d=X,l=X.return;try{o=d,ge.props=o.memoizedProps,ge.state=o.memoizedState,ge.componentWillUnmount()}catch(ve){yt(d,l,ve)}}break;case 5:Da(X,X.return);break;case 22:if(X.memoizedState!==null){mw(re);continue}}fe!==null?(fe.return=X,me=fe):mw(re)}ee=ee.sibling}e:for(ee=null,re=i;;){if(re.tag===5){if(ee===null){ee=re;try{p=re.stateNode,$?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(P=re.stateNode,b=re.memoizedProps.style,I=b!=null&&b.hasOwnProperty("display")?b.display:null,P.style.display=$l("display",I))}catch(ve){yt(i,i.return,ve)}}}else if(re.tag===6){if(ee===null)try{re.stateNode.nodeValue=$?"":re.memoizedProps}catch(ve){yt(i,i.return,ve)}}else if((re.tag!==22&&re.tag!==23||re.memoizedState===null||re===i)&&re.child!==null){re.child.return=re,re=re.child;continue}if(re===i)break e;for(;re.sibling===null;){if(re.return===null||re.return===i)break e;ee===re&&(ee=null),re=re.return}ee===re&&(ee=null),re.sibling.return=re.return,re=re.sibling}}break;case 19:yr(o,i),Mr(i),d&4&&hw(i);break;case 21:break;default:yr(o,i),Mr(i)}}function Mr(i){var o=i.flags;if(o&2){try{e:{for(var l=i.return;l!==null;){if(lw(l)){var d=l;break e}l=l.return}throw Error(t(160))}switch(d.tag){case 5:var p=d.stateNode;d.flags&32&&(Di(p,""),d.flags&=-33);var _=uw(i);um(i,_,p);break;case 3:case 4:var I=d.stateNode.containerInfo,P=uw(i);lm(i,P,I);break;default:throw Error(t(161))}}catch(b){yt(i,i.return,b)}i.flags&=-3}o&4096&&(i.flags&=-4097)}function YR(i,o,l){me=i,fw(i)}function fw(i,o,l){for(var d=(i.mode&1)!==0;me!==null;){var p=me,_=p.child;if(p.tag===22&&d){var I=p.memoizedState!==null||td;if(!I){var P=p.alternate,b=P!==null&&P.memoizedState!==null||sn;P=td;var $=sn;if(td=I,(sn=b)&&!$)for(me=p;me!==null;)I=me,b=I.child,I.tag===22&&I.memoizedState!==null?gw(p):b!==null?(b.return=I,me=b):gw(p);for(;_!==null;)me=_,fw(_),_=_.sibling;me=p,td=P,sn=$}pw(i)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,me=_):pw(i)}}function pw(i){for(;me!==null;){var o=me;if((o.flags&8772)!==0){var l=o.alternate;try{if((o.flags&8772)!==0)switch(o.tag){case 0:case 11:case 15:sn||nd(5,o);break;case 1:var d=o.stateNode;if(o.flags&4&&!sn)if(l===null)d.componentDidMount();else{var p=o.elementType===o.type?l.memoizedProps:gr(o.type,l.memoizedProps);d.componentDidUpdate(p,l.memoizedState,d.__reactInternalSnapshotBeforeUpdate)}var _=o.updateQueue;_!==null&&hv(o,_,d);break;case 3:var I=o.updateQueue;if(I!==null){if(l=null,o.child!==null)switch(o.child.tag){case 5:l=o.child.stateNode;break;case 1:l=o.child.stateNode}hv(o,I,l)}break;case 5:var P=o.stateNode;if(l===null&&o.flags&4){l=P;var b=o.memoizedProps;switch(o.type){case"button":case"input":case"select":case"textarea":b.autoFocus&&l.focus();break;case"img":b.src&&(l.src=b.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(o.memoizedState===null){var $=o.alternate;if($!==null){var ee=$.memoizedState;if(ee!==null){var re=ee.dehydrated;re!==null&&dr(re)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}sn||o.flags&512&&am(o)}catch(X){yt(o,o.return,X)}}if(o===i){me=null;break}if(l=o.sibling,l!==null){l.return=o.return,me=l;break}me=o.return}}function mw(i){for(;me!==null;){var o=me;if(o===i){me=null;break}var l=o.sibling;if(l!==null){l.return=o.return,me=l;break}me=o.return}}function gw(i){for(;me!==null;){var o=me;try{switch(o.tag){case 0:case 11:case 15:var l=o.return;try{nd(4,o)}catch(b){yt(o,l,b)}break;case 1:var d=o.stateNode;if(typeof d.componentDidMount=="function"){var p=o.return;try{d.componentDidMount()}catch(b){yt(o,p,b)}}var _=o.return;try{am(o)}catch(b){yt(o,_,b)}break;case 5:var I=o.return;try{am(o)}catch(b){yt(o,I,b)}}}catch(b){yt(o,o.return,b)}if(o===i){me=null;break}var P=o.sibling;if(P!==null){P.return=o.return,me=P;break}me=o.return}}var XR=Math.ceil,rd=le.ReactCurrentDispatcher,cm=le.ReactCurrentOwner,Zn=le.ReactCurrentBatchConfig,qe=0,zt=null,Ct=null,Jt=0,Fn=0,Va=Wi(0),Mt=0,ku=null,oo=0,id=0,hm=0,Nu=null,An=null,dm=0,Oa=1/0,gi=null,sd=!1,fm=null,Yi=null,od=!1,Xi=null,ad=0,xu=0,pm=null,ld=-1,ud=0;function pn(){return(qe&6)!==0?Xe():ld!==-1?ld:ld=Xe()}function Zi(i){return(i.mode&1)===0?1:(qe&2)!==0&&Jt!==0?Jt&-Jt:OR.transition!==null?(ud===0&&(ud=Ks()),ud):(i=je,i!==0||(i=window.event,i=i===void 0?16:su(i.type)),i)}function vr(i,o,l,d){if(50<xu)throw xu=0,pm=null,Error(t(185));Li(i,l,d),((qe&2)===0||i!==zt)&&(i===zt&&((qe&2)===0&&(id|=l),Mt===4&&es(i,Jt)),Pn(i,d),l===1&&qe===0&&(o.mode&1)===0&&(Oa=Xe()+500,Lh&&Hi()))}function Pn(i,o){var l=i.callbackNode;ii(i,o);var d=Hs(i,i===zt?Jt:0);if(d===0)l!==null&&eu(l),i.callbackNode=null,i.callbackPriority=0;else if(o=d&-d,i.callbackPriority!==o){if(l!=null&&eu(l),o===1)i.tag===0?VR(yw.bind(null,i)):nv(yw.bind(null,i)),NR(function(){(qe&6)===0&&Hi()}),l=null;else{switch(Ui(d)){case 1:l=Ws;break;case 4:l=Vi;break;case 16:l=Gn;break;case 536870912:l=uh;break;default:l=Gn}l=Pw(l,_w.bind(null,i))}i.callbackPriority=o,i.callbackNode=l}}function _w(i,o){if(ld=-1,ud=0,(qe&6)!==0)throw Error(t(327));var l=i.callbackNode;if(Ma()&&i.callbackNode!==l)return null;var d=Hs(i,i===zt?Jt:0);if(d===0)return null;if((d&30)!==0||(d&i.expiredLanes)!==0||o)o=cd(i,d);else{o=d;var p=qe;qe|=2;var _=ww();(zt!==i||Jt!==o)&&(gi=null,Oa=Xe()+500,lo(i,o));do try{t0();break}catch(P){vw(i,P)}while(!0);bp(),rd.current=_,qe=p,Ct!==null?o=0:(zt=null,Jt=0,o=Mt)}if(o!==0){if(o===2&&(p=Dn(i),p!==0&&(d=p,o=mm(i,p))),o===1)throw l=ku,lo(i,0),es(i,d),Pn(i,Xe()),l;if(o===6)es(i,d);else{if(p=i.current.alternate,(d&30)===0&&!ZR(p)&&(o=cd(i,d),o===2&&(_=Dn(i),_!==0&&(d=_,o=mm(i,_))),o===1))throw l=ku,lo(i,0),es(i,d),Pn(i,Xe()),l;switch(i.finishedWork=p,i.finishedLanes=d,o){case 0:case 1:throw Error(t(345));case 2:uo(i,An,gi);break;case 3:if(es(i,d),(d&130023424)===d&&(o=dm+500-Xe(),10<o)){if(Hs(i,0)!==0)break;if(p=i.suspendedLanes,(p&d)!==d){pn(),i.pingedLanes|=i.suspendedLanes&p;break}i.timeoutHandle=Ip(uo.bind(null,i,An,gi),o);break}uo(i,An,gi);break;case 4:if(es(i,d),(d&4194240)===d)break;for(o=i.eventTimes,p=-1;0<d;){var I=31-hn(d);_=1<<I,I=o[I],I>p&&(p=I),d&=~_}if(d=p,d=Xe()-d,d=(120>d?120:480>d?480:1080>d?1080:1920>d?1920:3e3>d?3e3:4320>d?4320:1960*XR(d/1960))-d,10<d){i.timeoutHandle=Ip(uo.bind(null,i,An,gi),d);break}uo(i,An,gi);break;case 5:uo(i,An,gi);break;default:throw Error(t(329))}}}return Pn(i,Xe()),i.callbackNode===l?_w.bind(null,i):null}function mm(i,o){var l=Nu;return i.current.memoizedState.isDehydrated&&(lo(i,o).flags|=256),i=cd(i,o),i!==2&&(o=An,An=l,o!==null&&gm(o)),i}function gm(i){An===null?An=i:An.push.apply(An,i)}function ZR(i){for(var o=i;;){if(o.flags&16384){var l=o.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var d=0;d<l.length;d++){var p=l[d],_=p.getSnapshot;p=p.value;try{if(!pr(_(),p))return!1}catch{return!1}}}if(l=o.child,o.subtreeFlags&16384&&l!==null)l.return=o,o=l;else{if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return!0;o=o.return}o.sibling.return=o.return,o=o.sibling}}return!0}function es(i,o){for(o&=~hm,o&=~id,i.suspendedLanes|=o,i.pingedLanes&=~o,i=i.expirationTimes;0<o;){var l=31-hn(o),d=1<<l;i[l]=-1,o&=~d}}function yw(i){if((qe&6)!==0)throw Error(t(327));Ma();var o=Hs(i,0);if((o&1)===0)return Pn(i,Xe()),null;var l=cd(i,o);if(i.tag!==0&&l===2){var d=Dn(i);d!==0&&(o=d,l=mm(i,d))}if(l===1)throw l=ku,lo(i,0),es(i,o),Pn(i,Xe()),l;if(l===6)throw Error(t(345));return i.finishedWork=i.current.alternate,i.finishedLanes=o,uo(i,An,gi),Pn(i,Xe()),null}function _m(i,o){var l=qe;qe|=1;try{return i(o)}finally{qe=l,qe===0&&(Oa=Xe()+500,Lh&&Hi())}}function ao(i){Xi!==null&&Xi.tag===0&&(qe&6)===0&&Ma();var o=qe;qe|=1;var l=Zn.transition,d=je;try{if(Zn.transition=null,je=1,i)return i()}finally{je=d,Zn.transition=l,qe=o,(qe&6)===0&&Hi()}}function ym(){Fn=Va.current,it(Va)}function lo(i,o){i.finishedWork=null,i.finishedLanes=0;var l=i.timeoutHandle;if(l!==-1&&(i.timeoutHandle=-1,kR(l)),Ct!==null)for(l=Ct.return;l!==null;){var d=l;switch(Rp(d),d.tag){case 1:d=d.type.childContextTypes,d!=null&&Oh();break;case 3:xa(),it(En),it(tn),zp();break;case 5:jp(d);break;case 4:xa();break;case 13:it(pt);break;case 19:it(pt);break;case 10:Dp(d.type._context);break;case 22:case 23:ym()}l=l.return}if(zt=i,Ct=i=ts(i.current,null),Jt=Fn=o,Mt=0,ku=null,hm=id=oo=0,An=Nu=null,ro!==null){for(o=0;o<ro.length;o++)if(l=ro[o],d=l.interleaved,d!==null){l.interleaved=null;var p=d.next,_=l.pending;if(_!==null){var I=_.next;_.next=p,d.next=I}l.pending=d}ro=null}return i}function vw(i,o){do{var l=Ct;try{if(bp(),Kh.current=Xh,Qh){for(var d=mt.memoizedState;d!==null;){var p=d.queue;p!==null&&(p.pending=null),d=d.next}Qh=!1}if(so=0,Bt=Ot=mt=null,Tu=!1,Su=0,cm.current=null,l===null||l.return===null){Mt=1,ku=o,Ct=null;break}e:{var _=i,I=l.return,P=l,b=o;if(o=Jt,P.flags|=32768,b!==null&&typeof b=="object"&&typeof b.then=="function"){var $=b,ee=P,re=ee.tag;if((ee.mode&1)===0&&(re===0||re===11||re===15)){var X=ee.alternate;X?(ee.updateQueue=X.updateQueue,ee.memoizedState=X.memoizedState,ee.lanes=X.lanes):(ee.updateQueue=null,ee.memoizedState=null)}var fe=$v(I);if(fe!==null){fe.flags&=-257,Wv(fe,I,P,_,o),fe.mode&1&&qv(_,$,o),o=fe,b=$;var ge=o.updateQueue;if(ge===null){var ve=new Set;ve.add(b),o.updateQueue=ve}else ge.add(b);break e}else{if((o&1)===0){qv(_,$,o),vm();break e}b=Error(t(426))}}else if(ut&&P.mode&1){var Tt=$v(I);if(Tt!==null){(Tt.flags&65536)===0&&(Tt.flags|=256),Wv(Tt,I,P,_,o),Np(ba(b,P));break e}}_=b=ba(b,P),Mt!==4&&(Mt=2),Nu===null?Nu=[_]:Nu.push(_),_=I;do{switch(_.tag){case 3:_.flags|=65536,o&=-o,_.lanes|=o;var z=Bv(_,b,o);cv(_,z);break e;case 1:P=b;var O=_.type,q=_.stateNode;if((_.flags&128)===0&&(typeof O.getDerivedStateFromError=="function"||q!==null&&typeof q.componentDidCatch=="function"&&(Yi===null||!Yi.has(q)))){_.flags|=65536,o&=-o,_.lanes|=o;var ie=zv(_,P,o);cv(_,ie);break e}}_=_.return}while(_!==null)}Ew(l)}catch(we){o=we,Ct===l&&l!==null&&(Ct=l=l.return);continue}break}while(!0)}function ww(){var i=rd.current;return rd.current=Xh,i===null?Xh:i}function vm(){(Mt===0||Mt===3||Mt===2)&&(Mt=4),zt===null||(oo&268435455)===0&&(id&268435455)===0||es(zt,Jt)}function cd(i,o){var l=qe;qe|=2;var d=ww();(zt!==i||Jt!==o)&&(gi=null,lo(i,o));do try{e0();break}catch(p){vw(i,p)}while(!0);if(bp(),qe=l,rd.current=d,Ct!==null)throw Error(t(261));return zt=null,Jt=0,Mt}function e0(){for(;Ct!==null;)Iw(Ct)}function t0(){for(;Ct!==null&&!ah();)Iw(Ct)}function Iw(i){var o=Aw(i.alternate,i,Fn);i.memoizedProps=i.pendingProps,o===null?Ew(i):Ct=o,cm.current=null}function Ew(i){var o=i;do{var l=o.alternate;if(i=o.return,(o.flags&32768)===0){if(l=HR(l,o,Fn),l!==null){Ct=l;return}}else{if(l=KR(l,o),l!==null){l.flags&=32767,Ct=l;return}if(i!==null)i.flags|=32768,i.subtreeFlags=0,i.deletions=null;else{Mt=6,Ct=null;return}}if(o=o.sibling,o!==null){Ct=o;return}Ct=o=i}while(o!==null);Mt===0&&(Mt=5)}function uo(i,o,l){var d=je,p=Zn.transition;try{Zn.transition=null,je=1,n0(i,o,l,d)}finally{Zn.transition=p,je=d}return null}function n0(i,o,l,d){do Ma();while(Xi!==null);if((qe&6)!==0)throw Error(t(327));l=i.finishedWork;var p=i.finishedLanes;if(l===null)return null;if(i.finishedWork=null,i.finishedLanes=0,l===i.current)throw Error(t(177));i.callbackNode=null,i.callbackPriority=0;var _=l.lanes|l.childLanes;if(Je(i,_),i===zt&&(Ct=zt=null,Jt=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||od||(od=!0,Pw(Gn,function(){return Ma(),null})),_=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||_){_=Zn.transition,Zn.transition=null;var I=je;je=1;var P=qe;qe|=4,cm.current=null,JR(i,l),dw(l,i),ER(vp),Bi=!!yp,vp=yp=null,i.current=l,YR(l),np(),qe=P,je=I,Zn.transition=_}else i.current=l;if(od&&(od=!1,Xi=i,ad=p),_=i.pendingLanes,_===0&&(Yi=null),ch(l.stateNode),Pn(i,Xe()),o!==null)for(d=i.onRecoverableError,l=0;l<o.length;l++)p=o[l],d(p.value,{componentStack:p.stack,digest:p.digest});if(sd)throw sd=!1,i=fm,fm=null,i;return(ad&1)!==0&&i.tag!==0&&Ma(),_=i.pendingLanes,(_&1)!==0?i===pm?xu++:(xu=0,pm=i):xu=0,Hi(),null}function Ma(){if(Xi!==null){var i=Ui(ad),o=Zn.transition,l=je;try{if(Zn.transition=null,je=16>i?16:i,Xi===null)var d=!1;else{if(i=Xi,Xi=null,ad=0,(qe&6)!==0)throw Error(t(331));var p=qe;for(qe|=4,me=i.current;me!==null;){var _=me,I=_.child;if((me.flags&16)!==0){var P=_.deletions;if(P!==null){for(var b=0;b<P.length;b++){var $=P[b];for(me=$;me!==null;){var ee=me;switch(ee.tag){case 0:case 11:case 15:Cu(8,ee,_)}var re=ee.child;if(re!==null)re.return=ee,me=re;else for(;me!==null;){ee=me;var X=ee.sibling,fe=ee.return;if(aw(ee),ee===$){me=null;break}if(X!==null){X.return=fe,me=X;break}me=fe}}}var ge=_.alternate;if(ge!==null){var ve=ge.child;if(ve!==null){ge.child=null;do{var Tt=ve.sibling;ve.sibling=null,ve=Tt}while(ve!==null)}}me=_}}if((_.subtreeFlags&2064)!==0&&I!==null)I.return=_,me=I;else e:for(;me!==null;){if(_=me,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:Cu(9,_,_.return)}var z=_.sibling;if(z!==null){z.return=_.return,me=z;break e}me=_.return}}var O=i.current;for(me=O;me!==null;){I=me;var q=I.child;if((I.subtreeFlags&2064)!==0&&q!==null)q.return=I,me=q;else e:for(I=O;me!==null;){if(P=me,(P.flags&2048)!==0)try{switch(P.tag){case 0:case 11:case 15:nd(9,P)}}catch(we){yt(P,P.return,we)}if(P===I){me=null;break e}var ie=P.sibling;if(ie!==null){ie.return=P.return,me=ie;break e}me=P.return}}if(qe=p,Hi(),bn&&typeof bn.onPostCommitFiberRoot=="function")try{bn.onPostCommitFiberRoot(Gs,i)}catch{}d=!0}return d}finally{je=l,Zn.transition=o}}return!1}function Tw(i,o,l){o=ba(l,o),o=Bv(i,o,1),i=Qi(i,o,1),o=pn(),i!==null&&(Li(i,1,o),Pn(i,o))}function yt(i,o,l){if(i.tag===3)Tw(i,i,l);else for(;o!==null;){if(o.tag===3){Tw(o,i,l);break}else if(o.tag===1){var d=o.stateNode;if(typeof o.type.getDerivedStateFromError=="function"||typeof d.componentDidCatch=="function"&&(Yi===null||!Yi.has(d))){i=ba(l,i),i=zv(o,i,1),o=Qi(o,i,1),i=pn(),o!==null&&(Li(o,1,i),Pn(o,i));break}}o=o.return}}function r0(i,o,l){var d=i.pingCache;d!==null&&d.delete(o),o=pn(),i.pingedLanes|=i.suspendedLanes&l,zt===i&&(Jt&l)===l&&(Mt===4||Mt===3&&(Jt&130023424)===Jt&&500>Xe()-dm?lo(i,0):hm|=l),Pn(i,o)}function Sw(i,o){o===0&&((i.mode&1)===0?o=1:(o=sa,sa<<=1,(sa&130023424)===0&&(sa=4194304)));var l=pn();i=fi(i,o),i!==null&&(Li(i,o,l),Pn(i,l))}function i0(i){var o=i.memoizedState,l=0;o!==null&&(l=o.retryLane),Sw(i,l)}function s0(i,o){var l=0;switch(i.tag){case 13:var d=i.stateNode,p=i.memoizedState;p!==null&&(l=p.retryLane);break;case 19:d=i.stateNode;break;default:throw Error(t(314))}d!==null&&d.delete(o),Sw(i,l)}var Aw;Aw=function(i,o,l){if(i!==null)if(i.memoizedProps!==o.pendingProps||En.current)Sn=!0;else{if((i.lanes&l)===0&&(o.flags&128)===0)return Sn=!1,GR(i,o,l);Sn=(i.flags&131072)!==0}else Sn=!1,ut&&(o.flags&1048576)!==0&&rv(o,Uh,o.index);switch(o.lanes=0,o.tag){case 2:var d=o.type;ed(i,o),i=o.pendingProps;var p=Sa(o,tn.current);ka(o,l),p=Wp(null,o,d,i,p,l);var _=Gp();return o.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(o.tag=1,o.memoizedState=null,o.updateQueue=null,Tn(d)?(_=!0,Mh(o)):_=!1,o.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Mp(o),p.updater=Wh,o.stateNode=p,p._reactInternals=o,Fp(o,d,i,l),o=em(null,o,d,!0,_,l)):(o.tag=0,ut&&_&&Pp(o),fn(null,o,p,l),o=o.child),o;case 16:d=o.elementType;e:{switch(ed(i,o),i=o.pendingProps,p=d._init,d=p(d._payload),o.type=d,p=o.tag=a0(d),i=gr(d,i),p){case 0:o=Zp(null,o,d,i,l);break e;case 1:o=Yv(null,o,d,i,l);break e;case 11:o=Gv(null,o,d,i,l);break e;case 14:o=Hv(null,o,d,gr(d.type,i),l);break e}throw Error(t(306,d,""))}return o;case 0:return d=o.type,p=o.pendingProps,p=o.elementType===d?p:gr(d,p),Zp(i,o,d,p,l);case 1:return d=o.type,p=o.pendingProps,p=o.elementType===d?p:gr(d,p),Yv(i,o,d,p,l);case 3:e:{if(Xv(o),i===null)throw Error(t(387));d=o.pendingProps,_=o.memoizedState,p=_.element,uv(i,o),$h(o,d,null,l);var I=o.memoizedState;if(d=I.element,_.isDehydrated)if(_={element:d,isDehydrated:!1,cache:I.cache,pendingSuspenseBoundaries:I.pendingSuspenseBoundaries,transitions:I.transitions},o.updateQueue.baseState=_,o.memoizedState=_,o.flags&256){p=ba(Error(t(423)),o),o=Zv(i,o,d,l,p);break e}else if(d!==p){p=ba(Error(t(424)),o),o=Zv(i,o,d,l,p);break e}else for(Ln=$i(o.stateNode.containerInfo.firstChild),Mn=o,ut=!0,mr=null,l=yv(o,null,d,l),o.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Ra(),d===p){o=mi(i,o,l);break e}fn(i,o,d,l)}o=o.child}return o;case 5:return vv(o),i===null&&kp(o),d=o.type,p=o.pendingProps,_=i!==null?i.memoizedProps:null,I=p.children,wp(d,p)?I=null:_!==null&&wp(d,_)&&(o.flags|=32),Jv(i,o),fn(i,o,I,l),o.child;case 6:return i===null&&kp(o),null;case 13:return ew(i,o,l);case 4:return Up(o,o.stateNode.containerInfo),d=o.pendingProps,i===null?o.child=Na(o,null,d,l):fn(i,o,d,l),o.child;case 11:return d=o.type,p=o.pendingProps,p=o.elementType===d?p:gr(d,p),Gv(i,o,d,p,l);case 7:return fn(i,o,o.pendingProps,l),o.child;case 8:return fn(i,o,o.pendingProps.children,l),o.child;case 12:return fn(i,o,o.pendingProps.children,l),o.child;case 10:e:{if(d=o.type._context,p=o.pendingProps,_=o.memoizedProps,I=p.value,Ze(Bh,d._currentValue),d._currentValue=I,_!==null)if(pr(_.value,I)){if(_.children===p.children&&!En.current){o=mi(i,o,l);break e}}else for(_=o.child,_!==null&&(_.return=o);_!==null;){var P=_.dependencies;if(P!==null){I=_.child;for(var b=P.firstContext;b!==null;){if(b.context===d){if(_.tag===1){b=pi(-1,l&-l),b.tag=2;var $=_.updateQueue;if($!==null){$=$.shared;var ee=$.pending;ee===null?b.next=b:(b.next=ee.next,ee.next=b),$.pending=b}}_.lanes|=l,b=_.alternate,b!==null&&(b.lanes|=l),Vp(_.return,l,o),P.lanes|=l;break}b=b.next}}else if(_.tag===10)I=_.type===o.type?null:_.child;else if(_.tag===18){if(I=_.return,I===null)throw Error(t(341));I.lanes|=l,P=I.alternate,P!==null&&(P.lanes|=l),Vp(I,l,o),I=_.sibling}else I=_.child;if(I!==null)I.return=_;else for(I=_;I!==null;){if(I===o){I=null;break}if(_=I.sibling,_!==null){_.return=I.return,I=_;break}I=I.return}_=I}fn(i,o,p.children,l),o=o.child}return o;case 9:return p=o.type,d=o.pendingProps.children,ka(o,l),p=Yn(p),d=d(p),o.flags|=1,fn(i,o,d,l),o.child;case 14:return d=o.type,p=gr(d,o.pendingProps),p=gr(d.type,p),Hv(i,o,d,p,l);case 15:return Kv(i,o,o.type,o.pendingProps,l);case 17:return d=o.type,p=o.pendingProps,p=o.elementType===d?p:gr(d,p),ed(i,o),o.tag=1,Tn(d)?(i=!0,Mh(o)):i=!1,ka(o,l),pv(o,d,p),Fp(o,d,p,l),em(null,o,d,!0,i,l);case 19:return nw(i,o,l);case 22:return Qv(i,o,l)}throw Error(t(156,o.tag))};function Pw(i,o){return ra(i,o)}function o0(i,o,l,d){this.tag=i,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=o,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=d,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function er(i,o,l,d){return new o0(i,o,l,d)}function wm(i){return i=i.prototype,!(!i||!i.isReactComponent)}function a0(i){if(typeof i=="function")return wm(i)?1:0;if(i!=null){if(i=i.$$typeof,i===F)return 11;if(i===Me)return 14}return 2}function ts(i,o){var l=i.alternate;return l===null?(l=er(i.tag,o,i.key,i.mode),l.elementType=i.elementType,l.type=i.type,l.stateNode=i.stateNode,l.alternate=i,i.alternate=l):(l.pendingProps=o,l.type=i.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=i.flags&14680064,l.childLanes=i.childLanes,l.lanes=i.lanes,l.child=i.child,l.memoizedProps=i.memoizedProps,l.memoizedState=i.memoizedState,l.updateQueue=i.updateQueue,o=i.dependencies,l.dependencies=o===null?null:{lanes:o.lanes,firstContext:o.firstContext},l.sibling=i.sibling,l.index=i.index,l.ref=i.ref,l}function hd(i,o,l,d,p,_){var I=2;if(d=i,typeof i=="function")wm(i)&&(I=1);else if(typeof i=="string")I=5;else e:switch(i){case D:return co(l.children,p,_,o);case S:I=8,p|=8;break;case k:return i=er(12,l,o,p|2),i.elementType=k,i.lanes=_,i;case C:return i=er(13,l,o,p),i.elementType=C,i.lanes=_,i;case nt:return i=er(19,l,o,p),i.elementType=nt,i.lanes=_,i;case pe:return dd(l,p,_,o);default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case x:I=10;break e;case M:I=9;break e;case F:I=11;break e;case Me:I=14;break e;case ot:I=16,d=null;break e}throw Error(t(130,i==null?i:typeof i,""))}return o=er(I,l,o,p),o.elementType=i,o.type=d,o.lanes=_,o}function co(i,o,l,d){return i=er(7,i,d,o),i.lanes=l,i}function dd(i,o,l,d){return i=er(22,i,d,o),i.elementType=pe,i.lanes=l,i.stateNode={isHidden:!1},i}function Im(i,o,l){return i=er(6,i,null,o),i.lanes=l,i}function Em(i,o,l){return o=er(4,i.children!==null?i.children:[],i.key,o),o.lanes=l,o.stateNode={containerInfo:i.containerInfo,pendingChildren:null,implementation:i.implementation},o}function l0(i,o,l,d,p){this.tag=o,this.containerInfo=i,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mi(0),this.expirationTimes=Mi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mi(0),this.identifierPrefix=d,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Tm(i,o,l,d,p,_,I,P,b){return i=new l0(i,o,l,P,b),o===1?(o=1,_===!0&&(o|=8)):o=0,_=er(3,null,null,o),i.current=_,_.stateNode=i,_.memoizedState={element:d,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mp(_),i}function u0(i,o,l){var d=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ye,key:d==null?null:""+d,children:i,containerInfo:o,implementation:l}}function Rw(i){if(!i)return Gi;i=i._reactInternals;e:{if(ar(i)!==i||i.tag!==1)throw Error(t(170));var o=i;do{switch(o.tag){case 3:o=o.stateNode.context;break e;case 1:if(Tn(o.type)){o=o.stateNode.__reactInternalMemoizedMergedChildContext;break e}}o=o.return}while(o!==null);throw Error(t(171))}if(i.tag===1){var l=i.type;if(Tn(l))return ev(i,l,o)}return o}function Cw(i,o,l,d,p,_,I,P,b){return i=Tm(l,d,!0,i,p,_,I,P,b),i.context=Rw(null),l=i.current,d=pn(),p=Zi(l),_=pi(d,p),_.callback=o??null,Qi(l,_,p),i.current.lanes=p,Li(i,p,d),Pn(i,d),i}function fd(i,o,l,d){var p=o.current,_=pn(),I=Zi(p);return l=Rw(l),o.context===null?o.context=l:o.pendingContext=l,o=pi(_,I),o.payload={element:i},d=d===void 0?null:d,d!==null&&(o.callback=d),i=Qi(p,o,I),i!==null&&(vr(i,p,I,_),qh(i,p,I)),I}function pd(i){if(i=i.current,!i.child)return null;switch(i.child.tag){case 5:return i.child.stateNode;default:return i.child.stateNode}}function kw(i,o){if(i=i.memoizedState,i!==null&&i.dehydrated!==null){var l=i.retryLane;i.retryLane=l!==0&&l<o?l:o}}function Sm(i,o){kw(i,o),(i=i.alternate)&&kw(i,o)}function c0(){return null}var Nw=typeof reportError=="function"?reportError:function(i){console.error(i)};function Am(i){this._internalRoot=i}md.prototype.render=Am.prototype.render=function(i){var o=this._internalRoot;if(o===null)throw Error(t(409));fd(i,o,null,null)},md.prototype.unmount=Am.prototype.unmount=function(){var i=this._internalRoot;if(i!==null){this._internalRoot=null;var o=i.containerInfo;ao(function(){fd(null,i,null,null)}),o[ui]=null}};function md(i){this._internalRoot=i}md.prototype.unstable_scheduleHydration=function(i){if(i){var o=mh();i={blockedOn:null,target:i,priority:o};for(var l=0;l<kr.length&&o!==0&&o<kr[l].priority;l++);kr.splice(l,0,i),l===0&&yh(i)}};function Pm(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11)}function gd(i){return!(!i||i.nodeType!==1&&i.nodeType!==9&&i.nodeType!==11&&(i.nodeType!==8||i.nodeValue!==" react-mount-point-unstable "))}function xw(){}function h0(i,o,l,d,p){if(p){if(typeof d=="function"){var _=d;d=function(){var $=pd(I);_.call($)}}var I=Cw(o,d,i,0,null,!1,!1,"",xw);return i._reactRootContainer=I,i[ui]=I.current,mu(i.nodeType===8?i.parentNode:i),ao(),I}for(;p=i.lastChild;)i.removeChild(p);if(typeof d=="function"){var P=d;d=function(){var $=pd(b);P.call($)}}var b=Tm(i,0,!1,null,null,!1,!1,"",xw);return i._reactRootContainer=b,i[ui]=b.current,mu(i.nodeType===8?i.parentNode:i),ao(function(){fd(o,b,l,d)}),b}function _d(i,o,l,d,p){var _=l._reactRootContainer;if(_){var I=_;if(typeof p=="function"){var P=p;p=function(){var b=pd(I);P.call(b)}}fd(o,I,i,p)}else I=h0(l,o,i,p,d);return pd(I)}fh=function(i){switch(i.tag){case 3:var o=i.stateNode;if(o.current.memoizedState.isDehydrated){var l=Oi(o.pendingLanes);l!==0&&(Fi(o,l|1),Pn(o,Xe()),(qe&6)===0&&(Oa=Xe()+500,Hi()))}break;case 13:ao(function(){var d=fi(i,1);if(d!==null){var p=pn();vr(d,i,1,p)}}),Sm(i,1)}},oa=function(i){if(i.tag===13){var o=fi(i,134217728);if(o!==null){var l=pn();vr(o,i,134217728,l)}Sm(i,134217728)}},ph=function(i){if(i.tag===13){var o=Zi(i),l=fi(i,o);if(l!==null){var d=pn();vr(l,i,o,d)}Sm(i,o)}},mh=function(){return je},gh=function(i,o){var l=je;try{return je=i,o()}finally{je=l}},Yo=function(i,o,l){switch(o){case"input":if(jl(i,l),o=l.name,l.type==="radio"&&o!=null){for(l=i;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+o)+'][type="radio"]'),o=0;o<l.length;o++){var d=l[o];if(d!==i&&d.form===i.form){var p=Vh(d);if(!p)throw Error(t(90));at(d),jl(d,p)}}}break;case"textarea":Qo(i,l);break;case"select":o=l.value,o!=null&&ti(i,!!l.multiple,o,!1)}},Bs=_m,Jl=ao;var d0={usingClientEntryPoint:!1,Events:[yu,Ea,Vh,Rr,Ql,_m]},bu={findFiberByHostInstance:Zs,bundleType:0,version:"18.2.0",rendererPackageName:"react-dom"},f0={bundleType:bu.bundleType,version:bu.version,rendererPackageName:bu.rendererPackageName,rendererConfig:bu.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:le.ReactCurrentDispatcher,findHostInstanceByFiber:function(i){return i=Zl(i),i===null?null:i.stateNode},findFiberByHostInstance:bu.findFiberByHostInstance||c0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.2.0-next-9e3b772b8-20220608"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var yd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!yd.isDisabled&&yd.supportsFiber)try{Gs=yd.inject(f0),bn=yd}catch{}}return Rn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=d0,Rn.createPortal=function(i,o){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pm(o))throw Error(t(200));return u0(i,o,null,l)},Rn.createRoot=function(i,o){if(!Pm(i))throw Error(t(299));var l=!1,d="",p=Nw;return o!=null&&(o.unstable_strictMode===!0&&(l=!0),o.identifierPrefix!==void 0&&(d=o.identifierPrefix),o.onRecoverableError!==void 0&&(p=o.onRecoverableError)),o=Tm(i,1,!1,null,null,l,!1,d,p),i[ui]=o.current,mu(i.nodeType===8?i.parentNode:i),new Am(o)},Rn.findDOMNode=function(i){if(i==null)return null;if(i.nodeType===1)return i;var o=i._reactInternals;if(o===void 0)throw typeof i.render=="function"?Error(t(188)):(i=Object.keys(i).join(","),Error(t(268,i)));return i=Zl(o),i=i===null?null:i.stateNode,i},Rn.flushSync=function(i){return ao(i)},Rn.hydrate=function(i,o,l){if(!gd(o))throw Error(t(200));return _d(null,i,o,!0,l)},Rn.hydrateRoot=function(i,o,l){if(!Pm(i))throw Error(t(405));var d=l!=null&&l.hydratedSources||null,p=!1,_="",I=Nw;if(l!=null&&(l.unstable_strictMode===!0&&(p=!0),l.identifierPrefix!==void 0&&(_=l.identifierPrefix),l.onRecoverableError!==void 0&&(I=l.onRecoverableError)),o=Cw(o,null,i,1,l??null,p,!1,_,I),i[ui]=o.current,mu(i),d)for(i=0;i<d.length;i++)l=d[i],p=l._getVersion,p=p(l._source),o.mutableSourceEagerHydrationData==null?o.mutableSourceEagerHydrationData=[l,p]:o.mutableSourceEagerHydrationData.push(l,p);return new md(o)},Rn.render=function(i,o,l){if(!gd(o))throw Error(t(200));return _d(null,i,o,!1,l)},Rn.unmountComponentAtNode=function(i){if(!gd(i))throw Error(t(40));return i._reactRootContainer?(ao(function(){_d(null,null,i,!1,function(){i._reactRootContainer=null,i[ui]=null})}),!0):!1},Rn.unstable_batchedUpdates=_m,Rn.unstable_renderSubtreeIntoContainer=function(i,o,l,d){if(!gd(l))throw Error(t(200));if(i==null||i._reactInternals===void 0)throw Error(t(38));return _d(i,o,l,!1,d)},Rn.version="18.2.0-next-9e3b772b8-20220608",Rn}var QE;function jM(){if(QE)return Qm.exports;QE=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),Qm.exports=UM(),Qm.exports}var JE;function BM(){if(JE)return Rd;JE=1;var r=jM();return Rd.createRoot=r.createRoot,Rd.hydrateRoot=r.hydrateRoot,Rd}var zM=BM();console.log("Translations object immediately after import:",_i);console.log("Type of translations object immediately after import:",typeof _i);I0({immediate:!0});const qM={apiKey:"AIzaSyAhe9axUjl5ia1-y-3-yXyMKO3tVgyTLoI",authDomain:"quinielachampions-b7d3b.firebaseapp.com",projectId:"quinielachampions-b7d3b",storageBucket:"quinielachampions-b7d3b.firebasestorage.app",messagingSenderId:"681746890529",appId:"1:681746890529:web:5be7213b31da9ca485c860"};Ye.apps.length||Ye.initializeApp(qM);Ye.auth();Ye.firestore();const ks={"Fase de Liga":8,"Play-offs":20,Octavos:30,Quartos:40,Semis:50,Final:75},Al={"Fase de Liga":4,"Play-offs":10,Octavos:15,Quartos:20,Semis:25,Final:40},Gr=r=>r.teamA>r.teamB?"WIN_A":r.teamB>r.teamA?"WIN_B":"DRAW",cR=(r,e,t)=>r.map(a=>{let u=0,h=0,f=0;return e.forEach(m=>{m.matches.forEach(y=>{if(y.result){const w=t.find(E=>E.playerId===a.id&&E.matchId===y.id);w&&(w.score.teamA===y.result.teamA&&w.score.teamB===y.result.teamB?(u+=ks[m.type]||0,h++):Gr(w.score)===Gr(y.result)&&(u+=Al[m.type],f++))}})}),{...a,name:`${a.firstName} ${a.lastName}`,score:u,exactMatches:h,outcomeMatches:f}}).sort((a,u)=>u.score-a.score),$M=(r,e,t)=>{const n=r,s=e.filter(h=>h.matches.some(f=>f.result)),a=s.map(h=>h.name),u=n.map(h=>{let f=0;s.map(w=>(w.matches.forEach(E=>{if(E.result){const N=t.find(V=>V.playerId===h.id&&V.matchId===E.id);N&&(N.score.teamA===E.result.teamA&&N.score.teamB===E.result.teamB?f+=ks[w.type]||0:Gr(N.score)===Gr(E.result)&&(f+=Al[w.type]||0))}}),f));const m=[];let y=0;return s.forEach((w,E)=>{let N=0;w.matches.forEach(V=>{if(V.result){const U=t.find(L=>L.playerId===h.id&&L.matchId===V.id);U&&(U.score.teamA===V.result.teamA&&U.score.teamB===V.result.teamB?N+=ks[w.type]||0:Gr(U.score)===Gr(V.result)&&(N+=Al[w.type]||0))}}),y+=N,m.push(y)}),{label:`${h.firstName} ${h.lastName}`,data:m,id:h.id}});return{labels:a,datasets:u}},WM=({onLogin:r,onRegister:e})=>{const{t}=$n(),[n,s]=Re.useState(!1),[a,u]=Re.useState(""),[h,f]=Re.useState(""),[m,y]=Re.useState(""),[w,E]=Re.useState(""),[N,V]=Re.useState(""),[U,L]=Re.useState(""),te=ce=>{if(ce.preventDefault(),!a||!h){alert(t("login_alert_emptyFields"));return}r(a,h)},Q=t(n?"register_title":"app_title"),Y=t(n?"register_hasAccount":"login_noAccount"),le=ce=>{ce.preventDefault();const{t:ye}=$n();if(!m||!w||!N||!U){alert(ye("alerts.fillAllFields"));return}e({firstName:m,lastName:w,email:N,password:U})};return A.jsx("div",{className:"login-container",children:A.jsxs("div",{className:"login-box",children:[A.jsx("h1",{children:Q}),n?A.jsxs("form",{onSubmit:le,className:"login-form",children:[A.jsx("input",{type:"text",placeholder:t("register_firstName"),value:m,onChange:ce=>y(ce.target.value),required:!0}),A.jsx("input",{type:"text",placeholder:t("register_lastName"),value:w,onChange:ce=>E(ce.target.value),required:!0}),A.jsx("input",{type:"email",placeholder:t("login_email"),value:N,onChange:ce=>V(ce.target.value),required:!0}),A.jsx("input",{type:"password",placeholder:t("login_password"),value:U,onChange:ce=>L(ce.target.value),required:!0}),A.jsx("button",{type:"submit",className:"primary",children:t("register_button")})]}):A.jsxs("form",{onSubmit:te,className:"login-form",children:[A.jsx("input",{type:"email",placeholder:t("login_email"),value:a,onChange:ce=>u(ce.target.value),required:!0}),A.jsx("input",{type:"password",placeholder:t("login_password"),value:h,onChange:ce=>f(ce.target.value),required:!0}),A.jsx("button",{type:"submit",className:"primary",children:t("login_button")})]}),A.jsx("button",{onClick:()=>s(!n),className:"form-toggle",children:Y})]})})},GM=({match:r,jornadaType:e,jornadaId:t,loggedInUser:n,predictions:s,onPredictionChange:a,onResultChange:u,isAdmin:h,...f})=>{var ye,D,S,k;const{t:m}=$n(),y=!!r.result,w=Re.useMemo(()=>{var x;return(x=s.find(M=>M.matchId===r.id))==null?void 0:x.jornada},[s,r.id]),E=s.find(x=>x.playerId===n.id&&x.matchId===r.id),[N,V]=Re.useState(((ye=E==null?void 0:E.score)==null?void 0:ye.teamA)??""),[U,L]=Re.useState(((D=E==null?void 0:E.score)==null?void 0:D.teamB)??""),[te,Q]=Re.useState(((S=r.result)==null?void 0:S.teamA)??""),[Y,le]=Re.useState(((k=r.result)==null?void 0:k.teamB)??"");let ce={points:0,message:m("results_noAccuracy")};if(y&&!h&&E){const x=N!==""&&U!==""&&r.result&&Number(N)===r.result.teamA&&Number(U)===r.result.teamB,M=Gr(E.score)===Gr(r.result);if(x){const F=ks[e];ce={points:F,message:`+${F} ${m("results_exactMatchPoints")}`}}else if(M){const F=Al[e];ce={points:F,message:`+${F} ${m("results_outcomeMatchPoints")}`}}}return A.jsxs("div",{className:"match-card","data-match-id":r.id,children:[" ",A.jsxs("div",{className:"match-info",children:[A.jsx("span",{children:r.teamA}),A.jsx("strong",{children:"VS"}),A.jsx("span",{children:r.teamB})]}),y?A.jsx("div",{className:"match-result",children:A.jsxs("span",{className:"points",style:{color:ce.points>0?"green":"gray"},children:[m("results_resultado"),": ",r.result?`${r.result.teamA} - ${r.result.teamB}`:"N/A - N/A",". ",ce.message]})}):A.jsxs(A.Fragment,{children:[A.jsxs("div",{className:"match-prediction","data-match-id":r.id,children:[" ",A.jsx("input",{type:"number",value:N,onChange:x=>V(parseInt(x.target.value)),placeholder:"-",min:"0",disabled:y||(w==null?void 0:w.isClosed)}),A.jsx("span",{children:"-"}),A.jsx("input",{type:"number",value:U,onChange:x=>L(parseInt(x.target.value)),placeholder:"-",min:"0",disabled:y||(w==null?void 0:w.isClosed)})]}),h&&A.jsxs("div",{className:"match-result",children:[A.jsx("span",{children:"***"}),A.jsx("input",{type:"number",value:te,onChange:x=>Q(parseInt(x.target.value)),placeholder:"-",min:"0"}),A.jsx("span",{children:"-"}),A.jsx("input",{type:"number",value:Y,onChange:x=>le(x.target.value),placeholder:"-",min:"0"}),A.jsx("span",{children:"***"})]})]}),A.jsxs("div",{className:"match-footer",children:[y?A.jsxs("span",{className:"points",style:{color:ce.points>0?"green":"gray"},children:[m("results_resultado"),": ",r.result?`${r.result.teamA} - ${r.result.teamB}`:"N/A - N/A",". ",ce.message," "]}):A.jsxs("span",{className:"status",children:[m("results_resultado"),": ",E!=null&&E.score?`${E.score.teamA} - ${E.score.teamB}`:m("jornada_predictionPending")]}),h&&y&&A.jsxs("span",{className:"status",children:["Resultado final: ",r.result.teamA," - ",r.result.teamB]})]})]})},HM=({jornada:r,loggedInUser:e,isAdmin:t,jornadaPredictions:n,onPredictionChange:s,onResultChange:a,onCloseJornada:u})=>{const{t:h}=$n(),f=r.isClosed,m=()=>{const E=[],N=document.getElementById(`jornada-${r.id}`);N&&N.querySelectorAll(".match-prediction").forEach(V=>{const U=V.getAttribute("data-match-id"),L=V.querySelector("input:nth-of-type(1)"),te=V.querySelector("input:nth-of-type(2)");U&&L&&te&&L.value!==""&&te.value!==""&&E.push({matchId:U,score:{teamA:Number(L.value),teamB:Number(te.value)}})}),E.forEach(V=>{s(V.matchId,V.score)})},y=()=>{const E=[],N=document.getElementById(`jornada-${r.id}`);N&&N.querySelectorAll(".match-result").forEach(U=>{const L=U.closest(".match-card"),te=L==null?void 0:L.getAttribute("data-match-id"),Q=U.querySelector("input:nth-of-type(1)"),Y=U.querySelector("input:nth-of-type(2)");te&&Q&&Y&&Q.value!==""&&Y.value!==""&&E.push({matchId:te,result:{teamA:Number(Q.value),teamB:Number(Y.value)}})});const V=r.matches.map(U=>{const L=E.find(te=>te.matchId===U.id);return L?{...U,result:L.result}:U});a(r.id,V)},w=()=>{u(r.id)};return A.jsxs("div",{className:"jornada-card",id:`jornada-${r.id}`,children:[" ",A.jsxs("div",{className:"jornada-header",children:[A.jsx("h2",{children:r.name}),A.jsx("p",{children:r.date.toDate().toLocaleDateString()}),t&&!f&&A.jsx("button",{onClick:w,children:h("jornada_closeJornada")})]}),f&&A.jsx("div",{className:"jornada-closed-overlay",children:h("jornada_closedOverlay")})," ",A.jsx("div",{children:r.matches.map(E=>A.jsx(GM,{match:E,jornadaType:r.type,jornadaId:r.id,loggedInUser:e,predictions:n,onPredictionChange:s,onResultChange:a,isAdmin:t},E.id))}),!f&&A.jsx("div",{className:"jornada-footer",children:A.jsx("button",{onClick:m,className:"primary",children:h("jornada_savePredictions")})}),e.isAdmin&&r.matches.some(E=>!E.result)&&A.jsx("div",{className:"jornada-footer",children:A.jsx("button",{onClick:y,className:"primary",children:h("jornada_saveResults")})})]})},KM=({jornada:r,allUserPredictions:e,users:t,jornadaType:n})=>{const{t:s}=$n(),a=e.reduce((u,h)=>(u[h.playerId]||(u[h.playerId]=[]),u[h.playerId].push(h),u),{});return A.jsxs("div",{className:"user-predictions-view",children:[A.jsx("h3",{children:s("userPredictions_title")}),t.map(u=>{const h=a[u.id]||[];return h.length===0?null:A.jsxs("div",{className:"user-predictions-block",children:[A.jsxs("h4",{children:[u.firstName," ",u.lastName]}),A.jsx("div",{className:"user-predictions-matches",children:r.matches.map(f=>{const m=h.find(y=>y.matchId===f.id);return A.jsxs("div",{className:"user-prediction-item",children:[A.jsxs("span",{children:[f.teamA," vs ",f.teamB,":"]}),A.jsx("span",{className:"tab"}),A.jsx("span",{children:m?`${m.score.teamA} - ${m.score.teamB}`:s("userPredictions_noPrediction")})]},f.id)})})]},u.id)})]})},QM=({users:r,jornadas:e,predictions:t})=>{const{t:n}=$n(),s=Re.useMemo(()=>$M(r,e,t),[r,e,t]),[a,u]=Re.useState(null),h=["#e032ff","#39e3b1","#ffc107","#03a9f4","#ff5722","#673ab7"];if(s.labels.length<1)return A.jsxs("div",{className:"chart-container",children:[A.jsx("h2",{children:n("chart_evolution_title")}),A.jsx("p",{children:n("chart_evolution_noData")})]});const f=700,m=400,y=60,w=s.datasets.flatMap(Q=>Q.data),E=Math.max(...w,0),N=Math.ceil((E+1)/25)*25||25,V=Q=>y+Q/(s.labels.length-1||1)*(f-y*2),U=Q=>m-y-Q/N*(m-y*2),L=(Q,Y)=>{u({...Y,x:Q.clientX,y:Q.clientY})},te=()=>{u(null)};return A.jsxs("div",{className:"chart-container",children:[A.jsx("h2",{children:n("chart_evolution_title")}),A.jsx("div",{className:"chart-legend",children:s.datasets.map((Q,Y)=>A.jsxs("div",{className:"legend-item",children:[A.jsx("span",{className:"legend-color",style:{backgroundColor:h[Y%h.length]}}),A.jsx("span",{children:Q.label})]},Q.id))}),A.jsxs("div",{className:"chart-wrapper",children:[a&&A.jsxs("div",{className:"chart-tooltip",style:{left:a.x,top:a.y},children:[A.jsx("strong",{children:a.label}),A.jsxs("div",{children:[n("tooltipJornada")," ",a.jornada]}),A.jsxs("div",{children:[n("tooltipPoints")," ",a.position]})]}),A.jsxs("svg",{viewBox:`0 0 ${f} ${m}`,role:"img","aria-labelledby":"chart-title",children:[A.jsx("title",{id:"chart-title",children:n("chart_evolution_title")}),Array.from({length:5}).map((Q,Y)=>{const le=m-y-Y*(m-y*2)/4,ce=Y*N/4;return A.jsxs("g",{className:"grid-line",children:[A.jsx("line",{x1:y,y1:le,x2:f-y,y2:le}),A.jsx("text",{x:y-10,y:le+5,textAnchor:"end",children:ce})]},Y)}),s.labels.map((Q,Y)=>A.jsx("text",{x:V(Y),y:m-y+25,textAnchor:"middle",children:Q},Y)),s.datasets.map((Q,Y)=>A.jsx("polyline",{fill:"none",stroke:h[Y%h.length],strokeWidth:"3",points:Q.data.map((le,ce)=>`${V(ce)},${U(le)}`).join(" ")},Q.id)),s.datasets.map((Q,Y)=>Q.data.map((le,ce)=>A.jsx("circle",{cx:V(ce),cy:U(le),r:"5",fill:h[Y%h.length],stroke:"var(--secondary-bg)",strokeWidth:"2",onMouseOver:ye=>L(ye,{label:Q.label,jornada:s.labels[ce],score:le}),onMouseOut:te,style:{cursor:"pointer"}},`${Q.id}-${ce}`)))]})]})]})},JM=({users:r,jornadas:e,predictions:t})=>{const{t:n}=$n(),[s,a]=Re.useState(null),u=Re.useMemo(()=>{const L=r,te=e.filter(le=>le.matches.some(ce=>ce.result)),Q=te.map(le=>le.name),Y=L.map(le=>{const ce=te.map(ye=>{const S=cR(r,e.filter(k=>k.date.toMillis()<=ye.date.toMillis()),t).findIndex(k=>k.id===le.id);return S!==-1?S+1:r.length+1});return{label:`${le.firstName} ${le.lastName}`,data:ce,id:le.id}});return{labels:Q,datasets:Y}},[r,e,t]),h=["#e032ff","#39e3b1","#ffc107","#03a9f4","#ff5722","#673ab7"];if(u.labels.length<1)return A.jsxs("div",{className:"chart-container",children:[A.jsx("h2",{children:n("chart_evolution_title_pos")}),A.jsx("p",{children:n("chart_evolution_noData")})]});const f=700,m=400,y=60,w=r.length+1,E=L=>y+L/(u.labels.length-1||1)*(f-y*2),N=L=>m-y-(w-L)/w*(m-y*2),V=(L,te)=>{a({...te,x:L.clientX,y:L.clientY})},U=()=>{a(null)};return A.jsxs("div",{className:"chart-container",children:[A.jsx("h2",{children:n("chart_evolution_title_pos")}),A.jsx("div",{className:"chart-legend",children:u.datasets.map((L,te)=>A.jsxs("div",{className:"legend-item",children:[A.jsx("span",{className:"legend-color",style:{backgroundColor:h[te%h.length]}}),A.jsx("span",{children:L.label})]},L.id))}),A.jsxs("div",{className:"chart-wrapper",children:[s&&A.jsxs("div",{className:"chart-tooltip",style:{left:s.x,top:s.y},children:[A.jsx("strong",{children:s.label}),A.jsxs("div",{children:[n("tooltipJornada")," ",s.jornada]}),A.jsxs("div",{children:[n("tooltipPoints")," ",s.position]})]}),A.jsxs("svg",{viewBox:`0 0 ${f} ${m}`,role:"img","aria-labelledby":"chart-title",children:[A.jsx("title",{id:"chart-title",children:n("chart_evolution_title_pos")}),Array.from({length:r.length}).map((L,te)=>{const Q=te+1,Y=N(Q);return A.jsxs("g",{className:"grid-line",children:[A.jsx("line",{x1:y,y1:Y,x2:f-y,y2:Y}),A.jsx("text",{x:y-10,y:Y+5,textAnchor:"end",children:`${Q}º`})]},te)}),u.labels.map((L,te)=>A.jsx("text",{x:E(te),y:m-y+25,textAnchor:"middle",children:L},te)),u.datasets.map((L,te)=>A.jsx("polyline",{fill:"none",stroke:h[te%h.length],strokeWidth:"3",points:L.data.map((Q,Y)=>`${E(Y)},${N(Q)}`).join(" ")},L.id)),u.datasets.map((L,te)=>L.data.map((Q,Y)=>A.jsx("circle",{cx:E(Y),cy:N(Q),r:"5",fill:h[te%h.length],stroke:"var(--secondary-bg)",strokeWidth:"2",onMouseOver:le=>V(le,{label:L.label,jornada:u.labels[Y],position:Q}),onMouseOut:U,style:{cursor:"pointer"}},`${L.id}-${Y}`)))]})]})]})},YM=({onClose:r,onCreate:e})=>{const{t}=$n(),[n,s]=Re.useState(""),[a,u]=Re.useState("Fase de Liga"),[h,f]=Re.useState(""),[m,y]=Re.useState([{teamA:"",teamB:""}]),w=()=>{y([...m,{teamA:"",teamB:""}])},E=(V,U,L)=>{const te=[...m];te[V][U]=L,y(te)},N=()=>{if(n&&h&&m.every(V=>V.teamA&&V.teamB)){const V=Ye.firestore.Timestamp.fromDate(new Date(h));e({name:n,type:a,matches:m,date:V}),r()}else alert(t("jornada_createModal_alert_emptyFields"))};return A.jsx("div",{className:"modal-overlay",onClick:r,children:A.jsxs("div",{className:"modal-content",onClick:V=>V.stopPropagation(),children:[A.jsxs("div",{className:"modal-header",children:[A.jsx("h2",{children:t("jornada_createModal_title")}),A.jsx("button",{onClick:r,children:t("close")})]}),A.jsxs("div",{className:"modal-body",children:[A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"jornadaName",children:t("jornada_createModal_name")}),A.jsx("input",{id:"jornadaName",type:"text",value:n,onChange:V=>s(V.target.value),placeholder:"Ex: Jornada 3"})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"jornadaType",children:t("jornada_createModal_type")}),A.jsx("select",{id:"jornadaType",value:a,onChange:V=>u(V.target.value),children:Object.keys(ks).map(V=>A.jsx("option",{value:V,children:V},V))})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"jornadaDate",children:t("jornada_createModal_date")}),A.jsx("input",{id:"jornadaDate",type:"date",value:h,onChange:V=>f(V.target.value),required:!0})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{children:t("jornada_createModal_matches")}),m.map((V,U)=>A.jsxs("div",{className:"match-inputs",children:[A.jsx("input",{type:"text",value:V.teamA,onChange:L=>E(U,"teamA",L.target.value),placeholder:"Equipo A"}),A.jsx("span",{children:"VS"}),A.jsx("input",{type:"text",value:V.teamB,onChange:L=>E(U,"teamB",L.target.value),placeholder:"Equipo B"})]},U)),A.jsx("button",{onClick:w,children:t("jornada_createModal_addMatch")})]})]}),A.jsxs("div",{className:"modal-footer",children:[A.jsx("button",{onClick:r,children:t("jornada_createModal_cancel")}),A.jsx("button",{onClick:N,className:"primary",children:t("jornada_createModal_createButton")})]})]})})},XM=()=>{const{t:r}=$n();return A.jsxs("div",{className:"rules-view",children:[A.jsx("h2",{children:r("rules_title")}),A.jsxs("div",{className:"rules-section",children:[A.jsx("h3",{children:r("scoringSystem_title")}),A.jsx("p",{children:r("scoringSystem_text1")}),A.jsxs("ul",{children:[A.jsxs("li",{children:[A.jsxs("strong",{children:[r("scoringSystem_exactMatch_title"),":"]})," ",r("scoringSystem_exactMatch_text")]}),A.jsxs("li",{children:[A.jsxs("strong",{children:[r("scoringSystem_outcomeMatch_title"),":"]})," ",r("scoringSystem_outcomeMatch_text")]})]}),A.jsx("p",{children:r("scoringSystem_text2")})]}),A.jsxs("div",{className:"rules-section",children:[A.jsx("h3",{children:r("pointsTable_title")}),A.jsxs("table",{className:"rules-table",children:[A.jsx("thead",{children:A.jsxs("tr",{children:[A.jsx("th",{children:r("pointsTable_jornadaType")}),A.jsx("th",{children:r("pointsTable_exactScorePoints")}),A.jsx("th",{children:r("pointsTable_outcomePoints")})]})}),A.jsx("tbody",{children:Object.keys(ks).map(e=>A.jsxs("tr",{children:[A.jsx("td",{children:e}),A.jsx("td",{children:ks[e]}),A.jsx("td",{children:Al[e]})]},e))})]})]}),A.jsxs("div",{className:"rules-section",children:[A.jsx("h3",{children:r("additionalNotes_title")}),A.jsxs("ul",{children:[A.jsx("li",{children:r("additionalNotes_note1")}),A.jsx("li",{children:r("additionalNotes_note2")}),A.jsx("li",{children:r("additionalNotes_note3")})]})]})]})},ZM=({users:r,loggedInUser:e,jornadas:t,predictions:n,pastJornadaIndex:s,setPastJornadaIndex:a})=>{var m,y,w,E,N;const{t:u}=$n(),h=Re.useMemo(()=>cR(r,t,n),[r,t,n]),f=Re.useMemo(()=>t.filter(V=>V.matches.some(U=>U.result)),[t]);return A.jsxs("div",{className:"classification-page",children:[A.jsxs("div",{className:"leaderboard",children:[A.jsx("h2",{children:u("clasificacion_title")}),h.length>0?A.jsx("ol",{className:"leaderboard-list",children:h.map((V,U)=>A.jsxs("li",{className:`leaderboard-item ${V.id===e.id?"current-user":""}`,children:[A.jsxs("span",{className:"player-rank",children:["#",U+1]}),A.jsxs("div",{className:"player-name-and-stats",children:[A.jsxs("span",{className:"player-name",children:[V.firstName," ",V.id===e.id?u("clasificacion_currentUser"):""]}),A.jsxs("div",{className:"player-stats",children:[A.jsxs("span",{children:[u("clasificacion_exactMatches")," ",V.exactMatches]}),A.jsxs("span",{children:[u("clasificacion_outcomeMatches")," ",V.outcomeMatches]})]})]}),A.jsxs("span",{className:"player-score",children:[V.score," ",u("clasificacion_points")]})]},V.id))}):A.jsx("p",{style:{textAlign:"center",color:"var(--text-secondary)"},children:"Aún no hay jugadores registrados."})]}),f.length>0&&A.jsxs("div",{className:"results-viewer-container",children:[A.jsxs("div",{className:"results-header",children:[A.jsx("button",{onClick:()=>a(V=>V-1),disabled:s<=0,children:"<"}),A.jsxs("h3",{children:[u("clasificacion_resultsTitle"),": ",(m=f[s])==null?void 0:m.name]}),A.jsx("span",{children:((y=f[s])==null?void 0:y.date)&&`${(w=f[s])==null?void 0:w.date.toDate().toLocaleDateString()}`}),A.jsx("button",{onClick:()=>a(V=>V+1),disabled:s>=f.length-1,children:">"})]}),A.jsx("div",{className:"results-body",children:(N=(E=f[s])==null?void 0:E.matches)==null?void 0:N.map(V=>A.jsx(hR,{match:V,jornadaType:f[s].type,predictions:n,users:r},V.id))})]})]})},e2=(r,e,t)=>{if(!r||!e.result)return{message:"",points:0,class:""};if(r.score&&e.result&&r.score.teamA===e.result.teamA&&r.score.teamB===e.result.teamB){const a=ks[t]||0;return{message:`+${a} pts`,points:a,class:"exact-match"}}if(r.score&&e.result&&Gr(r.score)===Gr(e.result)){const a=Al[t];return{message:`+${a} pts`,points:a,class:"outcome-match"}}return{message:"0 pts",points:0,class:"miss"}},hR=({match:r,jornadaType:e,predictions:t,users:n})=>{const{t:s}=$n(),a=n;return A.jsxs("div",{className:"results-match-card",children:[A.jsxs("div",{className:"match-teams",children:[A.jsx("span",{children:r.teamA}),A.jsx("span",{className:"match-final-result",children:r.result?`${r.result.teamA} - ${r.result.teamB}`:"N/A - N/A"}),A.jsx("span",{children:r.teamB})]}),A.jsx("ul",{className:"predictions-list",children:a.map(u=>{const h=t.find(m=>m.playerId===u.id&&m.matchId===r.id),f=e2(h,r,e);return A.jsxs("li",{className:`prediction-item ${f.class}`,children:[A.jsx("span",{className:"prediction-player-name",children:u.firstName}),A.jsx("span",{className:"player-prediction",children:h?`${h.score.teamA} - ${h.score.teamB}`:s("userPredictions_noPrediction")}),A.jsx("span",{className:"prediction-points",children:f.message})]},u.id)})})]},r.id)},t2=()=>{var x,M,F,C,nt;const r=$n(),{loggedInUser:e,authReady:t,users:n,jornadas:s,predictions:a,isAdmin:u,finishedJornadas:h,upcomingOrCurrentJornadas:f,pastJornadaIndex:m,setPastJornadaIndex:y,activeView:w,setActiveView:E,isModalOpen:N,setIsModalOpen:V,handleLogin:U,handleLogout:L,handleRegister:te,handleUpdateProfile:Q,handleUpdatePassword:Y,handlePredictionChange:le,handleResultChange:ce,handleCloseJornada:ye,handleCreateJornada:D}=r,{t:S}=$n(),k=({user:Me,onUpdateProfile:ot,onUpdatePassword:pe})=>{const[K,se]=Re.useState(Me.firstName),[R,H]=Re.useState(Me.lastName),[ue,Ee]=Re.useState(""),[ke,Le]=Re.useState(""),[xe,Fe]=Re.useState(""),[Ue,Ut]=Re.useState(Me.language||"ca"),xi=at=>{if(at.preventDefault(),!K||!R){alert(S("profile_alert_emptyFields"));return}ot({firstName:K,lastName:R,language:Ue})},ir=at=>{if(at.preventDefault(),!ue||!ke||!xe){alert(S("profile_alert_passwordEmptyFields"));return}if(ke!==xe){alert(S("profile_alert_passwordMismatchh"));return}pe(ue,ke),Ee(""),Le(""),Fe("")};return console.log("ProfileView: translations at start:",_i),console.log("ProfileView: typeof translations at start:",typeof _i),A.jsxs("div",{className:"profile-view",children:[A.jsx("h2",{children:S("profile_title")}),A.jsxs("div",{className:"profile-section",children:[A.jsx("h3",{children:S("profile_personalData")}),A.jsxs("form",{onSubmit:xi,children:[A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"firstName",children:S("profile_firstNameLabel")}),A.jsx("input",{id:"firstName",type:"text",value:K,onChange:at=>se(at.target.value)})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"lastName",children:S("profile_lastNameLabel")}),A.jsx("input",{id:"lastName",type:"text",value:R,onChange:at=>H(at.target.value)})]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"language",children:S("profile_languageLabel")}),console.log("ProfileView: translations before Object.keys:",_i),console.log("ProfileView: typeof translations before Object.keys:",typeof _i),A.jsx("select",{id:"language",value:Ue,onChange:at=>Ut(at.target.value),defaultValue:"ca",children:Object.keys(_i).map(at=>A.jsx("option",{value:at,children:_i[at].languageName},at))})]}),A.jsx("button",{type:"submit",className:"primary",children:S("profile_updateButton")})]})]}),A.jsxs("div",{className:"profile-section",children:[A.jsx("h3",{children:S("profile_passwordSection")}),A.jsxs("form",{onSubmit:ir,children:[A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"newPassword",children:S("profile_newPassword")}),A.jsx("input",{id:"newPassword",type:"password",value:ke,onChange:at=>Le(at.target.value),placeholder:S("profile_newPasswordIntro")})," "]}),A.jsxs("div",{className:"form-group",children:[A.jsx("label",{htmlFor:"confirmPassword",children:S("profile_confirmPassword")}),A.jsx("input",{id:"confirmPassword",type:"password",value:xe,onChange:at=>Fe(at.target.value),placeholder:S("profile_confirmPasswordPlaceholder")})]}),A.jsx("button",{type:"submit",className:"primary",children:S("profile_changePasswordButton")})]})]})]})};return t?e?A.jsxs("div",{children:[A.jsxs("header",{className:"app-header",children:[A.jsxs("div",{className:"header-top",children:[A.jsx("h1",{children:S("app_title")}),A.jsxs("div",{className:"header-user-info",children:[A.jsxs("span",{children:[S("welcome"),", ",A.jsx("strong",{children:e.firstName})]}),A.jsx("button",{onClick:L,children:S("logout")})]})]}),A.jsxs("nav",{className:"navigation",children:[A.jsx("button",{onClick:()=>E("jornadas"),className:w==="jornadas"?"active":"",children:S("nav_jornadas")}),A.jsx("button",{onClick:()=>E("clasificacion"),className:w==="clasificacion"?"active":"",children:S("nav_clasificacion")}),A.jsx("button",{onClick:()=>E("grafico"),className:w==="grafico"?"active":"",children:S("nav_grafico")}),A.jsx("button",{onClick:()=>E("reglas"),className:w==="reglas"?"active":"",children:S("nav_rules")}),A.jsx("button",{onClick:()=>E("perfil"),className:w==="perfil"?"active":"",children:S("nav_profile")})]})]}),A.jsxs("main",{children:[u&&w==="jornadas"&&A.jsx("div",{className:"admin-panel",children:A.jsxs("button",{className:"primary",onClick:()=>V(!0),children:["+ ",S("jornada_createModal_title")]})}),N&&A.jsx(YM,{onClose:()=>V(!1),onCreate:D}),w==="jornadas"&&A.jsxs("div",{className:"jornadas-section",children:[f.length>0&&A.jsxs("div",{className:"upcoming-jornadas",children:[f.map(Me=>A.jsx(HM,{jornada:Me,isAdmin:u,loggedInUser:e,jornadaPredictions:a.filter(ot=>Me.matches.some(pe=>pe.id===ot.matchId)).map(ot=>({...ot,jornada:Me})),onCloseJornada:ye,onPredictionChange:le,onResultChange:ce},Me.id)),f.length>0&&f[0].isClosed&&!f[0].matches.some(Me=>Me.result)&&A.jsx(KM,{jornada:f[0],allUserPredictions:a,users:n,jornadaType:f[0].type}),A.jsx("br",{})]}),h.length>0&&A.jsxs("div",{className:"results-viewer-container",children:[A.jsxs("div",{className:"results-header",children:[A.jsx("button",{onClick:()=>y(Me=>Me-1),disabled:m<=0,children:"<"}),A.jsxs("h3",{children:[S("clasificacion_resultsTitle"),": ",(x=h[m])==null?void 0:x.name]}),A.jsx("span",{children:((M=h[m])==null?void 0:M.date)&&`${(F=h[m])==null?void 0:F.date.toDate().toLocaleDateString()}`}),A.jsx("button",{onClick:()=>y(Me=>Me+1),disabled:m>=h.length-1,children:">"})]}),A.jsx("div",{className:"results-body",children:(nt=(C=h[m])==null?void 0:C.matches)==null?void 0:nt.map(Me=>A.jsx(hR,{match:Me,jornadaType:h[m].type,predictions:a,users:n},Me.id))})]})]}),w==="clasificacion"&&A.jsx(ZM,{users:n,loggedInUser:e,jornadas:s,predictions:a,pastJornadaIndex:m,setPastJornadaIndex:y}),w==="grafico"&&A.jsxs(A.Fragment,{children:[A.jsx(QM,{users:n,jornadas:s,predictions:a}),A.jsx(JM,{users:n,jornadas:s,predictions:a})]}),w==="reglas"&&A.jsx(XM,{}),w==="perfil"&&A.jsx(k,{user:e,onUpdateProfile:Q,onUpdatePassword:Y})]})]}):A.jsx(WM,{onLogin:U,onRegister:te}):A.jsx("div",{children:"Loading..."})},YE=document.getElementById("root");YE&&zM.createRoot(YE).render(A.jsx(E0,{children:A.jsx(MM,{children:A.jsx(t2,{})})}));
