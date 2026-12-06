var rd=Object.defineProperty,od=Object.defineProperties;var ld=Object.getOwnPropertyDescriptors;var fs=Object.getOwnPropertySymbols;var Uo=Object.prototype.hasOwnProperty,Fo=Object.prototype.propertyIsEnumerable;var Oo=Math.pow,Io=(i,e,t)=>e in i?rd(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t,ut=(i,e)=>{for(var t in e||(e={}))Uo.call(e,t)&&Io(i,t,e[t]);if(fs)for(var t of fs(e))Fo.call(e,t)&&Io(i,t,e[t]);return i},zn=(i,e)=>od(i,ld(e));var Sa=(i,e)=>{var t={};for(var n in i)Uo.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&fs)for(var n of fs(i))e.indexOf(n)<0&&Fo.call(i,n)&&(t[n]=i[n]);return t};var qe=(i,e,t)=>new Promise((n,s)=>{var a=d=>{try{l(t.next(d))}catch(c){s(c)}},o=d=>{try{l(t.throw(d))}catch(c){s(c)}},l=d=>d.done?n(d.value):Promise.resolve(d.value).then(a,o);l((t=t.apply(i,e)).next())});import{r as re,j as r,n as yt,u as Gi,H as cd,a as dd,X as ci,C as ud,b as Zl,z as Hs,R as Ie,L as Ce,M as sr,S as Nn,Y as ns,c as ar,d as ha,e as Jl,N as hd,f as fd,B as dn,T as Yn,G as gn,g as Ql,F as Qt,h as Qi,U as rr,i as Vs,k as ec,l as or,m as tc,o as Pn,A as Pi,p as lr,q as nc,s as ii,D as es,t as ps,v as ba,w as pd,O as to,x as md,y as Ht,E as no,P as Js,I as Qs,Z as ic,J as gd,K as js,Q as xd,V as Ma,W as _d,_ as vd,$ as Sd,a0 as bd,a1 as Md,a2 as yd,a3 as Ed,a4 as wd,a5 as ue,a6 as Td,a7 as Ad,a8 as Rd,a9 as Cd}from"./vendor.a835d08e.js";import{C as sn,_ as Fe,r as sc,A as Kn,P as Xt,L as ya,S as Nd,a as Pd}from"./capacitor.5c152815.js";import{i as Dd,g as Ld,a as Id,R as Ud,s as Fd,b as Od,p as Bd,c as kd,d as zd,G as cr,e as Gd,f as Ea,h as Bo,o as Hd,j as Sn,k as fn,l as xi,m as fa,n as Vd,q as jd,r as Wd,F as ko,t as zo,u as Xd,v as qd,w as Yd,x as Kd,y as dr,z as ea,A as Li,B as $d}from"./firebase.6bc88c90.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=t(s);fetch(s.href,a)}})();const Zd={apiKey:"AIzaSyBIvnhJLz_ucsxuFEnZeYSAq2L6vJ4DcKo",authDomain:"apna-college-bihar.firebaseapp.com",projectId:"apna-college-bihar",storageBucket:"apna-college-bihar.firebasestorage.app",messagingSenderId:"818059891079",appId:"1:818059891079:web:395df6af749da04ae80322",measurementId:"G-BXF7KW1XQS"},Fi=Dd(Zd),Nt=Ld(Fi);if(typeof window!="undefined"&&!sn.isNativePlatform())try{Id(Fi,{provider:new Ud("6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"),isTokenAutoRefreshEnabled:!0})}catch(i){}Fd(Nt,Gd);let ur;try{ur=Od(Fi,{localCache:Bd({tabManager:kd()})})}catch(i){ur=zd(Fi)}const tn=ur,D0=()=>qe(void 0,null,function*(){const{getStorage:i}=yield Fe(()=>import("./firebase.6bc88c90.js").then(e=>e.O),["assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"]);return i(Fi)}),li=new cr;li.addScope("profile");li.addScope("email");li.setCustomParameters({prompt:"select_account"});const Jd="BH6y12rFJXEQn3t8FqmAbbpueil73WUVRBhbrsG6ETst3G4gQAwAmonzB6-ybjIMH55L91LYSw4XEBKM7jnt8Pw",Qd=()=>qe(void 0,null,function*(){try{const{getMessaging:i,isSupported:e}=yield Fe(()=>import("./firebase.6bc88c90.js").then(n=>n.P),["assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"]);return(yield e())?i(Fi):null}catch(i){return null}}),ac=re.createContext();function mi(){return re.useContext(ac)}const Bt="acb_user_cache";function eu({children:i}){const[e,t]=re.useState(()=>{try{const S=localStorage.getItem(Bt);return S?JSON.parse(S):null}catch(S){return null}}),[n,s]=re.useState(()=>{try{return!localStorage.getItem(Bt)}catch(S){return!0}}),a=re.useRef(!1),o={STUDENT:"STUDENT",ADMIN:"ADMIN",SUPER_ADMIN:"SUPER_ADMIN"},l=S=>qe(this,null,function*(){if(!S){t(null);return}if(a.current)return;a.current=!0;let u=!1;try{const w=localStorage.getItem(Bt);if(w){const M=JSON.parse(w);M.uid===S.uid&&(t(ut(ut({},S),M)),u=!0)}}catch(w){}if(!u){const w=S.email==="prince8694@gmail.com"||S.email==="prince86944@gmail.com";t({uid:S.uid,email:S.email,name:S.displayName||"Scholar",role:w?o.SUPER_ADMIN:o.STUDENT})}s(!1);const h=Sn(tn,"users",S.uid),y=S.email==="prince8694@gmail.com"||S.email==="prince86944@gmail.com";try{const w={uid:S.uid,email:S.email||"",lastLogin:fn()};S.phoneNumber&&(w.phone=S.phoneNumber),y&&(w.role=o.SUPER_ADMIN),localStorage.getItem(Bt)||(w.name=S.displayName||"Scholar"),yield xi(h,w,{merge:!0})}catch(w){}try{const w=yield fa(h);if(w.exists()){const M=w.data(),R={lastLogin:fn(),updatedAt:fn()};M.createdAt||(R.createdAt=fn(),M.createdAt=new Date().toISOString()),!M.name&&(S.displayName||"Scholar")&&(R.name=S.displayName||"Scholar",M.name=R.name),!M.email&&S.email&&(R.email=S.email,M.email=S.email),y&&M.role!==o.SUPER_ADMIN?(R.role=o.SUPER_ADMIN,M.role=o.SUPER_ADMIN):M.role||(R.role=o.STUDENT,M.role=o.STUDENT);let A=null;try{const E=localStorage.getItem(Bt);if(E){const U=JSON.parse(E);U!=null&&U.phone&&U.phone.trim()!==""&&U.phone!=="NOT LINKED"&&(A=U.phone.trim())}}catch(E){}(!M.phone||M.phone.trim()===""||M.phone==="NOT LINKED")&&A&&(R.phone=A,M.phone=A),yield xi(h,R,{merge:!0});const x=ut(ut(ut({},S),M),R);t(x),localStorage.setItem(Bt,JSON.stringify(zn(ut({},x),{uid:S.uid})))}else{const M={uid:S.uid,name:S.displayName||"Scholar",email:S.email||"",role:y?o.SUPER_ADMIN:o.STUDENT,createdAt:fn(),lastLogin:fn(),updatedAt:fn(),groupsCreatedToday:0,lastGroupCreateDate:null};S.phoneNumber&&(M.phone=S.phoneNumber),yield xi(h,M,{merge:!0}),t(ut(ut({},S),M)),localStorage.setItem(Bt,JSON.stringify(zn(ut({},M),{uid:S.uid})))}}catch(w){try{const A={uid:S.uid,email:S.email||"",name:S.displayName||"Scholar",role:y?o.SUPER_ADMIN:o.STUDENT,lastLogin:fn(),createdAt:fn()};S.phoneNumber&&(A.phone=S.phoneNumber),yield xi(h,A,{merge:!0})}catch(A){}const M=localStorage.getItem(Bt);if(M&&JSON.parse(M).uid===S.uid){const A=JSON.parse(M);t(ut(ut({},S),A))}else{const A={uid:S.uid,email:S.email||"",name:S.displayName||"Scholar",role:y?o.SUPER_ADMIN:o.STUDENT,createdAt:new Date().toISOString()};S.phoneNumber&&(A.phone=S.phoneNumber),t(ut(ut({},S),A)),localStorage.setItem(Bt,JSON.stringify(A))}}finally{a.current=!1}});function d(S,u,h,y){return qe(this,null,function*(){const w=yield jd(Nt,S,u),M={uid:w.user.uid,name:h||"Scholar",email:S||"",phone:y||"",role:o.STUDENT,groupsCreatedToday:0,lastGroupCreateDate:null,createdAt:new Date().toISOString()};try{yield xi(Sn(tn,"users",w.user.uid),zn(ut({},M),{createdAt:fn()}))}catch(R){}return localStorage.setItem(Bt,JSON.stringify(M)),t(ut(ut({},w.user),M)),w.user})}function c(S,u){return qe(this,null,function*(){return Wd(Nt,S,u)})}function p(){return qe(this,null,function*(){var h,y,w;if(sn.isNativePlatform())try{let M;try{M=yield ko.signInWithGoogle()}catch(R){M=yield ko.signInWithGoogle({useCredentialManager:!1})}if((h=M==null?void 0:M.credential)!=null&&h.idToken){const R=cr.credential(M.credential.idToken),A=yield Bo(Nt,R);return yield l(A.user),A.user}throw new Error("Native Google Login failed - no idToken")}catch(M){const R=M!=null&&M.message?` (${M.message})`:"";throw new Error(`Native Google Sign-In failed or was cancelled.${R}`)}if(typeof window!="undefined"&&((y=window.desktopBridge)==null?void 0:y.isDesktop)){if((w=window.desktopBridge)!=null&&w.startGoogleLogin)try{return yield window.desktopBridge.startGoogleLogin()}catch(M){}try{const M=yield zo(Nt,li);return yield l(M.user),M.user}catch(M){throw M}}try{const M=yield zo(Nt,li);return yield l(M.user),M.user}catch(M){if(M.code==="auth/popup-blocked"||M.code==="auth/popup-closed-by-user")return s(!0),li.setCustomParameters({prompt:"select_account"}),yield Xd(Nt,li);throw M}})}function g(S){return window.recaptchaVerifier||(window.recaptchaVerifier=new qd(Nt,"recaptcha-container",{size:"invisible"})),Yd(Nt,S,window.recaptchaVerifier)}function f(S){return qe(this,null,function*(){if(!e)return;const u=ut(ut({},e),S);try{yield xi(Sn(tn,"users",e.uid),S,{merge:!0})}catch(h){}t(u),localStorage.setItem(Bt,JSON.stringify(zn(ut({},u),{uid:e.uid})))})}function m(){return qe(this,null,function*(){try{localStorage.removeItem(Bt),t(null),s(!1),yield Kd(Nt)}catch(S){}finally{t(null),s(!1);try{toast.success("Logged out successfully!",{duration:2500})}catch(S){}}})}re.useEffect(()=>{window.__acb_login_with_credential=(S,u,h,y)=>qe(this,null,function*(){try{if(y){const w=yield Ea(Nt,y);return yield l(w.user),w.user}if(h&&h.uid)try{const w=typeof window!="undefined"&&window.location.hostname==="localhost"?"http://localhost:5000":"",R=yield(yield fetch(`${w}/api/auth/custom-token`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({uid:h.uid,email:h.email})})).json();if(R.success&&R.customToken){const A=yield Ea(Nt,R.customToken);return yield l(A.user),A.user}}catch(w){}if(S){const w=cr.credential(S,u||null),M=yield Bo(Nt,w);return yield l(M.user),M.user}}catch(w){}h&&h.uid&&(localStorage.setItem(Bt,JSON.stringify(h)),t(h),s(!1))})},[]),re.useEffect(()=>{var u,h;if(window.__PRERENDER_INJECTED&&!((h=(u=window.Capacitor)==null?void 0:u.isNativePlatform)!=null&&h.call(u))){s(!1);return}return Hd(Nt,y=>qe(this,null,function*(){try{if(y)yield l(y);else{const w=localStorage.getItem(Bt);if(w)try{const M=JSON.parse(w);if(M&&M.uid){if(t(M),s(!1),!Nt.currentUser){const R=typeof window!="undefined"&&window.location.hostname==="localhost"?"http://localhost:5000":"";fetch(`${R}/api/auth/custom-token`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({uid:M.uid,email:M.email})}).then(A=>A.json()).then(A=>qe(this,null,function*(){A.success&&A.customToken&&(yield Ea(Nt,A.customToken))})).catch(()=>{})}return}}catch(M){}localStorage.removeItem(Bt),t(null)}}catch(w){}y||s(!1)}))},[]),re.useEffect(()=>{var u,h;if(window.__PRERENDER_INJECTED&&!((h=(u=window.Capacitor)==null?void 0:u.isNativePlatform)!=null&&h.call(u))){s(!1);return}(()=>qe(this,null,function*(){try{s(!0);const y=yield Vd(Nt);if(y!=null&&y.user){yield l(y.user);const w=localStorage.getItem("lastPath");w&&(localStorage.removeItem("lastPath"),window.location.replace(w))}}catch(y){}finally{s(!1)}}))()},[]);const _={user:e,ROLES:o,login:c,signup:d,logout:m,googleLogin:p,setupRecaptcha:g,updateProfileData:f,loading:n};return r.jsx(ac.Provider,{value:_,children:i})}const io="acb_offline_sessions",ta="acb_offline_tasks",na="acb_offline_task_updates";function Go(i){try{const e=so();e.push(zn(ut({},i),{_queuedAt:Date.now(),_synced:!1})),localStorage.setItem(io,JSON.stringify(e))}catch(e){}}function so(){try{const i=localStorage.getItem(io);return i?JSON.parse(i):[]}catch(i){return[]}}function L0(i){try{const e=localStorage.getItem(ta),t=e?JSON.parse(e):[];t.push(zn(ut({},i),{_queuedAt:Date.now()})),localStorage.setItem(ta,JSON.stringify(t))}catch(e){}}function I0(i,e){try{const t=localStorage.getItem(na),n=t?JSON.parse(t):[];n.push({taskId:i,updates:e,_queuedAt:Date.now()}),localStorage.setItem(na,JSON.stringify(n))}catch(t){}}function Ho(){return so().length}function Vo(i,e){return qe(this,null,function*(){if(!i||!e)return{syncedSessions:0,syncedTasks:0};let t=0,n=0;const s=so();if(s.length>0){const l=[];for(const d of s)try{const a=d,{_queuedAt:c,_synced:p}=a,g=Sa(a,["_queuedAt","_synced"]);yield dr(ea(i,"StudySessions"),g);try{const f=Sn(i,"users",e),m=yield fa(f);if(m.exists()){const _=m.data(),S=g.date,h=_.lastStudyDate!==S?g.duration:(_.todayStudyTime||0)+g.duration;yield Li(f,{totalStudyTime:(_.totalStudyTime||0)+g.duration,todayStudyTime:h,lastStudyDate:S,isStudying:!1})}}catch(f){}t++}catch(c){l.push(d)}localStorage.setItem(io,JSON.stringify(l))}try{const l=localStorage.getItem(ta),d=l?JSON.parse(l):[];if(d.length>0){const c=[];for(const p of d)try{const o=p,{_queuedAt:g,tempId:f}=o,m=Sa(o,["_queuedAt","tempId"]);yield dr(ea(i,"Tasks"),m),n++}catch(g){c.push(p)}localStorage.setItem(ta,JSON.stringify(c))}}catch(l){}try{const l=localStorage.getItem(na),d=l?JSON.parse(l):[];if(d.length>0){const c=[];for(const p of d)try{p.taskId&&!p.taskId.startsWith("temp_")&&(yield Li(Sn(i,"Tasks",p.taskId),p.updates))}catch(g){c.push(p)}localStorage.setItem(na,JSON.stringify(c))}}catch(l){}return{syncedSessions:t,syncedTasks:n}})}const et=sc("AppBlocker"),rc=re.createContext(null);function jo(){return re.useContext(rc)}function tu({children:i}){const{user:e}=mi(),t=(ce,F)=>{try{const ee=localStorage.getItem(ce);return ee!==null?JSON.parse(ee):F}catch(ee){return F}},[n,s]=re.useState(!1),[a,o]=re.useState(0),[l,d]=re.useState("OTHERS"),[c,p]=re.useState(0),[g,f]=re.useState(0),[m,_]=re.useState(0),[S,u]=re.useState("COUNTDOWN"),[h,y]=re.useState(!1),[w,M]=re.useState(!1),[R,A]=re.useState(()=>t("allowedPackages","")),[x,E]=re.useState(()=>t("lockMode","NORMAL")),[U,D]=re.useState([]),[I,z]=re.useState(""),q=re.useRef(null),N=()=>{var ce,F,ee,se,pe,ae;return sn.isNativePlatform()||typeof window!="undefined"&&window.Capacitor&&(((F=(ce=window.Capacitor).isNativePlatform)==null?void 0:F.call(ce))||((se=(ee=window.Capacitor).isPluginAvailable)==null?void 0:se.call(ee,"AppBlocker")))||((ae=(pe=sn).isPluginAvailable)==null?void 0:ae.call(pe,"AppBlocker"))},W=()=>qe(this,null,function*(){if(N())try{if(et&&et.getInstalledApps){const{apps:ce}=yield et.getInstalledApps();D(ce.sort((F,ee)=>F.name.localeCompare(ee.name)))}}catch(ce){}}),Y=()=>{if(!(localStorage.getItem("timerActive")==="true"))return;const F=localStorage.getItem("study_timer_mode")||S,ee=Date.now();if(F==="COUNTDOWN"){const se=localStorage.getItem("study_timer_target_end");if(se){const pe=Number(se),ae=Math.ceil((pe-ee)/1e3);if(ae<=0){const Pe=Math.max(0,Math.floor((ee-pe)/1e3));u("STOPWATCH"),y(!0),o(Pe),localStorage.setItem("study_timer_mode","STOPWATCH"),localStorage.setItem("study_timer_started_at",String(pe)),localStorage.removeItem("study_timer_target_end"),et&&et.stopBlocker&&et.stopBlocker().catch(()=>{}),Xt.set({key:"isBlockerActive",value:"false"}).catch(()=>{}),Xt.set({key:"countdownEndTime",value:"0"}).catch(()=>{})}else o(ae)}}else{const se=localStorage.getItem("study_timer_started_at");if(se){const pe=Number(se),ae=Math.max(0,Math.floor((ee-pe)/1e3));o(ae)}}};re.useEffect(()=>{(()=>qe(this,null,function*(){N()&&(yield W());try{const F=localStorage.getItem("timerActive")==="true",ee=localStorage.getItem("study_timer_target_end"),se=localStorage.getItem("study_timer_started_at"),pe=localStorage.getItem("study_timer_mode")||"COUNTDOWN",ae=Date.now();if(F){if(pe==="COUNTDOWN"&&ee){const Pe=Number(ee);if(Pe>ae){const Ye=Math.ceil((Pe-ae)/1e3);o(Ye),u("COUNTDOWN"),s(!0)}else{const Ye=Math.max(0,Math.floor((ae-Pe)/1e3));o(Ye),u("STOPWATCH"),y(!0),s(!0)}}else if(pe==="STOPWATCH"&&se){const Pe=Number(se),Ye=Math.max(0,Math.floor((ae-Pe)/1e3));o(Ye),u("STOPWATCH"),s(!0)}}if(N()){const Pe=yield Xt.get({key:"countdownEndTime"}),Ye=Number(Pe.value||0);if(Ye>ae){const De=Math.ceil((Ye-ae)/1e3);localStorage.setItem("timerActive","true"),localStorage.setItem("study_timer_mode","COUNTDOWN"),localStorage.setItem("study_timer_target_end",String(Ye)),o(De),s(!0),u("COUNTDOWN");const Be=yield Xt.get({key:"allowedPackages"});Be.value&&A(Be.value)}else Ye>0&&Ye<=ae&&(et&&et.stopBlocker&&(yield et.stopBlocker().catch(()=>{})),yield Xt.set({key:"isBlockerActive",value:"false"}),yield Xt.set({key:"countdownEndTime",value:"0"}))}}catch(F){}localStorage.setItem("focusBroken","false")}))()},[]);const G=ce=>{if(A(ce),localStorage.setItem("allowedPackages",JSON.stringify(ce)),N()){Xt.set({key:"allowedPackages",value:ce});try{const F=(ce||"").split(",").filter(Boolean);F.includes("com.apnacollegebihar.online")||F.push("com.apnacollegebihar.online"),et&&et.setAllowedPackages&&et.setAllowedPackages({packages:F})}catch(F){}}},ie=ce=>{E(ce),localStorage.setItem("lockMode",JSON.stringify(ce)),N()&&Xt.set({key:"lockMode",value:ce})},V=ce=>{const F=Date.now();if(!ce)y(!1),localStorage.removeItem("study_timer_started_at"),localStorage.removeItem("study_timer_target_end"),localStorage.removeItem("study_timer_total_duration"),localStorage.setItem("timerActive","false");else{localStorage.setItem("timerActive","true"),localStorage.setItem("study_timer_started_at",String(F)),localStorage.setItem("study_timer_mode",S);const ee=a>0?a:c*3600+g*60+m;if(S==="COUNTDOWN"){const se=F+ee*1e3;localStorage.setItem("study_timer_target_end",String(se)),localStorage.setItem("study_timer_total_duration",String(ee)),Xt.set({key:"countdownEndTime",value:String(se)}).catch(()=>{})}else localStorage.removeItem("study_timer_target_end"),Xt.set({key:"countdownEndTime",value:"0"}).catch(()=>{})}if(s(ce),window.dispatchEvent(new Event("study_timer_updated")),N())try{if(ce){if(et&&et.setBlockerActive&&et.setBlockerActive({active:!0}),S==="COUNTDOWN"){const se=a>0?a:c*3600+g*60+m;et&&et.startCountdown&&et.startCountdown({minutes:Math.ceil(se/60)})}const ee=(R||"").split(",").filter(Boolean);ee.includes("com.apnacollegebihar.online")||ee.push("com.apnacollegebihar.online"),et&&et.setAllowedPackages&&et.setAllowedPackages({packages:ee}),Xt.set({key:"isBlockerActive",value:"true"})}else et&&et.stopBlocker&&et.stopBlocker(),Xt.set({key:"isBlockerActive",value:"false"}),Xt.set({key:"countdownEndTime",value:"0"})}catch(ee){}},X=ce=>{M(ce),localStorage.setItem("focusBroken",JSON.stringify(ce))};re.useEffect(()=>{const ce=F=>{F.key==="timerActive"&&s(JSON.parse(F.newValue)),F.key==="focusBroken"&&M(JSON.parse(F.newValue)),F.key==="lockMode"&&E(JSON.parse(F.newValue))};return window.addEventListener("storage",ce),()=>window.removeEventListener("storage",ce)},[]),re.useEffect(()=>{n||o(S==="COUNTDOWN"?c*3600+g*60+m:0)},[S,c,g,m,n]);const ne=(ce=null)=>qe(this,null,function*(){var Pe,Ye,De;const F=localStorage.getItem("beu_mentorship_active_roll");if(!e&&!F){if(y(!1),V(!1),o(0),typeof window!="undefined"&&((Pe=window.desktopBridge)!=null&&Pe.stopFocus))try{window.desktopBridge.stopFocus()}catch(Be){}return}const ee=Number(localStorage.getItem("study_timer_total_duration"))||c*3600+g*60+m,se=ce||(h?ee+a:S==="STOPWATCH"?a:Math.max(0,ee-a));if(se<5){if(y(!1),V(!1),o(0),typeof window!="undefined"&&((Ye=window.desktopBridge)!=null&&Ye.stopFocus))try{window.desktopBridge.stopFocus()}catch(Be){}return}if(y(!1),V(!1),o(0),typeof window!="undefined"&&((De=window.desktopBridge)!=null&&De.stopFocus))try{window.desktopBridge.stopFocus()}catch(Be){}const pe=new Date().toLocaleDateString("en-CA"),ae={userId:e?e.uid:F||"guest",userName:e?e.name||"Scholar":localStorage.getItem("beu_mentorship_active_student_name")||"BEU Student",subject:l||"Core Engineering Subject",duration:se,date:pe,createdAt:new Date().toISOString()};try{const Be=F||(e==null?void 0:e.roll)||(e==null?void 0:e.phone);if(Be){const te=JSON.parse(localStorage.getItem(`beu_study_logs_${Be}`)||"[]"),be=(se/3600).toFixed(2),rt=[{id:Date.now(),date:"Today · "+new Date().toLocaleTimeString("en-IN",{hour:"2-digit",minute:"2-digit"}),subject:l||"Core Engineering Subject",topic:"Built-in Focus Hub Session ("+formatDuration(se)+")",hours:be<.1?"0.2":be,duration:se,dateStr:pe,today:!0,status:"Completed",durationText:formatDuration(se)+" (Built-in /study Hub)",byTimer:!0,source:"Focus Hub (/study)",createdAt:new Date().toISOString()},...te];localStorage.setItem(`beu_study_logs_${Be}`,JSON.stringify(rt));const mt=`beu_today_study_${Be}_${pe}`,tt=parseInt(localStorage.getItem(mt)||"0",10);localStorage.setItem(mt,String(tt+se));const Dt=`beu_today_study_seconds_${pe}`,ht=parseInt(localStorage.getItem(Dt)||"0",10);localStorage.setItem(Dt,String(ht+se));const xt=JSON.parse(localStorage.getItem("beu_all_study_logs_registry")||"{}");xt[Be]=rt,localStorage.setItem("beu_all_study_logs_registry",JSON.stringify(xt)),localStorage.removeItem("study_timer_started_at"),window.dispatchEvent(new Event("study_timer_updated")),yt.success(`Session automatically synced to your BEU Mentor! (${formatDuration(se)})`,{icon:"👨‍🏫",duration:4e3})}}catch(Be){}if(e){if(!navigator.onLine){Go(ae),yt("💾 Session saved locally & synced to mentor!",{duration:4e3,style:{background:"#1e293b",color:"#f8fafc",fontWeight:"800",fontSize:"12px"}});return}try{Ho()>0&&Vo(tn,e.uid).then(je=>{je>0&&yt.success(`${je} offline session(s) synced!`,{duration:3e3})}).catch(()=>{}),yield dr(ea(tn,"StudySessions"),ae);const te=Sn(tn,"users",e.uid),be=yield fa(te);if(be.exists()){const je=be.data(),mt=je.lastStudyDate!==pe?se:(je.todayStudyTime||0)+se,tt=new Date;tt.setDate(tt.getDate()-1);const Dt=tt.toLocaleDateString("en-CA");let ht=je.streak||0,xt=je.streakDate||"";xt!==pe&&xt!==Dt&&(ht=0),mt>=7200&&xt!==pe&&(xt===Dt?ht+=1:ht=1,xt=pe),yield Li(te,{totalStudyTime:(je.totalStudyTime||0)+se,todayStudyTime:mt,lastStudyDate:pe,streak:ht,streakDate:xt,isStudying:!1})}I&&(yield Li(Sn(tn,"Tasks",I),{done:!0}),z("")),yt.success("Study session saved successfully! 🎓",{duration:3e3})}catch(Be){Go(ae),yt("📱 Session saved locally.",{duration:4e3,style:{background:"#1e293b",color:"#f8fafc",fontWeight:"800",fontSize:"12px"}})}}});re.useEffect(()=>{e&&Li(Sn(tn,"users",e.uid),{isStudying:n}).catch(()=>{})},[n,e]),re.useEffect(()=>{if(!e)return;const ce=()=>qe(this,null,function*(){if(Ho()!==0)try{const ee=yield Vo(tn,e.uid);ee>0&&yt.success(`✅ ${ee} offline session(s) synced to cloud!`,{duration:4e3})}catch(ee){}});return window.addEventListener("online",ce),()=>window.removeEventListener("online",ce)},[e]),re.useEffect(()=>{const ce=F=>{n&&(F.preventDefault(),F.returnValue="")};return window.addEventListener("beforeunload",ce),()=>{window.removeEventListener("beforeunload",ce)}},[n]),re.useEffect(()=>{if(n){Y(),q.current=setInterval(()=>{Y()},1e3);const ce=()=>{document.visibilityState==="visible"&&Y()},F=()=>Y();document.addEventListener("visibilitychange",ce),window.addEventListener("focus",F),window.addEventListener("pageshow",F);let ee=null,se=null;return typeof Kn!="undefined"&&Kn.addListener&&(ee=Kn.addListener("appStateChange",pe=>{pe&&pe.isActive&&Y()}),se=Kn.addListener("resume",()=>{Y()})),()=>{clearInterval(q.current),document.removeEventListener("visibilitychange",ce),window.removeEventListener("focus",F),window.removeEventListener("pageshow",F),ee&&ee.then(pe=>pe.remove()).catch(()=>{}),se&&se.then(pe=>pe.remove()).catch(()=>{})}}else clearInterval(q.current)},[n,S]);const we={timerActive:n,setTimerActive:V,timerTime:a,setTimerTime:o,timerSubject:l,setTimerSubject:d,customHours:c,setCustomHours:p,customMinutes:g,setCustomMinutes:f,customSeconds:m,setCustomSeconds:_,timerMode:S,setTimerMode:u,overtimeActive:h,setOvertimeActive:y,saveGlobalSession:ne,focusBroken:w,setFocusBroken:X,allowedPackages:R,setAllowedPackages:G,lockMode:x,setLockMode:ie,installedApps:U,fetchApps:W,selectedTaskId:I,setSelectedTaskId:z,launchApp:ce=>qe(this,null,function*(){if(N())try{et&&et.unlockApp&&(yield et.unlockApp()),et&&et.launchApp&&(yield et.launchApp({packageName:ce}))}catch(F){}}),openUsageAccessSettings:()=>qe(this,null,function*(){if(N())try{et&&et.requestUsageStatsPermission&&(yield et.requestUsageStatsPermission())}catch(ce){}})};return r.jsx(rc.Provider,{value:we,children:i})}const kt="https://www.apnacollegebihar.online";function nu(i){const e=i.split("/").filter(Boolean),t=[{"@type":"ListItem",position:1,name:"Home",item:kt}];let n="";return e.forEach((s,a)=>{n+=`/${s}`,t.push({"@type":"ListItem",position:a+2,name:s.replace(/-/g," ").replace(/\b\w/g,o=>o.toUpperCase()),item:`${kt}${n}`})}),t}function oc({title:i="Apna College Bihar | UGEAC Counselling 2026, B.Tech Notes, PYQ & College Predictor",description:e="Bihar Engineering Counselling 2026 - UGEAC College Predictor, Cutoff Ranks, B.Tech Notes, PYQ Papers & CGPA Calculator. Official resource for Bihar Engineering students.",keywords:t="UGEAC 2026, Bihar Engineering Counselling, BCECE counselling 2026, Bihar college predictor, B.Tech Notes PDF, Engineering Study Material Bihar",image:n=`${kt}/acb_brand_final.png`,canonical:s=null,schema:a=null,faqs:o=null,noindex:l=!1}){const d=Gi(),c=i.includes("Apna College Bihar")?i:`${i} | Apna College Bihar`;let p=s;if(!p){const m=d.pathname==="/"?"/":d.pathname.replace(/\/$/,"");p=`${kt}${m}`}const g=[{"@type":"EducationalOrganization","@id":`${kt}/#organization`,name:"Apna College Bihar",alternateName:["ACB","Apna College Bihar BEU"],url:kt,logo:{"@type":"ImageObject",url:`${kt}/logo-acb.png`},description:"Free academic study engine, BEU semester notes, PYQs, CGPA calculator, and UGEAC college predictor for Bihar Engineering University (BEU) students across all 38 Government Engineering Colleges in Bihar.",founder:{"@type":"Person","@id":`${kt}/#founder`,name:"Er. Prince Kumar",jobTitle:"Founder & Lead Engineering Educator",url:`${kt}/about`},areaServed:{"@type":"State",name:"Bihar",containedInPlace:{"@type":"Country",name:"India"}},knowsAbout:["Bihar Engineering University (BEU Patna)","UGEAC Bihar Engineering Counselling","BCECEB Engineering Admission","B.Tech Semester Notes and PYQs","BEU SGPA and CGPA Calculation"],contactPoint:{"@type":"ContactPoint",email:"prince86944@gmail.com",contactType:"student support",availableLanguage:["English","Hindi"]},offers:{"@type":"Offer",price:"0",priceCurrency:"INR",availability:"https://schema.org/InStock",category:"Free Engineering Study Resources"}},{"@type":"WebSite","@id":`${kt}/#website`,url:kt,name:"Apna College Bihar",publisher:{"@id":`${kt}/#organization`},potentialAction:{"@type":"SearchAction",target:{"@type":"EntryPoint",urlTemplate:`${kt}/notes?q={search_term_string}`},"query-input":"required name=search_term_string"}},{"@type":"WebPage","@id":`${p}#webpage`,url:p,name:c,description:e,isPartOf:{"@id":`${kt}/#website`},about:{"@id":`${kt}/#organization`},inLanguage:"en-IN"},{"@type":"BreadcrumbList","@id":`${p}#breadcrumb`,itemListElement:nu(d.pathname)}];Array.isArray(o)&&o.length>0&&g.push({"@type":"FAQPage","@id":`${p}#faq`,mainEntity:o.map(m=>({"@type":"Question",name:m.question,acceptedAnswer:{"@type":"Answer",text:m.answer}}))});const f={"@context":"https://schema.org","@graph":g};return r.jsxs(cd,{children:[r.jsx("title",{children:c}),r.jsx("meta",{name:"description",content:e}),r.jsx("meta",{name:"keywords",content:t}),r.jsx("meta",{name:"viewport",content:"width=device-width, initial-scale=1.0"}),r.jsx("meta",{name:"robots",content:l?"noindex, follow":"index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"}),r.jsx("meta",{name:"author",content:"Er. Prince Kumar, Apna College Bihar"}),r.jsx("meta",{name:"geo.region",content:"IN-BR"}),r.jsx("meta",{name:"geo.placename",content:"Patna, Bihar"}),r.jsx("link",{rel:"canonical",href:p}),r.jsx("meta",{property:"og:type",content:"website"}),r.jsx("meta",{property:"og:url",content:p}),r.jsx("meta",{property:"og:title",content:c}),r.jsx("meta",{property:"og:description",content:e}),r.jsx("meta",{property:"og:site_name",content:"Apna College Bihar"}),r.jsx("meta",{property:"og:image",content:n}),r.jsx("meta",{property:"og:locale",content:"en_IN"}),r.jsx("meta",{name:"twitter:card",content:"summary_large_image"}),r.jsx("meta",{name:"twitter:title",content:c}),r.jsx("meta",{name:"twitter:description",content:e}),r.jsx("meta",{name:"twitter:image",content:n}),r.jsx("script",{type:"application/ld+json",children:JSON.stringify(f)}),a&&r.jsx("script",{type:"application/ld+json",children:JSON.stringify(a)})]})}function iu({isOpen:i,onClose:e,mode:t="SUPPORT",onContinueWithoutDonating:n,pendingUrl:s}){const[a,o]=re.useState(!1);if(!i)return null;const l="apnacollegebihar@slc",d=()=>{navigator.clipboard.writeText(l),Hs.success("UPI ID Copied to clipboard!"),o(!0),setTimeout(()=>o(!1),2e3)},c=()=>{n?n():s&&window.open(s,"_blank"),e()},p=r.jsx("div",{className:"fixed inset-0 top-0 left-0 right-0 bottom-0 w-screen h-screen z-[99999] flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200 modal-backdrop",onClick:e,children:r.jsxs("div",{className:"bg-white md:bg-[#0c1322] rounded-3xl shadow-2xl max-w-[400px] w-full max-h-[92dvh] sm:max-h-[88vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 border border-slate-100 md:border-white/20 modal-dialog-content",onClick:g=>g.stopPropagation(),children:[r.jsxs("div",{className:"bg-gradient-to-r from-blue-700 via-indigo-700 to-rose-700 relative pt-3.5 pb-2.5 sm:pt-4 sm:pb-3 flex flex-col items-center flex-shrink-0 text-center px-4",children:[r.jsx("button",{onClick:e,className:"absolute top-2.5 right-2.5 text-white/80 hover:text-white transition-colors p-1.5 bg-white/15 hover:bg-white/25 rounded-full cursor-pointer","aria-label":"Close",children:r.jsx(ci,{size:15})}),r.jsxs("div",{className:"inline-flex items-center gap-1.5 mb-0.5",children:[r.jsx("span",{className:"text-base sm:text-lg",children:"❤️"}),r.jsx("h3",{className:"font-heading font-black text-white text-sm sm:text-base tracking-wide uppercase",children:"Apna College Bihar Family"})]}),r.jsx("p",{className:"text-[10px] font-bold text-rose-100/90 tracking-wider",children:"Built By Students, Powered By Community 🚀"})]}),r.jsxs("div",{className:"p-3 sm:p-4 flex flex-col items-center overflow-y-auto overscroll-contain",children:[r.jsxs("div",{className:"w-full bg-gradient-to-b from-rose-50/90 via-blue-50/70 to-amber-50/60 md:from-slate-800/90 md:via-slate-800/80 md:to-slate-850 border border-rose-200/80 md:border-white/15 rounded-2xl p-2.5 sm:p-3 text-center mb-2.5 shadow-xs",children:[r.jsx("div",{className:"inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-600 text-white text-[9px] font-black uppercase tracking-wider mb-1.5 shadow-xs",children:"Student Support Initiative"}),r.jsx("p",{className:"text-[11px] sm:text-xs font-black text-slate-800 md:text-white leading-snug mb-1",children:'"Hamein apne liye nahi chahiye - aapke liye better resources aur server cost ke liye chahiye!"'}),r.jsxs("p",{className:"text-[10px] sm:text-[11px] text-slate-600 md:text-slate-200 font-medium leading-relaxed",children:["Yahan Bihar ke sabhi ",r.jsx("strong",{children:"38 Govt Engineering Colleges"})," ke liye notes, PYQs aur tools ",r.jsx("strong",{children:"100% FREE"})," hain. Aapka chhota sa support ",r.jsx("strong",{className:"text-rose-600 md:text-rose-400 font-bold",children:"(₹50, ₹100 ya apni marzi se)"})," sirf better study resources, storage aur 24x7 server cost ke liye lagta hai taaki yeh platform hamesha free aur fast chale!"]}),r.jsxs("div",{className:"flex items-center justify-center gap-2 mt-2 pt-1.5 border-t border-rose-200/60 md:border-white/10",children:[r.jsx("span",{className:"px-2.5 py-0.5 rounded-lg bg-white/90 md:bg-white/10 border border-rose-300 md:border-rose-400/40 text-[10px] font-black text-rose-700 md:text-rose-300 shadow-2xs",children:"₹50"}),r.jsx("span",{className:"px-2.5 py-0.5 rounded-lg bg-white/90 md:bg-white/10 border border-indigo-300 md:border-indigo-400/40 text-[10px] font-black text-indigo-700 md:text-indigo-300 shadow-2xs",children:"₹100"}),r.jsx("span",{className:"text-[9px] font-bold text-slate-500 md:text-slate-400",children:"Ya apni iccha se 🤝"})]})]}),r.jsx("div",{className:"w-28 h-28 sm:w-32 sm:h-32 bg-white rounded-2xl p-1.5 border-2 border-dashed border-rose-300 flex items-center justify-center overflow-hidden mb-2.5 shadow-md flex-shrink-0 qr-code-box",children:r.jsx("img",{src:"/scanner-qr.jpg",alt:"UPI Scanner QR Code",className:"w-full h-full object-contain rounded-xl"})}),r.jsxs("div",{className:"w-full bg-slate-50 md:bg-slate-800/90 border border-slate-200 md:border-white/15 hover:border-rose-300 md:hover:border-rose-400 rounded-xl p-2 sm:p-2.5 flex items-center justify-between group cursor-pointer hover:bg-rose-50/30 md:hover:bg-slate-750 transition-all shadow-xs",onClick:d,children:[r.jsxs("div",{className:"text-left pr-2 truncate",children:[r.jsx("p",{className:"text-[9px] font-bold text-rose-600 md:text-rose-400 uppercase tracking-widest mb-0.5",children:"Official UPI ID (Tap to Copy)"}),r.jsx("p",{className:"text-xs sm:text-sm font-black text-slate-900 md:text-white font-mono tracking-tight select-all truncate",children:l})]}),r.jsx("button",{type:"button",onClick:g=>{g.stopPropagation(),d()},className:`px-3 py-1.5 rounded-lg text-[11px] font-black uppercase tracking-wider flex items-center gap-1 transition-all shadow-xs shrink-0 cursor-pointer ${a?"bg-emerald-600 text-white shadow-emerald-500/25 scale-105":"bg-rose-600 hover:bg-rose-700 text-white shadow-rose-500/25 group-hover:scale-105"}`,children:a?r.jsxs(r.Fragment,{children:[r.jsx(ud,{size:13,strokeWidth:3}),r.jsx("span",{children:"Copied!"})]}):r.jsxs(r.Fragment,{children:[r.jsx(Zl,{size:13,strokeWidth:2.5}),r.jsx("span",{children:"Copy"})]})})]}),r.jsxs("p",{className:"text-[9px] text-slate-500 md:text-slate-400 font-semibold uppercase tracking-wider text-center mt-1.5",children:["UPI Remark mein apna ",r.jsx("strong",{className:"text-slate-800 md:text-slate-200",children:"Name & College"})," likhein - Wall of Fame me aayenge!"]})]}),r.jsx("div",{className:"p-2.5 sm:p-3 bg-white md:bg-[#0c1322] border-t border-slate-100 md:border-white/10 flex-shrink-0",children:t==="DOWNLOAD"?r.jsx("button",{onClick:c,className:"w-full py-2.5 sm:py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-blue-600/20 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer",children:r.jsx("span",{children:"Download File & Continue"})}):r.jsx("button",{onClick:e,className:"w-full py-2.5 sm:py-3 bg-gradient-to-r from-rose-600 to-indigo-600 hover:from-rose-700 hover:to-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-rose-600/20 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer",children:r.jsx("span",{children:"Close & Continue"})})})]})});return typeof document=="undefined"?null:dd.createPortal(p,document.body)}function su(){var l;const[i,e]=re.useState(!1),t=Gi(),n=!!(sn.isNativePlatform()||typeof window!="undefined"&&((l=window.Capacitor)!=null&&l.isNative||window.location.protocol==="file:"||window.location.hostname==="localhost"&&!window.location.port)),s=!!(n||t.pathname==="/hub"||typeof window!="undefined"&&(new URLSearchParams(window.location.search).get("standalone")==="true"||sessionStorage.getItem("standalone")==="true")),[a,o]=Ie.useState(()=>typeof window=="undefined"?!1:!!(n||window.innerWidth<768||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")));return Ie.useEffect(()=>{const d=()=>{o(!!(n||window.innerWidth<768||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")))};return window.addEventListener("resize",d),()=>window.removeEventListener("resize",d)},[n]),s?r.jsxs("footer",{className:"shrink-0 bg-transparent text-slate-500 py-8 px-6 mt-4 w-full",children:[r.jsxs("div",{className:"flex flex-wrap justify-center gap-4 px-4 mb-6 text-xs font-semibold",children:[r.jsx(Ce,{to:"/contact",className:"hover:text-blue-600 transition-colors",children:"Contact"}),r.jsx(Ce,{to:"/author",className:"hover:text-blue-600 transition-colors",children:"Developer"}),r.jsx(Ce,{to:"/privacy-policy",className:"hover:text-blue-600 transition-colors",children:"Privacy"}),r.jsx(Ce,{to:"/terms",className:"hover:text-blue-600 transition-colors",children:"Terms"}),r.jsx(Ce,{to:"/dmca",className:"hover:text-blue-600 transition-colors",children:"DMCA"}),r.jsx(Ce,{to:"/disclaimer",className:"hover:text-blue-600 transition-colors",children:"Disclaimer"}),r.jsx(Ce,{to:"/delete-account",className:"hover:text-blue-600 transition-colors",children:"Delete Account"}),r.jsx("button",{type:"button",onClick:()=>e(!0),className:"text-rose-600 hover:text-rose-700 font-bold transition-colors cursor-pointer",children:"Donate Us ❤️"})]}),r.jsx(iu,{isOpen:i,mode:"SUPPORT",onClose:()=>e(!1)}),r.jsxs("div",{className:"text-center flex flex-col items-center justify-center gap-2 text-xs",children:[r.jsxs("p",{className:"text-slate-400",children:["© ",new Date().getFullYear()," Apna College Bihar. All rights reserved."]}),r.jsxs("p",{className:"text-slate-500 font-medium",children:["Developed by ",r.jsx(Ce,{to:"/author",className:"text-blue-600 font-bold hover:underline",children:"Prince Kumar"})," • 100% Free Mission for All BEU Students ❤️"]})]})]}):a?r.jsx("footer",{className:"shrink-0 bg-white/80 backdrop-blur-md border-t border-slate-200/90 text-slate-600 pt-7 pb-28 px-4 mt-6 w-full select-none",children:r.jsxs("div",{className:"max-w-md mx-auto space-y-4 text-center",children:[r.jsxs("div",{className:"flex items-center justify-center gap-2.5",children:[r.jsx("div",{className:"w-8 h-8 rounded-xl overflow-hidden border border-slate-200 shadow-2xs",children:r.jsx("img",{src:"/logo-acb.png?v=99",alt:"ACB Logo",className:"w-full h-full object-cover"})}),r.jsxs("div",{className:"text-left",children:[r.jsxs("span",{className:"font-heading font-black text-xs tracking-tight text-slate-900 block leading-none",children:["Apna College ",r.jsx("span",{className:"text-blue-600",children:"Bihar"})]}),r.jsx("span",{className:"text-[9px] text-slate-500 font-bold uppercase tracking-wider block mt-0.5",children:"#1 Study Hub for BEU Students"})]})]}),r.jsxs("div",{className:"flex flex-wrap justify-center gap-1.5 text-[11px] font-semibold text-slate-600",children:[r.jsx(Ce,{to:"/notes",className:"px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors",children:"Notes"}),r.jsx(Ce,{to:"/pyq",className:"px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors",children:"PYQs"}),r.jsx(Ce,{to:"/syllabus",className:"px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors",children:"Syllabus"}),r.jsx(Ce,{to:"/mentorship",className:"px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors",children:"Mentorship"}),r.jsx(Ce,{to:"/contact",className:"px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors",children:"Contact"}),r.jsx(Ce,{to:"/privacy-policy",className:"px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors",children:"Privacy"}),r.jsx(Ce,{to:"/terms",className:"px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors",children:"Terms"}),r.jsx(Ce,{to:"/dmca",className:"px-2 py-1 rounded-lg bg-slate-100 hover:bg-blue-50 hover:text-blue-600 transition-colors",children:"DMCA"})]}),r.jsxs("div",{className:"flex items-center justify-center gap-2.5 pt-1",children:[r.jsx("a",{href:"https://whatsapp.com/channel/0029VbC6FsH3wtb5UEDvrW0a",target:"_blank",rel:"noopener noreferrer",className:"w-8 h-8 rounded-xl flex items-center justify-center text-emerald-600 bg-emerald-50 border border-emerald-200/80 active:scale-95 transition-all shadow-2xs","aria-label":"WhatsApp Channel",children:r.jsx(sr,{size:15})}),r.jsx("a",{href:"https://t.me/apnacollegebihar",target:"_blank",rel:"noopener noreferrer",className:"w-8 h-8 rounded-xl flex items-center justify-center text-sky-600 bg-sky-50 border border-sky-200/80 active:scale-95 transition-all shadow-2xs","aria-label":"Telegram Channel",children:r.jsx(Nn,{size:15})}),r.jsx("a",{href:"https://youtube.com/@apnacollegebihar",target:"_blank",rel:"noopener noreferrer",className:"w-8 h-8 rounded-xl flex items-center justify-center text-rose-600 bg-rose-50 border border-rose-200/80 active:scale-95 transition-all shadow-2xs","aria-label":"YouTube Channel",children:r.jsx(ns,{size:15})})]}),r.jsxs("div",{className:"text-[10px] text-slate-500 pt-2 border-t border-slate-200/70 space-y-0.5",children:[r.jsxs("p",{children:["© ",new Date().getFullYear()," Apna College Bihar. All rights reserved."]}),r.jsxs("p",{className:"font-medium text-slate-500 flex items-center justify-center gap-1",children:["Made with ",r.jsx(ar,{size:11,className:"text-rose-500 fill-rose-500 inline"})," in Bihar for BEU Students"]})]})]})}):r.jsxs("footer",{className:"relative bg-transparent pt-12 sm:pt-16 pb-10 px-4 sm:px-6 md:px-12 mt-auto border-t border-white/10 text-slate-200 z-10",children:[r.jsxs("div",{className:"container mx-auto max-w-6xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-8",children:[r.jsxs("div",{className:"sm:col-span-2 lg:col-span-2 space-y-5",children:[r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx("img",{src:"/logo-acb.png?v=99",alt:"Apna College Bihar Logo",className:"w-11 h-11 sm:w-12 sm:h-12 rounded-xl shadow-sm border border-white/15"}),r.jsxs("div",{children:[r.jsx("span",{className:"text-lg sm:text-xl font-heading font-black tracking-tight text-white block leading-none",children:"Apna College Bihar"}),r.jsx("span",{className:"text-xs text-cyan-400 font-bold tracking-wider mt-1 block",children:"Official Study Engine"})]})]}),r.jsx("p",{className:"text-slate-300 font-medium text-xs sm:text-sm leading-relaxed max-w-sm",children:"The largest academic platform dedicated to Bihar engineering students. Free notes, PYQs, syllabus, and counselling tools."}),r.jsxs("div",{className:"flex gap-2.5 pt-1",children:[r.jsx("a",{href:"https://whatsapp.com/channel/0029VbC6FsH3wtb5UEDvrW0a",target:"_blank",rel:"noopener noreferrer",className:"w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-emerald-400 bg-emerald-500/20 hover:bg-emerald-600 hover:text-white hover:-translate-y-0.5 transition-all shadow-sm border border-emerald-500/30 group","aria-label":"WhatsApp Channel",children:r.jsx(sr,{size:18,className:"group-hover:scale-110 transition-transform"})}),r.jsx("a",{href:"https://t.me/apnacollegebihar",target:"_blank",rel:"noopener noreferrer",className:"w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-sky-400 bg-sky-500/20 hover:bg-[#0088cc] hover:text-white hover:-translate-y-0.5 transition-all shadow-sm border border-sky-500/30 group","aria-label":"Telegram Channel",children:r.jsx(Nn,{size:18,className:"group-hover:scale-110 transition-transform"})}),r.jsx("a",{href:"https://youtube.com/@apnacollegebihar",target:"_blank",rel:"noopener noreferrer",className:"w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-rose-400 bg-rose-500/20 hover:bg-rose-600 hover:text-white hover:-translate-y-0.5 transition-all shadow-sm border border-rose-500/30 group","aria-label":"YouTube Channel",children:r.jsx(ns,{size:18,className:"group-hover:scale-110 transition-transform"})})]})]}),r.jsxs("div",{className:"space-y-3 sm:space-y-4",children:[r.jsx("h4",{className:"text-xs font-heading font-bold text-white tracking-wider uppercase",children:"Resources"}),r.jsxs("div",{className:"flex flex-col gap-2.5 sm:gap-3",children:[r.jsx(Ce,{to:"/mentorship",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Free Senior Mentorship"}),r.jsx(Ce,{to:"/notes",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"B.Tech Notes"}),r.jsx(Ce,{to:"/pyq",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"PYQ Papers"}),r.jsx(Ce,{to:"/syllabus",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"BEU Syllabus"}),r.jsx(Ce,{to:"/cgpa",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"CGPA Calculator"}),r.jsx(Ce,{to:"/download",className:"text-xs sm:text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors",children:"Download Apps (Windows, Mac, Linux & Android)"})]})]}),r.jsxs("div",{className:"space-y-3 sm:space-y-4",children:[r.jsx("h4",{className:"text-xs font-heading font-bold text-white tracking-wider uppercase",children:"Company"}),r.jsxs("div",{className:"flex flex-col gap-2.5 sm:gap-3",children:[r.jsx(Ce,{to:"/about",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"About Us"}),r.jsx(Ce,{to:"/author",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Developer (Prince Kumar)"}),r.jsx(Ce,{to:"/blog",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Engineering Blog"}),r.jsx(Ce,{to:"/contact",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Contact Us"}),r.jsx(Ce,{to:"/directory",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Sitemap"})]})]}),r.jsxs("div",{className:"space-y-3 sm:space-y-4",children:[r.jsx("h4",{className:"text-xs font-heading font-bold text-white tracking-wider uppercase",children:"Legal"}),r.jsxs("div",{className:"flex flex-col gap-2.5 sm:gap-3",children:[r.jsx(Ce,{to:"/privacy-policy",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Privacy Policy"}),r.jsx(Ce,{to:"/terms",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Terms & Conditions"}),r.jsx(Ce,{to:"/dmca",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"DMCA Policy"}),r.jsx(Ce,{to:"/disclaimer",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Disclaimer"}),r.jsx(Ce,{to:"/delete-account",className:"text-xs sm:text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors",children:"Delete Account"})]})]})]}),r.jsxs("div",{className:"container mx-auto mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-center sm:text-left",children:[r.jsxs("p",{className:"text-slate-400",children:["© ",new Date().getFullYear()," Apna College Bihar. All rights reserved."]}),r.jsxs("p",{className:"text-slate-400 flex items-center gap-1 justify-center sm:justify-start",children:["Developed with ",r.jsx(ar,{size:14,className:"text-rose-500 fill-rose-500"})," by"," ",r.jsx(Ce,{to:"/author",className:"text-cyan-400 font-bold hover:underline",children:"Prince Kumar"})," - Mission: 100% Free Education for All"]})]})]})}const au={beu:{title:"BEU Material",subtitle:"Bihar Engineering University resources",items:[{name:"Notes Hub",path:"/notes",icon:dn},{name:"PYQ Papers",path:"/pyq",icon:Qt},{name:"BEU Syllabus",path:"/syllabus",icon:Qi},{name:"SGPA / CGPA",path:"/cgpa",icon:gn},{name:"Lecture Finder",path:"/lecture-finder",icon:ns},{name:"Attendance",path:"/attendance",icon:rr},{name:"Timetable",path:"/timetable",icon:Vs},{name:"BEU Notices",path:"/notifications",icon:ec}]},study:{title:"Study & Productivity",subtitle:"Focus tools, mentorship & study groups",items:[{name:"Focus Study Timer",path:"/study",icon:Yn},{name:"Study Resources",path:"/study-resources",icon:or},{name:"Study Groups",path:"/groups",icon:tc},{name:"Senior Mentorship",path:"/mentorship",icon:gn},{name:"Scientific Calc",path:"/calculator",icon:Pn},{name:"Blog & Guidance",path:"/blog",icon:Qt},{name:"Achievements",path:"/achievements",icon:Pi}]},gate:{title:"GATE 2027 (IIT Madras)",subtitle:"Tap any feature to open directly",items:[{name:"Syllabus & 30 Papers",path:"/gate?tab=syllabus",icon:dn},{name:"Previous Year Papers",path:"/gate?tab=pyqs",icon:Qt},{name:"Pattern & 2-Paper",path:"/gate?tab=pattern",icon:Qi},{name:"Mock Tests & Dates",path:"/gate?tab=mocks",icon:Yn},{name:"Marks Calc & Tracker",path:"/gate?tab=calculator",icon:Pn}]},ugeac:{title:"UGEAC & Colleges",subtitle:"Counselling, cutoffs & 38+ Govt colleges",items:[{name:"College Predictor",path:"/ugeac-predictor?tab=finder",icon:Nn},{name:"Rank Predictor",path:"/ugeac-predictor?tab=predictor",icon:Pn},{name:"Counselling Guide",path:"/ugeac-predictor?tab=guide",icon:dn},{name:"Compare Colleges",path:"/compare-colleges",icon:Nn},{name:"38+ Govt Colleges",path:"/colleges",icon:lr},{name:"UGEAC Info",path:"/ugeac-info",icon:Qt}]}};function ru(){const i=Gi(),e=ha(),[t,n]=re.useState(null),s=typeof window!="undefined"&&(new URLSearchParams(window.location.search).get("standalone")==="true"||sessionStorage.getItem("standalone")==="true"),a=f=>s?f.includes("?")?`${f}&standalone=true`:`${f}?standalone=true`:f,o=i.pathname==="/"||i.pathname==="/hub",l=["/notes","/pyq","/syllabus","/cgpa","/lecture-finder","/attendance","/timetable","/notifications"].some(f=>i.pathname.startsWith(f)),d=["/study","/study-resources","/groups","/mentorship","/calculator","/blog","/achievements"].some(f=>i.pathname.startsWith(f)),c=i.pathname.startsWith("/gate"),p=["/ugeac","/compare-colleges","/colleges"].some(f=>i.pathname.startsWith(f)),g=t?au[t]:null;return r.jsxs(r.Fragment,{children:[g&&r.jsx("div",{className:"fixed inset-0 z-[195] md:hidden bg-slate-950/60 backdrop-blur-xs flex items-end",onClick:()=>n(null),children:r.jsxs("div",{className:"w-full bg-white rounded-t-3xl border-t border-slate-200 p-4 pb-24 shadow-2xl animate-in slide-in-from-bottom-4 duration-200",onClick:f=>f.stopPropagation(),children:[r.jsxs("div",{className:"flex items-center justify-between pb-3 mb-3 border-b border-slate-100",children:[r.jsxs("div",{children:[r.jsx("h3",{className:"text-sm font-black text-slate-900",children:g.title}),r.jsx("p",{className:"text-[11px] text-slate-500",children:g.subtitle})]}),r.jsx("button",{type:"button",onClick:()=>n(null),className:"w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer","aria-label":"Close menu",children:r.jsx(ci,{size:16})})]}),r.jsx("div",{className:"grid grid-cols-2 gap-2 max-h-[55vh] overflow-y-auto",children:g.items.map(f=>{const m=f.icon;return r.jsxs("button",{type:"button",onClick:()=>{n(null),e(a(f.path))},className:"min-h-[46px] p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 flex items-center justify-between gap-2 text-left cursor-pointer active:scale-95 transition-all",children:[r.jsxs("div",{className:"flex items-center gap-2 min-w-0",children:[r.jsx(m,{size:15,className:"text-blue-600 shrink-0"}),r.jsx("span",{className:"text-xs font-bold text-slate-800 truncate",children:f.name})]}),r.jsx(Jl,{size:13,className:"text-slate-400 shrink-0"})]},f.name)})})]})}),r.jsx("nav",{"aria-label":"Mobile Bottom Navigation",className:"fixed bottom-0 inset-x-0 z-[200] md:hidden bg-white/95 backdrop-blur-2xl border-t border-slate-200/90 shadow-[0_-4px_25px_rgba(15,23,42,0.06)] px-1 pt-1.5 pb-[max(env(safe-area-inset-bottom,0px),0.5rem)]",children:r.jsxs("div",{className:"max-w-md mx-auto grid grid-cols-5 items-center gap-0.5",children:[r.jsxs(hd,{to:s?"/hub?standalone=true":"/",onClick:()=>n(null),className:`flex flex-col items-center justify-center min-h-[48px] py-1 rounded-xl transition-all select-none active:scale-95 ${o&&!t?"text-blue-600 font-extrabold":"text-slate-500 font-medium"}`,children:[r.jsx("div",{className:`px-2.5 py-1 rounded-lg ${o&&!t?"bg-blue-50 text-blue-600":""}`,children:r.jsx(fd,{size:18,strokeWidth:o?2.5:2})}),r.jsx("span",{className:`text-[10px] mt-0.5 leading-none ${o&&!t?"font-black text-blue-600":"text-slate-600"}`,children:"Home"})]}),[{id:"beu",label:"BEU",icon:dn,active:l},{id:"study",label:"Study",icon:Yn,active:d},{id:"gate",label:"GATE",icon:gn,active:c},{id:"ugeac",label:"UGEAC",icon:Ql,active:p}].map(f=>{const m=f.icon,_=t===f.id||f.active&&!t;return r.jsxs("button",{type:"button",onClick:()=>n(S=>S===f.id?null:f.id),className:`flex flex-col items-center justify-center min-h-[48px] py-1 rounded-xl transition-all select-none active:scale-95 cursor-pointer ${_?"text-blue-600 font-extrabold":"text-slate-500 font-medium"}`,children:[r.jsx("div",{className:`px-2.5 py-1 rounded-lg ${_?"bg-blue-50 text-blue-600":""}`,children:r.jsx(m,{size:18,strokeWidth:_?2.5:2})}),r.jsx("span",{className:`text-[10px] mt-0.5 leading-none ${_?"font-black text-blue-600":"text-slate-600"}`,children:f.label})]},f.id)})]})})]})}const wa=sc("AppBlocker");function Wo(){var pe,ae,Pe,Ye,De,Be;const i=typeof window!="undefined"&&!!(window.__ACB_DESKTOP__||window.isDesktopApp||(pe=window.desktopBridge)!=null&&pe.isDesktop||typeof navigator!="undefined"&&navigator.userAgent.includes("ApnaCollegeBiharDesktop")),e=typeof window!="undefined"&&(new URLSearchParams(window.location.search).get("standalone")==="true"||sessionStorage.getItem("standalone")==="true"),t=sn.isNativePlatform()||e,n=t||i,s=Gi(),a=ha(),{user:o,updateProfileData:l,logout:d,loading:c}=mi(),[p,g]=re.useState(""),[f,m]=re.useState(!1),[_,S]=re.useState(!1),[u,h]=re.useState(navigator.onLine),{timerActive:y,lockMode:w}=jo(),[M,R]=re.useState(!1),[A,x]=re.useState(!1),[E,U]=re.useState(null),[D,I]=re.useState(!1),[z,q]=re.useState(!1),N=s.pathname==="/",W=((o==null?void 0:o.email)||"").trim().toLowerCase(),Y=((o==null?void 0:o.role)||"").trim().toUpperCase(),G=W==="prince86944@gmail.com"||W==="prince8694@gmail.com"||Y==="SUPER_ADMIN"||Y==="ADMIN"||(o==null?void 0:o.role)==="admin"||(o==null?void 0:o.role)==="super_admin",[ie,V]=re.useState(()=>{var te;return typeof window=="undefined"?!1:!!(t||(window.innerWidth<768||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""))&&!new URLSearchParams(window.location.search).get("desktop")&&!((te=new URLSearchParams(window.location.search).get("mode"))!=null&&te.includes("desktop")))});re.useEffect(()=>{const te=()=>{var be;V(!!(t||(window.innerWidth<768||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""))&&!new URLSearchParams(window.location.search).get("desktop")&&!((be=new URLSearchParams(window.location.search).get("mode"))!=null&&be.includes("desktop"))))};return window.addEventListener("resize",te),()=>window.removeEventListener("resize",te)},[t]),re.useEffect(()=>{if(typeof window!="undefined"&&new URLSearchParams(window.location.search).get("standalone")==="true")try{sessionStorage.setItem("standalone","true")}catch(te){}return ie?document.body.classList.add("app-light-mode"):document.body.classList.remove("app-light-mode"),()=>{document.body.classList.remove("app-light-mode")}},[ie]),re.useEffect(()=>{},[n]);const X=[{title:"BEU Academic",items:[{name:"Notes Hub",path:"/notes",icon:r.jsx(dn,{size:16})},{name:"PYQ Papers",path:"/pyq",icon:r.jsx(Qt,{size:16})},{name:"BEU Syllabus",path:"/syllabus",icon:r.jsx(Qi,{size:16})},{name:"SGPA / CGPA",path:"/cgpa",icon:r.jsx(gn,{size:16})},{name:"Lecture Finder",path:"/lecture-finder",icon:r.jsx(ns,{size:16})},{name:"Attendance Tracker",path:"/attendance",icon:r.jsx(rr,{size:16})},{name:"Class Timetable",path:"/timetable",icon:r.jsx(Vs,{size:16})}]},{title:"Counselling & Colleges",items:[{name:"College Predictor",path:"/ugeac-predictor?tab=finder",icon:r.jsx(Nn,{size:16})},{name:"Rank Predictor",path:"/ugeac-predictor?tab=predictor",icon:r.jsx(Pn,{size:16})},{name:"Counselling Guide",path:"/ugeac-predictor?tab=guide",icon:r.jsx(dn,{size:16})},{name:"Compare Colleges",path:"/compare-colleges",icon:r.jsx(Nn,{size:16})},{name:"Colleges Directory",path:"/colleges",icon:r.jsx(lr,{size:16})}]},{title:"Study & Productivity",items:[{name:"Free Senior Mentorship",path:"/mentorship",icon:r.jsx(gn,{size:16})},{name:"Focus Study Timer",path:"/study",icon:r.jsx(Yn,{size:16})},{name:"Scientific Calc",path:"/calculator",icon:r.jsx(Pn,{size:16})},{name:"Study Resources",path:"/study-resources",icon:r.jsx(or,{size:16})},{name:"GATE 2027 Hub",path:"/gate",icon:r.jsx(gn,{size:16})},{name:"Blog & Guidance",path:"/blog",icon:r.jsx(Qt,{size:16})},...n?[]:[{name:"Download Apps",path:"/download",icon:r.jsx(es,{size:16})}],{name:"Achievements",path:"/achievements",icon:r.jsx(Pi,{size:16})}]}];re.useEffect(()=>{const te=()=>h(!0),be=()=>h(!1);return window.addEventListener("online",te),window.addEventListener("offline",be),()=>{window.removeEventListener("online",te),window.removeEventListener("offline",be)}},[]),re.useEffect(()=>{m(!1),(()=>qe(this,null,function*(){if(!(!o||!u)&&!n)try{if(typeof Notification=="undefined")return;if((yield Notification.requestPermission())==="granted"){const je=yield Qd();if(!je)return;const{getToken:rt}=yield Fe(()=>import("./firebase.6bc88c90.js").then(tt=>tt.P),["assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"]),mt=yield rt(je,{vapidKey:Jd});mt&&(yield Li(Sn(tn,"users",o.uid),{fcmToken:mt}))}}catch(be){}}))()},[o,u,n]),re.useEffect(()=>{if(n)try{ya.getPending().then(te=>{te&&te.notifications&&te.notifications.length>0&&ya.cancel({notifications:te.notifications}).catch(()=>{})}).catch(()=>{})}catch(te){}},[n]);const ne=te=>qe(this,null,function*(){if(te.preventDefault(),!(p.length<10)){S(!0);try{yield l({phone:p}),m(!1)}catch(be){}finally{S(!1)}}});re.useEffect(()=>{if(sn.isNativePlatform()){y?wa.lockApp().catch(console.error):wa.unlockApp().catch(console.error);const te=Kn.addListener("appStateChange",({isActive:be})=>{be&&y&&wa.lockApp().catch(console.error)});return()=>{te.then(be=>be.remove())}}},[y,w]),re.useEffect(()=>{n&&ya.requestPermissions().catch(console.error)},[n]);const we=(ae=o==null?void 0:o.metadata)!=null&&ae.creationTime?new Date(o.metadata.creationTime).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"}):"Recently",ce=()=>{const{timerActive:te,timerTime:be}=jo();if(!te||s.pathname==="/study")return null;const je=Math.floor(be%3600/60),rt=be%60;return r.jsxs("div",{onClick:()=>a("/study"),className:"flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 bg-slate-900 border border-slate-700 hover:border-blue-500/50 rounded-xl md:rounded-2xl cursor-pointer hover:bg-slate-800 transition-all shadow-lg active:scale-95 group animate-pulse",children:[r.jsx(Yn,{size:14,className:"text-blue-500 group-hover:text-white transition-colors"}),r.jsxs("span",{className:"text-xs font-bold text-white tabular-nums",children:[je.toString().padStart(2,"0"),":",rt.toString().padStart(2,"0")]})]})},ee=(te=>te==="/"?"Home":te.includes("/study-resources")?"Study Resources":te.includes("/gate")?"GATE 2027":te.includes("/study")?"Study Zone":te.includes("/notes")?"B.Tech Notes":te.includes("/pyq")?"PYQ Papers":te.includes("/lecture-finder")?"Lecture Finder":te.includes("/syllabus")?"BEU Syllabus":te.includes("/cgpa")?"CGPA Calculator":te.includes("/ugeac-predictor")?"UGEAC Predictor":te.includes("/calculator")?"Calculator":te.includes("/achievements")?"Achievements":te.includes("/groups")?"Study Groups":te.includes("/timetable")?"BEU Timetable":te.includes("/attendance")?"BEU Attendance Tracker":te.includes("/extras")?"Personal Manager":te.includes("/calendar")?"Calendar":te.includes("/admin")?"Admin Panel":"ACB Hub")(s.pathname),se=({to:te,icon:be,label:je})=>{const rt=s.pathname===te||te!=="/"&&s.pathname.startsWith(te);return r.jsxs(Ce,{to:te,onClick:()=>R(!1),className:`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold ${rt?"bg-blue-600 text-white shadow-md shadow-blue-600/20":"text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`,children:[r.jsx("div",{className:`${rt?"text-white":"text-slate-400"}`,children:typeof be=="function"?r.jsx(be,{size:18}):be}),r.jsx("span",{className:"text-xs uppercase tracking-wide font-bold",children:je})]})};return r.jsxs("div",{className:"flex flex-col h-[100dvh] min-h-[100dvh] w-full max-w-[100vw] bg-[#f8fafc] bg-mesh-light text-slate-900 overflow-x-clip overflow-y-hidden font-['Inter'] selection:bg-cyan-500/30 relative",children:[r.jsx(oc,{title:ee,url:window.location.href}),(t||ie)&&!N&&r.jsxs("header",{className:"bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs z-[200] shrink-0 sticky top-0 px-3 sm:px-4 py-2.5 flex items-center justify-between pt-[max(env(safe-area-inset-top,0px),0.625rem)] text-slate-900",children:[r.jsx("button",{onClick:()=>{window.history.state&&window.history.state.idx>0?a(-1):a(t?"/hub?standalone=true":"/")},className:"min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors active:scale-95 flex items-center justify-center cursor-pointer","aria-label":"Go Back",children:r.jsx(nc,{size:20,strokeWidth:2.5})}),r.jsx("div",{className:"flex items-center justify-center",children:r.jsx("span",{className:"text-xs font-black text-slate-900 uppercase tracking-tight truncate px-2",children:ee})}),r.jsx("div",{className:"flex items-center gap-2",children:r.jsx(ce,{})})]}),!(t||ie)&&r.jsxs("header",{className:"backdrop-blur-sm border-b border-white/10 shadow-[0_2px_15px_rgba(0,0,0,0.5)] z-[200] shrink-0 sticky top-0 transition-all pt-[max(env(safe-area-inset-top,0px),0px)] bg-black/80 text-white",children:[r.jsx("div",{className:"absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/80 to-transparent"}),r.jsxs("div",{className:"max-w-[1440px] mx-auto px-3 sm:px-4 md:px-8 py-2.5 sm:py-3 flex items-center justify-between",children:[r.jsxs("div",{className:"flex items-center gap-2 sm:gap-2.5 group cursor-pointer select-none",onClick:()=>a("/"),children:[r.jsx("div",{className:"relative w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-500 to-blue-400 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform shrink-0",children:r.jsx("img",{src:"/logo-acb.png?v=99",alt:"Logo",className:"w-full h-full object-cover rounded-[10px] bg-white"})}),r.jsx("div",{className:"block min-w-0",children:r.jsxs("span",{className:"font-heading font-black text-xs sm:text-sm md:text-base lg:text-lg tracking-tight uppercase leading-none block text-white",children:["Apna College ",r.jsx("span",{className:"bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent",children:"Bihar"})]})})]}),r.jsxs("nav",{className:"hidden lg:flex items-center gap-1.5 text-xs font-heading font-bold",children:[r.jsx(Ce,{to:"/",onClick:()=>U(null),className:`px-3 py-2 rounded-xl transition-colors ${s.pathname==="/"?"text-cyan-400 bg-white/10":"text-slate-300 hover:text-cyan-400 hover:bg-white/10"}`,children:"Home"}),[{id:"beu",label:"BEU Material",active:["/notes","/pyq","/syllabus","/cgpa","/lecture-finder","/attendance","/timetable","/notifications"].some(te=>s.pathname.startsWith(te)),items:[{name:"Notes Hub",desc:"Unit-wise B.Tech notes",path:"/notes",icon:r.jsx(dn,{size:15})},{name:"PYQ Papers",desc:"5+ years university papers",path:"/pyq",icon:r.jsx(Qt,{size:15})},{name:"BEU Syllabus",desc:"1st to 8th sem curriculum",path:"/syllabus",icon:r.jsx(Qi,{size:15})},{name:"SGPA / CGPA",desc:"10-point credit calculator",path:"/cgpa",icon:r.jsx(gn,{size:15})},{name:"Lecture Finder",desc:"Syllabus-mapped videos",path:"/lecture-finder",icon:r.jsx(ns,{size:15})},{name:"Attendance Tracker",desc:"75% attendance guard",path:"/attendance",icon:r.jsx(rr,{size:15})},{name:"Class Timetable",desc:"Weekly branch routine",path:"/timetable",icon:r.jsx(Vs,{size:15})},{name:"BEU Notices",desc:"Live university circulars",path:"/notifications",icon:r.jsx(ec,{size:15})}]},{id:"study",label:"Study",active:["/study","/study-resources","/groups","/mentorship","/calculator","/blog","/achievements"].some(te=>s.pathname.startsWith(te)),items:[{name:"Focus Study Timer",desc:"Pomodoro & session tracker",path:"/study",icon:r.jsx(Yn,{size:15})},{name:"Study Resources",desc:"Verified links & guides",path:"/study-resources",icon:r.jsx(or,{size:15})},{name:"Study Groups",desc:"Peer study rooms",path:"/groups",icon:r.jsx(tc,{size:15})},{name:"Senior Mentorship",desc:"Free 1-on-1 guidance",path:"/mentorship",icon:r.jsx(gn,{size:15})},{name:"Scientific Calc",desc:"Engineering calculator",path:"/calculator",icon:r.jsx(Pn,{size:15})},{name:"Blog & Guidance",desc:"Exam & career articles",path:"/blog",icon:r.jsx(Qt,{size:15})},{name:"Achievements",desc:"Badges & study streaks",path:"/achievements",icon:r.jsx(Pi,{size:15})}]},{id:"gate",label:"GATE 2027",badge:"NEW",active:s.pathname.startsWith("/gate"),items:[{name:"Syllabus & 30 Papers",desc:"Revised 2027 PDFs + RA",path:"/gate?tab=syllabus",icon:r.jsx(dn,{size:15})},{name:"Previous Year Papers",desc:"2021–2026 QPs & Keys",path:"/gate?tab=pyqs",icon:r.jsx(Qt,{size:15})},{name:"Pattern & 2-Paper",desc:"MCQ/MSQ/NAT & combos",path:"/gate?tab=pattern",icon:r.jsx(Qi,{size:15})},{name:"Mock Tests & Dates",desc:"65-Q CBT simulator",path:"/gate?tab=mocks",icon:r.jsx(Yn,{size:15})},{name:"Marks Calc & Tracker",desc:"Score calc & checklist",path:"/gate?tab=calculator",icon:r.jsx(Pn,{size:15})}]},{id:"ugeac",label:"UGEAC",active:["/ugeac","/compare-colleges","/colleges"].some(te=>s.pathname.startsWith(te)),items:[{name:"College Predictor",desc:"BCECEB rank-based finder",path:"/ugeac-predictor?tab=finder",icon:r.jsx(Nn,{size:15})},{name:"Rank Predictor",desc:"Percentile to rank tool",path:"/ugeac-predictor?tab=predictor",icon:r.jsx(Pn,{size:15})},{name:"Counselling Guide",desc:"Step-by-step UGEAC help",path:"/ugeac-predictor?tab=guide",icon:r.jsx(dn,{size:15})},{name:"Compare Colleges",desc:"Side-by-side comparison",path:"/compare-colleges",icon:r.jsx(Nn,{size:15})},{name:"38+ Govt Colleges",desc:"Official college directory",path:"/colleges",icon:r.jsx(lr,{size:15})},{name:"UGEAC Info",desc:"Eligibility & documents",path:"/ugeac-info",icon:r.jsx(Qt,{size:15})}]}].map(te=>{const be=E===te.id;return r.jsxs("div",{className:"relative",children:[r.jsxs("button",{type:"button",onClick:()=>U(be?null:te.id),className:`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-colors text-xs font-heading font-bold cursor-pointer whitespace-nowrap ${be||te.active?"bg-white/15 text-cyan-300 border border-cyan-400/30":"text-slate-200 hover:text-cyan-400 hover:bg-white/10 border border-transparent"}`,children:[r.jsx("span",{children:te.label}),te.badge&&r.jsx("span",{className:"px-1.5 py-0.5 rounded-full text-[9px] font-black bg-amber-500 text-slate-950",children:te.badge}),r.jsx(ii,{size:13,className:`transition-transform duration-200 ${be?"rotate-180":""}`})]}),be&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fixed inset-0 z-[1900]",onClick:()=>U(null)}),r.jsx("div",{className:"absolute left-0 mt-3 w-72 bg-slate-950/95 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-2.5 z-[2000] animate-in fade-in zoom-in-95 duration-150 origin-top-left text-white space-y-1",children:te.items.map(je=>r.jsxs(Ce,{to:je.path,onClick:()=>U(null),className:"flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-white/10 text-slate-200 hover:text-cyan-400 transition-colors",children:[r.jsx("span",{className:"w-4 h-4 text-cyan-400 shrink-0 mt-0.5",children:je.icon}),r.jsxs("div",{className:"min-w-0",children:[r.jsx("span",{className:"text-xs font-heading font-bold block truncate",children:je.name}),r.jsx("span",{className:"text-[10px] text-slate-400 block truncate",children:je.desc})]})]},je.name))})]})]},te.id)})]}),r.jsxs("div",{className:"flex items-center gap-2.5 sm:gap-3",children:[!n&&r.jsxs(Ce,{to:"/download",className:"hidden md:flex h-9 items-center gap-1.5 px-3 rounded-xl font-heading font-bold text-xs transition-all shadow-xs active:scale-95 shrink-0 bg-blue-500/20 hover:bg-blue-500/30 text-cyan-300 border border-blue-400/30",title:"Download Official Windows, Mac, Linux & Android Apps",children:[r.jsx(es,{size:14,className:"text-cyan-400"}),r.jsx("span",{children:"Download App"})]}),c?r.jsx("div",{className:"w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"}):o?r.jsxs("div",{className:"flex items-center gap-2 md:gap-3",children:[r.jsx(ce,{}),r.jsxs("div",{className:"relative",children:[r.jsxs("button",{onClick:()=>I(!D),className:"h-9 flex items-center gap-2 px-3 rounded-xl font-heading font-bold text-xs transition-all shadow-xs active:scale-95 group shrink-0 bg-white/10 hover:bg-white/20 border border-white/15 text-white",children:[r.jsx("div",{className:"w-5 h-5 rounded-lg overflow-hidden bg-slate-100",children:r.jsx("img",{src:"/logo-acb.png?v=99",alt:"Profile",className:"w-full h-full object-cover"})}),r.jsx("span",{className:"hidden sm:inline",children:"My Profile"}),r.jsx(ii,{size:14,className:`transition-transform duration-300 ${D?"rotate-180":""}`})]}),D&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"fixed inset-0 z-[1900]",onClick:()=>I(!1)}),r.jsxs("div",{className:"absolute right-0 mt-3 w-64 bg-white/95 backdrop-blur-xl border border-slate-200 rounded-2xl shadow-2xl p-2 z-[2000] animate-in fade-in zoom-in-95 duration-200 origin-top-right",children:[r.jsxs("div",{className:"px-5 py-5 border-b border-slate-100 mb-2 text-center",children:[r.jsx("div",{className:"w-16 h-16 rounded-xl overflow-hidden mb-3 mx-auto border border-slate-100 shadow-md",children:r.jsx("img",{src:"/logo-acb.png?v=99",alt:"ACB",className:"w-full h-full object-cover"})}),r.jsx("p",{className:"text-xs font-bold text-blue-600 leading-none mb-1",children:"ACB Official Account"}),r.jsx("p",{className:"text-xs font-bold text-slate-900 truncate",children:o.email}),r.jsxs("div",{className:"flex items-center justify-center gap-1 text-xs text-slate-500 mt-1.5 font-medium",children:[r.jsx(Vs,{size:12,className:"text-blue-500"}),r.jsxs("span",{children:["Joined: ",r.jsx("strong",{className:"text-slate-900",children:we})]})]})]}),r.jsxs("div",{className:"p-2 space-y-1",children:[G&&r.jsxs(Ce,{to:"/dashboard/admin",onClick:()=>I(!1),className:"flex items-center gap-3 w-full p-2.5 hover:bg-blue-50 text-blue-600 rounded-xl transition-all group",children:[r.jsx("div",{className:"p-2 bg-blue-50 group-hover:bg-blue-100 rounded-lg transition-colors",children:r.jsx(ps,{size:14})}),r.jsx("span",{className:"text-xs font-bold",children:"Admin Panel"})]}),!n&&r.jsxs("button",{onClick:()=>{I(!1),q(!0)},className:"flex items-center gap-3 w-full p-2.5 hover:bg-blue-50 text-blue-600 rounded-xl transition-all group",children:[r.jsx("div",{className:"p-2 bg-blue-50 group-hover:bg-blue-100 rounded-lg transition-colors",children:r.jsx(Pi,{size:14})}),r.jsx("span",{className:"text-xs font-bold",children:"Support Us / Donate"})]}),r.jsxs("button",{onClick:()=>qe(this,null,function*(){I(!1);const te={title:"Apna College Bihar App - No More Distractions!",text:`📱 Padhai ke waqt Instagram/Reels se distract hote ho? Apna College Bihar App try karo! Isme "Strict Study Blocker" hai!

Steps:
1. App Download karke Dashboard me jao.
2. Niche "Focus Mode" on karo.
3. Timer set karo aur padhai shuru! (Baki saare apps block ho jayenge)

Saare Notes aur PYQs bhi yahi milenge!
Download now: `,url:"https://play.google.com/store/apps/details?id=com.apnacollegebihar.online&pcampaignid=web_share"};try{navigator.share?yield navigator.share(te):(yield navigator.clipboard.writeText(te.text+" "+te.url),Fe(()=>import("./vendor.a835d08e.js").then(be=>be.bu),[]).then(be=>be.toast.success("App link copied to clipboard!")))}catch(be){}}),className:"flex items-center gap-3 w-full p-2.5 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 rounded-xl transition-all group",children:[r.jsx("div",{className:"p-2 bg-slate-100 group-hover:bg-emerald-600/10 rounded-lg transition-colors",children:r.jsx(Nn,{size:14})}),r.jsx("span",{className:"text-xs font-bold",children:"Share App Link"})]}),r.jsxs("button",{onClick:()=>qe(this,null,function*(){I(!1),yield d()}),className:"flex items-center gap-3 w-full p-2.5 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-xl transition-all group cursor-pointer",children:[r.jsx("div",{className:"p-2 bg-slate-100 group-hover:bg-red-600/10 rounded-lg transition-colors",children:r.jsx(ba,{size:14})}),r.jsx("span",{className:"text-xs font-bold",children:"Logout Session"})]})]})]})]})]})]}):r.jsxs("div",{className:"flex items-center gap-2 sm:gap-3",children:[r.jsx(ce,{}),r.jsx(Ce,{to:"/login",className:"hidden sm:flex h-9 items-center px-3 font-heading font-bold text-xs transition-colors text-slate-300 hover:text-white",children:"Login"}),r.jsx(Ce,{to:"/signup",className:"h-9 flex items-center px-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl font-heading font-bold text-xs transition-all shadow-md active:scale-95 shrink-0",children:"Sign Up"})]}),r.jsx("button",{onClick:()=>R(!0),className:"w-11 h-11 min-w-[44px] min-h-[44px] flex xl:hidden items-center justify-center rounded-xl transition-all ml-1 shrink-0 active:scale-95 cursor-pointer text-white bg-white/10 hover:bg-white/20 border border-white/15","aria-label":"Open Navigation Menu",children:r.jsx(pd,{size:20,strokeWidth:2.2})})]})]})]}),r.jsxs("main",{id:"main-scroll-container",className:"flex-1 overflow-y-auto custom-scrollbar relative z-10 bg-transparent flex flex-col overscroll-y-contain scroll-pt-4",children:[r.jsx("div",{className:`w-full grow shrink-0 ${t?"pb-8":"pb-28 md:pb-8"} min-h-[80vh] ${s.pathname==="/"?"":"px-3 pt-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto"}`,children:r.jsx(Ie.Suspense,{fallback:r.jsxs("div",{className:"flex flex-col items-center justify-center w-full h-[60vh]",children:[r.jsx("div",{className:"w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"}),r.jsx("p",{className:"text-xs font-bold text-slate-400 mt-4",children:"Loading Module..."})]}),children:r.jsx(to,{})})}),r.jsx(su,{})]}),M&&r.jsx("div",{className:"fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[250] xl:hidden",onClick:()=>R(!1)}),r.jsxs("aside",{className:`fixed inset-y-0 right-0 w-[85vw] max-w-xs sm:w-80 bg-white border-l border-slate-200 shadow-2xl z-[300] transform transition-transform duration-300 ease-in-out flex flex-col xl:hidden ${M?"translate-x-0":"translate-x-full"}`,children:[r.jsxs("div",{className:"flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-5 border-b border-slate-100 bg-slate-50 pt-[max(env(safe-area-inset-top,0px),0.875rem)]",children:[r.jsx("span",{className:"text-xs font-black text-slate-400 uppercase tracking-widest block leading-none",children:"Navigation Menu"}),r.jsx("button",{onClick:()=>R(!1),className:"text-slate-400 hover:text-slate-900 bg-white w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl shadow-xs border border-slate-200 active:scale-95 cursor-pointer","aria-label":"Close Navigation Menu",children:r.jsx(ci,{size:18,strokeWidth:2.5})})]}),r.jsxs("div",{className:"flex-1 overflow-y-auto py-4 px-3 space-y-6 custom-scrollbar",children:[G&&r.jsx("div",{className:"px-1 pb-1",children:r.jsxs(Ce,{to:"/dashboard/admin",onClick:()=>R(!1),className:"flex items-center gap-3 p-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-lg shadow-blue-500/25 active:scale-95 transition-all",children:[r.jsx("div",{className:"p-2 bg-white/20 rounded-xl text-cyan-200",children:r.jsx(ps,{size:18})}),r.jsxs("div",{className:"text-left",children:[r.jsx("span",{className:"text-xs font-black block uppercase tracking-wide",children:"Admin Control Panel"}),r.jsx("span",{className:"text-[10px] text-blue-100 font-medium",children:"Access Governance & Controls"})]})]})}),X.map(te=>r.jsxs("div",{children:[r.jsxs("p",{className:"px-4 text-xs font-bold text-slate-400 mb-3 flex items-center gap-2",children:[r.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-blue-500"})," ",te.title]}),r.jsx("div",{className:"space-y-1",children:te.items.map(be=>r.jsx(se,{to:be.path,icon:()=>be.icon,label:be.name},be.name))})]},te.title)),!n&&r.jsxs("div",{className:"px-3 pt-4 border-t border-slate-100 space-y-2",children:[r.jsxs(Ce,{to:"/download",onClick:()=>R(!1),className:"flex items-center gap-3 w-full p-3 hover:bg-emerald-50 text-emerald-700 rounded-xl transition-all group border border-emerald-200 bg-emerald-50/60 shadow-xs",children:[r.jsx("div",{className:"p-2 bg-white rounded-xl shadow-xs text-emerald-600",children:r.jsx(es,{size:16})}),r.jsxs("div",{className:"text-left",children:[r.jsx("span",{className:"text-xs font-bold block text-emerald-800",children:"Download Android App"}),r.jsx("span",{className:"text-xs text-emerald-600 font-medium",children:"BEU Alerts & Fast Notes (v59)"})]})]}),r.jsxs("button",{onClick:()=>{R(!1),q(!0)},className:"flex items-center gap-3 w-full p-3 hover:bg-rose-50 text-rose-600 rounded-xl transition-all group border border-rose-100 bg-rose-50/50",children:[r.jsx("div",{className:"p-2 bg-white rounded-xl shadow-xs",children:r.jsx(Pi,{size:16,className:"text-rose-600"})}),r.jsxs("div",{className:"text-left",children:[r.jsx("span",{className:"text-xs font-bold block text-rose-700",children:"Dil Se Support"}),r.jsx("span",{className:"text-xs text-rose-500 font-medium",children:"Keep 38 GECs Education Free"})]})]})]})]}),r.jsx("div",{className:"p-4 border-t border-slate-100 bg-slate-50",children:r.jsxs("button",{onClick:()=>qe(this,null,function*(){R(!1),yield d()}),className:"w-full flex items-center justify-center gap-2 px-4 py-3 bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-xl transition-all font-bold text-xs shadow-sm border border-slate-200 cursor-pointer",children:[r.jsx(ba,{size:16,strokeWidth:2.5})," Logout Session"]})})]}),r.jsx(ru,{onOpenMenu:()=>R(!0),onOpenProfile:()=>x(!0)}),A&&r.jsx("div",{className:"fixed inset-0 z-[350] bg-slate-950/60 backdrop-blur-sm flex items-end justify-center md:hidden animate-fadeIn",onClick:()=>x(!1),children:r.jsxs("div",{className:"w-full max-w-md bg-white rounded-t-3xl border-t border-slate-200/90 shadow-2xl p-5 pb-8 space-y-4 max-h-[85vh] overflow-y-auto custom-scrollbar animate-slideUp text-slate-900",onClick:te=>te.stopPropagation(),children:[r.jsx("div",{className:"w-12 h-1.5 bg-slate-300 rounded-full mx-auto -mt-1 mb-2"}),r.jsxs("div",{className:"flex items-center justify-between pb-3 border-b border-slate-100",children:[r.jsx("span",{className:"text-xs font-black uppercase tracking-widest text-slate-400",children:"My Account Profile"}),r.jsx("button",{onClick:()=>x(!1),className:"w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center active:scale-95","aria-label":"Close Profile",children:r.jsx(ci,{size:16})})]}),r.jsxs("div",{className:"flex items-center gap-3.5 p-3 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/70",children:[r.jsx("div",{className:"w-14 h-14 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 to-cyan-400 shadow-md shrink-0",children:r.jsx("div",{className:"w-full h-full rounded-[14px] bg-white flex items-center justify-center font-black text-blue-600 text-xl font-heading",children:((Ye=(Pe=o==null?void 0:o.displayName)==null?void 0:Pe[0])==null?void 0:Ye.toUpperCase())||((Be=(De=o==null?void 0:o.email)==null?void 0:De[0])==null?void 0:Be.toUpperCase())||"E"})}),r.jsxs("div",{className:"min-w-0 flex-1",children:[r.jsx("h3",{className:"font-heading font-black text-sm text-slate-900 truncate",children:(o==null?void 0:o.displayName)||"Engineering Student"}),r.jsx("p",{className:"text-xs font-semibold text-slate-500 truncate",children:o==null?void 0:o.email}),r.jsxs("div",{className:"flex items-center gap-1.5 mt-1 text-[10px] font-bold text-blue-600",children:[r.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-500"}),r.jsxs("span",{children:["Active Session • Joined ",we]})]})]})]}),r.jsxs("div",{className:"space-y-1.5 pt-1",children:[G&&r.jsxs(Ce,{to:"/dashboard/admin",onClick:()=>x(!1),className:"flex items-center justify-between p-3 rounded-xl bg-blue-50 hover:bg-blue-100/70 border border-blue-200/80 text-blue-700 font-bold text-xs active:scale-[0.98] transition-all",children:[r.jsxs("div",{className:"flex items-center gap-2.5",children:[r.jsx(ps,{size:16,className:"text-blue-600"}),r.jsx("span",{children:"Admin Control Panel"})]}),r.jsx(ii,{size:14,className:"-rotate-90 text-blue-400"})]}),r.jsxs(Ce,{to:"/extras",onClick:()=>x(!1),className:"flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-800 font-bold text-xs active:scale-[0.98] transition-all",children:[r.jsxs("div",{className:"flex items-center gap-2.5",children:[r.jsx(Qt,{size:16,className:"text-indigo-600"}),r.jsx("span",{children:"Personal Study Manager & Folders"})]}),r.jsx(ii,{size:14,className:"-rotate-90 text-slate-400"})]}),r.jsxs(Ce,{to:"/mentorship",onClick:()=>x(!1),className:"flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-800 font-bold text-xs active:scale-[0.98] transition-all",children:[r.jsxs("div",{className:"flex items-center gap-2.5",children:[r.jsx(gn,{size:16,className:"text-emerald-600"}),r.jsx("span",{children:"Free Senior Mentorship"})]}),r.jsx(ii,{size:14,className:"-rotate-90 text-slate-400"})]}),r.jsxs("button",{onClick:()=>{x(!1),R(!0)},className:"w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-800 font-bold text-xs active:scale-[0.98] transition-all",children:[r.jsxs("div",{className:"flex items-center gap-2.5",children:[r.jsx(md,{size:16,className:"text-cyan-600"}),r.jsx("span",{children:"All Academic Tools & Menu"})]}),r.jsx(ii,{size:14,className:"-rotate-90 text-slate-400"})]}),r.jsxs("button",{onClick:()=>{x(!1),q(!0)},className:"w-full flex items-center justify-between p-3 rounded-xl bg-rose-50 hover:bg-rose-100/70 border border-rose-200/70 text-rose-700 font-bold text-xs active:scale-[0.98] transition-all",children:[r.jsxs("div",{className:"flex items-center gap-2.5",children:[r.jsx(ar,{size:16,className:"text-rose-600 fill-rose-500/20"}),r.jsx("span",{children:"Support Us / Donate (UPI)"})]}),r.jsx(ii,{size:14,className:"-rotate-90 text-rose-400"})]})]}),r.jsx("div",{className:"pt-2",children:r.jsxs("button",{onClick:()=>qe(this,null,function*(){x(!1),yield d()}),className:"w-full flex items-center justify-center gap-2 p-3.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/80 rounded-2xl font-bold text-xs active:scale-[0.98] transition-all cursor-pointer",children:[r.jsx(ba,{size:16}),r.jsx("span",{children:"Log Out of Account"})]})})]})}),f&&u&&r.jsx("div",{className:"fixed inset-0 z-[400] flex items-center justify-center p-6 bg-slate-50/80 backdrop-blur-xl",children:r.jsxs("div",{className:"w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden",children:[r.jsx("div",{className:"inline-flex p-4 bg-blue-600/20 text-blue-500 rounded-2xl",children:r.jsx(ps,{size:32})}),r.jsx("h2",{className:"text-2xl font-bold text-slate-900 tracking-tight",children:"Security Update"}),r.jsx("p",{className:"text-slate-500 text-sm",children:"Please link your active mobile number to secure your college portal access."}),r.jsxs("form",{onSubmit:ne,className:"space-y-4",children:[r.jsxs("div",{className:"flex gap-2",children:[r.jsx("div",{className:"bg-slate-100 px-4 py-3 rounded-xl text-xs font-bold flex items-center",children:"+91"}),r.jsx("input",{type:"tel",maxLength:10,value:p,onChange:te=>g(te.target.value.replace(/\D/g,"")),placeholder:"10-digit mobile number",className:"flex-1 bg-slate-100 rounded-xl p-3 text-sm font-semibold outline-none"})]}),r.jsx("button",{type:"submit",className:"w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-all shadow-md",children:"Save & Continue"})]})]})}),z&&!n&&r.jsx("div",{className:"fixed inset-0 z-[5000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200",children:r.jsxs("div",{className:"w-full max-w-sm bg-white rounded-2xl shadow-2xl relative overflow-hidden flex flex-col animate-in zoom-in-95 duration-200",children:[r.jsxs("div",{className:"bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-center relative",children:[r.jsx("button",{onClick:()=>q(!1),className:"absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-colors",children:r.jsx(ci,{size:16,strokeWidth:3})}),r.jsx("div",{className:"w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner",children:r.jsx(Pi,{size:28,className:"text-white"})}),r.jsx("h3",{className:"text-lg font-bold text-white mb-1",children:"Support Our Team"}),r.jsx("p",{className:"text-indigo-100 text-xs font-medium",children:"Help us pay server bills!"})]}),r.jsxs("div",{className:"p-6 flex flex-col items-center",children:[r.jsxs("div",{className:"text-xs text-slate-500 text-center font-medium mb-6 leading-relaxed space-y-2",children:[r.jsx("p",{children:"Apna College Bihar is a 100% free platform built by students, for students. We provide notes, PYQs, important questions, study materials, and exam resources to help thousands of students prepare better."}),r.jsx("p",{children:"Maintaining our servers, website, and developing new features requires continuous support. If our platform has helped you in any way, please consider making a small contribution."})]}),r.jsx("div",{className:"p-2 bg-slate-50 border-2 border-dashed border-indigo-200 rounded-2xl mb-4",children:r.jsxs("div",{className:"w-48 h-48 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden relative group flex items-center justify-center flex-col gap-2",children:[r.jsx("img",{src:"/scanner-qr.jpg",alt:"Payment QR Code",onError:te=>{te.target.style.display="none",te.target.nextSibling.style.display="flex"},className:"w-full h-full object-contain p-2"}),r.jsxs("div",{className:"absolute inset-0 bg-slate-100 flex flex-col items-center justify-center hidden",children:[r.jsx("span",{className:"text-xs font-bold text-slate-400",children:"QR Code Image"}),r.jsx("span",{className:"text-xs text-slate-400",children:"(Place scanner-qr.jpg in public folder)"})]})]})}),r.jsxs("div",{className:"bg-indigo-50/70 hover:bg-indigo-100/60 border border-indigo-200/80 px-4 py-3 rounded-2xl w-full flex items-center justify-between group cursor-pointer transition-all shadow-xs",onClick:()=>{navigator.clipboard.writeText("apnacollegebihar@slc"),yt.success("UPI ID Copied! ✅")},children:[r.jsxs("div",{className:"text-left",children:[r.jsx("p",{className:"text-xs font-bold text-indigo-600 uppercase tracking-wider mb-0.5",children:"UPI ID (Tap to Copy)"}),r.jsx("p",{className:"text-sm font-[900] text-slate-900 font-mono",children:"apnacollegebihar@slc"})]}),r.jsxs("button",{type:"button",className:"px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm group-hover:scale-105 cursor-pointer",children:[r.jsx(Zl,{size:13,strokeWidth:2.5})," Copy"]})]})]})]})})]})}const ou=()=>{var _;const{user:i,loading:e,updateProfileData:t,logout:n}=mi(),[s,a]=re.useState(""),[o,l]=re.useState(!1);if(e)return r.jsx("div",{className:"min-h-screen bg-[#f8fafc] flex items-center justify-center",children:r.jsx("div",{className:"w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"})});if(!i)return localStorage.setItem("lastPath",window.location.pathname+window.location.search),r.jsx(Ht,{to:"/login",replace:!0});const d=((i==null?void 0:i.email)||"").trim().toLowerCase(),c=((i==null?void 0:i.role)||"").trim().toUpperCase(),p=d==="prince86944@gmail.com"||d==="prince8694@gmail.com"||c==="SUPER_ADMIN"||c==="ADMIN"||(i==null?void 0:i.role)==="admin"||(i==null?void 0:i.role)==="super_admin",g=sessionStorage.getItem("phone_check_skipped")==="true",f=!p&&!g&&(!(i!=null&&i.phone)||((_=i==null?void 0:i.phone)==null?void 0:_.trim())===""||(i==null?void 0:i.phone)==="NOT LINKED"),m=S=>qe(void 0,null,function*(){if(S.preventDefault(),s.length<10)return Hs.error("Enter a valid 10-digit number!");l(!0);try{yield t({phone:s}),Hs.success("Mobile number linked securely!")}catch(u){Hs.error("Failed to save. Try again.")}finally{l(!1)}});return f?r.jsx("div",{className:"fixed inset-0 z-[9999] bg-[#f8fafc]/90 backdrop-blur-md flex items-center justify-center p-4",children:r.jsxs("div",{className:"bg-white border border-slate-200/50 p-8 md:p-12 rounded-[2.5rem] shadow-2xl max-w-[450px] w-full relative overflow-hidden group",children:[r.jsx("div",{className:"absolute top-0 right-0 w-32 h-32 bg-blue-600/10 blur-[50px] rounded-full"}),r.jsxs("div",{className:"relative z-10 flex flex-col items-center",children:[r.jsx("div",{className:"p-4 bg-blue-600/10 rounded-full border border-blue-500/20 mb-6",children:r.jsx(no,{className:"text-blue-500 w-10 h-10"})}),r.jsx("h2",{className:"text-2xl md:text-3xl font-[900] text-center text-slate-900 uppercase tracking-tighter mb-2",children:"Security Check"}),r.jsx("p",{className:"text-slate-500 text-xs font-bold text-center mb-8",children:"Please link your active mobile number to secure your college portal access."}),r.jsxs("form",{onSubmit:m,className:"w-full space-y-4",children:[r.jsxs("div",{className:"relative group",children:[r.jsx(Js,{className:"absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-blue-400",size:18}),r.jsx("input",{type:"tel",value:s,onChange:S=>a(S.target.value.replace(/\D/g,"").slice(0,10)),placeholder:"10-DIGIT MOBILE NO.",className:"w-full bg-slate-100 border border-slate-200 focus:border-blue-500/50 rounded-[1.5rem] p-5 pl-16 text-slate-900 text-xs font-bold outline-none transition-all placeholder:text-slate-500",required:!0})]}),r.jsx("button",{type:"submit",disabled:o,className:"w-full bg-blue-600 hover:bg-blue-500 text-white font-[1000] py-5 rounded-[1.8rem] shadow-[0_10px_40px_rgba(37,99,235,0.4)] transition-all active:scale-95 text-xs tracking-widest uppercase mt-4",children:o?"Updating...":"Save & Continue"})]}),r.jsxs("button",{onClick:()=>window.history.back(),className:"mt-6 text-slate-400 hover:text-slate-600 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-colors",children:[r.jsx(Js,{size:12,className:"rotate-180"})," Cancel & Go Back"]}),r.jsx("button",{onClick:()=>n(),className:"mt-4 text-red-400 hover:text-red-500 text-[8px] font-black uppercase tracking-widest transition-colors",children:"Sign out from this account"})]})]})}):r.jsx(to,{})},lu=()=>{const{user:i,loading:e,ROLES:t}=mi();if(e)return r.jsxs("div",{className:"min-h-screen bg-[#070b14] flex flex-col items-center justify-center gap-3",children:[r.jsx("div",{className:"w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"}),r.jsx("p",{className:"text-xs font-black text-slate-400 uppercase tracking-widest",children:"Checking Authority..."})]});const n=((i==null?void 0:i.email)||"").trim().toLowerCase(),s=((i==null?void 0:i.role)||"").trim().toUpperCase();return n==="prince86944@gmail.com"||n==="prince8694@gmail.com"||s==="SUPER_ADMIN"||s==="ADMIN"||t&&((i==null?void 0:i.role)===t.SUPER_ADMIN||(i==null?void 0:i.role)===t.ADMIN)?r.jsx(to,{}):r.jsx(Ht,{to:"/",replace:!0})},cu=["mit-muzaffarpur","bce-bhagalpur","gce-gaya","dce-darbhanga","mce-motihari","lnjpit-chapra","nce-chandi","rce-saharsa","sce-sasaram","pce-purnea","bce-bakhtiyarpur","sit-sitamarhi","rrsdce-begusarai","jmit-jamui","mita-aurangabad","gwc-buxar","bce-buxar","spce-siwan","kmc-katihar","sm-muzaffarpur","mwec-madhepura","sgp-patna","gec-sheikhpura","gec-munger","gec-jamui","gec-banka","gec-nawada","gec-kishanganj","gec-araria","gec-supaul","gec-saharsa","gec-madhubani","gec-samastipur","gec-vaishali","gec-gopalganj","gec-siwan","gec-bhojpur","gec-rohtas","gec-buxar","gec-kaimur","gec-jehanabad","gec-arwal","gec-lakhisarai","gec-khagaria","gec-begusarai"],du={"sce-sasaram":"spce-sasaram","gec-rohtas":"spce-sasaram","kmc-katihar":"kec-katihar","mwec-madhepura":"bpmce-madhepura","sm-muzaffarpur":"mit-muzaffarpur","bce-buxar":"gec-buxar","gwc-buxar":"gec-buxar","jmit-jamui":"gec-jamui","mita-aurangabad":"gec-aurangabad","spce-siwan":"gec-siwan","gec-supaul":"sce-saharsa","gec-saharsa":"sce-saharsa","rce-saharsa":"sce-saharsa","gec-begusarai":"rrsdce-begusarai","sgp-patna":"gce-gaya"},uu=[...cu].sort((i,e)=>e.length-i.length);function hu(){const i=Gi(),e=ha();return re.useEffect(()=>{const t=i.pathname;if(t.endsWith(".html")){const n=t.replace(/^\//,"").replace(/\.html$/,"");for(const s of uu)if(n.startsWith(s)){const a=du[s]||s;e(`/college/${a}`,{replace:!0});return}}if(t.startsWith("/dashboard/")&&t!=="/dashboard/admin"){const n=t.replace("/dashboard","");e(n,{replace:!0});return}},[i.pathname,e]),null}function fu(){const i=sn.isNativePlatform()||typeof window!="undefined"&&(window.location.search.includes("standalone=true")||window.location.pathname.startsWith("/gate")||sessionStorage.getItem("standalone")==="true"||sessionStorage.getItem("acb_app_mode")==="true"||document.body.classList.contains("app-light-mode")),[e,t]=re.useState(!1),[n,s]=re.useState(!0);re.useEffect(()=>{if(i)return;const l=navigator.userAgent||"";if(l.indexOf("Mediapartners-Google")!==-1||l.indexOf("Googlebot")!==-1||typeof window!="undefined"&&window.innerWidth<768)return;if(!sessionStorage.getItem("whatsappPopupSeen")){const g=setTimeout(()=>{t(!0)},2500);return()=>clearTimeout(g)}},[]);const a=()=>{sessionStorage.setItem("whatsappPopupSeen","true"),t(!1)},o=()=>{sessionStorage.setItem("whatsappPopupSeen","true"),t(!1),window.open("https://whatsapp.com/channel/0029VbC6FsH3wtb5UEDvrW0a","_blank")};return i?null:r.jsxs(r.Fragment,{children:[r.jsxs("aside",{"aria-label":"WhatsApp Community",className:"fixed bottom-[calc(4.85rem+env(safe-area-inset-bottom,0px))] right-3 md:bottom-7 md:right-7 z-[170] flex items-end gap-2.5 select-none pointer-events-auto",children:[n&&r.jsxs("div",{onClick:()=>t(!0),className:"hidden md:flex items-center gap-2.5 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.12),0_0_15px_rgba(37,211,102,0.25)] border border-emerald-200/80 cursor-pointer animate-wa-float group hover:scale-105 transition-all duration-200",children:[r.jsxs("span",{className:"relative flex h-2.5 w-2.5",children:[r.jsx("span",{className:"animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"}),r.jsx("span",{className:"relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"})]}),r.jsxs("div",{className:"flex flex-col text-left",children:[r.jsxs("span",{className:"text-[11px] font-black text-slate-800 tracking-tight flex items-center gap-1 leading-none",children:[r.jsx(Qs,{size:11,className:"text-amber-500 fill-amber-500"}),"BEU Notes & Updates"]}),r.jsxs("div",{className:"flex items-center gap-1.5 mt-0.5",children:[r.jsx("span",{className:"text-[9.5px] font-bold text-emerald-700",children:"Join WhatsApp"}),r.jsxs("span",{className:"flex items-center gap-0.5",children:[r.jsx("span",{className:"w-1 h-1 rounded-full bg-emerald-500 animate-bounce",style:{animationDelay:"0ms"}}),r.jsx("span",{className:"w-1 h-1 rounded-full bg-emerald-500 animate-bounce",style:{animationDelay:"150ms"}}),r.jsx("span",{className:"w-1 h-1 rounded-full bg-emerald-500 animate-bounce",style:{animationDelay:"300ms"}})]})]})]}),r.jsx("button",{onClick:l=>{l.stopPropagation(),s(!1)},"aria-label":"Dismiss message",className:"text-slate-400 hover:text-slate-600 p-0.5 rounded-full ml-1",children:r.jsx(ci,{size:12})})]}),r.jsxs("div",{className:"relative group cursor-pointer",onClick:()=>t(!0),children:[r.jsx("div",{className:"hidden md:block absolute inset-0 rounded-full bg-emerald-500/35 animate-wa-radar-1 pointer-events-none"}),r.jsx("div",{className:"hidden md:block absolute inset-0 rounded-full bg-emerald-500/25 animate-wa-radar-2 pointer-events-none"}),r.jsx("div",{className:"hidden md:block absolute inset-0 rounded-full bg-teal-400/20 animate-wa-radar-3 pointer-events-none"}),r.jsxs("button",{type:"button","aria-label":"Open Official WhatsApp Channel",className:"relative z-10 w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-[#059669] via-[#10B981] to-[#25D366] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(37,211,102,0.4),0_0_15px_rgba(16,185,129,0.3)] border-2 border-white/70 transition-all duration-300 hover:scale-105 active:scale-90",children:[r.jsx("div",{className:"absolute inset-0 rounded-full overflow-hidden pointer-events-none",children:r.jsx("div",{className:"w-full h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-wa-sweep"})}),r.jsx("svg",{viewBox:"0 0 24 24",width:"24",height:"24",fill:"currentColor",className:"md:w-[30px] md:h-[30px] drop-shadow-md group-hover:rotate-12 transition-transform duration-300",children:r.jsx("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"})}),r.jsxs("span",{className:"absolute -top-1 -right-1 bg-rose-500 text-white text-[7.5px] md:text-[8.5px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-full border-2 border-white shadow-sm flex items-center gap-0.5 md:gap-1",children:[r.jsx("span",{className:"w-1 h-1 md:w-1.5 md:h-1.5 rounded-full bg-white animate-ping"}),"LIVE"]})]})]})]}),e&&r.jsxs("div",{className:"fixed inset-0 z-[99998] bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 font-['Inter'] transition-all duration-300",children:[r.jsx("div",{className:"fixed inset-0 -z-10",onClick:a,"aria-hidden":"true"}),r.jsxs("div",{className:"bg-white rounded-[2.25rem] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35),0_0_50px_rgba(37,211,102,0.3)] max-w-[430px] w-full relative overflow-hidden border border-emerald-400/30 animate-wa-pop",role:"dialog","aria-modal":"true","aria-labelledby":"wa-modal-title",children:[r.jsx("div",{className:"absolute -top-24 -left-24 w-56 h-56 bg-emerald-400/25 rounded-full blur-3xl pointer-events-none"}),r.jsx("div",{className:"absolute -bottom-24 -right-24 w-56 h-56 bg-teal-400/20 rounded-full blur-3xl pointer-events-none"}),r.jsxs("div",{className:"bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#10B981] p-7 pt-9 pb-8 text-center relative overflow-hidden text-white",children:[r.jsx("div",{className:"absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-wa-float"}),r.jsx("div",{className:"absolute -bottom-10 -left-10 w-36 h-36 bg-black/15 rounded-full blur-xl animate-wa-float-rev"}),r.jsx("button",{onClick:a,"aria-label":"Close WhatsApp Popup",className:"absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-white/15 hover:bg-white/30 backdrop-blur-md rounded-full text-white hover:rotate-90 hover:scale-110 active:scale-95 transition-all duration-200 z-30 shadow-sm",children:r.jsx(ci,{size:17,strokeWidth:2.8})}),r.jsxs("div",{className:"relative w-24 h-24 mx-auto mb-4 flex items-center justify-center",children:[r.jsx("div",{className:"absolute w-24 h-24 rounded-full border-2 border-emerald-300/40 animate-wa-radar-1 pointer-events-none"}),r.jsx("div",{className:"absolute w-24 h-24 rounded-full border-2 border-emerald-300/30 animate-wa-radar-2 pointer-events-none"}),r.jsx("div",{className:"absolute w-24 h-24 rounded-full border border-white/20 animate-wa-radar-3 pointer-events-none"}),r.jsxs("div",{className:"relative z-10 w-20 h-20 bg-white rounded-3xl shadow-[0_12px_28px_rgba(0,0,0,0.22),0_0_20px_rgba(37,211,102,0.4)] flex items-center justify-center border-4 border-white/30 animate-wa-float group hover:scale-105 transition-transform",children:[r.jsx("svg",{viewBox:"0 0 24 24",width:"44",height:"44",fill:"currentColor",className:"text-[#25D366] drop-shadow-md",children:r.jsx("path",{d:"M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"})}),r.jsxs("span",{className:"absolute -top-2 -right-2 bg-rose-500 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full shadow-md flex items-center gap-1 border border-white",children:[r.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-white animate-ping"}),"LIVE"]})]})]}),r.jsx("h2",{id:"wa-modal-title",className:"text-xl md:text-[23px] font-[900] text-white leading-tight relative z-10 drop-shadow-md",children:"Apna College Bihar"}),r.jsxs("div",{className:"inline-flex items-center gap-1.5 mt-1 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-emerald-100 font-extrabold text-xs tracking-wider uppercase border border-white/20",children:[r.jsx(Qs,{size:12,className:"text-amber-300"})," WhatsApp Channel"]}),r.jsxs("p",{className:"text-[11.5px] font-semibold text-emerald-100/95 mt-2 flex items-center justify-center gap-1.5",children:[r.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-300 animate-ping inline-block"}),"Bihar Engineering (BEU) Students Ka Official Hub"]})]}),r.jsxs("div",{className:"p-6 md:p-7 bg-gradient-to-b from-white to-slate-50/70",children:[r.jsxs("div",{className:"text-slate-700 text-sm mb-6 space-y-2.5 font-medium",children:[r.jsxs("div",{className:"flex items-center justify-between mb-3",children:[r.jsxs("span",{className:"font-[900] text-slate-800 text-[11px] uppercase tracking-[0.16em] flex items-center gap-1.5",children:[r.jsx(ic,{size:14,className:"text-amber-500 fill-amber-500 animate-pulse"}),"यहाँ आपको तुरंत मिलेगा:"]}),r.jsx("span",{className:"text-[10px] font-extrabold px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md uppercase tracking-wider",children:"100% Free"})]}),r.jsx("div",{className:"space-y-2.5",children:[{bold:"Notes & PYQs",text:"BEU Previous Years Solutions & PDF",badge:"BEU 2026"},{bold:"Exam Notifications",text:"Form Fillup, Results & College Routine",badge:"FAST"},{bold:"Free Guidance",text:"Engineering Semesters & Lab VIVA Help",badge:"TOP"},{bold:"Career & Internships",text:"Govt Scholarships & Placement Drives",badge:"NEW"}].map((l,d)=>r.jsxs("div",{className:"flex items-center justify-between gap-3 p-2.5 px-3 rounded-2xl bg-slate-50/80 hover:bg-emerald-50/70 border border-slate-100 hover:border-emerald-200/60 transition-all duration-200 group/item cursor-default hover:translate-x-1",children:[r.jsxs("div",{className:"flex items-center gap-2.5 min-w-0",children:[r.jsx("div",{className:"w-7 h-7 rounded-full bg-emerald-100/80 text-emerald-600 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 group-hover/item:bg-emerald-500 group-hover/item:text-white transition-all duration-200 shadow-sm",children:r.jsx(gd,{size:15,strokeWidth:3})}),r.jsxs("div",{className:"leading-snug truncate",children:[r.jsx("b",{className:"text-slate-900 text-[13px] font-bold block",children:l.bold}),r.jsx("span",{className:"text-slate-500 text-[11px] block truncate",children:l.text})]})]}),r.jsx("span",{className:"text-[9.5px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-white text-slate-600 border border-slate-200/80 shrink-0 group-hover/item:bg-emerald-600 group-hover/item:text-white group-hover/item:border-emerald-600 transition-colors",children:l.badge})]},d))})]}),r.jsxs("button",{onClick:o,className:"w-full bg-gradient-to-r from-[#25D366] via-[#1ebd5a] to-[#059669] hover:from-[#1ebd5a] hover:to-[#047857] text-white font-[900] py-4 rounded-2xl shadow-[0_10px_28px_rgba(37,211,102,0.45)] transition-all duration-300 active:scale-95 hover:scale-[1.02] text-[13.5px] tracking-[0.08em] uppercase flex items-center justify-center gap-2.5 relative overflow-hidden group animate-wa-btn-glow",children:[r.jsx("div",{className:"absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/35 to-transparent animate-wa-sweep pointer-events-none"}),r.jsx(sr,{size:20,className:"fill-white/30 group-hover:scale-110 group-hover:rotate-12 transition-transform"}),r.jsx("span",{children:"Join WhatsApp Channel"}),r.jsx(js,{size:17,strokeWidth:2.5,className:"group-hover:translate-x-1 transition-transform"})]}),r.jsxs("p",{className:"text-[11px] text-slate-500 font-bold tracking-wide mt-4 text-center flex items-center justify-center gap-1.5",children:[r.jsx("span",{className:"inline-block w-2 h-2 rounded-full bg-emerald-500 animate-ping"}),"बिल्कुल FREE • 100% Verified Community • 1-Click Instant Join"]})]})]})]})]})}const ao="acb_fs_cache_v1_";function pu(n,s){return qe(this,arguments,function*(i,e,t=30*60*1e3){const a=ao+i;let o=null;try{const l=localStorage.getItem(a);if(l){const d=JSON.parse(l);if(d&&Array.isArray(d.docs)&&(o=d.docs,Date.now()-(d.ts||0)<t))return d.docs}}catch(l){}try{const d=(yield $d(e)).docs.map(c=>ut({id:c.id},c.data()));try{localStorage.setItem(a,JSON.stringify({ts:Date.now(),docs:d}))}catch(c){}return d}catch(l){if(o)return o;throw l}})}function lc(n,s){return qe(this,arguments,function*(i,e,t=6*60*60*1e3){const a=ao+i;let o=null;try{const l=localStorage.getItem(a);if(l){const d=JSON.parse(l);if(d&&d.doc!==void 0&&(o=d.doc,Date.now()-(d.ts||0)<t))return d.doc}}catch(l){}try{const l=yield fa(e),d=l.exists()?ut({id:l.id},l.data()):null;try{localStorage.setItem(a,JSON.stringify({ts:Date.now(),doc:d}))}catch(c){}return d}catch(l){if(o!==null)return o;throw l}})}function mu(i){try{localStorage.removeItem(ao+i)}catch(e){}}const gu=Object.freeze(Object.defineProperty({__proto__:null,cachedGetDoc:lc,cachedGetDocs:pu,invalidateFirestoreCache:mu},Symbol.toStringTag,{value:"Module"})),ms=1,Wi="1.0",Ta="https://play.google.com/store/apps/details?id=com.apnacollegebihar.online&pcampaignid=web_share",xu="https://www.apnacollegebihar.online/api/download-apk";function _u(){if(!sn.isNativePlatform())return null;const[i,e]=re.useState(!1),[t,n]=re.useState("1.0"),[s,a]=re.useState(Wi),[o,l]=re.useState(Ta),[d,c]=re.useState(!1),[p,g]=re.useState(()=>sn.isNativePlatform());if(re.useEffect(()=>{if(!p){e(!1);return}let m=!0;const _=(h,y,w)=>qe(this,null,function*(){if(!m)return;const M=y||Wi,R=h||ms;a(M),w&&l(w);let A=1;try{const x=yield Kn.getInfo();x&&x.build&&(A=parseInt(x.build,10)||1),x&&x.version&&n(x.version)}catch(x){}if(R>=60&&A<60){e(!1);return}A<R?e(!0):e(!1)}),S=Sn(tn,"app_config","version");return lc("app_version",S,12*60*60*1e3).then(h=>{if(m)if(h){const y=h.latestVersionCode||ms,w=h.latestVersionName||Wi,M=h.playStoreUrl||Ta;_(y,w,M)}else _(ms,Wi)}).catch(h=>{m&&_(ms,Wi)}),(()=>qe(this,null,function*(){const h=["/api/app-version","https://www.apnacollegebihar.online/api/app-version","/app-version.json"];for(const y of h)try{const w=new AbortController,M=setTimeout(()=>w.abort(),2500),R=yield fetch(y,{signal:w.signal,cache:"no-store"});if(clearTimeout(M),R.ok){const A=yield R.json();if(A&&A.latestVersionCode){_(A.latestVersionCode,A.latestVersionName);break}}}catch(w){}}))(),()=>{m=!1}},[p]),!p||!i)return null;const f=()=>qe(this,null,function*(){var S;c(!0);const m=o||Ta;if(!(m.includes("play.google.com")||m.startsWith("market://")))try{const u=(S=sn.Plugins)==null?void 0:S.AndroidDownloader;u&&typeof u.downloadFile=="function"&&(yield u.downloadFile({url:m||xu,filename:`apna-college-bihar-v${s.replace(".0","")}.apk`,title:`Apna College Bihar v${s} Update`}))}catch(u){}try{window.open(m,"_system")}catch(u){window.location.href=m}setTimeout(()=>{c(!1)},1500)});return r.jsx("div",{className:"fixed inset-0 z-[999999] bg-slate-950/95 backdrop-blur-xl flex items-center justify-center p-4 select-none font-['Inter'] animate-in fade-in duration-300",children:r.jsxs("div",{className:"bg-gradient-to-b from-slate-900 to-slate-950 border border-blue-500/30 p-7 md:p-9 rounded-[2.5rem] shadow-2xl shadow-blue-900/30 max-w-[420px] w-full text-center relative overflow-hidden",children:[r.jsx("div",{className:"absolute -top-20 -right-20 w-44 h-44 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"}),r.jsx("div",{className:"absolute -bottom-20 -left-20 w-44 h-44 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none"}),r.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white flex items-center justify-center mx-auto mb-5 shadow-lg shadow-blue-500/30",children:r.jsx(es,{size:32})}),r.jsxs("div",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-widest mb-3",children:[r.jsx(Qs,{size:12}),r.jsx("span",{children:"New Version Available"})]}),r.jsx("h2",{className:"text-2xl font-black text-white tracking-tight mb-2",children:"Update Your App"}),r.jsxs("p",{className:"text-xs text-slate-300 font-medium leading-relaxed mb-6 px-2",children:["Aapka installed app version ",r.jsxs("span",{className:"font-bold text-amber-400",children:["v",t]})," purana ho gaya hai. Official BEU notifications aur behtar performance ke liye kripya naya version ",r.jsxs("span",{className:"font-bold text-emerald-400",children:["v",s]})," download karein."]}),r.jsxs("div",{className:"bg-slate-800/60 border border-slate-700/60 rounded-2xl p-4 mb-6 text-left space-y-2 text-[11px] text-slate-300",children:[r.jsxs("div",{className:"flex items-center gap-2",children:[r.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-400"}),r.jsx("span",{children:"BEU Official Notifications (Real-time updates)"})]}),r.jsxs("div",{className:"flex items-center gap-2",children:[r.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-400"}),r.jsx("span",{children:"Fast notes, syllabus & PYQ hub"})]}),r.jsxs("div",{className:"flex items-center gap-2",children:[r.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-emerald-400"}),r.jsx("span",{children:"Unwanted background notifications removed"})]})]}),r.jsx("button",{onClick:f,disabled:d,className:"w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 shadow-xl shadow-blue-600/30 active:scale-95 transition-all cursor-pointer",children:d?r.jsxs(r.Fragment,{children:[r.jsx(xd,{size:16,className:"animate-spin"}),r.jsx("span",{children:"Downloading Update..."})]}):r.jsxs(r.Fragment,{children:[r.jsx(es,{size:16}),r.jsx("span",{children:o!=null&&o.includes("play.google.com")?"Update Now on Play Store":"Download & Update Now"})]})}),r.jsx("p",{className:"text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-4",children:o!=null&&o.includes("play.google.com")?"Click karte hi Play Store update page khulega":"Click karte hi direct APK download shuru hoga"})]})})}function cc(){const{pathname:i}=Gi();return re.useEffect(()=>{window.scrollTo(0,0);const e=()=>{const t=document.getElementById("main-scroll-container");t&&(t.scrollTo({top:0,left:0,behavior:"instant"}),t.scrollTop=0)};e(),setTimeout(e,50),setTimeout(e,150),setTimeout(e,300)},[i]),null}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ro="187",vu=0,Xo=1,Su=2,Ws=1,bu=2,Zi=3,di=0,jt=1,Dn=2,Ii=0,ts=1,qo=2,Yo=3,Ko=4,Mu=5,Di=100,yu=101,Eu=102,wu=103,Tu=104,Au=200,Ru=201,Cu=202,Nu=203,dc=204,uc=205,Pu=206,Du=207,Lu=208,Iu=209,Uu=210,Fu=211,Ou=212,Bu=213,ku=214,hr=0,fr=1,pr=2,is=3,mr=4,gr=5,xr=6,_r=7,hc=0,zu=1,Gu=2,In=0,fc=1,pc=2,mc=3,gc=4,xc=5,_c=6,vc=7,Sc=300,Oi=301,ss=302,Aa=303,Ra=304,vr=1e3,Ln=1001,Sr=1002,Pt=1003,Hu=1004,gs=1005,Vt=1006,Ca=1007,$n=1008,nn=1009,bc=1010,Mc=1011,as=1012,oo=1013,Mn=1014,_n=1015,yn=1016,lo=1017,co=1018,Bi=1020,yc=35902,Ec=35899,wc=1021,Tc=1022,vn=1023,Qn=1026,Zn=1027,Ac=1028,uo=1029,ui=1030,ho=1031,fo=1033,Xs=33776,qs=33777,Ys=33778,Ks=33779,br=35840,Mr=35841,yr=35842,Er=35843,wr=36196,Tr=37492,Ar=37496,Rr=37488,Cr=37489,ia=37490,Nr=37491,Pr=37808,Dr=37809,Lr=37810,Ir=37811,Ur=37812,Fr=37813,Or=37814,Br=37815,kr=37816,zr=37817,Gr=37818,Hr=37819,Vr=37820,jr=37821,Wr=36492,Xr=36494,qr=36495,Yr=36283,Kr=36284,sa=36285,$r=36286,Vu=3200,$o=0,ju=1,qn="",en="srgb",aa="srgb-linear",ra="linear",lt="srgb",Na=7680,Wu=519,Xu=512,qu=513,Yu=514,Rc=515,Ku=516,$u=517,Cc=518,Nc=519,Zu=35044,Zo="300 es",hn=2e3,oa=2001;function Ju(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qu(){const i=la("canvas");return i.style.display="block",i}const Jo={};function Qo(...i){const e="THREE."+i.shift()}function Pc(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=Pc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace}}function it(...i){i=Pc(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace}}function $s(...i){const e=i.join(" ");e in Jo||(Jo[e]=!0,ke(...i))}function eh(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}const th={[hr]:hr,[pr]:xr,[mr]:mr,[is]:gr,[fr]:fr,[xr]:pr,[_r]:_r,[gr]:is};class gi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,e);e.target=null}}}const Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pa=Math.PI/180,Zr=180/Math.PI;function rs(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function nh(i,e){return(i%e+e)%e}function Da(i,e,t){return(1-t)*i+t*e}function ih(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function po(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sh(i,e){if(e.constructor===Float32Array)return i;const t=po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ah(i,e){if(e.constructor===Float32Array)return i;const t=po(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const _o=class _o{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,o=this.y-e.y;return this.x=a*n-o*s+e.x,this.y=a*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_o.prototype.isVector2=!0;let at=_o;class Hi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,o,l){let d=n[s+0],c=n[s+1],p=n[s+2],g=n[s+3],f=a[o+0],m=a[o+1],_=a[o+2],S=a[o+3];if(g!==S||d!==f||c!==m||p!==_){let u=d*f+c*m+p*_+g*S;u<0&&(f=-f,m=-m,_=-_,S=-S,u=-u);let h=1-l;if(u<.9995){const y=Math.acos(u),w=Math.sin(y);h=Math.sin(h*y)/w,l=Math.sin(l*y)/w,d=d*h+f*l,c=c*h+m*l,p=p*h+_*l,g=g*h+S*l}else{d=d*h+f*l,c=c*h+m*l,p=p*h+_*l,g=g*h+S*l;const y=1/Math.sqrt(d*d+c*c+p*p+g*g);d*=y,c*=y,p*=y,g*=y}}e[t]=d,e[t+1]=c,e[t+2]=p,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,a,o){const l=n[s],d=n[s+1],c=n[s+2],p=n[s+3],g=a[o],f=a[o+1],m=a[o+2],_=a[o+3];return e[t]=l*_+p*g+d*m-c*f,e[t+1]=d*_+p*f+c*g-l*m,e[t+2]=c*_+p*m+l*f-d*g,e[t+3]=p*_-l*g-d*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,a=e._z,o=e._order,l=Math.cos,d=Math.sin,c=l(n/2),p=l(s/2),g=l(a/2),f=d(n/2),m=d(s/2),_=d(a/2);switch(o){case"XYZ":this._x=f*p*g+c*m*_,this._y=c*m*g-f*p*_,this._z=c*p*_+f*m*g,this._w=c*p*g-f*m*_;break;case"YXZ":this._x=f*p*g+c*m*_,this._y=c*m*g-f*p*_,this._z=c*p*_-f*m*g,this._w=c*p*g+f*m*_;break;case"ZXY":this._x=f*p*g-c*m*_,this._y=c*m*g+f*p*_,this._z=c*p*_+f*m*g,this._w=c*p*g-f*m*_;break;case"ZYX":this._x=f*p*g-c*m*_,this._y=c*m*g+f*p*_,this._z=c*p*_-f*m*g,this._w=c*p*g+f*m*_;break;case"YZX":this._x=f*p*g+c*m*_,this._y=c*m*g+f*p*_,this._z=c*p*_-f*m*g,this._w=c*p*g-f*m*_;break;case"XZY":this._x=f*p*g-c*m*_,this._y=c*m*g-f*p*_,this._z=c*p*_+f*m*g,this._w=c*p*g+f*m*_;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],a=t[8],o=t[1],l=t[5],d=t[9],c=t[2],p=t[6],g=t[10],f=n+l+g;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(p-d)*m,this._y=(a-c)*m,this._z=(o-s)*m}else if(n>l&&n>g){const m=2*Math.sqrt(1+n-l-g);this._w=(p-d)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(a+c)/m}else if(l>g){const m=2*Math.sqrt(1+l-n-g);this._w=(a-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(d+p)/m}else{const m=2*Math.sqrt(1+g-n-l);this._w=(o-s)/m,this._x=(a+c)/m,this._y=(d+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,a=e._z,o=e._w,l=t._x,d=t._y,c=t._z,p=t._w;return this._x=n*p+o*l+s*c-a*d,this._y=s*p+o*d+a*l-n*c,this._z=a*p+o*c+n*d-s*l,this._w=o*p-n*l-s*d-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,o=e._w,l=this.dot(e);l<0&&(n=-n,s=-s,a=-a,o=-o,l=-l);let d=1-t;if(l<.9995){const c=Math.acos(l),p=Math.sin(c);d=Math.sin(d*c)/p,t=Math.sin(t*c)/p,this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+a*t,this._w=this._w*d+o*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+a*t,this._w=this._w*d+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vo=class vo{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(el.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(el.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=e.elements,o=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,a=e.x,o=e.y,l=e.z,d=e.w,c=2*(o*s-l*n),p=2*(l*t-a*s),g=2*(a*n-o*t);return this.x=t+d*c+o*g-l*p,this.y=n+d*p+l*c-a*g,this.z=s+d*g+a*p-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,a=e.z,o=t.x,l=t.y,d=t.z;return this.x=s*d-a*l,this.y=a*o-n*d,this.z=n*l-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return La.copy(this).projectOnVector(e),this.sub(La)}reflect(e){return this.sub(La.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vo.prototype.isVector3=!0;let j=vo;const La=new j,el=new Hi,So=class So{constructor(e,t,n,s,a,o,l,d,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,l,d,c)}set(e,t,n,s,a,o,l,d,c){const p=this.elements;return p[0]=e,p[1]=s,p[2]=l,p[3]=t,p[4]=a,p[5]=d,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],l=n[3],d=n[6],c=n[1],p=n[4],g=n[7],f=n[2],m=n[5],_=n[8],S=s[0],u=s[3],h=s[6],y=s[1],w=s[4],M=s[7],R=s[2],A=s[5],x=s[8];return a[0]=o*S+l*y+d*R,a[3]=o*u+l*w+d*A,a[6]=o*h+l*M+d*x,a[1]=c*S+p*y+g*R,a[4]=c*u+p*w+g*A,a[7]=c*h+p*M+g*x,a[2]=f*S+m*y+_*R,a[5]=f*u+m*w+_*A,a[8]=f*h+m*M+_*x,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],l=e[5],d=e[6],c=e[7],p=e[8];return t*o*p-t*l*c-n*a*p+n*l*d+s*a*c-s*o*d}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],l=e[5],d=e[6],c=e[7],p=e[8],g=p*o-l*c,f=l*d-p*a,m=c*a-o*d,_=t*g+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=g*S,e[1]=(s*c-p*n)*S,e[2]=(l*n-s*o)*S,e[3]=f*S,e[4]=(p*t-s*d)*S,e[5]=(s*a-l*t)*S,e[6]=m*S,e[7]=(n*d-c*t)*S,e[8]=(o*t-n*a)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,o,l){const d=Math.cos(a),c=Math.sin(a);return this.set(n*d,n*c,-n*(d*o+c*l)+o+e,-s*c,s*d,-s*(-c*o+d*l)+l+t,0,0,1),this}scale(e,t){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ia.makeScale(e,t)),this}rotate(e){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ia.makeRotation(-e)),this}translate(e,t){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ia.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};So.prototype.isMatrix3=!0;let Ge=So;const Ia=new Ge,tl=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nl=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rh(){const i={enabled:!0,workingColorSpace:aa,spaces:{},convert:function(s,a,o){return this.enabled===!1||a===o||!a||!o||(this.spaces[a].transfer===lt&&(s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b)),this.spaces[a].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===lt&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qn?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[aa]:{primaries:e,whitePoint:n,transfer:ra,toXYZ:tl,fromXYZ:nl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:tl,fromXYZ:nl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}const Ze=rh();function Un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let _i;class oh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{_i===void 0&&(_i=la("canvas")),_i.width=e.width,_i.height=e.height;const s=_i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=_i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){const t=la("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Un(a[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Un(t[n]/255)*255):t[n]=Un(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lh=0;class mo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lh++}),this.uuid=rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement!="undefined"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame!="undefined"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?a.push(Ua(s[o].image)):a.push(Ua(s[o]))}else a=Ua(s);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ua(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?oh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let ch=0;const Fa=new j;class Gt extends gi{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Ln,s=Ln,a=Vt,o=$n,l=vn,d=nn,c=Gt.DEFAULT_ANISOTROPY,p=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ch++}),this.uuid=rs(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=d,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fa).x}get height(){return this.source.getSize(Fa).y}get depth(){return this.source.getSize(Fa).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vr:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case Sr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vr:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case Sr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=Sc;Gt.DEFAULT_ANISOTROPY=1;const bo=class bo{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,a=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a;const d=e.elements,c=d[0],p=d[4],g=d[8],f=d[1],m=d[5],_=d[9],S=d[2],u=d[6],h=d[10];if(Math.abs(p-f)<.01&&Math.abs(g-S)<.01&&Math.abs(_-u)<.01){if(Math.abs(p+f)<.1&&Math.abs(g+S)<.1&&Math.abs(_+u)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,M=(m+1)/2,R=(h+1)/2,A=(p+f)/4,x=(g+S)/4,E=(_+u)/4;return w>M&&w>R?w<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(w),s=A/n,a=x/n):M>R?M<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(M),n=A/s,a=E/s):R<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(R),n=x/a,s=E/a),this.set(n,s,a,t),this}let y=Math.sqrt((u-_)*(u-_)+(g-S)*(g-S)+(f-p)*(f-p));return Math.abs(y)<.001&&(y=1),this.x=(u-_)/y,this.y=(g-S)/y,this.z=(f-p)/y,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bo.prototype.isVector4=!0;let _t=bo;class dh extends gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t),this.textures=[];const s=n.count;for(let a=0;a<s;a++)this.textures[a]=new Gt({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new mo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends dh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Dc extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class uh extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const ua=class ua{constructor(e,t,n,s,a,o,l,d,c,p,g,f,m,_,S,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,o,l,d,c,p,g,f,m,_,S,u)}set(e,t,n,s,a,o,l,d,c,p,g,f,m,_,S,u){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=a,h[5]=o,h[9]=l,h[13]=d,h[2]=c,h[6]=p,h[10]=g,h[14]=f,h[3]=m,h[7]=_,h[11]=S,h[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ua().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/vi.setFromMatrixColumn(e,0).length(),a=1/vi.setFromMatrixColumn(e,1).length(),o=1/vi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,a=e.z,o=Math.cos(n),l=Math.sin(n),d=Math.cos(s),c=Math.sin(s),p=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){const f=o*p,m=o*g,_=l*p,S=l*g;t[0]=d*p,t[4]=-d*g,t[8]=c,t[1]=m+_*c,t[5]=f-S*c,t[9]=-l*d,t[2]=S-f*c,t[6]=_+m*c,t[10]=o*d}else if(e.order==="YXZ"){const f=d*p,m=d*g,_=c*p,S=c*g;t[0]=f+S*l,t[4]=_*l-m,t[8]=o*c,t[1]=o*g,t[5]=o*p,t[9]=-l,t[2]=m*l-_,t[6]=S+f*l,t[10]=o*d}else if(e.order==="ZXY"){const f=d*p,m=d*g,_=c*p,S=c*g;t[0]=f-S*l,t[4]=-o*g,t[8]=_+m*l,t[1]=m+_*l,t[5]=o*p,t[9]=S-f*l,t[2]=-o*c,t[6]=l,t[10]=o*d}else if(e.order==="ZYX"){const f=o*p,m=o*g,_=l*p,S=l*g;t[0]=d*p,t[4]=_*c-m,t[8]=f*c+S,t[1]=d*g,t[5]=S*c+f,t[9]=m*c-_,t[2]=-c,t[6]=l*d,t[10]=o*d}else if(e.order==="YZX"){const f=o*d,m=o*c,_=l*d,S=l*c;t[0]=d*p,t[4]=S-f*g,t[8]=_*g+m,t[1]=g,t[5]=o*p,t[9]=-l*p,t[2]=-c*p,t[6]=m*g+_,t[10]=f-S*g}else if(e.order==="XZY"){const f=o*d,m=o*c,_=l*d,S=l*c;t[0]=d*p,t[4]=-g,t[8]=c*p,t[1]=f*g+S,t[5]=o*p,t[9]=m*g-_,t[2]=_*g-m,t[6]=l*p,t[10]=S*g+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hh,e,fh)}lookAt(e,t,n){const s=this.elements;return qt.subVectors(e,t),qt.lengthSq()===0&&(qt.z=1),qt.normalize(),Gn.crossVectors(n,qt),Gn.lengthSq()===0&&(Math.abs(n.z)===1?qt.x+=1e-4:qt.z+=1e-4,qt.normalize(),Gn.crossVectors(n,qt)),Gn.normalize(),xs.crossVectors(qt,Gn),s[0]=Gn.x,s[4]=xs.x,s[8]=qt.x,s[1]=Gn.y,s[5]=xs.y,s[9]=qt.y,s[2]=Gn.z,s[6]=xs.z,s[10]=qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,a=this.elements,o=n[0],l=n[4],d=n[8],c=n[12],p=n[1],g=n[5],f=n[9],m=n[13],_=n[2],S=n[6],u=n[10],h=n[14],y=n[3],w=n[7],M=n[11],R=n[15],A=s[0],x=s[4],E=s[8],U=s[12],D=s[1],I=s[5],z=s[9],q=s[13],N=s[2],W=s[6],Y=s[10],G=s[14],ie=s[3],V=s[7],X=s[11],ne=s[15];return a[0]=o*A+l*D+d*N+c*ie,a[4]=o*x+l*I+d*W+c*V,a[8]=o*E+l*z+d*Y+c*X,a[12]=o*U+l*q+d*G+c*ne,a[1]=p*A+g*D+f*N+m*ie,a[5]=p*x+g*I+f*W+m*V,a[9]=p*E+g*z+f*Y+m*X,a[13]=p*U+g*q+f*G+m*ne,a[2]=_*A+S*D+u*N+h*ie,a[6]=_*x+S*I+u*W+h*V,a[10]=_*E+S*z+u*Y+h*X,a[14]=_*U+S*q+u*G+h*ne,a[3]=y*A+w*D+M*N+R*ie,a[7]=y*x+w*I+M*W+R*V,a[11]=y*E+w*z+M*Y+R*X,a[15]=y*U+w*q+M*G+R*ne,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],o=e[1],l=e[5],d=e[9],c=e[13],p=e[2],g=e[6],f=e[10],m=e[14],_=e[3],S=e[7],u=e[11],h=e[15],y=d*m-c*f,w=l*m-c*g,M=l*f-d*g,R=o*m-c*p,A=o*f-d*p,x=o*g-l*p;return t*(S*y-u*w+h*M)-n*(_*y-u*R+h*A)+s*(_*w-S*R+h*x)-a*(_*M-S*A+u*x)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],o=e[5],l=e[9],d=e[2],c=e[6],p=e[10];return t*(o*p-l*c)-n*(a*p-l*d)+s*(a*c-o*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],o=e[4],l=e[5],d=e[6],c=e[7],p=e[8],g=e[9],f=e[10],m=e[11],_=e[12],S=e[13],u=e[14],h=e[15],y=t*l-n*o,w=t*d-s*o,M=t*c-a*o,R=n*d-s*l,A=n*c-a*l,x=s*c-a*d,E=p*S-g*_,U=p*u-f*_,D=p*h-m*_,I=g*u-f*S,z=g*h-m*S,q=f*h-m*u,N=y*q-w*z+M*I+R*D-A*U+x*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/N;return e[0]=(l*q-d*z+c*I)*W,e[1]=(s*z-n*q-a*I)*W,e[2]=(S*x-u*A+h*R)*W,e[3]=(f*A-g*x-m*R)*W,e[4]=(d*D-o*q-c*U)*W,e[5]=(t*q-s*D+a*U)*W,e[6]=(u*M-_*x-h*w)*W,e[7]=(p*x-f*M+m*w)*W,e[8]=(o*z-l*D+c*E)*W,e[9]=(n*D-t*z-a*E)*W,e[10]=(_*A-S*M+h*y)*W,e[11]=(g*M-p*A-m*y)*W,e[12]=(l*U-o*I-d*E)*W,e[13]=(t*I-n*U+s*E)*W,e[14]=(S*w-_*R-u*y)*W,e[15]=(p*R-g*w+f*y)*W,this}scale(e){const t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),a=1-n,o=e.x,l=e.y,d=e.z,c=a*o,p=a*l;return this.set(c*o+n,c*l-s*d,c*d+s*l,0,c*l+s*d,p*l+n,p*d-s*o,0,c*d-s*l,p*d+s*o,a*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,o){return this.set(1,n,a,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,a=t._x,o=t._y,l=t._z,d=t._w,c=a+a,p=o+o,g=l+l,f=a*c,m=a*p,_=a*g,S=o*p,u=o*g,h=l*g,y=d*c,w=d*p,M=d*g,R=n.x,A=n.y,x=n.z;return s[0]=(1-(S+h))*R,s[1]=(m+M)*R,s[2]=(_-w)*R,s[3]=0,s[4]=(m-M)*A,s[5]=(1-(f+h))*A,s[6]=(u+y)*A,s[7]=0,s[8]=(_+w)*x,s[9]=(u-y)*x,s[10]=(1-(f+S))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let o=vi.set(s[0],s[1],s[2]).length();const l=vi.set(s[4],s[5],s[6]).length(),d=vi.set(s[8],s[9],s[10]).length();a<0&&(o=-o),rn.copy(this);const c=1/o,p=1/l,g=1/d;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=p,rn.elements[5]*=p,rn.elements[6]*=p,rn.elements[8]*=g,rn.elements[9]*=g,rn.elements[10]*=g,t.setFromRotationMatrix(rn),n.x=o,n.y=l,n.z=d,this}makePerspective(e,t,n,s,a,o,l=hn,d=!1){const c=this.elements,p=2*a/(t-e),g=2*a/(n-s),f=(t+e)/(t-e),m=(n+s)/(n-s);let _,S;if(d)_=a/(o-a),S=o*a/(o-a);else if(l===hn)_=-(o+a)/(o-a),S=-2*o*a/(o-a);else if(l===oa)_=-o/(o-a),S=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=p,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,o,l=hn,d=!1){const c=this.elements,p=2/(t-e),g=2/(n-s),f=-(t+e)/(t-e),m=-(n+s)/(n-s);let _,S;if(d)_=1/(o-a),S=o/(o-a);else if(l===hn)_=-2/(o-a),S=-(o+a)/(o-a);else if(l===oa)_=-1/(o-a),S=-a/(o-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=p,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=_,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ua.prototype.isMatrix4=!0;let vt=ua;const vi=new j,rn=new vt,hh=new j(0,0,0),fh=new j(1,1,1),Gn=new j,xs=new j,qt=new j,il=new vt,sl=new Hi;class hi{constructor(e=0,t=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,a=s[0],o=s[4],l=s[8],d=s[1],c=s[5],p=s[9],g=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(d,c)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(d,a));break;case"ZYX":this._y=Math.asin(-Je(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(d,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,a)):(this._x=Math.atan2(-p,m),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return il.makeRotationFromQuaternion(e),this.setFromRotationMatrix(il,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sl.setFromEuler(this),this.setFromQuaternion(sl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ph=0;const al=new j,Si=new Hi,wn=new vt,_s=new j,Xi=new j,mh=new j,gh=new Hi,rl=new j(1,0,0),ol=new j(0,1,0),ll=new j(0,0,1),cl={type:"added"},xh={type:"removed"},bi={type:"childadded",child:null},Oa={type:"childremoved",child:null};class Wt extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wt.DEFAULT_UP.clone();const e=new j,t=new hi,n=new Hi,s=new j(1,1,1);function a(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new vt},normalMatrix:{value:new Ge}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.multiply(Si),this}rotateOnWorldAxis(e,t){return Si.setFromAxisAngle(e,t),this.quaternion.premultiply(Si),this}rotateX(e){return this.rotateOnAxis(rl,e)}rotateY(e){return this.rotateOnAxis(ol,e)}rotateZ(e){return this.rotateOnAxis(ll,e)}translateOnAxis(e,t){return al.copy(e).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rl,e)}translateY(e){return this.translateOnAxis(ol,e)}translateZ(e){return this.translateOnAxis(ll,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_s.copy(e):_s.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(Xi,_s,this.up):wn.lookAt(_s,Xi,this.up),this.quaternion.setFromRotationMatrix(wn),s&&(wn.extractRotation(s.matrixWorld),Si.setFromRotationMatrix(wn),this.quaternion.premultiply(Si.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cl),bi.child=e,this.dispatchEvent(bi),bi.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xh),Oa.child=e,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cl),bi.child=e,this.dispatchEvent(bi),bi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,e,mh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,gh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const a=this.children;for(let o=0,l=a.length;o<l;o++)a[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>zn(ut({},l),{boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>ut({},l)),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(l,d){return l[d.uuid]===void 0&&(l[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const d=l.shapes;if(Array.isArray(d))for(let c=0,p=d.length;c<p;c++){const g=d[c];a(e.shapes,g)}else a(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let d=0,c=this.material.length;d<c;d++)l.push(a(e.materials,this.material[d]));s.material=l}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const d=this.animations[l];s.animations.push(a(e.animations,d))}}if(t){const l=o(e.geometries),d=o(e.materials),c=o(e.textures),p=o(e.images),g=o(e.shapes),f=o(e.skeletons),m=o(e.animations),_=o(e.nodes);l.length>0&&(n.geometries=l),d.length>0&&(n.materials=d),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(l){const d=[];for(const c in l){const p=l[c];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Wt.DEFAULT_UP=new j(0,1,0);Wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;let vs=class extends Wt{constructor(){super(),this.isGroup=!0,this.type="Group"}};const _h={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,o=null;const l=this._targetRay,d=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const S of e.hand.values()){const u=t.getJointPose(S,n),h=this._getHandJoint(c,S);u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=u.radius),h.visible=u!==null}const p=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],f=p.position.distanceTo(g.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(_h)))}return l!==null&&(l.visible=s!==null),d!==null&&(d.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Ic={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class st{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=nh(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,o=2*n-a;this.r=ka(o,a,e+1/3),this.g=ka(o,a,e),this.b=ka(o,a,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=en){function n(a){a!==void 0&&parseFloat(a)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(a,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){const n=Ic[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Un(e.r),this.g=Un(e.g),this.b=Un(e.b),this}copyLinearToSRGB(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return Ze.workingToColorSpace(Ft.copy(this),e),Math.round(Je(Ft.r*255,0,255))*65536+Math.round(Je(Ft.g*255,0,255))*256+Math.round(Je(Ft.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ft.copy(this),t);const n=Ft.r,s=Ft.g,a=Ft.b,o=Math.max(n,s,a),l=Math.min(n,s,a);let d,c;const p=(l+o)/2;if(l===o)d=0,c=0;else{const g=o-l;switch(c=p<=.5?g/(o+l):g/(2-o-l),o){case n:d=(s-a)/g+(s<a?6:0);break;case s:d=(a-n)/g+2;break;case a:d=(n-s)/g+4;break}d/=6}return e.h=d,e.s=c,e.l=p,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=en){Ze.workingToColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,s=Ft.b;return e!==en?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hn),this.setHSL(Hn.h+e,Hn.s+t,Hn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hn),e.getHSL(Ss);const n=Da(Hn.h,Ss.h,t),s=Da(Hn.s,Ss.s,t),a=Da(Hn.l,Ss.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new st;st.NAMES=Ic;class vh extends Wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const on=new j,Tn=new j,za=new j,An=new j,Mi=new j,yi=new j,dl=new j,Ga=new j,Ha=new j,Va=new j,ja=new _t,Wa=new _t,Xa=new _t;class un{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),on.subVectors(e,t),s.cross(on);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){on.subVectors(s,t),Tn.subVectors(n,t),za.subVectors(e,t);const o=on.dot(on),l=on.dot(Tn),d=on.dot(za),c=Tn.dot(Tn),p=Tn.dot(za),g=o*c-l*l;if(g===0)return a.set(0,0,0),null;const f=1/g,m=(c*d-l*p)*f,_=(o*p-l*d)*f;return a.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,s,a,o,l,d){return this.getBarycoord(e,t,n,s,An)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(a,An.x),d.addScaledVector(o,An.y),d.addScaledVector(l,An.z),d)}static getInterpolatedAttribute(e,t,n,s,a,o){return ja.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),ja.fromBufferAttribute(e,t),Wa.fromBufferAttribute(e,n),Xa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ja,a.x),o.addScaledVector(Wa,a.y),o.addScaledVector(Xa,a.z),o}static isFrontFacing(e,t,n,s){return on.subVectors(n,t),Tn.subVectors(e,t),on.cross(Tn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return on.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),on.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return un.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,a=this.c;let o,l;Mi.subVectors(s,n),yi.subVectors(a,n),Ga.subVectors(e,n);const d=Mi.dot(Ga),c=yi.dot(Ga);if(d<=0&&c<=0)return t.copy(n);Ha.subVectors(e,s);const p=Mi.dot(Ha),g=yi.dot(Ha);if(p>=0&&g<=p)return t.copy(s);const f=d*g-p*c;if(f<=0&&d>=0&&p<=0&&d-p>0)return o=d/(d-p),t.copy(n).addScaledVector(Mi,o);Va.subVectors(e,a);const m=Mi.dot(Va),_=yi.dot(Va);if(_>=0&&m<=_)return t.copy(a);const S=m*c-d*_;if(S<=0&&c>=0&&_<=0)return l=c/(c-_),t.copy(n).addScaledVector(yi,l);const u=p*_-m*g;if(u<=0&&g-p>=0&&m-_>=0)return dl.subVectors(a,s),l=(g-p)/(g-p+(m-_)),t.copy(s).addScaledVector(dl,l);const h=1/(u+S+f);return o=S*h,l=f*h,t.copy(n).addScaledVector(Mi,o).addScaledVector(yi,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class os{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,l=a.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,ln):ln.fromBufferAttribute(a,o),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bs.copy(n.boundingBox)),bs.applyMatrix4(e.matrixWorld),this.union(bs)}const s=e.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qi),Ms.subVectors(this.max,qi),Ei.subVectors(e.a,qi),wi.subVectors(e.b,qi),Ti.subVectors(e.c,qi),Vn.subVectors(wi,Ei),jn.subVectors(Ti,wi),si.subVectors(Ei,Ti);let t=[0,-Vn.z,Vn.y,0,-jn.z,jn.y,0,-si.z,si.y,Vn.z,0,-Vn.x,jn.z,0,-jn.x,si.z,0,-si.x,-Vn.y,Vn.x,0,-jn.y,jn.x,0,-si.y,si.x,0];return!qa(t,Ei,wi,Ti,Ms)||(t=[1,0,0,0,1,0,0,0,1],!qa(t,Ei,wi,Ti,Ms))?!1:(ys.crossVectors(Vn,jn),t=[ys.x,ys.y,ys.z],qa(t,Ei,wi,Ti,Ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Rn=[new j,new j,new j,new j,new j,new j,new j,new j],ln=new j,bs=new os,Ei=new j,wi=new j,Ti=new j,Vn=new j,jn=new j,si=new j,qi=new j,Ms=new j,ys=new j,ai=new j;function qa(i,e,t,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){ai.fromArray(i,a);const l=s.x*Math.abs(ai.x)+s.y*Math.abs(ai.y)+s.z*Math.abs(ai.z),d=e.dot(ai),c=t.dot(ai),p=n.dot(ai);if(Math.max(-Math.max(d,c,p),Math.min(d,c,p))>l)return!1}return!0}const bt=new j,Es=new at;let Sh=0;class Jn extends gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sh++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=_n,this.version=0,this._normalizationScale=e!==void 0?po(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Es.fromBufferAttribute(this,t),Es.applyMatrix3(e),this.setXY(t,Es.x,Es.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):ah(e,this.array)}}class Uc extends Jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Fc extends Jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Fn extends Jn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const bh=new os,Yi=new j,Ya=new j;class pa{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):bh.setFromPoints(e).getCenter(n);let s=0;for(let a=0,o=e.length;a<o;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yi.subVectors(e,this.center);const t=Yi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Yi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ya.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yi.copy(e.center).add(Ya)),this.expandByPoint(Yi.copy(e.center).sub(Ya))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Mh=0;const Jt=new vt,Ka=new Wt,Ai=new j,Yt=new os,Ki=new os,Rt=new j;class On extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ju(e)?Fc:Uc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ge().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Jt.makeRotationFromQuaternion(e),this.applyMatrix4(Jt),this}rotateX(e){return Jt.makeRotationX(e),this.applyMatrix4(Jt),this}rotateY(e){return Jt.makeRotationY(e),this.applyMatrix4(Jt),this}rotateZ(e){return Jt.makeRotationZ(e),this.applyMatrix4(Jt),this}translate(e,t,n){return Jt.makeTranslation(e,t,n),this.applyMatrix4(Jt),this}scale(e,t,n){return Jt.makeScale(e,t,n),this.applyMatrix4(Jt),this}lookAt(e){return Ka.lookAt(e),Ka.updateMatrix(),this.applyMatrix4(Ka.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,a=e.length;s<a;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Fn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new os);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const a=t[n];Yt.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,Yt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,Yt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(Yt.min),this.boundingBox.expandByPoint(Yt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const n=this.boundingSphere.center;if(Yt.setFromBufferAttribute(e),t)for(let a=0,o=t.length;a<o;a++){const l=t[a];Ki.setFromBufferAttribute(l),this.morphTargetsRelative?(Rt.addVectors(Yt.min,Ki.min),Yt.expandByPoint(Rt),Rt.addVectors(Yt.max,Ki.max),Yt.expandByPoint(Rt)):(Yt.expandByPoint(Ki.min),Yt.expandByPoint(Ki.max))}Yt.getCenter(n);let s=0;for(let a=0,o=e.count;a<o;a++)Rt.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(Rt));if(t)for(let a=0,o=t.length;a<o;a++){const l=t[a],d=this.morphTargetsRelative;for(let c=0,p=l.count;c<p;c++)Rt.fromBufferAttribute(l,c),d&&(Ai.fromBufferAttribute(e,c),Rt.add(Ai)),s=Math.max(s,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,a=t.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));const l=[],d=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)l[U]=new j,d[U]=new j;const p=new j,g=new j,f=new j,m=new at,_=new at,S=new at,u=new j,h=new j;function y(U,D,I){c[U]=c[D]=c[I]=1,p.fromBufferAttribute(n,U),g.fromBufferAttribute(n,D),f.fromBufferAttribute(n,I),m.fromBufferAttribute(a,U),_.fromBufferAttribute(a,D),S.fromBufferAttribute(a,I),g.sub(p),f.sub(p),_.sub(m),S.sub(m);const z=1/(_.x*S.y-S.x*_.y);isFinite(z)&&(u.copy(g).multiplyScalar(S.y).addScaledVector(f,-_.y).multiplyScalar(z),h.copy(f).multiplyScalar(_.x).addScaledVector(g,-S.x).multiplyScalar(z),l[U].add(u),l[D].add(u),l[I].add(u),d[U].add(h),d[D].add(h),d[I].add(h))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let U=0,D=w.length;U<D;++U){const I=w[U],z=I.start,q=I.count;for(let N=z,W=z+q;N<W;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const M=new j,R=new j,A=new j,x=new j;function E(U){A.fromBufferAttribute(s,U),x.copy(A);const D=l[U];M.copy(D),M.sub(A.multiplyScalar(A.dot(D))).normalize(),R.crossVectors(x,D);const z=R.dot(d[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,z)}for(let U=0,D=n.count;U<D;++U)c[U]&&E(U);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new j,a=new j,o=new j,l=new j,d=new j,c=new j,p=new j,g=new j;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),S=e.getX(f+1),u=e.getX(f+2);s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,S),o.fromBufferAttribute(t,u),p.subVectors(o,a),g.subVectors(s,a),p.cross(g),l.fromBufferAttribute(n,_),d.fromBufferAttribute(n,S),c.fromBufferAttribute(n,u),l.add(p),d.add(p),c.add(p),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(S,d.x,d.y,d.z),n.setXYZ(u,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),p.subVectors(o,a),g.subVectors(s,a),p.cross(g),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(l,d){const c=l.array,p=l.itemSize,g=l.normalized,f=new c.constructor(d.length*p);let m=0,_=0;for(let S=0,u=d.length;S<u;S++){l.isInterleavedBufferAttribute?m=d[S]*l.data.stride+l.offset:m=d[S]*p;for(let h=0;h<p;h++)f[_++]=c[m++]}return new Jn(f,p,g)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new On,n=this.index.array,s=this.attributes;for(const l in s){const d=s[l],c=e(d,n);t.setAttribute(l,c)}const a=this.morphAttributes;for(const l in a){const d=[],c=a[l];for(let p=0,g=c.length;p<g;p++){const f=c[p],m=e(f,n);d.push(m)}t.morphAttributes[l]=d}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,d=o.length;l<d;l++){const c=o[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const d=this.parameters;for(const c in d)d[c]!==void 0&&(e[c]=d[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const d in n){const c=n[d];e.data.attributes[d]=c.toJSON(e.data)}const s={};let a=!1;for(const d in this.morphAttributes){const c=this.morphAttributes[d],p=[];for(let g=0,f=c.length;g<f;g++){const m=c[g];p.push(m.toJSON(e.data))}p.length>0&&(s[d]=p,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const p=s[c];this.setAttribute(c,p.clone(t))}const a=e.morphAttributes;for(const c in a){const p=[],g=a[c];for(let f=0,m=g.length;f<m;f++)p.push(g[f].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,p=o.length;c<p;c++){const g=o[c];this.addGroup(g.start,g.count,g.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const $a=new j,yh=new j,Eh=new Ge;class Xn{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=$a.subVectors(n,t).cross(yh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta($a),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Eh.getNormalMatrix(e),s=this.coplanarPoint($a).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wh=0;class ls extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wh++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=ts,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dc,this.blendDst=uc,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Na,this.stencilZFail=Na,this.stencilZPass=Na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const l in a){const d=a[l];delete d.metadata,o.push(d)}return o}if(t){const a=s(e.textures),o=s(e.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new st().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Xn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new at().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new at().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Cn=new j,Za=new j,ws=new j,Ts=new j;class Oc{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Za.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Za);const a=e.distanceTo(t)*.5,o=-this.direction.dot(ws),l=Ts.dot(this.direction),d=-Ts.dot(ws),c=Ts.lengthSq(),p=Math.abs(1-o*o);let g,f,m,_;if(p>0)if(g=o*d-l,f=o*l-d,_=a*p,g>=0)if(f>=-_)if(f<=_){const S=1/p;g*=S,f*=S,m=g*(g+o*f+2*l)+f*(o*g+f+2*d)+c}else f=a,g=Math.max(0,-(o*f+l)),m=-g*g+f*(f+2*d)+c;else f=-a,g=Math.max(0,-(o*f+l)),m=-g*g+f*(f+2*d)+c;else f<=-_?(g=Math.max(0,-(-o*a+l)),f=g>0?-a:Math.min(Math.max(-a,-d),a),m=-g*g+f*(f+2*d)+c):f<=_?(g=0,f=Math.min(Math.max(-a,-d),a),m=f*(f+2*d)+c):(g=Math.max(0,-(o*a+l)),f=g>0?a:Math.min(Math.max(-a,-d),a),m=-g*g+f*(f+2*d)+c);else f=o>0?-a:a,g=Math.max(0,-(o*f+l)),m=-g*g+f*(f+2*d)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Za).addScaledVector(ws,f),m}intersectSphere(e,t){if(e.radius<0)return null;Cn.subVectors(e.center,this.origin);const n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,a=e.radius*e.radius;if(s>a)return null;const o=Math.sqrt(a-s),l=n-o,d=n+o;return d<0?null:l<0?this.at(d,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,o,l,d;const c=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),p>=0?(a=(e.min.y-f.y)*p,o=(e.max.y-f.y)*p):(a=(e.max.y-f.y)*p,o=(e.min.y-f.y)*p),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),g>=0?(l=(e.min.z-f.z)*g,d=(e.max.z-f.z)*g):(l=(e.max.z-f.z)*g,d=(e.min.z-f.z)*g),n>d||l>s)||((l>n||n!==n)&&(n=l),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,a){const o=this.origin,l=this.direction,d=l.x,c=l.y,p=l.z,g=e.x-o.x,f=e.y-o.y,m=e.z-o.z,_=t.x-o.x,S=t.y-o.y,u=t.z-o.z,h=n.x-o.x,y=n.y-o.y,w=n.z-o.z,M=Math.abs(d),R=Math.abs(c),A=Math.abs(p);let x,E,U,D,I,z,q,N,W,Y,G,ie;if(M>=R&&M>=A?(U=d,z=g,W=_,ie=h,d>=0?(x=c,E=p,D=f,I=m,q=S,N=u,Y=y,G=w):(x=p,E=c,D=m,I=f,q=u,N=S,Y=w,G=y)):R>=A?(U=c,z=f,W=S,ie=y,c>=0?(x=p,E=d,D=m,I=g,q=u,N=_,Y=w,G=h):(x=d,E=p,D=g,I=m,q=_,N=u,Y=h,G=w)):(U=p,z=m,W=u,ie=w,p>=0?(x=d,E=c,D=g,I=f,q=_,N=S,Y=h,G=y):(x=c,E=d,D=f,I=g,q=S,N=_,Y=y,G=h)),U===0)return null;const V=x/U,X=E/U,ne=1/U,we=D-V*z,ce=I-X*z,F=q-V*W,ee=N-X*W,se=Y-V*ie,pe=G-X*ie,ae=se*ee-pe*F,Pe=we*pe-ce*se,Ye=F*ce-ee*we;if(s){if(ae<0||Pe<0||Ye<0)return null}else if((ae<0||Pe<0||Ye<0)&&(ae>0||Pe>0||Ye>0))return null;const De=ae+Pe+Ye;if(De===0)return null;const Be=ne*(ae*z+Pe*W+Ye*ie);return(De>0?Be<0:Be>0)?null:this.at(Be/De,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Th extends ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ul=new vt,ri=new Oc,As=new pa,hl=new j,Rs=new j,Cs=new j,Ns=new j,Ja=new j,Ps=new j,fl=new j,Ds=new j;class fi extends Wt{constructor(e=new On,t=new Th){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const l=this.morphTargetInfluences;if(a&&l){Ps.set(0,0,0);for(let d=0,c=a.length;d<c;d++){const p=l[d],g=a[d];p!==0&&(Ja.fromBufferAttribute(g,e),o?Ps.addScaledVector(Ja,p):Ps.addScaledVector(Ja.sub(t),p))}t.add(Ps)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(a),ri.copy(e.ray).recast(e.near),!(As.containsPoint(ri.origin)===!1&&(ri.intersectSphere(As,hl)===null||ri.origin.distanceToSquared(hl)>Oo(e.far-e.near,2)))&&(ul.copy(a).invert(),ri.copy(e.ray).applyMatrix4(ul),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ri)))}_computeIntersections(e,t,n){let s;const a=this.geometry,o=this.material,l=a.index,d=a.attributes.position,c=a.attributes.uv,p=a.attributes.uv1,g=a.attributes.normal,f=a.groups,m=a.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){const u=f[_],h=o[u.materialIndex],y=Math.max(u.start,m.start),w=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let M=y,R=w;M<R;M+=3){const A=l.getX(M),x=l.getX(M+1),E=l.getX(M+2);s=Ls(this,h,e,n,c,p,g,A,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let u=_,h=S;u<h;u+=3){const y=l.getX(u),w=l.getX(u+1),M=l.getX(u+2);s=Ls(this,o,e,n,c,p,g,y,w,M),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){const u=f[_],h=o[u.materialIndex],y=Math.max(u.start,m.start),w=Math.min(d.count,Math.min(u.start+u.count,m.start+m.count));for(let M=y,R=w;M<R;M+=3){const A=M,x=M+1,E=M+2;s=Ls(this,h,e,n,c,p,g,A,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=u.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),S=Math.min(d.count,m.start+m.count);for(let u=_,h=S;u<h;u+=3){const y=u,w=u+1,M=u+2;s=Ls(this,o,e,n,c,p,g,y,w,M),s&&(s.faceIndex=Math.floor(u/3),t.push(s))}}}}function Ah(i,e,t,n,s,a,o,l){let d;if(e.side===jt?d=n.intersectTriangle(o,a,s,!0,l):d=n.intersectTriangle(s,a,o,e.side===di,l),d===null)return null;Ds.copy(l),Ds.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ds);return c<t.near||c>t.far?null:{distance:c,point:Ds.clone(),object:i}}function Ls(i,e,t,n,s,a,o,l,d,c){i.getVertexPosition(l,Rs),i.getVertexPosition(d,Cs),i.getVertexPosition(c,Ns);const p=Ah(i,e,t,n,Rs,Cs,Ns,fl);if(p){const g=new j;un.getBarycoord(fl,Rs,Cs,Ns,g),s&&(p.uv=un.getInterpolatedAttribute(s,l,d,c,g,new at)),a&&(p.uv1=un.getInterpolatedAttribute(a,l,d,c,g,new at)),o&&(p.normal=un.getInterpolatedAttribute(o,l,d,c,g,new j),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const f={a:l,b:d,c,normal:new j,materialIndex:0};un.getNormal(Rs,Cs,Ns,f.normal),p.face=f,p.barycoord=g}return p}class Rh extends Gt{constructor(e=null,t=1,n=1,s,a,o,l,d,c=Pt,p=Pt,g,f){super(null,o,l,d,c,p,s,a,g,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const oi=new pa,Ch=new at(.5,.5),Is=new j;class ca{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,a=new Xn,o=new Xn){this.planes=[e,t,n,s,a,o]}set(e,t,n,s,a,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(s),l[4].copy(a),l[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=hn,n=!1){const s=this.planes,a=e.elements,o=a[0],l=a[1],d=a[2],c=a[3],p=a[4],g=a[5],f=a[6],m=a[7],_=a[8],S=a[9],u=a[10],h=a[11],y=a[12],w=a[13],M=a[14],R=a[15];if(s[0].setComponents(c-o,m-p,h-_,R-y).normalize(),s[1].setComponents(c+o,m+p,h+_,R+y).normalize(),s[2].setComponents(c+l,m+g,h+S,R+w).normalize(),s[3].setComponents(c-l,m-g,h-S,R-w).normalize(),n)s[4].setComponents(d,f,u,M).normalize(),s[5].setComponents(c-d,m-f,h-u,R-M).normalize();else if(s[4].setComponents(c-d,m-f,h-u,R-M).normalize(),t===hn)s[5].setComponents(c+d,m+f,h+u,R+M).normalize();else if(t===oa)s[5].setComponents(d,f,u,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){oi.center.set(0,0,0);const t=Ch.distanceTo(e.center);return oi.radius=.7071067811865476+t,oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Is.x=s.normal.x>0?e.max.x:e.min.x,Is.y=s.normal.y>0?e.max.y:e.min.y,Is.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Is)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const pl=new vt;class go{constructor(){this.coordinateSystem=hn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const a=t[s];pl.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new ca),n[s].setFromProjectionMatrix(pl,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ca),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new go().copy(this)}}class Bc extends ls{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new st(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ml=new vt,Jr=new Oc,Us=new pa,Fs=new j;class Nh extends Wt{constructor(e=new On,t=new Bc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Us.copy(n.boundingSphere),Us.applyMatrix4(s),Us.radius+=a,e.ray.intersectsSphere(Us)===!1)return;ml.copy(s).invert(),Jr.copy(e.ray).applyMatrix4(ml);const l=a/((this.scale.x+this.scale.y+this.scale.z)/3),d=l*l,c=n.index,g=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=f,S=m;_<S;_++){const u=c.getX(_);Fs.fromBufferAttribute(g,u),gl(Fs,u,d,s,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(g.count,o.start+o.count);for(let _=f,S=m;_<S;_++)Fs.fromBufferAttribute(g,_),gl(Fs,_,d,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const l=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=a}}}}}function gl(i,e,t,n,s,a,o){const l=Jr.distanceSqToPoint(i);if(l<t){const d=new j;Jr.closestPointToPoint(i,d),d.applyMatrix4(n);const c=s.ray.origin.distanceTo(d);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(l),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class kc extends Gt{constructor(e=[],t=Oi,n,s,a,o,l,d,c,p){super(e,t,n,s,a,o,l,d,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ki extends Gt{constructor(e,t,n=Mn,s,a,o,l=Pt,d=Pt,c,p=Qn,g=1){if(p!==Qn&&p!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:g};super(f,s,a,o,l,d,p,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class zc extends ki{constructor(e,t=Mn,n=Oi,s,a,o=Pt,l=Pt,d,c=Qn){const p={width:e,height:e,depth:1},g=[p,p,p,p,p,p];super(e,e,t,n,s,a,o,l,d,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Gc extends Gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class cs extends On{constructor(e=1,t=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const l=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const d=[],c=[],p=[],g=[];let f=0,m=0;_("z","y","x",-1,-1,n,t,e,o,a,0),_("z","y","x",1,-1,n,t,-e,o,a,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,a,4),_("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(d),this.setAttribute("position",new Fn(c,3)),this.setAttribute("normal",new Fn(p,3)),this.setAttribute("uv",new Fn(g,2));function _(S,u,h,y,w,M,R,A,x,E,U){const D=M/x,I=R/E,z=M/2,q=R/2,N=A/2,W=x+1,Y=E+1;let G=0,ie=0;const V=new j;for(let X=0;X<Y;X++){const ne=X*I-q;for(let we=0;we<W;we++){const ce=we*D-z;V[S]=ce*y,V[u]=ne*w,V[h]=N,c.push(V.x,V.y,V.z),V[S]=0,V[u]=0,V[h]=A>0?1:-1,p.push(V.x,V.y,V.z),g.push(we/x),g.push(1-X/E),G+=1}}for(let X=0;X<E;X++)for(let ne=0;ne<x;ne++){const we=f+ne+W*X,ce=f+ne+W*(X+1),F=f+(ne+1)+W*(X+1),ee=f+(ne+1)+W*X;d.push(we,ce,ee),d.push(ce,F,ee),ie+=6}l.addGroup(m,ie,U),m+=ie,f+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class ma extends On{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const a=e/2,o=t/2,l=Math.floor(n),d=Math.floor(s),c=l+1,p=d+1,g=e/l,f=t/d,m=[],_=[],S=[],u=[];for(let h=0;h<p;h++){const y=h*f-o;for(let w=0;w<c;w++){const M=w*g-a;_.push(M,-y,0),S.push(0,0,1),u.push(w/l),u.push(1-h/d)}}for(let h=0;h<d;h++)for(let y=0;y<l;y++){const w=y+c*h,M=y+c*(h+1),R=y+1+c*(h+1),A=y+1+c*h;m.push(w,M,A),m.push(M,R,A)}this.setIndex(m),this.setAttribute("position",new Fn(_,3)),this.setAttribute("normal",new Fn(S,3)),this.setAttribute("uv",new Fn(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.width,e.height,e.widthSegments,e.heightSegments)}}function zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(xl(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xl(s[0])){const a=[];for(let o=0,l=s.length;o<l;o++)a[o]=s[o].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function zt(i){const e={};for(let t=0;t<i.length;t++){const n=zi(i[t]);for(const s in n)e[s]=n[s]}return e}function xl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ph(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Dh={clone:zi,merge:zt};var Lh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ih=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lh,this.fragmentShader=Ih,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=Ph(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new st().setHex(s.value);break;case"v2":this.uniforms[n].value=new at().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new _t().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Uh extends pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Fh extends ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Oh extends ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Os=new j,Bs=new Hi,pn=new j;class Vc extends Wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Os,Bs,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Os,Bs,pn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Os,Bs,pn),pn.x===1&&pn.y===1&&pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Os,Bs,pn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new j,_l=new at,vl=new at;class cn extends Vc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Zr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zr*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,_l,vl),t.subVectors(vl,_l)}setViewOffset(e,t,n,s,a,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const d=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/d,t-=o.offsetY*n/c,s*=o.width/d,n*=o.height/c}const l=this.filmOffset;l!==0&&(a+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Bh extends Vc{constructor(e=-1,t=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-e,o=n+e,l=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,l-=p*this.view.offsetY,d=l-p*this.view.height}this.projectionMatrix.makeOrthographic(a,o,l,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ri=-90,Ci=1;class Qr extends Wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(Ri,Ci,e,t);s.layers=this.layers,this.add(s);const a=new cn(Ri,Ci,e,t);a.layers=this.layers,this.add(a);const o=new cn(Ri,Ci,e,t);o.layers=this.layers,this.add(o);const l=new cn(Ri,Ci,e,t);l.layers=this.layers,this.add(l);const d=new cn(Ri,Ci,e,t);d.layers=this.layers,this.add(d);const c=new cn(Ri,Ci,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,a,o,l,d]=t;for(const c of t)this.remove(c);if(e===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,o,l,d,c,p]=this.children,g=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;e.isWebGLRenderer===!0?u=e.state.buffers.depth.getReversed():u=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,3,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=S,e.setRenderTarget(n,5,s),u&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(g,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class kh extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const Mo=class Mo{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){const a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};Mo.prototype.isMatrix2=!0;let Sl=Mo;function bl(i,e,t,n){const s=zh(n);switch(t){case wc:return i*e;case Ac:return i*e/s.components*s.byteLength;case uo:return i*e/s.components*s.byteLength;case ui:return i*e*2/s.components*s.byteLength;case ho:return i*e*2/s.components*s.byteLength;case Tc:return i*e*3/s.components*s.byteLength;case vn:return i*e*4/s.components*s.byteLength;case fo:return i*e*4/s.components*s.byteLength;case Xs:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ys:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mr:case Er:return Math.max(i,16)*Math.max(e,8)/4;case br:case yr:return Math.max(i,8)*Math.max(e,8)/2;case wr:case Tr:case Rr:case Cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ar:case ia:case Nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Lr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ir:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ur:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Or:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Br:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Hr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Vr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case jr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Wr:case Xr:case qr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yr:case Kr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case sa:case $r:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zh(i){switch(i){case nn:case bc:return{byteLength:1,components:1};case as:case Mc:case yn:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case Mn:case oo:case _n:return{byteLength:4,components:1};case yc:case Ec:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ro}}));typeof window!="undefined"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ro);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function jc(){let i=null,e=!1,t=null,n=null;function s(a,o){n=i.requestAnimationFrame(s),t(a,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function Gh(i){const e=new WeakMap;function t(l,d){const c=l.array,p=l.usage,g=c.byteLength,f=i.createBuffer();i.bindBuffer(d,f),i.bufferData(d,c,p),l.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array!="undefined"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:g}}function n(l,d,c){const p=d.array,g=d.updateRanges;if(i.bindBuffer(c,l),g.length===0)i.bufferSubData(c,0,p);else{g.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<g.length;m++){const _=g[f],S=g[m];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++f,g[f]=S)}g.length=f+1;for(let m=0,_=g.length;m<_;m++){const S=g[m];i.bufferSubData(c,S.start*p.BYTES_PER_ELEMENT,p,S.start,S.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);const d=e.get(l);d&&(i.deleteBuffer(d.buffer),e.delete(l))}function o(l,d){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const c=e.get(l);if(c===void 0)e.set(l,t(l,d));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,d),c.version=l.version}}return{get:s,remove:a,update:o}}var Hh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vh=`#ifdef USE_ALPHAHASH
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
#endif`,jh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yh=`#ifdef USE_AOMAP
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
#endif`,Kh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$h=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Zh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ef=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tf=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,ff=`vec3 transformedNormal = objectNormal;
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
#endif`,pf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_f="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,wf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Af=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cf=`#ifdef USE_GRADIENTMAP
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
}`,Nf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,If=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Uf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,zf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gf=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Vf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Wf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jf=`#if defined( USE_POINTS_UV )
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
#endif`,Qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,ap=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,Tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Ap=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,Rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Gp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`#include <common>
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
}`,Kp=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$p=`#define DISTANCE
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
}`,Zp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`uniform float scale;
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
}`,tm=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,rm=`#define MATCAP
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
}`,om=`#define MATCAP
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
}`,lm=`#define NORMAL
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
}`,cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dm=`#define PHONG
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
}`,um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,hm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,gm=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,vm=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Sm=`uniform float rotation;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Hh,alphahash_pars_fragment:Vh,alphamap_fragment:jh,alphamap_pars_fragment:Wh,alphatest_fragment:Xh,alphatest_pars_fragment:qh,aomap_fragment:Yh,aomap_pars_fragment:Kh,batching_pars_vertex:$h,batching_vertex:Zh,begin_vertex:Jh,beginnormal_vertex:Qh,bsdfs:ef,iridescence_fragment:tf,bumpmap_pars_fragment:nf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:af,clipping_planes_pars_vertex:rf,clipping_planes_vertex:of,color_fragment:lf,color_pars_fragment:cf,color_pars_vertex:df,color_vertex:uf,common:hf,defaultnormal_vertex:ff,displacementmap_pars_vertex:pf,displacementmap_vertex:mf,emissivemap_fragment:gf,emissivemap_pars_fragment:xf,colorspace_fragment:_f,colorspace_pars_fragment:vf,envmap_fragment:Sf,envmap_common_pars_fragment:bf,envmap_pars_fragment:Mf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:If,envmap_vertex:Ef,fog_vertex:wf,fog_pars_vertex:Tf,fog_fragment:Af,fog_pars_fragment:Rf,gradientmap_pars_fragment:Cf,lightmap_pars_fragment:Nf,lights_lambert_fragment:Pf,lights_lambert_pars_fragment:Df,lights_pars_begin:Lf,lights_toon_fragment:Uf,lights_toon_pars_fragment:Ff,lights_phong_fragment:Of,lights_phong_pars_fragment:Bf,lights_physical_fragment:kf,lights_physical_pars_fragment:zf,lights_fragment_begin:Gf,lights_fragment_maps:Hf,lights_fragment_end:Vf,lightprobes_pars_fragment:jf,logdepthbuf_fragment:Wf,logdepthbuf_pars_fragment:Xf,logdepthbuf_pars_vertex:qf,logdepthbuf_vertex:Yf,map_fragment:Kf,map_pars_fragment:$f,map_particle_fragment:Zf,map_particle_pars_fragment:Jf,metalnessmap_fragment:Qf,metalnessmap_pars_fragment:ep,morphinstance_vertex:tp,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:ap,normal_fragment_begin:rp,normal_fragment_maps:op,normal_pars_fragment:lp,normal_pars_vertex:cp,normal_vertex:dp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:xp,premultiplied_alpha_fragment:_p,project_vertex:vp,dithering_fragment:Sp,dithering_pars_fragment:bp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:yp,shadowmap_pars_fragment:Ep,shadowmap_pars_vertex:wp,shadowmap_vertex:Tp,shadowmask_pars_fragment:Ap,skinbase_vertex:Rp,skinning_pars_vertex:Cp,skinning_vertex:Np,skinnormal_vertex:Pp,specularmap_fragment:Dp,specularmap_pars_fragment:Lp,tonemapping_fragment:Ip,tonemapping_pars_fragment:Up,transmission_fragment:Fp,transmission_pars_fragment:Op,uv_pars_fragment:Bp,uv_pars_vertex:kp,uv_vertex:zp,worldpos_vertex:Gp,background_vert:Hp,background_frag:Vp,backgroundCube_vert:jp,backgroundCube_frag:Wp,cube_vert:Xp,cube_frag:qp,depth_vert:Yp,depth_frag:Kp,distance_vert:$p,distance_frag:Zp,equirect_vert:Jp,equirect_frag:Qp,linedashed_vert:em,linedashed_frag:tm,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:am,meshmatcap_vert:rm,meshmatcap_frag:om,meshnormal_vert:lm,meshnormal_frag:cm,meshphong_vert:dm,meshphong_frag:um,meshphysical_vert:hm,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:xm,shadow_vert:_m,shadow_frag:vm,sprite_vert:Sm,sprite_frag:bm},ye={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},xn={basic:{uniforms:zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new st(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:zt([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:zt([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:zt([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new st(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:zt([ye.points,ye.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:zt([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:zt([ye.common,ye.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:zt([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:zt([ye.sprite,ye.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:zt([ye.common,ye.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:zt([ye.lights,ye.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};xn.physical={uniforms:zt([xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const ks={r:0,b:0,g:0},Mm=new vt,Wc=new Ge;Wc.set(-1,0,0,0,1,0,0,0,1);function ym(i,e,t,n,s,a){const o=new st(0);let l=s===!0?0:1,d,c,p=null,g=0,f=null;function m(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){const M=y.backgroundBlurriness>0;w=e.get(w,M)}return w}function _(y){let w=!1;const M=m(y);M===null?u(o,l):M&&M.isColor&&(u(M,1),w=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,w){const M=m(w);M&&M.isCubeTexture?(c===void 0&&(c=new fi(new cs(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:zi(xn.backgroundCube.uniforms),vertexShader:xn.backgroundCube.vertexShader,fragmentShader:xn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Wc),c.material.toneMapped=Ze.getTransfer(M.colorSpace)!==lt,(p!==M||g!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,p=M,g=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new fi(new ma(2,2),new pi({name:"BackgroundMaterial",uniforms:zi(xn.background.uniforms),vertexShader:xn.background.vertexShader,fragmentShader:xn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Ze.getTransfer(M.colorSpace)!==lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||g!==M.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,p=M,g=M.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null))}function u(y,w){y.getRGB(ks,Hc(i)),t.buffers.color.setClear(ks.r,ks.g,ks.b,w,a)}function h(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),l=w,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,u(o,l)},render:_,addToRenderList:S,dispose:h}}function Em(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let a=s,o=!1;function l(I,z,q,N,W){let Y=!1;const G=g(I,N,q,z);a!==G&&(a=G,c(a.object)),Y=m(I,N,q,W),Y&&_(I,N,q,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,M(I,z,q,N),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function d(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function p(I){return i.deleteVertexArray(I)}function g(I,z,q,N){const W=N.wireframe===!0;let Y=n[z.id];Y===void 0&&(Y={},n[z.id]=Y);const G=I.isInstancedMesh===!0?I.id:0;let ie=Y[G];ie===void 0&&(ie={},Y[G]=ie);let V=ie[q.id];V===void 0&&(V={},ie[q.id]=V);let X=V[W];return X===void 0&&(X=f(d()),V[W]=X),X}function f(I){const z=[],q=[],N=[];for(let W=0;W<t;W++)z[W]=0,q[W]=0,N[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:q,attributeDivisors:N,object:I,attributes:{},index:null}}function m(I,z,q,N){const W=a.attributes,Y=z.attributes;let G=0;const ie=q.getAttributes();for(const V in ie)if(ie[V].location>=0){const ne=W[V];let we=Y[V];if(we===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(we=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(we=I.instanceColor)),ne===void 0||ne.attribute!==we||we&&ne.data!==we.data)return!0;G++}return a.attributesNum!==G||a.index!==N}function _(I,z,q,N){const W={},Y=z.attributes;let G=0;const ie=q.getAttributes();for(const V in ie)if(ie[V].location>=0){let ne=Y[V];ne===void 0&&(V==="instanceMatrix"&&I.instanceMatrix&&(ne=I.instanceMatrix),V==="instanceColor"&&I.instanceColor&&(ne=I.instanceColor));const we={};we.attribute=ne,ne&&ne.data&&(we.data=ne.data),W[V]=we,G++}a.attributes=W,a.attributesNum=G,a.index=N}function S(){const I=a.newAttributes;for(let z=0,q=I.length;z<q;z++)I[z]=0}function u(I){h(I,0)}function h(I,z){const q=a.newAttributes,N=a.enabledAttributes,W=a.attributeDivisors;q[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),W[I]!==z&&(i.vertexAttribDivisor(I,z),W[I]=z)}function y(){const I=a.newAttributes,z=a.enabledAttributes;for(let q=0,N=z.length;q<N;q++)z[q]!==I[q]&&(i.disableVertexAttribArray(q),z[q]=0)}function w(I,z,q,N,W,Y,G){G===!0?i.vertexAttribIPointer(I,z,q,W,Y):i.vertexAttribPointer(I,z,q,N,W,Y)}function M(I,z,q,N){S();const W=N.attributes,Y=q.getAttributes(),G=z.defaultAttributeValues;for(const ie in Y){const V=Y[ie];if(V.location>=0){let X=W[ie];if(X===void 0&&(ie==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),ie==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){const ne=X.normalized,we=X.itemSize,ce=e.get(X);if(ce===void 0)continue;const F=ce.buffer,ee=ce.type,se=ce.bytesPerElement,pe=ee===i.INT||ee===i.UNSIGNED_INT||X.gpuType===oo;if(X.isInterleavedBufferAttribute){const ae=X.data,Pe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,Ye=X.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let De=0;De<V.locationSize;De++)h(V.location+De,ae.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let De=0;De<V.locationSize;De++)u(V.location+De);i.bindBuffer(i.ARRAY_BUFFER,F);for(let De=0;De<V.locationSize;De++)w(V.location+De,we/V.locationSize,ee,ne,Pe*se,(Ye+we/V.locationSize*De)*se,pe)}else{if(X.isInstancedBufferAttribute){for(let ae=0;ae<V.locationSize;ae++)h(V.location+ae,X.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ae=0;ae<V.locationSize;ae++)u(V.location+ae);i.bindBuffer(i.ARRAY_BUFFER,F);for(let ae=0;ae<V.locationSize;ae++)w(V.location+ae,we/V.locationSize,ee,ne,we*se,we/V.locationSize*ae*se,pe)}}else if(G!==void 0){const ne=G[ie];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(V.location,ne);break;case 3:i.vertexAttrib3fv(V.location,ne);break;case 4:i.vertexAttrib4fv(V.location,ne);break;default:i.vertexAttrib1fv(V.location,ne)}}}}y()}function R(){U();for(const I in n){const z=n[I];for(const q in z){const N=z[q];for(const W in N){const Y=N[W];for(const G in Y)p(Y[G].object),delete Y[G];delete N[W]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;const z=n[I.id];for(const q in z){const N=z[q];for(const W in N){const Y=N[W];for(const G in Y)p(Y[G].object),delete Y[G];delete N[W]}}delete n[I.id]}function x(I){for(const z in n){const q=n[z];for(const N in q){const W=q[N];if(W[I.id]===void 0)continue;const Y=W[I.id];for(const G in Y)p(Y[G].object),delete Y[G];delete W[I.id]}}}function E(I){for(const z in n){const q=n[z],N=I.isInstancedMesh===!0?I.id:0,W=q[N];if(W!==void 0){for(const Y in W){const G=W[Y];for(const ie in G)p(G[ie].object),delete G[ie];delete W[Y]}delete q[N],Object.keys(q).length===0&&delete n[z]}}}function U(){D(),o=!0,a!==s&&(a=s,c(a.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:U,resetDefaultState:D,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:u,disableUnusedAttributes:y}}function wm(i,e,t){let n;function s(d){n=d}function a(d,c){i.drawArrays(n,d,c),t.update(c,n,1)}function o(d,c,p){p!==0&&(i.drawArraysInstanced(n,d,c,p),t.update(c,n,p))}function l(d,c,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,c,0,p);let f=0;for(let m=0;m<p;m++)f+=c[m];t.update(f,n,1)}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=l}function Tm(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==vn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){const E=x===yn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==nn&&x!==_n&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const p=d(c);p!==c&&(ke("WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:d,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:u,maxAttributes:h,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:A}}function Am(i){const e=this;let t=null,n=0,s=!1,a=!1;const o=new Xn,l=new Ge,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){const m=g.length!==0||f||n!==0||s;return s=f,n=g.length,m},this.beginShadows=function(){a=!0,p(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,f){t=p(g,f,0)},this.setState=function(g,f,m){const _=g.clippingPlanes,S=g.clipIntersection,u=g.clipShadows,h=i.get(g);if(!s||_===null||_.length===0||a&&!u)a?p(null):c();else{const y=a?0:n,w=y*4;let M=h.clippingState||null;d.value=M,M=p(_,f,w,m);for(let R=0;R!==w;++R)M[R]=t[R];h.clippingState=M,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(g,f,m,_){const S=g!==null?g.length:0;let u=null;if(S!==0){if(u=d.value,_!==!0||u===null){const h=m+S*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(u===null||u.length<h)&&(u=new Float32Array(h));for(let w=0,M=m;w!==S;++w,M+=4)o.copy(g[w]).applyMatrix4(y,l),o.normal.toArray(u,M),u[M+3]=o.constant}d.value=u,d.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,u}}class xo extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kc(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cs(5,5,5),a=new pi({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Ii});a.uniforms.tEquirect.value=t;const o=new fi(s,a),l=t.minFilter;return t.minFilter===$n&&(t.minFilter=Vt),new Qr(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const a=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(a)}}const Ml=256,Rm=3,Cm=20,Xc=256,qc=16,Nm=3,Pm=new j,Dm=new st;class da{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new fi(new cs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){const{size:o=256,position:l=Pm}=a,d=this._renderer;this._setSize(o);const c=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);const g=d.autoClear,f=d.autoClearColor,m=d.autoClearDepth,_=d.autoClearStencil,S=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,S===null&&(e.background=d.getClearColor(Dm));const u=new Qr(n,s,p);return u.position.copy(l),u.update(d,e),d.autoClear=g,d.autoClearColor=f,d.autoClearDepth=m,d.autoClearStencil=_,e.background=S,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=El(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ml,ih(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===ss?this._setSize(e.image.length===0?Ml:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=yl(e,!1,!1),n=Math.log2(e)-Rm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yl(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;const o=e.width>>t;e.viewport.set(0,0,o,o),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Oi||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=El()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Lm(),this._integrationMaterial=Im());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/qc);for(let o=0;o<=n;o++){const l=da.lodToRoughness(o,n);if(o>n-Nm)a.roughness.value=l,this._renderCube(e,o,this._integrationMaterial);else{const d=l>0?Math.log2(t)+.5*Math.log2(6/(Xc*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=d,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Um());const n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(a,0,n)}}function yl(i,e,t){return new xo(i,{minFilter:$n,generateMipmaps:e,type:yn,colorSpace:aa,depthBuffer:t})}function ds(i,e,t){return new pi({name:i,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:jt,blending:Ii,depthTest:!1,depthWrite:!1})}function Lm(){return ds("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xc}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Im(){return ds("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qc}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Um(){return ds("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Cm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function El(){return ds("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wl(){return ds("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Fm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?o(f):a(f)}function a(f){if(f&&f.isTexture){const m=f.mapping;if(m===Aa||m===Ra)if(e.has(f)){const _=e.get(f).texture;return l(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const S=new xo(_.height);return S.fromEquirectangularTexture(i,f),e.set(f,S),f.addEventListener("dispose",c),l(S.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const m=f.mapping,_=m===Aa||m===Ra,S=m===Oi||m===ss;if(_||S){let u=t.get(f);const h=u!==void 0?u.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return n===null&&(n=new da(i)),u=_?n.fromEquirectangular(f,u):n.fromCubemap(f,u),u.texture.pmremVersion=f.pmremVersion,t.set(f,u),u.texture;if(u!==void 0)return u.texture;{const y=f.image;return _&&y&&y.height>0||S&&y&&d(y)?(n===null&&(n=new da(i)),u=_?n.fromEquirectangular(f):n.fromCubemap(f),u.texture.pmremVersion=f.pmremVersion,t.set(f,u),f.addEventListener("dispose",p),u.texture):null}}}return f}function l(f,m){return m===Aa?f.mapping=Oi:m===Ra&&(f.mapping=ss),f}function d(f){let m=0;const _=6;for(let S=0;S<_;S++)f[S]!==void 0&&m++;return m===_}function c(f){const m=f.target;m.removeEventListener("dispose",c);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function p(f){const m=f.target;m.removeEventListener("dispose",p);const _=t.get(m);_!==void 0&&(t.delete(m),_.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function Om(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&$s("WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,e,t,n){const s={},a=new WeakMap,o=new FinalizationRegistry(_=>delete s[_]);function l(_){d(_.target)}function d(_){_.index!==null&&e.remove(_.index);for(const u in _.attributes)e.remove(_.attributes[u]);_.removeEventListener("dispose",l),delete s[_.id],o.unregister(_);const S=a.get(_);S&&(e.remove(S),a.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function c(_,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),o.register(S,S.id,S),t.memory.geometries++),S}function p(_){const S=_.attributes;for(const u in S)e.update(S[u],i.ARRAY_BUFFER)}function g(_){const S=_.index,u=_.attributes.position;let h=0;if(u===void 0)return;const y=S!==null?S.array.length:u.array.length/3-1,w=u.count>=65535?Fc:Uc,M=new w(Math.ceil(y/3)*6,1),R=M.array;if(S!==null){const x=S.array;h=S.version;for(let E=0,U=0;E<y;E+=3){const D=x[E+0],I=x[E+1],z=x[E+2];R[U++]=D,R[U++]=I,R[U++]=I,R[U++]=z,R[U++]=z,R[U++]=D}}else{h=u.version;for(let x=0,E=0;x<y;x+=3){const U=x+0,D=x+1,I=x+2;R[E++]=U,R[E++]=D,R[E++]=D,R[E++]=I,R[E++]=I,R[E++]=U}}M.version=h;const A=a.get(_);A&&e.remove(A),a.set(_,M)}function f(_){const S=a.get(_);if(S){const u=_.index;u!==null&&S.version<u.version&&g(_)}else g(_);return a.get(_)}function m(){for(const _ in s){const S=s[_].deref();S!==void 0&&d(S)}}return{get:c,update:p,getWireframeAttribute:f,dispose:m}}function km(i,e,t){let n;function s(g){n=g}let a,o;function l(g){a=g.type,o=g.bytesPerElement}function d(g,f){i.drawElements(n,f,a,g*o),t.update(f,n,1)}function c(g,f,m){m!==0&&(i.drawElementsInstanced(n,f,a,g*o,m),t.update(f,n,m))}function p(g,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,a,g,0,m);let S=0;for(let u=0;u<m;u++)S+=f[u];t.update(S,n,1)}this.setMode=s,this.setIndex=l,this.render=d,this.renderInstances=c,this.renderMultiDraw=p}function zm(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(a/3);break;case i.LINES:t.lines+=l*(a/2);break;case i.LINE_STRIP:t.lines+=l*(a-1);break;case i.LINE_LOOP:t.lines+=l*a;break;case i.POINTS:t.points+=l*a;break;default:it("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,e,t){const n=new WeakMap,s=new _t;function a(o,l,d){const c=o.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,g=p!==void 0?p.length:0;let f=n.get(l);if(f===void 0||f.count!==g){let U=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();const m=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,u=l.morphAttributes.position||[],h=l.morphAttributes.normal||[],y=l.morphAttributes.color||[];let w=0;m===!0&&(w=1),_===!0&&(w=2),S===!0&&(w=3);let M=l.attributes.position.count*w,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const A=new Float32Array(M*R*4*g),x=new Dc(A,M,R,g);x.type=_n,x.needsUpdate=!0;const E=w*4;for(let D=0;D<g;D++){const I=u[D],z=h[D],q=y[D],N=M*R*4*D;for(let W=0;W<I.count;W++){const Y=W*E;m===!0&&(s.fromBufferAttribute(I,W),A[N+Y+0]=s.x,A[N+Y+1]=s.y,A[N+Y+2]=s.z,A[N+Y+3]=0),_===!0&&(s.fromBufferAttribute(z,W),A[N+Y+4]=s.x,A[N+Y+5]=s.y,A[N+Y+6]=s.z,A[N+Y+7]=0),S===!0&&(s.fromBufferAttribute(q,W),A[N+Y+8]=s.x,A[N+Y+9]=s.y,A[N+Y+10]=s.z,A[N+Y+11]=q.itemSize===4?s.w:1)}}f={count:g,texture:x,size:new at(M,R)},n.set(l,f),l.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];const _=l.morphTargetsRelative?1:1-m;d.getUniforms().setValue(i,"morphTargetBaseInfluence",_),d.getUniforms().setValue(i,"morphTargetInfluences",c)}d.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:a}}function Hm(i,e,t,n,s){let a=new WeakMap;function o(c){const p=s.render.frame,g=c.geometry,f=e.get(c,g);if(a.get(f)!==p&&(e.update(f),a.set(f,p)),c.isInstancedMesh&&(c.hasEventListener("dispose",d)===!1&&c.addEventListener("dispose",d),a.get(c)!==p&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,p))),c.isSkinnedMesh){const m=c.skeleton;a.get(m)!==p&&(m.update(),a.set(m,p))}return f}function l(){a=new WeakMap}function d(c){const p=c.target;p.removeEventListener("dispose",d),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:o,dispose:l}}const Vm={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[vc]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function jm(i,e,t,n,s,a){const o=new bn(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let l=null,d=null,c=null;const p=new On;p.setAttribute("position",new Fn([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Fn([0,2,0,0,2,0],2));const g=new Uh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new fi(p,g),m=new Bh(-1,1,1,-1,0,1);let _=null,S=null,u=!1,h,y=null,w=[],M=!1;this.setSize=function(R,A){o.setSize(R,A),l!==null&&l.setSize(R,A),d!==null&&d.setSize(R,A);for(let x=0;x<w.length;x++){const E=w[x];E.setSize&&E.setSize(R,A)}},this.setEffects=function(R){w=R,M=w.length>0&&w[0].isRenderPass===!0;const A=o.width,x=o.height;w.length>0&&l===null&&(l=new bn(A,x,{type:yn,depthBuffer:!1,stencilBuffer:!1}),d=new bn(A,x,{type:yn,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&w.some(U=>U.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new ki(A,x),a===!0&&(c.format=Zn,c.type=Bi)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let U=0;U<w.length;U++){const D=w[U];D.setSize&&D.setSize(A,x),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(R,A){if(u||R.toneMapping===In&&w.length===0)return!1;if(y=A,A!==null){const x=A.width,E=A.height;(o.width!==x||o.height!==E)&&this.setSize(x,E)}return M===!1&&R.setRenderTarget(o),h=R.toneMapping,R.toneMapping=In,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=h,u=!0;let x=o,E=l;for(let U=0;U<w.length;U++){const D=w[U];D.enabled!==!1&&(D.render(R,E,x,A),D.needsSwap!==!1&&(x=E,E=E===l?d:l))}if(_!==R.outputColorSpace||S!==R.toneMapping){_=R.outputColorSpace,S=R.toneMapping,g.defines={},Ze.getTransfer(_)===lt&&(g.defines.SRGB_TRANSFER="");const U=Vm[S];U&&(g.defines[U]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=x.texture,R.setRenderTarget(y),R.render(f,m),y=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),p.dispose(),g.dispose()}}const Yc=new Gt,Kc=new ki(1,1),$c=new zc(1),Zc=new Dc,Jc=new uh,Qc=new kc,Tl=[],Al=[],Rl=new Float32Array(16),Cl=new Float32Array(9),Nl=new Float32Array(4);function Vi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let a=Tl[s];if(a===void 0&&(a=new Float32Array(s),Tl[s]=a),e!==0){n.toArray(a,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(a,l)}return a}function Et(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ga(i,e){let t=Al[e];t===void 0&&(t=new Int32Array(e),Al[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Et(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function Ym(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function Km(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Nl.set(n),i.uniformMatrix2fv(this.addr,!1,Nl),wt(t,n)}}function $m(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Cl.set(n),i.uniformMatrix3fv(this.addr,!1,Cl),wt(t,n)}}function Zm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Et(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(Et(t,n))return;Rl.set(n),i.uniformMatrix4fv(this.addr,!1,Rl),wt(t,n)}}function Jm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function eg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function tg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function ng(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Et(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function sg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Et(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function ag(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Et(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function xa(i){return i.version===0&&(i.compareFunction=Nc,i.needsUpdate=!0),i}function rg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=xa(Kc):a=Yc,t.setTexture2D(e||a,s)}function og(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Jc,s)}function lg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=xa($c):a=Qc,t.setTextureCube(e||a,s)}function cg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zc,s)}function dg(i){switch(i){case 5126:return Wm;case 35664:return Xm;case 35665:return qm;case 35666:return Ym;case 35674:return Km;case 35675:return $m;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return ag;case 35678:case 36198:case 36298:case 36306:case 35682:return rg;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,e){i.uniform1fv(this.addr,e)}function hg(i,e){const t=Vi(e,this.size,2);i.uniform2fv(this.addr,t)}function fg(i,e){const t=Vi(e,this.size,3);i.uniform3fv(this.addr,t)}function pg(i,e){const t=Vi(e,this.size,4);i.uniform4fv(this.addr,t)}function mg(i,e){const t=Vi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gg(i,e){const t=Vi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function xg(i,e){const t=Vi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _g(i,e){i.uniform1iv(this.addr,e)}function vg(i,e){i.uniform2iv(this.addr,e)}function Sg(i,e){i.uniform3iv(this.addr,e)}function bg(i,e){i.uniform4iv(this.addr,e)}function Mg(i,e){i.uniform1uiv(this.addr,e)}function yg(i,e){i.uniform2uiv(this.addr,e)}function Eg(i,e){i.uniform3uiv(this.addr,e)}function wg(i,e){i.uniform4uiv(this.addr,e)}function Tg(i,e,t){const n=this.cache,s=e.length,a=ga(t,s);Et(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));let o;this.type===i.SAMPLER_2D_SHADOW?o=xa(Kc):o=Yc;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||o,a[l])}function Ag(i,e,t){const n=this.cache,s=e.length,a=ga(t,s);Et(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Jc,a[o])}function Rg(i,e,t){const n=this.cache,s=e.length,a=ga(t,s);Et(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=xa($c):o=Qc;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||o,a[l])}function Cg(i,e,t){const n=this.cache,s=e.length,a=ga(t,s);Et(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Zc,a[o])}function Ng(i){switch(i){case 5126:return ug;case 35664:return hg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return xg;case 5124:case 35670:return _g;case 35667:case 35671:return vg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return Mg;case 36294:return yg;case 36295:return Eg;case 36296:return wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}class Pg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dg(t.type)}}class Dg{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ng(t.type)}}class Lg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const l=s[a];l.setValue(e,t[l.id],n)}}}const Qa=/(\w+)(\])?(\[|\.)?/g;function Pl(i,e){i.seq.push(e),i.map[e.id]=e}function Ig(i,e,t){const n=i.name,s=n.length;for(Qa.lastIndex=0;;){const a=Qa.exec(n),o=Qa.lastIndex;let l=a[1];const d=a[2]==="]",c=a[3];if(d&&(l=l|0),c===void 0||c==="["&&o+2===s){Pl(t,c===void 0?new Pg(l,i,e):new Dg(l,i,e));break}else{let g=t.map[l];g===void 0&&(g=new Lg(l),Pl(t,g)),t=g}}}class Zs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const l=e.getActiveUniform(t,o),d=e.getUniformLocation(t,l.name);Ig(l,d,this)}const s=[],a=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):a.push(o);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){const a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,o=t.length;a!==o;++a){const l=t[a],d=n[l.id];d.needsUpdate!==!1&&l.setValue(e,d.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,a=e.length;s!==a;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Dl(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Ug=37297;let Fg=0;function Og(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let o=s;o<a;o++){const l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}const Ll=new Ge;function Bg(i){Ze._getMatrix(Ll,Ze.workingColorSpace,i);const e=`mat3( ${Ll.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case ra:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Il(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";const o=/ERROR: 0:(\d+)/.exec(a);if(o){const l=parseInt(o[1]);return t.toUpperCase()+`

`+a+`

`+Og(i.getShaderSource(e),l)}else return a}function kg(i,e){const t=Bg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const zg={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[_c]:"AgX",[vc]:"Neutral",[xc]:"Custom"};function Gg(i,e){const t=zg[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zs=new j;function Hg(){Ze.getLuminanceCoefficients(zs);const i=zs.x.toFixed(4),e=zs.y.toFixed(4),t=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ji).join(`
`)}function jg(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(e,s),o=a.name;let l=1;a.type===i.FLOAT_MAT2&&(l=2),a.type===i.FLOAT_MAT3&&(l=3),a.type===i.FLOAT_MAT4&&(l=4),t[o]={type:a.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function Ji(i){return i!==""}function Ul(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function eo(i){return i.replace(Xg,qg)}function qg(i,e){const t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return eo(t)}const Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ol(i){return i.replace(Yg,Kg)}function Kg(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Bl(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const $g={[Ws]:"SHADOWMAP_TYPE_PCF",[Zi]:"SHADOWMAP_TYPE_VSM"};function Zg(i){return $g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Jg={[ss]:"ENVMAP_MODE_REFRACTION"};function Qg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Jg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ex={[hc]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function tx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ex[i.combine]||"ENVMAP_BLENDING_NONE"}function nx(i,e,t,n){const s=i.getContext(),a=t.defines;let o=t.vertexShader,l=t.fragmentShader;const d=Zg(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Qg(t),g=tx(t),f=Vg(t),m=jg(a),_=s.createProgram();let S,u,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ji).join(`
`),S.length>0&&(S+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ji).join(`
`),u.length>0&&(u+=`
`)):(S=[Bl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ji).join(`
`),u=[Bl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==In?"#define TONE_MAPPING":"",t.toneMapping!==In?Xe.tonemapping_pars_fragment:"",t.toneMapping!==In?Gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,kg("linearToOutputTexel",t.outputColorSpace),Hg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ji).join(`
`)),o=eo(o),o=Ul(o,t),o=Fl(o,t),l=eo(l),l=Ul(l,t),l=Fl(l,t),o=Ol(o),l=Ol(l),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,S=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,u=["#define varying in",t.glslVersion===Zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const y=h+S+o,w=h+u+l,M=Dl(s,s.VERTEX_SHADER,y),R=Dl(s,s.FRAGMENT_SHADER,w);s.attachShader(_,M),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(D){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(M)||"",q=s.getShaderInfoLog(R)||"",N=I.trim(),W=z.trim(),Y=q.trim();let G=!0,ie=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,M,R);else{const V=Il(s,M,"vertex"),X=Il(s,R,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+V+`
`+X)}else N!==""?ke("WebGLProgram: Program Info Log:",N):(W===""||Y==="")&&(ie=!1);ie&&(D.diagnostics={runnable:G,programLog:N,vertexShader:{log:W,prefix:S},fragmentShader:{log:Y,prefix:u}})}s.deleteShader(M),s.deleteShader(R),x=new Zs(s,_),E=Wg(s,_)}let x;this.getUniforms=function(){return x===void 0&&A(this),x};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(_,Ug)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Fg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=R,this}let ix=0;class sx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new ax(e),t.set(e,n)),n}}class ax{constructor(e){this.id=ix++,this.code=e,this.usedTimes=0}}function rx(i){return i===ui||i===ia||i===sa}function ox(i,e,t,n,s,a){const o=new Lc,l=new sx,d=new Set,c=[],p=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return d.add(x),x===0?"uv":`uv${x}`}function _(x,E,U,D,I,z){const q=D.fog,N=I.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?D.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,G=e.get(x.envMap||W,Y),ie=f[x.type];let V=n.precision;x.precision!==null&&(V=n.getMaxPrecision(x.precision),V!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",V,"instead."));const X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ne=X!==void 0?X.length:0;let we=0;N.morphAttributes.position!==void 0&&(we=1),N.morphAttributes.normal!==void 0&&(we=2),N.morphAttributes.color!==void 0&&(we=3);let ce,F,ee,se;if(ie){const Me=xn[ie];ce=Me.vertexShader,F=Me.fragmentShader}else{ce=x.vertexShader,F=x.fragmentShader;const Me=l.getVertexShaderStage(x),ot=l.getFragmentShaderStage(x);l.update(x,Me,ot),ee=Me.id,se=ot.id}const pe=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),Pe=I.isInstancedMesh===!0,Ye=I.isBatchedMesh===!0,De=!!x.map,Be=!!x.matcap,te=!!G,be=te&&G.isPMREMTexture===!0,je=!!x.aoMap,rt=!!x.lightMap,mt=!!x.bumpMap&&x.wireframe===!1,tt=!!x.normalMap,Dt=!!x.displacementMap,ht=!!x.emissiveMap,xt=!!x.metalnessMap,Kt=!!x.roughnessMap,$t=x.anisotropy>0,L=x.clearcoat>0,Zt=x.diffuseRoughness>0,ft=x.dispersion>0,pt=x.retroreflectivity>0,Se=x.iridescence>0,Mt=x.sheen>0,Oe=x.transmission>0,ze=$t&&!!x.anisotropyMap,T=L&&!!x.clearcoatMap,v=L&&!!x.clearcoatNormalMap,B=L&&!!x.clearcoatRoughnessMap,oe=Zt&&!!x.diffuseRoughnessMap,Q=Se&&!!x.iridescenceMap,he=Se&&!!x.iridescenceThicknessMap,_e=Mt&&!!x.sheenColorMap,$=Mt&&!!x.sheenRoughnessMap,Z=!!x.specularMap,me=!!x.specularColorMap,C=!!x.specularIntensityMap,J=Oe&&!!x.transmissionMap,K=Oe&&!!x.thicknessMap,ge=!!x.gradientMap,de=!!x.alphaMap,fe=x.alphaTest>0,Le=!!x.alphaHash,We=!!x.extensions;let le=In;x.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(le=i.toneMapping);const Ue=be?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,Ve={shaderID:ie,shaderType:x.type,shaderName:x.name,vertexShader:ce,fragmentShader:F,defines:x.defines,customVertexShaderID:ee,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:V,batching:Ye,batchingColor:Ye&&I._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&I.instanceColor!==null,instancingMorph:Pe&&I.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:De,matcap:Be,envMap:te,envMapMode:te&&G.mapping,envMapPMREM:be,envMapMaxLod:be?Ue.length-1:null,envMapSize:be?Ue[0].width:null,aoMap:je,lightMap:rt,bumpMap:mt,normalMap:tt,displacementMap:Dt,emissiveMap:ht,normalMapObjectSpace:tt&&x.normalMapType===ju,normalMapTangentSpace:tt&&x.normalMapType===$o,packedNormalMap:tt&&x.normalMapType===$o&&rx(x.normalMap.format),metalnessMap:xt,roughnessMap:Kt,anisotropy:$t,anisotropyMap:ze,clearcoat:L,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:Zt,diffuseRoughnessMap:oe,dispersion:ft,retroreflection:pt,iridescence:Se,iridescenceMap:Q,iridescenceThicknessMap:he,sheen:Mt,sheenColorMap:_e,sheenRoughnessMap:$,specularMap:Z,specularColorMap:me,specularIntensityMap:C,transmission:Oe,transmissionMap:J,thicknessMap:K,gradientMap:ge,opaque:x.transparent===!1&&x.blending===ts&&x.alphaToCoverage===!1,alphaMap:de,alphaTest:fe,alphaHash:Le,combine:x.combine,mapUv:De&&m(x.map.channel),aoMapUv:je&&m(x.aoMap.channel),lightMapUv:rt&&m(x.lightMap.channel),bumpMapUv:mt&&m(x.bumpMap.channel),normalMapUv:tt&&m(x.normalMap.channel),displacementMapUv:Dt&&m(x.displacementMap.channel),emissiveMapUv:ht&&m(x.emissiveMap.channel),metalnessMapUv:xt&&m(x.metalnessMap.channel),roughnessMapUv:Kt&&m(x.roughnessMap.channel),anisotropyMapUv:ze&&m(x.anisotropyMap.channel),clearcoatMapUv:T&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&m(x.sheenRoughnessMap.channel),specularMapUv:Z&&m(x.specularMap.channel),specularColorMapUv:me&&m(x.specularColorMap.channel),specularIntensityMapUv:C&&m(x.specularIntensityMap.channel),transmissionMapUv:J&&m(x.transmissionMap.channel),thicknessMapUv:K&&m(x.thicknessMap.channel),alphaMapUv:de&&m(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(tt||$t),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(De||de),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&tt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ae,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:we,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:z.filter(Me=>Me.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:De&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===lt,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===lt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Dn,flipSided:x.side===jt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:We&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&x.extensions.multiDraw===!0||Ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ve.vertexUv1s=d.has(1),Ve.vertexUv2s=d.has(2),Ve.vertexUv3s=d.has(3),d.clear(),Ve}function S(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)E.push(U),E.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(u(E,x),h(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function u(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function h(x,E){o.disableAll(),E.instancing&&o.enable(0),E.instancingColor&&o.enable(1),E.instancingMorph&&o.enable(2),E.matcap&&o.enable(3),E.envMap&&o.enable(4),E.normalMapObjectSpace&&o.enable(5),E.normalMapTangentSpace&&o.enable(6),E.clearcoat&&o.enable(7),E.iridescence&&o.enable(8),E.alphaTest&&o.enable(9),E.vertexColors&&o.enable(10),E.vertexAlphas&&o.enable(11),E.vertexUv1s&&o.enable(12),E.vertexUv2s&&o.enable(13),E.vertexUv3s&&o.enable(14),E.vertexTangents&&o.enable(15),E.anisotropy&&o.enable(16),E.alphaHash&&o.enable(17),E.batching&&o.enable(18),E.dispersion&&o.enable(19),E.retroreflection&&o.enable(24),E.diffuseRoughness&&o.enable(25),E.batchingColor&&o.enable(20),E.gradientMap&&o.enable(21),E.packedNormalMap&&o.enable(22),E.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reversedDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),E.numLightProbeGrids>0&&o.enable(22),E.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){const E=f[x.type];let U;if(E){const D=xn[E];U=Dh.clone(D.uniforms)}else U=x.uniforms;return U}function w(x,E){let U=p.get(E);return U!==void 0?++U.usedTimes:(U=new nx(i,E,x,s),c.push(U),p.set(E,U)),U}function M(x){if(--x.usedTimes===0){const E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),p.delete(x.cacheKey),x.destroy()}}function R(x){l.remove(x)}function A(){l.dispose()}return{getParameters:_,getProgramCacheKey:S,getUniforms:y,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function lx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,d){i.get(o)[l]=d}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function cx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function zl(){const i=[];let e=0;const t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function l(f,m,_,S,u,h){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:m,material:_,materialVariant:o(f),groupOrder:S,renderOrder:f.renderOrder,z:u,group:h},i[e]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=_,y.materialVariant=o(f),y.groupOrder=S,y.renderOrder=f.renderOrder,y.z=u,y.group=h),e++,y}function d(f,m,_,S,u,h,y){y.reversedDepth===!0&&(u=-u);const w=l(f,m,_,S,u,h);_.transmission>0?n.push(w):_.transparent===!0?s.push(w):t.push(w)}function c(f,m,_,S,u,h){const y=l(f,m,_,S,u,h);_.transmission>0?n.unshift(y):_.transparent===!0?s.unshift(y):t.unshift(y)}function p(f,m){t.length>1&&t.sort(f||cx),n.length>1&&n.sort(m||kl),s.length>1&&s.sort(m||kl)}function g(){for(let f=e,m=i.length;f<m;f++){const _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:d,unshift:c,finish:g,sort:p}}function dx(){let i=new WeakMap;function e(n,s){const a=i.get(n);let o;return a===void 0?(o=new zl,i.set(n,[o])):s>=a.length?(o=new zl,a.push(o)):o=a[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ux(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new st};break;case"SpotLight":t={position:new j,direction:new j,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function hx(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let fx=0;function px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mx(i){const e=new ux,t=hx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new j);const s=new j,a=new vt,o=new vt;function l(c){let p=0,g=0,f=0;for(let z=0;z<9;z++)n.probe[z].set(0,0,0);let m=0,_=0,S=0,u=0,h=0,y=0,w=0,M=0,R=0,A=0,x=0,E=0,U=0,D=0;c.sort(px);for(let z=0,q=c.length;z<q;z++){const N=c[z],W=N.color,Y=N.intensity,G=N.distance;let ie=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ui?ie=N.shadow.map.texture:ie=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)p+=W.r*Y,g+=W.g*Y,f+=W.b*Y;else if(N.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(N.sh.coefficients[V],Y);D++}else if(N.isSunLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const X=N.shadow,ne=t.get(N);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=ne,n.sunShadowMap[_]=ie;const we=X.getViewportCount();for(let ce=0;ce<we;ce++)n.sunShadowMatrix[S+ce]=X.getMatrix(ce),n.sunShadowCascade[S+ce]=X._cascadeData[ce];S+=we,_++}n.sun[m]=V,m++}else if(N.isDirectionalLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const X=N.shadow,ne=t.get(N);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,n.directionalShadow[u]=ne,n.directionalShadowMap[u]=ie,n.directionalShadowMatrix[u]=N.shadow.matrix,R++}n.directional[u]=V,u++}else if(N.isSpotLight){const V=e.get(N);V.position.setFromMatrixPosition(N.matrixWorld),V.color.copy(W).multiplyScalar(Y),V.distance=G,V.coneCos=Math.cos(N.angle),V.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),V.decay=N.decay,n.spot[y]=V;const X=N.shadow;if(N.map&&(n.spotLightMap[E]=N.map,E++,X.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[y]=X.matrix,N.castShadow){const ne=t.get(N);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,n.spotShadow[y]=ne,n.spotShadowMap[y]=ie,x++}y++}else if(N.isRectAreaLight){const V=e.get(N);V.color.copy(W).multiplyScalar(Y),V.halfWidth.set(N.width*.5,0,0),V.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=V,w++}else if(N.isPointLight){const V=e.get(N);if(V.color.copy(N.color).multiplyScalar(N.intensity),V.distance=N.distance,V.decay=N.decay,N.castShadow){const X=N.shadow,ne=t.get(N);ne.shadowIntensity=X.intensity,ne.shadowBias=X.bias,ne.shadowNormalBias=X.normalBias,ne.shadowRadius=X.radius,ne.shadowMapSize=X.mapSize,ne.shadowCameraNear=X.camera.near,ne.shadowCameraFar=X.camera.far,n.pointShadow[h]=ne,n.pointShadowMap[h]=ie,n.pointShadowMatrix[h]=N.shadow.matrix,A++}n.point[h]=V,h++}else if(N.isHemisphereLight){const V=e.get(N);V.skyColor.copy(N.color).multiplyScalar(Y),V.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[M]=V,M++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=f;const I=n.hash;(I.sunLength!==m||I.directionalLength!==u||I.pointLength!==h||I.spotLength!==y||I.rectAreaLength!==w||I.hemiLength!==M||I.numSunShadows!==_||I.numDirectionalShadows!==R||I.numPointShadows!==A||I.numSpotShadows!==x||I.numSpotMaps!==E||I.numLightProbes!==D)&&(n.sun.length=m,n.directional.length=u,n.spot.length=y,n.rectArea.length=w,n.point.length=h,n.hemi.length=M,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-U,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=D,I.sunLength=m,I.directionalLength=u,I.pointLength=h,I.spotLength=y,I.rectAreaLength=w,I.hemiLength=M,I.numSunShadows=_,I.numDirectionalShadows=R,I.numPointShadows=A,I.numSpotShadows=x,I.numSpotMaps=E,I.numLightProbes=D,n.version=fx++)}function d(c,p){let g=0,f=0,m=0,_=0,S=0,u=0;const h=p.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){const M=c[y];if(M.isSunLight){const R=n.sun[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(h),g++}else if(M.isDirectionalLight){const R=n.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),f++}else if(M.isSpotLight){const R=n.spot[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(h),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(h),_++}else if(M.isRectAreaLight){const R=n.rectArea[S];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(h),o.identity(),a.copy(M.matrixWorld),a.premultiply(h),o.extractRotation(a),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),S++}else if(M.isPointLight){const R=n.point[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(h),m++}else if(M.isHemisphereLight){const R=n.hemi[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(h),u++}}}return{setup:l,setupView:d,state:n}}function Gl(i){const e=new mx(i),t=[],n=[],s=[];function a(g){p.camera=g,t.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function l(g){n.push(g)}function d(){e.setup(t),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function c(g){e.setupView(t,g)}const p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:p,setupLights:d,setupLightsView:c,pushLight:o,pushShadow:l}}function gx(i){let e=new WeakMap;function t(s,a=0){const o=e.get(s);let l;return o===void 0?(l=new Gl(i),e.set(s,[l])):a>=o.length?(l=new Gl(i),o.push(l)):l=o[a],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_x=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vx=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],Sx=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Hl=new vt,$i=new j,er=new j;function bx(i,e,t){let n=new ca;const s=new at,a=new at,o=new _t,l=new Fh,d=new Oh,c={},p=t.maxTextureSize,g={[di]:jt,[jt]:di,[Dn]:Dn},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:xx,fragmentShader:_x}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new On;_.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new fi(_,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ws;let h=this.type;this.render=function(A,x,E){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||A.length===0)return;this.type===bu&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ws);const U=i.getRenderTarget(),D=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ii),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const q=h!==this.type;q&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(W=>W.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,W=A.length;N<W;N++){const Y=A[N],G=Y.shadow;if(G===void 0){ke("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ie=G.getFrameExtents();s.multiply(ie),a.copy(G.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(a.x=Math.floor(p/ie.x),s.x=a.x*ie.x,G.mapSize.x=a.x),s.y>p&&(a.y=Math.floor(p/ie.y),s.y=a.y*ie.y,G.mapSize.y=a.y));const V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Zi){if(Y.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new bn(s.x,s.y,{format:ui,type:yn,minFilter:Vt,magFilter:Vt,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new ki(s.x,s.y,_n),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=Qn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pt,G.map.depthTexture.magFilter=Pt}else Y.isPointLight?(G.map=new xo(s.x),G.map.depthTexture=new zc(s.x,Mn)):(G.map=new bn(s.x,s.y),G.map.depthTexture=new ki(s.x,s.y,Mn)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=Qn,this.type===Ws?(G.map.depthTexture.compareFunction=V?Cc:Rc,G.map.depthTexture.minFilter=Vt,G.map.depthTexture.magFilter=Vt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Pt,G.map.depthTexture.magFilter=Pt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const X=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,E);const ne=G.camera.layers.mask&4294967294?G.camera.layers:E.layers;for(let we=0;we<X;we++){const ce=G.getCamera(we);if(Y.isPointLight){const F=G.camera,ee=G.matrix,se=Y.distance||F.far;se!==F.far&&(F.far=se,F.updateProjectionMatrix()),$i.setFromMatrixPosition(Y.matrixWorld),F.position.copy($i),er.copy(F.position),er.add(vx[we]),F.up.copy(Sx[we]),F.lookAt(er),F.updateMatrixWorld(),ee.makeTranslation(-$i.x,-$i.y,-$i.z),Hl.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Hl,F.coordinateSystem,F.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,we),i.clear();else{we===0&&(i.setRenderTarget(G.map),i.clear());const F=G.getViewport(we);o.set(a.x*F.x,a.y*F.y,a.x*F.z,a.y*F.w),z.viewport(o)}n=G.getFrustum(we),M(x,E,ce,Y,ne,this.type)}G.isPointLightShadow!==!0&&this.type===Zi&&y(G,E),G.needsUpdate=!1}h=this.type,u.needsUpdate=!1,i.setRenderTarget(U,D,I)};function y(A,x){const E=e.update(S);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null?A.mapPass=new bn(s.x,s.y,{format:ui,type:yn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(x,null,E,f,S,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value.set(A.map.width,A.map.height),m.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(x,null,E,m,S,null)}function w(A,x,E,U){let D=null;const I=E.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)D=I;else if(D=E.isPointLight===!0?d:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const z=D.uuid,q=x.uuid;let N=c[z];N===void 0&&(N={},c[z]=N);let W=N[q];W===void 0&&(W=D.clone(),N[q]=W,x.addEventListener("dispose",R)),D=W}if(D.visible=x.visible,D.wireframe=x.wireframe,U===Zi?D.side=x.shadowSide!==null?x.shadowSide:x.side:D.side=x.shadowSide!==null?x.shadowSide:g[x.side],D.alphaMap=x.alphaMap,D.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,D.map=x.map,D.clipShadows=x.clipShadows,D.clippingPlanes=x.clippingPlanes,D.clipIntersection=x.clipIntersection,D.displacementMap=x.displacementMap,D.displacementScale=x.displacementScale,D.displacementBias=x.displacementBias,D.wireframeLinewidth=x.wireframeLinewidth,D.linewidth=x.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0){const z=i.properties.get(D);z.light=E}return D}function M(A,x,E,U,D,I){if(A.visible===!1)return;if(A.layers.test(D)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Zi)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,A.matrixWorld);const N=e.update(A),W=A.material;if(Array.isArray(W)){const Y=N.groups;for(let G=0,ie=Y.length;G<ie;G++){const V=Y[G],X=W[V.materialIndex];if(X&&X.visible){const ne=w(A,X,U,I);A.onBeforeShadow(i,A,x,E,N,ne,V),i.renderBufferDirect(E,null,N,ne,A,V),A.onAfterShadow(i,A,x,E,N,ne,V)}}}else if(W.visible){const Y=w(A,W,U,I);A.onBeforeShadow(i,A,x,E,N,Y,null),i.renderBufferDirect(E,null,N,Y,A,null),A.onAfterShadow(i,A,x,E,N,Y,null)}}const q=A.children;for(let N=0,W=q.length;N<W;N++)M(q[N],x,E,U,D,I)}function R(A){A.target.removeEventListener("dispose",R);for(const E in c){const U=c[E],D=A.target.uuid;D in U&&(U[D].dispose(),delete U[D])}}}function Mx(i,e){function t(){let C=!1;const J=new _t;let K=null;const ge=new _t(0,0,0,0);return{setMask:function(de){K!==de&&!C&&(i.colorMask(de,de,de,de),K=de)},setLocked:function(de){C=de},setClear:function(de,fe,Le,We,le){le===!0&&(de*=We,fe*=We,Le*=We),J.set(de,fe,Le,We),ge.equals(J)===!1&&(i.clearColor(de,fe,Le,We),ge.copy(J))},reset:function(){C=!1,K=null,ge.set(-1,0,0,0)}}}function n(){let C=!1,J=!1,K=null,ge=null,de=null;return{setReversed:function(fe){if(J!==fe){const Le=e.get("EXT_clip_control");fe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),J=fe;const We=de;de=null,this.setClear(We)}},getReversed:function(){return J},setTest:function(fe){fe?ae(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(fe){K!==fe&&!C&&(i.depthMask(fe),K=fe)},setFunc:function(fe){if(J&&(fe=th[fe]),ge!==fe){switch(fe){case hr:i.depthFunc(i.NEVER);break;case fr:i.depthFunc(i.ALWAYS);break;case pr:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case mr:i.depthFunc(i.EQUAL);break;case gr:i.depthFunc(i.GEQUAL);break;case xr:i.depthFunc(i.GREATER);break;case _r:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=fe}},setLocked:function(fe){C=fe},setClear:function(fe){de!==fe&&(de=fe,J&&(fe=1-fe),i.clearDepth(fe))},reset:function(){C=!1,K=null,ge=null,de=null,J=!1}}}function s(){let C=!1,J=null,K=null,ge=null,de=null,fe=null,Le=null,We=null,le=null;return{setTest:function(Ue){C||(Ue?ae(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(Ue){J!==Ue&&!C&&(i.stencilMask(Ue),J=Ue)},setFunc:function(Ue,Ve,Me){(K!==Ue||ge!==Ve||de!==Me)&&(i.stencilFunc(Ue,Ve,Me),K=Ue,ge=Ve,de=Me)},setOp:function(Ue,Ve,Me){(fe!==Ue||Le!==Ve||We!==Me)&&(i.stencilOp(Ue,Ve,Me),fe=Ue,Le=Ve,We=Me)},setLocked:function(Ue){C=Ue},setClear:function(Ue){le!==Ue&&(i.clearStencil(Ue),le=Ue)},reset:function(){C=!1,J=null,K=null,ge=null,de=null,fe=null,Le=null,We=null,le=null}}}const a=new t,o=new n,l=new s;let d={};const c=new WeakMap;let p={},g={},f={},m=new WeakMap,_=[],S=null,u=!1,h=null,y=null,w=null,M=null,R=null,A=null,x=null,E=new st(0,0,0),U=0,D=!1,I=null,z=null,q=null,N=null,W=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ie=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=ie>=1):V.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=ie>=2);let X=null,ne={};const we=i.getParameter(i.SCISSOR_BOX),ce=i.getParameter(i.VIEWPORT),F=new _t().fromArray(we),ee=new _t().fromArray(ce);function se(C,J,K,ge){const de=new Uint8Array(4),fe=i.createTexture();i.bindTexture(C,fe),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<K;Le++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(J+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return fe}const pe={};pe[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),l.setClear(0),ae(i.DEPTH_TEST),o.setFunc(is),mt(!1),tt(Xo),ae(i.CULL_FACE),je(Ii);function ae(C){p[C]!==!0&&(i.enable(C),p[C]=!0)}function Pe(C){p[C]!==!1&&(i.disable(C),p[C]=!1)}function Ye(C,J){return f[C]!==J?(i.bindFramebuffer(C,J),f[C]=J,C===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=J),C===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=J),!0):!1}function De(C,J){let K=_,ge=!1;if(C){K=m.get(J),K===void 0&&(K=[],m.set(J,K));const de=C.textures;if(K.length!==de.length||K[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Le=de.length;fe<Le;fe++)K[fe]=i.COLOR_ATTACHMENT0+fe;K.length=de.length,ge=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ge=!0);ge&&i.drawBuffers(K)}function Be(C){return S!==C?(i.useProgram(C),S=C,!0):!1}const te={[Di]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[Eu]:i.FUNC_REVERSE_SUBTRACT};te[wu]=i.MIN,te[Tu]=i.MAX;const be={[Au]:i.ZERO,[Ru]:i.ONE,[Cu]:i.SRC_COLOR,[dc]:i.SRC_ALPHA,[Uu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[Iu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[Fu]:i.CONSTANT_COLOR,[Ou]:i.ONE_MINUS_CONSTANT_COLOR,[Bu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function je(C,J,K,ge,de,fe,Le,We,le,Ue){if(C===Ii){u===!0&&(Pe(i.BLEND),u=!1);return}if(u===!1&&(ae(i.BLEND),u=!0),C!==Mu){if(C!==h||Ue!==D){if((y!==Di||R!==Di)&&(i.blendEquation(i.FUNC_ADD),y=Di,R=Di),Ue)switch(C){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFunc(i.ONE,i.ONE);break;case Yo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ko:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:it("WebGLState: Invalid blending: ",C);break}else switch(C){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yo:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ko:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",C);break}w=null,M=null,A=null,x=null,E.set(0,0,0),U=0,h=C,D=Ue}return}de=de||J,fe=fe||K,Le=Le||ge,(J!==y||de!==R)&&(i.blendEquationSeparate(te[J],te[de]),y=J,R=de),(K!==w||ge!==M||fe!==A||Le!==x)&&(i.blendFuncSeparate(be[K],be[ge],be[fe],be[Le]),w=K,M=ge,A=fe,x=Le),(We.equals(E)===!1||le!==U)&&(i.blendColor(We.r,We.g,We.b,le),E.copy(We),U=le),h=C,D=!1}function rt(C,J){C.side===Dn?Pe(i.CULL_FACE):ae(i.CULL_FACE);let K=C.side===jt;J&&(K=!K),mt(K),C.blending===ts&&C.transparent===!1?je(Ii):je(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),a.setMask(C.colorWrite);const ge=C.stencilWrite;l.setTest(ge),ge&&(l.setMask(C.stencilWriteMask),l.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),l.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),ht(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(C){I!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),I=C)}function tt(C){C!==vu?(ae(i.CULL_FACE),C!==z&&(C===Xo?i.cullFace(i.BACK):C===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),z=C}function Dt(C){C!==q&&(G&&i.lineWidth(C),q=C)}function ht(C,J,K){C?(ae(i.POLYGON_OFFSET_FILL),(N!==J||W!==K)&&(N=J,W=K,o.getReversed()&&(J=-J,K=-K),i.polygonOffset(J,K))):Pe(i.POLYGON_OFFSET_FILL)}function xt(C){C?ae(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function Kt(C){C===void 0&&(C=i.TEXTURE0+Y-1),X!==C&&(i.activeTexture(C),X=C)}function $t(C,J,K){K===void 0&&(X===null?K=i.TEXTURE0+Y-1:K=X);let ge=ne[K];ge===void 0&&(ge={type:void 0,texture:void 0},ne[K]=ge),(ge.type!==C||ge.texture!==J)&&(X!==K&&(i.activeTexture(K),X=K),i.bindTexture(C,J||pe[C]),ge.type=C,ge.texture=J)}function L(){const C=ne[X];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(C){it("WebGLState:",C)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(C){it("WebGLState:",C)}}function pt(){try{i.texSubImage2D(...arguments)}catch(C){it("WebGLState:",C)}}function Se(){try{i.texSubImage3D(...arguments)}catch(C){it("WebGLState:",C)}}function Mt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){it("WebGLState:",C)}}function Oe(){try{i.compressedTexSubImage3D(...arguments)}catch(C){it("WebGLState:",C)}}function ze(){try{i.texStorage2D(...arguments)}catch(C){it("WebGLState:",C)}}function T(){try{i.texStorage3D(...arguments)}catch(C){it("WebGLState:",C)}}function v(){try{i.texImage2D(...arguments)}catch(C){it("WebGLState:",C)}}function B(){try{i.texImage3D(...arguments)}catch(C){it("WebGLState:",C)}}function oe(C){return g[C]!==void 0?g[C]:i.getParameter(C)}function Q(C,J){g[C]!==J&&(i.pixelStorei(C,J),g[C]=J)}function he(C){F.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),F.copy(C))}function _e(C){ee.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ee.copy(C))}function $(C,J){let K=c.get(J);K===void 0&&(K=new WeakMap,c.set(J,K));let ge=K.get(C);ge===void 0&&(ge=i.getUniformBlockIndex(J,C.name),i.uniformBlockBinding(J,ge,ge),K.set(C,ge))}function Z(C,J,K){const de=c.get(J).get(C);d[de]!==K&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,K),d[de]=K)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},g={},X=null,ne={},f={},d={},m=new WeakMap,_=[],S=null,u=!1,h=null,y=null,w=null,M=null,R=null,A=null,x=null,E=new st(0,0,0),U=0,D=!1,I=null,z=null,q=null,N=null,W=null,F.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),l.reset()}return{buffers:{color:a,depth:o,stencil:l},enable:ae,disable:Pe,bindFramebuffer:Ye,drawBuffers:De,useProgram:Be,setBlending:je,setMaterial:rt,setFlipSided:mt,setCullFace:tt,setLineWidth:Dt,setPolygonOffset:ht,setScissorTest:xt,activeTexture:Kt,bindTexture:$t,unbindTexture:L,compressedTexImage2D:Zt,compressedTexImage3D:ft,texImage2D:v,texImage3D:B,pixelStorei:Q,getParameter:oe,updateUBOMapping:$,uniformBlockBinding:Z,texStorage2D:ze,texStorage3D:T,texSubImage2D:pt,texSubImage3D:Se,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Oe,scissor:he,viewport:_e,reset:me}}function yx(i,e,t,n,s,a,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,p=new WeakMap,g=new Set;let f;const m=new WeakMap,_=new Set,S=new FinalizationRegistry(T=>_.delete(T));let u=!1;try{u=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(T){}function h(T,v){return u?new OffscreenCanvas(T,v):la("canvas")}function y(T,v,B){let oe=1;const Q=ze(T);if((Q.width>B||Q.height>B)&&(oe=B/Math.max(Q.width,Q.height)),oe<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){const he=Math.floor(oe*Q.width),_e=Math.floor(oe*Q.height);f===void 0&&(f=h(he,_e));const $=v?h(he,_e):f;return $.width=he,$.height=_e,$.getContext("2d").drawImage(T,0,0,he,_e),ke("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+he+"x"+_e+")."),$}else return"data"in T&&ke("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function w(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(T,v,B,oe,Q,he=!1){if(T!==null){if(i[T]!==void 0)return i[T];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let _e;oe&&(_e=e.get("EXT_texture_norm16"),_e||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=v;if(v===i.RED&&(B===i.FLOAT&&($=i.R32F),B===i.HALF_FLOAT&&($=i.R16F),B===i.UNSIGNED_BYTE&&($=i.R8),B===i.UNSIGNED_SHORT&&_e&&($=_e.R16_EXT),B===i.SHORT&&_e&&($=_e.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.R8UI),B===i.UNSIGNED_SHORT&&($=i.R16UI),B===i.UNSIGNED_INT&&($=i.R32UI),B===i.BYTE&&($=i.R8I),B===i.SHORT&&($=i.R16I),B===i.INT&&($=i.R32I)),v===i.RG&&(B===i.FLOAT&&($=i.RG32F),B===i.HALF_FLOAT&&($=i.RG16F),B===i.UNSIGNED_BYTE&&($=i.RG8),B===i.UNSIGNED_SHORT&&_e&&($=_e.RG16_EXT),B===i.SHORT&&_e&&($=_e.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RG8UI),B===i.UNSIGNED_SHORT&&($=i.RG16UI),B===i.UNSIGNED_INT&&($=i.RG32UI),B===i.BYTE&&($=i.RG8I),B===i.SHORT&&($=i.RG16I),B===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGB8UI),B===i.UNSIGNED_SHORT&&($=i.RGB16UI),B===i.UNSIGNED_INT&&($=i.RGB32UI),B===i.BYTE&&($=i.RGB8I),B===i.SHORT&&($=i.RGB16I),B===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&($=i.RGBA8UI),B===i.UNSIGNED_SHORT&&($=i.RGBA16UI),B===i.UNSIGNED_INT&&($=i.RGBA32UI),B===i.BYTE&&($=i.RGBA8I),B===i.SHORT&&($=i.RGBA16I),B===i.INT&&($=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&_e&&($=_e.RGB16_EXT),B===i.SHORT&&_e&&($=_e.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),v===i.RGBA){const Z=he?ra:Ze.getTransfer(Q);B===i.FLOAT&&($=i.RGBA32F),B===i.HALF_FLOAT&&($=i.RGBA16F),B===i.UNSIGNED_BYTE&&($=Z===lt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&_e&&($=_e.RGBA16_EXT),B===i.SHORT&&_e&&($=_e.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function x(T,v){let B;return T?v===null||v===Mn||v===Bi?B=i.DEPTH24_STENCIL8:v===_n?B=i.DEPTH32F_STENCIL8:v===as&&(B=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Mn||v===Bi?B=i.DEPTH_COMPONENT24:v===_n?B=i.DEPTH_COMPONENT32F:v===as&&(B=i.DEPTH_COMPONENT16),B}function E(T,v){return w(T)===!0||T.isFramebufferTexture&&T.minFilter!==Pt&&T.minFilter!==Vt?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function U(T){const v=new WeakRef(T);n.get(T).__ref=v,_.add(v),S.register(T,v,v)}function D(T){const v=n.get(T).__ref;v!==void 0&&(_.delete(v),S.unregister(v))}function I(T){q(T.target)}function z(T){N(T.target)}function q(T){T.removeEventListener("dispose",I),D(T),Y(T),T.isVideoTexture&&p.delete(T),T.isHTMLTexture&&g.delete(T)}function N(T){T.removeEventListener("dispose",z),D(T),ie(T)}function W(){for(const T of _){const v=T.deref();v!==void 0&&(v.isRenderTarget===!0?N(v):q(v))}_.clear(),g.clear()}function Y(T){const v=n.get(T);if(v.__webglInit===void 0)return;const B=T.source,oe=m.get(B);if(oe){const Q=oe[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(T),Object.keys(oe).length===0&&m.delete(B)}n.remove(T)}function G(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const B=T.source,oe=m.get(B);delete oe[v.__cacheKey],o.memory.textures--}function ie(T){const v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();const B=T.depthTexture;if(B&&B.renderTarget===T&&q(B),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let he=0;he<v.__webglFramebuffer[Q].length;he++)i.deleteFramebuffer(v.__webglFramebuffer[Q][he]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const oe=T.textures;for(let Q=0,he=oe.length;Q<he;Q++){const _e=n.get(oe[Q]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),o.memory.textures--),n.remove(oe[Q])}n.remove(T)}let V=0;function X(){V=0}function ne(){return V}function we(T){V=T}function ce(){const T=V;return T>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),V+=1,T}function F(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function ee(T,v){const B=n.get(T);if(T.isVideoTexture&&Mt(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&B.__version!==T.version){const oe=T.image;if(oe===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(B,T,v);return}}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function se(T,v){const B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){rt(B,T,v);return}else T.isExternalTexture&&(B.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function pe(T,v){const B=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&B.__version!==T.version){rt(B,T,v);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function ae(T,v){const B=n.get(T);if(T.version>0&&B.__version!==T.version){mt(B,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}const Pe={[vr]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[Sr]:i.MIRRORED_REPEAT},Ye={[Pt]:i.NEAREST,[Hu]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[Ca]:i.LINEAR_MIPMAP_NEAREST,[$n]:i.LINEAR_MIPMAP_LINEAR},De={[Xu]:i.NEVER,[Nc]:i.ALWAYS,[qu]:i.LESS,[Rc]:i.LEQUAL,[Yu]:i.EQUAL,[Cc]:i.GEQUAL,[Ku]:i.GREATER,[$u]:i.NOTEQUAL};function Be(T,v){if(v.type===_n&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===Vt||v.magFilter===Ca||v.magFilter===gs||v.magFilter===$n||v.minFilter===Vt||v.minFilter===Ca||v.minFilter===gs||v.minFilter===$n)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Pe[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Pe[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Pe[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Ye[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Ye[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,De[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Pt||v.minFilter!==gs&&v.minFilter!==$n||v.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function te(T,v){let B=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",I),U(v));const oe=v.source;let Q=m.get(oe);Q===void 0&&(Q={},m.set(oe,Q));const he=F(v);if(he!==T.__cacheKey){Q[he]===void 0&&(Q[he]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),Q[he].usedTimes++;const _e=Q[T.__cacheKey];_e!==void 0&&(Q[T.__cacheKey].usedTimes--,_e.usedTimes===0&&G(v)),T.__cacheKey=he,T.__webglTexture=Q[he].texture}return B}function be(T,v,B){return Math.floor(Math.floor(T/B)/v)}function je(T,v,B,oe){const he=T.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,oe,v.data);else{he.sort((C,J)=>C.start-J.start);let _e=0;for(let C=1;C<he.length;C++){const J=he[_e],K=he[C],ge=J.start+J.count,de=be(K.start,v.width,4),fe=be(J.start,v.width,4);K.start<=ge+1&&de===fe&&be(K.start+K.count-1,v.width,4)===de?J.count=Math.max(J.count,K.start+K.count-J.start):(++_e,he[_e]=K)}he.length=_e+1;const $=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let C=0,J=he.length;C<J;C++){const K=he[C],ge=Math.floor(K.start/4),de=Math.ceil(K.count/4),fe=ge%v.width,Le=Math.floor(ge/v.width),We=de,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(i.TEXTURE_2D,0,fe,Le,We,le,B,oe,v.data)}T.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function rt(T,v,B){let oe=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(oe=i.TEXTURE_3D);const Q=te(T,v),he=v.source;t.bindTexture(oe,T.__webglTexture,i.TEXTURE0+B);const _e=n.get(he);if(he.version!==_e.__version||Q===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap!="undefined"&&v.image instanceof ImageBitmap)===!1){const le=Ze.getPrimaries(Ze.workingColorSpace),Ue=v.colorSpace===qn?null:Ze.getPrimaries(v.colorSpace),Ve=v.colorSpace===qn||le===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=y(v.image,!1,s.maxTextureSize);Z=Oe(v,Z);const me=a.convert(v.format,v.colorSpace),C=a.convert(v.type);let J=A(v.internalFormat,me,C,v.normalized,v.colorSpace,v.isVideoTexture);Be(oe,v);let K;const ge=v.mipmaps,de=v.isVideoTexture!==!0,fe=_e.__version===void 0||Q===!0,Le=he.dataReady,We=E(v,Z);if(v.isDepthTexture)J=x(v.format===Zn,v.type),fe&&(de?t.texStorage2D(i.TEXTURE_2D,1,J,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,me,C,null));else if(v.isDataTexture)if(ge.length>0){de&&fe&&t.texStorage2D(i.TEXTURE_2D,We,J,ge[0].width,ge[0].height);for(let le=0,Ue=ge.length;le<Ue;le++)K=ge[le],de?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,me,C,K.data):t.texImage2D(i.TEXTURE_2D,le,J,K.width,K.height,0,me,C,K.data);v.generateMipmaps=!1}else de?(fe&&t.texStorage2D(i.TEXTURE_2D,We,J,Z.width,Z.height),Le&&je(v,Z,me,C)):t.texImage2D(i.TEXTURE_2D,0,J,Z.width,Z.height,0,me,C,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){de&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,J,ge[0].width,ge[0].height,Z.depth);for(let le=0,Ue=ge.length;le<Ue;le++)if(K=ge[le],v.format!==vn)if(me!==null)if(de){if(Le)if(v.layerUpdates.size>0){const Ve=bl(K.width,K.height,v.format,v.type);for(const Me of v.layerUpdates){const ot=K.data.subarray(Me*Ve/K.data.BYTES_PER_ELEMENT,(Me+1)*Ve/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,Me,K.width,K.height,1,me,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,Z.depth,me,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,J,K.width,K.height,Z.depth,0,K.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,K.width,K.height,Z.depth,me,C,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,J,K.width,K.height,Z.depth,0,me,C,K.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{de&&fe&&t.texStorage2D(i.TEXTURE_2D,We,J,ge[0].width,ge[0].height);for(let le=0,Ue=ge.length;le<Ue;le++)K=ge[le],v.format!==vn?me!==null?de?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,me,K.data):t.compressedTexImage2D(i.TEXTURE_2D,le,J,K.width,K.height,0,K.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,K.width,K.height,me,C,K.data):t.texImage2D(i.TEXTURE_2D,le,J,K.width,K.height,0,me,C,K.data)}else if(v.isDataArrayTexture)if(de){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,J,Z.width,Z.height,Z.depth),Le)if(v.layerUpdates.size>0){const le=bl(Z.width,Z.height,v.format,v.type);for(const Ue of v.layerUpdates){const Ve=Z.data.subarray(Ue*le/Z.data.BYTES_PER_ELEMENT,(Ue+1)*le/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,Z.width,Z.height,1,me,C,Ve)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,me,C,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,J,Z.width,Z.height,Z.depth,0,me,C,Z.data);else if(v.isData3DTexture)de?(fe&&t.texStorage3D(i.TEXTURE_3D,We,J,Z.width,Z.height,Z.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,me,C,Z.data)):t.texImage3D(i.TEXTURE_3D,0,J,Z.width,Z.height,Z.depth,0,me,C,Z.data);else if(v.isFramebufferTexture){if(fe)if(de)t.texStorage2D(i.TEXTURE_2D,We,J,Z.width,Z.height);else{let le=Z.width,Ue=Z.height;for(let Ve=0;Ve<We;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,J,le,Ue,0,me,C,null),le>>=1,Ue>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Z.parentNode!==le){le.appendChild(Z),g.add(v),le.onpaint=Ue=>{const Ve=Ue.changedElements;for(const Me of g)Ve.includes(Me.image)&&(Me.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{const Ve=i.RGBA,Me=i.RGBA,ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ve,Me,ot,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(de&&fe){const le=ze(ge[0]);t.texStorage2D(i.TEXTURE_2D,We,J,le.width,le.height)}for(let le=0,Ue=ge.length;le<Ue;le++)K=ge[le],de?Le&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,me,C,K):t.texImage2D(i.TEXTURE_2D,le,J,me,C,K);v.generateMipmaps=!1}else if(de){if(fe){const le=ze(Z);t.texStorage2D(i.TEXTURE_2D,We,J,le.width,le.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,C,Z)}else t.texImage2D(i.TEXTURE_2D,0,J,me,C,Z);w(v)&&v.mipmapsAutoUpdate===!0&&M(oe),_e.__version=he.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function mt(T,v,B){if(v.image.length!==6)return;const oe=te(T,v),Q=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+B);const he=n.get(Q);if(Q.version!==he.__version||oe===!0){t.activeTexture(i.TEXTURE0+B);const _e=Ze.getPrimaries(Ze.workingColorSpace),$=v.colorSpace===qn?null:Ze.getPrimaries(v.colorSpace),Z=v.colorSpace===qn||_e===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const me=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,J=[];for(let Me=0;Me<6;Me++)!me&&!C?J[Me]=y(v.image[Me],!0,s.maxCubemapSize):J[Me]=C?v.image[Me].image:v.image[Me],J[Me]=Oe(v,J[Me]);const K=J[0],ge=a.convert(v.format,v.colorSpace),de=a.convert(v.type);let fe=A(v.internalFormat,ge,de,v.normalized,v.colorSpace);const Le=v.isVideoTexture!==!0,We=he.__version===void 0||oe===!0,le=Q.dataReady;let Ue=E(v,K);Be(i.TEXTURE_CUBE_MAP,v);let Ve;if(v.isDepthTexture){if(fe=x(v.format===Zn,v.type),We)if(Le)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,K.width,K.height);else for(let Me=0;Me<6;Me++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,K.width,K.height,0,ge,de,null)}else if(me){Le&&We&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,K.width,K.height);for(let Me=0;Me<6;Me++){Ve=J[Me].mipmaps;for(let ot=0;ot<Ve.length;ot++){const Tt=Ve[ot];v.format!==vn?ge!==null?Le?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,0,0,Tt.width,Tt.height,ge,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,fe,Tt.width,Tt.height,0,Tt.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,0,0,Tt.width,Tt.height,ge,de,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,fe,Tt.width,Tt.height,0,ge,de,Tt.data)}}}else{if(Ve=v.mipmaps,Le&&We){Ve.length>0&&Ue++;const Me=ze(J[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,fe,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(C){Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,J[Me].width,J[Me].height,ge,de,J[Me].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,J[Me].width,J[Me].height,0,ge,de,J[Me].data);for(let ot=0;ot<Ve.length;ot++){const Bn=Ve[ot].image[Me].image;Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,0,0,Bn.width,Bn.height,ge,de,Bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,fe,Bn.width,Bn.height,0,ge,de,Bn.data)}}else{Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ge,de,J[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,fe,ge,de,J[Me]);for(let ot=0;ot<Ve.length;ot++){const Tt=Ve[ot];Le?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,0,0,ge,de,Tt.image[Me]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,fe,ge,de,Tt.image[Me])}}}w(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),he.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function tt(T,v,B,oe,Q,he){const _e=a.convert(B.format,B.colorSpace),$=a.convert(B.type),Z=A(B.internalFormat,_e,$,B.normalized,B.colorSpace),me=n.get(v),C=n.get(B);if(C.__renderTarget=v,!me.__hasExternalTextures){const J=Math.max(1,v.width>>he),K=Math.max(1,v.height>>he);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,he,Z,J,K,v.depth,0,_e,$,null):t.texImage2D(Q,he,Z,J,K,0,_e,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Se(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Q,C.__webglTexture,0,pt(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,Q,C.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(T,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const oe=v.depthTexture,Q=oe&&oe.isDepthTexture?oe.type:null,he=x(v.stencilBuffer,Q),_e=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(v),he,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(v),he,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,he,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,T)}else{const oe=v.textures;for(let Q=0;Q<oe.length;Q++){const he=oe[Q],_e=a.convert(he.format,he.colorSpace),$=a.convert(he.type),Z=A(he.internalFormat,_e,$,he.normalized,he.colorSpace);Se(v)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(v),Z,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(T,v,B){const oe=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const Q=n.get(v.depthTexture);Q.__renderTarget=v;const he=oe?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||he.width!==v.width||he.height!==v.height)&&(he.width=v.width,he.height=v.height,v.depthTexture.needsUpdate=!0),oe?ae(v.depthTexture,0):ee(v.depthTexture,0);const _e=Q.__webglTexture,$=pt(v),Z=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,me=v.depthTexture.format===Zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Qn)Se(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Z,_e,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,me,Z,_e,0);else if(v.depthTexture.format===Zn)Se(v)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,Z,_e,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,me,Z,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(T){const v=n.get(T),B=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const oe=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),oe){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,oe.removeEventListener("dispose",Q)};oe.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=oe}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let oe=0;oe<6;oe++)ht(v.__webglFramebuffer[oe],T,oe);else T.texture.mipmaps.length>0?ht(v.__webglFramebuffer[0],T,0):ht(v.__webglFramebuffer,T,0);else if(B){v.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[oe]),v.__webglDepthbuffer[oe]===void 0)v.__webglDepthbuffer[oe]=i.createRenderbuffer(),Dt(v.__webglDepthbuffer[oe],T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Dt(v.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(T,v,B){const oe=n.get(T);v!==void 0&&tt(oe.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&xt(T)}function $t(T){const v=T.texture,B=n.get(T),oe=n.get(v);T.addEventListener("dispose",z),U(T);const Q=T.textures,he=T.isWebGLCubeRenderTarget===!0,_e=Q.length>1;if(_e||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=v.version,o.memory.textures++),he){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(v.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let Z=0;Z<v.mipmaps.length;Z++)B.__webglFramebuffer[$][Z]=i.createFramebuffer()}else B.__webglFramebuffer[$]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<v.mipmaps.length;$++)B.__webglFramebuffer[$]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(_e)for(let $=0,Z=Q.length;$<Z;$++){const me=n.get(Q[$]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(T.samples>0&&Se(T)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<Q.length;$++){const Z=Q[$];B.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[$]);const me=a.convert(Z.format,Z.colorSpace),C=a.convert(Z.type),J=A(Z.internalFormat,me,C,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),K=pt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,J,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,B.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(B.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Be(i.TEXTURE_CUBE_MAP,v);for(let $=0;$<6;$++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)tt(B.__webglFramebuffer[$][Z],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else tt(B.__webglFramebuffer[$],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);w(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let $=0,Z=Q.length;$<Z;$++){const me=Q[$],C=n.get(me);let J=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(J=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,C.__webglTexture),Be(J,me),tt(B.__webglFramebuffer,T,me,i.COLOR_ATTACHMENT0+$,J,0),w(me)&&M(J)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&($=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,oe.__webglTexture),Be($,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)tt(B.__webglFramebuffer[Z],T,v,i.COLOR_ATTACHMENT0,$,Z);else tt(B.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,$,0);w(v)?M($):v.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&xt(T)}function L(T){const v=T.textures;for(let B=0,oe=v.length;B<oe;B++){const Q=v[B];if(w(Q)&&Q.mipmapsAutoUpdate===!0){const he=R(T),_e=n.get(Q).__webglTexture;t.bindTexture(he,_e),M(he),t.unbindTexture()}}}const Zt=[];function ft(T){if(T.samples>0){if(Se(T)===!1){const v=T.textures,B=T.width,oe=T.height;let Q=i.COLOR_BUFFER_BIT;const he=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(T),$=v.length>1;if($)for(let me=0;me<v.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let me=0;me<v.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);const C=n.get(v[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,B,oe,0,0,B,oe,Q,i.NEAREST),d===!0&&(Zt.length=0,Zt.push(i.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Zt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Zt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let me=0;me<v.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,_e.__webglColorRenderbuffer[me]);const C=n.get(v[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,C,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&d){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function pt(T){return Math.min(s.maxSamples,T.samples)}function Se(T){const v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Mt(T){const v=o.render.frame;p.get(T)!==v&&(p.set(T,v),T.update())}function Oe(T,v){const B=T.colorSpace,oe=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||B!==aa&&B!==qn&&(Ze.getTransfer(B)===lt?(oe!==vn||Q!==nn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",B)),v}function ze(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=X,this.getTextureUnits=ne,this.setTextureUnits=we,this.setTexture2D=ee,this.setTexture2DArray=se,this.setTexture3D=pe,this.setTextureCube=ae,this.rebindTextures=Kt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=Se,this.dispose=W}function Ex(i,e){function t(n,s=qn){let a;const o=Ze.getTransfer(s);if(n===nn)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ec)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===Mc)return i.SHORT;if(n===as)return i.UNSIGNED_SHORT;if(n===oo)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===yn)return i.HALF_FLOAT;if(n===wc)return i.ALPHA;if(n===Tc)return i.RGB;if(n===vn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===Zn)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===uo)return i.RED_INTEGER;if(n===ui)return i.RG;if(n===ho)return i.RG_INTEGER;if(n===fo)return i.RGBA_INTEGER;if(n===Xs||n===qs||n===Ys||n===Ks)if(o===lt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Xs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ys)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Xs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ys)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ks)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===br||n===Mr||n===yr||n===Er)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===br)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Er)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wr||n===Tr||n===Ar||n===Rr||n===Cr||n===ia||n===Nr)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===wr||n===Tr)return o===lt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Ar)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rr)return a.COMPRESSED_R11_EAC;if(n===Cr)return a.COMPRESSED_SIGNED_R11_EAC;if(n===ia)return a.COMPRESSED_RG11_EAC;if(n===Nr)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pr||n===Dr||n===Lr||n===Ir||n===Ur||n===Fr||n===Or||n===Br||n===kr||n===zr||n===Gr||n===Hr||n===Vr||n===jr)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Pr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ir)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ur)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Or)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Br)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jr)return o===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wr||n===Xr||n===qr)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Wr)return o===lt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yr||n===Kr||n===sa||n===$r)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Yr)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Kr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sa)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$r)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tx=`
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

}`;class Ax{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Gc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new pi({vertexShader:wx,fragmentShader:Tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new fi(new ma(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rx extends gi{constructor(e,t){super();const n=this;let s=null,a=1,o=null,l="local-floor",d=1,c=null,p=null,g=null,f=null,m=null,_=null;const S=typeof XRWebGLBinding!="undefined",u=new Ax,h={},y=t.getContextAttributes();let w=null,M=null;const R=[],A=[],x=new at;let E=null,U=null;const D=new cn;D.viewport=new _t;const I=new cn;I.viewport=new _t;const z=[D,I],q=new kh;let N=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let ee=R[F];return ee===void 0&&(ee=new Ba,R[F]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(F){let ee=R[F];return ee===void 0&&(ee=new Ba,R[F]=ee),ee.getGripSpace()},this.getHand=function(F){let ee=R[F];return ee===void 0&&(ee=new Ba,R[F]=ee),ee.getHandSpace()};function Y(F){const ee=A.indexOf(F.inputSource);if(ee===-1)return;const se=R[ee];se!==void 0&&(se.update(F.inputSource,F.frame,c||o),se.dispatchEvent({type:F.type,data:F.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ie);for(let F=0;F<R.length;F++){const ee=A[F];ee!==null&&(A[F]=null,R[F].disconnect(ee))}N=null,W=null,u.reset();for(const F in h)delete h[F];if(e.setRenderTarget(w),m=null,f=null,g=null,s=null,M=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),U!==null){const F=U.camera;F.fov=U.fov,F.zoom=U.zoom,F.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){a=F,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){l=F,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(F){c=F},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return g===null&&S&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=function(F){return qe(this,null,function*(){if(s=F,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ie),y.xrCompatible!==!0&&(yield t.makeXRCompatible()),E=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,pe=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?Zn:Qn,pe=y.stencil?Bi:Mn);const Pe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:a};g=this.getBinding(),f=g.createProjectionLayer(Pe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new bn(f.textureWidth,f.textureHeight,{format:vn,type:nn,depthTexture:new ki(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new bn(m.framebufferWidth,m.framebufferHeight,{format:vn,type:nn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(d),c=null,o=yield s.requestReferenceSpace(l),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}})},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function ie(F){for(let ee=0;ee<F.removed.length;ee++){const se=F.removed[ee],pe=A.indexOf(se);pe>=0&&(A[pe]=null,R[pe].disconnect(se))}for(let ee=0;ee<F.added.length;ee++){const se=F.added[ee];let pe=A.indexOf(se);if(pe===-1){for(let Pe=0;Pe<R.length;Pe++)if(Pe>=A.length){A.push(se),pe=Pe;break}else if(A[Pe]===null){A[Pe]=se,pe=Pe;break}if(pe===-1)break}const ae=R[pe];ae&&ae.connect(se)}}function V(F,ee){ee===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(ee.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let ee=F.near,se=F.far;u.texture!==null&&(u.depthNear>0&&(ee=u.depthNear),u.depthFar>0&&(se=u.depthFar)),q.near=I.near=D.near=ee,q.far=I.far=D.far=se,(N!==q.near||W!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),N=q.near,W=q.far),q.layers.mask=F.layers.mask|6,D.layers.mask=q.layers.mask&-5,I.layers.mask=q.layers.mask&-3;const pe=F.parent,ae=q.cameras;V(q,pe);for(let Pe=0;Pe<ae.length;Pe++)V(ae[Pe],pe);q.projectionMatrix.copy(D.projectionMatrix),q.projectionMatrixInverse.copy(D.projectionMatrixInverse),U===null&&F.isPerspectiveCamera&&(U={camera:F,fov:F.fov,zoom:F.zoom}),X(F,q,pe)};function X(F,ee,se){se===null?F.matrix.copy(ee.matrixWorld):(F.matrix.copy(se.matrixWorld),F.matrix.invert(),F.matrix.multiply(ee.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(ee.projectionMatrix),F.projectionMatrixInverse.copy(ee.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=Zr*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&m===null))return d},this.setFoveation=function(F){d=F,f!==null&&(f.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(q)},this.getCameraTexture=function(F){return h[F]};let ne=null;function we(F,ee){if(p=ee.getViewerPose(c||o),_=ee,p!==null){const se=p.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let pe=!1;se.length!==q.cameras.length&&(q.cameras.length=0,pe=!0);for(let De=0;De<se.length;De++){const Be=se[De];let te=null;if(m!==null)te=m.getViewport(Be);else{const je=g.getViewSubImage(f,Be);te=je.viewport,De===0&&(e.setRenderTargetTextures(M,je.colorTexture,je.depthStencilTexture),e.setRenderTarget(M))}let be=z[De];be===void 0&&(be=new cn,be.layers.enable(De),be.viewport=new _t,z[De]=be),be.matrix.fromArray(Be.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(Be.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(te.x,te.y,te.width,te.height),De===0&&(q.matrix.copy(be.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),pe===!0&&q.cameras.push(be)}const ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){g=n.getBinding();const De=g.getDepthInformation(se[0]);De&&De.isValid&&De.texture&&u.init(De,s.renderState)}if(ae&&ae.includes("camera-access")&&S){e.state.unbindTexture(),g=n.getBinding();for(let De=0;De<se.length;De++){const Be=se[De].camera;if(Be){let te=h[Be];te||(te=new Gc,h[Be]=te);const be=g.getCameraImage(Be);te.sourceTexture=be}}}}for(let se=0;se<R.length;se++){const pe=A[se],ae=R[se];pe!==null&&ae!==void 0&&ae.update(pe,ee,c||o)}ne&&ne(F,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),_=null}const ce=new jc;ce.setAnimationLoop(we),this.setAnimationLoop=function(F){ne=F},this.dispose=function(){}}}const Cx=new vt,ed=new Ge;ed.set(-1,0,0,0,1,0,0,0,1);function Nx(i,e){function t(u,h){u.matrixAutoUpdate===!0&&u.updateMatrix(),h.value.copy(u.matrix)}function n(u,h){h.color.getRGB(u.fogColor.value,Hc(i)),h.isFog?(u.fogNear.value=h.near,u.fogFar.value=h.far):h.isFogExp2&&(u.fogDensity.value=h.density)}function s(u,h,y,w,M){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?a(u,h):h.isMeshLambertMaterial?(a(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(a(u,h),g(u,h)):h.isMeshPhongMaterial?(a(u,h),p(u,h),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(a(u,h),f(u,h),h.isMeshPhysicalMaterial&&m(u,h,M)):h.isMeshMatcapMaterial?(a(u,h),_(u,h)):h.isMeshDepthMaterial?a(u,h):h.isMeshDistanceMaterial?(a(u,h),S(u,h)):h.isMeshNormalMaterial?a(u,h):h.isLineBasicMaterial?(o(u,h),h.isLineDashedMaterial&&l(u,h)):h.isPointsMaterial?d(u,h,y,w):h.isSpriteMaterial?c(u,h):h.isShadowMaterial?(u.color.value.copy(h.color),u.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function a(u,h){u.opacity.value=h.opacity,h.color&&u.diffuse.value.copy(h.color),h.emissive&&u.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(u.map.value=h.map,t(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.bumpMap&&(u.bumpMap.value=h.bumpMap,t(h.bumpMap,u.bumpMapTransform),u.bumpScale.value=h.bumpScale,h.side===jt&&(u.bumpScale.value*=-1)),h.normalMap&&(u.normalMap.value=h.normalMap,t(h.normalMap,u.normalMapTransform),u.normalScale.value.copy(h.normalScale),h.side===jt&&u.normalScale.value.negate()),h.displacementMap&&(u.displacementMap.value=h.displacementMap,t(h.displacementMap,u.displacementMapTransform),u.displacementScale.value=h.displacementScale,u.displacementBias.value=h.displacementBias),h.emissiveMap&&(u.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,u.emissiveMapTransform)),h.specularMap&&(u.specularMap.value=h.specularMap,t(h.specularMap,u.specularMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest);const y=e.get(h),w=y.envMap,M=y.envMapRotation;w&&(u.envMap.value=w,u.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(ed),u.reflectivity.value=h.reflectivity,u.ior.value=h.ior,u.refractionRatio.value=h.refractionRatio),h.lightMap&&(u.lightMap.value=h.lightMap,u.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,u.lightMapTransform)),h.aoMap&&(u.aoMap.value=h.aoMap,u.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,u.aoMapTransform))}function o(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,h.map&&(u.map.value=h.map,t(h.map,u.mapTransform))}function l(u,h){u.dashSize.value=h.dashSize,u.totalSize.value=h.dashSize+h.gapSize,u.scale.value=h.scale}function d(u,h,y,w){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.size.value=h.size*y,u.scale.value=w*.5,h.map&&(u.map.value=h.map,t(h.map,u.uvTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function c(u,h){u.diffuse.value.copy(h.color),u.opacity.value=h.opacity,u.rotation.value=h.rotation,h.map&&(u.map.value=h.map,t(h.map,u.mapTransform)),h.alphaMap&&(u.alphaMap.value=h.alphaMap,t(h.alphaMap,u.alphaMapTransform)),h.alphaTest>0&&(u.alphaTest.value=h.alphaTest)}function p(u,h){u.specular.value.copy(h.specular),u.shininess.value=Math.max(h.shininess,1e-4)}function g(u,h){h.gradientMap&&(u.gradientMap.value=h.gradientMap)}function f(u,h){u.metalness.value=h.metalness,h.metalnessMap&&(u.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,u.metalnessMapTransform)),u.roughness.value=h.roughness,h.roughnessMap&&(u.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,u.roughnessMapTransform)),h.envMap&&(u.envMapIntensity.value=h.envMapIntensity)}function m(u,h,y){u.ior.value=h.ior,h.diffuseRoughness>0&&(u.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),h.sheen>0&&(u.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),u.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(u.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,u.sheenColorMapTransform)),h.sheenRoughnessMap&&(u.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,u.sheenRoughnessMapTransform))),h.clearcoat>0&&(u.clearcoat.value=h.clearcoat,u.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(u.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,u.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(u.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===jt&&u.clearcoatNormalScale.value.negate())),h.dispersion>0&&(u.dispersion.value=h.dispersion),h.retroreflectivity>0&&(u.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(u.iridescence.value=h.iridescence,u.iridescenceIOR.value=h.iridescenceIOR,u.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(u.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,u.iridescenceMapTransform)),h.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),h.transmission>0&&(u.transmission.value=h.transmission,u.transmissionSamplerMap.value=y.texture,u.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(u.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,u.transmissionMapTransform)),u.thickness.value=h.thickness,h.thicknessMap&&(u.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=h.attenuationDistance,u.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(u.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(u.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=h.specularIntensity,u.specularColor.value.copy(h.specularColor),h.specularColorMap&&(u.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,u.specularColorMapTransform)),h.specularIntensityMap&&(u.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,u.specularIntensityMapTransform))}function _(u,h){h.matcap&&(u.matcap.value=h.matcap)}function S(u,h){const y=e.get(h).light;u.referencePosition.value.setFromMatrixPosition(y.matrixWorld),u.nearDistance.value=y.shadow.camera.near,u.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Px(i,e,t,n){let s={},a={};function o(y,w){const M=w.program;n.uniformBlockBinding(y,M,s[y.id])}function l(y,w){let M=s[y.id];M===void 0&&(_(y),M=d(y),s[y.id]=M,y.addEventListener("dispose",u));const R=w.program;n.updateUBOMapping(y,R);const A=e.render.frame;a[y.id]!==A&&(c(y),a[y.id]=A)}function d(y){const w=i.createBuffer(),M=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){const w=s[y.id],M=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let A=0,x=M.length;A<x;A++){const E=M[A];if(Array.isArray(E))for(let U=0,D=E.length;U<D;U++)p(E[U],A,U,R);else p(E,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,w,M,R){if(f(y,w,M,R)===!0){const A=y.__offset,x=y.value;if(Array.isArray(x)){let E=0;for(let U=0;U<x.length;U++){const D=x[U],I=S(D,!0);g(D,y.__data,E),E+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,y.__data)}}function g(y,w,M){typeof y=="number"||typeof y=="boolean"?w[M]=y:y.isMatrix3?(w[M]=y.elements[0],w[M+1]=y.elements[1],w[M+2]=y.elements[2],w[M+3]=0,w[M+4]=y.elements[3],w[M+5]=y.elements[4],w[M+6]=y.elements[5],w[M+7]=0,w[M+8]=y.elements[6],w[M+9]=y.elements[7],w[M+10]=y.elements[8],w[M+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-M),M):y.toArray(w,M)}function f(y,w,M,R){const A=y.value,x=w+"_"+M;if(Array.isArray(A)){R[x]===void 0&&(R[x]=[]);const E=R[x];let U=!1;for(let D=0;D<A.length;D++)m(A[D],E,D)===!0&&(U=!0);return U}return m(A,R,x)}function m(y,w,M){if(w[M]===void 0)return typeof y=="number"||typeof y=="boolean"?w[M]=y:ArrayBuffer.isView(y)?w[M]=y.slice():w[M]=y.clone(),!0;{const R=w[M];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function _(y){const w=y.uniforms;let M=0;const R=16;for(let x=0,E=w.length;x<E;x++){const U=Array.isArray(w[x])?w[x]:[w[x]];for(let D=0,I=U.length;D<I;D++){const z=U[D],q=Array.isArray(z.value)?z.value:[z.value],N=Array.isArray(w[x])||Array.isArray(z.value);let W=M;for(let G=0,ie=q.length;G<ie;G++){const V=q[G],X=S(V,N),ne=M%R,we=ne%X.boundary,ce=ne+we;M+=we,ce!==0&&R-ce<X.storage&&(M+=R-ce),G===0&&(W=M),M+=X.storage}const Y=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new Y((M-W)/Float32Array.BYTES_PER_ELEMENT),z.__offset=W}}const A=M%R;return A>0&&(M+=R-A),y.__size=M,y.__cache={},this}function S(y,w){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function u(y){const w=y.target;w.removeEventListener("dispose",u),i.deleteBuffer(s[w.id]),delete s[w.id],delete a[w.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);s={},a={}}return{bind:o,update:l,dispose:h}}const Dx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mn=null;function Lx(){return mn===null&&(mn=new Rh(Dx,16,16,ui,yn),mn.name="DFG_LUT",mn.minFilter=Vt,mn.magFilter=Vt,mn.wrapS=Ln,mn.wrapT=Ln,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}class Ix{constructor(e={}){const{canvas:t=Qu(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:m=nn}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=o;const S=m,u=new Set([fo,ho,uo]),h=new Set([nn,Mn,as,Bi,lo,co]),y=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const x=[],E=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=In,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const D=this;let I=!1,z=null,q=null,N=null,W=null;this._outputColorSpace=en;let Y=0,G=0,ie=null,V=-1,X=null;const ne=new _t,we=new _t;let ce=null;const F=new st(0);let ee=0,se=t.width,pe=t.height,ae=1,Pe=null,Ye=null;const De=new _t(0,0,se,pe),Be=new _t(0,0,se,pe);let te=!1;const be=new ca,je=new go;let rt=!1,mt=!1;const tt=new vt,Dt=new j,ht=new _t,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function $t(){return ie===null?ae:1}let L=n;function Zt(b,P){return t.getContext(b,P)}let ft,pt,Se,Mt,Oe,ze,T,v,B,oe,Q,he,_e,$,Z,me,C,J,K,ge,de,fe,Le;try{const b={alpha:!0,depth:s,stencil:a,antialias:l,premultipliedAlpha:d,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ro}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Me,!1),L===null){const P="webgl2";if(L=Zt(P,b),L===null)throw Zt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(b){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),it("WebGLRenderer: "+b.message),b}function We(){ft=new Om(L),ft.init(),de=new Ex(L,ft),pt=new Tm(L,ft,e,de),Se=new Mx(L,ft),pt.reversedDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),q=L.createFramebuffer(),N=L.createFramebuffer(),W=L.createFramebuffer(),Mt=new zm(L),Oe=new lx,ze=new yx(L,ft,Se,Oe,pt,de,Mt),T=new Fm(D),v=new Gh(L),fe=new Em(L,v),B=new Bm(L,v,Mt,fe),oe=new Hm(L,B,v,fe,Mt),J=new Gm(L,pt,ze),Z=new Am(Oe),Q=new ox(D,T,ft,pt,fe,Z),he=new Nx(D,Oe),_e=new dx,$=new gx(ft),C=new ym(D,T,Se,oe,_,d),me=new bx(D,oe,pt),Le=new Px(L,Mt,pt,Se),K=new wm(L,ft,Mt),ge=new km(L,ft,Mt),Mt.programs=Q.programs,D.capabilities=pt,D.extensions=ft,D.properties=Oe,D.renderLists=_e,D.shadowMap=me,D.state=Se,D.info=Mt}S!==nn&&(U=new jm(S,t.width,t.height,l,s,a));const le=new Rx(D,L);this.xr=le,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const b=ft.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=ft.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(b){b!==void 0&&(ae=b,this.setSize(se,pe,!1))},this.getSize=function(b){return b.set(se,pe)},this.setSize=function(b,P,H=!0){if(le.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}se=b,pe=P,t.width=Math.floor(b*ae),t.height=Math.floor(P*ae),H===!0&&(t.style.width=b+"px",t.style.height=P+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(se*ae,pe*ae).floor()},this.setDrawingBufferSize=function(b,P,H){se=b,pe=P,ae=H,t.width=Math.floor(b*H),t.height=Math.floor(P*H),this.setViewport(0,0,b,P)},this.setEffects=function(b){if(S===nn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let P=0;P<b.length;P++)if(b[P].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(ne)},this.getViewport=function(b){return b.copy(De)},this.setViewport=function(b,P,H,O){b.isVector4?De.set(b.x,b.y,b.z,b.w):De.set(b,P,H,O),Se.viewport(ne.copy(De).multiplyScalar($t()).round())},this.getScissor=function(b){return b.copy(Be)},this.setScissor=function(b,P,H,O){b.isVector4?Be.set(b.x,b.y,b.z,b.w):Be.set(b,P,H,O),Se.scissor(we.copy(Be).multiplyScalar($t()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(b){Se.setScissorTest(te=b)},this.setOpaqueSort=function(b){Pe=b},this.setTransparentSort=function(b){Ye=b},this.getClearColor=function(b){return b.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(b=!0,P=!0,H=!0){let O=0;if(b){let k=!1;if(ie!==null){const ve=ie.texture.format;k=u.has(ve)}if(k){const ve=ie.texture.type,Te=h.has(ve),xe=C.getClearColor(),Ee=C.getClearAlpha(),Ne=xe.r,He=xe.g,Ke=xe.b;Te?(y[0]=Ne,y[1]=He,y[2]=Ke,y[3]=Ee,L.clearBufferuiv(L.COLOR,0,y)):(w[0]=Ne,w[1]=He,w[2]=Ke,w[3]=Ee,L.clearBufferiv(L.COLOR,0,w))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),z=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),C.dispose(),_e.dispose(),$.dispose(),ze.dispose(),Oe.dispose(),T.dispose(),oe.dispose(),B.dispose(),fe.dispose(),Le.dispose(),Q.dispose(),le.dispose(),le.removeEventListener("sessionstart",Eo),le.removeEventListener("sessionend",wo),ei.stop()};function Ue(b){b.preventDefault(),Qo("WebGLRenderer: Context Lost."),I=!0}function Ve(){Qo("WebGLRenderer: Context Restored."),I=!1;const b=Mt.autoReset,P=me.enabled,H=me.autoUpdate,O=me.needsUpdate,k=me.type;We(),Mt.autoReset=b,me.enabled=P,me.autoUpdate=H,me.needsUpdate=O,me.type=k}function Me(b){it("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ot(b){const P=b.target;P.removeEventListener("dispose",ot),Tt(P)}function Tt(b){Bn(b),Oe.remove(b)}function Bn(b){const P=Oe.get(b).programs;P!==void 0&&(P.forEach(function(H){Q.releaseProgram(H)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,H,O,k,ve){P===null&&(P=xt);const Te=k.isMesh&&k.matrixWorld.determinantAffine()<0,xe=id(b,P,H,O,k);Se.setMaterial(O,Te);let Ee=H.index,Ne=1;if(O.wireframe===!0){if(Ee=B.getWireframeAttribute(H),Ee===void 0)return;Ne=2}const He=H.drawRange,Ke=H.attributes.position;let Ae=He.start*Ne,$e=(He.start+He.count)*Ne;ve!==null&&(Ae=Math.max(Ae,ve.start*Ne),$e=Math.min($e,(ve.start+ve.count)*Ne)),Ee!==null?(Ae=Math.max(Ae,0),$e=Math.min($e,Ee.count)):Ke!=null&&(Ae=Math.max(Ae,0),$e=Math.min($e,Ke.count));const St=$e-Ae;if(St<0||St===1/0)return;fe.setup(k,O,xe,H,Ee);let dt,ct=K;if(Ee!==null&&(dt=v.get(Ee),ct=ge,ct.setIndex(dt)),k.isMesh)O.wireframe===!0?(Se.setLineWidth(O.wireframeLinewidth*$t()),ct.setMode(L.LINES)):ct.setMode(L.TRIANGLES);else if(k.isLine){let Lt=O.linewidth;Lt===void 0&&(Lt=1),Se.setLineWidth(Lt*$t()),k.isLineSegments?ct.setMode(L.LINES):k.isLineLoop?ct.setMode(L.LINE_LOOP):ct.setMode(L.LINE_STRIP)}else k.isPoints?ct.setMode(L.POINTS):k.isSprite&&ct.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))ct.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Lt=k._multiDrawStarts,Re=k._multiDrawCounts,Ot=k._multiDrawCount,nt=Ee?v.get(Ee).bytesPerElement:1,ti=Oe.get(O).currentProgram.getUniforms();for(let It=0;It<Ot;It++)ti.setValue(L,"_gl_DrawID",It),ct.render(Lt[It]/nt,Re[It])}else if(k.isInstancedMesh)ct.renderInstances(Ae,St,k.count);else if(H.isInstancedBufferGeometry){const Lt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Re=Math.min(H.instanceCount,Lt);ct.renderInstances(Ae,St,Re)}else ct.render(Ae,St)};function yo(b,P,H,O){z!==null&&b.isNodeMaterial&&z.setObject(O,b),rt===!0&&Z.setState(b,H,!1),b.transparent===!0&&b.side===Dn&&b.forceSinglePass===!1?(b.side=jt,b.needsUpdate=!0,ji(b,P,O),b.side=di,b.needsUpdate=!0,ji(b,P,O),b.side=Dn):ji(b,P,O)}this.compile=function(b,P,H=null){H===null&&(H=b),z!==null&&z.renderStart(b,P,H),A=$.get(H),A.init(P),E.push(A),H.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),b!==H&&b.traverseVisible(function(k){k.isLight&&k.layers.test(P.layers)&&(A.pushLight(k),k.castShadow&&A.pushShadow(k))}),A.setupLights(),z!==null&&z.updateLights(A.state.lightsArray),mt=this.localClippingEnabled,rt=Z.init(this.clippingPlanes,mt),rt===!0&&Z.setGlobalState(this.clippingPlanes,P),z!==null&&me.render(A.state.shadowsArray,H,P);const O=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const ve=k.material;if(ve)if(Array.isArray(ve))for(let Te=0;Te<ve.length;Te++){const xe=ve[Te];yo(xe,H,P,k),O.add(xe)}else yo(ve,H,P,k),O.add(ve)}),A=E.pop(),z!==null&&z.renderEnd(),O},this.compileAsync=function(b,P,H=null){const O=this.compile(b,P,H);return new Promise(k=>{function ve(){if(O.forEach(function(Te){const Ee=Oe.get(Te).currentProgram;(Ee===void 0||Ee.isReady())&&O.delete(Te)}),O.size===0){k(b);return}setTimeout(ve,10)}ft.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let _a=null;function td(b){_a&&_a(b)}function Eo(){ei.stop()}function wo(){ei.start()}const ei=new jc;ei.setAnimationLoop(td),typeof self!="undefined"&&ei.setContext(self),this.setAnimationLoop=function(b){_a=b,le.setAnimationLoop(b),b===null?ei.stop():ei.start()},le.addEventListener("sessionstart",Eo),le.addEventListener("sessionend",wo),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;z!==null&&z.renderStart(b,P);const H=le.enabled===!0&&le.isPresenting===!0,O=U!==null&&(ie===null||H)&&U.begin(D,ie);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(P),P=le.getCamera()),b.isScene===!0&&b.onBeforeRender(D,b,P,ie),A=$.get(b,E.length),A.init(P),A.state.textureUnits=ze.getTextureUnits(),E.push(A),tt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?je.setFromArrayCamera(P):be.setFromProjectionMatrix(tt,hn,P.reversedDepth),mt=this.localClippingEnabled,rt=Z.init(this.clippingPlanes,mt),R=_e.get(b,x.length),R.init(),x.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Te=D.xr.getDepthSensingMesh();Te!==null&&va(Te,P,-1/0,D.sortObjects)}va(b,P,0,D.sortObjects),R.finish(),z!==null&&z.updateLights(A.state.lightsArray),D.sortObjects===!0&&R.sort(Pe,Ye),Kt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Kt&&C.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Z.beginShadows();const k=A.state.shadowsArray;if(me.render(k,b,P),rt===!0&&Z.endShadows(),(O&&U.hasRenderPass())===!1){const Te=R.opaque,xe=R.transmissive;if(A.setupLights(),P.isArrayCamera){const Ee=P.cameras;if(xe.length>0)for(let Ne=0,He=Ee.length;Ne<He;Ne++){const Ke=Ee[Ne];Ao(Te,xe,b,Ke)}Kt&&C.render(b);for(let Ne=0,He=Ee.length;Ne<He;Ne++){const Ke=Ee[Ne];To(R,b,Ke,Ke.viewport)}}else xe.length>0&&Ao(Te,xe,b,P),Kt&&C.render(b),To(R,b,P)}ie!==null&&G===0&&(ze.updateMultisampleRenderTarget(ie),ze.updateRenderTargetMipmap(ie)),O&&U.end(D),b.isScene===!0&&b.onAfterRender(D,b,P),fe.resetDefaultState(),V=-1,X=null,E.pop(),E.length>0?(A=E[E.length-1],ze.setTextureUnits(A.state.textureUnits),rt===!0&&Z.setGlobalState(D.clippingPlanes,A.state.camera)):A=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,z!==null&&z.renderEnd()};function va(b,P,H,O){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)H=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)A.pushLight(b),b.castShadow&&A.pushShadow(b);else if(b.isSprite){const Te=P.isArrayCamera?je:be;if(!b.frustumCulled||b.intersectsFrustum(Te)){O&&ht.setFromMatrixPosition(b.matrixWorld).applyMatrix4(tt);const xe=oe.update(b),Ee=b.material;Ee.visible&&R.push(b,xe,Ee,H,ht.z,null,P)}}else if(b.isMesh||b.isLine||b.isPoints){const Te=P.isArrayCamera?je:be;if(!b.frustumCulled||b.intersectsFrustum(Te)){const xe=oe.update(b),Ee=b.material;if(O&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ht.copy(b.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ht.copy(xe.boundingSphere.center)),ht.applyMatrix4(b.matrixWorld).applyMatrix4(tt)),Array.isArray(Ee)){const Ne=xe.groups;for(let He=0,Ke=Ne.length;He<Ke;He++){const Ae=Ne[He],$e=Ee[Ae.materialIndex];$e&&$e.visible&&R.push(b,xe,$e,H,ht.z,Ae,P)}}else Ee.visible&&R.push(b,xe,Ee,H,ht.z,null,P)}}}const ve=b.children;for(let Te=0,xe=ve.length;Te<xe;Te++)va(ve[Te],P,H,O)}function To(b,P,H,O){const{opaque:k,transmissive:ve,transparent:Te}=b;A.setupLightsView(H),rt===!0&&Z.setGlobalState(D.clippingPlanes,H),O&&Se.viewport(ne.copy(O)),k.length>0&&us(k,P,H),ve.length>0&&us(ve,P,H),Te.length>0&&us(Te,P,H),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Ao(b,P,H,O){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[O.id]===void 0){const Ae=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[O.id]=new bn(1,1,{generateMipmaps:!0,type:Ae?yn:nn,minFilter:$n,samples:Math.max(4,pt.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const ve=A.state.transmissionRenderTarget[O.id],Te=O.viewport||ne;ve.setSize(Te.z*D.transmissionResolutionScale,Te.w*D.transmissionResolutionScale);const xe=D.getRenderTarget(),Ee=D.getActiveCubeFace(),Ne=D.getActiveMipmapLevel();D.setRenderTarget(ve),D.getClearColor(F),ee=D.getClearAlpha(),ee<1&&D.setClearColor(16777215,.5),D.clear(),Kt&&C.render(H);const He=D.toneMapping;D.toneMapping=In;const Ke=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),A.setupLightsView(O),rt===!0&&Z.setGlobalState(D.clippingPlanes,O),us(b,H,O),ze.updateMultisampleRenderTarget(ve),ze.updateRenderTargetMipmap(ve),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let $e=0,St=P.length;$e<St;$e++){const dt=P[$e],{object:ct,geometry:Lt,material:Re,group:Ot}=dt;if(Re.side===Dn&&ct.layers.test(O.layers)){const nt=Re.side;Re.side=jt,Re.needsUpdate=!0,Ro(ct,H,O,Lt,Re,Ot),Re.side=nt,Re.needsUpdate=!0,Ae=!0}}Ae===!0&&(ze.updateMultisampleRenderTarget(ve),ze.updateRenderTargetMipmap(ve))}D.setRenderTarget(xe,Ee,Ne),D.setClearColor(F,ee),Ke!==void 0&&(O.viewport=Ke),D.toneMapping=He}function us(b,P,H){const O=P.isScene===!0?P.overrideMaterial:null;for(let k=0,ve=b.length;k<ve;k++){const Te=b[k],{object:xe,geometry:Ee,group:Ne}=Te;let He=Te.material;He.allowOverride===!0&&O!==null&&(He=O),xe.layers.test(H.layers)&&Ro(xe,P,H,Ee,He,Ne)}}function Ro(b,P,H,O,k,ve){z!==null&&k.isNodeMaterial&&z.setObject(b,k),b.onBeforeRender(D,P,H,O,k,ve),b.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(D,P,H,O,b,ve),k.transparent===!0&&k.side===Dn&&k.forceSinglePass===!1?(k.side=jt,k.needsUpdate=!0,D.renderBufferDirect(H,P,O,k,b,ve),k.side=di,k.needsUpdate=!0,D.renderBufferDirect(H,P,O,k,b,ve),k.side=Dn):D.renderBufferDirect(H,P,O,k,b,ve),b.onAfterRender(D,P,H,O,k,ve)}function Co(b){let P=0;for(const H of b)H.texture!==null&&P++;return P}function ji(b,P,H){P.isScene!==!0&&(P=xt);const O=Oe.get(b),k=A.state.lights,ve=A.state.shadowsArray,Te=k.state.version,xe=Q.getParameters(b,k.state,ve,P,H,A.state.lightProbeGridArray),Ee=Q.getProgramCacheKey(xe);let Ne=O.programs;O.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;const He=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;O.envMap=T.get(b.envMap||O.environment,He),O.envMapRotation=O.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Ne===void 0&&(b.addEventListener("dispose",ot),Ne=new Map,O.programs=Ne,O.programVariants=new Map);let Ke=Ne.get(Ee);if(Ke!==void 0){if(O.currentProgram===Ke&&O.lightsStateVersion===Te)return Po(b,xe),Ke}else xe.uniforms=Q.getUniforms(b),z!==null&&b.isNodeMaterial&&z.build(b,H,xe),b.onBeforeCompile(xe,D),Ke=Q.acquireProgram(xe,Ee),Ne.set(Ee,Ke),O.uniforms=xe.uniforms;const Ae=O.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=Z.uniform),Po(b,xe),O.needsLights=ad(b),O.lightsStateVersion=Te,O.needsLights&&(Ae.ambientLightColor.value=k.state.ambient,Ae.lightProbe.value=k.state.probe,Ae.sunLights.value=k.state.sun,Ae.sunLightShadows.value=k.state.sunShadow,Ae.directionalLights.value=k.state.directional,Ae.directionalLightShadows.value=k.state.directionalShadow,Ae.spotLights.value=k.state.spot,Ae.spotLightShadows.value=k.state.spotShadow,Ae.rectAreaLights.value=k.state.rectArea,Ae.ltc_1.value=k.state.rectAreaLTC1,Ae.ltc_2.value=k.state.rectAreaLTC2,Ae.pointLights.value=k.state.point,Ae.pointLightShadows.value=k.state.pointShadow,Ae.hemisphereLights.value=k.state.hemi,Ae.sunShadowMatrix.value=k.state.sunShadowMatrix,Ae.sunShadowCascade.value=k.state.sunShadowCascade,Ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ae.spotLightMatrix.value=k.state.spotLightMatrix,Ae.spotLightMap.value=k.state.spotLightMap,Ae.pointShadowMatrix.value=k.state.pointShadowMatrix),O.numLightProbeGrids=Co(A.state.lightProbeGridArray),O.currentProgram=Ke,O.uniformsList=null,Ke}function nd(b,P,H,O,k){const ve=Oe.get(b),Te=ve.currentProgram.id+","+O+","+k;let xe=ve.programVariants.get(Te);return xe===void 0?(xe=ji(b,P,H),ve.programVariants.set(Te,xe)):(ve.currentProgram=xe,ve.uniformsList=null,ve.outputColorSpace=O,ve.toneMapping=k),xe}function No(b){if(b.uniformsList===null){const P=b.currentProgram.getUniforms();b.uniformsList=Zs.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function Po(b,P){const H=Oe.get(b);H.outputColorSpace=P.outputColorSpace,H.batching=P.batching,H.batchingColor=P.batchingColor,H.instancing=P.instancing,H.instancingColor=P.instancingColor,H.instancingMorph=P.instancingMorph,H.skinning=P.skinning,H.morphTargets=P.morphTargets,H.morphNormals=P.morphNormals,H.morphColors=P.morphColors,H.morphTargetsCount=P.morphTargetsCount,H.numClippingPlanes=P.numClippingPlanes,H.numIntersection=P.numClipIntersection,H.vertexAlphas=P.vertexAlphas,H.vertexTangents=P.vertexTangents,H.toneMapping=P.toneMapping}function id(b,P,H,O,k){P.isScene!==!0&&(P=xt),ze.resetTextureUnits();const ve=P.fog,Te=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,xe=ie===null?D.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ze.workingColorSpace,Ee=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ne=T.get(O.envMap||Te,Ee),He=O.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ke=!!H.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ae=!!H.morphAttributes.position,$e=!!H.morphAttributes.normal,St=!!H.morphAttributes.color;let dt=In;O.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(dt=D.toneMapping);const ct=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Lt=ct!==void 0?ct.length:0,Re=Oe.get(O),Ot=A.state.lights;if(rt===!0&&(mt===!0||b!==X)){const gt=b===X&&O.id===V;Z.setState(O,b,gt)}let nt=!1,ti=!1;O.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==Ot.state.version||k.isBatchedMesh&&Re.batching===!1||!k.isBatchedMesh&&Re.batching===!0||k.isBatchedMesh&&Re.batchingColor===!0&&k._colorsTexture===null||k.isBatchedMesh&&Re.batchingColor===!1&&k._colorsTexture!==null||k.isInstancedMesh&&Re.instancing===!1||!k.isInstancedMesh&&Re.instancing===!0||k.isSkinnedMesh&&Re.skinning===!1||!k.isSkinnedMesh&&Re.skinning===!0||k.isInstancedMesh&&Re.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Re.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Re.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Re.instancingMorph===!1&&k.morphTexture!==null||Re.envMap!==Ne||O.fog===!0&&Re.fog!==ve||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Z.numPlanes||Re.numIntersection!==Z.numIntersection)||Re.vertexAlphas!==He||Re.vertexTangents!==Ke||Re.morphTargets!==Ae||Re.morphNormals!==$e||Re.morphColors!==St||Re.morphTargetsCount!==Lt||Re.numLightProbeGrids!==Co(A.state.lightProbeGridArray)?nt=!0:(Re.outputColorSpace!==xe||Re.toneMapping!==dt)&&(ti=!0):(nt=!0,Re.__version=O.version);let It=Re.currentProgram;(nt===!0||ti===!0)&&(It=ti===!0?nd(O,P,k,xe,dt):ji(O,P,k),z&&O.isNodeMaterial&&z.onUpdateProgram(O,It,Re));let hs=!1,kn=!1,ni=!1;const Qe=It.getUniforms(),Ct=Re.uniforms;if(Se.useProgram(It.program)&&(hs=!0,kn=!0,ni=!0),O.id!==V&&(V=O.id,kn=!0),hs||X!==b){Se.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Qe.setValue(L,"projectionMatrix",b.projectionMatrix),Qe.setValue(L,"viewMatrix",b.matrixWorldInverse);const At=Qe.map.cameraPosition;At!==void 0&&At.setValue(L,Dt.setFromMatrixPosition(b.matrixWorld)),pt.logarithmicDepthBuffer&&Qe.setValue(L,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&Qe.setValue(L,"isOrthographic",b.isOrthographicCamera===!0),X!==b&&(X=b,kn=!0,ni=!0)}if(Re.needsLights&&(Ot.state.sunShadowMap.length>0&&Qe.setValue(L,"sunShadowMap",Ot.state.sunShadowMap,ze),Ot.state.directionalShadowMap.length>0&&Qe.setValue(L,"directionalShadowMap",Ot.state.directionalShadowMap,ze),Ot.state.spotShadowMap.length>0&&Qe.setValue(L,"spotShadowMap",Ot.state.spotShadowMap,ze),Ot.state.pointShadowMap.length>0&&Qe.setValue(L,"pointShadowMap",Ot.state.pointShadowMap,ze)),k.isSkinnedMesh){Qe.setOptional(L,k,"bindMatrix"),Qe.setOptional(L,k,"bindMatrixInverse");const gt=k.skeleton;gt&&(gt.boneTexture===null&&gt.computeBoneTexture(),Qe.setValue(L,"boneTexture",gt.boneTexture,ze))}k.isBatchedMesh&&(Qe.setOptional(L,k,"batchingTexture"),Qe.setValue(L,"batchingTexture",k._matricesTexture,ze),Qe.setOptional(L,k,"batchingIdTexture"),Qe.setValue(L,"batchingIdTexture",k._indirectTexture,ze),Qe.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Qe.setValue(L,"batchingColorTexture",k._colorsTexture,ze));const an=H.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&J.update(k,H,It),(kn||Re.receiveShadow!==k.receiveShadow)&&(Re.receiveShadow=k.receiveShadow,Qe.setValue(L,"receiveShadow",k.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Ct.envMapIntensity.value=P.environmentIntensity),Ct.dfgLUT!==void 0&&(Ct.dfgLUT.value=Lx()),kn){if(Qe.setValue(L,"toneMappingExposure",D.toneMappingExposure),Re.needsLights&&sd(Ct,ni),ve&&O.fog===!0&&he.refreshFogUniforms(Ct,ve),he.refreshMaterialUniforms(Ct,O,ae,pe,A.state.transmissionRenderTarget[b.id]),Re.needsLights&&Re.numLightProbeGrids>0){const gt=M;let At=0;for(const En of A.state.lightProbeGridArray)En.texture!==null&&(gt.textures[At]=En.texture,gt.min[At]=En.boundingBox.min,gt.max[At]=En.boundingBox.max,gt.resolution[At]=En.resolution,At++);for(const En in gt)gt[En].length=At;Ct.probesSH.value=gt.textures,Ct.probesMin.value=gt.min,Ct.probesMax.value=gt.max,Ct.probesResolution.value=gt.resolution}Zs.upload(L,No(Re),Ct,ze)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Zs.upload(L,No(Re),Ct,ze),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&Qe.setValue(L,"center",k.center),Qe.setValue(L,"modelViewMatrix",k.modelViewMatrix),Qe.setValue(L,"normalMatrix",k.normalMatrix),Qe.setValue(L,"modelMatrix",k.matrixWorld),O.uniformsGroups!==void 0){const gt=O.uniformsGroups;for(let At=0,En=gt.length;At<En;At++){const Lo=gt[At];Le.update(Lo,It),Le.bind(Lo,It)}}return It}function sd(b,P){b.ambientLightColor.needsUpdate=P,b.lightProbe.needsUpdate=P,b.sunLights.needsUpdate=P,b.sunLightShadows.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function ad(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(b,P,H){const O=Oe.get(b);O.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Oe.get(b.texture).__webglTexture=P,Oe.get(b.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:H,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,P){const H=Oe.get(b);H.__webglFramebuffer=P,H.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,H=0){ie=b,Y=P,G=H;let O=null,k=!1,ve=!1;if(b){const xe=Oe.get(b);if(xe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(L.FRAMEBUFFER,xe.__webglFramebuffer),ne.copy(b.viewport),we.copy(b.scissor),ce=b.scissorTest,Se.viewport(ne),Se.scissor(we),Se.setScissorTest(ce),V=-1;return}else if(xe.__webglFramebuffer===void 0)ze.setupRenderTarget(b);else if(xe.__hasExternalTextures)ze.rebindTextures(b,Oe.get(b.texture).__webglTexture,Oe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const He=b.depthTexture;if(xe.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(b.width!==He.image.width||b.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(b)}}const Ee=b.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);const Ne=Oe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ne[P])?O=Ne[P][H]:O=Ne[P],k=!0):b.samples>0&&ze.useMultisampledRTT(b)===!1?O=Oe.get(b).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[H]:O=Ne,ne.copy(b.viewport),we.copy(b.scissor),ce=b.scissorTest}else ne.copy(De).multiplyScalar(ae).floor(),we.copy(Be).multiplyScalar(ae).floor(),ce=te;if(H!==0&&(O=q),Se.bindFramebuffer(L.FRAMEBUFFER,O)&&Se.drawBuffers(b,O),Se.viewport(ne),Se.scissor(we),Se.setScissorTest(ce),k){const xe=Oe.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,xe.__webglTexture,H)}else if(ve){const xe=P;for(let Ee=0;Ee<b.textures.length;Ee++){const Ne=Oe.get(b.textures[Ee]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,H,xe)}}else if(b!==null&&H!==0){const xe=Oe.get(b.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xe.__webglTexture,H)}V=-1};function Do(b){const P=Oe.get(b);return(P.__readFormat!==b.format||P.__readType!==b.type)&&(P.__readFormat=b.format,P.__readType=b.type,P.__formatReadable=pt.textureFormatReadable(b.format),P.__typeReadable=pt.textureTypeReadable(b.type)),P}this.readRenderTargetPixels=function(b,P,H,O,k,ve,Te,xe=0){if(!(b&&b.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){Se.bindFramebuffer(L.FRAMEBUFFER,Ee);try{const Ne=b.textures[xe],He=Ne.format,Ke=Ne.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);const Ae=Do(Ne);if(Ae.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-O&&H>=0&&H<=b.height-k&&L.readPixels(P,H,O,k,de.convert(He),de.convert(Ke),ve)}finally{const Ne=ie!==null?Oe.get(ie).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=function(b,P,H,O,k,ve,Te,xe=0){return qe(this,null,function*(){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Oe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Ee=Ee[Te],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(P>=0&&P<=b.width-O&&H>=0&&H<=b.height-k){Se.bindFramebuffer(L.FRAMEBUFFER,Ee);const Ne=b.textures[xe],He=Ne.format,Ke=Ne.type;b.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+xe);const Ae=Do(Ne);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $e=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),L.readPixels(P,H,O,k,de.convert(He),de.convert(Ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);const St=ie!==null?Oe.get(ie).__webglFramebuffer:null;Se.bindFramebuffer(L.FRAMEBUFFER,St);const dt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),yield eh(L,dt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,$e),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer($e),L.deleteSync(dt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")})},this.copyFramebufferToTexture=function(b,P=null,H=0){const O=Math.pow(2,-H),k=Math.floor(b.image.width*O),ve=Math.floor(b.image.height*O),Te=P!==null?P.x:0,xe=P!==null?P.y:0;ze.setTexture2D(b,0),L.copyTexSubImage2D(L.TEXTURE_2D,H,0,0,Te,xe,k,ve),Se.unbindTexture()},this.copyTextureToTexture=function(b,P,H=null,O=null,k=0,ve=0){let Te,xe,Ee,Ne,He,Ke,Ae,$e,St;const dt=b.isCompressedTexture?b.mipmaps[ve]:b.image;if(H!==null)Te=H.max.x-H.min.x,xe=H.max.y-H.min.y,Ee=H.isBox3?H.max.z-H.min.z:1,Ne=H.min.x,He=H.min.y,Ke=H.isBox3?H.min.z:0;else{const Qe=Math.pow(2,-k);Te=Math.floor(dt.width*Qe),xe=Math.floor(dt.height*Qe),b.isDataArrayTexture?Ee=dt.depth:b.isData3DTexture?Ee=Math.floor(dt.depth*Qe):Ee=1,Ne=0,He=0,Ke=0}O!==null?(Ae=O.x,$e=O.y,St=O.z):(Ae=0,$e=0,St=0);const ct=de.convert(P.format),Lt=de.convert(P.type);let Re;P.isData3DTexture?(ze.setTexture3D(P,0),Re=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(ze.setTexture2DArray(P,0),Re=L.TEXTURE_2D_ARRAY):(ze.setTexture2D(P,0),Re=L.TEXTURE_2D),Se.activeTexture(L.TEXTURE0),Se.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),Se.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Se.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);const Ot=Se.getParameter(L.UNPACK_ROW_LENGTH),nt=Se.getParameter(L.UNPACK_IMAGE_HEIGHT),ti=Se.getParameter(L.UNPACK_SKIP_PIXELS),It=Se.getParameter(L.UNPACK_SKIP_ROWS),hs=Se.getParameter(L.UNPACK_SKIP_IMAGES);Se.pixelStorei(L.UNPACK_ROW_LENGTH,dt.width),Se.pixelStorei(L.UNPACK_IMAGE_HEIGHT,dt.height),Se.pixelStorei(L.UNPACK_SKIP_PIXELS,Ne),Se.pixelStorei(L.UNPACK_SKIP_ROWS,He),Se.pixelStorei(L.UNPACK_SKIP_IMAGES,Ke);const kn=b.isDataArrayTexture||b.isData3DTexture,ni=P.isDataArrayTexture||P.isData3DTexture;if(b.isDepthTexture){const Qe=Oe.get(b),Ct=Oe.get(P),an=Oe.get(Qe.__renderTarget),gt=Oe.get(Ct.__renderTarget);Se.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let At=0;At<Ee;At++)kn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.get(b).__webglTexture,k,Ke+At),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,ve,St+At)),L.blitFramebuffer(Ne,He,Ne+Te,He+xe,Ae,$e,Ae+Te,$e+xe,L.DEPTH_BUFFER_BIT,L.NEAREST);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Oe.has(b)){const Qe=Oe.get(b),Ct=Oe.get(P);Se.bindFramebuffer(L.READ_FRAMEBUFFER,N),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,W);for(let an=0;an<Ee;an++)kn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,k,Ke+an):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,k),ni?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ct.__webglTexture,ve,St+an):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,ve),k!==0?L.blitFramebuffer(Ne,He,Ne+Te,He+xe,Ae,$e,Ae+Te,$e+xe,L.COLOR_BUFFER_BIT,L.NEAREST):ni?L.copyTexSubImage3D(Re,ve,Ae,$e,St+an,Ne,He,Te,xe):L.copyTexSubImage2D(Re,ve,Ae,$e,Ne,He,Te,xe);Se.bindFramebuffer(L.READ_FRAMEBUFFER,null),Se.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ni?b.isDataTexture||b.isData3DTexture?L.texSubImage3D(Re,ve,Ae,$e,St,Te,xe,Ee,ct,Lt,dt.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Re,ve,Ae,$e,St,Te,xe,Ee,ct,dt.data):L.texSubImage3D(Re,ve,Ae,$e,St,Te,xe,Ee,ct,Lt,dt):b.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ve,Ae,$e,Te,xe,ct,Lt,dt.data):b.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ve,Ae,$e,dt.width,dt.height,ct,dt.data):L.texSubImage2D(L.TEXTURE_2D,ve,Ae,$e,Te,xe,ct,Lt,dt);Se.pixelStorei(L.UNPACK_ROW_LENGTH,Ot),Se.pixelStorei(L.UNPACK_IMAGE_HEIGHT,nt),Se.pixelStorei(L.UNPACK_SKIP_PIXELS,ti),Se.pixelStorei(L.UNPACK_SKIP_ROWS,It),Se.pixelStorei(L.UNPACK_SKIP_IMAGES,hs),ve===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Re),Se.unbindTexture()},this.initRenderTarget=function(b){Oe.get(b).__webglFramebuffer===void 0&&ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ze.setTextureCube(b,0):b.isData3DTexture?ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ze.setTexture2DArray(b,0):ze.setTexture2D(b,0),Se.unbindTexture()},this.resetState=function(){Y=0,G=0,ie=null,Se.reset(),fe.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}function Ux(){const[i,e]=re.useState(""),[t,n]=re.useState(!1),[s,a]=re.useState(!1),[o,l]=re.useState([]),[d,c]=re.useState(!1),p=re.useRef(null),g=ha(),f=()=>qe(this,null,function*(){if(n(!0),!d){a(!0);try{const u=sessionStorage.getItem("acb_documents_cache");if(u)try{const M=JSON.parse(u);if(Array.isArray(M)&&M.length>0){l(M),c(!0),a(!1);return}}catch(M){}const{cachedGetDocs:h}=yield Fe(()=>Promise.resolve().then(()=>gu),void 0),w=(yield h("documents_all",ea(tn,"documents"),6*60*60*1e3)).filter(M=>M.type!=="folder");l(w),c(!0);try{sessionStorage.setItem("acb_documents_cache",JSON.stringify(w))}catch(M){}}catch(u){}finally{a(!1)}}});re.useEffect(()=>{function u(h){p.current&&!p.current.contains(h.target)&&n(!1)}return document.addEventListener("mousedown",u),()=>document.removeEventListener("mousedown",u)},[p]);const m=Ie.useMemo(()=>{if(!i.trim())return[];const u=i.toLowerCase();return o.filter(h=>h.title&&h.title.toLowerCase().includes(u)||h.subject&&h.subject.toLowerCase().includes(u)).slice(0,8)},[i,o]),_=u=>{n(!1),e("");const h=u.category==="PYQ"?"/pyq":"/notes",y=u.branch?u.branch.toLowerCase():"",w=u.semester?String(u.semester):"";g(y&&w?`${h}/${y}/${w}`:y?`${h}/${y}`:h)},S=u=>{u.preventDefault(),i.trim()&&(n(!1),g(`/search/${encodeURIComponent(i.trim())}`),e(""))};return r.jsxs("div",{ref:p,className:"relative w-full max-w-md mx-auto z-50",children:[r.jsxs("form",{onSubmit:S,className:"relative group",children:[r.jsx(Ma,{className:"absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors z-10",size:18}),r.jsx("input",{type:"text",value:i,onChange:u=>e(u.target.value),onFocus:f,placeholder:"Search Notes, PYQs, Subjects...",className:"w-full bg-white/90 backdrop-blur border border-slate-200 focus:border-blue-500 rounded-xl py-2.5 pl-12 pr-4 text-sm font-semibold text-slate-800 outline-none shadow-sm transition-all placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/10"}),s&&r.jsx(_d,{className:"absolute right-4 top-1/2 -translate-y-1/2 text-blue-500 animate-spin",size:16})]}),t&&i.trim()&&r.jsx("div",{className:"absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200",children:m.length>0?r.jsxs("div",{className:"max-h-[300px] overflow-y-auto p-2 space-y-1",children:[m.map(u=>r.jsxs("button",{onClick:()=>_(u),className:"w-full flex items-start gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors text-left group",children:[r.jsx("div",{className:`p-2 rounded-lg shrink-0 ${u.category==="PYQ"?"bg-indigo-100 text-indigo-600":"bg-blue-100 text-blue-600"}`,children:u.category==="PYQ"?r.jsx(Qt,{size:16}):r.jsx(dn,{size:16})}),r.jsxs("div",{className:"min-w-0 flex-1",children:[r.jsx("h4",{className:"text-xs font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors",children:u.title}),r.jsxs("p",{className:"text-xs text-slate-500 font-medium truncate mt-0.5",children:[u.subject||"General"," • ",u.category||"NOTES"," • ",u.branch||"ALL"," ",u.semester?`SEM ${u.semester}`:""]})]}),r.jsx(vd,{size:14,className:"text-slate-300 group-hover:text-blue-500 opacity-0 group-hover:opacity-100 transition-all shrink-0 mt-1"})]},u.id)),r.jsx("div",{className:"pt-2 pb-1 border-t border-slate-100 px-2 mt-2",children:r.jsxs("button",{onClick:S,className:"w-full py-2 text-center text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center justify-center gap-1",children:['See all results for "',i,'" ',r.jsx(Ma,{size:14})]})})]}):s?null:r.jsxs("div",{className:"p-6 text-center",children:[r.jsx(Ma,{size:24,className:"mx-auto text-slate-300 mb-2"}),r.jsxs("p",{className:"text-xs font-bold text-slate-600",children:['No results found for "',i,'"']}),r.jsx("button",{onClick:S,className:"mt-3 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors",children:"Deep Search Entire Site"})]})})]})}const Fx=[{name:"MIT Muzaffarpur",code:"MIT",estd:"1954",location:"Muzaffarpur",slug:"mit-muzaffarpur"},{name:"BCE Bhagalpur",code:"BCE",estd:"1960",location:"Bhagalpur",slug:"bce-bhagalpur"},{name:"GCE Gaya",code:"GCE",estd:"2008",location:"Gaya",slug:"gce-gaya"},{name:"BCE Bakhtiyarpur",code:"BCEB",estd:"2016",location:"Patna",slug:"bce-bakhtiyarpur"},{name:"DCE Darbhanga",code:"DCE",estd:"2008",location:"Darbhanga",slug:"dce-darbhanga"},{name:"MCE Motihari",code:"MCE",estd:"2008",location:"Motihari",slug:"mce-motihari"}],Ox=[{tag:"FLAGSHIP · 65-Q CBT",title:"GATE 2027 Mock & PYQ Hub",desc:"30 subject papers, 2021–2026 PYQs, and authentic 180-minute CBT exam simulator.",to:"/gate-2027?tab=mock",cta:"Start Mock Test",gradient:"from-indigo-600 to-violet-700",icon:gn},{tag:"BEU MATERIAL · SEM 1–8",title:"Notes, Syllabus & PYQ Archive",desc:"Branch-wise verified notes, previous year questions, and official BEU syllabus.",to:"/notes",cta:"Open Notes Hub",gradient:"from-orange-500 to-amber-600",icon:dn},{tag:"STUDY TOOL · 75% RULE",title:"75% Attendance Guard",desc:"Track daily classes, calculate safe bunks, or see how many classes you need to recover.",to:"/attendance",cta:"Check Attendance",gradient:"from-emerald-600 to-teal-700",icon:no},{tag:"COUNSELLING · 38 COLLEGES",title:"UGEAC Cutoff & Rank Predictor",desc:"Explore all 38 Bihar Govt Engineering Colleges and predict your seat allotment.",to:"/ugeac-predictor",cta:"Predict College",gradient:"from-blue-600 to-cyan-600",icon:Ql},{tag:"EXAM PREP · CGPA",title:"BEU CGPA & SGPA Calculator",desc:"Instant semester SGPA and cumulative CGPA calculation tailored for BEU grading.",to:"/cgpa",cta:"Calculate CGPA",gradient:"from-rose-500 to-pink-600",icon:Pn},{tag:"PRODUCTIVITY · FOCUS",title:"Study Timer & BEU Notices",desc:"Pomodoro focus timer paired with live Bihar Engineering University exam notices.",to:"/study-timer",cta:"Launch Timer",gradient:"from-slate-800 to-slate-950",icon:Yn}],Bx=[{code:"CSE",name:"Computer Science",to:"/branch/cse"},{code:"ECE",name:"Electronics & Comm.",to:"/branch/ece"},{code:"EE",name:"Electrical Engg.",to:"/branch/ee"},{code:"ME",name:"Mechanical Engg.",to:"/branch/me"},{code:"CE",name:"Civil Engg.",to:"/branch/civil"}];function kx(){const{currentUser:i}=mi(),e=re.useRef(null),t=re.useRef(null);re.useEffect(()=>{const s=e.current;if(!s)return;const a=s.clientWidth||window.innerWidth,o=s.clientHeight||600,l=new vh,d=new cn(55,a/o,.1,100);d.position.set(0,1.5,6);const c=new Ix({alpha:!0,antialias:!0});c.setSize(a,o),c.setPixelRatio(Math.min(window.devicePixelRatio,2)),s.innerHTML="",s.appendChild(c.domElement);const p=420,g=new On,f=new Float32Array(p*3);for(let w=0;w<p;w++)f[w*3]=(Math.random()-.5)*16,f[w*3+1]=(Math.random()-.5)*6,f[w*3+2]=(Math.random()-.5)*10;g.setAttribute("position",new Jn(f,3));const m=new Bc({color:16498468,size:.06,transparent:!0,opacity:.7}),_=new Nh(g,m);l.add(_);let S,u=0;const h=()=>{u+=.008,_.rotation.y=u*.25,_.rotation.x=Math.sin(u)*.08,c.render(l,d),S=requestAnimationFrame(h)};h();const y=()=>{if(!s)return;const w=s.clientWidth,M=s.clientHeight;d.aspect=w/M,d.updateProjectionMatrix(),c.setSize(w,M)};return window.addEventListener("resize",y),()=>{cancelAnimationFrame(S),window.removeEventListener("resize",y),c.dispose(),g.dispose(),m.dispose()}},[]);const n=s=>{t.current&&t.current.scrollBy({left:s*340,behavior:"smooth"})};return r.jsxs("div",{className:"min-h-screen bg-slate-50 text-slate-900 flex flex-col",children:[r.jsx(oc,{title:"Apna College Bihar — BEU Material, GATE 2027 CBT & 38 Govt Colleges",description:"Bihar's #1 Engineering Prep Platform for BEU Semester 1–8 Notes, GATE 2027 65-Q CBT Simulator, 75% Attendance Guard, and UGEAC 38 Govt Colleges."}),r.jsxs("div",{className:"md:hidden flex items-center justify-between px-4 py-2.5 bg-white border-b border-slate-200",children:[r.jsx("span",{className:"font-bold text-sm text-slate-900",children:"Apna College Bihar"}),r.jsxs(Ce,{to:i?"/profile":"/login",className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold",children:[i?r.jsx(Sd,{className:"w-3.5 h-3.5"}):r.jsx(bd,{className:"w-3.5 h-3.5"}),i?"My Profile":"Login"]})]}),r.jsxs("div",{className:"bg-gradient-to-r from-orange-600 via-amber-500 to-orange-600 text-white text-xs font-bold py-2 px-4 text-center flex items-center justify-center gap-2",children:[r.jsx(Md,{className:"w-3.5 h-3.5 shrink-0"}),r.jsx("span",{children:"GATE 2027 65-Q CBT Simulator LIVE · BEU Sem 1–8 Notes Updated · UGEAC 38 Govt Colleges"})]}),r.jsxs("section",{className:"relative min-h-[78vh] flex items-center bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white overflow-hidden",children:[r.jsx("div",{ref:e,className:"absolute inset-0 w-full h-full pointer-events-none"}),r.jsxs("div",{className:"relative max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-14 text-center space-y-7",children:[r.jsxs("div",{className:"inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-amber-300 text-xs font-bold backdrop-blur",children:[r.jsx(Qs,{className:"w-3.5 h-3.5"}),"BIHAR'S #1 ENGINEERING PREP PLATFORM"]}),r.jsx("h1",{className:"text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] max-w-4xl mx-auto",children:"Crack BEU Semesters & GATE 2027 With Confidence."}),r.jsx("p",{className:"text-slate-300 text-base sm:text-lg max-w-2xl mx-auto",children:"Verified Semester 1–8 notes, 30-paper GATE 2027 CBT mock tests, 75% attendance guard, and UGEAC 38-college predictor—built for Bihar's engineers."}),r.jsx("div",{className:"max-w-xl mx-auto text-slate-900",children:r.jsx(Ux,{})}),r.jsx("div",{className:"flex flex-wrap justify-center gap-2 pt-1",children:Bx.map(s=>r.jsxs(Ce,{to:s.to,className:"px-4 py-2 rounded-full bg-white/10 hover:bg-amber-400 hover:text-slate-950 border border-white/20 text-xs font-bold transition",children:[s.code," · ",s.name]},s.code))}),r.jsxs("div",{className:"flex flex-wrap justify-center gap-3 pt-2",children:[r.jsxs(Ce,{to:"/gate-2027?tab=mock",className:"px-7 py-3.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-sm shadow-lg shadow-amber-400/20 inline-flex items-center gap-2 transition",children:["Start GATE 2027 Mock Test",r.jsx(js,{className:"w-4 h-4"})]}),r.jsx(Ce,{to:"/notes",className:"px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-sm transition",children:"Browse BEU Notes"})]})]})]}),r.jsxs("section",{className:"max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 space-y-5",children:[r.jsxs("div",{className:"flex items-center justify-between",children:[r.jsxs("div",{children:[r.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-orange-600",children:"Explore Workspaces"}),r.jsx("h2",{className:"text-2xl sm:text-3xl font-black text-slate-900 mt-0.5",children:"Swipe Through All Features"})]}),r.jsxs("div",{className:"flex items-center gap-2",children:[r.jsx("button",{type:"button",onClick:()=>n(-1),"aria-label":"Scroll left",className:"p-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-400 shadow-sm",children:r.jsx(nc,{className:"w-4 h-4"})}),r.jsx("button",{type:"button",onClick:()=>n(1),"aria-label":"Scroll right",className:"p-2.5 rounded-full bg-white border border-slate-200 hover:border-slate-400 shadow-sm",children:r.jsx(Jl,{className:"w-4 h-4"})})]})]}),r.jsx("div",{ref:t,className:"flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 scrollbar-hide",style:{scrollbarWidth:"none"},children:Ox.map(s=>{const a=s.icon;return r.jsxs(Ce,{to:s.to,className:`snap-start shrink-0 w-[300px] sm:w-[340px] rounded-3xl p-6 text-white bg-gradient-to-br ${s.gradient} shadow-lg hover:-translate-y-1 transition duration-200 flex flex-col justify-between min-h-[230px]`,children:[r.jsxs("div",{className:"space-y-3",children:[r.jsxs("div",{className:"flex items-center justify-between",children:[r.jsx("span",{className:"text-[11px] font-bold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-full",children:s.tag}),r.jsx(a,{className:"w-5 h-5 opacity-90"})]}),r.jsx("h3",{className:"text-xl font-black leading-snug",children:s.title}),r.jsx("p",{className:"text-xs text-white/85 leading-relaxed",children:s.desc})]}),r.jsxs("div",{className:"pt-4 inline-flex items-center gap-1.5 text-xs font-black",children:[s.cta," ",r.jsx(js,{className:"w-3.5 h-3.5"})]})]},s.title)})})]}),r.jsxs("section",{className:"max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-14 space-y-5",children:[r.jsxs("div",{className:"flex items-center justify-between",children:[r.jsxs("div",{children:[r.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-indigo-600",children:"UGEAC Directory"}),r.jsx("h2",{className:"text-2xl font-black text-slate-900 mt-0.5",children:"38 Bihar Govt Engineering Colleges"})]}),r.jsxs(Ce,{to:"/colleges",className:"text-xs font-bold text-indigo-600 hover:underline inline-flex items-center gap-1",children:["View All 38 ",r.jsx(js,{className:"w-3.5 h-3.5"})]})]}),r.jsx("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-4",children:Fx.map(s=>r.jsxs(Ce,{to:`/colleges/${s.slug}`,className:"bg-white border border-slate-200 rounded-2xl p-4 flex items-center justify-between hover:border-indigo-400 hover:shadow-sm transition",children:[r.jsxs("div",{children:[r.jsx("div",{className:"font-bold text-sm text-slate-900",children:s.name}),r.jsxs("div",{className:"text-xs text-slate-500 flex items-center gap-1 mt-0.5",children:[r.jsx(yd,{className:"w-3 h-3"})," ",s.location," · Estd. ",s.estd]})]}),r.jsx("span",{className:"px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-mono text-xs font-bold",children:s.code})]},s.slug))})]}),r.jsxs("footer",{className:"mt-auto bg-slate-950 text-slate-400 border-t border-slate-800",children:[r.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-xs",children:[r.jsxs("div",{className:"space-y-3",children:[r.jsx("div",{className:"font-black text-base text-white",children:"Apna College Bihar"}),r.jsx("p",{className:"leading-relaxed text-slate-400",children:"Bihar's #1 engineering prep platform for BEU Semester 1–8 students, GATE 2027 aspirants, and UGEAC counselling."})]}),r.jsxs("div",{className:"space-y-2",children:[r.jsx("div",{className:"font-bold text-white uppercase tracking-wider",children:"BEU Material"}),r.jsxs("div",{className:"flex flex-col gap-1.5",children:[r.jsx(Ce,{to:"/notes",className:"hover:text-white",children:"Notes Hub"}),r.jsx(Ce,{to:"/syllabus",className:"hover:text-white",children:"BEU Syllabus"}),r.jsx(Ce,{to:"/pyq",className:"hover:text-white",children:"PYQ Archive"}),r.jsx(Ce,{to:"/cgpa",className:"hover:text-white",children:"CGPA Calculator"})]})]}),r.jsxs("div",{className:"space-y-2",children:[r.jsx("div",{className:"font-bold text-white uppercase tracking-wider",children:"GATE & Study"}),r.jsxs("div",{className:"flex flex-col gap-1.5",children:[r.jsx(Ce,{to:"/gate-2027",className:"hover:text-white",children:"GATE 2027 Hub"}),r.jsx(Ce,{to:"/gate-2027?tab=mock",className:"hover:text-white",children:"65-Q CBT Simulator"}),r.jsx(Ce,{to:"/attendance",className:"hover:text-white",children:"75% Attendance Guard"}),r.jsx(Ce,{to:"/study-timer",className:"hover:text-white",children:"Study Timer"})]})]}),r.jsxs("div",{className:"space-y-2",children:[r.jsx("div",{className:"font-bold text-white uppercase tracking-wider",children:"Counselling"}),r.jsxs("div",{className:"flex flex-col gap-1.5",children:[r.jsx(Ce,{to:"/colleges",className:"hover:text-white",children:"38 Govt Colleges"}),r.jsx(Ce,{to:"/ugeac-predictor",className:"hover:text-white",children:"UGEAC Predictor"}),r.jsx(Ce,{to:"/notices",className:"hover:text-white",children:"BEU Notices"})]})]})]}),r.jsxs("div",{className:"border-t border-slate-800/80 py-4 px-4 text-center text-[11px] text-slate-500",children:["© ",new Date().getFullYear()," Apna College Bihar · Built for Bihar Engineering Students"]})]})]})}const zx=Ie.lazy(()=>Fe(()=>import("./HomeOverview.fbc274dd.js"),["assets/HomeOverview.fbc274dd.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),Vl=Ie.lazy(()=>Fe(()=>import("./AppHub.e80de98b.js"),["assets/AppHub.e80de98b.js","assets/capacitor.5c152815.js","assets/vendor.a835d08e.js","assets/AppIconTile.f8746d7c.js","assets/firebase.6bc88c90.js"])),Gx=Ie.lazy(()=>Fe(()=>import("./Login.1221ca18.js"),["assets/Login.1221ca18.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),Hx=Ie.lazy(()=>Fe(()=>import("./Signup.2772f42a.js"),["assets/Signup.2772f42a.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),Vx=Ie.lazy(()=>Fe(()=>import("./Author.a5afec85.js"),["assets/Author.a5afec85.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),jx=Ie.lazy(()=>Fe(()=>import("./Notifications.7bc314d8.js"),["assets/Notifications.7bc314d8.js","assets/capacitor.5c152815.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js"])),Wx=Ie.lazy(()=>Fe(()=>import("./UgeacPredictor.053ddb21.js"),["assets/UgeacPredictor.053ddb21.js","assets/capacitor.5c152815.js","assets/vendor.a835d08e.js","assets/jspdf.es.min.bde71b7e.js","assets/UgeacData.1d64c472.js","assets/pdfHelper.6785c23c.js","assets/useScrollToTop.1cb0c6f4.js","assets/firebase.6bc88c90.js","assets/UgeacPredictor.189646ad.css"])),tr=Ie.lazy(()=>Fe(()=>import("./Notes.b90a485a.js"),["assets/Notes.b90a485a.js","assets/capacitor.5c152815.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/dataCache.fe1bd5cf.js","assets/notesDefaultData.700e5d47.js","assets/BranchShortcutGrid.a6fc766a.js","assets/branches.00febbe0.js","assets/AppIconTile.f8746d7c.js"])),nr=Ie.lazy(()=>Fe(()=>import("./PYQ.debd8d27.js"),["assets/PYQ.debd8d27.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js","assets/dataCache.fe1bd5cf.js","assets/BranchShortcutGrid.a6fc766a.js","assets/branches.00febbe0.js","assets/AppIconTile.f8746d7c.js"])),Ni=Ie.lazy(()=>Fe(()=>import("./BeuSyllabus.9d4dd293.js"),["assets/BeuSyllabus.9d4dd293.js","assets/capacitor.5c152815.js","assets/vendor.a835d08e.js","assets/jspdf.es.min.bde71b7e.js","assets/firebase.6bc88c90.js","assets/branches.00febbe0.js","assets/BranchShortcutGrid.a6fc766a.js","assets/AppIconTile.f8746d7c.js","assets/useScrollToTop.1cb0c6f4.js","assets/syllabusData.67bf37f0.js"])),Xx=Ie.lazy(()=>Fe(()=>import("./BeuCgpa.1d3c81a8.js"),["assets/BeuCgpa.1d3c81a8.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js","assets/useScrollToTop.1cb0c6f4.js"])),qx=Ie.lazy(()=>Fe(()=>import("./StudyDashboard.a7d01011.js"),["assets/StudyDashboard.a7d01011.js","assets/capacitor.5c152815.js","assets/vendor.a835d08e.js","assets/useScrollToTop.1cb0c6f4.js","assets/firebase.6bc88c90.js"])),Yx=Ie.lazy(()=>Fe(()=>import("./StudyResources.7ab402d6.js"),["assets/StudyResources.7ab402d6.js","assets/capacitor.5c152815.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js"])),Kx=Ie.lazy(()=>Fe(()=>import("./GateHub.7bf4b85c.js"),["assets/GateHub.7bf4b85c.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js","assets/gate2027Data.716e7aee.js","assets/useScrollToTop.1cb0c6f4.js"])),$x=Ie.lazy(()=>Fe(()=>import("./ScientificCalc.05a8b372.js"),["assets/ScientificCalc.05a8b372.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),Zx=Ie.lazy(()=>Fe(()=>import("./AdminPanel.699ae946.js"),["assets/AdminPanel.699ae946.js","assets/capacitor.5c152815.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/mentorshipSync.0a6821a5.js","assets/syllabusData.67bf37f0.js","assets/gate2027Data.716e7aee.js"])),Jx=Ie.lazy(()=>Fe(()=>import("./Achievements.5af21487.js"),["assets/Achievements.5af21487.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),Qx=Ie.lazy(()=>Fe(()=>import("./Group.be91b22e.js"),["assets/Group.be91b22e.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),e0=Ie.lazy(()=>Fe(()=>import("./GroupDetail.b8adc299.js"),["assets/GroupDetail.b8adc299.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),t0=Ie.lazy(()=>Fe(()=>import("./Timetable.07b25015.js"),["assets/Timetable.07b25015.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),n0=Ie.lazy(()=>Fe(()=>import("./Attendance.077e1909.js"),["assets/Attendance.077e1909.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js","assets/useScrollToTop.1cb0c6f4.js"])),jl=Ie.lazy(()=>Fe(()=>import("./FreeMentorship.9783f88b.js"),["assets/FreeMentorship.9783f88b.js","assets/vendor.a835d08e.js","assets/mentorshipSync.0a6821a5.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),Wl=Ie.lazy(()=>Fe(()=>import("./PersonalManager.f03d53af.js"),["assets/PersonalManager.f03d53af.js","assets/vendor.a835d08e.js","assets/useScrollToTop.1cb0c6f4.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),i0=Ie.lazy(()=>Fe(()=>import("./Calendar.362b9247.js"),["assets/Calendar.362b9247.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),s0=Ie.lazy(()=>Fe(()=>import("./PrivacyPolicy.6b87b2e7.js"),["assets/PrivacyPolicy.6b87b2e7.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),a0=Ie.lazy(()=>Fe(()=>import("./Terms.654dc558.js"),["assets/Terms.654dc558.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),r0=Ie.lazy(()=>Fe(()=>import("./DeleteAccount.c4dfc849.js"),["assets/DeleteAccount.c4dfc849.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),o0=Ie.lazy(()=>Fe(()=>import("./About.22b4419a.js"),["assets/About.22b4419a.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),l0=Ie.lazy(()=>Fe(()=>import("./LectureFinder.d404ccdf.js"),["assets/LectureFinder.d404ccdf.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),c0=Ie.lazy(()=>Fe(()=>import("./Contact.a644bef3.js"),["assets/Contact.a644bef3.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),d0=Ie.lazy(()=>Fe(()=>import("./SearchSEO.fc0ee822.js"),["assets/SearchSEO.fc0ee822.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),u0=Ie.lazy(()=>Fe(()=>import("./DMCAPolicy.6ec29378.js"),["assets/DMCAPolicy.6ec29378.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),h0=Ie.lazy(()=>Fe(()=>import("./Disclaimer.173e26fa.js"),["assets/Disclaimer.173e26fa.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),Xl=Ie.lazy(()=>Fe(()=>import("./BeuToolSEO.bac989fe.js"),["assets/BeuToolSEO.bac989fe.js","assets/vendor.a835d08e.js","assets/Attendance.077e1909.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js","assets/useScrollToTop.1cb0c6f4.js","assets/Timetable.07b25015.js","assets/BeuCgpa.1d3c81a8.js"])),ql=Ie.lazy(()=>Fe(()=>import("./FeatureSEO.4ee39fe2.js"),["assets/FeatureSEO.4ee39fe2.js","assets/vendor.a835d08e.js","assets/StudyDashboard.a7d01011.js","assets/capacitor.5c152815.js","assets/useScrollToTop.1cb0c6f4.js","assets/firebase.6bc88c90.js","assets/Group.be91b22e.js","assets/StudyResources.7ab402d6.js","assets/ScientificCalc.05a8b372.js","assets/PersonalManager.f03d53af.js"])),Yl=Ie.lazy(()=>Fe(()=>import("./CollegeProfile.215c5d19.js"),["assets/CollegeProfile.215c5d19.js","assets/vendor.a835d08e.js","assets/collegeData.e82374e0.js","assets/UgeacData.1d64c472.js","assets/useScrollToTop.1cb0c6f4.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),Gs=Ie.lazy(()=>Fe(()=>import("./BranchHub.036f1f53.js"),["assets/BranchHub.036f1f53.js","assets/vendor.a835d08e.js","assets/branches.00febbe0.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),f0=Ie.lazy(()=>Fe(()=>import("./UgeacInfo.70e86146.js"),["assets/UgeacInfo.70e86146.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),Kl=Ie.lazy(()=>Fe(()=>import("./SubjectPage.d6412474.js"),["assets/SubjectPage.d6412474.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js","assets/notesDefaultData.700e5d47.js"])),p0=Ie.lazy(()=>Fe(()=>import("./HackathonHub.8e268153.js"),["assets/HackathonHub.8e268153.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js","assets/useScrollToTop.1cb0c6f4.js"])),m0=Ie.lazy(()=>Fe(()=>import("./SitemapDirectory.2007f212.js"),["assets/SitemapDirectory.2007f212.js","assets/vendor.a835d08e.js","assets/UgeacData.1d64c472.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),g0=Ie.lazy(()=>Fe(()=>import("./CollegeDirectory.9f588e75.js"),["assets/CollegeDirectory.9f588e75.js","assets/vendor.a835d08e.js","assets/collegeData.e82374e0.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),ir=Ie.lazy(()=>Fe(()=>import("./CompareColleges.c1847d9a.js"),["assets/CompareColleges.c1847d9a.js","assets/vendor.a835d08e.js","assets/UgeacData.1d64c472.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),x0=Ie.lazy(()=>Fe(()=>import("./PercentilePredictor.5bb1cc9e.js"),["assets/PercentilePredictor.5bb1cc9e.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),_0=Ie.lazy(()=>Fe(()=>import("./Blog.ad773708.js"),["assets/Blog.ad773708.js","assets/vendor.a835d08e.js","assets/blogPosts.2ca48da2.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),v0=Ie.lazy(()=>Fe(()=>import("./BlogPost.0b8f2299.js"),["assets/BlogPost.0b8f2299.js","assets/vendor.a835d08e.js","assets/blogPosts.2ca48da2.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),S0=Ie.lazy(()=>Fe(()=>import("./NotFound.937b6822.js"),["assets/NotFound.937b6822.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"])),b0=Ie.lazy(()=>Fe(()=>import("./ShortLinkResolver.117aa9d1.js"),["assets/ShortLinkResolver.117aa9d1.js","assets/vendor.a835d08e.js","assets/firebase.6bc88c90.js","assets/capacitor.5c152815.js"])),M0=Ie.lazy(()=>Fe(()=>import("./DownloadPage.8caf4b48.js"),["assets/DownloadPage.8caf4b48.js","assets/vendor.a835d08e.js","assets/capacitor.5c152815.js","assets/firebase.6bc88c90.js"]));typeof window!="undefined"&&window.addEventListener("vite:preloadError",i=>{i.preventDefault();const e=sessionStorage.getItem("chunk_reload_attempted"),t=Date.now();(!e||t-parseInt(e,10)>1e4)&&(sessionStorage.setItem("chunk_reload_attempted",t.toString()),window.location.reload())});class y0 extends Ie.Component{constructor(e){super(e),this.state={hasError:!1,error:null}}static getDerivedStateFromError(e){return{hasError:!0,error:e}}componentDidCatch(e,t){if(/Loading chunk|Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed/i.test((e==null?void 0:e.message)||"")){const s=sessionStorage.getItem("chunk_reload_attempted"),a=Date.now();(!s||a-parseInt(s,10)>1e4)&&(sessionStorage.setItem("chunk_reload_attempted",a.toString()),window.location.reload())}}render(){return this.state.hasError?r.jsxs("div",{className:"min-h-[70vh] flex flex-col items-center justify-center p-6 text-center bg-white text-slate-900",children:[r.jsx("div",{className:"w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mb-4 shadow-sm",children:r.jsx(ic,{size:28})}),r.jsx("h2",{className:"text-xl font-black text-slate-900 mb-2",children:"Interface Updated"}),r.jsx("p",{className:"text-xs text-slate-600 max-w-md mb-6 leading-relaxed",children:"A new update of Apna College Bihar was deployed. Click below to load the latest version."}),r.jsx("button",{onClick:()=>qe(this,null,function*(){sessionStorage.removeItem("chunk_reload_attempted");try{if("caches"in window){const e=yield caches.keys();yield Promise.all(e.map(t=>caches.delete(t)))}if("serviceWorker"in navigator){const e=yield navigator.serviceWorker.getRegistrations();yield Promise.all(e.map(t=>t.unregister()))}}catch(e){}window.location.reload()}),className:"px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md active:scale-95 cursor-pointer",children:"Refresh Now"})]}):this.props.children}}function E0(){return r.jsxs("div",{className:"min-h-screen bg-[#0a0f1d] flex flex-col items-center justify-center",children:[r.jsx("div",{className:"w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mb-4"}),r.jsx("p",{className:"text-[10px] font-black text-slate-500 uppercase tracking-widest animate-pulse",children:"Loading Interface..."})]})}function w0(){const{user:i,loading:e,updateProfileData:t,logout:n}=mi(),[s,a]=re.useState("form"),[o,l]=re.useState(""),[d,c]=re.useState(""),[p,g]=re.useState(""),[f,m]=re.useState(""),[_,S]=re.useState(""),[u,h]=re.useState(""),[y,w]=re.useState(""),[M,R]=re.useState(!1),[A,x]=re.useState(!1),[E,U]=re.useState(!1);if(re.useEffect(()=>{i&&(l(i.name&&i.name!=="Scholar"?i.name:""),c(i.collegeName||""),g(i.district||""),m(i.phone&&i.phone!=="NOT LINKED"?i.phone:""),S(i.branch||""),h(i.admissionYear||""),w(i.dob||""),!!(i.phone&&i.phone!=="NOT LINKED"&&i.collegeName)&&i.wantsCall===void 0?a("call"):a("form"))},[i]),re.useEffect(()=>{if(!i||e){U(!1);return}const X=setTimeout(()=>{U(!0)},1e3);return()=>clearTimeout(X)},[i,e]),e||!i||!E)return null;const D=((i==null?void 0:i.email)||"").trim().toLowerCase(),I=((i==null?void 0:i.role)||"").trim().toUpperCase(),z=D==="prince86944@gmail.com"||D==="prince8694@gmail.com"||I==="SUPER_ADMIN"||I==="ADMIN"||(i==null?void 0:i.role)==="admin"||(i==null?void 0:i.role)==="super_admin",q=!!(i!=null&&i.phone&&typeof i.phone=="string"&&i.phone.replace(/\D/g,"").length===10&&i.phone!=="NOT LINKED"),N=!!(i!=null&&i.collegeName&&typeof i.collegeName=="string"&&i.collegeName.trim()!==""&&i.collegeName!=="N/A"),W=(i==null?void 0:i.profileCompleted)===!0||(i==null?void 0:i.profileCompleted)==="true",Y=(i==null?void 0:i.wantsCall)!==void 0;if(!(i&&!z&&!A&&(!W||!q||!N||!Y)))return null;const ie=X=>qe(this,null,function*(){if(X.preventDefault(),!o.trim())return yt.error("Kripya apna poora naam daalein!");if(!d.trim())return yt.error("Kripya apne college ka naam daalein!");if(!p.trim())return yt.error("Kripya apna district/jila daalein!");if(!_.trim())return yt.error("Kripya apni branch daalein!");if(!u.trim())return yt.error("Kripya admission batch year daalein!");if(!y.trim())return yt.error("Kripya date of birth chunein!");const ne=f.replace(/\D/g,"").trim();if(ne.length!==10)return yt.error("Kripya valid 10-digit mobile number daalein!");R(!0);try{yield t({name:o.trim(),collegeName:d.trim(),district:p.trim(),branch:_.trim().toUpperCase(),admissionYear:u.trim(),dob:y.trim(),phone:ne}),yt.success("Details save ho gayi!"),a("call")}catch(we){yt.error("Failed to save details. Dobara try karein.")}finally{R(!1)}}),V=X=>qe(this,null,function*(){R(!0);try{yield t({wantsCall:X,callRequestedAt:X?new Date().toISOString():null,profileCompleted:!0}),localStorage.setItem("profile_prompt_dismissed","true"),x(!0),X?yt.success("Call Request Registered! Hamari team aapse jald connect karegi"):yt.success("Profile setup complete! Welcome to Apna College Bihar")}catch(ne){yt.error("Failed to save call preference. Try again.")}finally{R(!1)}});return r.jsx("div",{className:"fixed inset-0 z-[99999] bg-[#0a0f1d]/90 backdrop-blur-md flex items-center justify-center p-4 font-['Inter'] animate-in fade-in duration-300",children:r.jsxs("div",{className:"bg-white border border-slate-200/60 p-6 md:p-9 rounded-[2.5rem] shadow-2xl max-w-[460px] w-full relative overflow-hidden group",children:[r.jsx("div",{className:"absolute -top-10 -right-10 w-36 h-36 bg-blue-500/10 blur-[50px] rounded-full pointer-events-none"}),r.jsx("div",{className:"absolute -bottom-10 -left-10 w-36 h-36 bg-emerald-500/10 blur-[50px] rounded-full pointer-events-none"}),r.jsxs("div",{className:"relative z-10 flex flex-col items-center",children:[s==="form"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-600 flex items-center justify-center mb-4",children:r.jsx(no,{size:32})}),r.jsx("h2",{className:"text-xl md:text-2xl font-[1000] text-center text-slate-900 uppercase tracking-tight mb-1",children:"Profile Setup"}),r.jsx("p",{className:"text-slate-500 text-xs font-medium text-center mb-5 leading-relaxed",children:"Apna college aur contact details bharein taaki aapka portal access aur notes secure ho sakein."}),r.jsxs("form",{onSubmit:ie,className:"w-full space-y-3 max-h-[55vh] overflow-y-auto px-1 scrollbar-hide pb-2",children:[r.jsxs("div",{children:[r.jsx("label",{className:"block text-[9.5px] font-black text-slate-400 uppercase tracking-widest mb-1",children:"Full Name"}),r.jsx("input",{type:"text",value:o,onChange:X=>l(X.target.value),placeholder:"YOUR FULL NAME",className:"w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl p-3 text-slate-900 text-xs font-bold outline-none transition-all placeholder:text-slate-400",required:!0})]}),r.jsxs("div",{children:[r.jsx("label",{className:"block text-[9.5px] font-black text-slate-400 uppercase tracking-widest mb-1",children:"College Name"}),r.jsx("input",{type:"text",value:d,onChange:X=>c(X.target.value),placeholder:"e.g. BCE Bhagalpur / MIT Muzaffarpur",className:"w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl p-3 text-slate-900 text-xs font-bold outline-none transition-all placeholder:text-slate-400",required:!0})]}),r.jsxs("div",{children:[r.jsx("label",{className:"block text-[9.5px] font-black text-slate-400 uppercase tracking-widest mb-1",children:"Home District"}),r.jsx("input",{type:"text",value:p,onChange:X=>g(X.target.value),placeholder:"e.g. Patna / Gaya / Bhagalpur",className:"w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl p-3 text-slate-900 text-xs font-bold outline-none transition-all placeholder:text-slate-400",required:!0})]}),r.jsxs("div",{className:"flex gap-3",children:[r.jsxs("div",{className:"flex-1",children:[r.jsx("label",{className:"block text-[9.5px] font-black text-slate-400 uppercase tracking-widest mb-1",children:"Branch"}),r.jsx("input",{type:"text",value:_,onChange:X=>S(X.target.value),placeholder:"e.g. CSE / ECE",className:"w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl p-3 text-slate-900 text-xs font-bold outline-none transition-all placeholder:text-slate-400",required:!0})]}),r.jsxs("div",{className:"flex-1",children:[r.jsx("label",{className:"block text-[9.5px] font-black text-slate-400 uppercase tracking-widest mb-1",children:"Batch / Year"}),r.jsx("input",{type:"text",value:u,onChange:X=>h(X.target.value.replace(/\D/g,"").slice(0,4)),placeholder:"e.g. 2024",className:"w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl p-3 text-slate-900 text-xs font-bold outline-none transition-all placeholder:text-slate-400",required:!0})]})]}),r.jsxs("div",{className:"flex gap-3",children:[r.jsxs("div",{className:"flex-1",children:[r.jsx("label",{className:"block text-[9.5px] font-black text-slate-400 uppercase tracking-widest mb-1",children:"Date of Birth"}),r.jsx("input",{type:"date",value:y,onChange:X=>w(X.target.value),className:"w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl p-3 text-slate-900 text-xs font-bold outline-none transition-all",required:!0})]}),r.jsxs("div",{className:"flex-1",children:[r.jsx("label",{className:"block text-[9.5px] font-black text-slate-400 uppercase tracking-widest mb-1",children:"Mobile No. (10-Digit)"}),r.jsx("div",{className:"relative flex items-center",children:r.jsx("input",{type:"tel",value:f,onChange:X=>m(X.target.value.replace(/\D/g,"").slice(0,10)),placeholder:"9876543210",className:"w-full bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded-xl p-3 text-slate-900 text-xs font-bold outline-none transition-all placeholder:text-slate-400",required:!0})})]})]}),r.jsx("button",{type:"submit",disabled:M,className:"w-full bg-blue-600 hover:bg-blue-500 text-white font-[1000] py-4 rounded-xl shadow-lg shadow-blue-600/30 transition-all active:scale-95 text-xs tracking-widest uppercase mt-4 disabled:opacity-50 cursor-pointer",children:M?"Saving details...":"Save & Continue"})]})]}),s==="call"&&r.jsxs(r.Fragment,{children:[r.jsx("div",{className:"w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 text-white flex items-center justify-center mb-4 shadow-lg shadow-emerald-500/30",children:r.jsx(Js,{size:30})}),r.jsx("h2",{className:"text-xl md:text-2xl font-[1000] text-center text-slate-900 uppercase tracking-tight mb-1.5",children:"Free Guidance Call?"}),r.jsxs("p",{className:"text-slate-600 text-xs font-medium text-center mb-6 leading-relaxed px-2",children:["Kya aapko BEU semester guidance, notes ya engineering doubt help ke liye humari expert team se ",r.jsx("b",{className:"text-emerald-700",children:"FREE guidance call"})," chahiye?"]}),r.jsxs("div",{className:"space-y-3 w-full mb-4",children:[r.jsxs("button",{type:"button",onClick:()=>V(!0),disabled:M,className:"w-full flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-[900] shadow-md shadow-emerald-500/25 transition-all hover:scale-[1.02] active:scale-95 cursor-pointer text-left group/yes",children:[r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx("div",{className:"w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0",children:r.jsx(Js,{size:20,className:"text-white"})}),r.jsxs("div",{children:[r.jsx("div",{className:"text-sm font-extrabold uppercase tracking-wide",children:"YES, Call Me (हाँ, Call Karein)"}),r.jsxs("div",{className:"text-[11px] text-emerald-100 font-medium",children:["Senior mentor will guide you on +91 ",f||(i==null?void 0:i.phone)||"Mobile"]})]})]}),r.jsx("span",{className:"text-xs bg-white text-emerald-800 font-black px-2.5 py-1 rounded-lg shrink-0 group-hover/yes:translate-x-1 transition-transform",children:"YES"})]}),r.jsxs("button",{type:"button",onClick:()=>V(!1),disabled:M,className:"w-full flex items-center justify-between p-3.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-all hover:scale-[1.01] active:scale-95 cursor-pointer text-left border border-slate-200/80 group/no",children:[r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx("div",{className:"w-9 h-9 rounded-xl bg-slate-200 text-slate-500 flex items-center justify-center shrink-0",children:"✕"}),r.jsxs("div",{children:[r.jsx("div",{className:"text-xs font-black uppercase tracking-wider text-slate-800",children:"NO, Not Needed (Nahi, Zaroorat Nahi)"}),r.jsx("div",{className:"text-[10px] text-slate-500 font-medium",children:"Direct website aur notes access karein"})]})]}),r.jsx("span",{className:"text-[10px] text-slate-500 font-black uppercase px-2 py-1 rounded-md bg-white border border-slate-200 shrink-0",children:"NO"})]})]})]}),r.jsx("button",{onClick:()=>n(),className:"mt-4 text-red-400 hover:text-red-500 text-[9px] font-black uppercase tracking-widest transition-colors cursor-pointer",children:"Sign out from this account"})]})]})})}function T0(){return null}function A0(){var g,f,m;mi();const i=typeof window!="undefined"&&!!(window.location.hostname.includes("apnacollegebihar.online")||window.location.hostname.includes("onrender.com")||window.location.hostname.includes("firebaseapp.com")||window.location.hostname.includes("web.app")),t=!!(!!(sn.isNativePlatform()||(g=window.Capacitor)!=null&&g.isNative)||!i&&(window.location.protocol==="file:"||typeof window!="undefined"&&window.location.hostname==="localhost"&&!window.location.port));t||typeof window!="undefined"&&(window.innerWidth<768||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||""))&&!new URLSearchParams(window.location.search).get("desktop")&&((f=new URLSearchParams(window.location.search).get("mode"))!=null&&f.includes("desktop")),re.useEffect(()=>{t&&Nd.hide().catch(()=>{})},[t]);const[n,s]=re.useState(()=>t?!sessionStorage.getItem("splashPlayed"):!1);re.useEffect(()=>{if(n){const _=setTimeout(()=>{s(!1),sessionStorage.setItem("splashPlayed","true")},1500);return()=>clearTimeout(_)}},[n]);const a=new URLSearchParams(window.location.search);a.get("desktop")==="true"||(m=a.get("mode"))!=null&&m.includes("desktop")?sessionStorage.removeItem("standalone"):(a.get("standalone")==="true"||window.location.pathname==="/hub")&&sessionStorage.setItem("standalone","true");const o=t||sessionStorage.getItem("standalone")==="true",[l,d]=re.useState(()=>typeof window!="undefined"?window.innerWidth<768:!1);re.useEffect(()=>{const _=()=>d(window.innerWidth<768);return window.addEventListener("resize",_),()=>window.removeEventListener("resize",_)},[]);const[c,p]=re.useState(!1);re.useEffect(()=>{if(t){Pd.initialize().catch(console.error);const _=h=>qe(this,[h],function*({canGoBack:u}){if(c){p(!1);return}!u||window.location.pathname==="/"||window.location.pathname==="/hub"?p(!0):window.history.back()}),S=Kn.addListener("backButton",_);return()=>{S.then(u=>u.remove()).catch(()=>{})}}},[t,c]);try{return r.jsxs(r.Fragment,{children:[n&&r.jsxs("div",{className:"fixed inset-0 z-[999999] bg-[#0f172a] flex flex-col items-center justify-center overflow-hidden",children:[r.jsx("style",{children:`
              @keyframes splashFadeIn {
                from { opacity: 0; transform: scale(0.85); }
                to { opacity: 1; transform: scale(1); }
              }
              @keyframes textSlideUp {
                from { opacity: 0; transform: translateY(12px); }
                to { opacity: 1; transform: translateY(0); }
              }
              @keyframes barProgress {
                from { width: 0%; }
                to { width: 100%; }
              }
              .animate-splash-logo {
                animation: splashFadeIn 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
              }
              .animate-text-slide {
                animation: textSlideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
                opacity: 0;
              }
              .animate-bar-progress {
                animation: barProgress 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
              }
            `}),r.jsxs("div",{className:"flex flex-col items-center max-w-sm px-6 text-center select-none animate-pulse-subtle",children:[r.jsx("div",{className:"relative mb-6 w-24 h-24 flex items-center justify-center rounded-full bg-slate-800/40 p-2 border border-slate-700/30 shadow-[0_0_40px_rgba(59,130,246,0.15)] animate-splash-logo",children:r.jsx("img",{src:"/logo-acb.png",alt:"Logo",className:"w-full h-full object-contain filter drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]"})}),r.jsxs("h1",{className:"text-2xl font-black text-white tracking-wider mb-2 uppercase animate-text-slide",children:["Apna College ",r.jsx("span",{className:"text-blue-500",children:"Bihar"})]}),r.jsx("p",{className:"text-xs text-slate-400 font-medium tracking-wide animate-text-slide",style:{animationDelay:"0.4s"},children:"Your Trustworthy Engineering Companion"}),r.jsx("div",{className:"w-32 h-1 bg-slate-800/80 rounded-full overflow-hidden mt-8",children:r.jsx("div",{className:"h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-bar-progress"})})]})]}),c&&r.jsx("div",{className:"fixed inset-0 z-[999999] flex items-center justify-center bg-black/60 backdrop-blur-sm px-4",children:r.jsxs("div",{className:"bg-white rounded-2xl w-full max-w-[320px] shadow-2xl p-6 text-center animate-scale-in",children:[r.jsx("h3",{className:"text-xl font-bold text-slate-800 mb-2",children:"Exit App"}),r.jsx("p",{className:"text-slate-500 mb-6 font-medium",children:"Are you sure you want to exit?"}),r.jsxs("div",{className:"flex gap-3 w-full",children:[r.jsx("button",{onClick:()=>p(!1),className:"flex-1 py-3 px-4 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-colors",children:"Cancel"}),r.jsx("button",{onClick:()=>Kn.exitApp(),className:"flex-1 py-3 px-4 bg-rose-500 text-white rounded-xl font-bold hover:bg-rose-600 transition-colors shadow-[0_4px_12px_rgba(244,63,94,0.3)]",children:"Exit"})]})]})}),r.jsx(Ed,{position:"top-right"}),r.jsx(_u,{}),r.jsx(T0,{}),r.jsx(w0,{}),r.jsx(fu,{}),r.jsx(cc,{}),r.jsx(Ie.Suspense,{fallback:r.jsx(E0,{}),children:r.jsx(y0,{children:r.jsxs(wd,{children:[r.jsx(ue,{path:"/hub",element:r.jsx(Vl,{})}),r.jsx(ue,{path:"/login",element:r.jsx(Gx,{})}),r.jsx(ue,{path:"/signup",element:r.jsx(Hx,{})}),r.jsx(ue,{path:"/privacy-policy",element:r.jsx(s0,{})}),r.jsx(ue,{path:"/privacy",element:r.jsx(Ht,{to:"/privacy-policy",replace:!0})}),r.jsx(ue,{path:"/dashboard/notes",element:r.jsx(Ht,{to:"/notes",replace:!0})}),r.jsx(ue,{path:"/dashboard/cgpa",element:r.jsx(Ht,{to:"/cgpa",replace:!0})}),r.jsx(ue,{path:"/dashboard/ugeac-predictor",element:r.jsx(Ht,{to:"/ugeac-predictor",replace:!0})}),r.jsx(ue,{path:"/terms",element:r.jsx(a0,{})}),r.jsx(ue,{path:"/delete-account",element:r.jsx(r0,{})}),r.jsx(ue,{path:"/about",element:r.jsx(o0,{})}),r.jsx(ue,{path:"/author",element:r.jsx(Vx,{})}),r.jsx(ue,{path:"/contact",element:r.jsx(c0,{})}),r.jsx(ue,{path:"/dmca",element:r.jsx(u0,{})}),r.jsx(ue,{path:"/disclaimer",element:r.jsx(h0,{})}),r.jsx(ue,{path:"/directory",element:o?r.jsx(Ht,{to:"/",replace:!0}):r.jsx(m0,{})}),r.jsx(ue,{path:"/p/:shortId",element:r.jsx(b0,{})}),o&&r.jsx(ue,{path:"/",element:r.jsx(Vl,{})}),r.jsxs(ue,{element:r.jsx(Wo,{}),children:[!o&&r.jsx(ue,{path:"/",element:r.jsx(kx,{})}),r.jsx(ue,{path:"/overview",element:r.jsx(zx,{})}),r.jsx(ue,{path:"/download",element:r.jsx(M0,{})}),r.jsx(ue,{path:"/apps",element:r.jsx(Ht,{to:"/download",replace:!0})}),r.jsx(ue,{path:"/download-app",element:r.jsx(Ht,{to:"/download",replace:!0})}),r.jsx(ue,{path:"/desktop",element:r.jsx(Ht,{to:"/download",replace:!0})}),r.jsx(ue,{path:"/linux",element:r.jsx(Ht,{to:"/download",replace:!0})}),r.jsx(ue,{path:"/download-linux",element:r.jsx(Ht,{to:"/download",replace:!0})}),r.jsx(ue,{path:"/mac",element:r.jsx(Ht,{to:"/download",replace:!0})}),r.jsx(ue,{path:"/download-mac",element:r.jsx(Ht,{to:"/download",replace:!0})}),r.jsx(ue,{path:"/blog",element:r.jsx(_0,{})}),r.jsx(ue,{path:"/blog/:slug",element:r.jsx(v0,{})}),r.jsx(ue,{path:"/notifications",element:r.jsx(jx,{})}),r.jsx(ue,{path:"/search/:keyword",element:r.jsx(d0,{})}),r.jsx(ue,{path:"/notes",element:r.jsx(tr,{})}),r.jsx(ue,{path:"/notes/:branchId/:semesterId",element:r.jsx(tr,{})}),r.jsx(ue,{path:"/notes/:branchId",element:r.jsx(tr,{})}),r.jsx(ue,{path:"/pyq",element:r.jsx(nr,{})}),r.jsx(ue,{path:"/pyq/:branchId/:semesterId",element:r.jsx(nr,{})}),r.jsx(ue,{path:"/pyq/:branchId",element:r.jsx(nr,{})}),r.jsx(ue,{path:"/lecture-finder",element:r.jsx(l0,{})}),r.jsx(ue,{path:"/attendance",element:r.jsx(n0,{})}),r.jsx(ue,{path:"/timetable",element:r.jsx(t0,{})}),r.jsx(ue,{path:"/study",element:r.jsx(qx,{})}),r.jsx(ue,{path:"/study-resources",element:r.jsx(Yx,{})}),r.jsx(ue,{path:"/gate",element:r.jsx(Kx,{})}),r.jsx(ue,{path:"/calculator",element:r.jsx($x,{})}),r.jsx(ue,{path:"/groups",element:r.jsx(Qx,{})}),r.jsx(ue,{path:"/groups/:groupId",element:r.jsx(e0,{})}),r.jsx(ue,{path:"/achievements",element:r.jsx(Jx,{})}),r.jsx(ue,{path:"/extras",element:r.jsx(Wl,{})}),r.jsx(ue,{path:"/calendar",element:r.jsx(i0,{})}),r.jsx(ue,{path:"/cgpa",element:r.jsx(Xx,{})}),r.jsx(ue,{path:"/ugeac-predictor",element:r.jsx(Wx,{})}),r.jsx(ue,{path:"/mentorship",element:r.jsx(jl,{})}),r.jsx(ue,{path:"/free-mentorship",element:r.jsx(jl,{})}),r.jsx(ue,{path:"/syllabus",element:r.jsx(Ni,{})}),r.jsx(ue,{path:"/syllabus/:branchId/:semesterId",element:r.jsx(Ni,{})}),r.jsx(ue,{path:"/syllabus/:branchId",element:r.jsx(Ni,{})}),r.jsx(ue,{path:"/beu-syllabus",element:r.jsx(Ni,{})}),r.jsx(ue,{path:"/beu-syllabus/:branchId/:semesterId",element:r.jsx(Ni,{})}),r.jsx(ue,{path:"/beu-syllabus/:branchId",element:r.jsx(Ni,{})}),r.jsx(ue,{path:"/colleges",element:r.jsx(g0,{})}),r.jsx(ue,{path:"/college/:collegeSlug",element:r.jsx(Yl,{})}),r.jsx(ue,{path:"/college/:collegeSlug/:section",element:r.jsx(Yl,{})}),r.jsx(ue,{path:"/branches",element:r.jsx(Gs,{})}),r.jsx(ue,{path:"/branch",element:r.jsx(Gs,{})}),r.jsx(ue,{path:"/branch/:branchId",element:r.jsx(Gs,{})}),r.jsx(ue,{path:"/branch/:branchId/:section",element:r.jsx(Gs,{})}),r.jsx(ue,{path:"/ugeac/:page",element:r.jsx(f0,{})}),r.jsx(ue,{path:"/subject/:subjectSlug",element:r.jsx(Kl,{})}),r.jsx(ue,{path:"/subject/:subjectSlug/:section",element:r.jsx(Kl,{})}),r.jsx(ue,{path:"/hackathons",element:r.jsx(p0,{})}),r.jsx(ue,{path:"/compare",element:r.jsx(ir,{})}),r.jsx(ue,{path:"/compare-colleges",element:r.jsx(ir,{})}),r.jsx(ue,{path:"/compare/:college1VsCollege2",element:r.jsx(ir,{})}),r.jsx(ue,{path:"/percentile-predictor",element:r.jsx(x0,{})}),r.jsx(ue,{path:"/beu/:tool",element:r.jsx(Xl,{})}),r.jsx(ue,{path:"/beu/:tool/:keyword",element:r.jsx(Xl,{})}),r.jsx(ue,{path:"/feature/:feature",element:r.jsx(ql,{})}),r.jsx(ue,{path:"/feature/:feature/:keyword",element:r.jsx(ql,{})})]}),r.jsx(ue,{element:r.jsx(ou,{}),children:r.jsxs(ue,{element:r.jsx(Wo,{}),children:[r.jsx(ue,{path:"/extras",element:r.jsx(Wl,{})}),r.jsx(ue,{element:r.jsx(lu,{}),children:r.jsx(ue,{path:"/dashboard/admin",element:r.jsx(Zx,{})})})]})}),r.jsx(ue,{path:"*",element:r.jsxs(r.Fragment,{children:[r.jsx(hu,{}),r.jsx(S0,{})]})})]})})})]})}catch(_){return r.jsxs("div",{className:"min-h-screen bg-[#0a0f1d] flex flex-col items-center justify-center p-10 text-center",children:[r.jsx("div",{className:"w-16 h-16 bg-red-600/20 text-red-500 rounded-2xl flex items-center justify-center mb-6",children:r.jsx(Td,{size:32})}),r.jsx("h2",{className:"text-xl font-black text-white uppercase tracking-tighter mb-2",children:"Interface Error"}),r.jsx("p",{className:"text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-relaxed mb-8",children:"Something went wrong while initializing the hub. Please try restarting the app."}),r.jsx("button",{onClick:()=>window.location.reload(),className:"px-8 py-4 bg-white text-slate-900 rounded-2xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all",children:"Retry Hub"})]})}}const $l=document.getElementById("root");if($l){"serviceWorker"in navigator&&(navigator.serviceWorker.getRegistrations().then(i=>{for(let e of i)e.unregister()}),caches.keys().then(i=>{i.forEach(e=>caches.delete(e))}));try{const i=r.jsx(Ie.StrictMode,{children:r.jsx(Ad,{children:r.jsx(eu,{children:r.jsx(tu,{children:r.jsxs(Rd,{children:[r.jsx(cc,{}),r.jsx(A0,{})]})})})})});Cd.createRoot($l).render(i);const t=()=>{const n=document.getElementById("app-init-loader");n&&(n.style.opacity="0",n.style.pointerEvents="none",setTimeout(()=>{try{n.remove()}catch(s){}},300))};typeof window!="undefined"&&(requestAnimationFrame(()=>{setTimeout(t,80)}),setTimeout(t,2500))}catch(i){}}export{iu as D,su as F,oc as S,jo as a,I0 as b,gu as c,tn as d,Vo as f,D0 as g,L0 as q,mi as u};
