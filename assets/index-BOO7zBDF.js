import{r as c,j as e,c as mt}from"./react-CrowJ5J7.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&s(l)}).observe(document,{childList:!0,subtree:!0});function a(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=a(i);fetch(i.href,r)}})();const Oe=["about","contact","feedback","shipping","blog","ebay","terms","privacy","returns"];function ft(n){const t=(n||"#/").replace(/^#/,""),[a,s=""]=t.split("?"),i=new URLSearchParams(s),r=a.split("/").filter(Boolean);return r[0]==="browse"?{name:"browse",genre:i.get("genre")||"all",band:i.get("band")||"any",q:i.get("q")||""}:r[0]==="record"&&r[1]?{name:"record",id:decodeURIComponent(r[1])}:r[0]==="sky"?{name:"home"}:r[0]==="swipe"?{name:"swipe"}:r[0]==="cargo"?{name:"cargo"}:{name:"swipe"}}function Ce(n,t,a="/"){let s=n||"/";s=s.replace(/^\/stratosfear-site(?=\/|$)/,"")||"/";const i=a.endsWith("/")?a.slice(0,-1):a;i&&s.startsWith(i)&&(s=s.slice(i.length)),s=s.replace(/\/index\.html$/,"").replace(/\/+$/,"");const r=s.split("/").filter(Boolean);return r[0]==="record"&&r[1]?{name:"record",id:decodeURIComponent(r[1])}:r[0]==="blog"&&r[1]?{name:"post",slug:decodeURIComponent(r[1])}:r[0]==="shop"?{name:"swipe"}:r[0]==="checkout"&&(r[1]==="success"||r[1]==="cancel")?{name:"page",page:r[1]==="success"?"checkout-success":"checkout-cancel"}:r[0]&&Oe.includes(r[0])?{name:"page",page:r[0]}:ft(t)}const Pe=new Set;function gt(n){return Pe.add(n),()=>Pe.delete(n)}function yt(){for(const n of Pe)n()}function G(n){const t=n.startsWith("#")?n.slice(1):n,a=new URL(location.href),s="/",i=new URL(s,location.origin),r=t.split("?")[0]?.split("/").filter(Boolean)??[],l=r[0]||"",d=i.pathname.endsWith("/")?i.pathname:`${i.pathname}/`;t==="/swipe"||t==="/"||t==="/shop"||l==="shop"?(a.pathname=d,a.hash=""):l==="blog"&&r[1]?(a.pathname=`${d}blog/${r[1]}/`,a.hash=""):Oe.includes(l)?(a.pathname=`${d}${l}/`,a.hash=""):(a.pathname=d,a.hash=t);const p=`${a.pathname}${a.search}${a.hash}`,b=`${location.pathname}${location.search}${location.hash}`;p!==b&&history.pushState(null,"",a.href),yt()}function _e(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}const Ge="/",bt=[["p-ring","planet-ring.webp"],["p-teal","planet-teal.webp"],["p-sand","planet-sand.webp"],["p-violet","planet-violet.webp"],["p-ice","planet-ice.webp"]];function wt(){const n=c.useRef(null);return c.useEffect(()=>{const t=n.current,a=t?.getContext("2d");if(!t||!a)return;const s=t,i=a,r=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),r:Math.random()<.08?1.7:.8,phase:Math.random()*Math.PI*2,speed:.35+Math.random()*.45})),l=_e();let d=0,p=!1;function b(v){if(p)return;const P=Math.min(2,window.devicePixelRatio||1),N=s.clientWidth,h=s.clientHeight,w=Math.max(1,Math.floor(N*P)),x=Math.max(1,Math.floor(h*P));(s.width!==w||s.height!==x)&&(s.width=w,s.height=x),i.setTransform(P,0,0,P,0,0),i.clearRect(0,0,N,h),i.fillStyle="#f6f1e6";for(const E of r){const M=l?.8:.25+.75*(.5+.5*Math.sin(v/1e3*E.speed+E.phase));i.globalAlpha=M,i.beginPath(),i.arc(E.x*N,E.y*h,E.r,0,Math.PI*2),i.fill()}i.globalAlpha=1,!l&&document.visibilityState==="visible"&&(d=window.requestAnimationFrame(b))}d=window.requestAnimationFrame(b);const f=()=>{!l&&document.visibilityState==="visible"&&(d=window.requestAnimationFrame(b))};return document.addEventListener("visibilitychange",f),()=>{p=!0,window.cancelAnimationFrame(d),document.removeEventListener("visibilitychange",f)}},[]),e.jsxs("div",{className:"space-scene","aria-hidden":"true",children:[e.jsx("img",{className:"space-sky",src:`${Ge}img/strata-sky.webp`,alt:""}),e.jsx("canvas",{ref:n,className:"space-twinkle"}),bt.map(([t,a])=>e.jsx("img",{className:`space-planet ${t}`,src:`${Ge}img/${a}`,alt:""},t)),e.jsx("div",{className:"space-veil"})]})}const Xe=[{id:"sf-ex-01",artist:"The Night Orbits",title:"Silver Meridian",format:"LP",grade:"NM/VG+",pricePence:1800,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-01",catalogNumber:"SF-EX-01",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up midnight session of piano, brushed brass and quiet cymbals.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f0d9a8",b:"#8a6230",c:"#241428",monogram:"NO"}},{id:"sf-ex-02",artist:"Coral Drift Ensemble",title:"Tides of Io",format:"LP",grade:"VG+/VG",pricePence:1400,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-02",catalogNumber:"SF-EX-02",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imaginary coastal jazz: warm reeds over a slow, moonlit pulse.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5ece8",b:"#1c4d6e",c:"#0e1a22",monogram:"CD"}},{id:"sf-ex-03",artist:"Marble Room",title:"Velvet Frequency",format:"LP",grade:"NM/NM",pricePence:2200,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-03",catalogNumber:"SF-EX-03",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional late-night soul record: close harmonies and a deep, unhurried groove.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f3c6a0",b:"#8d3a32",c:"#2a1018",monogram:"MR"}},{id:"sf-ex-04",artist:"The Late Hours",title:"Copper Street Glow",format:"LP",grade:"VG+/VG+",pricePence:1600,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-04",catalogNumber:"SF-EX-04",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Invented street-corner soul, all organ shimmer and a copper-coloured bass line.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e8b86d",b:"#8c3a1e",c:"#1c100c",monogram:"LH"}},{id:"sf-ex-05",artist:"Ion Chamber",title:"Pulse Lattice",format:"LP",grade:"NM/VG+",pricePence:2e3,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-05",catalogNumber:"SF-EX-05",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up analogue sequence: spare, glowing, built from pulses and space.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#b7a6ee",b:"#245e62",c:"#10131c",monogram:"IC"}},{id:"sf-ex-06",artist:"Aurora Circuit",title:"Glass Horizon",format:'12"',grade:"VG+/VG",pricePence:1500,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-06",catalogNumber:"SF-EX-06",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imaginary neon-lit electronics, thin as glass and slowly drifting.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#c5f2ef",b:"#2a3a7a",c:"#10131c",monogram:"AC"}},{id:"sf-ex-07",artist:"Red Dune Band",title:"Canyon Radio",format:"LP",grade:"VG+/VG",pricePence:1200,genre:"Rock",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-07",catalogNumber:"SF-EX-07",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional desert-rock transmission: cracked amps, long shadows, open sky.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f0c070",b:"#a04a18",c:"#24140e",monogram:"RD"}},{id:"sf-ex-08",artist:"The Hollow Spires",title:"Northern Static",format:"LP",grade:"NM/VG+",pricePence:1900,genre:"Rock",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-08",catalogNumber:"SF-EX-08",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Made-up northern rock: tall guitars, a cold wind, and a chorus that never quite lands.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5dde8",b:"#3d4c60",c:"#161c28",monogram:"HS"}},{id:"sf-ex-09",artist:"Kosmische Workshop",title:"Motorik Bloom",format:"LP",grade:"NM/NM",pricePence:2400,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-09",catalogNumber:"SF-EX-09",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. An invented kosmische workout: one insistent beat, synths unfolding like weather.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e4d7c4",b:"#5c4a86",c:"#14241e",monogram:"KW"}},{id:"sf-ex-10",artist:"Analog Pilots",title:"Second Sun",format:"LP",grade:"VG+/VG+",pricePence:1700,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-10",catalogNumber:"SF-EX-10",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional prog voyage: organ, tape hiss, and a second sun over the rim.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#ffd36a",b:"#b04a28",c:"#241428",monogram:"AP"}},{id:"sf-ex-11",artist:"Lantern Quartet",title:"Low Ember",format:"LP",grade:"NM/NM",pricePence:2600,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-11",catalogNumber:"SF-EX-11",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imagined late quartet: a held note, a brushed snare, and a room that stays warm.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f2d2a2",b:"#6e3a28",c:"#1a120e",monogram:"LQ"}},{id:"sf-ex-12",artist:"Salt Hymns",title:"Kitchen Light",format:'7"',grade:"NM/VG+",pricePence:1100,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-12",catalogNumber:"SF-EX-12",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional two-song soul single, close-miked and a little worn at the edges.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f6e1c8",b:"#a85a48",c:"#241816",monogram:"SH"}},{id:"sf-ex-13",artist:"Glass Telegraph",title:"Carrier Quiet",format:"LP",grade:"NM/VG+",pricePence:2800,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-13",catalogNumber:"SF-EX-13",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Invented long-form electronics: a carrier tone, then weather moving across it.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5e4f2",b:"#314868",c:"#10141c",monogram:"GT"}},{id:"sf-ex-14",artist:"Paper Satellites",title:"Quiet Orbit",format:"LP",grade:"VG+/VG",pricePence:1300,genre:"Rock",photos:[],status:"sold",source:"example",sourceId:"sf-ex-14",catalogNumber:"SF-EX-14",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up guitar record marked sold, so the preview can show that state.",notes:"Example of a sold row. Not real stock, and not a real sale.",example:!0,cover:{a:"#e7e2d8",b:"#5c6570",c:"#1a1c20",monogram:"PS"}},{id:"sf-ex-15",artist:"Violet Meter",title:"Endless Carriage",format:"2xLP",grade:"NM/NM",pricePence:3200,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-15",catalogNumber:"SF-EX-15",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. An invented double album: one pulse, four sides, no chorus in a hurry.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e6d4f0",b:"#4a3068",c:"#140e18",monogram:"VM"}},{id:"sf-ex-17",artist:"The Night Orbits",title:"Brass Weather",format:"LP",grade:"NM/VG+",pricePence:1900,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-17",catalogNumber:"SF-EX-17",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Another invented Night Orbits session: muted brass and a slow walk home.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f4e2bc",b:"#6e4a28",c:"#1a140e",monogram:"NO"}},{id:"sf-ex-16",artist:"North Annex",title:"Wool and Wire",format:"LP",grade:"NM/VG+",pricePence:2100,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-16",catalogNumber:"SF-EX-16",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Fictional small-group jazz with a dry room and a patient bass.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#efe6d4",b:"#6a5844",c:"#1c1814",monogram:"NA"}}],Be=["Amber Relay","Paper Lantern","The Quiet Grid","Salt Parish","Low Voltage Choir","Harbour Index","Glass Orchard","Night Bus Theory","Copper Aviary","The Soft Archive","Mariner's Rest","Field Recording Club","Second Lantern","Static Orchard","Blue Meridian"],ke=["Room Tone","Late Platform","Minor Weather","Unlisted Street","Soft Circuit","North Window","Paper Moon","Slow Voltage","Empty Carriage","Kindling","After the Ferry","Small Hours","Open Channel","Dust and Brass","Second Pressing"],Re=["LP",'12"','7"','10"'],Ve=["NM/NM","NM/VG+","VG+/VG+","VG+/VG","VG/VG"],Ie=["Jazz","Soul","Electronic","Rock","Prog"],Ae=["#c4553a","#2f9b96","#7a52b3","#8a6230","#4a6a8a","#b794ff","#d7c4a3","#e7b3a0"];function kt(n){const t=n+1,a=`sf-ex-${String(1e3+t).padStart(4,"0")}`,s=Ie[n%Ie.length],i=Re[n%Re.length],r=Ve[n%Ve.length],l=1e3+n*137%2401,d=1972+n%53,p=Be[n%Be.length],b=`${ke[n%ke.length]} ${Math.floor(n/ke.length)+1}`,f=Ae[n%Ae.length];return{id:a,artist:p,title:b,format:i,grade:r,pricePence:l,genre:s,photos:[],status:n%47===0?"sold":"in_stock",source:"example",sourceId:a,catalogNumber:`SF-EX-${1e3+t}`,labelName:"Example Press",country:"UK",year:d,blurb:"Example item. Generated preview stock so the shelves can be tested at scale. Not a real pressing.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f3eadc",b:f,c:"#12141c",monogram:"EX"}}}const vt=1e3-Xe.length;[...Xe.map((n,t)=>({...n,year:n.year??2026-t})),...Array.from({length:vt},(n,t)=>kt(t))];function Fe(n,t){return n.find(a=>a.id===t)}const Te=["Jazz","Soul","Electronic","Rock","Prog"],Q=[{id:"10-15",label:"£10–15",test:n=>n>=1e3&&n<=1500},{id:"15-20",label:"£15–20",test:n=>n>1500&&n<=2e3},{id:"20plus",label:"£20+",test:n=>n>2e3},{id:"any",label:"Any",test:n=>n>=1e3}],qe=1e3;function J(n){return n==="Prog"?"Prog / Krautrock":n==="any"||n==="all"?"Any":n}function xt(n){return Q.find(t=>t.id===n)??Q[Q.length-1]}function ae(n){const t=ne(n.pricePence);return n.listingType==="auction"?`${t} current bid`:t}function St(n){return n==="auction"?"Bid on eBay":"Buy on eBay"}function ne(n){const t=n%100===0;return new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP",minimumFractionDigits:t?0:2,maximumFractionDigits:2}).format(n/100)}const me=[{id:"popular",label:"Popular"},{id:"newest",label:"Newest in"},{id:"price-asc",label:"Price, low to high"},{id:"price-desc",label:"Price, high to low"},{id:"artist",label:"Artist A–Z"},{id:"grade",label:"Best grade"}];function je(n){return me.some(t=>t.id===n)}function $e(n){const t=n.split("/")[0]?.trim().toUpperCase().replace(/\s+/g,"")??"",a=[["NM",50],["VG+",30],["VG-",18],["G+",12],["EX",40],["VG",20],["M",60],["G",10]];for(const[s,i]of a)if(t===s||t.startsWith(s))return i;return 0}function We(n){if(n.startDate){const t=Date.parse(n.startDate);if(Number.isFinite(t))return t}return(n.year??0)*864e5}const He=24;function Ye(n,t){const a=t.q?.trim().toLowerCase()??"",s=t.band&&t.band!=="any"?xt(t.band):null,i=n.filter(l=>l.pricePence<qe||t.status&&l.status!==t.status||t.genre&&t.genre!=="all"&&t.genre!=="any"&&l.genre!==t.genre||t.format&&t.format!=="any"&&l.format!==t.format||t.grade&&t.grade!=="any"&&l.grade!==t.grade||s&&t.band!=="any"&&!s.test(l.pricePence)?!1:ve(l,a)<99),r=je(t.sort)?t.sort:"popular";return i.slice().sort((l,d)=>{if(a){const p=ve(l,a)-ve(d,a);if(p!==0)return p}return r==="popular"?(d.watchers??0)-(l.watchers??0)||l.artist.localeCompare(d.artist):r==="newest"?We(d)-We(l)||d.id.localeCompare(l.id):r==="price-asc"?l.pricePence-d.pricePence||l.id.localeCompare(d.id):r==="price-desc"?d.pricePence-l.pricePence||l.id.localeCompare(d.id):r==="artist"?l.artist.localeCompare(d.artist,"en")||l.title.localeCompare(d.title,"en"):$e(d.grade)-$e(l.grade)||l.artist.localeCompare(d.artist)})}function ve(n,t){if(!t)return 0;const a=n.artist.toLowerCase(),s=n.title.toLowerCase();return a===t||s===t?0:a.startsWith(t)?1:s.startsWith(t)?2:`${a} ${s}`.split(/[^a-z0-9]+/).includes(t)?3:a.includes(t)||s.includes(t)?4:99}function Pt(n,t,a=He){const s=n.length,i=Math.max(1,Math.ceil(s/a)),r=Math.min(Math.max(1,t||1),i),l=(r-1)*a;return{items:n.slice(l,l+a),page:r,pages:i,total:s,start:l}}function _(n){return typeof n=="string"?n.trim():""}function Nt(n){return Te.includes(n)?n:"Rock"}function Tt(n){const t=String(n.item??"").trim(),a=_(n.title)||_(n.raw_title),s=Number(n.price);if(!t||!a||!Number.isFinite(s))return null;const i=Math.round(s*100);if(i<qe)return null;const r=_(n.genre)||"Rock",l=(n.photos??[]).filter(d=>typeof d=="string"&&d.startsWith("https://i.ebayimg.com/"));return{id:t,artist:_(n.artist),title:a,format:_(n.format),grade:_(n.grade),pricePence:i,genre:Nt(r),shelfGenre:r,genreGuessed:!0,parseGuessed:!!n.parse_guessed,photos:l,status:"in_stock",source:"ebay",sourceId:t,catalogNumber:_(n.catno),labelName:"",country:"",year:typeof n.year=="number"?n.year:null,watchers:typeof n.watchers=="number"?n.watchers:0,startDate:_(n.start_date)||void 0,blurb:"",notes:"",example:!1,cover:{a:"#12141c",b:"#d7c4a3",c:"#1b2430",monogram:t.slice(-2)},buyUrl:_(n.ebay_url)||`https://www.ebay.co.uk/itm/${t}`,listingType:"fixed"}}function jt(n){const t=[],a=new Set;for(const s of n){const i=Tt(s);!i||a.has(i.id)||(a.add(i.id),t.push(i))}return t}const Ue="https://stratosfear-records.wholelottavinyl.workers.dev".trim().replace(/\/$/,""),Je="stratosfear-cargo-v2";function Et(){try{const n=JSON.parse(localStorage.getItem(Je)||"[]");return Array.isArray(n)?n.filter(t=>typeof t=="string"):[]}catch{return[]}}function xe(n){try{localStorage.setItem(Je,JSON.stringify(n))}catch{}}const Qe=c.createContext({products:[],source:"stock",ready:!1});function Lt({children:n}){const[t,a]=c.useState([]),[s,i]=c.useState(new Set),r="stock",[l,d]=c.useState(!1);c.useEffect(()=>{if(!Ue)return;let f=!1;return fetch(`${Ue}/api/sold`,{headers:{accept:"application/json"}}).then(v=>v.ok?v.json():null).then(v=>{f||!v||!Array.isArray(v.ids)||i(new Set(v.ids.filter(P=>typeof P=="string")))}).catch(()=>{}),()=>{f=!0}},[]),c.useEffect(()=>{let f=!1;return fetch("/ebay-active.json").then(v=>{if(!v.ok)throw new Error(String(v.status));return v.json()}).then(v=>{!f&&Array.isArray(v)&&a(jt(v))}).catch(()=>{}).finally(()=>{f||d(!0)}),()=>{f=!0}},[]);const p=c.useMemo(()=>t.map(f=>s.has(f.id)?{...f,status:"sold"}:f),[t,s]),b=c.useMemo(()=>({products:p,source:r,ready:l}),[p,r,l]);return e.jsx(Qe.Provider,{value:b,children:n})}function Ee(){return c.useContext(Qe)}const Ze=c.createContext(null);function Mt({children:n}){const{products:t,ready:a}=Ee(),[s,i]=c.useState(Et),r=c.useRef(s);r.current=s;const[l,d]=c.useState(null);function p(h){d(h),window.setTimeout(()=>d(w=>w===h?null:w),2600)}c.useEffect(()=>{if(!a)return;const h=new Set(t.map(w=>w.id));i(w=>{const x=w.filter(E=>h.has(E));return x.length===w.length?w:(r.current=x,xe(x),x)})},[t,a]);const b=s.map(h=>Fe(t,h)).filter(h=>!!h),f=b.reduce((h,w)=>h+w.pricePence,0);async function v(h){const w=Fe(t,h);if(!w)return"missing";if(w.status!=="in_stock")return p(`${w.title} is already marked sold.`),"sold";const x=r.current;if(x.includes(h))return p(`${w.title} is already in the basket.`),"duplicate";const E=[...x,h];return r.current=E,i(E),xe(E),p(`Added ${w.title} to the basket.`),"added"}async function P(h){const w=r.current.filter(x=>x!==h);r.current=w,i(w),xe(w)}const N={ids:s,records:b,totalPence:f,add:v,remove:P,message:l};return e.jsxs(Ze.Provider,{value:N,children:[n,l?e.jsx("p",{className:"toast",role:"status",children:l}):null]})}function et(){const n=c.useContext(Ze);if(!n)throw new Error("Cargo is only available inside the shop");return n}const ue={home:{title:"Vinyl Records UK | Stratosfear, Mansfield",description:"Used vinyl records for sale from Mansfield: LPs and 12 inch singles from £10, posted tracked across the East Midlands, the UK and worldwide.",path:"/"},shop:{title:"LP Records For Sale UK | Stratosfear Shop",description:"Used LP records for sale from £10, plus 12 inch singles, packed in Mansfield and posted to Nottingham, Derby, Leicester, Lincoln and beyond.",path:"/shop/"},about:{title:"About Stratosfear Records | Mansfield Vinyl",description:"Stratosfear Records is an online used vinyl shop in Mansfield, East Midlands, run by Chris Faulkes — the same stock as the eBay shop, from £10.",path:"/about/"},contact:{title:"Contact Stratosfear Records | Mansfield",description:"Email or call Stratosfear Records in Mansfield. We typically reply within one working day. Collect by appointment or have records posted tracked.",path:"/contact/"},feedback:{title:"Customer Feedback | Stratosfear Records",description:"Real buyer reviews for this Mansfield vinyl seller, quoted from WholeLottaVinyl reviews, plus a link to the eBay feedback profile.",path:"/feedback/"},shipping:{title:"Vinyl Shipping UK | Stratosfear Records",description:"UK vinyl postage from £2.70, free Mansfield collection, tracked post to the East Midlands and worldwide. Dispatch within one working day.",path:"/shipping/"},blog:{title:"Vinyl Blog UK | Stratosfear Records",description:"Short guides to used vinyl for sale from Mansfield: what is in the crate, what to check before you buy, and records posted across the East Midlands.",path:"/blog/"},ebay:{title:"Also On eBay | Stratosfear Records",description:"The same used vinyl is listed in the wholelottavinyl eBay shop. Buy here or on eBay; both are packed by Chris Faulkes in Mansfield.",path:"/ebay/"},terms:{title:"Terms of Sale | Stratosfear Records",description:"Terms for Stratosfear Records, Chris Faulkes t/a WholelottaVinyl. eBay prices, eBay postage, 60-day returns and the statutory 14-day right to cancel.",path:"/terms/"},privacy:{title:"Privacy | Stratosfear Records",description:"How Stratosfear Records handles your details. Chris Faulkes t/a WholelottaVinyl, Mansfield. No customer account on this site yet.",path:"/privacy/"},returns:{title:"Returns | Stratosfear Records",description:"60 days to return a record with a prepaid UK label, plus the statutory 14-day right to cancel. Packed in Mansfield.",path:"/returns/"},"checkout-success":{title:"Payment received | Stratosfear Records",description:"Stripe has taken the payment. We pack the records in Mansfield.",path:"/checkout/success/"},"checkout-cancel":{title:"Checkout cancelled | Stratosfear Records",description:"No payment was taken. Your basket is still here.",path:"/checkout/cancel/"}};function Ct(n){const t=n.toLowerCase(),a=t.includes('7"')||t.includes("7 inch")||t==="10 x 7",s=t.includes("lp")||t.includes("12")||t.includes("box");return a&&!s?"seven":"lp"}const Gt={"uk-door":270,"uk-locker":340,"uk-tracked":470},Bt={"uk-door":270,"uk-locker":350,"uk-tracked":380},Rt={europe:1400,americas:2400,australia:3400};function tt(n,t){if(n.length===0||t==="collect")return{pence:0,summary:t==="collect"?"Collection in Mansfield is free.":"No records to post."};const a=n.some(f=>Ct(f)==="lp"),s=n.length-1,i=t==="europe"||t==="americas"||t==="australia",r=i?100:50,l=i?a?Rt[t]:1600:a?Gt[t]:Bt[t],d=a?"LP / 12 inch":"7 inch",b=s===0?"no extras":`${i?"£1":"50p"} × ${s} extra`;return{pence:l+s*r,summary:`${n.length} records · ${d} parcel · first record plus ${b}`}}const Vt="sr10";function It(n,t,a){const s=n.filter(p=>p.listingType!=="auction"),i=s.reduce((p,b)=>p+b.pricePence,0),r=a.trim().toLowerCase()===Vt&&i>0,l=r?Math.round(i*.1):0,d=tt(s.map(p=>p.format),t);return{recordsPence:i,discountPence:l,codeApplied:r,postagePence:d.pence,postageSummary:d.summary,totalPence:i-l+d.pence,payable:s}}const De="https://stratosfear-records.wholelottavinyl.workers.dev".trim().replace(/\/$/,""),At=[{id:"uk-door",label:"InPost store to door"},{id:"uk-locker",label:"InPost locker"},{id:"uk-tracked",label:"Royal Mail Tracked 24"},{id:"collect",label:"Collect in Mansfield"},{id:"europe",label:"Europe"},{id:"americas",label:"Americas"},{id:"australia",label:"Australia"}];function Ft({records:n}){const[t,a]=c.useState("uk-door"),[s,i]=c.useState(""),[r,l]=c.useState(!1),[d,p]=c.useState(""),b=n.filter(h=>h.status==="in_stock"),f=n.filter(h=>h.status!=="in_stock"),v=b.map(h=>h.format),P=It(b,t,s);async function N(){if(p(""),!De){p("Checkout is not configured on this build.");return}if(!b.length){p("Remove the sold copy before checkout.");return}l(!0);try{const h=await fetch(`${De}/api/checkout`,{method:"POST",headers:{accept:"application/json","content-type":"application/json"},body:JSON.stringify({ids:b.map(x=>x.id),service:t,code:s})}),w=await h.json().catch(()=>({}));if(!h.ok||!w.url){p(w.error||"Checkout did not open.");return}window.location.assign(w.url)}catch{p("Checkout did not open. Try again in a moment.")}finally{l(!1)}}return e.jsxs("div",{className:"basket-pay",children:[e.jsxs("fieldset",{className:"postage-choices",children:[e.jsx("legend",{children:"Postage"}),At.map(h=>{const w=tt(v,h.id);return e.jsxs("label",{children:[e.jsxs("span",{children:[e.jsx("input",{type:"radio",name:"postage",checked:t===h.id,onChange:()=>a(h.id)}),h.label]}),e.jsx("span",{children:b.length?ne(w.pence):"—"})]},h.id)})]}),e.jsxs("label",{className:"basket-code",children:["Discount code",e.jsx("input",{value:s,onChange:h=>i(h.target.value),autoComplete:"off",autoCapitalize:"characters",spellCheck:!1,placeholder:"Optional"})]}),e.jsxs("p",{className:"basket-lines",children:[e.jsxs("span",{children:["Records ",ne(P.recordsPence)]}),P.discountPence>0?e.jsxs("span",{children:["SR10 −",ne(P.discountPence)]}):null,e.jsxs("span",{children:["Postage ",ne(P.postagePence)]})]}),e.jsxs("p",{className:"total",children:["Total ",e.jsx("span",{children:ne(P.totalPence)})]}),f.length?e.jsx("p",{className:"checkout-error",children:"A copy in the basket has sold. Remove it before paying."}):null,d?e.jsx("p",{className:"checkout-error",children:d}):null,e.jsx("button",{type:"button",className:"btn-primary",disabled:r||b.length===0||f.length>0,onClick:()=>{N()},children:r?"Opening checkout…":"Checkout"})]})}function pe({id:n,photo:t,eager:a=!1,sizes:s="(max-width: 700px) 46vw, 200px",alt:i=""}){return t?e.jsx("img",{className:"sleeve","data-id":n,src:t,alt:i,width:320,height:320,sizes:s,loading:a?"eager":"lazy",decoding:"async",fetchPriority:a?"high":"auto"}):e.jsx("span",{className:"sleeve sleeve-missing","data-id":n,role:"img","aria-label":i||"Photo on eBay",children:"Photo on eBay"})}function fe(){return e.jsxs("footer",{className:"site-foot",children:[e.jsxs("p",{children:[e.jsx("button",{type:"button",onClick:()=>G("/terms"),children:"Terms"}),e.jsx("button",{type:"button",onClick:()=>G("/privacy"),children:"Privacy"}),e.jsx("button",{type:"button",onClick:()=>G("/returns"),children:"Returns"})]}),e.jsxs("p",{className:"social",children:[e.jsx("a",{href:"https://www.wholelottavinyl.com/",target:"_blank",rel:"noreferrer",children:"Whole Lotta Vinyl"}),e.jsx("a",{href:"https://www.tiktok.com/@wholelottavinylstore",target:"_blank",rel:"noreferrer",children:"TikTok"}),e.jsx("a",{href:"https://www.instagram.com/wholelottavinylstore/",target:"_blank",rel:"noreferrer",children:"Instagram"})]}),e.jsx("p",{children:"Chris Faulkes t/a WholelottaVinyl · Mansfield · Card checkout by Stripe"})]})}const $t=[["shop","Shop"],["about","About"],["contact","Contact"],["feedback","Feedback"],["shipping","Shipping"],["blog","Blog"],["ebay","eBay"]];function Ke({current:n,onPick:t}){return e.jsx(e.Fragment,{children:$t.map(([a,s])=>e.jsx("button",{type:"button",className:n===a?"is-active":"",onClick:()=>{G(`/${a}`),t?.()},children:s},a))})}function Wt({current:n,menuOpen:t,onClose:a}){return e.jsxs(e.Fragment,{children:[e.jsx("nav",{className:"site-nav","aria-label":"Shop pages",children:e.jsx(Ke,{current:n})}),t?e.jsxs("div",{className:"nav-layer",children:[e.jsx("button",{type:"button",className:"nav-back","aria-label":"Close menu",onClick:a}),e.jsx("nav",{className:"nav-drawer","aria-label":"Shop pages",children:e.jsx(Ke,{current:n,onPick:a})})]}):null]})}function Ut(n){const t=new URLSearchParams(n.split("?")[1]||""),a=t.get("sort"),s=Number(t.get("page")||"1");return{genre:t.get("genre")||"all",band:t.get("band")||"any",q:t.get("q")||"",format:t.get("format")||"any",grade:t.get("grade")||"any",sort:je(a)?a:"popular",page:Number.isFinite(s)&&s>0?Math.floor(s):1,layout:t.get("layout")==="list"?"list":"sky"}}function Dt(n,t={}){const a={...n,...t},s=new URLSearchParams;return a.genre!=="all"&&s.set("genre",a.genre),a.band!=="any"&&s.set("band",a.band),a.format!=="any"&&s.set("format",a.format),a.grade!=="any"&&s.set("grade",a.grade),a.sort!=="popular"&&s.set("sort",a.sort),a.q&&s.set("q",a.q),a.page>1&&s.set("page",String(a.page)),a.layout==="list"&&s.set("layout","list"),s}function q(n,t,a={}){const s=Dt(t,a).toString();return`${n}${s?`?${s}`:""}`}let de=null;const Kt=[220,261.63,329.63,392,493.88,659.25];function zt(){if(de)return de.stop(),de=null,!1;const n=window.AudioContext||window.webkitAudioContext;if(!n)return!1;const t=new n;t.resume();const a=t.currentTime,s=t.createGain();s.gain.setValueAtTime(0,a),s.gain.linearRampToValueAtTime(.2,a+1.3),s.connect(t.destination);const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(1400,a),i.Q.value=.5;const r=t.createOscillator(),l=t.createGain();r.frequency.value=.07,l.gain.value=350,r.connect(l).connect(i.frequency),r.start();const d=t.createDelay();d.delayTime.value=.42;const p=t.createGain();p.gain.value=.32;const b=t.createBiquadFilter();b.type="lowpass",b.frequency.value=1600,d.connect(p).connect(b).connect(d);const f=t.createGain();f.gain.value=.4,d.connect(f).connect(s),i.connect(d);const v=t.createGain();v.gain.value=.8,i.connect(v).connect(s);const P=Kt.map((E,M)=>{const B=t.createOscillator();B.type=M>3?"triangle":"sine",B.frequency.value=E,B.detune.value=M%2===0?6:-6;const y=t.createGain();y.gain.value=M>3?.045:.09;const L=t.createOscillator(),U=t.createGain();return L.frequency.value=.08+M*.015,U.gain.value=.02,L.connect(U).connect(y.gain),L.start(),B.connect(y).connect(i),B.start(),{osc:B,tremolo:L}}),N=t.createOscillator();N.type="sine",N.frequency.value=988;const h=t.createGain();h.gain.value=.03;const w=t.createOscillator(),x=t.createGain();return w.frequency.value=.12,x.gain.value=.015,w.connect(x).connect(h.gain),N.connect(h).connect(i),N.start(),w.start(),de={context:t,master:s,stop:()=>{const E=t.currentTime;s.gain.cancelScheduledValues(E),s.gain.setValueAtTime(s.gain.value,E),s.gain.linearRampToValueAtTime(0,E+.8),window.setTimeout(()=>{P.forEach(({osc:M,tremolo:B})=>{M.stop(),B.stop()}),N.stop(),w.stop(),r.stop(),t.close()},900)}},!0}function Ot(n){const t=[],a=[];for(const s of n)s.photos[0]?t.push(s):a.push(s);return[...t,...a]}const nt=1.5,_t=10;function at(n,t,a){return a!=="none"?a:Math.hypot(n,t)<=_t?"none":Math.abs(n)>Math.abs(t)*nt?"x":"y"}function st(n,t,a){const s=Math.abs(n),i=Math.abs(t);return s<=12&&i<=12?"tap":s<i*nt?"scroll":n<=-a?"next":n>=a?"prev":"cancel"}function rt(n,t,a){if(t<=0)return 0;const s=Math.max(0,Math.min(n,t-1));return a==="next"?Math.min(t-1,s+1):Math.max(0,s-1)}function he(n,t,a){return t<=0?!1:a==="next"?n<t-1:n>0}function Ne(n,t){return t<=0?"0 / 0":`${Math.max(0,Math.min(n,t-1))+1} / ${t}`}function Xt(n,t){return Ot(Ye(n,{...t,status:"in_stock"}))}function qt(n,t,a=2){const s=[],i=new Set;for(let r=-a;r<=a;r+=1){if(r===0)continue;const l=n[t+r]?.photos[0];!l||i.has(l)||(i.add(l),s.push(l))}return s}function Ht(n,t,a){const s=n.indexOf(t);if(s<0)return null;const i=rt(s,n.length,a);return i===s?null:n[i]??null}const Yt=`# Electronic Vinyl For Sale In The East Midlands: A Buyer's Guide To Tangerine Dream, Kraftwerk And Göttsching (From Mansfield)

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
`,Jt=`# Soul Vinyl Records UK: Motown, Stax And Curtis Mayfield LPs From The Stratosfear Crate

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
`,Qt=`# jazz vinyl records UK: pressings, grading and what is on the shelves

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
`,Zt=`# About Stratosfear Records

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
`,en=`# Blog

Short buyer guides to the used records on the Stratosfear shelves: what is in the crate, what to check before you buy, and how to look after a record once it arrives. Posts only name records that were on the eBay active list on the date the post gives, and link to each record's page in the shop.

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
`,tn=`# Contact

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
`,nn=`# Also on eBay

The records on Stratosfear are the same used copies listed in the eBay shop, and the same stock the sister shop sells at [wholelottavinyl.com](https://www.wholelottavinyl.com/). Prices here are the eBay prices. If you would rather buy on eBay itself, the shop is here:

[ebay.co.uk/str/wholelottavinyl](https://www.ebay.co.uk/str/wholelottavinyl)

Feedback for eBay sales is on the [eBay feedback profile for wholelottavinyl](https://www.ebay.co.uk/fdbk/feedback_profile/wholelottavinyl).

The shop started as an eBay seller and is still there. More than 21,000 records have been shipped through that eBay shop. That figure is eBay shipments, not a separate score.

Buying here or on eBay is buying from the same person, Chris Faulkes, packing records in Mansfield. Every listing is Buy It Now. Postage matches the eBay rates on the [Shipping](/shipping) page.
`,an=`# Feedback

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
`,sn=`# Privacy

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
`,rn=`# Checkout cancelled

No payment was taken. Your basket is still here, and the eBay prices are unchanged.
`,on=`# Payment received

Stripe has taken the payment. We pack the records in Mansfield and dispatch within one working day. A receipt comes from Stripe. If you also bought on [Whole Lotta Vinyl](https://www.wholelottavinyl.com/), that order has its own reference, starting with WLV-.
`,ln=`# Returns

If you are not happy with a record, you have 60 days from delivery to return it. Message us first so we can arrange it. Ask by email within 60 days and we send a free prepaid UK return label, for a change of mind as well as a fault. The record must come back in the same condition it was sent.

For a change of mind, the original postage is not refunded. If a record is faulty, damaged in transit or not as described, we cover the return postage. For damage in transit, photograph the parcel and the record before you write, so a courier claim can be made.

Once the record is back and checked, the purchase price is refunded to the original payment method.

Under the 14-day right to cancel in the Consumer Contracts Regulations 2013, we refund within 14 days of receiving the goods back, or of you providing proof that you have returned them. The 60-day window is in addition to that right. It does not affect your statutory rights under the Consumer Rights Act 2015.

Email [chris@wholelottavinyl.co.uk](mailto:chris@wholelottavinyl.co.uk) or call [07517 214483](tel:+447517214483). If the order was placed on the sister shop, quote the WLV- reference.

Returns address:

Chris Faulkes t/a WholelottaVinyl  
33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB

The same promise is on [Whole Lotta Vinyl's returns page](https://www.wholelottavinyl.com/returns). Postage rates for this shop are on the [Shipping](/shipping) page.
`,cn=`# Shipping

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
`,dn=`# Shop

Used vinyl from the live eBay stock of the same seller as [Whole Lotta Vinyl](https://www.wholelottavinyl.com/). Every copy is a real listing, priced as it is on eBay, from £10 upwards. Photos, where shown, come from that listing's own eBay page.

Swipe through the records, or open the sky to search by constellation, artist or title. Sort by popular (eBay watchers), newest in, artist A–Z, best grade, or price. Genre filters are open to every record, including genres guessed from the artist and title.

Every copy is Buy It Now at the eBay price. Add it to the basket and checkout here, or buy the same listing on eBay. Stripe takes the card payment. Postage is chosen in the basket.

The records are used copies, visually graded, packed in Mansfield. There is no walk-in shop. Postage is the eBay postage, on the [Shipping](/shipping) page.
`,hn=`# Terms of sale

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
`,un=[{slug:"jazz-vinyl-records-uk",title:"jazz vinyl records UK: pressings, grading and what is on the shelves",headline:"jazz vinyl records UK: pressings, grading and what is on the shelves",description:"jazz vinyl records UK: used pressings from the Stratosfear crate, from Thelonious Monk and Nina Simone to Ella Fitzgerald, graded and packed in Mansfield.",datePublished:"2026-12-18",file:"post-3.md"},{slug:"soul-vinyl-records-uk",title:"Soul Vinyl Records UK | Motown & Stax LPs",headline:"Soul Vinyl Records UK: Motown, Stax And Curtis Mayfield LPs From The Stratosfear Crate",description:"Soul vinyl records UK: used Motown and Stax LPs from the Stratosfear crate, from The Temptations to Curtis Mayfield, graded and packed in Mansfield.",datePublished:"2026-12-16",file:"post-2.md"},{slug:"electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching",title:"Electronic Vinyl UK | Tangerine Dream & Kraftwerk",headline:"Electronic Vinyl For Sale In The East Midlands: A Buyer's Guide To Tangerine Dream, Kraftwerk And Göttsching (From Mansfield)",description:"Used electronic vinyl from Mansfield: Tangerine Dream, Kraftwerk and Göttsching, checked on the eBay list, posted across the East Midlands.",datePublished:"2026-12-01",file:"post-1.md"}];function W(n,t){const a=ue[n];if(!a)throw new Error(n);return{id:n,title:a.title,description:a.description,path:a.path,body:t}}const pn=[W("shop",dn),W("about",Zt),W("contact",tn),W("feedback",an),W("shipping",cn),W("blog",en),W("ebay",nn),W("terms",hn),W("privacy",sn),W("returns",ln),W("checkout-success",on),W("checkout-cancel",rn)],Se=Object.assign({"./copy/post-1.md":Yt,"./copy/post-2.md":Jt,"./copy/post-3.md":Qt});function mn(n){const t=Se[`./copy/${n}`]??Se[`./copy/${n}?raw`];if(typeof t!="string")throw new Error(`Missing markdown for ${n}. Found: ${Object.keys(Se).join(", ")}`);return t}const ot=un.map(n=>({slug:n.slug,title:n.title,description:n.description,body:mn(n.file)}));function fn(){return[...ot]}function it(n){return ot.find(t=>t.slug===n)}function gn(n){return pn.find(t=>t.id===n)}function yn(n){return n.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]??t)}function te(n,t){return yn(n).replace(/\[([^\]]+)\]\(([^)]+)\)/g,(s,i,r)=>{const l=r.startsWith("/")?`${t}${r.replace(/^\//,"").replace(/\/$/,"")}/`:r,p=/^https?:/i.test(l)?' target="_blank" rel="noreferrer"':"";return`<a href="${l}"${p}>${i}</a>`}).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>")}function lt(n,t="/"){const a=t.endsWith("/")?t:`${t}/`,s=n.replace(/\r\n/g,`
`).split(`
`),i=[];let r=0;const l=[];function d(){l.length&&(i.push(`<p>${te(l.join(" "),a)}</p>`),l.length=0)}for(;r<s.length;){const p=s[r]??"";if(!p.trim()||p.trim()==="<!--"||p.trim().startsWith("<!--")){if(d(),p.trim().startsWith("<!--"))for(;r<s.length&&!s[r]?.includes("-->");)r+=1;r+=1;continue}const b=/^(#{1,3})\s+(.+)$/.exec(p);if(b){d();const f=b[1]?.length??1;i.push(`<h${f}>${te(b[2]??"",a)}</h${f}>`),r+=1;continue}if(p.startsWith("> ")){d();const f=[];for(;r<s.length&&(s[r]?.startsWith("> ")||s[r]?.trim()===">");)f.push((s[r]??"").replace(/^>\s?/,"")),r+=1;i.push(`<blockquote>${te(f.join(" "),a)}</blockquote>`);continue}if(/^\|/.test(p)&&/^\|/.test(s[r+1]??"")){d();const f=[];for(;r<s.length&&/^\|/.test(s[r]??"");){const N=(s[r]??"").split("|").slice(1,-1).map(h=>h.trim());N.every(h=>/^:?-+:?$/.test(h))||f.push(N),r+=1}const v=f[0]??[],P=f.slice(1);i.push(`<table><thead><tr>${v.map(N=>`<th>${te(N,a)}</th>`).join("")}</tr></thead><tbody>${P.map(N=>`<tr>${N.map(h=>`<td>${te(h,a)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);continue}if(/^[-*] /.test(p)){d();const f=[];for(;r<s.length&&/^[-*] /.test(s[r]??"");)f.push(`<li>${te((s[r]??"").replace(/^[-*] /,""),a)}</li>`),r+=1;i.push(`<ul>${f.join("")}</ul>`);continue}l.push(p.trim()),r+=1}return d(),i.join(`
`)}function ct(n,t){document.title=n;const a=document.querySelector('meta[name="description"]');a&&a.setAttribute("content",t)}function bn({id:n}){const t=gn(n);return c.useEffect(()=>{t&&ct(t.title,t.description)},[t]),t?e.jsxs("main",{className:"prose-page",id:"content",children:[e.jsx("article",{className:"prose",dangerouslySetInnerHTML:{__html:lt(t.body)}}),n==="contact"?e.jsx(kn,{}):null,n==="blog"&&fn().length===0?e.jsx("p",{className:"note",children:"No posts are published yet."}):null,e.jsx(fe,{})]}):null}function wn({slug:n}){const t=it(n)??null,a=!t;return c.useEffect(()=>{ct(t?`${t.title} | Stratosfear Records`:"Not published | Stratosfear Records",t?.description??"");let s=document.querySelector('meta[name="robots"]');s||(s=document.createElement("meta"),s.setAttribute("name","robots"),document.head.append(s)),s.setAttribute("content",a?"noindex":"index")},[a,t]),e.jsxs("main",{className:"prose-page",id:"content",children:[a?e.jsxs("article",{className:"prose",children:[e.jsx("h1",{children:"Not published"}),e.jsx("p",{children:"This note is still a draft."})]}):e.jsx("article",{className:"prose",dangerouslySetInnerHTML:{__html:lt(t.body)}}),e.jsx(fe,{})]})}function kn(){const[n,t]=c.useState(!1);function a(s){s.preventDefault();const i=new FormData(s.currentTarget),r=String(i.get("name")||""),l=String(i.get("email")||""),d=String(i.get("message")||""),p=`Name: ${r}
Email: ${l}

${d}`;window.location.href=`mailto:chris@wholelottavinyl.co.uk?subject=${encodeURIComponent("Stratosfear Records")}&body=${encodeURIComponent(p)}`,t(!0)}return e.jsxs("form",{className:"contact-form",onSubmit:a,children:[e.jsxs("label",{children:["Name",e.jsx("input",{name:"name",required:!0,autoComplete:"name"})]}),e.jsxs("label",{children:["Email",e.jsx("input",{name:"email",type:"email",required:!0,autoComplete:"email"})]}),e.jsxs("label",{children:["Message",e.jsx("textarea",{name:"message",required:!0,rows:5})]}),e.jsx("button",{type:"submit",className:"btn-primary",children:"Email Chris"}),n?e.jsx("p",{className:"note",children:"Your email app should open with the message."}):null]})}function vn({deck:n,index:t,genre:a,band:s,sort:i,onGenre:r,onBand:l,onSort:d,onIndex:p,onOpen:b,suspended:f=!1}){const{ready:v}=Ee(),P=et(),[N,h]=c.useState(!1),[w,x]=c.useState(0),[E,M]=c.useState(!1),[B,y]=c.useState(""),L=c.useRef({id:-1,x:0,y:0,dx:0,dy:0,axis:"none",suppress:!1}),U=c.useRef(!1),F=c.useRef(n),X=c.useRef(t),Z=c.useRef(f),se=c.useRef(p),le=c.useRef(b);F.current=n,X.current=t,Z.current=f,se.current=p,le.current=b;const S=n[t],D=qt(n,t).join("|");c.useEffect(()=>(document.body.classList.add("is-locked"),()=>document.body.classList.remove("is-locked")),[]),c.useEffect(()=>{if(D)for(const m of D.split("|")){const k=new Image;k.decoding="async",k.src=m}},[D]),c.useEffect(()=>{x(0),M(!1)},[a,s,i]),c.useEffect(()=>{function m(k){if(Z.current)return;const C=k.key,A=C==="ArrowLeft"||C==="Left",$=C==="ArrowRight"||C==="Right";if(!A&&!$&&C!=="Enter")return;const R=document.activeElement?.tagName;R==="INPUT"||R==="TEXTAREA"||R==="SELECT"||C==="Enter"&&(R==="BUTTON"||R==="A")||F.current[X.current]&&(A||$?(k.preventDefault(),k.stopPropagation(),u(A?"prev":"next")):C==="Enter"&&(k.preventDefault(),le.current(F.current[X.current].id)))}return window.addEventListener("keydown",m,!0),()=>window.removeEventListener("keydown",m,!0)});function u(m){const k=F.current.length,C=X.current;if(!he(C,k,m)||U.current)return;const A=rt(C,k,m),$=F.current[A];U.current=!0;const R=()=>{se.current(A),x(0),M(!0),$&&y(`${$.artist}. ${$.title}. ${Ne(A,k)}`),window.requestAnimationFrame(()=>{M(!1),U.current=!1})};if(_e()){R();return}M(!1),x(m==="next"?-132:132),window.setTimeout(R,150)}function ee(m){f||U.current||m.button!==0||m.target.closest("button")||(L.current={id:m.pointerId,x:m.clientX,y:m.clientY,dx:0,dy:0,axis:"none",suppress:!1})}function ge(m){const k=L.current;if(k.id!==m.pointerId)return;k.dx=m.clientX-k.x,k.dy=m.clientY-k.y;const C=at(k.dx,k.dy,k.axis);C!==k.axis&&(k.axis=C,C==="x"&&m.currentTarget.setPointerCapture(m.pointerId)),k.axis==="x"&&(M(!0),x(Math.max(-96,Math.min(96,k.dx))))}function ce(m){const k=L.current;if(k.id!==m.pointerId)return;const C=m.currentTarget.offsetWidth||320,A=Math.min(110,Math.max(64,C*.22)),$=k.axis,R=st(k.dx,k.dy,A);if(k.id=-1,k.suppress=$!=="none",$==="x"&&(R==="next"||R==="prev")&&he(X.current,F.current.length,R)){u(R);return}M(!1),x(0)}function re(){if(L.current.suppress){L.current.suppress=!1;return}S&&b(S.id)}const I=Q.find(m=>m.id===s)?.label??"Any",V=S?P.ids.includes(S.id):!1;return e.jsxs("section",{className:"swipe","aria-labelledby":"swipe-title",children:[e.jsxs("div",{className:"swipe-bay",children:[e.jsx("h2",{id:"swipe-title",className:"sr-only",children:"Records"}),e.jsx("button",{type:"button",className:"hud-btn explore-sky",onClick:()=>G("/sky"),children:"Explore the sky"}),e.jsxs("div",{className:"crate-tools",children:[e.jsxs("button",{type:"button",className:"hud-btn filters-launch",onClick:()=>h(!0),children:["Filters",a!=="any"||s!=="any"?e.jsx("span",{className:"crate-dot","aria-hidden":"true"}):null]}),e.jsxs("label",{className:"swipe-sort",children:[e.jsx("span",{className:"sr-only",children:"Sort"}),e.jsx("select",{value:i,onChange:m=>d(m.target.value),children:me.map(m=>e.jsx("option",{value:m.id,children:m.label},m.id))})]})]}),!v&&n.length===0?e.jsx("p",{className:"crate-count",children:"Opening the shelves…"}):null,v&&n.length===0?e.jsxs("div",{className:"end-card",children:[e.jsx("h3",{children:"Nothing in that band"}),e.jsx("p",{className:"note",children:"Nothing in stock matches that genre and price. Widen the filters."}),e.jsxs("div",{className:"actions",children:[e.jsx("button",{type:"button",className:"quiet",onClick:()=>h(!0),children:"Filters"}),e.jsx("button",{type:"button",className:"quiet",onClick:()=>G("/cargo"),children:"View basket"})]})]}):null,S?e.jsxs("div",{className:"crate-live",children:[e.jsxs("p",{className:"crate-count","aria-live":"polite",children:[Ne(t,n.length),a!=="any"||s!=="any"?e.jsxs("span",{className:"crate-filter-note",children:[" ","· ",J(a)," · ",I]}):null]}),e.jsxs("div",{className:"crate-stage",children:[e.jsx("button",{type:"button",className:"crate-arrow is-prev","aria-label":"Previous record",disabled:!he(t,n.length,"prev"),onClick:()=>u("prev"),children:e.jsx("span",{"aria-hidden":"true",children:"‹"})}),e.jsxs("article",{className:"crate-card","aria-label":`${S.artist}, ${S.title}. ${J(S.genre)}. ${S.format}. ${S.grade}. ${ae(S)}.${V?" In the basket.":""}`,style:{transform:`translate3d(${w}px, 0, 0)`,transition:E?"none":"transform 160ms var(--ease)"},children:[e.jsx("div",{className:"crate-sleeve",onPointerDown:ee,onPointerMove:ge,onPointerUp:ce,onPointerCancel:ce,onClick:re,children:e.jsx(pe,{id:S.id,photo:S.photos[0],eager:!0,sizes:"(max-width: 760px) 88vw, 420px",alt:""})}),e.jsxs("div",{className:"crate-band",children:[e.jsx("p",{className:"artist",children:S.artist}),e.jsx("h3",{children:S.title}),e.jsxs("p",{className:"meta",children:[e.jsxs("span",{children:[J(S.genre)," · ",S.format," · ",S.grade]}),e.jsxs("span",{className:"price",children:[ae(S),S.listingType==="auction"?" · Auction":""]})]}),V?e.jsx("p",{className:"crate-held",children:"In the basket"}):null]})]}),e.jsx("button",{type:"button",className:"crate-arrow is-next","aria-label":"Next record",disabled:!he(t,n.length,"next"),onClick:()=>u("next"),children:e.jsx("span",{"aria-hidden":"true",children:"›"})})]}),e.jsxs("div",{className:"crate-actions",children:[e.jsx("button",{type:"button",className:V?"btn-primary crate-add is-held":"btn-primary crate-add","aria-pressed":V,onClick:()=>{V?G("/cargo"):P.add(S.id)},children:V?"In the basket":"Add to basket"}),e.jsx("button",{type:"button",className:"hud-btn crate-details",onClick:()=>b(S.id),children:"Details"})]}),e.jsx("p",{className:"sr-only","aria-live":"polite",children:B})]}):null,e.jsx(fe,{})]}),N?e.jsxs("div",{className:"filter-sheet",children:[e.jsx("button",{type:"button",className:"nav-back","aria-label":"Close filters",onClick:()=>h(!1)}),e.jsxs("div",{className:"filter-panel",role:"dialog","aria-modal":"true","aria-label":"Filters",children:[e.jsxs("div",{className:"swipe-filters",children:[e.jsxs("fieldset",{className:"field",children:[e.jsx("legend",{children:"Genre"}),e.jsxs("div",{className:"chips",children:[e.jsx("button",{type:"button",className:"chip","aria-pressed":a==="any",onClick:()=>r("any"),children:"Any"}),Te.map(m=>e.jsx("button",{type:"button",className:"chip","aria-pressed":a===m,onClick:()=>r(m),children:J(m)},m))]})]}),e.jsxs("fieldset",{className:"field",children:[e.jsx("legend",{children:"Price"}),e.jsx("div",{className:"chips",children:Q.map(m=>e.jsx("button",{type:"button",className:"chip","aria-pressed":s===m.id,onClick:()=>l(m.id),children:m.label},m.id))})]}),e.jsxs("label",{className:"swipe-sort",children:[e.jsx("span",{className:"sr-only",children:"Sort"}),e.jsx("select",{value:i,onChange:m=>d(m.target.value),children:me.map(m=>e.jsx("option",{value:m.id,children:m.label},m.id))})]})]}),e.jsx("button",{type:"button",className:"btn-primary",onClick:()=>h(!1),children:"Show records"})]})]}):null]})}const ze="/img/logo-128.webp";function xn(n,t,a){const s=a?"the record vault":"the sky";if(n==="all"&&t==="any")return a?"The shelves of the vault":"Drifting the whole sky";const i=n==="all"?"every constellation":`the ${J(n)} constellation`,r=t==="any"?"":` · ${Q.find(l=>l.id===t)?.label??""}`;return`Entering ${i}${r} · ${s}`}function Sn({route:n}){const{products:t,ready:a}=Ee(),s=et(),[i,r]=c.useState(!1),[l,d]=c.useState(!1),[p,b]=c.useState(!1),[f,v]=c.useState({id:"",index:0}),[P,N]=c.useState("any"),[h,w]=c.useState("any"),[x,E]=c.useState("popular"),[M,B]=c.useState(0),y=Ut(location.hash),L=y.layout==="list",U=n.name==="record"?n.id:null,F=n.name==="cargo",X=n.name==="swipe",Z=n.name==="page"?n.page:null,se=n.name==="post"?n.slug:null,le=Z||(X?"shop":""),S=c.useRef("swipe"),D=c.useRef("sky");n.name==="swipe"&&(S.current="swipe"),(n.name==="home"||n.name==="browse")&&(S.current="sky");const u=t.find(o=>o.id===U)??null,ee=u&&f.id===u.id?Math.min(f.index,Math.max(u.photos.length-1,0)):0,ge=c.useMemo(()=>[...new Set(t.map(o=>o.format))].sort(),[t]),ce=c.useMemo(()=>[...new Set(t.map(o=>o.grade))].sort(),[t]),re=c.useMemo(()=>Ye(t,{genre:y.genre,band:y.band,q:y.q,format:y.format,grade:y.grade,sort:y.sort}),[t,y.genre,y.band,y.q,y.format,y.grade,y.sort]),I=Pt(re,y.page),V=c.useMemo(()=>Xt(t,{genre:P,band:h,sort:x}),[t,P,h,x]),m=!!u&&D.current==="crate",k=X||m,C=m?V:re,A=u?C.findIndex(o=>o.id===u.id):-1;c.useEffect(()=>{if(V.length===0){M!==0&&B(0);return}M>V.length-1&&B(V.length-1)},[V.length,M]),c.useEffect(()=>{const o=window.setTimeout(()=>r(!0),40);return()=>window.clearTimeout(o)},[]),c.useEffect(()=>{if(!u&&!F)return;const o=window.scrollY;return document.body.classList.add("sheet-open"),document.body.style.top=`-${o}px`,()=>{document.body.classList.remove("sheet-open"),document.body.style.top="",window.scrollTo(0,o)}},[u,F]);const $=c.useRef(H);$.current=H;const R=c.useRef(()=>{}),oe=c.useRef({y:0,top:0,id:-1}),ye=c.useRef({id:-1,x:0,y:0,dx:0,dy:0,axis:"none"});c.useEffect(()=>{if(!u&&!F)return;const o=document.activeElement instanceof HTMLElement?document.activeElement:null,g=document.querySelector(".drawer");g?.contains(document.activeElement)||g?.querySelector(".drawer-close")?.focus();const T=j=>{if(j.key==="Escape"){j.preventDefault(),$.current();return}if((j.key==="ArrowLeft"||j.key==="ArrowRight")&&u){const ie=document.activeElement?.tagName;if(ie==="INPUT"||ie==="TEXTAREA"||ie==="SELECT")return;j.preventDefault(),R.current(j.key==="ArrowRight"?"next":"prev");return}if(j.key!=="Tab"||!g)return;const z=[...g.querySelectorAll("button, a, input, select, textarea")].filter(ie=>!ie.hasAttribute("disabled")),O=z[0],Y=z[z.length-1];!O||!Y||(j.shiftKey&&document.activeElement===O?(j.preventDefault(),Y.focus()):!j.shiftKey&&document.activeElement===Y&&(j.preventDefault(),O.focus()))};return window.addEventListener("keydown",T),()=>{window.removeEventListener("keydown",T),document.querySelector(".drawer")||o?.focus()}},[u,F]);function ht(o){o.target.closest("button, a")||(Me(o),o.button===0&&(ye.current={id:o.pointerId,x:o.clientX,y:o.clientY,dx:0,dy:0,axis:"none"}))}function ut(o){const g=ye.current;if(g.id!==o.pointerId)return;g.dx=o.clientX-g.x,g.dy=o.clientY-g.y;const T=at(g.dx,g.dy,g.axis);T!==g.axis&&(g.axis=T,T==="x"&&o.currentTarget.setPointerCapture(o.pointerId))}function Le(o){const g=ye.current;if(g.id!==o.pointerId){be(o);return}const T=g.axis,j=g.dx,z=g.dy;if(g.id=-1,T==="x"){const O=Math.min(110,Math.max(64,o.currentTarget.offsetWidth*.18)),Y=st(j,z,O);(Y==="next"||Y==="prev")&&R.current(Y);return}be(o)}function Me(o){o.pointerType!=="mouse"&&(oe.current={y:o.clientY,top:o.currentTarget.scrollTop,id:o.pointerId})}function be(o){if(oe.current.id!==o.pointerId)return;const g=o.clientY-oe.current.y,T=oe.current.top;oe.current.id=-1,T<=0&&g>78&&H()}c.useEffect(()=>{const o=n.name==="page"?ue[n.page]:n.name==="swipe"&&location.pathname.includes("/shop")?ue.shop:n.name==="swipe"?ue.home:void 0,g=n.name==="post"?it(n.slug):void 0,T=n.name==="record"&&u?`${u.artist} — ${u.title}. ${u.format||"Vinyl"}, grade ${u.grade}, ${ae(u)}. Used vinyl packed in Mansfield.`:"";document.title=o?o.title:g?`${g.title} | Stratosfear Records`:n.name==="record"&&u?`${u.artist} — ${u.title} | Stratosfear Records`:n.name==="cargo"?"Cargo hold — Stratosfear Records":n.name==="post"?"Not published | Stratosfear Records":L?"The vault — Stratosfear Records":"Stratosfear Records";const j=o?.description||g?.description||T;j&&document.querySelector('meta[name="description"]')?.setAttribute("content",j)},[n,L,u]);function K(o,g=!1){const T=o.layout??(L?"list":"sky"),j=n.name==="record"?`/record/${U}`:T==="list"?"/browse":"/sky",z=g?o.page??y.page:1;G(q(j,y,{...o,page:z,layout:T}))}function pt(o){D.current="sky",G(q(`/record/${encodeURIComponent(o)}`,y,{layout:L?"list":"sky"}))}function we(o){if(!u)return;const g=D.current==="crate"?V:re,T=Ht(g.map(O=>O.id),u.id,o);if(!T)return;const j=g.findIndex(O=>O.id===T);if(D.current==="crate"){j>=0&&B(j),G(q(`/record/${encodeURIComponent(T)}`,y,{layout:"sky"}));return}const z=Math.floor(Math.max(j,0)/He)+1;G(q(`/record/${encodeURIComponent(T)}`,y,{page:z,layout:L?"list":"sky"}))}R.current=we;function H(){if(S.current==="swipe"){G("/swipe");return}G(q(y.layout==="list"?"/browse":"/sky",y,{layout:y.layout}))}return e.jsxs("div",{className:`${i?"vault is-here":"vault is-arriving"}${L?" is-list":""}`,children:[e.jsxs("div",{className:"phone-bar",children:[e.jsx("button",{type:"button",className:"menu-btn","aria-label":"Menu","aria-expanded":p,onClick:()=>b(o=>!o),children:e.jsx("img",{src:ze,alt:"",width:28,height:28})}),e.jsxs("button",{type:"button",className:l?"hud-btn sound-btn is-on":"hud-btn sound-btn","aria-pressed":l,"aria-label":l?"Ambient on":"Ambient off",onClick:()=>d(zt()),children:[e.jsx("span",{className:"waves","aria-hidden":"true",children:"♪"}),e.jsx("span",{className:"btn-label",children:l?"Ambient on":"Ambient off"})]}),e.jsxs("button",{type:"button",className:"hud-btn cargo-btn","aria-label":`Basket, ${s.ids.length}`,onClick:()=>G("/cargo"),children:[e.jsx("span",{className:"btn-label",children:"Basket"})," ",e.jsx("span",{className:"count",children:s.ids.length})]})]}),e.jsx(Wt,{current:le,menuOpen:p,onClose:()=>b(!1)}),Z?e.jsx(bn,{id:Z}):se?e.jsx(wn,{slug:se}):k?e.jsx(vn,{deck:V,index:V.length===0?0:Math.min(M,V.length-1),genre:P,band:h,sort:x,onGenre:o=>{N(o),B(0)},onBand:o=>{w(o),B(0)},onSort:o=>{E(o),B(0)},onIndex:B,onOpen:o=>{D.current="crate",G(q(`/record/${encodeURIComponent(o)}`,y,{layout:"sky"}))},suspended:!!u}):e.jsxs("main",{id:"content",tabIndex:-1,children:[e.jsx("header",{className:"topbar",children:e.jsx("img",{className:"logo-mark",src:ze,alt:"Stratosfear Records",width:72,height:72})}),e.jsx("h1",{className:"sr-only",children:"Stratosfear Records"}),e.jsxs("div",{className:"tools",children:[e.jsxs("label",{className:"search-wrap",children:[e.jsx("span",{className:"sr-only",children:"Search artist or title"}),e.jsx("input",{type:"search",placeholder:"Search artist or title",value:y.q,onChange:o=>K({q:o.target.value})})]}),e.jsx("button",{type:"button",className:"hud-btn","aria-pressed":L,onClick:()=>{L&&n.name!=="record"?G(q("/",y,{layout:"sky"})):G(q("/browse",y,{layout:"list"}))},children:L?"Browse as sky":"Browse as list"}),e.jsx("button",{type:"button",className:"hud-btn",onClick:()=>G("/swipe"),children:"Back to the crate"})]}),e.jsxs("nav",{className:"constellations","aria-label":"Genre constellations",children:[e.jsx("button",{type:"button",className:y.genre==="all"?"is-active":"",onClick:()=>K({genre:"all"}),children:"All skies"}),Te.map(o=>e.jsxs("span",{className:"constellation-bit",children:[e.jsx("span",{className:"star-dot","aria-hidden":"true"}),e.jsx("button",{type:"button",className:y.genre===o?"is-active":"",onClick:()=>K({genre:o}),children:J(o)})]},o))]}),e.jsx("nav",{className:"constellations price-hud","aria-label":"Price band",children:Q.map((o,g)=>e.jsxs("span",{className:"constellation-bit",children:[g>0?e.jsx("span",{className:"star-dot","aria-hidden":"true"}):null,e.jsx("button",{type:"button",className:y.band===o.id?"is-active":"",onClick:()=>K({band:o.id}),children:o.label})]},o.id))}),e.jsxs("div",{className:"shelf-tools",children:[e.jsxs("label",{children:[e.jsx("span",{className:"sr-only",children:"Format"}),e.jsxs("select",{value:y.format,onChange:o=>K({format:o.target.value}),children:[e.jsx("option",{value:"any",children:"Any format"}),ge.map(o=>e.jsx("option",{value:o,children:o},o))]})]}),e.jsxs("label",{children:[e.jsx("span",{className:"sr-only",children:"Grade"}),e.jsxs("select",{value:y.grade,onChange:o=>K({grade:o.target.value}),children:[e.jsx("option",{value:"any",children:"Any grade"}),ce.map(o=>e.jsx("option",{value:o,children:o},o))]})]}),e.jsxs("label",{children:[e.jsx("span",{className:"sr-only",children:"Sort"}),e.jsx("select",{value:y.sort,onChange:o=>K({sort:je(o.target.value)?o.target.value:"popular"}),children:me.map(o=>e.jsx("option",{value:o.id,children:o.label},o.id))})]})]}),e.jsx("p",{className:"sky-label","aria-live":"polite",children:xn(y.genre,y.band,L)}),a?I.total===0?e.jsx("p",{className:"no-results",children:"No records match that search."}):e.jsxs(e.Fragment,{children:[e.jsxs("p",{className:"result-count",children:[I.start+1,"–",I.start+I.items.length," of ",I.total]}),e.jsx("div",{className:"orbit","aria-label":"Records",children:I.items.map((o,g)=>e.jsxs("button",{type:"button",className:"planet","data-id":o.id,onClick:T=>{T.preventDefault(),T.stopPropagation(),pt(T.currentTarget.dataset.id||o.id)},children:[e.jsx("span",{className:"planet-vis",children:e.jsx(pe,{id:o.id,photo:o.photos[0],eager:g===0,alt:""})}),e.jsxs("span",{className:"planet-meta",children:[e.jsx("span",{className:"artist",children:o.artist}),e.jsx("span",{className:"title",children:o.title}),e.jsxs("span",{className:"price",children:[ae(o),o.listingType==="auction"?" · Auction":"",o.status==="sold"?" · Sold":""]})]})]},o.id))}),e.jsxs("nav",{className:"pager","aria-label":"Record pages",children:[e.jsx("button",{type:"button",className:"hud-btn",disabled:I.page<=1,onClick:()=>K({page:I.page-1},!0),children:"Previous"}),e.jsxs("span",{children:["Page ",I.page," of ",I.pages]}),e.jsx("button",{type:"button",className:"hud-btn",disabled:I.page>=I.pages,onClick:()=>K({page:I.page+1},!0),children:"Next"})]})]}):e.jsx("p",{className:"no-results",children:"Opening the shelves…"}),e.jsx(fe,{})]}),u?e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"backdrop","aria-label":"Close panel",onClick:H}),e.jsxs("aside",{className:"drawer",role:"dialog","aria-modal":"true","aria-labelledby":"rp-title",onPointerDown:ht,onPointerMove:ut,onPointerUp:Le,onPointerCancel:Le,children:[e.jsxs("div",{className:"drawer-bar",children:[A>=0?e.jsx("p",{className:"drawer-count",children:Ne(A,C.length)}):e.jsx("span",{}),e.jsx("button",{type:"button",className:"drawer-close","aria-label":"Close",onClick:H,children:e.jsx("span",{"aria-hidden":"true",children:"×"})})]}),e.jsxs("div",{className:"turntable",children:[e.jsx("button",{type:"button",className:"crate-arrow is-prev","aria-label":"Previous record",disabled:A<=0,onClick:()=>we("prev"),children:e.jsx("span",{"aria-hidden":"true",children:"‹"})}),e.jsx("div",{className:"tt-platter",children:e.jsx(pe,{id:u.id,photo:u.photos[ee],eager:!0,sizes:"280px",alt:`${u.artist} — ${u.title}, photo ${ee+1}`})}),e.jsx("div",{className:"tt-arm","aria-hidden":"true"}),e.jsx("button",{type:"button",className:"crate-arrow is-next","aria-label":"Next record",disabled:A<0||A>=C.length-1,onClick:()=>we("next"),children:e.jsx("span",{"aria-hidden":"true",children:"›"})})]}),u.photos.length>1?e.jsx("ul",{className:"rp-photos","aria-label":"Photos of this record",children:u.photos.map((o,g)=>e.jsx("li",{children:e.jsx("button",{type:"button",className:g===ee?"rp-photo is-on":"rp-photo","aria-label":`Photo ${g+1} of ${u.photos.length}`,"aria-pressed":g===ee,onClick:()=>v({id:u.id,index:g}),children:e.jsx("img",{src:o,alt:"",width:56,height:56,loading:"lazy",decoding:"async"})})},o))}):null,e.jsx("p",{className:"rp-artist",children:u.artist}),e.jsx("h2",{id:"rp-title",children:u.title}),e.jsxs("p",{className:"rp-meta",children:[u.shelfGenre||J(u.genre)," · ",u.format," · ",u.catalogNumber]}),e.jsx("p",{children:u.grade}),e.jsxs("p",{className:"rp-price",children:[ae(u),u.listingType==="auction"?" · Auction":""]}),e.jsx("p",{children:u.blurb}),u.buyUrl?e.jsx("a",{className:"btn-primary",href:u.buyUrl,target:"_blank",rel:"noreferrer",children:St(u.listingType)}):null,u.status==="sold"?e.jsx("button",{type:"button",className:"btn-primary",disabled:!0,children:"Sold"}):s.ids.includes(u.id)?e.jsx("button",{type:"button",className:"btn-primary",onClick:()=>G("/cargo"),children:"In the basket"}):e.jsx("button",{type:"button",className:"btn-primary",onClick:()=>{s.add(u.id)},children:"Add to basket"})]})]}):null,F?e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"backdrop","aria-label":"Close panel",onClick:H}),e.jsxs("aside",{className:"drawer",role:"dialog","aria-modal":"true","aria-labelledby":"cargo-title",onPointerDown:Me,onPointerUp:be,children:[e.jsx("div",{className:"drawer-bar",children:e.jsx("button",{type:"button",className:"drawer-close","aria-label":"Close",onClick:H,children:e.jsx("span",{"aria-hidden":"true",children:"×"})})}),e.jsx("h2",{id:"cargo-title",children:"Basket"}),s.records.length===0?e.jsx("p",{className:"cargo-empty",children:"Your basket is empty. Add a record from the crate, or from its page."}):e.jsx("ul",{className:"cargo-list",children:s.records.map(o=>e.jsxs("li",{children:[e.jsx(pe,{id:o.id,photo:o.photos[0],sizes:"56px",alt:""}),e.jsxs("p",{className:"cargo-item-title",children:[e.jsx("strong",{children:o.title}),e.jsx("span",{children:o.artist})]}),e.jsx("p",{className:"cargo-item-price",children:o.status==="sold"?"Sold":ae(o)}),e.jsx("button",{type:"button",className:"hud-btn",onClick:()=>{s.remove(o.id)},children:"Remove"})]},o.id))}),s.records.length>0?e.jsx(Ft,{records:s.records}):null]})]}):null]})}function Pn(){const[n,t]=c.useState(()=>Ce(location.pathname,location.hash));return c.useLayoutEffect(()=>{const a=()=>t(Ce(location.pathname,location.hash));a(),window.addEventListener("hashchange",a),window.addEventListener("popstate",a);const s=gt(a);return()=>{window.removeEventListener("hashchange",a),window.removeEventListener("popstate",a),s()}},[]),n}function Nn(){const n=Pn();return e.jsx(Lt,{children:e.jsxs(Mt,{children:[e.jsx(wt,{}),e.jsx(Sn,{route:n})]})})}const dt=document.getElementById("root");if(!dt)throw new Error("Missing root");mt.createRoot(dt).render(e.jsx(c.StrictMode,{children:e.jsx(Nn,{})}));document.documentElement.classList.add("boot-done");
