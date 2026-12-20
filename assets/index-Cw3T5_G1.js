import{r as d,j as t,c as bt}from"./react-CrowJ5J7.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))s(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function a(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(r){if(r.ep)return;r.ep=!0;const i=a(r);fetch(r.href,i)}})();const Xe=["about","contact","feedback","shipping","blog","ebay","terms","privacy","returns"];function wt(e){const n=(e||"#/").replace(/^#/,""),[a,s=""]=n.split("?"),r=new URLSearchParams(s),i=a.split("/").filter(Boolean);return i[0]==="browse"?{name:"browse",genre:r.get("genre")||"all",band:r.get("band")||"any",q:r.get("q")||""}:i[0]==="record"&&i[1]?{name:"record",id:decodeURIComponent(i[1])}:i[0]==="sky"?{name:"home"}:i[0]==="swipe"?{name:"swipe"}:i[0]==="cargo"?{name:"cargo"}:{name:"swipe"}}function Ve(e,n,a="/",s=""){let r=e||"/";r=r.replace(/^\/stratosfear-site(?=\/|$)/,"")||"/";const i=a.endsWith("/")?a.slice(0,-1):a;i&&r.startsWith(i)&&(r=r.slice(i.length)),r=r.replace(/\/index\.html$/,"").replace(/\/+$/,"");const l=r.split("/").filter(Boolean),c=new URLSearchParams(s.startsWith("?")?s.slice(1):s),u=c.get("q")||"";return l[0]==="record"&&l[1]?{name:"record",id:decodeURIComponent(l[1])}:l[0]==="blog"&&l[1]?{name:"post",slug:decodeURIComponent(l[1])}:(l[0]==="shop"||l.length===0)&&u?{name:"browse",genre:c.get("genre")||"all",band:c.get("band")||"any",q:u}:l[0]==="shop"?{name:"swipe"}:l[0]==="checkout"&&(l[1]==="success"||l[1]==="cancel")?{name:"page",page:l[1]==="success"?"checkout-success":"checkout-cancel"}:l[0]&&Xe.includes(l[0])?{name:"page",page:l[0]}:wt(n)}const Te=new Set;function kt(e){return Te.add(e),()=>Te.delete(e)}function vt(){for(const e of Te)e()}function E(e){const n=e.startsWith("#")?e.slice(1):e,a=new URL(location.href),s="/",r=new URL(s,location.origin),i=n.split("?")[0]?.split("/").filter(Boolean)??[],l=i[0]||"",c=r.pathname.endsWith("/")?r.pathname:`${r.pathname}/`;n==="/swipe"||n==="/"||n==="/shop"||l==="shop"?(a.pathname=c,a.hash=""):l==="blog"&&i[1]?(a.pathname=`${c}blog/${i[1]}/`,a.hash=""):Xe.includes(l)?(a.pathname=`${c}${l}/`,a.hash=""):(a.pathname=c,a.hash=n),a.search="";const u=`${a.pathname}${a.search}${a.hash}`,b=`${location.pathname}${location.search}${location.hash}`;u!==b&&history.pushState(null,"",a.href),vt()}function qe(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}const de="/",xt=[["p-ring","planet-ring.webp"],["p-teal","planet-teal.webp"],["p-sand","planet-sand.webp"],["p-violet","planet-violet.webp"],["p-ice","planet-ice.webp"]];function St(){const e=d.useRef(null);return d.useEffect(()=>{const n=e.current,a=n?.getContext("2d");if(!n||!a)return;const s=n,r=a,i=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),r:Math.random()<.08?1.7:.8,phase:Math.random()*Math.PI*2,speed:.35+Math.random()*.45})),l=qe();let c=0,u=!1;function b(v){if(u)return;const P=Math.min(2,window.devicePixelRatio||1),T=s.clientWidth,h=s.clientHeight,w=Math.max(1,Math.floor(T*P)),S=Math.max(1,Math.floor(h*P));(s.width!==w||s.height!==S)&&(s.width=w,s.height=S),r.setTransform(P,0,0,P,0,0),r.clearRect(0,0,T,h),r.fillStyle="#f6f1e6";for(const M of i){const C=l?.8:.25+.75*(.5+.5*Math.sin(v/1e3*M.speed+M.phase));r.globalAlpha=C,r.beginPath(),r.arc(M.x*T,M.y*h,M.r,0,Math.PI*2),r.fill()}r.globalAlpha=1,!l&&document.visibilityState==="visible"&&(c=window.requestAnimationFrame(b))}c=window.requestAnimationFrame(b);const f=()=>{!l&&document.visibilityState==="visible"&&(c=window.requestAnimationFrame(b))};return document.addEventListener("visibilitychange",f),()=>{u=!0,window.cancelAnimationFrame(c),document.removeEventListener("visibilitychange",f)}},[]),t.jsxs("div",{className:"space-scene","aria-hidden":"true",children:[t.jsx("img",{className:"space-sky",src:`${de}img/strata-sky-800.webp`,srcSet:`${de}img/strata-sky-800.webp 800w, ${de}img/strata-sky.webp 1800w`,sizes:"100vw",width:1800,height:1800,alt:"",decoding:"async"}),t.jsx("canvas",{ref:e,className:"space-twinkle"}),xt.map(([n,a])=>t.jsx("img",{className:`space-planet ${n}`,src:`${de}img/${a}`,alt:""},n)),t.jsx("div",{className:"space-veil"})]})}const He=[{id:"sf-ex-01",artist:"The Night Orbits",title:"Silver Meridian",format:"LP",grade:"NM/VG+",pricePence:1800,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-01",catalogNumber:"SF-EX-01",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up midnight session of piano, brushed brass and quiet cymbals.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f0d9a8",b:"#8a6230",c:"#241428",monogram:"NO"}},{id:"sf-ex-02",artist:"Coral Drift Ensemble",title:"Tides of Io",format:"LP",grade:"VG+/VG",pricePence:1400,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-02",catalogNumber:"SF-EX-02",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imaginary coastal jazz: warm reeds over a slow, moonlit pulse.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5ece8",b:"#1c4d6e",c:"#0e1a22",monogram:"CD"}},{id:"sf-ex-03",artist:"Marble Room",title:"Velvet Frequency",format:"LP",grade:"NM/NM",pricePence:2200,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-03",catalogNumber:"SF-EX-03",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional late-night soul record: close harmonies and a deep, unhurried groove.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f3c6a0",b:"#8d3a32",c:"#2a1018",monogram:"MR"}},{id:"sf-ex-04",artist:"The Late Hours",title:"Copper Street Glow",format:"LP",grade:"VG+/VG+",pricePence:1600,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-04",catalogNumber:"SF-EX-04",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Invented street-corner soul, all organ shimmer and a copper-coloured bass line.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e8b86d",b:"#8c3a1e",c:"#1c100c",monogram:"LH"}},{id:"sf-ex-05",artist:"Ion Chamber",title:"Pulse Lattice",format:"LP",grade:"NM/VG+",pricePence:2e3,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-05",catalogNumber:"SF-EX-05",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up analogue sequence: spare, glowing, built from pulses and space.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#b7a6ee",b:"#245e62",c:"#10131c",monogram:"IC"}},{id:"sf-ex-06",artist:"Aurora Circuit",title:"Glass Horizon",format:'12"',grade:"VG+/VG",pricePence:1500,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-06",catalogNumber:"SF-EX-06",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imaginary neon-lit electronics, thin as glass and slowly drifting.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#c5f2ef",b:"#2a3a7a",c:"#10131c",monogram:"AC"}},{id:"sf-ex-07",artist:"Red Dune Band",title:"Canyon Radio",format:"LP",grade:"VG+/VG",pricePence:1200,genre:"Rock",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-07",catalogNumber:"SF-EX-07",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional desert-rock transmission: cracked amps, long shadows, open sky.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f0c070",b:"#a04a18",c:"#24140e",monogram:"RD"}},{id:"sf-ex-08",artist:"The Hollow Spires",title:"Northern Static",format:"LP",grade:"NM/VG+",pricePence:1900,genre:"Rock",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-08",catalogNumber:"SF-EX-08",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Made-up northern rock: tall guitars, a cold wind, and a chorus that never quite lands.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5dde8",b:"#3d4c60",c:"#161c28",monogram:"HS"}},{id:"sf-ex-09",artist:"Kosmische Workshop",title:"Motorik Bloom",format:"LP",grade:"NM/NM",pricePence:2400,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-09",catalogNumber:"SF-EX-09",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. An invented kosmische workout: one insistent beat, synths unfolding like weather.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e4d7c4",b:"#5c4a86",c:"#14241e",monogram:"KW"}},{id:"sf-ex-10",artist:"Analog Pilots",title:"Second Sun",format:"LP",grade:"VG+/VG+",pricePence:1700,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-10",catalogNumber:"SF-EX-10",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional prog voyage: organ, tape hiss, and a second sun over the rim.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#ffd36a",b:"#b04a28",c:"#241428",monogram:"AP"}},{id:"sf-ex-11",artist:"Lantern Quartet",title:"Low Ember",format:"LP",grade:"NM/NM",pricePence:2600,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-11",catalogNumber:"SF-EX-11",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imagined late quartet: a held note, a brushed snare, and a room that stays warm.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f2d2a2",b:"#6e3a28",c:"#1a120e",monogram:"LQ"}},{id:"sf-ex-12",artist:"Salt Hymns",title:"Kitchen Light",format:'7"',grade:"NM/VG+",pricePence:1100,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-12",catalogNumber:"SF-EX-12",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional two-song soul single, close-miked and a little worn at the edges.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f6e1c8",b:"#a85a48",c:"#241816",monogram:"SH"}},{id:"sf-ex-13",artist:"Glass Telegraph",title:"Carrier Quiet",format:"LP",grade:"NM/VG+",pricePence:2800,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-13",catalogNumber:"SF-EX-13",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Invented long-form electronics: a carrier tone, then weather moving across it.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5e4f2",b:"#314868",c:"#10141c",monogram:"GT"}},{id:"sf-ex-14",artist:"Paper Satellites",title:"Quiet Orbit",format:"LP",grade:"VG+/VG",pricePence:1300,genre:"Rock",photos:[],status:"sold",source:"example",sourceId:"sf-ex-14",catalogNumber:"SF-EX-14",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up guitar record marked sold, so the preview can show that state.",notes:"Example of a sold row. Not real stock, and not a real sale.",example:!0,cover:{a:"#e7e2d8",b:"#5c6570",c:"#1a1c20",monogram:"PS"}},{id:"sf-ex-15",artist:"Violet Meter",title:"Endless Carriage",format:"2xLP",grade:"NM/NM",pricePence:3200,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-15",catalogNumber:"SF-EX-15",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. An invented double album: one pulse, four sides, no chorus in a hurry.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e6d4f0",b:"#4a3068",c:"#140e18",monogram:"VM"}},{id:"sf-ex-17",artist:"The Night Orbits",title:"Brass Weather",format:"LP",grade:"NM/VG+",pricePence:1900,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-17",catalogNumber:"SF-EX-17",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Another invented Night Orbits session: muted brass and a slow walk home.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f4e2bc",b:"#6e4a28",c:"#1a140e",monogram:"NO"}},{id:"sf-ex-16",artist:"North Annex",title:"Wool and Wire",format:"LP",grade:"NM/VG+",pricePence:2100,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-16",catalogNumber:"SF-EX-16",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Fictional small-group jazz with a dry room and a patient bass.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#efe6d4",b:"#6a5844",c:"#1c1814",monogram:"NA"}}],Re=["Amber Relay","Paper Lantern","The Quiet Grid","Salt Parish","Low Voltage Choir","Harbour Index","Glass Orchard","Night Bus Theory","Copper Aviary","The Soft Archive","Mariner's Rest","Field Recording Club","Second Lantern","Static Orchard","Blue Meridian"],ve=["Room Tone","Late Platform","Minor Weather","Unlisted Street","Soft Circuit","North Window","Paper Moon","Slow Voltage","Empty Carriage","Kindling","After the Ferry","Small Hours","Open Channel","Dust and Brass","Second Pressing"],Ae=["LP",'12"','7"','10"'],Ie=["NM/NM","NM/VG+","VG+/VG+","VG+/VG","VG/VG"],We=["Jazz","Soul","Electronic","Rock","Prog"],Ue=["#c4553a","#2f9b96","#7a52b3","#8a6230","#4a6a8a","#b794ff","#d7c4a3","#e7b3a0"];function Pt(e){const n=e+1,a=`sf-ex-${String(1e3+n).padStart(4,"0")}`,s=We[e%We.length],r=Ae[e%Ae.length],i=Ie[e%Ie.length],l=1e3+e*137%2401,c=1972+e%53,u=Re[e%Re.length],b=`${ve[e%ve.length]} ${Math.floor(e/ve.length)+1}`,f=Ue[e%Ue.length];return{id:a,artist:u,title:b,format:r,grade:i,pricePence:l,genre:s,photos:[],status:e%47===0?"sold":"in_stock",source:"example",sourceId:a,catalogNumber:`SF-EX-${1e3+n}`,labelName:"Example Press",country:"UK",year:c,blurb:"Example item. Generated preview stock so the shelves can be tested at scale. Not a real pressing.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f3eadc",b:f,c:"#12141c",monogram:"EX"}}}const Tt=1e3-He.length;[...He.map((e,n)=>({...e,year:e.year??2026-n})),...Array.from({length:Tt},(e,n)=>Pt(n))];function $e(e,n){return e.find(a=>a.id===n)}const Me=["Jazz","Soul","Electronic","Rock","Prog"],Q=[{id:"10-15",label:"£10–15",test:e=>e>=1e3&&e<=1500},{id:"15-20",label:"£15–20",test:e=>e>1500&&e<=2e3},{id:"20plus",label:"£20+",test:e=>e>2e3},{id:"any",label:"Any",test:e=>e>=1e3}],Ye=1e3;function J(e){return e==="Prog"?"Prog / Krautrock":e==="any"||e==="all"?"Any":e}function Nt(e){return Q.find(n=>n.id===e)??Q[Q.length-1]}function ae(e){const n=ne(e.pricePence);return e.listingType==="auction"?`${n} current bid`:n}function Lt(e){return e==="auction"?"Bid on eBay":"Buy on eBay"}function ne(e){const n=e%100===0;return new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP",minimumFractionDigits:n?0:2,maximumFractionDigits:2}).format(e/100)}const fe=[{id:"popular",label:"Popular"},{id:"newest",label:"Newest in"},{id:"price-asc",label:"Price, low to high"},{id:"price-desc",label:"Price, high to low"},{id:"artist",label:"Artist A–Z"},{id:"grade",label:"Best grade"}];function je(e){return fe.some(n=>n.id===e)}function Fe(e){const n=e.split("/")[0]?.trim().toUpperCase().replace(/\s+/g,"")??"",a=[["NM",50],["VG+",30],["VG-",18],["G+",12],["EX",40],["VG",20],["M",60],["G",10]];for(const[s,r]of a)if(n===s||n.startsWith(s))return r;return 0}function Ke(e){if(e.startDate){const n=Date.parse(e.startDate);if(Number.isFinite(n))return n}return(e.year??0)*864e5}const Je=24;function Qe(e,n){const a=n.q?.trim().toLowerCase()??"",s=n.band&&n.band!=="any"?Nt(n.band):null,r=e.filter(l=>l.pricePence<Ye||n.status&&l.status!==n.status||n.genre&&n.genre!=="all"&&n.genre!=="any"&&l.genre!==n.genre||n.format&&n.format!=="any"&&l.format!==n.format||n.grade&&n.grade!=="any"&&l.grade!==n.grade||s&&n.band!=="any"&&!s.test(l.pricePence)?!1:xe(l,a)<99),i=je(n.sort)?n.sort:"popular";return r.slice().sort((l,c)=>{if(a){const u=xe(l,a)-xe(c,a);if(u!==0)return u}return i==="popular"?(c.watchers??0)-(l.watchers??0)||l.artist.localeCompare(c.artist):i==="newest"?Ke(c)-Ke(l)||c.id.localeCompare(l.id):i==="price-asc"?l.pricePence-c.pricePence||l.id.localeCompare(c.id):i==="price-desc"?c.pricePence-l.pricePence||l.id.localeCompare(c.id):i==="artist"?l.artist.localeCompare(c.artist,"en")||l.title.localeCompare(c.title,"en"):Fe(c.grade)-Fe(l.grade)||l.artist.localeCompare(c.artist)})}function xe(e,n){if(!n)return 0;const a=e.artist.toLowerCase(),s=e.title.toLowerCase();return a===n||s===n?0:a.startsWith(n)?1:s.startsWith(n)?2:`${a} ${s}`.split(/[^a-z0-9]+/).includes(n)?3:a.includes(n)||s.includes(n)?4:99}function Mt(e,n,a=Je){const s=e.length,r=Math.max(1,Math.ceil(s/a)),i=Math.min(Math.max(1,n||1),r),l=(i-1)*a;return{items:e.slice(l,l+a),page:i,pages:r,total:s,start:l}}function _(e){return typeof e=="string"?e.trim():""}function jt(e){return Me.includes(e)?e:"Rock"}function Ct(e){const n=String(e.item??"").trim(),a=_(e.title)||_(e.raw_title),s=Number(e.price);if(!n||!a||!Number.isFinite(s))return null;const r=Math.round(s*100);if(r<Ye)return null;const i=_(e.genre)||"Rock",l=(e.photos??[]).filter(c=>typeof c=="string"&&c.startsWith("https://i.ebayimg.com/"));return{id:n,artist:_(e.artist),title:a,format:_(e.format),grade:_(e.grade),pricePence:r,genre:jt(i),shelfGenre:i,genreGuessed:!0,parseGuessed:!!e.parse_guessed,photos:l,status:"in_stock",source:"ebay",sourceId:n,catalogNumber:_(e.catno),labelName:"",country:"",year:typeof e.year=="number"?e.year:null,watchers:typeof e.watchers=="number"?e.watchers:0,startDate:_(e.start_date)||void 0,blurb:"",notes:"",example:!1,cover:{a:"#12141c",b:"#d7c4a3",c:"#1b2430",monogram:n.slice(-2)},buyUrl:_(e.ebay_url)||`https://www.ebay.co.uk/itm/${n}`,listingType:"fixed"}}function Gt(e){const n=[],a=new Set;for(const s of e){const r=Ct(s);!r||a.has(r.id)||(a.add(r.id),n.push(r))}return n}const De="https://stratosfear-records.wholelottavinyl.workers.dev".trim().replace(/\/$/,""),Ze="stratosfear-cargo-v2";function Et(){try{const e=JSON.parse(localStorage.getItem(Ze)||"[]");return Array.isArray(e)?e.filter(n=>typeof n=="string"):[]}catch{return[]}}function Se(e){try{localStorage.setItem(Ze,JSON.stringify(e))}catch{}}const et=d.createContext({products:[],source:"stock",ready:!1});function Bt({children:e}){const[n,a]=d.useState([]),[s,r]=d.useState(new Set),i="stock",[l,c]=d.useState(!1);d.useEffect(()=>{if(!De)return;let f=!1;return fetch(`${De}/api/sold`,{headers:{accept:"application/json"}}).then(v=>v.ok?v.json():null).then(v=>{f||!v||!Array.isArray(v.ids)||r(new Set(v.ids.filter(P=>typeof P=="string")))}).catch(()=>{}),()=>{f=!0}},[]),d.useEffect(()=>{let f=!1;return fetch("/ebay-active.json").then(v=>{if(!v.ok)throw new Error(String(v.status));return v.json()}).then(v=>{!f&&Array.isArray(v)&&a(Gt(v))}).catch(()=>{}).finally(()=>{f||c(!0)}),()=>{f=!0}},[]);const u=d.useMemo(()=>n.map(f=>s.has(f.id)?{...f,status:"sold"}:f),[n,s]),b=d.useMemo(()=>({products:u,source:i,ready:l}),[u,i,l]);return t.jsx(et.Provider,{value:b,children:e})}function Ce(){return d.useContext(et)}const tt=d.createContext(null);function Vt({children:e}){const{products:n,ready:a}=Ce(),[s,r]=d.useState(Et),i=d.useRef(s);i.current=s;const[l,c]=d.useState(null);function u(h){c(h),window.setTimeout(()=>c(w=>w===h?null:w),2600)}d.useEffect(()=>{if(!a)return;const h=new Set(n.map(w=>w.id));r(w=>{const S=w.filter(M=>h.has(M));return S.length===w.length?w:(i.current=S,Se(S),S)})},[n,a]);const b=s.map(h=>$e(n,h)).filter(h=>!!h),f=b.reduce((h,w)=>h+w.pricePence,0);async function v(h){const w=$e(n,h);if(!w)return"missing";if(w.status!=="in_stock")return u(`${w.title} is already marked sold.`),"sold";const S=i.current;if(S.includes(h))return u(`${w.title} is already in the basket.`),"duplicate";const M=[...S,h];return i.current=M,r(M),Se(M),u(`Added ${w.title} to the basket.`),"added"}async function P(h){const w=i.current.filter(S=>S!==h);i.current=w,r(w),Se(w)}const T={ids:s,records:b,totalPence:f,add:v,remove:P,message:l};return t.jsxs(tt.Provider,{value:T,children:[e,l?t.jsx("p",{className:"toast",role:"status",children:l}):null]})}function nt(){const e=d.useContext(tt);if(!e)throw new Error("Cargo is only available inside the shop");return e}const Ne=/\/s-l\d+\.(jpg|jpeg|webp)$/i;function at(e){return e.startsWith("https://i.ebayimg.com/")}function st(e,n){return!at(e)||!Ne.test(e)?e:e.replace(Ne,`/s-l${n}.jpg`)}function Rt(e,n=[500,800,1600]){if(!(!at(e)||!Ne.test(e)))return n.map(a=>`${st(e,a)} ${a}w`).join(", ")}function Ge(e){return st(e,500)}const pe={home:{title:"Vinyl Records UK | Stratosfear, Mansfield",description:"Used vinyl records for sale from Mansfield: LPs and 12 inch singles from £10, posted tracked across the East Midlands, the UK and worldwide.",path:"/"},shop:{title:"LP Records For Sale UK | Stratosfear Shop",description:"Used LP records for sale from £10, plus 12 inch singles, packed in Mansfield and posted to Nottingham, Derby, Leicester, Lincoln and beyond.",path:"/shop/"},about:{title:"About Stratosfear Records | Mansfield Vinyl",description:"Stratosfear Records is an online used vinyl shop in Mansfield, East Midlands, run by Chris Faulkes — the same stock as the eBay shop, from £10.",path:"/about/"},contact:{title:"Contact Stratosfear Records | Mansfield",description:"Email or call Stratosfear Records in Mansfield. We typically reply within one working day. Collect by appointment or have records posted tracked.",path:"/contact/"},feedback:{title:"Customer Feedback | Stratosfear Records",description:"Real buyer reviews for this Mansfield vinyl seller, quoted from WholeLottaVinyl reviews, plus a link to the eBay feedback profile.",path:"/feedback/"},shipping:{title:"Vinyl Shipping UK | Stratosfear Records",description:"UK vinyl postage from £2.70, free Mansfield collection, tracked post to the East Midlands and worldwide. Dispatch within one working day.",path:"/shipping/"},blog:{title:"Vinyl Blog UK | Stratosfear Records",description:"Short guides to used vinyl for sale from Mansfield: what is in the crate, what to check before you buy, and records posted across the East Midlands.",path:"/blog/"},ebay:{title:"Also On eBay | Stratosfear Records",description:"The same used vinyl is listed in the wholelottavinyl eBay shop. Buy here or on eBay; both are packed by Chris Faulkes in Mansfield.",path:"/ebay/"},terms:{title:"Terms of Sale | Stratosfear Records",description:"Terms for Stratosfear Records, Chris Faulkes t/a WholelottaVinyl. eBay prices, eBay postage, 60-day returns and the statutory 14-day right to cancel.",path:"/terms/"},privacy:{title:"Privacy | Stratosfear Records",description:"How Stratosfear Records handles your details. Chris Faulkes t/a WholelottaVinyl, Mansfield. No customer account on this site yet.",path:"/privacy/"},returns:{title:"Returns | Stratosfear Records",description:"60 days to return a record with a prepaid UK label, plus the statutory 14-day right to cancel. Packed in Mansfield.",path:"/returns/"},"checkout-success":{title:"Payment received | Stratosfear Records",description:"Stripe has taken the payment. We pack the records in Mansfield.",path:"/checkout/success/"},"checkout-cancel":{title:"Checkout cancelled | Stratosfear Records",description:"No payment was taken. Your basket is still here.",path:"/checkout/cancel/"}};function At(e){const n=e.toLowerCase(),a=n.includes('7"')||n.includes("7 inch")||n==="10 x 7",s=n.includes("lp")||n.includes("12")||n.includes("box");return a&&!s?"seven":"lp"}const It={"uk-door":270,"uk-locker":340,"uk-tracked":470},Wt={"uk-door":270,"uk-locker":350,"uk-tracked":380},Ut={europe:1400,americas:2400,australia:3400};function rt(e,n){if(e.length===0||n==="collect")return{pence:0,summary:n==="collect"?"Collection in Mansfield is free.":"No records to post."};const a=e.some(f=>At(f)==="lp"),s=e.length-1,r=n==="europe"||n==="americas"||n==="australia",i=r?100:50,l=r?a?Ut[n]:1600:a?It[n]:Wt[n],c=a?"LP / 12 inch":"7 inch",b=s===0?"no extras":`${r?"£1":"50p"} × ${s} extra`;return{pence:l+s*i,summary:`${e.length} records · ${c} parcel · first record plus ${b}`}}const $t="sr10";function Ft(e,n,a){const s=e.filter(u=>u.listingType!=="auction"),r=s.reduce((u,b)=>u+b.pricePence,0),i=a.trim().toLowerCase()===$t&&r>0,l=i?Math.round(r*.1):0,c=rt(s.map(u=>u.format),n);return{recordsPence:r,discountPence:l,codeApplied:i,postagePence:c.pence,postageSummary:c.summary,totalPence:r-l+c.pence,payable:s}}const ze="https://stratosfear-records.wholelottavinyl.workers.dev".trim().replace(/\/$/,""),Kt=[{id:"uk-door",label:"InPost store to door"},{id:"uk-locker",label:"InPost locker"},{id:"uk-tracked",label:"Royal Mail Tracked 24"},{id:"collect",label:"Collect in Mansfield"},{id:"europe",label:"Europe"},{id:"americas",label:"Americas"},{id:"australia",label:"Australia"}];function Dt({records:e}){const[n,a]=d.useState("uk-door"),[s,r]=d.useState(""),[i,l]=d.useState(!1),[c,u]=d.useState(""),b=e.filter(h=>h.status==="in_stock"),f=e.filter(h=>h.status!=="in_stock"),v=b.map(h=>h.format),P=Ft(b,n,s);async function T(){if(u(""),!ze){u("Checkout is not configured on this build.");return}if(!b.length){u("Remove the sold copy before checkout.");return}l(!0);try{const h=await fetch(`${ze}/api/checkout`,{method:"POST",headers:{accept:"application/json","content-type":"application/json"},body:JSON.stringify({ids:b.map(S=>S.id),service:n,code:s})}),w=await h.json().catch(()=>({}));if(!h.ok||!w.url){u(w.error||"Checkout did not open.");return}window.location.assign(w.url)}catch{u("Checkout did not open. Try again in a moment.")}finally{l(!1)}}return t.jsxs("div",{className:"basket-pay",children:[t.jsxs("fieldset",{className:"postage-choices",children:[t.jsx("legend",{children:"Postage"}),Kt.map(h=>{const w=rt(v,h.id);return t.jsxs("label",{children:[t.jsxs("span",{children:[t.jsx("input",{type:"radio",name:"postage",checked:n===h.id,onChange:()=>a(h.id)}),h.label]}),t.jsx("span",{children:b.length?ne(w.pence):"—"})]},h.id)})]}),t.jsxs("label",{className:"basket-code",children:["Discount code",t.jsx("input",{value:s,onChange:h=>r(h.target.value),autoComplete:"off",autoCapitalize:"characters",spellCheck:!1,placeholder:"Optional"})]}),t.jsxs("p",{className:"basket-lines",children:[t.jsxs("span",{children:["Records ",ne(P.recordsPence)]}),P.discountPence>0?t.jsxs("span",{children:["SR10 −",ne(P.discountPence)]}):null,t.jsxs("span",{children:["Postage ",ne(P.postagePence)]})]}),t.jsxs("p",{className:"total",children:["Total ",t.jsx("span",{children:ne(P.totalPence)})]}),f.length?t.jsx("p",{className:"checkout-error",children:"A copy in the basket has sold. Remove it before paying."}):null,c?t.jsx("p",{className:"checkout-error",children:c}):null,t.jsx("button",{type:"button",className:"btn-primary",disabled:i||b.length===0||f.length>0,onClick:()=>{T()},children:i?"Opening checkout…":"Checkout"})]})}function me({id:e,photo:n,eager:a=!1,sizes:s="(max-width: 700px) 46vw, 200px",alt:r=""}){if(n){const i=Ge(n),l=Rt(n);return t.jsx("img",{className:"sleeve","data-id":e,src:i,srcSet:l,alt:r,width:320,height:320,sizes:s,loading:a?"eager":"lazy",decoding:"async",fetchPriority:a?"high":"auto"})}return t.jsx("span",{className:"sleeve sleeve-missing","data-id":e,role:"img","aria-label":r||"Photo on eBay",children:"Photo on eBay"})}function ge(){return t.jsxs("footer",{className:"site-foot",children:[t.jsxs("p",{children:[t.jsx("button",{type:"button",onClick:()=>E("/terms"),children:"Terms"}),t.jsx("button",{type:"button",onClick:()=>E("/privacy"),children:"Privacy"}),t.jsx("button",{type:"button",onClick:()=>E("/returns"),children:"Returns"})]}),t.jsxs("p",{className:"social",children:[t.jsx("a",{href:"https://www.wholelottavinyl.com/",target:"_blank",rel:"noreferrer",children:"Whole Lotta Vinyl"}),t.jsx("a",{href:"https://www.tiktok.com/@wholelottavinylstore",target:"_blank",rel:"noreferrer",children:"TikTok"}),t.jsx("a",{href:"https://www.instagram.com/wholelottavinylstore/",target:"_blank",rel:"noreferrer",children:"Instagram"})]}),t.jsx("p",{children:"Chris Faulkes t/a WholelottaVinyl · Mansfield · Card checkout by Stripe"})]})}const zt=[["shop","Shop"],["about","About"],["contact","Contact"],["feedback","Feedback"],["shipping","Shipping"],["blog","Blog"],["ebay","eBay"]];function Oe({current:e,onPick:n}){return t.jsx(t.Fragment,{children:zt.map(([a,s])=>t.jsx("button",{type:"button",className:e===a?"is-active":"",onClick:()=>{E(`/${a}`),n?.()},children:s},a))})}function Ot({current:e,menuOpen:n,onClose:a}){return t.jsxs(t.Fragment,{children:[t.jsx("nav",{className:"site-nav","aria-label":"Shop pages",children:t.jsx(Oe,{current:e})}),n?t.jsxs("div",{className:"nav-layer",children:[t.jsx("button",{type:"button",className:"nav-back","aria-label":"Close menu",onClick:a}),t.jsx("nav",{className:"nav-drawer","aria-label":"Shop pages",children:t.jsx(Oe,{current:e,onPick:a})})]}):null]})}function _t(e,n=""){const a=new URLSearchParams(e.split("?")[1]||""),s=new URLSearchParams(n.startsWith("?")?n.slice(1):n),r=a.get("sort"),i=Number(a.get("page")||"1");return{genre:a.get("genre")||s.get("genre")||"all",band:a.get("band")||s.get("band")||"any",q:a.get("q")||s.get("q")||"",format:a.get("format")||"any",grade:a.get("grade")||"any",sort:je(r)?r:"popular",page:Number.isFinite(i)&&i>0?Math.floor(i):1,layout:a.get("layout")==="list"?"list":"sky"}}function Xt(e,n={}){const a={...e,...n},s=new URLSearchParams;return a.genre!=="all"&&s.set("genre",a.genre),a.band!=="any"&&s.set("band",a.band),a.format!=="any"&&s.set("format",a.format),a.grade!=="any"&&s.set("grade",a.grade),a.sort!=="popular"&&s.set("sort",a.sort),a.q&&s.set("q",a.q),a.page>1&&s.set("page",String(a.page)),a.layout==="list"&&s.set("layout","list"),s}function q(e,n,a={}){const s=Xt(n,a).toString();return`${e}${s?`?${s}`:""}`}let he=null;const qt=[220,261.63,329.63,392,493.88,659.25];function Ht(){if(he)return he.stop(),he=null,!1;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;const n=new e;n.resume();const a=n.currentTime,s=n.createGain();s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(.2,a+1.3),s.connect(n.destination);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1400,a),r.Q.value=.5;const i=n.createOscillator(),l=n.createGain();i.frequency.value=.07,l.gain.value=350,i.connect(l).connect(r.frequency),i.start();const c=n.createDelay();c.delayTime.value=.42;const u=n.createGain();u.gain.value=.32;const b=n.createBiquadFilter();b.type="lowpass",b.frequency.value=1600,c.connect(u).connect(b).connect(c);const f=n.createGain();f.gain.value=.4,c.connect(f).connect(s),r.connect(c);const v=n.createGain();v.gain.value=.8,r.connect(v).connect(s);const P=qt.map((M,C)=>{const B=n.createOscillator();B.type=C>3?"triangle":"sine",B.frequency.value=M,B.detune.value=C%2===0?6:-6;const y=n.createGain();y.gain.value=C>3?.045:.09;const j=n.createOscillator(),F=n.createGain();return j.frequency.value=.08+C*.015,F.gain.value=.02,j.connect(F).connect(y.gain),j.start(),B.connect(y).connect(r),B.start(),{osc:B,tremolo:j}}),T=n.createOscillator();T.type="sine",T.frequency.value=988;const h=n.createGain();h.gain.value=.03;const w=n.createOscillator(),S=n.createGain();return w.frequency.value=.12,S.gain.value=.015,w.connect(S).connect(h.gain),T.connect(h).connect(r),T.start(),w.start(),he={context:n,master:s,stop:()=>{const M=n.currentTime;s.gain.cancelScheduledValues(M),s.gain.setValueAtTime(s.gain.value,M),s.gain.linearRampToValueAtTime(0,M+.8),window.setTimeout(()=>{P.forEach(({osc:C,tremolo:B})=>{C.stop(),B.stop()}),T.stop(),w.stop(),i.stop(),n.close()},900)}},!0}function Yt(e){const n=[],a=[];for(const s of e)s.photos[0]?n.push(s):a.push(s);return[...n,...a]}const ot=1.5,Jt=10;function it(e,n,a){return a!=="none"?a:Math.hypot(e,n)<=Jt?"none":Math.abs(e)>Math.abs(n)*ot?"x":"y"}function lt(e,n,a){const s=Math.abs(e),r=Math.abs(n);return s<=12&&r<=12?"tap":s<r*ot?"scroll":e<=-a?"next":e>=a?"prev":"cancel"}function ct(e,n,a){if(n<=0)return 0;const s=Math.max(0,Math.min(e,n-1));return a==="next"?Math.min(n-1,s+1):Math.max(0,s-1)}function ue(e,n,a){return n<=0?!1:a==="next"?e<n-1:e>0}function Le(e,n){return n<=0?"0 / 0":`${Math.max(0,Math.min(e,n-1))+1} / ${n}`}function Qt(e,n){return Yt(Qe(e,{...n,status:"in_stock"}))}function Zt(e,n,a=2){const s=[],r=new Set;for(let i=-a;i<=a;i+=1){if(i===0)continue;const l=e[n+i]?.photos[0];!l||r.has(l)||(r.add(l),s.push(Ge(l)))}return s}function en(e,n,a){const s=e.indexOf(n);if(s<0)return null;const r=ct(s,e.length,a);return r===s?null:e[r]??null}const tn=`# Electronic Vinyl For Sale In The East Midlands: A Buyer's Guide To Tangerine Dream, Kraftwerk And Göttsching (From Mansfield)

Stratosfear Records sells used electronic vinyl packed in Mansfield, including Tangerine Dream, Kraftwerk and Göttsching copies checked on the eBay list and posted across the East Midlands.

Used electronic vinyl for sale from Mansfield: Tangerine Dream, Kraftwerk and Göttsching, checked on the 30 November 2026 eBay list, posted across the East Midlands.

If you live in Nottingham, Derby, Leicester, Lincoln or Mansfield, you do not need a walk-in record shop to find used electronic LPs. Stratosfear Records packs from Mansfield and posts tracked across the East Midlands, the rest of the UK, and worldwide. On 30 November 2026 the eBay active list for this shop held 855 used records, priced from £10 to £250. This guide is a buyer's tour of the electronic titles on that list — Tangerine Dream, Kraftwerk, Manuel Göttsching, and a handful of related albums — with the grade, catalogue number and eBay price as they were listed that day.

Every record below is a single used copy. Checked again on 1 December 2026: every named copy is still on the eBay active list at the price shown. We only quote the prices from that report. We will not invent a market value, or call a record rare, just to dress the sentence up.

## What this list is

The 30 November 2026 eBay report is the stock list for Stratosfear Records. All 855 active listings were Buy It Now. The report’s Current price column is that fixed price, not a bid. Most of the list is LPs (652 listings, plus 23 double LPs and a few boxes). There were 128 twelve-inch singles, and only a handful of seven-inch items. 781 of the listings were priced between £10 and £14. The dearest copy on the list was £250.

Where a year was present on the listing, the 1970s (298 records) and 1980s (305 records) made up the bulk of the dated stock, with 73 from the 1960s. Those year counts only cover the 783 listings that had a year in the report.

The rest of the crate is not only electronic. The same list also held several copies each of Roxy Music, Elvis Presley, Kiss, Stevie Wonder, Fairport Convention and others. This post stays with the electronic titles, because that is the part of the crate that most clearly belongs under a Stratosfear banner, and because those copies are easy to name from the eBay titles without guessing a genre.

## What to check before you buy electronic vinyl

Start with the catalogue number. On a used electronic LP, especially a box or a later mid-price press, the spine, the back of the sleeve and the centre labels should agree. Our listings show the catalogue number as it appeared on the eBay title, so you can check it against the copy.

Read both halves of the grade. The grades below are written as they appeared in the eBay title, vinyl then sleeve. EX vinyl with a VG sleeve means the disc is in strong shape and the cover has had a life. VG is still a playable grade when it is graded honestly; it is not a fault, and it should be priced as the used copy it is.

Look at the format line before you pay. A Tangerine Dream title on this list might be a single LP, a 3LP set or a 4LP box. If you are buying a box, the listing format is the one to trust, and you should expect the discs named by that format.

These are used, one-off copies. When a listing ends, that copy is gone. If you are in the East Midlands and you want to see a specific record before it travels, collection in Mansfield is free by appointment. Otherwise it goes in a tracked parcel.

## Tangerine Dream on the list

Six Tangerine Dream titles were active as Buy It Now listings on 30 November 2026. All were packed from the same Mansfield shop. Prices and grades are from the eBay titles.

The early one: Tangerine Dream – *Phaedra*, LP, V 2010, 1974, graded VG+/VG, £10. [eBay listing](https://www.ebay.co.uk/itm/168884383522).

The live one: Tangerine Dream – *Ricochet*, LP, V 2044, 1975, graded EX/VG, £10. [eBay listing](https://www.ebay.co.uk/itm/168884382947).

The mid-price *Rubycon*: Tangerine Dream – *Rubycon*, LP, OVED 27, 1984, graded EX/VG, £10. [eBay listing](https://www.ebay.co.uk/itm/168884380347). The year and catalogue number are as listed; we are not calling it an original 1975 press.

The long box: Tangerine Dream – *'70-'80*, 4LP box, V BOX 2, 1980, graded EX/VG, £30. [eBay listing](https://www.ebay.co.uk/itm/168883843009).

The anniversary set: Tangerine Dream – *50 Years Of Phaedra*, 3LP, KSCOPE1280, 2026, graded EX/VG+, £35. [eBay listing](https://www.ebay.co.uk/itm/168883860680).

The dearest Tangerine Dream copy on the list: Tangerine Dream – *Zeit*, 2LP box, REATD001, 2011, graded EX/EX, £120. [eBay listing](https://www.ebay.co.uk/itm/168883840916).

If you want a first listen from this group, the three £10 LPs are the straightforward way in. If you want the larger sets, the 4LP box and the 3LP *50 Years Of Phaedra* were both listed as Buy It Now.

## Göttsching, Kraftwerk and other electronic titles on the same list

The most expensive record on the whole 30 November 2026 report sits here: Manuel Göttsching – *E2-E4*, LP, ID 20.004, 1984, graded EX/VG+, £250, Buy It Now. [eBay listing](https://www.ebay.co.uk/itm/168883848586). That is the top price on the list, not a valuation we have invented.

Kraftwerk was on the list as a 12-inch single: Kraftwerk – *Showroom Dummies*, 12", 12EMI 5272, 1981, graded VG+/G+, £10, Buy It Now. [eBay listing](https://www.ebay.co.uk/itm/168894220644).

Also listed as Buy It Now, with the details taken from the eBay titles:

- Kitaro – *Towards The West*, LP, 829006-1, 1985, EX/VG+, £10. [eBay listing](https://www.ebay.co.uk/itm/168880295741)
- Kitaro – *Silk Road*, LP, C25R0038C, 1980, EX/VG, £10. [eBay listing](https://www.ebay.co.uk/itm/168883857238)
- Ian Boddy – *The Climb*, LP, SIGNAL 1, 1983, EX/VG+, £20. [eBay listing](https://www.ebay.co.uk/itm/168883838525)
- Pascal Languirand – *De Harmonia Universalia*, LP, 1002, 1980, EX/EX, £12. [eBay listing](https://www.ebay.co.uk/itm/168884687564)
- Pascal Languirand – *Minos*, LP, KD-950, 1978, VG+/G+, £10. [eBay listing](https://www.ebay.co.uk/itm/168883855537)
- Far East Family Band – *Parallel World*, LP, LQ-7002-M, 1976, EX/VG+, £80. [eBay listing](https://www.ebay.co.uk/itm/168883850999)
- Far East Family Band – *The Cave*, LP, CD-7139-M, 1975, EX/VG+, £50. [eBay listing](https://www.ebay.co.uk/itm/168883849705)
- Stomu Yamashta – *Iroha*, 2LP, RPL-3026~27, 1981, EX/VG, £20. [eBay listing](https://www.ebay.co.uk/itm/168883852792)
- Stomu Yamash'ta – *The Man From The East Soundtrack*, LP, ILPS9228, VG+/VG, £10. The report did not include a year for this listing. [eBay listing](https://www.ebay.co.uk/itm/168871662831)
- Stomu Yamashta's Go – *Go Too*, LP, SPARTY1011, 1977, VG+/G+, £10, described on the eBay title as a first press. [eBay listing](https://www.ebay.co.uk/itm/168880295774)
- Stomu Yamash'ta – *Tempest*, LP, NBLPH7269, 1982, EX/VG, £10. [eBay listing](https://www.ebay.co.uk/itm/168883864844)

Tomita – *The Bermuda Triangle*, LP, ARL1-2885, 1979, graded VG/VG, £10, Buy It Now. [eBay listing](https://www.ebay.co.uk/itm/168883873972).

## A starter crate from this list

If you want a first parcel of electronic LPs without going near the £250 copy, this group was all Buy It Now at £10 on 30 November 2026: *Phaedra*, *Ricochet*, *Rubycon*, Kraftwerk *Showroom Dummies*, and one of the Kitaro LPs.

That is four LPs and one 12-inch, each listed at £10. UK postage is charged as for LPs and 12-inch records: £2.70 InPost store to door, £3.40 InPost locker, or £4.70 Royal Mail Tracked 24, plus 50p for each extra record after the first. Collection in Mansfield is free.

Swap in Ian Boddy *The Climb* at £20, or Languirand *De Harmonia Universalia* at £12, if you want a different £10–£20 corner of the same list. The Tangerine Dream boxes and the Far East Family Band LPs sit above that band, and *E2-E4* sits at the top of the shop.

## Buying from Mansfield, Nottingham, Derby, Leicester and Lincoln

There is no walk-in shop. Records leave from Mansfield, Nottinghamshire. If you can collect, collection in person is free by appointment. If you are in Nottingham, Derby, Leicester, Lincoln or anywhere else, the parcel is tracked.

UK rates for LPs, 12-inch singles and box sets, matched to the eBay shop:

- InPost store to door: £2.70, then 50p per extra record
- InPost locker: £3.40, then 50p per extra record
- Royal Mail Tracked 24: £4.70, then 50p per extra record

For 7-inch singles the same services are £2.70, £3.50 and £3.80, plus 50p per extra record. International post is Royal Mail International Tracked: LPs at £14 to Europe, £24 to the Americas and £34 to Australia, plus £1 per extra item; 7-inch singles at £16 anywhere. We dispatch within one working day.

Full rates and the returns wording are on the [Shipping](/shipping) page. For a question about a specific listing, use the [Contact](/contact) page.

## Browse the records

The six Tangerine Dream titles, *E2-E4*, the Kraftwerk 12-inch and the other albums above were all on the 30 November 2026 eBay list. They also sit in the Stratosfear shop, alongside the rest of those 855 used records — LPs, 12-inch singles, and a small number of 7-inch items, from £10.

If you are shopping from the East Midlands, start with the swipe view in the [shop](/shop), or come and collect in Mansfield. If a copy has already sold, it will not be offered again as the same listing.

Browse the crates? [Shop the records](/shop).

## Questions

### Can I buy used electronic vinyl from Mansfield?

Yes. Stratosfear Records packs used electronic LPs and 12 inch singles in Mansfield and posts tracked across the East Midlands, the rest of the UK, and worldwide.

### What should I check before buying electronic vinyl?

Start with the catalogue number, read both halves of the grade, and check the format line, especially for boxes and multi-LP sets.
`,nn=`# Soul Vinyl Records UK: Motown, Stax And Curtis Mayfield LPs From The Stratosfear Crate

Stratosfear Records sells used soul vinyl LPs packed in Mansfield, including Motown and Stax titles from The Temptations to Curtis Mayfield, each with its own record page.

Used soul vinyl records for the UK, packed in Mansfield: The Temptations, Four Tops, Smokey Robinson & The Miracles, Stevie Wonder, Booker T. & The MG's, Eddie Floyd and Curtis Mayfield, all checked on the 15 December 2026 eBay list.

Most of the Stratosfear shelves are rock, prog and electronic records, so the soul copies are easy to miss in the swipe deck. This guide pulls them into one place. Every record below is a single used copy that was on the eBay active list for this shop on 15 December 2026, listed at £10 or more, and is in the [shop](/shop) with its own record page and photographs of that copy.

We have not put prices in this post. Prices can change on eBay between one day and the next, and the eBay listing is the price you pay. Each record page links straight to it.

## Soul vinyl records UK buyers can order from this crate

The grades are written as they appear on the listing: vinyl first, then sleeve. The catalogue number and year are the ones on the listing too. Where the listing gave no year, we say so rather than guess one.

### The Temptations

Three Temptations LPs were on the list, and all three were graded VG+ on the vinyl and VG+ on the sleeve.

- The Temptations – *1990*, LP, STMA 8016, 1973, VG+/VG+. [See the record](/record/168879925642/)
- The Temptations – *Greatest Hits II*, LP, STML 11170, 1970, VG+/VG+. [See the record](/record/168876676688/)
- The Temptations – *Get Ready*, LP, SPR 90004, 1973, VG+/VG+. [See the record](/record/168874065472/)

*Greatest Hits II* is the one to pick if you want a run of the group's hits on one side of a sleeve. *1990* is a Temptations studio album from 1973.

### Four Tops, Smokey Robinson and Stevie Wonder

- Four Tops – *I Can't Help Myself*, LP, SPR 90002, 1973, VG+/VG+. [See the record](/record/168876657671/)
- Smokey Robinson & The Miracles – *Greatest Hits Vol 2*, LP, STML 11233, VG+/VG. The listing does not give a year. [See the record](/record/168878100492/)
- Stevie Wonder – *The Woman In Red*, LP, ZL72285, 1984, VG+/VG+. [See the record](/record/168862974583/)

*The Woman In Red* is Stevie Wonder's soundtrack album for the 1984 film, the record with "I Just Called To Say I Love You" on it.

### Memphis soul: Booker T. & The MG's and Eddie Floyd

Booker T. & The MG's were the house band at Stax Records in Memphis, and Eddie Floyd recorded for Stax.

- Booker T. & The MG's – *Hip Hug-Her*, LP, 228 004, 1967, VG+/VG+. [See the record](/record/168880063677/)
- Booker T. & The MG's – *The Best Of*, LP, 228 015, 1969, VG+/EX. [See the record](/record/168874467542/)
- Eddie Floyd – *You've Got To Have Eddie*, LP, STS 2017, 1969, VG+/VG. [See the record](/record/168878074256/)

*The Best Of* has the strongest sleeve grade of the soul copies here, EX.

### Curtis Mayfield and a compilation

- Curtis Mayfield – *Curtis In Chicago*, LP, 2318 091, 1973, VG+/VG. [See the record](/record/168874061439/)
- Various – *Gold Soul*, LP, 2362 034, 1973, VG+/VG+. [See the record](/record/168880072391/)

## What to check before you buy a used soul LP

**Read both halves of the grade.** A VG+/VG copy has a disc in better shape than its cover. If you want the record to play, the first grade matters most. If you want it on the wall, read the second one too. Records here are visually graded to the Goldmine standard, and any flaw beyond the listed grade is noted on the listing.

**Match the catalogue number.** Soul albums were pressed, reissued and repackaged many times. The catalogue number on the listing is what tells you which copy you are buying, so check it against the one you want before you order. If a year is missing from a listing, the catalogue number is the better guide.

**Look at the photographs.** Where a photo is shown on a record page, it is the picture from that listing's own eBay page, of the copy you will receive. Look at the sleeve corners, the spine and the labels.

**Compilations count.** A greatest hits LP from the period is often the easiest way to get a group's singles on vinyl in one go. Four of the copies above are hits sets or compilations, and they are listed with the same care as the studio albums.

## Playback and care for older soul pressings

Every copy from this shop is cleaned on a Pro-Ject VC-S3 before it is sent. Once it is with you, a few simple habits keep it playing well:

- Keep the stylus clean, and replace it when it is worn. A tired stylus is hard on any record.
- Set the tracking weight to your cartridge maker's recommended figure.
- Hold records by the edge and the label, not the playing surface.
- Store LPs upright, not in a pile, and keep them away from radiators and sunny windowsills.
- Put the disc back in an inner sleeve before it goes back in the cover.

Some surface noise between tracks is normal on a used record graded VG+ or VG. If a record arrives below the grade described, get in touch and it will be put right. There is a 60-day return window, and the details are on the [Returns](/returns) page.

## Buying from Mansfield

There is no walk-in shop. Records are packed in Mansfield, Nottinghamshire, and posted tracked across the UK and worldwide, or you can collect free in Mansfield by appointment. Dispatch is within one working day. Postage options and rates are on the [Shipping](/shipping) page, and for a question about a particular copy, use the [Contact](/contact) page. You can read more [about Stratosfear Records](/about), or see what buyers have said on the [Feedback](/feedback) page.

These are one-off copies. When a listing sells or ends, that record comes off the shelf and its page is taken down.

If electronic records are more your thing, our earlier guide covers [electronic vinyl for sale: Tangerine Dream, Kraftwerk and Göttsching](/blog/electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching). More guides are on the [blog](/blog).

Browse the crates? [Shop the records](/shop).

## Questions

### Where can I buy used soul vinyl records in the UK from this shop?

Stratosfear Records lists used soul LPs packed in Mansfield, including Motown and Stax titles from the 15 December 2026 eBay list, with a record page for each copy.

### What should I check before buying a used soul LP?

Read both halves of the grade, match the catalogue number, and look at the photographs of that copy. Grades are vinyl first, then sleeve.
`,an=`# jazz vinyl records UK: pressings, grading and what is on the shelves

Used jazz vinyl for buyers in the UK, packed in Mansfield: Thelonious Monk, Nina Simone, Charlie Parker, the Modern Jazz Quartet, Ella Fitzgerald, Duke Ellington, Lester Young with Sonny Stitt and Dizzy Gillespie, Gloria Lynne, Los Bandidos and the Towson State College Jazz Ensemble. Every copy below was on the eBay active list for this shop on 17 December 2026.

Most of the shelves are rock, prog and electronic, so these jazz LPs are easy to miss in the swipe deck. Each is a single used copy in the [shop](/shop), with photographs of that copy. Prices are not in this post. The live price, and the postage for the service you choose, are on the record page, because both can change. What follows is the pressing, the grade, and what is actually on the shelf.

## jazz vinyl records UK buyers can order from this crate

Grades are vinyl first, then sleeve, as the listing writes them. The catalogue number and year are from the listing too. Where no year was given, we do not guess one. Nothing here is called a first pressing. The date of a session is not the year the vinyl was made.

### Thelonious Monk and Charlie Parker

- Thelonious Monk – *Misterioso*, LP, BPG 62620, 1966, VG/VG. [See the record](/record/168876659426/)
- Charlie Parker – *At Storyville*, LP, BT85108, 1985, VG+/VG+. [See the record](/record/168880295737/)

*Misterioso* is Monk live, the 1966 pressing BPG 62620 at VG/VG. *At Storyville* is Parker in a club: 1985, BT85108, VG+ on both halves. Match the number, not only the title.

### Nina Simone, Ella Fitzgerald and a vocal set

- Nina Simone – *At Carnegie Hall*, LP, PPAN SCP 455, 2010, EX/EX. [See the record](/record/168883870754/)
- Ella Fitzgerald – *The Very Thought Of You*, LP, CN 2087, 1987, VG+/VG. [See the record](/record/168743534285/)
- Gloria Lynne / Nina Simone / Billie Holiday – *Serenade*, LP, AS-104, 1964, VG/VG. [See the record](/record/168824176355/)

*At Carnegie Hall* is the best grade here, EX/EX. Year 2010 and number PPAN SCP 455 mark a later pressing, not an early-1960s Colpix first issue. Ella's *The Very Thought Of You* is CN 2087, 1987, VG+ vinyl and a VG sleeve: the disc sits above the cover. *Serenade* is Gloria Lynne, Nina Simone and Billie Holiday on one compilation, AS-104, 1964, VG/VG, not a full album by any one of them.

### The Modern Jazz Quartet

Neither listing gives a year.

- The Modern Jazz Quartet – *At Music Inn*, LP, LTZ-K 15085, VG/VG. The listing does not give a year. [See the record](/record/168876695628/)
- The Modern Jazz Quartet – *Third Stream Music*, LP, LTX-K15207, VG/VG. The listing does not give a year. [See the record](/record/168897776482/)

*At Music Inn* is the quartet in concert. *Third Stream Music* is the quartet with a classical ensemble. Both are VG/VG, on different numbers: LTZ-K 15085 and LTX-K15207. Compare the label, and do not invent a year.

### Duke Ellington, a shared LP, bossa nova and a college band

- Duke Ellington – *Take The A Train*, LP, LP20024, 1984, VG+/VG. [See the record](/record/168871672242/)
- Lester Young, Sonny Stitt and Dizzy Gillespie – *Jazz Greats*, LP, JG-631, VG+/VG. The listing does not give a year. [See the record](/record/168855539148/)
- Los Bandidos – *It's Bossa Nova!*, LP, TP 293, 1963, VG+/VG+. [See the record](/record/168741845127/)
- Towson State College Jazz Ensemble – *2+2=5*, LP, MMO2046, 1978, VG/G+. [See the record](/record/168897776545/)

*Take The A Train* is the Billy Strayhorn tune as a 1984 album title, LP20024, VG+ vinyl and a VG sleeve. Match that number. *Jazz Greats* is Lester Young, Sonny Stitt and Dizzy Gillespie, JG-631, VG+/VG, with no year. *It's Bossa Nova!* is Los Bandidos, TP 293, 1963, VG+/VG+. The year alone does not identify the pressing. The number and the photographs do. *2+2=5*, the Towson State College Jazz Ensemble, MMO2046, 1978, is VG vinyl and a G+ sleeve, the weakest cover here.

## Pressings, and mono against stereo

The title is not the pressing. *Misterioso*, *At Carnegie Hall* and *Take The A Train* were each issued more than once. Identify it by the catalogue number, any listed year, and the labels.

A 1966 Monk number is not an earlier first issue just because the music was recorded first. Ellington, Parker, Ella and Simone are later pressings by the years on the listings: 1984, 1985, 1987 and 2010. We quote that year and do not upgrade it. *At Music Inn*, *Third Stream Music* and *Jazz Greats* have no year, and they stay that way.

Mono and stereo are worth settling before the parcel arrives. From the late 1950s many jazz LPs were cut both ways. Mono is one channel and still plays on a stereo cartridge. Summing the channels often drops a little surface noise and keeps the trio in the middle. Early stereo can park the bass on one side and the drums on the other. The mix you prefer does not change the grade.

You cannot read that mix from the album title. Look for the word on the sleeve and the label. One prefix often meant mono and another stereo, so LTZ-K 15085 and LTX-K15207 are not the same kind of Modern Jazz Quartet copy. None of these listing titles say which. The photographs show the label, and the printed number is the record you are agreeing to buy. The 2010 Simone is PPAN SCP 455, not a Colpix original.

## Sleeve grades and playback grades

Copies are visually graded to the Goldmine standard, vinyl then sleeve. Anything beyond the stated grade is noted on the listing. Read both halves. VG+/VG means a better disc than cover, which is how Ella, Ellington and *Jazz Greats* are written. Play the first grade. If ring wear bothers you, heed the second.

EX/EX on the Simone is light handling, not a sealed copy, and it is still the 2010 number. VG+ should play without noise that fights the music. Parker and Los Bandidos are VG+/VG+. VG means surface noise in the quiet bars. Brushes, bass and solo piano show it more than a full band. Monk, both quartet copies, *Serenade* and the Towson disc are VG. G+ is the sleeve grade to pause on: Towson State is VG/G+, with more ring wear, seam wear or scuffing than a VG jacket. Look at the corners and the spine.

The photograph on a record page is of the copy you will receive. Later cuts reused older artwork, so the label number should agree with the listing. Where the year is blank, the number and the photos are the identification.

## Playback and care once the record is home

Every copy is cleaned on a Pro-Ject VC-S3 before it is sent. A quiet piano line will not hide dust. After delivery:

- Keep the stylus clean, and replace it when it is worn.
- Use your cartridge maker's tracking weight.
- Hold the LP by the edge and the label.
- Store discs upright, away from heat and sun.
- Return the disc to an inner sleeve before it goes back in the jacket.

A little noise between phrases is normal at VG+ and VG. If a copy arrives below the described grade, say so and it will be put right. The 60-day window is on the [Returns](/returns) page. A dry stylus imitates a poor cut. The Towson sleeve needs the long look.

## Buying from Mansfield

There is no walk-in shop. Records are packed in Mansfield, Nottinghamshire, posted tracked across the UK and worldwide, or collected in Mansfield by appointment. Dispatch is within one working day. Postage options are on the [Shipping](/shipping) page. A question about one copy goes to the [Contact](/contact) page. More is on [about Stratosfear Records](/about), and buyers' notes are on the [Feedback](/feedback) page.

These are one-off copies. When a listing ends, the record leaves the shelf and the page comes down.

If you wanted soul instead, the previous guide is [soul vinyl records UK](/blog/soul-vinyl-records-uk/). Other guides are on the [blog](/blog). [Shop the records](/shop).
`,sn=`# folk vinyl records UK: grades, pressings and the copies on the shelf

Used folk vinyl for buyers in the UK, packed in Mansfield: Martin Carthy, Alan Stivell, Allan Taylor, Bernard Wrigley, The Byrds, Simon & Garfunkel and Crosby Nash. Every copy below was on the eBay active list for this shop on 19 December 2026.

Most of the shelves are rock, prog and electronic, so these folk, folk-rock and singer-songwriter LPs are easy to miss in the swipe deck. Each is a single used copy in the [shop](/shop), with photographs of that copy. Prices are not in this post. The live price, and the postage for the service you choose, are on the record page, because both can change. What follows is the pressing, the grade, and what is actually on the shelf.

This is a short list on purpose. Only copies that sit as folk, folk-rock, singer-songwriter or traditional song are named. A country-rock LP, a pop vocal LP, or a record whose genre is mixed, is left out.

## folk vinyl records UK buyers can order from this crate

Grades are vinyl first, then sleeve, as the listing writes them. The catalogue number and year are from the listing too. Where no year was given, we do not guess one. Nothing here is called a first pressing. The date of a session is not the year the vinyl was made.

### English traditional song and Lancashire folk

- Martin Carthy – *Martin Carthy's Second Album*, LP, TL 5362, 1966, VG/G+. [See the record](/record/168888999081/)
- Bernard Wrigley – *Rough & Wrigley*, LP, 12TS241, 1974, VG/VG. [See the record](/record/168872854694/)

*Martin Carthy's Second Album* is the English traditional singer, TL 5362, 1966. The vinyl is VG. The sleeve is G+, the weakest cover in this group, so look at the corners and the spine before you order. *Rough & Wrigley* is Bernard Wrigley, the Lancashire folk singer, 12TS241, 1974, VG on both halves. Match the number, not only the name.

### Breton harp, and an English singer-songwriter

- Alan Stivell – *Chemins De Terre*, LP, 6325 304, 1973, VG+/VG. [See the record](/record/168876684949/)
- Allan Taylor – *The Lady*, LP, UAS 29275, 1971, VG/VG+. [See the record](/record/168897777927/)

*Chemins De Terre* is Alan Stivell, the Breton harper, 6325 304, 1973, VG+ vinyl and a VG sleeve: the disc sits above the cover. *The Lady* is Allan Taylor, 1971, UAS 29275. Here the grades run the other way, VG vinyl and a VG+ sleeve. Play the first grade. If ring wear bothers you, heed the second.

### Folk-rock and a live duo

- The Byrds – *Greatest Hits*, LP, CBS63107, 1965, VG+/VG+. [See the record](/record/168872854677/)
- Simon & Garfunkel – *Bridge Over Troubled Water*, LP, CQ30995, 1971, VG/VG. [See the record](/record/168897777937/)
- Crosby Nash – *Live*, LP, 3310565, 1977, VG+/VG. [See the record](/record/168872854712/)

The Byrds are the folk-rock group, and this copy is the hits LP, CBS63107, VG+/VG+. The listing gives 1965. We quote that year and do not replace it with another. The number and the photographs identify the copy. *Bridge Over Troubled Water* is Simon & Garfunkel, CQ30995, 1971, VG/VG. *Live* is Crosby Nash, 3310565, 1977, VG+ vinyl and a VG sleeve. A live folk-rock LP shows surface noise in the quiet songs more than a full electric band does.

## Pressings, and what the year does not tell you

The title is not the pressing. *Greatest Hits*, *Bridge Over Troubled Water* and *Chemins De Terre* were each issued more than once. Identify the copy by the catalogue number, the year the listing gives, and the labels.

A 1966 Carthy number is not an earlier issue just because the songs are older. The Byrds listing gives 1965, and that is the year we print. We do not upgrade it, and we do not call any of these copies a first pressing. None of the seven listing titles say mono or stereo. Look for the word on the sleeve and the label. The photographs show the label, and the printed number is the record you are agreeing to buy.

Catalogue numbers worth matching on the copy:

- TL 5362 for Martin Carthy
- 12TS241 for Bernard Wrigley
- 6325 304 for Alan Stivell
- UAS 29275 for Allan Taylor
- CBS63107 for The Byrds
- CQ30995 for Simon & Garfunkel
- 3310565 for Crosby Nash

## Sleeve grades and playback grades

Copies are visually graded to the Goldmine standard, vinyl then sleeve. Anything beyond the stated grade is noted on the listing. Read both halves. VG+/VG means a better disc than cover, which is how Stivell and Crosby Nash are written. VG/VG+ on Allan Taylor is the reverse: a stronger sleeve than disc.

VG+ should play without noise that fights the music. Stivell, The Byrds and Crosby Nash are VG+ on the vinyl. VG means surface noise in the quiet bars. Unaccompanied singing, harp and acoustic guitar show it more than a drum kit. Carthy, Wrigley, Taylor and Simon & Garfunkel are VG on the vinyl. G+ is the sleeve grade to pause on: *Martin Carthy's Second Album* is VG/G+, with more ring wear, seam wear or scuffing than a VG jacket.

The photograph on a record page is of the copy you will receive. Later cuts reused older artwork, so the label number should agree with the listing. Where a hits LP carries a year that surprises you, the number and the photos are still the identification.

## Playback and care once the record is home

Every copy is cleaned on a Pro-Ject VC-S3 before it is sent. A quiet vocal will not hide dust. After delivery:

- Keep the stylus clean, and replace it when it is worn.
- Use your cartridge maker's tracking weight.
- Hold the LP by the edge and the label.
- Store discs upright, away from heat and sun.
- Return the disc to an inner sleeve before it goes back in the jacket.

A little noise between songs is normal at VG+ and VG. If a copy arrives below the described grade, say so and it will be put right. The 60-day window is on the [Returns](/returns) page. A dry stylus imitates a poor cut. The Carthy sleeve needs the long look.

## Buying from Mansfield

There is no walk-in shop. Records are packed in Mansfield, Nottinghamshire, posted tracked across the UK and worldwide, or collected in Mansfield by appointment. Dispatch is within one working day. Postage options are on the [Shipping](/shipping) page. A question about one copy goes to the [Contact](/contact) page. More is on [about Stratosfear Records](/about), and buyers' notes are on the [Feedback](/feedback) page.

These are one-off copies. When a listing ends, the record leaves the shelf and the page comes down.

If you wanted jazz instead, the previous guide is [jazz vinyl records UK](/blog/jazz-vinyl-records-uk/). The soul guide is [soul vinyl records UK](/blog/soul-vinyl-records-uk/), and the electronic guide is [electronic vinyl for sale: Tangerine Dream, Kraftwerk and Göttsching](/blog/electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching/). Other guides are on the [blog](/blog). [Shop the records](/shop).
`,rn=`# About Stratosfear Records

Stratosfear Records is the night-sky shopfront for the same used vinyl Chris Faulkes sells as Whole Lotta Vinyl. The shelves here are his active eBay listings, from £10 up. There is no walk-in store.

## The story

[Whole Lotta Vinyl](https://www.wholelottavinyl.com/about) started as a seller on eBay and grew into an independent online record shop in Mansfield, Nottinghamshire. More than 21,000 records have been shipped through that eBay shop. That figure is shipments, not a separate rating. Feedback for those sales is on the [eBay feedback profile](https://www.ebay.co.uk/fdbk/feedback_profile/wholelottavinyl). The eBay shop is still there: [ebay.co.uk/str/wholelottavinyl](https://www.ebay.co.uk/str/wholelottavinyl).

## How a copy is prepared

Each record is a used, pre-owned copy. It is visually graded to the Goldmine standard, cleaned on a Pro-Ject VC-S3 before it is sent, sleeved, and packed in Mansfield. Where a photograph is shown, it is the picture from that listing's own eBay page, of the copy you will receive.

## Mansfield and the East Midlands

Click and collect is by appointment, Monday to Friday, 10:00 to 20:00. Those hours are for collection, not a walk-in shop. If you are in Nottingham, Derby, Leicester, Lincoln or anywhere else, the record can be posted tracked. Collection in Mansfield is free.

## Who you are buying from

Chris Faulkes t/a WholelottaVinyl  
33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB, United Kingdom  
[chris@wholelottavinyl.co.uk](mailto:chris@wholelottavinyl.co.uk)  
[07517 214483](tel:+447517214483)

The sister shop, with its own website catalogue, is [wholelottavinyl.com](https://www.wholelottavinyl.com/).

## Questions

### Is Stratosfear Records a walk-in shop?

No. Stratosfear Records is an online used vinyl shop in Mansfield. Click and collect is by appointment, Monday to Friday, 10:00 to 20:00.

### Who runs the shop?

Chris Faulkes t/a WholelottaVinyl, 33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB. Email chris@wholelottavinyl.co.uk or call 07517 214483.

### How is a copy prepared?

Each record is a used copy, visually graded to the Goldmine standard, cleaned on a Pro-Ject VC-S3, sleeved, and packed in Mansfield.
`,on=`# Blog

Short buyer guides to the used records on the Stratosfear shelves: what is in the crate, what to check before you buy, and how to look after a record once it arrives. Posts only name records that were on the eBay active list on the date the post gives, and link to each record's page in the shop.

## Folk vinyl records UK

[folk vinyl records UK: grades, pressings and the copies on the shelf](/blog/folk-vinyl-records-uk)

Used folk, folk-rock and singer-songwriter LPs from the 19 December 2026 eBay list: Martin Carthy, Alan Stivell, Allan Taylor, Bernard Wrigley, The Byrds, Simon & Garfunkel and Crosby Nash, with the grade and catalogue number of each copy.

## Jazz vinyl records UK

[jazz vinyl records UK: pressings, grading and what is on the shelves](/blog/jazz-vinyl-records-uk)

Used jazz LPs from the 17 December 2026 eBay list: Thelonious Monk, Nina Simone, Charlie Parker, the Modern Jazz Quartet, Ella Fitzgerald, Duke Ellington, Lester Young, Sonny Stitt, Dizzy Gillespie, Gloria Lynne, Los Bandidos and the Towson State College Jazz Ensemble, with the grade and catalogue number of each copy.

## Soul vinyl records UK

[Soul Vinyl Records UK: Motown, Stax And Curtis Mayfield LPs](/blog/soul-vinyl-records-uk)

Used soul LPs from the 15 December 2026 eBay list: The Temptations, Four Tops, Smokey Robinson & The Miracles, Stevie Wonder, Booker T. & The MG's, Eddie Floyd and Curtis Mayfield, with the grade and catalogue number of each copy.

## Electronic vinyl in the East Midlands

[Electronic vinyl for sale: Tangerine Dream, Kraftwerk and Göttsching](/blog/electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching)

Used electronic LPs and a 12-inch from the eBay list, with the grade and the eBay price. The named copies were on the 30 November 2026 report and were still listed at those prices on 1 December 2026.

The [shop](/shop) is the live crate.

## Questions

### What is on the Stratosfear blog?

Short buyer guides to used records on the Stratosfear shelves: what is in the crate, what to check before you buy, and how to look after a record once it arrives.
`,ln=`# Contact

A question about a grade, a parcel, or an order? Send a message. We read everything, and we typically reply within one working day.

## Email

[chris@wholelottavinyl.co.uk](mailto:chris@wholelottavinyl.co.uk)

If the order was placed on the sister shop, include the reference. Those references start with WLV-.

## Phone

[07517 214483](tel:+447517214483)

## Business details

Chris Faulkes t/a WholelottaVinyl  
33 Lichfield Lane  
Mansfield, Nottinghamshire  
NG18 4RB, United Kingdom

## Where the records are packed

Stratosfear is an online shop in Mansfield (NG18). There is no walk-in shop. Click and collect is by appointment, Monday to Friday, 10:00 to 20:00. Records are graded and packed by hand here, then posted across the UK and worldwide, including Nottingham, Derby, Leicester and Lincoln. Orders are picked Monday to Friday, and we dispatch within one working day. Local delivery within 30 miles of NG18 4RB, on orders of £50 or more, is arranged on the sister shop, not in this basket.

The same phone, email and collection details are published on [Whole Lotta Vinyl's contact page](https://www.wholelottavinyl.com/contact).

## Questions

### How do I contact Stratosfear Records?

Email chris@wholelottavinyl.co.uk or call 07517 214483. Replies typically go out within one working day.

### Where is the business based?

Chris Faulkes t/a WholelottaVinyl, 33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB, United Kingdom. There is no walk-in shop.
`,cn=`# Also on eBay

The records on Stratosfear are the same used copies listed in the eBay shop, and the same stock the sister shop sells at [wholelottavinyl.com](https://www.wholelottavinyl.com/). Prices here are the eBay prices. If you would rather buy on eBay itself, the shop is here:

[ebay.co.uk/str/wholelottavinyl](https://www.ebay.co.uk/str/wholelottavinyl)

Feedback for eBay sales is on the [eBay feedback profile for wholelottavinyl](https://www.ebay.co.uk/fdbk/feedback_profile/wholelottavinyl).

The shop started as an eBay seller and is still there. More than 21,000 records have been shipped through that eBay shop. That figure is eBay shipments, not a separate score.

Buying here or on eBay is buying from the same person, Chris Faulkes, packing records in Mansfield. Every listing is Buy It Now. Postage matches the eBay rates on the [Shipping](/shipping) page.
`,dn=`# Feedback

These are real reviews left by people who bought from Whole Lotta Vinyl, the same seller and the same stock. They are not reviews of a separate Stratosfear account. On 1 December 2026 the sister shop showed 25 reviews, all positive, none neutral and none negative. Anyone who has bought there can leave positive, neutral or negative feedback from their account. The full set is on the [Whole Lotta Vinyl feedback page](https://www.wholelottavinyl.com/feedback). The longer eBay history is on the [eBay feedback profile](https://www.ebay.co.uk/fdbk/feedback_profile/wholelottavinyl).

## What buyers wrote

> "Lps (and singles received) Thanks again to "Wholelottavinyl" and Chris …..incredible store, personalised service….unquestionably one of the great 'modern' vinyl store!!!"
>
> — davidjohnh01, 22 October 2026, Whole Lotta Vinyl review (Maggie Bell, Queen Of The Night)

> "Very quick delivery and excellent packaging"
>
> — wayne.webb, 8 October 2026, Whole Lotta Vinyl review (Elvis Presley, The History Of Rock Volume 1)

> "Excellent packaging and great value for money, very quick delivery"
>
> — wayne.webb, 26 September 2026, Whole Lotta Vinyl review (Eurythmics, We Too Are One)

> "All received and as brilliantly and thoughtfully as ever — thank you. David h x"
>
> — davidjohnh01, 25 September 2026, Whole Lotta Vinyl review (Pat Metheny, Live At Midem)

> "Nothing to fault. Speedily dispatched, well packaged and vinyl in great condition. Will be shopping here again."
>
> — david.garraway, 22 September 2026, Whole Lotta Vinyl review (Phil Manzanera, K-Scope)

> "As described and excellent value"
>
> — wayne.webb, 17 September 2026, Whole Lotta Vinyl review (Jethro Tull, Living In The Past)

> "Brilliant, honest trader. Excellent communication. Tops!"
>
> — fgenc, 30 August 2026, Whole Lotta Vinyl review (Dire Straits, Love Over Gold)

> "Superb quality…. Better than described…An honest purveyor, is a rarity to be treasured. And Chris fits this description, I couldn't find the words to do justice, so I'll Simply encourage anyone considering a purchase to do so..with absolute confidence! Dx"
>
> — davidjohnh01, 28 August 2026, Whole Lotta Vinyl review (Jethro Tull, The Best Of Jethro Tull)

> "Amazing- for a ridiculous amount if time I've held back from buying this….dithering between buying a modern repress OR an older closer to original release! So pleased to have purchased from this site from a person I trust! Thank you, couldn't be happier! Davidh"
>
> — davidjohnh01, 24 August 2026, Whole Lotta Vinyl review (Jethro Tull, Thick As A Brick)

Wording is left as it was written. Short repeats of the same comment on later orders are not copied again.
`,hn=`# Privacy

Chris Faulkes t/a WholelottaVinyl runs Stratosfear Records from 33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB. This page says what this shop collects. The sister shop explains its own checkout, mailing list and advertising cookies on [its privacy page](https://www.wholelottavinyl.com/privacy). Questions come to [chris@wholelottavinyl.co.uk](mailto:chris@wholelottavinyl.co.uk). We aim to reply within 30 days. You can also complain to the Information Commissioner's Office at [ico.org.uk](https://www.ico.org.uk/).

## What this site stores

This shopfront does not ask you to create an account. The cargo hold is kept in your browser until you clear it. It is a list of record ids.

When checkout is switched on, an order will collect your name, email, delivery address and the records in the parcel, so they can be packed and posted. Card numbers are handled by Stripe and are not stored here. Order and contact records are kept for six years, for tax and accounting, the same period Whole Lotta Vinyl uses. We do not sell personal information.

If you email or telephone, we keep what you send so we can answer, and so a return or a collection can be arranged.

## Buying on eBay

Buy and Bid open the eBay listing. Payment, if you make it, is on eBay. eBay then handles the payment details under eBay’s own privacy notice. We receive the order information eBay gives a seller, which is what we need to pack and post the record.

## Cookies

This site does not set advertising or analytics cookies. Your browser may store the cargo list locally until you clear it.

## Your rights

You can ask what we hold about you, ask for a correction, or ask us to delete it, subject to records we must keep for tax or a dispute. Write to the email above.
`,un=`# Checkout cancelled

No payment was taken. Your basket is still here, and the eBay prices are unchanged.
`,pn=`# Payment received

Stripe has taken the payment. We pack the records in Mansfield and dispatch within one working day. A receipt comes from Stripe. If you also bought on [Whole Lotta Vinyl](https://www.wholelottavinyl.com/), that order has its own reference, starting with WLV-.
`,mn=`# Returns

If you are not happy with a record, you have 60 days from delivery to return it. Message us first so we can arrange it. Ask by email within 60 days and we send a free prepaid UK return label, for a change of mind as well as a fault. The record must come back in the same condition it was sent.

For a change of mind, the original postage is not refunded. If a record is faulty, damaged in transit or not as described, we cover the return postage. For damage in transit, photograph the parcel and the record before you write, so a courier claim can be made.

Once the record is back and checked, the purchase price is refunded to the original payment method.

Under the 14-day right to cancel in the Consumer Contracts Regulations 2013, we refund within 14 days of receiving the goods back, or of you providing proof that you have returned them. The 60-day window is in addition to that right. It does not affect your statutory rights under the Consumer Rights Act 2015.

Email [chris@wholelottavinyl.co.uk](mailto:chris@wholelottavinyl.co.uk) or call [07517 214483](tel:+447517214483). If the order was placed on the sister shop, quote the WLV- reference.

Returns address:

Chris Faulkes t/a WholelottaVinyl  
33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB

The same promise is on [Whole Lotta Vinyl's returns page](https://www.wholelottavinyl.com/returns). Postage rates for this shop are on the [Shipping](/shipping) page.

## Questions

### How long do I have to return a record?

You have 60 days from delivery to return a record. Email within 60 days and a free prepaid UK return label is sent, for a change of mind as well as a fault.

### Do I also have a 14-day right to cancel?

Yes. The statutory 14-day right to cancel still applies. The 60-day window is in addition to that right and does not affect statutory rights.
`,fn=`# Shipping

Postage on this shop matches the eBay listings. The basket, when checkout is on, charges one combined postage for the whole parcel. We dispatch within one working day. Collection in Mansfield is free, by appointment, Monday to Friday, 10:00 to 20:00. There is no walk-in shop.

The sister shop, [Whole Lotta Vinyl](https://www.wholelottavinyl.com/shipping), has its own checkout: InPost to the door and Royal Mail Tracked 24 only, free UK postage when the records reach £40, and free local delivery within 30 miles of NG18 4RB on orders of £50 or more. Orders there that are placed before 2pm, Monday to Friday, usually go the next working day. Those offers are not added on this eBay rate card. This shop still dispatches within one working day.

## UK — LPs, 12" singles and box sets

| Service | Price |
| --- | --- |
| InPost store to door | £2.70 for the first record, then 50p per extra record |
| InPost locker | £3.40 for the first record, then 50p per extra record |
| Royal Mail Tracked 24 | £4.70 for the first record, then 50p per extra record |
| Collection in person (Mansfield) | Free, by appointment |

## UK — 7" singles

| Service | Price |
| --- | --- |
| InPost store to door | £2.70 for the first record, then 50p per extra record |
| InPost locker | £3.50 for the first record, then 50p per extra record |
| Royal Mail Tracked 24 | £3.80 for the first record, then 50p per extra record |
| Collection in person (Mansfield) | Free, by appointment |

If you are in Nottingham, Derby, Leicester, Lincoln or elsewhere in the East Midlands, those are the same tracked options, or you can collect in Mansfield.

## International — Royal Mail International Tracked

**LPs, 12" singles and box sets**

- Europe: £14 for the first record, then £1 per extra item
- Americas: £24 for the first record, then £1 per extra item
- Australia: £34 for the first record, then £1 per extra item

**7" singles:** £16 anywhere.

International orders may be subject to customs duties, import taxes or handling fees charged by the destination country on arrival. Those charges are the buyer’s responsibility and are not included in the item price or postage.

## Packaging and grading

Records are sleeved in fresh poly-lined inners when needed, and shipped in rigid LP mailers, packed the way we would want to receive one. They are graded to the Goldmine standard, the same way Whole Lotta Vinyl grades. Any sleeve or media flaw beyond the listed grade is noted on the listing. Every shop copy is cleaned on a Pro-Ject VC-S3 before it is sent. If a record arrives below the grade described, get in touch and it will be put right.

## Returns

You have 60 days from delivery to return a record. Email within 60 days of delivery and a free prepaid UK return label will be sent, for a change of mind as well as a fault. Records must come back in the same condition they were sent. Once the record is back, the purchase price is refunded. The original postage is not refunded for a change of mind.

If a record is faulty, damaged in transit or not as described, the return postage is covered. For damage in transit, photograph the parcel and the record before getting in touch.

You also have the statutory 14-day right to cancel. We refund within 14 days of receiving the goods back, or of you providing proof that you have returned them. The 60-day window is in addition to that right, and does not affect your statutory rights.

Send returns to:

Chris Faulkes t/a WholelottaVinyl  
33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB

Email [chris@wholelottavinyl.co.uk](mailto:chris@wholelottavinyl.co.uk) or call 07517 214483 to start a return. The same wording is on the [Returns](/returns) page.

## Collection appointments

Collection is by appointment, Monday to Friday, 10:00–20:00. These hours are for click and collect, not a walk-in shop.

## Questions

### How much is UK vinyl postage?

For LPs, 12 inch singles and box sets, InPost store to door is £2.70 for the first record, then 50p per extra record. InPost locker is £3.40, then 50p. Royal Mail Tracked 24 is £4.70, then 50p.

### Can I collect in Mansfield?

Yes. Collection in Mansfield is free, by appointment, Monday to Friday, 10:00 to 20:00.

### When do you dispatch?

Orders are dispatched within one working day.
`,gn=`# Shop

Used vinyl from the live eBay stock of the same seller as [Whole Lotta Vinyl](https://www.wholelottavinyl.com/). Every copy is a real listing, priced as it is on eBay, from £10 upwards. Photos, where shown, come from that listing's own eBay page.

Swipe through the records, or open the sky to search by constellation, artist or title. Sort by popular (eBay watchers), newest in, artist A–Z, best grade, or price. Genre filters are open to every record, including genres guessed from the artist and title.

Every copy is Buy It Now at the eBay price. Add it to the basket and checkout here, or buy the same listing on eBay. Stripe takes the card payment. Postage is chosen in the basket.

The records are used copies, visually graded, packed in Mansfield. There is no walk-in shop. Postage is the eBay postage, on the [Shipping](/shipping) page.

## Questions

### What records does the shop sell?

The shop lists used vinyl from the live eBay stock of the same seller: LPs, 12 inch singles and a small number of other formats, each a real listing priced as it is on eBay.

### What is the lowest price?

Every copy on this shop is listed from £10 upwards, matching the eBay Buy It Now price.

### Can I buy here or on eBay?

Yes. Add a record to the basket and checkout here, or buy the same listing on eBay. Postage is chosen in the basket and matches the eBay rates.
`,yn=`# Terms of sale

These terms are for Stratosfear Records, the shopfront at this website. The seller is Chris Faulkes t/a WholelottaVinyl, 33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB, United Kingdom. Email [chris@wholelottavinyl.co.uk](mailto:chris@wholelottavinyl.co.uk) or call [07517 214483](tel:+447517214483).

## What you are buying

The shelves are the seller’s active eBay listings at £10 or more. The price on a card is the Buy It Now price from eBay. It is not a bid, and it is not a price taken from another website. Checkout on this site charges that price. Stripe takes the card payment. You can still buy the same copy on its eBay listing, and then eBay’s checkout is the contract for that payment.

## Postage and dispatch

Postage is the eBay postage only. The rates are listed on the [Shipping](/shipping) page: UK tracked options, international tracked post, and free collection in Mansfield by appointment. We dispatch within one working day. Collection hours are Monday to Friday, 10:00 to 20:00, by appointment. There is no walk-in shop.

## Returns

You may return a record within 60 days of delivery. We send a prepaid UK label. Change-of-mind returns must come back in the same condition, and the original postage is not refunded. Faulty, damaged or not-as-described records are put right, and return postage for those is covered.

You also have the statutory 14-day right to cancel. We refund within 14 days of receiving the goods back, or of proof that you have sent them. The 60-day window is in addition to that right and does not affect your statutory rights. Details are on the [Returns](/returns) page.

## Records and grades

Records are used copies, graded to the Goldmine standard and cleaned before they are sent. The grade on the listing is the grade you should expect. Photographs, where shown, come from that listing’s own eBay page.

## Law

These terms are governed by the law of England and Wales. Nothing in them limits rights you cannot lawfully waive.
`,bn=[{slug:"folk-vinyl-records-uk",title:"folk vinyl records UK",headline:"folk vinyl records UK: grades, pressings and the copies on the shelf",description:"folk vinyl records UK: used pressings from the Stratosfear crate, from Martin Carthy and Alan Stivell to The Byrds, graded and packed in Mansfield.",datePublished:"2026-12-20",file:"post-4.md"},{slug:"jazz-vinyl-records-uk",title:"jazz vinyl records UK: pressings, grading and what is on the shelves",headline:"jazz vinyl records UK: pressings, grading and what is on the shelves",description:"jazz vinyl records UK: used pressings from the Stratosfear crate, from Thelonious Monk and Nina Simone to Ella Fitzgerald, graded and packed in Mansfield.",datePublished:"2026-12-18",file:"post-3.md"},{slug:"soul-vinyl-records-uk",title:"Soul Vinyl Records UK | Motown & Stax LPs",headline:"Soul Vinyl Records UK: Motown, Stax And Curtis Mayfield LPs From The Stratosfear Crate",description:"Soul vinyl records UK: used Motown and Stax LPs from the Stratosfear crate, from The Temptations to Curtis Mayfield, graded and packed in Mansfield.",datePublished:"2026-12-16",file:"post-2.md"},{slug:"electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching",title:"Electronic Vinyl UK | Tangerine Dream & Kraftwerk",headline:"Electronic Vinyl For Sale In The East Midlands: A Buyer's Guide To Tangerine Dream, Kraftwerk And Göttsching (From Mansfield)",description:"Used electronic vinyl from Mansfield: Tangerine Dream, Kraftwerk and Göttsching, checked on the eBay list, posted across the East Midlands.",datePublished:"2026-12-01",file:"post-1.md"}];function $(e,n){const a=pe[e];if(!a)throw new Error(e);return{id:e,title:a.title,description:a.description,path:a.path,body:n}}const wn=[$("shop",gn),$("about",rn),$("contact",ln),$("feedback",dn),$("shipping",fn),$("blog",on),$("ebay",cn),$("terms",yn),$("privacy",hn),$("returns",mn),$("checkout-success",pn),$("checkout-cancel",un)],Pe=Object.assign({"./copy/post-1.md":tn,"./copy/post-2.md":nn,"./copy/post-3.md":an,"./copy/post-4.md":sn});function kn(e){const n=Pe[`./copy/${e}`]??Pe[`./copy/${e}?raw`];if(typeof n!="string")throw new Error(`Missing markdown for ${e}. Found: ${Object.keys(Pe).join(", ")}`);return n}const dt=bn.map(e=>({slug:e.slug,title:e.title,description:e.description,body:kn(e.file)}));function vn(){return[...dt]}function ht(e){return dt.find(n=>n.slug===e)}function xn(e){return wn.find(n=>n.id===e)}function Sn(e){return e.replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n]??n)}function te(e,n){return Sn(e).replace(/\[([^\]]+)\]\(([^)]+)\)/g,(s,r,i)=>{const l=i.startsWith("/")?`${n}${i.replace(/^\//,"").replace(/\/$/,"")}/`:i,u=/^https?:/i.test(l)?' target="_blank" rel="noreferrer"':"";return`<a href="${l}"${u}>${r}</a>`}).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>")}function ut(e,n="/"){const a=n.endsWith("/")?n:`${n}/`,s=e.replace(/\r\n/g,`
`).split(`
`),r=[];let i=0;const l=[];function c(){l.length&&(r.push(`<p>${te(l.join(" "),a)}</p>`),l.length=0)}for(;i<s.length;){const u=s[i]??"";if(!u.trim()||u.trim()==="<!--"||u.trim().startsWith("<!--")){if(c(),u.trim().startsWith("<!--"))for(;i<s.length&&!s[i]?.includes("-->");)i+=1;i+=1;continue}const b=/^(#{1,3})\s+(.+)$/.exec(u);if(b){c();const f=b[1]?.length??1;r.push(`<h${f}>${te(b[2]??"",a)}</h${f}>`),i+=1;continue}if(u.startsWith("> ")){c();const f=[];for(;i<s.length&&(s[i]?.startsWith("> ")||s[i]?.trim()===">");)f.push((s[i]??"").replace(/^>\s?/,"")),i+=1;r.push(`<blockquote>${te(f.join(" "),a)}</blockquote>`);continue}if(/^\|/.test(u)&&/^\|/.test(s[i+1]??"")){c();const f=[];for(;i<s.length&&/^\|/.test(s[i]??"");){const T=(s[i]??"").split("|").slice(1,-1).map(h=>h.trim());T.every(h=>/^:?-+:?$/.test(h))||f.push(T),i+=1}const v=f[0]??[],P=f.slice(1);r.push(`<table><thead><tr>${v.map(T=>`<th>${te(T,a)}</th>`).join("")}</tr></thead><tbody>${P.map(T=>`<tr>${T.map(h=>`<td>${te(h,a)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);continue}if(/^[-*] /.test(u)){c();const f=[];for(;i<s.length&&/^[-*] /.test(s[i]??"");)f.push(`<li>${te((s[i]??"").replace(/^[-*] /,""),a)}</li>`),i+=1;r.push(`<ul>${f.join("")}</ul>`);continue}l.push(u.trim()),i+=1}return c(),r.join(`
`)}function pt(e,n){document.title=e;const a=document.querySelector('meta[name="description"]');a&&a.setAttribute("content",n)}function Pn({id:e}){const n=xn(e);return d.useEffect(()=>{n&&pt(n.title,n.description)},[n]),n?t.jsxs("main",{className:"prose-page",id:"content",children:[t.jsx("article",{className:"prose",dangerouslySetInnerHTML:{__html:ut(n.body)}}),e==="contact"?t.jsx(Nn,{}):null,e==="blog"&&vn().length===0?t.jsx("p",{className:"note",children:"No posts are published yet."}):null,t.jsx(ge,{})]}):null}function Tn({slug:e}){const n=ht(e)??null,a=!n;return d.useEffect(()=>{pt(n?`${n.title} | Stratosfear Records`:"Not published | Stratosfear Records",n?.description??"");let s=document.querySelector('meta[name="robots"]');s||(s=document.createElement("meta"),s.setAttribute("name","robots"),document.head.append(s)),s.setAttribute("content",a?"noindex":"index")},[a,n]),t.jsxs("main",{className:"prose-page",id:"content",children:[a?t.jsxs("article",{className:"prose",children:[t.jsx("h1",{children:"Not published"}),t.jsx("p",{children:"This note is still a draft."})]}):t.jsx("article",{className:"prose",dangerouslySetInnerHTML:{__html:ut(n.body)}}),t.jsx(ge,{})]})}function Nn(){const[e,n]=d.useState(!1);function a(s){s.preventDefault();const r=new FormData(s.currentTarget),i=String(r.get("name")||""),l=String(r.get("email")||""),c=String(r.get("message")||""),u=`Name: ${i}
Email: ${l}

${c}`;window.location.href=`mailto:chris@wholelottavinyl.co.uk?subject=${encodeURIComponent("Stratosfear Records")}&body=${encodeURIComponent(u)}`,n(!0)}return t.jsxs("form",{className:"contact-form",onSubmit:a,children:[t.jsxs("label",{children:["Name",t.jsx("input",{name:"name",required:!0,autoComplete:"name"})]}),t.jsxs("label",{children:["Email",t.jsx("input",{name:"email",type:"email",required:!0,autoComplete:"email"})]}),t.jsxs("label",{children:["Message",t.jsx("textarea",{name:"message",required:!0,rows:5})]}),t.jsx("button",{type:"submit",className:"btn-primary",children:"Email Chris"}),e?t.jsx("p",{className:"note",children:"Your email app should open with the message."}):null]})}function Ln({deck:e,index:n,genre:a,band:s,sort:r,onGenre:i,onBand:l,onSort:c,onIndex:u,onOpen:b,suspended:f=!1}){const{ready:v}=Ce(),P=nt(),[T,h]=d.useState(!1),[w,S]=d.useState(0),[M,C]=d.useState(!1),[B,y]=d.useState(""),j=d.useRef({id:-1,x:0,y:0,dx:0,dy:0,axis:"none",suppress:!1}),F=d.useRef(!1),W=d.useRef(e),X=d.useRef(n),Z=d.useRef(f),se=d.useRef(u),le=d.useRef(b);W.current=e,X.current=n,Z.current=f,se.current=u,le.current=b;const x=e[n],K=Zt(e,n).join("|");d.useEffect(()=>(document.body.classList.add("is-locked"),()=>document.body.classList.remove("is-locked")),[]),d.useEffect(()=>{if(K)for(const m of K.split("|")){const k=new Image;k.decoding="async",k.src=m}},[K]),d.useEffect(()=>{S(0),C(!1)},[a,s,r]),d.useEffect(()=>{function m(k){if(Z.current)return;const G=k.key,I=G==="ArrowLeft"||G==="Left",U=G==="ArrowRight"||G==="Right";if(!I&&!U&&G!=="Enter")return;const V=document.activeElement?.tagName;V==="INPUT"||V==="TEXTAREA"||V==="SELECT"||G==="Enter"&&(V==="BUTTON"||V==="A")||W.current[X.current]&&(I||U?(k.preventDefault(),k.stopPropagation(),p(I?"prev":"next")):G==="Enter"&&(k.preventDefault(),le.current(W.current[X.current].id)))}return window.addEventListener("keydown",m,!0),()=>window.removeEventListener("keydown",m,!0)});function p(m){const k=W.current.length,G=X.current;if(!ue(G,k,m)||F.current)return;const I=ct(G,k,m),U=W.current[I];F.current=!0;const V=()=>{se.current(I),S(0),C(!0),U&&y(`${U.artist}. ${U.title}. ${Le(I,k)}`),window.requestAnimationFrame(()=>{C(!1),F.current=!1})};if(qe()){V();return}C(!1),S(m==="next"?-132:132),window.setTimeout(V,150)}function ee(m){f||F.current||m.button!==0||m.target.closest("button")||(j.current={id:m.pointerId,x:m.clientX,y:m.clientY,dx:0,dy:0,axis:"none",suppress:!1})}function ye(m){const k=j.current;if(k.id!==m.pointerId)return;k.dx=m.clientX-k.x,k.dy=m.clientY-k.y;const G=it(k.dx,k.dy,k.axis);G!==k.axis&&(k.axis=G,G==="x"&&m.currentTarget.setPointerCapture(m.pointerId)),k.axis==="x"&&(C(!0),S(Math.max(-96,Math.min(96,k.dx))))}function ce(m){const k=j.current;if(k.id!==m.pointerId)return;const G=m.currentTarget.offsetWidth||320,I=Math.min(110,Math.max(64,G*.22)),U=k.axis,V=lt(k.dx,k.dy,I);if(k.id=-1,k.suppress=U!=="none",U==="x"&&(V==="next"||V==="prev")&&ue(X.current,W.current.length,V)){p(V);return}C(!1),S(0)}function re(){if(j.current.suppress){j.current.suppress=!1;return}x&&b(x.id)}const A=Q.find(m=>m.id===s)?.label??"Any",R=x?P.ids.includes(x.id):!1;return t.jsxs("main",{className:"swipe",id:"content",tabIndex:-1,"aria-labelledby":"swipe-title",children:[t.jsxs("div",{className:"swipe-bay",children:[t.jsx("h1",{id:"swipe-title",className:"sr-only",children:"Stratosfear Records shop"}),t.jsx("button",{type:"button",className:"hud-btn explore-sky",onClick:()=>E("/sky"),children:"Explore the sky"}),t.jsxs("div",{className:"crate-tools",children:[t.jsxs("button",{type:"button",className:"hud-btn filters-launch",onClick:()=>h(!0),children:["Filters",a!=="any"||s!=="any"?t.jsx("span",{className:"crate-dot","aria-hidden":"true"}):null]}),t.jsxs("label",{className:"swipe-sort",children:[t.jsx("span",{className:"sr-only",children:"Sort"}),t.jsx("select",{value:r,onChange:m=>c(m.target.value),children:fe.map(m=>t.jsx("option",{value:m.id,children:m.label},m.id))})]})]}),!v&&e.length===0?t.jsx("p",{className:"crate-count",children:"Opening the shelves…"}):null,v&&e.length===0?t.jsxs("div",{className:"end-card",children:[t.jsx("h3",{children:"Nothing in that band"}),t.jsx("p",{className:"note",children:"Nothing in stock matches that genre and price. Widen the filters."}),t.jsxs("div",{className:"actions",children:[t.jsx("button",{type:"button",className:"quiet",onClick:()=>h(!0),children:"Filters"}),t.jsx("button",{type:"button",className:"quiet",onClick:()=>E("/cargo"),children:"View basket"})]})]}):null,x?t.jsxs("div",{className:"crate-live",children:[t.jsxs("p",{className:"crate-count","aria-live":"polite",children:[Le(n,e.length),a!=="any"||s!=="any"?t.jsxs("span",{className:"crate-filter-note",children:[" ","· ",J(a)," · ",A]}):null]}),t.jsxs("div",{className:"crate-stage",children:[t.jsx("button",{type:"button",className:"crate-arrow is-prev","aria-label":"Previous record",disabled:!ue(n,e.length,"prev"),onClick:()=>p("prev"),children:t.jsx("span",{"aria-hidden":"true",children:"‹"})}),t.jsxs("article",{className:"crate-card","aria-label":`${x.artist}, ${x.title}. ${J(x.genre)}. ${x.format}. ${x.grade}. ${ae(x)}.${R?" In the basket.":""}`,style:{transform:`translate3d(${w}px, 0, 0)`,transition:M?"none":"transform 160ms var(--ease)"},children:[t.jsx("div",{className:"crate-sleeve",onPointerDown:ee,onPointerMove:ye,onPointerUp:ce,onPointerCancel:ce,onClick:re,children:t.jsx(me,{id:x.id,photo:x.photos[0],eager:!0,sizes:"(max-width: 760px) 88vw, 420px",alt:`${x.artist} — ${x.title}`})}),t.jsxs("div",{className:"crate-band",children:[t.jsx("p",{className:"artist",children:x.artist}),t.jsx("h3",{children:x.title}),t.jsxs("p",{className:"meta",children:[t.jsxs("span",{children:[J(x.genre)," · ",x.format," · ",x.grade]}),t.jsxs("span",{className:"price",children:[ae(x),x.listingType==="auction"?" · Auction":""]})]}),R?t.jsx("p",{className:"crate-held",children:"In the basket"}):null]})]}),t.jsx("button",{type:"button",className:"crate-arrow is-next","aria-label":"Next record",disabled:!ue(n,e.length,"next"),onClick:()=>p("next"),children:t.jsx("span",{"aria-hidden":"true",children:"›"})})]}),t.jsxs("div",{className:"crate-actions",children:[t.jsx("button",{type:"button",className:R?"btn-primary crate-add is-held":"btn-primary crate-add","aria-pressed":R,onClick:()=>{R?E("/cargo"):P.add(x.id)},children:R?"In the basket":"Add to basket"}),t.jsx("button",{type:"button",className:"hud-btn crate-details",onClick:()=>b(x.id),children:"Details"})]}),t.jsx("p",{className:"sr-only","aria-live":"polite",children:B})]}):null,t.jsx(ge,{})]}),T?t.jsxs("div",{className:"filter-sheet",children:[t.jsx("button",{type:"button",className:"nav-back","aria-label":"Close filters",onClick:()=>h(!1)}),t.jsxs("div",{className:"filter-panel",role:"dialog","aria-modal":"true","aria-label":"Filters",children:[t.jsxs("div",{className:"swipe-filters",children:[t.jsxs("fieldset",{className:"field",children:[t.jsx("legend",{children:"Genre"}),t.jsxs("div",{className:"chips",children:[t.jsx("button",{type:"button",className:"chip","aria-pressed":a==="any",onClick:()=>i("any"),children:"Any"}),Me.map(m=>t.jsx("button",{type:"button",className:"chip","aria-pressed":a===m,onClick:()=>i(m),children:J(m)},m))]})]}),t.jsxs("fieldset",{className:"field",children:[t.jsx("legend",{children:"Price"}),t.jsx("div",{className:"chips",children:Q.map(m=>t.jsx("button",{type:"button",className:"chip","aria-pressed":s===m.id,onClick:()=>l(m.id),children:m.label},m.id))})]}),t.jsxs("label",{className:"swipe-sort",children:[t.jsx("span",{className:"sr-only",children:"Sort"}),t.jsx("select",{value:r,onChange:m=>c(m.target.value),children:fe.map(m=>t.jsx("option",{value:m.id,children:m.label},m.id))})]})]}),t.jsx("button",{type:"button",className:"btn-primary",onClick:()=>h(!1),children:"Show records"})]})]}):null]})}const _e="/img/logo-128.webp";function Mn(e,n,a){const s=a?"the record vault":"the sky";if(e==="all"&&n==="any")return a?"The shelves of the vault":"Drifting the whole sky";const r=e==="all"?"every constellation":`the ${J(e)} constellation`,i=n==="any"?"":` · ${Q.find(l=>l.id===n)?.label??""}`;return`Entering ${r}${i} · ${s}`}function jn({route:e}){const{products:n,ready:a}=Ce(),s=nt(),[r,i]=d.useState(!1),[l,c]=d.useState(!1),[u,b]=d.useState(!1),[f,v]=d.useState({id:"",index:0}),[P,T]=d.useState("any"),[h,w]=d.useState("any"),[S,M]=d.useState("popular"),[C,B]=d.useState(0),y=_t(location.hash,location.search),j=y.layout==="list",F=e.name==="record"?e.id:null,W=e.name==="cargo",X=e.name==="swipe",Z=e.name==="page"?e.page:null,se=e.name==="post"?e.slug:null,le=Z||(X?"shop":""),x=d.useRef("swipe"),K=d.useRef("sky");e.name==="swipe"&&(x.current="swipe"),(e.name==="home"||e.name==="browse")&&(x.current="sky");const p=n.find(o=>o.id===F)??null,ee=p&&f.id===p.id?Math.min(f.index,Math.max(p.photos.length-1,0)):0,ye=d.useMemo(()=>[...new Set(n.map(o=>o.format))].sort(),[n]),ce=d.useMemo(()=>[...new Set(n.map(o=>o.grade))].sort(),[n]),re=d.useMemo(()=>Qe(n,{genre:y.genre,band:y.band,q:y.q,format:y.format,grade:y.grade,sort:y.sort}),[n,y.genre,y.band,y.q,y.format,y.grade,y.sort]),A=Mt(re,y.page),R=d.useMemo(()=>Qt(n,{genre:P,band:h,sort:S}),[n,P,h,S]),m=!!p&&K.current==="crate",k=X||m,G=m?R:re,I=p?G.findIndex(o=>o.id===p.id):-1;d.useEffect(()=>{if(R.length===0){C!==0&&B(0);return}C>R.length-1&&B(R.length-1)},[R.length,C]),d.useEffect(()=>{const o=window.setTimeout(()=>i(!0),40);return()=>window.clearTimeout(o)},[]),d.useEffect(()=>{if(!p&&!W)return;const o=window.scrollY;return document.body.classList.add("sheet-open"),document.body.style.top=`-${o}px`,()=>{document.body.classList.remove("sheet-open"),document.body.style.top="",window.scrollTo(0,o)}},[p,W]);const U=d.useRef(H);U.current=H;const V=d.useRef(()=>{}),oe=d.useRef({y:0,top:0,id:-1}),be=d.useRef({id:-1,x:0,y:0,dx:0,dy:0,axis:"none"});d.useEffect(()=>{if(!p&&!W)return;const o=document.activeElement instanceof HTMLElement?document.activeElement:null,g=document.querySelector(".drawer");g?.contains(document.activeElement)||g?.querySelector(".drawer-close")?.focus();const N=L=>{if(L.key==="Escape"){L.preventDefault(),U.current();return}if((L.key==="ArrowLeft"||L.key==="ArrowRight")&&p){const ie=document.activeElement?.tagName;if(ie==="INPUT"||ie==="TEXTAREA"||ie==="SELECT")return;L.preventDefault(),V.current(L.key==="ArrowRight"?"next":"prev");return}if(L.key!=="Tab"||!g)return;const z=[...g.querySelectorAll("button, a, input, select, textarea")].filter(ie=>!ie.hasAttribute("disabled")),O=z[0],Y=z[z.length-1];!O||!Y||(L.shiftKey&&document.activeElement===O?(L.preventDefault(),Y.focus()):!L.shiftKey&&document.activeElement===Y&&(L.preventDefault(),O.focus()))};return window.addEventListener("keydown",N),()=>{window.removeEventListener("keydown",N),document.querySelector(".drawer")||o?.focus()}},[p,W]);function ft(o){o.target.closest("button, a")||(Be(o),o.button===0&&(be.current={id:o.pointerId,x:o.clientX,y:o.clientY,dx:0,dy:0,axis:"none"}))}function gt(o){const g=be.current;if(g.id!==o.pointerId)return;g.dx=o.clientX-g.x,g.dy=o.clientY-g.y;const N=it(g.dx,g.dy,g.axis);N!==g.axis&&(g.axis=N,N==="x"&&o.currentTarget.setPointerCapture(o.pointerId))}function Ee(o){const g=be.current;if(g.id!==o.pointerId){we(o);return}const N=g.axis,L=g.dx,z=g.dy;if(g.id=-1,N==="x"){const O=Math.min(110,Math.max(64,o.currentTarget.offsetWidth*.18)),Y=lt(L,z,O);(Y==="next"||Y==="prev")&&V.current(Y);return}we(o)}function Be(o){o.pointerType!=="mouse"&&(oe.current={y:o.clientY,top:o.currentTarget.scrollTop,id:o.pointerId})}function we(o){if(oe.current.id!==o.pointerId)return;const g=o.clientY-oe.current.y,N=oe.current.top;oe.current.id=-1,N<=0&&g>78&&H()}d.useEffect(()=>{const o=e.name==="page"?pe[e.page]:e.name==="swipe"&&location.pathname.includes("/shop")?pe.shop:e.name==="swipe"?pe.home:void 0,g=e.name==="post"?ht(e.slug):void 0,N=e.name==="record"&&p?`${p.artist} — ${p.title}. ${p.format||"Vinyl"}, grade ${p.grade}, ${ae(p)}. Used vinyl packed in Mansfield.`:"";document.title=o?o.title:g?`${g.title} | Stratosfear Records`:e.name==="record"&&p?`${p.artist} — ${p.title} | Stratosfear Records`:e.name==="cargo"?"Cargo hold — Stratosfear Records":e.name==="post"?"Not published | Stratosfear Records":j?"The vault — Stratosfear Records":"Stratosfear Records";const L=o?.description||g?.description||N;L&&document.querySelector('meta[name="description"]')?.setAttribute("content",L)},[e,j,p]);function D(o,g=!1){const N=o.layout??(j?"list":"sky"),L=e.name==="record"?`/record/${F}`:N==="list"?"/browse":"/sky",z=g?o.page??y.page:1;E(q(L,y,{...o,page:z,layout:N}))}function yt(o){K.current="sky",E(q(`/record/${encodeURIComponent(o)}`,y,{layout:j?"list":"sky"}))}function ke(o){if(!p)return;const g=K.current==="crate"?R:re,N=en(g.map(O=>O.id),p.id,o);if(!N)return;const L=g.findIndex(O=>O.id===N);if(K.current==="crate"){L>=0&&B(L),E(q(`/record/${encodeURIComponent(N)}`,y,{layout:"sky"}));return}const z=Math.floor(Math.max(L,0)/Je)+1;E(q(`/record/${encodeURIComponent(N)}`,y,{page:z,layout:j?"list":"sky"}))}V.current=ke;function H(){if(x.current==="swipe"){E("/swipe");return}E(q(y.layout==="list"?"/browse":"/sky",y,{layout:y.layout}))}return t.jsxs("div",{className:`${r?"vault is-here":"vault is-arriving"}${j?" is-list":""}`,children:[t.jsx("a",{className:"skip-link",href:"#content",children:"Skip to content"}),t.jsxs("div",{className:"phone-bar",children:[t.jsx("button",{type:"button",className:"menu-btn","aria-label":"Menu","aria-expanded":u,onClick:()=>b(o=>!o),children:t.jsx("img",{src:_e,alt:"",width:28,height:28})}),t.jsxs("button",{type:"button",className:l?"hud-btn sound-btn is-on":"hud-btn sound-btn","aria-pressed":l,"aria-label":l?"Ambient on":"Ambient off",onClick:()=>c(Ht()),children:[t.jsx("span",{className:"waves","aria-hidden":"true",children:"♪"}),t.jsx("span",{className:"btn-label",children:l?"Ambient on":"Ambient off"})]}),t.jsxs("button",{type:"button",className:"hud-btn cargo-btn","aria-label":`Basket, ${s.ids.length}`,onClick:()=>E("/cargo"),children:[t.jsx("span",{className:"btn-label",children:"Basket"})," ",t.jsx("span",{className:"count",children:s.ids.length})]})]}),t.jsx(Ot,{current:le,menuOpen:u,onClose:()=>b(!1)}),Z?t.jsx(Pn,{id:Z}):se?t.jsx(Tn,{slug:se}):k?t.jsx(Ln,{deck:R,index:R.length===0?0:Math.min(C,R.length-1),genre:P,band:h,sort:S,onGenre:o=>{T(o),B(0)},onBand:o=>{w(o),B(0)},onSort:o=>{M(o),B(0)},onIndex:B,onOpen:o=>{K.current="crate",E(q(`/record/${encodeURIComponent(o)}`,y,{layout:"sky"}))},suspended:!!p}):t.jsxs("main",{id:"content",tabIndex:-1,children:[t.jsx("header",{className:"topbar",children:t.jsx("img",{className:"logo-mark",src:_e,alt:"Stratosfear Records",width:72,height:72})}),t.jsx("h1",{className:"sr-only",children:"Stratosfear Records"}),t.jsxs("div",{className:"tools",children:[t.jsxs("label",{className:"search-wrap",children:[t.jsx("span",{className:"sr-only",children:"Search artist or title"}),t.jsx("input",{type:"search",placeholder:"Search artist or title",value:y.q,onChange:o=>D({q:o.target.value})})]}),t.jsx("button",{type:"button",className:"hud-btn","aria-pressed":j,onClick:()=>{j&&e.name!=="record"?E(q("/",y,{layout:"sky"})):E(q("/browse",y,{layout:"list"}))},children:j?"Browse as sky":"Browse as list"}),t.jsx("button",{type:"button",className:"hud-btn",onClick:()=>E("/swipe"),children:"Back to the crate"})]}),t.jsxs("nav",{className:"constellations","aria-label":"Genre constellations",children:[t.jsx("button",{type:"button",className:y.genre==="all"?"is-active":"",onClick:()=>D({genre:"all"}),children:"All skies"}),Me.map(o=>t.jsxs("span",{className:"constellation-bit",children:[t.jsx("span",{className:"star-dot","aria-hidden":"true"}),t.jsx("button",{type:"button",className:y.genre===o?"is-active":"",onClick:()=>D({genre:o}),children:J(o)})]},o))]}),t.jsx("nav",{className:"constellations price-hud","aria-label":"Price band",children:Q.map((o,g)=>t.jsxs("span",{className:"constellation-bit",children:[g>0?t.jsx("span",{className:"star-dot","aria-hidden":"true"}):null,t.jsx("button",{type:"button",className:y.band===o.id?"is-active":"",onClick:()=>D({band:o.id}),children:o.label})]},o.id))}),t.jsxs("div",{className:"shelf-tools",children:[t.jsxs("label",{children:[t.jsx("span",{className:"sr-only",children:"Format"}),t.jsxs("select",{value:y.format,onChange:o=>D({format:o.target.value}),children:[t.jsx("option",{value:"any",children:"Any format"}),ye.map(o=>t.jsx("option",{value:o,children:o},o))]})]}),t.jsxs("label",{children:[t.jsx("span",{className:"sr-only",children:"Grade"}),t.jsxs("select",{value:y.grade,onChange:o=>D({grade:o.target.value}),children:[t.jsx("option",{value:"any",children:"Any grade"}),ce.map(o=>t.jsx("option",{value:o,children:o},o))]})]}),t.jsxs("label",{children:[t.jsx("span",{className:"sr-only",children:"Sort"}),t.jsx("select",{value:y.sort,onChange:o=>D({sort:je(o.target.value)?o.target.value:"popular"}),children:fe.map(o=>t.jsx("option",{value:o.id,children:o.label},o.id))})]})]}),t.jsx("p",{className:"sky-label","aria-live":"polite",children:Mn(y.genre,y.band,j)}),a?A.total===0?t.jsx("p",{className:"no-results",children:"No records match that search."}):t.jsxs(t.Fragment,{children:[t.jsxs("p",{className:"result-count",children:[A.start+1,"–",A.start+A.items.length," of ",A.total]}),t.jsx("div",{className:"orbit","aria-label":"Records",children:A.items.map((o,g)=>t.jsxs("button",{type:"button",className:"planet","data-id":o.id,onClick:N=>{N.preventDefault(),N.stopPropagation(),yt(N.currentTarget.dataset.id||o.id)},children:[t.jsx("span",{className:"planet-vis",children:t.jsx(me,{id:o.id,photo:o.photos[0],eager:g===0,alt:`${o.artist} — ${o.title}`})}),t.jsxs("span",{className:"planet-meta",children:[t.jsx("span",{className:"artist",children:o.artist}),t.jsx("span",{className:"title",children:o.title}),t.jsxs("span",{className:"price",children:[ae(o),o.listingType==="auction"?" · Auction":"",o.status==="sold"?" · Sold":""]})]})]},o.id))}),t.jsxs("nav",{className:"pager","aria-label":"Record pages",children:[t.jsx("button",{type:"button",className:"hud-btn",disabled:A.page<=1,onClick:()=>D({page:A.page-1},!0),children:"Previous"}),t.jsxs("span",{children:["Page ",A.page," of ",A.pages]}),t.jsx("button",{type:"button",className:"hud-btn",disabled:A.page>=A.pages,onClick:()=>D({page:A.page+1},!0),children:"Next"})]})]}):t.jsx("p",{className:"no-results",children:"Opening the shelves…"}),t.jsx(ge,{})]}),p?t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"backdrop","aria-label":"Close panel",onClick:H}),t.jsxs("aside",{className:"drawer",role:"dialog","aria-modal":"true","aria-labelledby":"rp-title",onPointerDown:ft,onPointerMove:gt,onPointerUp:Ee,onPointerCancel:Ee,children:[t.jsxs("div",{className:"drawer-bar",children:[I>=0?t.jsx("p",{className:"drawer-count",children:Le(I,G.length)}):t.jsx("span",{}),t.jsx("button",{type:"button",className:"drawer-close","aria-label":"Close",onClick:H,children:t.jsx("span",{"aria-hidden":"true",children:"×"})})]}),t.jsxs("div",{className:"turntable",children:[t.jsx("button",{type:"button",className:"crate-arrow is-prev","aria-label":"Previous record",disabled:I<=0,onClick:()=>ke("prev"),children:t.jsx("span",{"aria-hidden":"true",children:"‹"})}),t.jsx("div",{className:"tt-platter",children:t.jsx(me,{id:p.id,photo:p.photos[ee],eager:!0,sizes:"280px",alt:`${p.artist} — ${p.title}, photo ${ee+1}`})}),t.jsx("div",{className:"tt-arm","aria-hidden":"true"}),t.jsx("button",{type:"button",className:"crate-arrow is-next","aria-label":"Next record",disabled:I<0||I>=G.length-1,onClick:()=>ke("next"),children:t.jsx("span",{"aria-hidden":"true",children:"›"})})]}),p.photos.length>1?t.jsx("ul",{className:"rp-photos","aria-label":"Photos of this record",children:p.photos.map((o,g)=>t.jsx("li",{children:t.jsx("button",{type:"button",className:g===ee?"rp-photo is-on":"rp-photo","aria-label":`Photo ${g+1} of ${p.photos.length}`,"aria-pressed":g===ee,onClick:()=>v({id:p.id,index:g}),children:t.jsx("img",{src:Ge(o),alt:"",width:56,height:56,loading:"lazy",decoding:"async"})})},o))}):null,t.jsx("p",{className:"rp-artist",children:p.artist}),t.jsx("h2",{id:"rp-title",children:p.title}),t.jsxs("p",{className:"rp-meta",children:[p.shelfGenre||J(p.genre)," · ",p.format," · ",p.catalogNumber]}),t.jsx("p",{children:p.grade}),t.jsxs("p",{className:"rp-price",children:[ae(p),p.listingType==="auction"?" · Auction":""]}),t.jsx("p",{children:p.blurb}),p.buyUrl?t.jsx("a",{className:"btn-primary",href:p.buyUrl,target:"_blank",rel:"noreferrer",children:Lt(p.listingType)}):null,p.status==="sold"?t.jsx("button",{type:"button",className:"btn-primary",disabled:!0,children:"Sold"}):s.ids.includes(p.id)?t.jsx("button",{type:"button",className:"btn-primary",onClick:()=>E("/cargo"),children:"In the basket"}):t.jsx("button",{type:"button",className:"btn-primary",onClick:()=>{s.add(p.id)},children:"Add to basket"})]})]}):null,W?t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"backdrop","aria-label":"Close panel",onClick:H}),t.jsxs("aside",{className:"drawer",role:"dialog","aria-modal":"true","aria-labelledby":"cargo-title",onPointerDown:Be,onPointerUp:we,children:[t.jsx("div",{className:"drawer-bar",children:t.jsx("button",{type:"button",className:"drawer-close","aria-label":"Close",onClick:H,children:t.jsx("span",{"aria-hidden":"true",children:"×"})})}),t.jsx("h2",{id:"cargo-title",children:"Basket"}),s.records.length===0?t.jsx("p",{className:"cargo-empty",children:"Your basket is empty. Add a record from the crate, or from its page."}):t.jsx("ul",{className:"cargo-list",children:s.records.map(o=>t.jsxs("li",{children:[t.jsx(me,{id:o.id,photo:o.photos[0],sizes:"56px",alt:`${o.artist} — ${o.title}`}),t.jsxs("p",{className:"cargo-item-title",children:[t.jsx("strong",{children:o.title}),t.jsx("span",{children:o.artist})]}),t.jsx("p",{className:"cargo-item-price",children:o.status==="sold"?"Sold":ae(o)}),t.jsx("button",{type:"button",className:"hud-btn",onClick:()=>{s.remove(o.id)},children:"Remove"})]},o.id))}),s.records.length>0?t.jsx(Dt,{records:s.records}):null]})]}):null]})}function Cn(){const[e,n]=d.useState(()=>Ve(location.pathname,location.hash,"/",location.search));return d.useLayoutEffect(()=>{const a=()=>n(Ve(location.pathname,location.hash,"/",location.search));a(),window.addEventListener("hashchange",a),window.addEventListener("popstate",a);const s=kt(a);return()=>{window.removeEventListener("hashchange",a),window.removeEventListener("popstate",a),s()}},[]),e}function Gn(){const e=Cn();return t.jsx(Bt,{children:t.jsxs(Vt,{children:[t.jsx(St,{}),t.jsx(jn,{route:e})]})})}const mt=document.getElementById("root");if(!mt)throw new Error("Missing root");bt.createRoot(mt).render(t.jsx(d.StrictMode,{children:t.jsx(Gn,{})}));document.documentElement.classList.add("boot-done");
