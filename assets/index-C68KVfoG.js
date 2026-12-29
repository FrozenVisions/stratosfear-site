import{r as d,j as t,c as bt}from"./react-CrowJ5J7.js";(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function a(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(r){if(r.ep)return;r.ep=!0;const i=a(r);fetch(r.href,i)}})();const He=["about","contact","feedback","shipping","blog","ebay","terms","privacy","returns"];function wt(e){const n=(e||"#/").replace(/^#/,""),[a,o=""]=n.split("?"),r=new URLSearchParams(o),i=a.split("/").filter(Boolean);return i[0]==="browse"?{name:"browse",genre:r.get("genre")||"all",band:r.get("band")||"any",q:r.get("q")||""}:i[0]==="record"&&i[1]?{name:"record",id:decodeURIComponent(i[1])}:i[0]==="sky"?{name:"home"}:i[0]==="swipe"?{name:"swipe"}:i[0]==="cargo"?{name:"cargo"}:{name:"swipe"}}function Re(e,n,a="/",o=""){let r=e||"/";r=r.replace(/^\/stratosfear-site(?=\/|$)/,"")||"/";const i=a.endsWith("/")?a.slice(0,-1):a;i&&r.startsWith(i)&&(r=r.slice(i.length)),r=r.replace(/\/index\.html$/,"").replace(/\/+$/,"");const l=r.split("/").filter(Boolean),c=new URLSearchParams(o.startsWith("?")?o.slice(1):o),u=c.get("q")||"";return l[0]==="record"&&l[1]?{name:"record",id:decodeURIComponent(l[1])}:l[0]==="blog"&&l[1]?{name:"post",slug:decodeURIComponent(l[1])}:(l[0]==="shop"||l.length===0)&&u?{name:"browse",genre:c.get("genre")||"all",band:c.get("band")||"any",q:u}:l[0]==="shop"?{name:"swipe"}:l[0]==="checkout"&&(l[1]==="success"||l[1]==="cancel")?{name:"page",page:l[1]==="success"?"checkout-success":"checkout-cancel"}:l[0]&&He.includes(l[0])?{name:"page",page:l[0]}:wt(n)}const Pe=new Set;function vt(e){return Pe.add(e),()=>Pe.delete(e)}function kt(){for(const e of Pe)e()}function E(e){const n=e.startsWith("#")?e.slice(1):e,a=new URL(location.href),o="/",r=new URL(o,location.origin),i=n.split("?")[0]?.split("/").filter(Boolean)??[],l=i[0]||"",c=r.pathname.endsWith("/")?r.pathname:`${r.pathname}/`;n==="/swipe"||n==="/"||n==="/shop"||l==="shop"?(a.pathname=c,a.hash=""):l==="blog"&&i[1]?(a.pathname=`${c}blog/${i[1]}/`,a.hash=""):He.includes(l)?(a.pathname=`${c}${l}/`,a.hash=""):(a.pathname=c,a.hash=n),a.search="";const u=`${a.pathname}${a.search}${a.hash}`,b=`${location.pathname}${location.search}${location.hash}`;u!==b&&history.pushState(null,"",a.href),kt()}function qe(){return window.matchMedia("(prefers-reduced-motion: reduce)").matches}const de="/",xt=[["p-ring","planet-ring.webp"],["p-teal","planet-teal.webp"],["p-sand","planet-sand.webp"],["p-violet","planet-violet.webp"],["p-ice","planet-ice.webp"]];function Tt(){const e=d.useRef(null);return d.useEffect(()=>{const n=e.current,a=n?.getContext("2d");if(!n||!a)return;const o=n,r=a,i=Array.from({length:80},()=>({x:Math.random(),y:Math.random(),r:Math.random()<.08?1.7:.8,phase:Math.random()*Math.PI*2,speed:.35+Math.random()*.45})),l=qe();let c=0,u=!1;function b(k){if(u)return;const S=Math.min(2,window.devicePixelRatio||1),G=o.clientWidth,h=o.clientHeight,w=Math.max(1,Math.floor(G*S)),T=Math.max(1,Math.floor(h*S));(o.width!==w||o.height!==T)&&(o.width=w,o.height=T),r.setTransform(S,0,0,S,0,0),r.clearRect(0,0,G,h),r.fillStyle="#f6f1e6";for(const V of i){const C=l?.8:.25+.75*(.5+.5*Math.sin(k/1e3*V.speed+V.phase));r.globalAlpha=C,r.beginPath(),r.arc(V.x*G,V.y*h,V.r,0,Math.PI*2),r.fill()}r.globalAlpha=1,!l&&document.visibilityState==="visible"&&(c=window.requestAnimationFrame(b))}c=window.requestAnimationFrame(b);const y=()=>{!l&&document.visibilityState==="visible"&&(c=window.requestAnimationFrame(b))};return document.addEventListener("visibilitychange",y),()=>{u=!0,window.cancelAnimationFrame(c),document.removeEventListener("visibilitychange",y)}},[]),t.jsxs("div",{className:"space-scene","aria-hidden":"true",children:[t.jsx("img",{className:"space-sky",src:`${de}img/strata-sky-800.webp`,srcSet:`${de}img/strata-sky-800.webp 800w, ${de}img/strata-sky.webp 1800w`,sizes:"100vw",width:1800,height:1800,alt:"",decoding:"async"}),t.jsx("canvas",{ref:e,className:"space-twinkle"}),xt.map(([n,a])=>t.jsx("img",{className:`space-planet ${n}`,src:`${de}img/${a}`,alt:""},n)),t.jsx("div",{className:"space-veil"})]})}const Je=[{id:"sf-ex-01",artist:"The Night Orbits",title:"Silver Meridian",format:"LP",grade:"NM/VG+",pricePence:1800,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-01",catalogNumber:"SF-EX-01",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up midnight session of piano, brushed brass and quiet cymbals.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f0d9a8",b:"#8a6230",c:"#241428",monogram:"NO"}},{id:"sf-ex-02",artist:"Coral Drift Ensemble",title:"Tides of Io",format:"LP",grade:"VG+/VG",pricePence:1400,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-02",catalogNumber:"SF-EX-02",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imaginary coastal jazz: warm reeds over a slow, moonlit pulse.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5ece8",b:"#1c4d6e",c:"#0e1a22",monogram:"CD"}},{id:"sf-ex-03",artist:"Marble Room",title:"Velvet Frequency",format:"LP",grade:"NM/NM",pricePence:2200,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-03",catalogNumber:"SF-EX-03",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional late-night soul record: close harmonies and a deep, unhurried groove.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f3c6a0",b:"#8d3a32",c:"#2a1018",monogram:"MR"}},{id:"sf-ex-04",artist:"The Late Hours",title:"Copper Street Glow",format:"LP",grade:"VG+/VG+",pricePence:1600,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-04",catalogNumber:"SF-EX-04",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Invented street-corner soul, all organ shimmer and a copper-coloured bass line.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e8b86d",b:"#8c3a1e",c:"#1c100c",monogram:"LH"}},{id:"sf-ex-05",artist:"Ion Chamber",title:"Pulse Lattice",format:"LP",grade:"NM/VG+",pricePence:2e3,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-05",catalogNumber:"SF-EX-05",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up analogue sequence: spare, glowing, built from pulses and space.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#b7a6ee",b:"#245e62",c:"#10131c",monogram:"IC"}},{id:"sf-ex-06",artist:"Aurora Circuit",title:"Glass Horizon",format:'12"',grade:"VG+/VG",pricePence:1500,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-06",catalogNumber:"SF-EX-06",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imaginary neon-lit electronics, thin as glass and slowly drifting.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#c5f2ef",b:"#2a3a7a",c:"#10131c",monogram:"AC"}},{id:"sf-ex-07",artist:"Red Dune Band",title:"Canyon Radio",format:"LP",grade:"VG+/VG",pricePence:1200,genre:"Rock",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-07",catalogNumber:"SF-EX-07",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional desert-rock transmission: cracked amps, long shadows, open sky.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f0c070",b:"#a04a18",c:"#24140e",monogram:"RD"}},{id:"sf-ex-08",artist:"The Hollow Spires",title:"Northern Static",format:"LP",grade:"NM/VG+",pricePence:1900,genre:"Rock",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-08",catalogNumber:"SF-EX-08",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Made-up northern rock: tall guitars, a cold wind, and a chorus that never quite lands.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5dde8",b:"#3d4c60",c:"#161c28",monogram:"HS"}},{id:"sf-ex-09",artist:"Kosmische Workshop",title:"Motorik Bloom",format:"LP",grade:"NM/NM",pricePence:2400,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-09",catalogNumber:"SF-EX-09",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. An invented kosmische workout: one insistent beat, synths unfolding like weather.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e4d7c4",b:"#5c4a86",c:"#14241e",monogram:"KW"}},{id:"sf-ex-10",artist:"Analog Pilots",title:"Second Sun",format:"LP",grade:"VG+/VG+",pricePence:1700,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-10",catalogNumber:"SF-EX-10",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional prog voyage: organ, tape hiss, and a second sun over the rim.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#ffd36a",b:"#b04a28",c:"#241428",monogram:"AP"}},{id:"sf-ex-11",artist:"Lantern Quartet",title:"Low Ember",format:"LP",grade:"NM/NM",pricePence:2600,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-11",catalogNumber:"SF-EX-11",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Imagined late quartet: a held note, a brushed snare, and a room that stays warm.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f2d2a2",b:"#6e3a28",c:"#1a120e",monogram:"LQ"}},{id:"sf-ex-12",artist:"Salt Hymns",title:"Kitchen Light",format:'7"',grade:"NM/VG+",pricePence:1100,genre:"Soul",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-12",catalogNumber:"SF-EX-12",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A fictional two-song soul single, close-miked and a little worn at the edges.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f6e1c8",b:"#a85a48",c:"#241816",monogram:"SH"}},{id:"sf-ex-13",artist:"Glass Telegraph",title:"Carrier Quiet",format:"LP",grade:"NM/VG+",pricePence:2800,genre:"Electronic",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-13",catalogNumber:"SF-EX-13",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Invented long-form electronics: a carrier tone, then weather moving across it.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#d5e4f2",b:"#314868",c:"#10141c",monogram:"GT"}},{id:"sf-ex-14",artist:"Paper Satellites",title:"Quiet Orbit",format:"LP",grade:"VG+/VG",pricePence:1300,genre:"Rock",photos:[],status:"sold",source:"example",sourceId:"sf-ex-14",catalogNumber:"SF-EX-14",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. A made-up guitar record marked sold, so the preview can show that state.",notes:"Example of a sold row. Not real stock, and not a real sale.",example:!0,cover:{a:"#e7e2d8",b:"#5c6570",c:"#1a1c20",monogram:"PS"}},{id:"sf-ex-15",artist:"Violet Meter",title:"Endless Carriage",format:"2xLP",grade:"NM/NM",pricePence:3200,genre:"Prog",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-15",catalogNumber:"SF-EX-15",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. An invented double album: one pulse, four sides, no chorus in a hurry.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#e6d4f0",b:"#4a3068",c:"#140e18",monogram:"VM"}},{id:"sf-ex-17",artist:"The Night Orbits",title:"Brass Weather",format:"LP",grade:"NM/VG+",pricePence:1900,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-17",catalogNumber:"SF-EX-17",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Another invented Night Orbits session: muted brass and a slow walk home.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f4e2bc",b:"#6e4a28",c:"#1a140e",monogram:"NO"}},{id:"sf-ex-16",artist:"North Annex",title:"Wool and Wire",format:"LP",grade:"NM/VG+",pricePence:2100,genre:"Jazz",photos:[],status:"in_stock",source:"example",sourceId:"sf-ex-16",catalogNumber:"SF-EX-16",labelName:"Example Press",country:"UK",year:null,blurb:"Example item. Fictional small-group jazz with a dry room and a patient bass.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#efe6d4",b:"#6a5844",c:"#1c1814",monogram:"NA"}}],Ae=["Amber Relay","Paper Lantern","The Quiet Grid","Salt Parish","Low Voltage Choir","Harbour Index","Glass Orchard","Night Bus Theory","Copper Aviary","The Soft Archive","Mariner's Rest","Field Recording Club","Second Lantern","Static Orchard","Blue Meridian"],xe=["Room Tone","Late Platform","Minor Weather","Unlisted Street","Soft Circuit","North Window","Paper Moon","Slow Voltage","Empty Carriage","Kindling","After the Ferry","Small Hours","Open Channel","Dust and Brass","Second Pressing"],Ie=["LP",'12"','7"','10"'],Ue=["NM/NM","NM/VG+","VG+/VG+","VG+/VG","VG/VG"],We=["Jazz","Soul","Electronic","Rock","Prog"],Ke=["#c4553a","#2f9b96","#7a52b3","#8a6230","#4a6a8a","#b794ff","#d7c4a3","#e7b3a0"];function St(e){const n=e+1,a=`sf-ex-${String(1e3+n).padStart(4,"0")}`,o=We[e%We.length],r=Ie[e%Ie.length],i=Ue[e%Ue.length],l=1e3+e*137%2401,c=1972+e%53,u=Ae[e%Ae.length],b=`${xe[e%xe.length]} ${Math.floor(e/xe.length)+1}`,y=Ke[e%Ke.length];return{id:a,artist:u,title:b,format:r,grade:i,pricePence:l,genre:o,photos:[],status:e%47===0?"sold":"in_stock",source:"example",sourceId:a,catalogNumber:`SF-EX-${1e3+n}`,labelName:"Example Press",country:"UK",year:c,blurb:"Example item. Generated preview stock so the shelves can be tested at scale. Not a real pressing.",notes:"Placeholder pressing for the preview. Not real stock.",example:!0,cover:{a:"#f3eadc",b:y,c:"#12141c",monogram:"EX"}}}const Gt=1e3-Je.length;[...Je.map((e,n)=>({...e,year:e.year??2026-n})),...Array.from({length:Gt},(e,n)=>St(n))];function De(e,n){return e.find(a=>a.id===n)}const Le=["Jazz","Soul","Electronic","Rock","Prog"],ye=995,Q=[{id:"10-15",label:"£9.95–15",test:e=>e>=ye&&e<=1500},{id:"15-20",label:"£15–20",test:e=>e>1500&&e<=2e3},{id:"20plus",label:"£20+",test:e=>e>2e3},{id:"any",label:"Any",test:e=>e>=ye}];function Y(e){return e==="Prog"?"Prog / Krautrock":e==="any"||e==="all"?"Any":e}function Pt(e){return Q.find(n=>n.id===e)??Q[Q.length-1]}function ae(e){const n=ne(e.pricePence);return e.listingType==="auction"?`${n} current bid`:n}function Nt(e){return e==="auction"?"Bid on eBay":"Buy on eBay"}function ne(e){const n=e%100===0;return new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP",minimumFractionDigits:n?0:2,maximumFractionDigits:2}).format(e/100)}const me=[{id:"popular",label:"Popular"},{id:"newest",label:"Newest in"},{id:"price-asc",label:"Price, low to high"},{id:"price-desc",label:"Price, high to low"},{id:"artist",label:"Artist A–Z"},{id:"grade",label:"Best grade"}];function Ce(e){return me.some(n=>n.id===e)}function Fe(e){const n=e.split("/")[0]?.trim().toUpperCase().replace(/\s+/g,"")??"",a=[["NM",50],["VG+",30],["VG-",18],["G+",12],["EX",40],["VG",20],["M",60],["G",10]];for(const[o,r]of a)if(n===o||n.startsWith(o))return r;return 0}function $e(e){if(e.startDate){const n=Date.parse(e.startDate);if(Number.isFinite(n))return n}return(e.year??0)*864e5}const Ye=24;function Qe(e,n){const a=n.q?.trim().toLowerCase()??"",o=n.band&&n.band!=="any"?Pt(n.band):null,r=e.filter(l=>l.pricePence<ye||n.status&&l.status!==n.status||n.genre&&n.genre!=="all"&&n.genre!=="any"&&l.genre!==n.genre||n.format&&n.format!=="any"&&l.format!==n.format||n.grade&&n.grade!=="any"&&l.grade!==n.grade||o&&n.band!=="any"&&!o.test(l.pricePence)?!1:Te(l,a)<99),i=Ce(n.sort)?n.sort:"popular";return r.slice().sort((l,c)=>{if(a){const u=Te(l,a)-Te(c,a);if(u!==0)return u}return i==="popular"?(c.watchers??0)-(l.watchers??0)||l.artist.localeCompare(c.artist):i==="newest"?$e(c)-$e(l)||c.id.localeCompare(l.id):i==="price-asc"?l.pricePence-c.pricePence||l.id.localeCompare(c.id):i==="price-desc"?c.pricePence-l.pricePence||l.id.localeCompare(c.id):i==="artist"?l.artist.localeCompare(c.artist,"en")||l.title.localeCompare(c.title,"en"):Fe(c.grade)-Fe(l.grade)||l.artist.localeCompare(c.artist)})}function Te(e,n){if(!n)return 0;const a=e.artist.toLowerCase(),o=e.title.toLowerCase();return a===n||o===n?0:a.startsWith(n)?1:o.startsWith(n)?2:`${a} ${o}`.split(/[^a-z0-9]+/).includes(n)?3:a.includes(n)||o.includes(n)?4:99}function Vt(e,n,a=Ye){const o=e.length,r=Math.max(1,Math.ceil(o/a)),i=Math.min(Math.max(1,n||1),r),l=(i-1)*a;return{items:e.slice(l,l+a),page:i,pages:r,total:o,start:l}}function O(e){return typeof e=="string"?e.trim():""}function Lt(e){return Le.includes(e)?e:"Rock"}function Ct(e){const n=String(e.item??"").trim(),a=O(e.title)||O(e.raw_title),o=Number(e.price);if(!n||!a||!Number.isFinite(o))return null;const r=Math.round(o*100);if(r<ye)return null;const i=O(e.genre)||"Rock",l=(e.photos??[]).filter(c=>typeof c=="string"&&c.startsWith("https://i.ebayimg.com/"));return{id:n,artist:O(e.artist),title:a,format:O(e.format),grade:O(e.grade),pricePence:r,genre:Lt(i),shelfGenre:i,genreGuessed:!0,parseGuessed:!!e.parse_guessed,photos:l,status:"in_stock",source:"ebay",sourceId:n,catalogNumber:O(e.catno),labelName:"",country:"",year:typeof e.year=="number"?e.year:null,watchers:typeof e.watchers=="number"?e.watchers:0,startDate:O(e.start_date)||void 0,blurb:"",notes:"",example:!1,cover:{a:"#12141c",b:"#d7c4a3",c:"#1b2430",monogram:n.slice(-2)},buyUrl:O(e.ebay_url)||`https://www.ebay.co.uk/itm/${n}`,listingType:"fixed"}}function Mt(e){const n=[],a=new Set;for(const o of e){const r=Ct(o);!r||a.has(r.id)||(a.add(r.id),n.push(r))}return n}const ze="https://stratosfear-records.wholelottavinyl.workers.dev".trim().replace(/\/$/,""),Ze="stratosfear-cargo-v2";function Et(){try{const e=JSON.parse(localStorage.getItem(Ze)||"[]");return Array.isArray(e)?e.filter(n=>typeof n=="string"):[]}catch{return[]}}function Se(e){try{localStorage.setItem(Ze,JSON.stringify(e))}catch{}}const et=d.createContext({products:[],source:"stock",ready:!1});function jt({children:e}){const[n,a]=d.useState([]),[o,r]=d.useState(new Set),i="stock",[l,c]=d.useState(!1);d.useEffect(()=>{if(!ze)return;let y=!1;return fetch(`${ze}/api/sold`,{headers:{accept:"application/json"}}).then(k=>k.ok?k.json():null).then(k=>{y||!k||!Array.isArray(k.ids)||r(new Set(k.ids.filter(S=>typeof S=="string")))}).catch(()=>{}),()=>{y=!0}},[]),d.useEffect(()=>{let y=!1;return fetch("/ebay-active.json").then(k=>{if(!k.ok)throw new Error(String(k.status));return k.json()}).then(k=>{!y&&Array.isArray(k)&&a(Mt(k))}).catch(()=>{}).finally(()=>{y||c(!0)}),()=>{y=!0}},[]);const u=d.useMemo(()=>n.map(y=>o.has(y.id)?{...y,status:"sold"}:y),[n,o]),b=d.useMemo(()=>({products:u,source:i,ready:l}),[u,i,l]);return t.jsx(et.Provider,{value:b,children:e})}function Me(){return d.useContext(et)}const tt=d.createContext(null);function Bt({children:e}){const{products:n,ready:a}=Me(),[o,r]=d.useState(Et),i=d.useRef(o);i.current=o;const[l,c]=d.useState(null);function u(h){c(h),window.setTimeout(()=>c(w=>w===h?null:w),2600)}d.useEffect(()=>{if(!a)return;const h=new Set(n.map(w=>w.id));r(w=>{const T=w.filter(V=>h.has(V));return T.length===w.length?w:(i.current=T,Se(T),T)})},[n,a]);const b=o.map(h=>De(n,h)).filter(h=>!!h),y=b.reduce((h,w)=>h+w.pricePence,0);async function k(h){const w=De(n,h);if(!w)return"missing";if(w.status!=="in_stock")return u(`${w.title} is already marked sold.`),"sold";const T=i.current;if(T.includes(h))return u(`${w.title} is already in the basket.`),"duplicate";const V=[...T,h];return i.current=V,r(V),Se(V),u(`Added ${w.title} to the basket.`),"added"}async function S(h){const w=i.current.filter(T=>T!==h);i.current=w,r(w),Se(w)}const G={ids:o,records:b,totalPence:y,add:k,remove:S,message:l};return t.jsxs(tt.Provider,{value:G,children:[e,l?t.jsx("p",{className:"toast",role:"status",children:l}):null]})}function nt(){const e=d.useContext(tt);if(!e)throw new Error("Cargo is only available inside the shop");return e}const Ne=/\/s-l\d+\.(jpg|jpeg|webp)$/i;function at(e){return e.startsWith("https://i.ebayimg.com/")}function ot(e,n){return!at(e)||!Ne.test(e)?e:e.replace(Ne,`/s-l${n}.jpg`)}function Rt(e,n=[500,800,1600]){if(!(!at(e)||!Ne.test(e)))return n.map(a=>`${ot(e,a)} ${a}w`).join(", ")}function Ee(e){return ot(e,500)}const pe={home:{title:"Vinyl Records UK | Stratosfear, Mansfield",description:"Used vinyl records for sale from Mansfield: LPs and 12 inch singles from £9.95, posted tracked across the East Midlands, the UK and worldwide.",path:"/"},shop:{title:"LP Records For Sale UK | Stratosfear Shop",description:"Used LP records for sale from £9.95, plus 12 inch singles, packed in Mansfield and posted to Nottingham, Derby, Leicester, Lincoln and beyond.",path:"/shop/"},about:{title:"About Stratosfear Records | Mansfield Vinyl",description:"Stratosfear Records is an online used vinyl shop in Mansfield, East Midlands, run by Chris Faulkes — the same stock as the eBay shop, from £9.95.",path:"/about/"},contact:{title:"Contact Stratosfear Records | Mansfield",description:"Email or call Stratosfear Records in Mansfield. We typically reply within one working day. Collect by appointment or have records posted tracked.",path:"/contact/"},feedback:{title:"Customer Feedback | Stratosfear Records",description:"Real buyer reviews for this Mansfield vinyl seller, quoted from WholeLottaVinyl reviews, plus a link to the eBay feedback profile.",path:"/feedback/"},shipping:{title:"Vinyl Shipping UK | Stratosfear Records",description:"UK vinyl postage from £2.70, free Mansfield collection, tracked post to the East Midlands and worldwide. Dispatch within one working day.",path:"/shipping/"},blog:{title:"Vinyl Blog UK | Stratosfear Records",description:"Short guides to used vinyl for sale from Mansfield: what is in the crate, what to check before you buy, and records posted across the East Midlands.",path:"/blog/"},ebay:{title:"Also On eBay | Stratosfear Records",description:"The same used vinyl is listed in the wholelottavinyl eBay shop. Buy here or on eBay; both are packed by Chris Faulkes in Mansfield.",path:"/ebay/"},terms:{title:"Terms of Sale | Stratosfear Records",description:"Terms for Stratosfear Records, Chris Faulkes t/a WholelottaVinyl. eBay prices, eBay postage, 60-day returns and the statutory 14-day right to cancel.",path:"/terms/"},privacy:{title:"Privacy | Stratosfear Records",description:"How Stratosfear Records handles your details. Chris Faulkes t/a WholelottaVinyl, Mansfield. No customer account on this site yet.",path:"/privacy/"},returns:{title:"Returns | Stratosfear Records",description:"60 days to return a record with a prepaid UK label, plus the statutory 14-day right to cancel. Packed in Mansfield.",path:"/returns/"},"checkout-success":{title:"Payment received | Stratosfear Records",description:"Stripe has taken the payment. We pack the records in Mansfield.",path:"/checkout/success/"},"checkout-cancel":{title:"Checkout cancelled | Stratosfear Records",description:"No payment was taken. Your basket is still here.",path:"/checkout/cancel/"}};function At(e){const n=e.toLowerCase(),a=n.includes('7"')||n.includes("7 inch")||n==="10 x 7",o=n.includes("lp")||n.includes("12")||n.includes("box");return a&&!o?"seven":"lp"}const It={"uk-door":270,"uk-locker":340,"uk-tracked":470},Ut={"uk-door":270,"uk-locker":350,"uk-tracked":380},Wt={europe:1400,americas:2400,australia:3400};function rt(e,n){if(e.length===0||n==="collect")return{pence:0,summary:n==="collect"?"Collection in Mansfield is free.":"No records to post."};const a=e.some(y=>At(y)==="lp"),o=e.length-1,r=n==="europe"||n==="americas"||n==="australia",i=r?100:50,l=r?a?Wt[n]:1600:a?It[n]:Ut[n],c=a?"LP / 12 inch":"7 inch",b=o===0?"no extras":`${r?"£1":"50p"} × ${o} extra`;return{pence:l+o*i,summary:`${e.length} records · ${c} parcel · first record plus ${b}`}}const Kt="sr10";function Dt(e,n,a){const o=e.filter(u=>u.listingType!=="auction"),r=o.reduce((u,b)=>u+b.pricePence,0),i=a.trim().toLowerCase()===Kt&&r>0,l=i?Math.round(r*.1):0,c=rt(o.map(u=>u.format),n);return{recordsPence:r,discountPence:l,codeApplied:i,postagePence:c.pence,postageSummary:c.summary,totalPence:r-l+c.pence,payable:o}}const Xe="https://stratosfear-records.wholelottavinyl.workers.dev".trim().replace(/\/$/,""),Ft=[{id:"uk-door",label:"InPost store to door"},{id:"uk-locker",label:"InPost locker"},{id:"uk-tracked",label:"Royal Mail Tracked 24"},{id:"collect",label:"Collect in Mansfield"},{id:"europe",label:"Europe"},{id:"americas",label:"Americas"},{id:"australia",label:"Australia"}];function $t({records:e}){const[n,a]=d.useState("uk-door"),[o,r]=d.useState(""),[i,l]=d.useState(!1),[c,u]=d.useState(""),b=e.filter(h=>h.status==="in_stock"),y=e.filter(h=>h.status!=="in_stock"),k=b.map(h=>h.format),S=Dt(b,n,o);async function G(){if(u(""),!Xe){u("Checkout is not configured on this build.");return}if(!b.length){u("Remove the sold copy before checkout.");return}l(!0);try{const h=await fetch(`${Xe}/api/checkout`,{method:"POST",headers:{accept:"application/json","content-type":"application/json"},body:JSON.stringify({ids:b.map(T=>T.id),service:n,code:o})}),w=await h.json().catch(()=>({}));if(!h.ok||!w.url){u(w.error||"Checkout did not open.");return}window.location.assign(w.url)}catch{u("Checkout did not open. Try again in a moment.")}finally{l(!1)}}return t.jsxs("div",{className:"basket-pay",children:[t.jsxs("fieldset",{className:"postage-choices",children:[t.jsx("legend",{children:"Postage"}),Ft.map(h=>{const w=rt(k,h.id);return t.jsxs("label",{children:[t.jsxs("span",{children:[t.jsx("input",{type:"radio",name:"postage",checked:n===h.id,onChange:()=>a(h.id)}),h.label]}),t.jsx("span",{children:b.length?ne(w.pence):"—"})]},h.id)})]}),t.jsxs("label",{className:"basket-code",children:["Discount code",t.jsx("input",{value:o,onChange:h=>r(h.target.value),autoComplete:"off",autoCapitalize:"characters",spellCheck:!1,placeholder:"Optional"})]}),t.jsxs("p",{className:"basket-lines",children:[t.jsxs("span",{children:["Records ",ne(S.recordsPence)]}),S.discountPence>0?t.jsxs("span",{children:["SR10 −",ne(S.discountPence)]}):null,t.jsxs("span",{children:["Postage ",ne(S.postagePence)]})]}),t.jsxs("p",{className:"total",children:["Total ",t.jsx("span",{children:ne(S.totalPence)})]}),y.length?t.jsx("p",{className:"checkout-error",children:"A copy in the basket has sold. Remove it before paying."}):null,c?t.jsx("p",{className:"checkout-error",children:c}):null,t.jsx("button",{type:"button",className:"btn-primary",disabled:i||b.length===0||y.length>0,onClick:()=>{G()},children:i?"Opening checkout…":"Checkout"})]})}function ge({id:e,photo:n,eager:a=!1,sizes:o="(max-width: 700px) 46vw, 200px",alt:r=""}){if(n){const i=Ee(n),l=Rt(n);return t.jsx("img",{className:"sleeve","data-id":e,src:i,srcSet:l,alt:r,width:320,height:320,sizes:o,loading:a?"eager":"lazy",decoding:"async",fetchPriority:a?"high":"auto"})}return t.jsx("span",{className:"sleeve sleeve-missing","data-id":e,role:"img","aria-label":r||"Photo on eBay",children:"Photo on eBay"})}function fe(){return t.jsxs("footer",{className:"site-foot",children:[t.jsxs("p",{children:[t.jsx("button",{type:"button",onClick:()=>E("/terms"),children:"Terms"}),t.jsx("button",{type:"button",onClick:()=>E("/privacy"),children:"Privacy"}),t.jsx("button",{type:"button",onClick:()=>E("/returns"),children:"Returns"})]}),t.jsxs("p",{className:"social",children:[t.jsx("a",{href:"https://www.wholelottavinyl.com/",target:"_blank",rel:"noreferrer",children:"Whole Lotta Vinyl"}),t.jsx("a",{href:"https://www.tiktok.com/@wholelottavinylstore",target:"_blank",rel:"noreferrer",children:"TikTok"}),t.jsx("a",{href:"https://www.instagram.com/wholelottavinylstore/",target:"_blank",rel:"noreferrer",children:"Instagram"})]}),t.jsx("p",{children:"Chris Faulkes t/a WholelottaVinyl · Mansfield · Card checkout by Stripe"})]})}const zt=[["shop","Shop"],["about","About"],["contact","Contact"],["feedback","Feedback"],["shipping","Shipping"],["blog","Blog"],["ebay","eBay"]];function Oe({current:e,onPick:n}){return t.jsx(t.Fragment,{children:zt.map(([a,o])=>t.jsx("button",{type:"button",className:e===a?"is-active":"",onClick:()=>{E(`/${a}`),n?.()},children:o},a))})}function Xt({current:e,menuOpen:n,onClose:a}){return t.jsxs(t.Fragment,{children:[t.jsx("nav",{className:"site-nav","aria-label":"Shop pages",children:t.jsx(Oe,{current:e})}),n?t.jsxs("div",{className:"nav-layer",children:[t.jsx("button",{type:"button",className:"nav-back","aria-label":"Close menu",onClick:a}),t.jsx("nav",{className:"nav-drawer","aria-label":"Shop pages",children:t.jsx(Oe,{current:e,onPick:a})})]}):null]})}function Ot(e,n=""){const a=new URLSearchParams(e.split("?")[1]||""),o=new URLSearchParams(n.startsWith("?")?n.slice(1):n),r=a.get("sort"),i=Number(a.get("page")||"1");return{genre:a.get("genre")||o.get("genre")||"all",band:a.get("band")||o.get("band")||"any",q:a.get("q")||o.get("q")||"",format:a.get("format")||"any",grade:a.get("grade")||"any",sort:Ce(r)?r:"popular",page:Number.isFinite(i)&&i>0?Math.floor(i):1,layout:a.get("layout")==="list"?"list":"sky"}}function _t(e,n={}){const a={...e,...n},o=new URLSearchParams;return a.genre!=="all"&&o.set("genre",a.genre),a.band!=="any"&&o.set("band",a.band),a.format!=="any"&&o.set("format",a.format),a.grade!=="any"&&o.set("grade",a.grade),a.sort!=="popular"&&o.set("sort",a.sort),a.q&&o.set("q",a.q),a.page>1&&o.set("page",String(a.page)),a.layout==="list"&&o.set("layout","list"),o}function H(e,n,a={}){const o=_t(n,a).toString();return`${e}${o?`?${o}`:""}`}let he=null;const Ht=[220,261.63,329.63,392,493.88,659.25];function qt(){if(he)return he.stop(),he=null,!1;const e=window.AudioContext||window.webkitAudioContext;if(!e)return!1;const n=new e;n.resume();const a=n.currentTime,o=n.createGain();o.gain.setValueAtTime(0,a),o.gain.linearRampToValueAtTime(.2,a+1.3),o.connect(n.destination);const r=n.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(1400,a),r.Q.value=.5;const i=n.createOscillator(),l=n.createGain();i.frequency.value=.07,l.gain.value=350,i.connect(l).connect(r.frequency),i.start();const c=n.createDelay();c.delayTime.value=.42;const u=n.createGain();u.gain.value=.32;const b=n.createBiquadFilter();b.type="lowpass",b.frequency.value=1600,c.connect(u).connect(b).connect(c);const y=n.createGain();y.gain.value=.4,c.connect(y).connect(o),r.connect(c);const k=n.createGain();k.gain.value=.8,r.connect(k).connect(o);const S=Ht.map((V,C)=>{const j=n.createOscillator();j.type=C>3?"triangle":"sine",j.frequency.value=V,j.detune.value=C%2===0?6:-6;const f=n.createGain();f.gain.value=C>3?.045:.09;const L=n.createOscillator(),D=n.createGain();return L.frequency.value=.08+C*.015,D.gain.value=.02,L.connect(D).connect(f.gain),L.start(),j.connect(f).connect(r),j.start(),{osc:j,tremolo:L}}),G=n.createOscillator();G.type="sine",G.frequency.value=988;const h=n.createGain();h.gain.value=.03;const w=n.createOscillator(),T=n.createGain();return w.frequency.value=.12,T.gain.value=.015,w.connect(T).connect(h.gain),G.connect(h).connect(r),G.start(),w.start(),he={context:n,master:o,stop:()=>{const V=n.currentTime;o.gain.cancelScheduledValues(V),o.gain.setValueAtTime(o.gain.value,V),o.gain.linearRampToValueAtTime(0,V+.8),window.setTimeout(()=>{S.forEach(({osc:C,tremolo:j})=>{C.stop(),j.stop()}),G.stop(),w.stop(),i.stop(),n.close()},900)}},!0}function Jt(e){const n=[],a=[];for(const o of e)o.photos[0]?n.push(o):a.push(o);return[...n,...a]}const st=1.5,Yt=10;function it(e,n,a){return a!=="none"?a:Math.hypot(e,n)<=Yt?"none":Math.abs(e)>Math.abs(n)*st?"x":"y"}function lt(e,n,a){const o=Math.abs(e),r=Math.abs(n);return o<=12&&r<=12?"tap":o<r*st?"scroll":e<=-a?"next":e>=a?"prev":"cancel"}function ct(e,n,a){if(n<=0)return 0;const o=Math.max(0,Math.min(e,n-1));return a==="next"?Math.min(n-1,o+1):Math.max(0,o-1)}function ue(e,n,a){return n<=0?!1:a==="next"?e<n-1:e>0}function Ve(e,n){return n<=0?"0 / 0":`${Math.max(0,Math.min(e,n-1))+1} / ${n}`}function Qt(e,n){return Jt(Qe(e,{...n,status:"in_stock"}))}function Zt(e,n,a=2){const o=[],r=new Set;for(let i=-a;i<=a;i+=1){if(i===0)continue;const l=e[n+i]?.photos[0];!l||r.has(l)||(r.add(l),o.push(Ee(l)))}return o}function en(e,n,a){const o=e.indexOf(n);if(o<0)return null;const r=ct(o,e.length,a);return r===o?null:e[r]??null}const tn=`# Electronic Vinyl For Sale In The East Midlands: A Buyer's Guide To Tangerine Dream, Kraftwerk And Göttsching (From Mansfield)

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

The six Tangerine Dream titles, *E2-E4*, the Kraftwerk 12-inch and the other albums above were all on the 30 November 2026 eBay list. They also sit in the Stratosfear shop, alongside the rest of those 855 used records — LPs, 12-inch singles, and a small number of 7-inch items, from £9.95.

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
`,on=`# folk vinyl records UK: grades, pressings and the copies on the shelf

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
`,rn=`# rock vinyl records UK: grades, pressings and the copies on the shelf

Used rock vinyl for buyers in the UK, packed in Mansfield: Kiss, Uriah Heep, The Sensational Alex Harvey Band, Demon, Gary Moore, John Mayall, Peter Green, Argent, Paul Kantner, The Undertones, Transvision Vamp, Blood Circus, Voodoo X, Coast, Buddy Holly & The Crickets and Jerry Lee Lewis. Every copy below was on the eBay active list for this shop on 21 December 2026.

Rock is a large part of the crate, and these copies are easy to pass in the swipe deck. Each is a single used copy in the [shop](/shop), with photographs of that copy. Prices are not in this post. The live price, and the postage for the service you choose, are on the record page, because both can change. What follows is the pressing, the grade, and what is actually on the shelf.

This is a short list on purpose. Only copies that sit as rock, hard rock, glam, punk or new wave rock, or blues rock are named. Folk, jazz, soul, electronic, mystery bundles, and records whose genre is mixed or uncertain, are left out.

## rock vinyl records UK buyers can order from this crate

Grades are vinyl first, then sleeve, as the listing writes them. The catalogue number and year are from the listing too. Where no year was given, we do not guess one. Nothing here is called a first pressing. The date of a session is not the year the vinyl was made.

### Hard rock, glam and two 12-inch singles

- Kiss – *Crazy Nights*, LP, 422-832626-1, 1987, EX/G+. [See the record](/record/168871672227/)
- Uriah Heep – *Conquest*, LP, BRONX 524, 1980, VG+/VG+. [See the record](/record/168897777929/)
- The Sensational Alex Harvey Band – *Next...*, LP, 6360 103, 1973, VG/G+. [See the record](/record/168889008144/)
- The Sensational Alex Harvey Band – *Next...*, LP, 6360 103, 1973, VG/VG. [See the record](/record/168894223525/)
- Demon – *Wonderland*, 12", 12CLAY41, 1984, VG+/VG. [See the record](/record/168871662866/)
- Gary Moore – *Empty Rooms*, 12", TEN 25-12, 1984, VG/VG. The listing also says + Poster. [See the record](/record/168884388866/)

*Crazy Nights* is Kiss, 422-832626-1, 1987. The vinyl is EX. The sleeve is G+, so look at the corners and the spine before you order. *Conquest* is Uriah Heep, BRONX 524, 1980, VG+ on both halves. Two copies of *Next...* share the number 6360 103 and the year 1973. One is VG/G+. The other is VG/VG. Match the grade and the photographs, not only the title. *Wonderland* is Demon, a 12-inch, 12CLAY41, 1984, VG+ vinyl and a VG sleeve. *Empty Rooms* is Gary Moore, also a 12-inch, TEN 25-12, 1984, VG/VG. The listing writes + Poster. Check the photographs for that poster.

### Blues rock

- John Mayall – *USA Union*, LP, 2425020, 1970, VG/G+. [See the record](/record/168872854727/)
- Peter Green – *Whatcha Gonna Do?*, LP, RRFPX3289, 2025, EX/EX. [See the record](/record/168884666240/)

*USA Union* is John Mayall, 2425020, 1970. The vinyl is VG. The sleeve is G+. *Whatcha Gonna Do?* is Peter Green, RRFPX3289. The listing gives 2025. We quote that year and do not replace it with another. The grade is EX/EX, the strongest pair in this group. The number and the photographs identify the copy.

### Argent, Paul Kantner, and later rock LPs

- Argent – *All Together Now*, LP, EPC 64962, 1972, VG+/G+. [See the record](/record/168878156296/)
- Paul Kantner – *Blows Against The Empire*, LP, SF8163, 1971, VG/G+. [See the record](/record/168872854726/)
- Blood Circus – *Primal Rock Therapy*, LP, GR0038, 1989, VG/VG. [See the record](/record/168872854725/)
- Voodoo X – *Vol. I The Awakening*, LP, 4652411, 1989, EX/VG+. [See the record](/record/168871672223/)
- Coast – *Big Jet Rising*, LP, SUGA 13LP, 1996, VG/G+. [See the record](/record/168878081529/)

*All Together Now* is Argent, EPC 64962, 1972, VG+ vinyl and a G+ sleeve. *Blows Against The Empire* is Paul Kantner, SF8163, 1971, VG/G+. *Primal Rock Therapy* is Blood Circus, GR0038, 1989, VG/VG. *Vol. I The Awakening* is Voodoo X, 4652411, 1989, EX vinyl and a VG+ sleeve. *Big Jet Rising* is Coast, SUGA 13LP, 1996, VG/G+. On Argent, Kantner and Coast the sleeve is the weaker half.

### Punk, new wave, and early rock and roll

- The Undertones – *Positive Touch*, LP, ARD 103, 1981, VG+/G+. [See the record](/record/168872854733/)
- Transvision Vamp – *B With U Nightripper Mix*, 12", TVVTG 10, 1991, EX/VG. [See the record](/record/168872854730/)
- Buddy Holly & The Crickets – *Chirping Crickets*, LP, CDLM 8035, VG/VG+. The listing does not give a year. [See the record](/record/168890810187/)
- Jerry Lee Lewis – *Live At The Star Club Hamburg*, 6336634, 1980, VG+/VG. The listing does not name the format. [See the record](/record/168897776500/)

*Positive Touch* is The Undertones, ARD 103, 1981, VG+ vinyl and a G+ sleeve. *B With U Nightripper Mix* is Transvision Vamp, a 12-inch, TVVTG 10, 1991, EX vinyl and a VG sleeve. *Chirping Crickets* is Buddy Holly & The Crickets, CDLM 8035, VG vinyl and a VG+ sleeve. No year is printed in that listing title, so none is given here. *Live At The Star Club Hamburg* is Jerry Lee Lewis, 6336634, 1980, VG+/VG. The listing title does not say LP or 12-inch. Use the photographs and the number.

## Pressings, and what the year does not tell you

The title is not the pressing. *Crazy Nights*, *Next...* and *Chirping Crickets* were each issued more than once. Identify the copy by the catalogue number, the year the listing gives, and the labels.

A 2025 Peter Green number is not an earlier issue just because the name is older. The listing gives 2025, and that is the year we print. We do not upgrade it, and we do not call any of these copies a first pressing. The Buddy Holly listing gives no year. We leave that blank. None of these listing titles say mono or stereo. Look for the word on the sleeve and the label. The photographs show the label, and the printed number is the record you are agreeing to buy.

Catalogue numbers worth matching on the copy:

- 422-832626-1 for Kiss
- BRONX 524 for Uriah Heep
- 6360 103 for both Sensational Alex Harvey Band copies
- 12CLAY41 for Demon
- TEN 25-12 for Gary Moore
- 2425020 for John Mayall
- RRFPX3289 for Peter Green
- EPC 64962 for Argent
- SF8163 for Paul Kantner
- GR0038 for Blood Circus
- 4652411 for Voodoo X
- SUGA 13LP for Coast
- ARD 103 for The Undertones
- TVVTG 10 for Transvision Vamp
- CDLM 8035 for Buddy Holly & The Crickets
- 6336634 for Jerry Lee Lewis

## Sleeve grades and playback grades

Copies are visually graded to the Goldmine standard, vinyl then sleeve. Anything beyond the stated grade is noted on the listing. Read both halves. EX/G+ on Kiss means a strong disc and a weak cover. VG+/G+ is how Argent, The Undertones and one *Next...* copy are written. VG/VG+ on Buddy Holly is the reverse: a stronger sleeve than disc. Uriah Heep is VG+ on both halves.

EX should look close to new. Kiss is EX on the vinyl, and so are Peter Green, Voodoo X and Transvision Vamp. VG+ should play without noise that fights the music. Uriah Heep, Demon, Argent, The Undertones and Jerry Lee Lewis are VG+ on the vinyl. VG means surface noise in the quiet bars. A loud band hides some of that. A quieter passage does not. John Mayall, Paul Kantner, Blood Circus, Coast, Buddy Holly, Gary Moore and the VG/VG copy of *Next...* are VG on the vinyl. G+ is the sleeve grade to pause on: Kiss, John Mayall, Argent, Paul Kantner, Coast, The Undertones and one *Next...* copy, with more ring wear, seam wear or scuffing than a VG jacket.

The photograph on a record page is of the copy you will receive. Later cuts reused older artwork, so the label number should agree with the listing. Where a year surprises you, as with the 2025 Peter Green LP, the number and the photos are still the identification.

## Playback and care once the record is home

Every copy is cleaned on a Pro-Ject VC-S3 before it is sent. After delivery:

- Keep the stylus clean, and replace it when it is worn.
- Use your cartridge maker's tracking weight.
- Hold the LP or 12-inch by the edge and the label.
- Store discs upright, away from heat and sun.
- Return the disc to an inner sleeve before it goes back in the jacket.

A little noise between songs is normal at VG+ and VG. If a copy arrives below the described grade, say so and it will be put right. The 60-day window is on the [Returns](/returns) page. A dry stylus imitates a poor cut. The Kiss sleeve, and the other G+ covers, need the long look.

## Buying from Mansfield

There is no walk-in shop. Records are packed in Mansfield, Nottinghamshire, posted tracked across the UK and worldwide, or collected in Mansfield by appointment. Dispatch is within one working day. Postage options are on the [Shipping](/shipping) page. A question about one copy goes to the [Contact](/contact) page. More is on [about Stratosfear Records](/about), and buyers' notes are on the [Feedback](/feedback) page.

These are one-off copies. When a listing ends, the record leaves the shelf and the page comes down. The two *Next...* copies are separate listings. Ordering one does not hold the other.

If you wanted folk instead, the previous guide is [folk vinyl records UK](/blog/folk-vinyl-records-uk/). The jazz guide is [jazz vinyl records UK](/blog/jazz-vinyl-records-uk/), the soul guide is [soul vinyl records UK](/blog/soul-vinyl-records-uk/), and the electronic guide is [electronic vinyl for sale: Tangerine Dream, Kraftwerk and Göttsching](/blog/electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching/). Other guides are on the [blog](/blog). [Shop the records](/shop).
`,sn=`# used vinyl grading guide UK: sleeve grades, vinyl grades and listing titles

This used vinyl grading guide UK is for buyers of used LPs and 12-inch singles, packed in Mansfield. The copies named below were on the eBay active list for this shop on 22 December 2026: Peter Green, Deuter, Ian Boddy, Scott Walker, The Byrds, The Temptations, Michael Garrison, Curtis Mayfield, Eddie Floyd, Demon, Thelonious Monk, Bee Gees, John Mayall and The Undertones.

A used copy is not sold as new. The grade is how we say what you should expect when the parcel arrives. Each record below is a single used copy in the [shop](/shop), with photographs of that copy. Prices are not in this post. The live price, and the postage for the service you choose, are on the record page, because both can change. What follows is how to read the grade, how to read the listing title, and what those grades look like on copies you can order.

## used vinyl grading guide UK buyers can use before they order

Grades are vinyl first, then sleeve, as the listing writes them. EX/EX is a strong disc and a strong cover. VG+/VG is a stronger disc than cover. VG/G+ is the other way round on the sleeve: the jacket is the weaker half. Read both letters. A clean disc in a tired sleeve is still that pair, and a tired disc in a cleaner sleeve is still that pair.

Copies are visually graded to the Goldmine standard. Anything beyond the stated grade is noted on the listing. The catalogue number and year are from the listing too. Where no year was given, we do not guess one. Nothing here is called a first pressing. The date of a session is not the year the vinyl was made.

EX should look close to new. VG+ should play without noise that fights the music. VG means surface noise in the quiet bars. A loud band hides some of that. A quieter passage does not. G+ is the sleeve grade to pause on, with more ring wear, seam wear or scuffing than a VG jacket. Look at the corners and the spine.

### EX/EX

- Peter Green – *Whatcha Gonna Do?*, LP, RRFPX3289, 2025, EX/EX. [See the record](/record/168884666240/)
- Deuter – *Cicada*, LP, 056, 1982, EX/EX. [See the record](/record/168884694519/)

*Whatcha Gonna Do?* is Peter Green, RRFPX3289. The listing gives 2025. We quote that year and do not replace it with another. Both halves are EX. *Cicada* is Deuter, 056, 1982, also EX/EX. EX/EX is light handling, not a sealed copy. The number and the photographs still identify the pressing.

### EX/VG+

- Ian Boddy – *The Climb*, LP, SIGNAL 1, 1983, EX/VG+. [See the record](/record/168883838525/)
- Scott Walker – *Best Of*, LP, 6870679, 1975, EX/VG+. [See the record](/record/168872854711/)

*The Climb* is Ian Boddy, SIGNAL 1, 1983. The vinyl is EX. The sleeve is VG+. *Best Of* is Scott Walker, 6870679, 1975, the same pair. Play the first grade. If ring wear bothers you, look at the second, and look at the photographs of the jacket.

### VG+/VG+

- The Byrds – *Greatest Hits*, LP, CBS63107, 1965, VG+/VG+. [See the record](/record/168872854677/)
- The Temptations – *Get Ready*, LP, SPR 90004, 1973, VG+/VG+. [See the record](/record/168874065472/)
- Michael Garrison – *Prisms*, LP, 203 920-320, 1981, VG+/VG+. [See the record](/record/168884699973/)

*Greatest Hits* is The Byrds, CBS63107, 1965, VG+ on both halves. *Get Ready* is The Temptations, SPR 90004, 1973, VG+/VG+. *Prisms* is Michael Garrison, 203 920-320, 1981, VG+/VG+. A little noise between songs is normal at VG+. The disc and the sleeve sit at the same grade.

### VG+/VG

- Curtis Mayfield – *Curtis In Chicago*, LP, 2318 091, 1973, VG+/VG. [See the record](/record/168874061439/)
- Eddie Floyd – *You've Got To Have Eddie*, LP, STS 2017, 1969, VG+/VG. [See the record](/record/168878074256/)
- Demon – *Wonderland*, 12", 12CLAY41, 1984, VG+/VG. [See the record](/record/168871662866/)

*Curtis In Chicago* is Curtis Mayfield, 2318 091, 1973, VG+ vinyl and a VG sleeve. *You've Got To Have Eddie* is Eddie Floyd, STS 2017, 1969, VG+/VG. *Wonderland* is Demon, a 12-inch single, 12CLAY41, 1984, VG+ vinyl and a VG sleeve. On all three the disc sits above the cover. A 12-inch single is graded the same way as an LP: vinyl first, then sleeve.

### VG/VG

- Thelonious Monk – *Misterioso*, LP, BPG 62620, 1966, VG/VG. [See the record](/record/168876659426/)
- Bee Gees – *Horizontal*, LP, SD33-233, 1968, VG/VG. The listing also says Purple/Gold. [See the record](/record/168872854674/)

*Misterioso* is Thelonious Monk, BPG 62620, 1966, VG/VG. Quiet piano and brushes show surface noise more than a full band. *Horizontal* is Bee Gees, SD33-233, 1968, VG/VG. The listing writes Purple/Gold after the year. Check the photographs for that detail. VG on both halves means the disc and the sleeve have both been played and handled.

### VG/G+ and VG+/G+

- John Mayall – *USA Union*, LP, 2425020, 1970, VG/G+. [See the record](/record/168872854727/)
- The Undertones – *Positive Touch*, LP, ARD 103, 1981, VG+/G+. [See the record](/record/168872854733/)

*USA Union* is John Mayall, 2425020, 1970. The vinyl is VG. The sleeve is G+. *Positive Touch* is The Undertones, ARD 103, 1981, VG+ vinyl and a G+ sleeve. G+ is the cover grade to pause on. The Mayall disc is VG, so expect surface noise in the quiet bars as well as a weaker jacket. The Undertones disc is VG+, so the pause is the sleeve.

## How to read a listing title

A listing title on this shop usually runs in one line: artist, title, the words Vinyl Record, the format, the grade, the catalogue number, then the year. Read it left to right.

- Peter Green Whatcha Gonna Do? Vinyl Record LP EX/EX RRFPX3289 2025
- Demon Wonderland Vinyl Record 12" VG+/VG 12CLAY41 1984
- Bee Gees Horizontal Vinyl Record LP VG/VG SD33-233 1968 Purple/Gold
- John Mayall USA Union Vinyl Record LP VG/G+ 2425020 1970

The format sits before the grade. LP is a 12-inch album. 12" is a 12-inch single. The grade is two halves, vinyl then sleeve. The catalogue number and the year follow. Extra words after the year are notes, not a second grade. Purple/Gold on *Horizontal* is that kind of note.

The title is not the pressing. *Greatest Hits*, *Get Ready* and *Misterioso* were each issued more than once. Identify the copy by the catalogue number, the year the listing gives, and the labels. A 2025 Peter Green number is not an earlier issue just because the name is older. The listing gives 2025, and that is the year we print. We do not upgrade it, and we do not call any of these copies a first pressing.

None of these listing titles say mono or stereo. Look for the word on the sleeve and the label. The photographs show the label, and the printed number is the record you are agreeing to buy. Match the grade and the photographs, not only the album title.

Catalogue numbers worth matching on the copy:

- RRFPX3289 for Peter Green
- 056 for Deuter
- SIGNAL 1 for Ian Boddy
- 6870679 for Scott Walker
- CBS63107 for The Byrds
- SPR 90004 for The Temptations
- 203 920-320 for Michael Garrison
- 2318 091 for Curtis Mayfield
- STS 2017 for Eddie Floyd
- 12CLAY41 for Demon
- BPG 62620 for Thelonious Monk
- SD33-233 for Bee Gees
- 2425020 for John Mayall
- ARD 103 for The Undertones

## What to expect when you buy a used LP or 12-inch online

You cannot hold the copy before you order, so the listing has to do that work. Open the record page. Read the grade as vinyl then sleeve. Check the catalogue number against the photographs. Look at the sleeve corners, the spine, and the labels. The photograph on a record page is of the copy you will receive.

A used LP or 12-inch single can show light sleeve wear even at EX/EX. VG+ vinyl can still have a faint tick between tracks. VG vinyl will have surface noise you can hear when the music drops. A G+ sleeve will show more wear than a VG sleeve, even when the disc is stronger. If a copy arrives below the described grade, say so and it will be put right. The 60-day window is on the [Returns](/returns) page.

These are one-off copies. When a listing ends, the record leaves the shelf and the page comes down. Ordering one grade does not hold another copy of the same title.

Later cuts reused older artwork, so the label number should agree with the listing. Where a year surprises you, as with the 2025 Peter Green LP, the number and the photos are still the identification.

## Playback and care once the record is home

Every copy is cleaned on a Pro-Ject VC-S3 before it is sent. After delivery:

- Keep the stylus clean, and replace it when it is worn.
- Use your cartridge maker's tracking weight.
- Hold the LP or 12-inch by the edge and the label.
- Store discs upright, away from heat and sun.
- Return the disc to an inner sleeve before it goes back in the jacket.

A little noise between songs is normal at VG+ and VG. A dry stylus imitates a poor cut. The Mayall sleeve, and the Undertones sleeve, need the long look.

## Buying from Mansfield

There is no walk-in shop. Records are packed in Mansfield, Nottinghamshire, posted tracked across the UK and worldwide, or collected in Mansfield by appointment. Dispatch is within one working day. Postage options are on the [Shipping](/shipping) page. A question about one copy goes to the [Contact](/contact) page. More is on [about Stratosfear Records](/about), and buyers' notes are on the [Feedback](/feedback) page.

If you wanted a crate by genre, the rock guide is [rock vinyl records UK](/blog/rock-vinyl-records-uk/), the soul guide is [soul vinyl records UK](/blog/soul-vinyl-records-uk/), and the jazz guide is [jazz vinyl records UK](/blog/jazz-vinyl-records-uk/). The folk guide is [folk vinyl records UK](/blog/folk-vinyl-records-uk/), and the electronic guide is [electronic vinyl for sale: Tangerine Dream, Kraftwerk and Göttsching](/blog/electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching/). Other guides are on the [blog](/blog). [Shop the records](/shop).
`,ln=`# About Stratosfear Records

Stratosfear Records is the night-sky shopfront for the same used vinyl Chris Faulkes sells as Whole Lotta Vinyl. The shelves here are his active eBay listings, from £9.95 up. There is no walk-in store.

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
`,cn=`# Blog

Short buyer guides to the used records on the Stratosfear shelves: what is in the crate, what to check before you buy, and how to look after a record once it arrives. Posts only name records that were on the eBay active list on the date the post gives, and link to each record's page in the shop.

## Used vinyl grading guide UK

[used vinyl grading guide UK: sleeve grades, vinyl grades and listing titles](/blog/used-vinyl-grading-guide-uk)

Used LPs and a 12-inch single from the 22 December 2026 eBay list, showing EX/EX, EX/VG+, VG+/VG+, VG+/VG, VG/VG, VG/G+ and VG+/G+, with the grade and catalogue number of each copy.

## Rock vinyl records UK

[rock vinyl records UK: grades, pressings and the copies on the shelf](/blog/rock-vinyl-records-uk)

Used rock LPs and 12-inch singles from the 21 December 2026 eBay list: Kiss, Uriah Heep, The Sensational Alex Harvey Band, Demon, Gary Moore, John Mayall, Peter Green, Argent, Paul Kantner, The Undertones, Transvision Vamp, Blood Circus, Voodoo X, Coast, Buddy Holly & The Crickets and Jerry Lee Lewis, with the grade and catalogue number of each copy.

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
`,dn=`# Contact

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
`,hn=`# Also on eBay

The records on Stratosfear are the same used copies listed in the eBay shop, and the same stock the sister shop sells at [wholelottavinyl.com](https://www.wholelottavinyl.com/). Prices here are the eBay prices. If you would rather buy on eBay itself, the shop is here:

[ebay.co.uk/str/wholelottavinyl](https://www.ebay.co.uk/str/wholelottavinyl)

Feedback for eBay sales is on the [eBay feedback profile for wholelottavinyl](https://www.ebay.co.uk/fdbk/feedback_profile/wholelottavinyl).

The shop started as an eBay seller and is still there. More than 21,000 records have been shipped through that eBay shop. That figure is eBay shipments, not a separate score.

Buying here or on eBay is buying from the same person, Chris Faulkes, packing records in Mansfield. Every listing is Buy It Now. Postage matches the eBay rates on the [Shipping](/shipping) page.
`,un=`# Feedback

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
`,pn=`# Privacy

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
`,gn=`# Checkout cancelled

No payment was taken. Your basket is still here, and the eBay prices are unchanged.
`,yn=`# Payment received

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
`,bn=`# Shop

Used vinyl from the live eBay stock of the same seller as [Whole Lotta Vinyl](https://www.wholelottavinyl.com/). Every copy is a real listing, priced as it is on eBay, from £9.95 upwards. Photos, where shown, come from that listing's own eBay page.

Swipe through the records, or open the sky to search by constellation, artist or title. Sort by popular (eBay watchers), newest in, artist A–Z, best grade, or price. Genre filters are open to every record, including genres guessed from the artist and title.

Every copy is Buy It Now at the eBay price. Add it to the basket and checkout here, or buy the same listing on eBay. Stripe takes the card payment. Postage is chosen in the basket.

The records are used copies, visually graded, packed in Mansfield. There is no walk-in shop. Postage is the eBay postage, on the [Shipping](/shipping) page.

## Questions

### What records does the shop sell?

The shop lists used vinyl from the live eBay stock of the same seller: LPs, 12 inch singles and a small number of other formats, each a real listing priced as it is on eBay.

### What is the lowest price?

Every copy on this shop is listed from £9.95 upwards, matching the eBay Buy It Now price.

### Can I buy here or on eBay?

Yes. Add a record to the basket and checkout here, or buy the same listing on eBay. Postage is chosen in the basket and matches the eBay rates.
`,wn=`# Terms of sale

These terms are for Stratosfear Records, the shopfront at this website. The seller is Chris Faulkes t/a WholelottaVinyl, 33 Lichfield Lane, Mansfield, Nottinghamshire, NG18 4RB, United Kingdom. Email [chris@wholelottavinyl.co.uk](mailto:chris@wholelottavinyl.co.uk) or call [07517 214483](tel:+447517214483).

## What you are buying

The shelves are the seller’s active eBay listings at £9.95 or more. The price on a card is the Buy It Now price from eBay. It is not a bid, and it is not a price taken from another website. Checkout on this site charges that price. Stripe takes the card payment. You can still buy the same copy on its eBay listing, and then eBay’s checkout is the contract for that payment.

## Postage and dispatch

Postage is the eBay postage only. The rates are listed on the [Shipping](/shipping) page: UK tracked options, international tracked post, and free collection in Mansfield by appointment. We dispatch within one working day. Collection hours are Monday to Friday, 10:00 to 20:00, by appointment. There is no walk-in shop.

## Returns

You may return a record within 60 days of delivery. We send a prepaid UK label. Change-of-mind returns must come back in the same condition, and the original postage is not refunded. Faulty, damaged or not-as-described records are put right, and return postage for those is covered.

You also have the statutory 14-day right to cancel. We refund within 14 days of receiving the goods back, or of proof that you have sent them. The 60-day window is in addition to that right and does not affect your statutory rights. Details are on the [Returns](/returns) page.

## Records and grades

Records are used copies, graded to the Goldmine standard and cleaned before they are sent. The grade on the listing is the grade you should expect. Photographs, where shown, come from that listing’s own eBay page.

## Law

These terms are governed by the law of England and Wales. Nothing in them limits rights you cannot lawfully waive.
`,vn=[{slug:"used-vinyl-grading-guide-uk",title:"used vinyl grading guide UK",headline:"used vinyl grading guide UK: sleeve grades, vinyl grades and listing titles",description:"used vinyl grading guide UK: how sleeve and vinyl grades work on used LPs and 12-inch singles, from EX/EX to VG/G+, packed in Mansfield.",datePublished:"2026-12-24",file:"post-6.md"},{slug:"rock-vinyl-records-uk",title:"rock vinyl records UK",headline:"rock vinyl records UK: grades, pressings and the copies on the shelf",description:"rock vinyl records UK: used pressings from the Stratosfear crate, from Kiss and Uriah Heep to The Undertones, graded and packed in Mansfield.",datePublished:"2026-12-22",file:"post-5.md"},{slug:"folk-vinyl-records-uk",title:"folk vinyl records UK",headline:"folk vinyl records UK: grades, pressings and the copies on the shelf",description:"folk vinyl records UK: used pressings from the Stratosfear crate, from Martin Carthy and Alan Stivell to The Byrds, graded and packed in Mansfield.",datePublished:"2026-12-20",file:"post-4.md"},{slug:"jazz-vinyl-records-uk",title:"jazz vinyl records UK: pressings, grading and what is on the shelves",headline:"jazz vinyl records UK: pressings, grading and what is on the shelves",description:"jazz vinyl records UK: used pressings from the Stratosfear crate, from Thelonious Monk and Nina Simone to Ella Fitzgerald, graded and packed in Mansfield.",datePublished:"2026-12-18",file:"post-3.md"},{slug:"soul-vinyl-records-uk",title:"Soul Vinyl Records UK | Motown & Stax LPs",headline:"Soul Vinyl Records UK: Motown, Stax And Curtis Mayfield LPs From The Stratosfear Crate",description:"Soul vinyl records UK: used Motown and Stax LPs from the Stratosfear crate, from The Temptations to Curtis Mayfield, graded and packed in Mansfield.",datePublished:"2026-12-16",file:"post-2.md"},{slug:"electronic-vinyl-east-midlands-tangerine-dream-kraftwerk-gottsching",title:"Electronic Vinyl UK | Tangerine Dream & Kraftwerk",headline:"Electronic Vinyl For Sale In The East Midlands: A Buyer's Guide To Tangerine Dream, Kraftwerk And Göttsching (From Mansfield)",description:"Used electronic vinyl from Mansfield: Tangerine Dream, Kraftwerk and Göttsching, checked on the eBay list, posted across the East Midlands.",datePublished:"2026-12-01",file:"post-1.md"}];function K(e,n){const a=pe[e];if(!a)throw new Error(e);return{id:e,title:a.title,description:a.description,path:a.path,body:n}}const kn=[K("shop",bn),K("about",ln),K("contact",dn),K("feedback",un),K("shipping",fn),K("blog",cn),K("ebay",hn),K("terms",wn),K("privacy",pn),K("returns",mn),K("checkout-success",yn),K("checkout-cancel",gn)],Ge=Object.assign({"./copy/post-1.md":tn,"./copy/post-2.md":nn,"./copy/post-3.md":an,"./copy/post-4.md":on,"./copy/post-5.md":rn,"./copy/post-6.md":sn});function xn(e){const n=Ge[`./copy/${e}`]??Ge[`./copy/${e}?raw`];if(typeof n!="string")throw new Error(`Missing markdown for ${e}. Found: ${Object.keys(Ge).join(", ")}`);return n}const dt=vn.map(e=>({slug:e.slug,title:e.title,description:e.description,body:xn(e.file)}));function Tn(){return[...dt]}function ht(e){return dt.find(n=>n.slug===e)}function Sn(e){return kn.find(n=>n.id===e)}function Gn(e){return e.replace(/[&<>"']/g,n=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[n]??n)}function te(e,n){return Gn(e).replace(/\[([^\]]+)\]\(([^)]+)\)/g,(o,r,i)=>{const l=i.startsWith("/")?`${n}${i.replace(/^\//,"").replace(/\/$/,"")}/`:i,u=/^https?:/i.test(l)?' target="_blank" rel="noreferrer"':"";return`<a href="${l}"${u}>${r}</a>`}).replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>").replace(/(^|[^*])\*([^*]+)\*/g,"$1<em>$2</em>")}function ut(e,n="/"){const a=n.endsWith("/")?n:`${n}/`,o=e.replace(/\r\n/g,`
`).split(`
`),r=[];let i=0;const l=[];function c(){l.length&&(r.push(`<p>${te(l.join(" "),a)}</p>`),l.length=0)}for(;i<o.length;){const u=o[i]??"";if(!u.trim()||u.trim()==="<!--"||u.trim().startsWith("<!--")){if(c(),u.trim().startsWith("<!--"))for(;i<o.length&&!o[i]?.includes("-->");)i+=1;i+=1;continue}const b=/^(#{1,3})\s+(.+)$/.exec(u);if(b){c();const y=b[1]?.length??1;r.push(`<h${y}>${te(b[2]??"",a)}</h${y}>`),i+=1;continue}if(u.startsWith("> ")){c();const y=[];for(;i<o.length&&(o[i]?.startsWith("> ")||o[i]?.trim()===">");)y.push((o[i]??"").replace(/^>\s?/,"")),i+=1;r.push(`<blockquote>${te(y.join(" "),a)}</blockquote>`);continue}if(/^\|/.test(u)&&/^\|/.test(o[i+1]??"")){c();const y=[];for(;i<o.length&&/^\|/.test(o[i]??"");){const G=(o[i]??"").split("|").slice(1,-1).map(h=>h.trim());G.every(h=>/^:?-+:?$/.test(h))||y.push(G),i+=1}const k=y[0]??[],S=y.slice(1);r.push(`<table><thead><tr>${k.map(G=>`<th>${te(G,a)}</th>`).join("")}</tr></thead><tbody>${S.map(G=>`<tr>${G.map(h=>`<td>${te(h,a)}</td>`).join("")}</tr>`).join("")}</tbody></table>`);continue}if(/^[-*] /.test(u)){c();const y=[];for(;i<o.length&&/^[-*] /.test(o[i]??"");)y.push(`<li>${te((o[i]??"").replace(/^[-*] /,""),a)}</li>`),i+=1;r.push(`<ul>${y.join("")}</ul>`);continue}l.push(u.trim()),i+=1}return c(),r.join(`
`)}function pt(e,n){document.title=e;const a=document.querySelector('meta[name="description"]');a&&a.setAttribute("content",n)}function Pn({id:e}){const n=Sn(e);return d.useEffect(()=>{n&&pt(n.title,n.description)},[n]),n?t.jsxs("main",{className:"prose-page",id:"content",children:[t.jsx("article",{className:"prose",dangerouslySetInnerHTML:{__html:ut(n.body)}}),e==="contact"?t.jsx(Vn,{}):null,e==="blog"&&Tn().length===0?t.jsx("p",{className:"note",children:"No posts are published yet."}):null,t.jsx(fe,{})]}):null}function Nn({slug:e}){const n=ht(e)??null,a=!n;return d.useEffect(()=>{pt(n?`${n.title} | Stratosfear Records`:"Not published | Stratosfear Records",n?.description??"");let o=document.querySelector('meta[name="robots"]');o||(o=document.createElement("meta"),o.setAttribute("name","robots"),document.head.append(o)),o.setAttribute("content",a?"noindex":"index")},[a,n]),t.jsxs("main",{className:"prose-page",id:"content",children:[a?t.jsxs("article",{className:"prose",children:[t.jsx("h1",{children:"Not published"}),t.jsx("p",{children:"This note is still a draft."})]}):t.jsx("article",{className:"prose",dangerouslySetInnerHTML:{__html:ut(n.body)}}),t.jsx(fe,{})]})}function Vn(){const[e,n]=d.useState(!1);function a(o){o.preventDefault();const r=new FormData(o.currentTarget),i=String(r.get("name")||""),l=String(r.get("email")||""),c=String(r.get("message")||""),u=`Name: ${i}
Email: ${l}

${c}`;window.location.href=`mailto:chris@wholelottavinyl.co.uk?subject=${encodeURIComponent("Stratosfear Records")}&body=${encodeURIComponent(u)}`,n(!0)}return t.jsxs("form",{className:"contact-form",onSubmit:a,children:[t.jsxs("label",{children:["Name",t.jsx("input",{name:"name",required:!0,autoComplete:"name"})]}),t.jsxs("label",{children:["Email",t.jsx("input",{name:"email",type:"email",required:!0,autoComplete:"email"})]}),t.jsxs("label",{children:["Message",t.jsx("textarea",{name:"message",required:!0,rows:5})]}),t.jsx("button",{type:"submit",className:"btn-primary",children:"Email Chris"}),e?t.jsx("p",{className:"note",children:"Your email app should open with the message."}):null]})}function Ln({deck:e,index:n,genre:a,band:o,sort:r,onGenre:i,onBand:l,onSort:c,onIndex:u,onOpen:b,suspended:y=!1}){const{ready:k}=Me(),S=nt(),[G,h]=d.useState(!1),[w,T]=d.useState(0),[V,C]=d.useState(!1),[j,f]=d.useState(""),L=d.useRef({id:-1,x:0,y:0,dx:0,dy:0,axis:"none",suppress:!1}),D=d.useRef(!1),U=d.useRef(e),_=d.useRef(n),Z=d.useRef(y),oe=d.useRef(u),le=d.useRef(b);U.current=e,_.current=n,Z.current=y,oe.current=u,le.current=b;const x=e[n],F=Zt(e,n).join("|");d.useEffect(()=>(document.body.classList.add("is-locked"),()=>document.body.classList.remove("is-locked")),[]),d.useEffect(()=>{if(F)for(const g of F.split("|")){const v=new Image;v.decoding="async",v.src=g}},[F]),d.useEffect(()=>{T(0),C(!1)},[a,o,r]),d.useEffect(()=>{function g(v){if(Z.current)return;const M=v.key,I=M==="ArrowLeft"||M==="Left",W=M==="ArrowRight"||M==="Right";if(!I&&!W&&M!=="Enter")return;const B=document.activeElement?.tagName;B==="INPUT"||B==="TEXTAREA"||B==="SELECT"||M==="Enter"&&(B==="BUTTON"||B==="A")||U.current[_.current]&&(I||W?(v.preventDefault(),v.stopPropagation(),p(I?"prev":"next")):M==="Enter"&&(v.preventDefault(),le.current(U.current[_.current].id)))}return window.addEventListener("keydown",g,!0),()=>window.removeEventListener("keydown",g,!0)});function p(g){const v=U.current.length,M=_.current;if(!ue(M,v,g)||D.current)return;const I=ct(M,v,g),W=U.current[I];D.current=!0;const B=()=>{oe.current(I),T(0),C(!0),W&&f(`${W.artist}. ${W.title}. ${Ve(I,v)}`),window.requestAnimationFrame(()=>{C(!1),D.current=!1})};if(qe()){B();return}C(!1),T(g==="next"?-132:132),window.setTimeout(B,150)}function ee(g){y||D.current||g.button!==0||g.target.closest("button")||(L.current={id:g.pointerId,x:g.clientX,y:g.clientY,dx:0,dy:0,axis:"none",suppress:!1})}function be(g){const v=L.current;if(v.id!==g.pointerId)return;v.dx=g.clientX-v.x,v.dy=g.clientY-v.y;const M=it(v.dx,v.dy,v.axis);M!==v.axis&&(v.axis=M,M==="x"&&g.currentTarget.setPointerCapture(g.pointerId)),v.axis==="x"&&(C(!0),T(Math.max(-96,Math.min(96,v.dx))))}function ce(g){const v=L.current;if(v.id!==g.pointerId)return;const M=g.currentTarget.offsetWidth||320,I=Math.min(110,Math.max(64,M*.22)),W=v.axis,B=lt(v.dx,v.dy,I);if(v.id=-1,v.suppress=W!=="none",W==="x"&&(B==="next"||B==="prev")&&ue(_.current,U.current.length,B)){p(B);return}C(!1),T(0)}function re(){if(L.current.suppress){L.current.suppress=!1;return}x&&b(x.id)}const A=Q.find(g=>g.id===o)?.label??"Any",R=x?S.ids.includes(x.id):!1;return t.jsxs("main",{className:"swipe",id:"content",tabIndex:-1,"aria-labelledby":"swipe-title",children:[t.jsxs("div",{className:"swipe-bay",children:[t.jsx("h1",{id:"swipe-title",className:"sr-only",children:"Stratosfear Records shop"}),t.jsx("button",{type:"button",className:"hud-btn explore-sky",onClick:()=>E("/sky"),children:"Explore the sky"}),t.jsxs("div",{className:"crate-tools",children:[t.jsxs("button",{type:"button",className:"hud-btn filters-launch",onClick:()=>h(!0),children:["Filters",a!=="any"||o!=="any"?t.jsx("span",{className:"crate-dot","aria-hidden":"true"}):null]}),t.jsxs("label",{className:"swipe-sort",children:[t.jsx("span",{className:"sr-only",children:"Sort"}),t.jsx("select",{value:r,onChange:g=>c(g.target.value),children:me.map(g=>t.jsx("option",{value:g.id,children:g.label},g.id))})]})]}),!k&&e.length===0?t.jsx("p",{className:"crate-count",children:"Opening the shelves…"}):null,k&&e.length===0?t.jsxs("div",{className:"end-card",children:[t.jsx("h3",{children:"Nothing in that band"}),t.jsx("p",{className:"note",children:"Nothing in stock matches that genre and price. Widen the filters."}),t.jsxs("div",{className:"actions",children:[t.jsx("button",{type:"button",className:"quiet",onClick:()=>h(!0),children:"Filters"}),t.jsx("button",{type:"button",className:"quiet",onClick:()=>E("/cargo"),children:"View basket"})]})]}):null,x?t.jsxs("div",{className:"crate-live",children:[t.jsxs("p",{className:"crate-count","aria-live":"polite",children:[Ve(n,e.length),a!=="any"||o!=="any"?t.jsxs("span",{className:"crate-filter-note",children:[" ","· ",Y(a)," · ",A]}):null]}),t.jsxs("div",{className:"crate-stage",children:[t.jsx("button",{type:"button",className:"crate-arrow is-prev","aria-label":"Previous record",disabled:!ue(n,e.length,"prev"),onClick:()=>p("prev"),children:t.jsx("span",{"aria-hidden":"true",children:"‹"})}),t.jsxs("article",{className:"crate-card","aria-label":`${x.artist}, ${x.title}. ${Y(x.genre)}. ${x.format}. ${x.grade}. ${ae(x)}.${R?" In the basket.":""}`,style:{transform:`translate3d(${w}px, 0, 0)`,transition:V?"none":"transform 160ms var(--ease)"},children:[t.jsx("div",{className:"crate-sleeve",onPointerDown:ee,onPointerMove:be,onPointerUp:ce,onPointerCancel:ce,onClick:re,children:t.jsx(ge,{id:x.id,photo:x.photos[0],eager:!0,sizes:"(max-width: 760px) 88vw, 420px",alt:`${x.artist} — ${x.title}`})}),t.jsxs("div",{className:"crate-band",children:[t.jsx("p",{className:"artist",children:x.artist}),t.jsx("h3",{children:x.title}),t.jsxs("p",{className:"meta",children:[t.jsxs("span",{children:[Y(x.genre)," · ",x.format," · ",x.grade]}),t.jsxs("span",{className:"price",children:[ae(x),x.listingType==="auction"?" · Auction":""]})]}),R?t.jsx("p",{className:"crate-held",children:"In the basket"}):null]})]}),t.jsx("button",{type:"button",className:"crate-arrow is-next","aria-label":"Next record",disabled:!ue(n,e.length,"next"),onClick:()=>p("next"),children:t.jsx("span",{"aria-hidden":"true",children:"›"})})]}),t.jsxs("div",{className:"crate-actions",children:[t.jsx("button",{type:"button",className:R?"btn-primary crate-add is-held":"btn-primary crate-add","aria-pressed":R,onClick:()=>{R?E("/cargo"):S.add(x.id)},children:R?"In the basket":"Add to basket"}),t.jsx("button",{type:"button",className:"hud-btn crate-details",onClick:()=>b(x.id),children:"Details"})]}),t.jsx("p",{className:"sr-only","aria-live":"polite",children:j})]}):null,t.jsx(fe,{})]}),G?t.jsxs("div",{className:"filter-sheet",children:[t.jsx("button",{type:"button",className:"nav-back","aria-label":"Close filters",onClick:()=>h(!1)}),t.jsxs("div",{className:"filter-panel",role:"dialog","aria-modal":"true","aria-label":"Filters",children:[t.jsxs("div",{className:"swipe-filters",children:[t.jsxs("fieldset",{className:"field",children:[t.jsx("legend",{children:"Genre"}),t.jsxs("div",{className:"chips",children:[t.jsx("button",{type:"button",className:"chip","aria-pressed":a==="any",onClick:()=>i("any"),children:"Any"}),Le.map(g=>t.jsx("button",{type:"button",className:"chip","aria-pressed":a===g,onClick:()=>i(g),children:Y(g)},g))]})]}),t.jsxs("fieldset",{className:"field",children:[t.jsx("legend",{children:"Price"}),t.jsx("div",{className:"chips",children:Q.map(g=>t.jsx("button",{type:"button",className:"chip","aria-pressed":o===g.id,onClick:()=>l(g.id),children:g.label},g.id))})]}),t.jsxs("label",{className:"swipe-sort",children:[t.jsx("span",{className:"sr-only",children:"Sort"}),t.jsx("select",{value:r,onChange:g=>c(g.target.value),children:me.map(g=>t.jsx("option",{value:g.id,children:g.label},g.id))})]})]}),t.jsx("button",{type:"button",className:"btn-primary",onClick:()=>h(!1),children:"Show records"})]})]}):null]})}const _e="/img/logo-128.webp";function Cn(e,n,a){const o=a?"the record vault":"the sky";if(e==="all"&&n==="any")return a?"The shelves of the vault":"Drifting the whole sky";const r=e==="all"?"every constellation":`the ${Y(e)} constellation`,i=n==="any"?"":` · ${Q.find(l=>l.id===n)?.label??""}`;return`Entering ${r}${i} · ${o}`}function Mn({route:e}){const{products:n,ready:a}=Me(),o=nt(),[r,i]=d.useState(!1),[l,c]=d.useState(!1),[u,b]=d.useState(!1),[y,k]=d.useState({id:"",index:0}),[S,G]=d.useState("any"),[h,w]=d.useState("any"),[T,V]=d.useState("popular"),[C,j]=d.useState(0),f=Ot(location.hash,location.search),L=f.layout==="list",D=e.name==="record"?e.id:null,U=e.name==="cargo",_=e.name==="swipe",Z=e.name==="page"?e.page:null,oe=e.name==="post"?e.slug:null,le=Z||(_?"shop":""),x=d.useRef("swipe"),F=d.useRef("sky");e.name==="swipe"&&(x.current="swipe"),(e.name==="home"||e.name==="browse")&&(x.current="sky");const p=n.find(s=>s.id===D)??null,ee=p&&y.id===p.id?Math.min(y.index,Math.max(p.photos.length-1,0)):0,be=d.useMemo(()=>[...new Set(n.map(s=>s.format))].sort(),[n]),ce=d.useMemo(()=>[...new Set(n.map(s=>s.grade))].sort(),[n]),re=d.useMemo(()=>Qe(n,{genre:f.genre,band:f.band,q:f.q,format:f.format,grade:f.grade,sort:f.sort}),[n,f.genre,f.band,f.q,f.format,f.grade,f.sort]),A=Vt(re,f.page),R=d.useMemo(()=>Qt(n,{genre:S,band:h,sort:T}),[n,S,h,T]),g=!!p&&F.current==="crate",v=_||g,M=g?R:re,I=p?M.findIndex(s=>s.id===p.id):-1;d.useEffect(()=>{if(R.length===0){C!==0&&j(0);return}C>R.length-1&&j(R.length-1)},[R.length,C]),d.useEffect(()=>{const s=window.setTimeout(()=>i(!0),40);return()=>window.clearTimeout(s)},[]),d.useEffect(()=>{if(!p&&!U)return;const s=window.scrollY;return document.body.classList.add("sheet-open"),document.body.style.top=`-${s}px`,()=>{document.body.classList.remove("sheet-open"),document.body.style.top="",window.scrollTo(0,s)}},[p,U]);const W=d.useRef(q);W.current=q;const B=d.useRef(()=>{}),se=d.useRef({y:0,top:0,id:-1}),we=d.useRef({id:-1,x:0,y:0,dx:0,dy:0,axis:"none"});d.useEffect(()=>{if(!p&&!U)return;const s=document.activeElement instanceof HTMLElement?document.activeElement:null,m=document.querySelector(".drawer");m?.contains(document.activeElement)||m?.querySelector(".drawer-close")?.focus();const P=N=>{if(N.key==="Escape"){N.preventDefault(),W.current();return}if((N.key==="ArrowLeft"||N.key==="ArrowRight")&&p){const ie=document.activeElement?.tagName;if(ie==="INPUT"||ie==="TEXTAREA"||ie==="SELECT")return;N.preventDefault(),B.current(N.key==="ArrowRight"?"next":"prev");return}if(N.key!=="Tab"||!m)return;const z=[...m.querySelectorAll("button, a, input, select, textarea")].filter(ie=>!ie.hasAttribute("disabled")),X=z[0],J=z[z.length-1];!X||!J||(N.shiftKey&&document.activeElement===X?(N.preventDefault(),J.focus()):!N.shiftKey&&document.activeElement===J&&(N.preventDefault(),X.focus()))};return window.addEventListener("keydown",P),()=>{window.removeEventListener("keydown",P),document.querySelector(".drawer")||s?.focus()}},[p,U]);function yt(s){s.target.closest("button, a")||(Be(s),s.button===0&&(we.current={id:s.pointerId,x:s.clientX,y:s.clientY,dx:0,dy:0,axis:"none"}))}function mt(s){const m=we.current;if(m.id!==s.pointerId)return;m.dx=s.clientX-m.x,m.dy=s.clientY-m.y;const P=it(m.dx,m.dy,m.axis);P!==m.axis&&(m.axis=P,P==="x"&&s.currentTarget.setPointerCapture(s.pointerId))}function je(s){const m=we.current;if(m.id!==s.pointerId){ve(s);return}const P=m.axis,N=m.dx,z=m.dy;if(m.id=-1,P==="x"){const X=Math.min(110,Math.max(64,s.currentTarget.offsetWidth*.18)),J=lt(N,z,X);(J==="next"||J==="prev")&&B.current(J);return}ve(s)}function Be(s){s.pointerType!=="mouse"&&(se.current={y:s.clientY,top:s.currentTarget.scrollTop,id:s.pointerId})}function ve(s){if(se.current.id!==s.pointerId)return;const m=s.clientY-se.current.y,P=se.current.top;se.current.id=-1,P<=0&&m>78&&q()}d.useEffect(()=>{const s=e.name==="page"?pe[e.page]:e.name==="swipe"&&location.pathname.includes("/shop")?pe.shop:e.name==="swipe"?pe.home:void 0,m=e.name==="post"?ht(e.slug):void 0,P=e.name==="record"&&p?`${p.artist} — ${p.title}. ${p.format||"Vinyl"}, grade ${p.grade}, ${ae(p)}. Used vinyl packed in Mansfield.`:"";document.title=s?s.title:m?`${m.title} | Stratosfear Records`:e.name==="record"&&p?`${p.artist} — ${p.title} | Stratosfear Records`:e.name==="cargo"?"Cargo hold — Stratosfear Records":e.name==="post"?"Not published | Stratosfear Records":L?"The vault — Stratosfear Records":"Stratosfear Records";const N=s?.description||m?.description||P;N&&document.querySelector('meta[name="description"]')?.setAttribute("content",N)},[e,L,p]);function $(s,m=!1){const P=s.layout??(L?"list":"sky"),N=e.name==="record"?`/record/${D}`:P==="list"?"/browse":"/sky",z=m?s.page??f.page:1;E(H(N,f,{...s,page:z,layout:P}))}function ft(s){F.current="sky",E(H(`/record/${encodeURIComponent(s)}`,f,{layout:L?"list":"sky"}))}function ke(s){if(!p)return;const m=F.current==="crate"?R:re,P=en(m.map(X=>X.id),p.id,s);if(!P)return;const N=m.findIndex(X=>X.id===P);if(F.current==="crate"){N>=0&&j(N),E(H(`/record/${encodeURIComponent(P)}`,f,{layout:"sky"}));return}const z=Math.floor(Math.max(N,0)/Ye)+1;E(H(`/record/${encodeURIComponent(P)}`,f,{page:z,layout:L?"list":"sky"}))}B.current=ke;function q(){if(x.current==="swipe"){E("/swipe");return}E(H(f.layout==="list"?"/browse":"/sky",f,{layout:f.layout}))}return t.jsxs("div",{className:`${r?"vault is-here":"vault is-arriving"}${L?" is-list":""}`,children:[t.jsx("a",{className:"skip-link",href:"#content",children:"Skip to content"}),t.jsxs("div",{className:"phone-bar",children:[t.jsx("button",{type:"button",className:"menu-btn","aria-label":"Menu","aria-expanded":u,onClick:()=>b(s=>!s),children:t.jsx("img",{src:_e,alt:"",width:28,height:28})}),t.jsxs("button",{type:"button",className:l?"hud-btn sound-btn is-on":"hud-btn sound-btn","aria-pressed":l,"aria-label":l?"Ambient on":"Ambient off",onClick:()=>c(qt()),children:[t.jsx("span",{className:"waves","aria-hidden":"true",children:"♪"}),t.jsx("span",{className:"btn-label",children:l?"Ambient on":"Ambient off"})]}),t.jsxs("button",{type:"button",className:"hud-btn cargo-btn","aria-label":`Basket, ${o.ids.length}`,onClick:()=>E("/cargo"),children:[t.jsx("span",{className:"btn-label",children:"Basket"})," ",t.jsx("span",{className:"count",children:o.ids.length})]})]}),t.jsx(Xt,{current:le,menuOpen:u,onClose:()=>b(!1)}),Z?t.jsx(Pn,{id:Z}):oe?t.jsx(Nn,{slug:oe}):v?t.jsx(Ln,{deck:R,index:R.length===0?0:Math.min(C,R.length-1),genre:S,band:h,sort:T,onGenre:s=>{G(s),j(0)},onBand:s=>{w(s),j(0)},onSort:s=>{V(s),j(0)},onIndex:j,onOpen:s=>{F.current="crate",E(H(`/record/${encodeURIComponent(s)}`,f,{layout:"sky"}))},suspended:!!p}):t.jsxs("main",{id:"content",tabIndex:-1,children:[t.jsx("header",{className:"topbar",children:t.jsx("img",{className:"logo-mark",src:_e,alt:"Stratosfear Records",width:72,height:72})}),t.jsx("h1",{className:"sr-only",children:"Stratosfear Records"}),t.jsxs("div",{className:"tools",children:[t.jsxs("label",{className:"search-wrap",children:[t.jsx("span",{className:"sr-only",children:"Search artist or title"}),t.jsx("input",{type:"search",placeholder:"Search artist or title",value:f.q,onChange:s=>$({q:s.target.value})})]}),t.jsx("button",{type:"button",className:"hud-btn","aria-pressed":L,onClick:()=>{L&&e.name!=="record"?E(H("/",f,{layout:"sky"})):E(H("/browse",f,{layout:"list"}))},children:L?"Browse as sky":"Browse as list"}),t.jsx("button",{type:"button",className:"hud-btn",onClick:()=>E("/swipe"),children:"Back to the crate"})]}),t.jsxs("nav",{className:"constellations","aria-label":"Genre constellations",children:[t.jsx("button",{type:"button",className:f.genre==="all"?"is-active":"",onClick:()=>$({genre:"all"}),children:"All skies"}),Le.map(s=>t.jsxs("span",{className:"constellation-bit",children:[t.jsx("span",{className:"star-dot","aria-hidden":"true"}),t.jsx("button",{type:"button",className:f.genre===s?"is-active":"",onClick:()=>$({genre:s}),children:Y(s)})]},s))]}),t.jsx("nav",{className:"constellations price-hud","aria-label":"Price band",children:Q.map((s,m)=>t.jsxs("span",{className:"constellation-bit",children:[m>0?t.jsx("span",{className:"star-dot","aria-hidden":"true"}):null,t.jsx("button",{type:"button",className:f.band===s.id?"is-active":"",onClick:()=>$({band:s.id}),children:s.label})]},s.id))}),t.jsxs("div",{className:"shelf-tools",children:[t.jsxs("label",{children:[t.jsx("span",{className:"sr-only",children:"Format"}),t.jsxs("select",{value:f.format,onChange:s=>$({format:s.target.value}),children:[t.jsx("option",{value:"any",children:"Any format"}),be.map(s=>t.jsx("option",{value:s,children:s},s))]})]}),t.jsxs("label",{children:[t.jsx("span",{className:"sr-only",children:"Grade"}),t.jsxs("select",{value:f.grade,onChange:s=>$({grade:s.target.value}),children:[t.jsx("option",{value:"any",children:"Any grade"}),ce.map(s=>t.jsx("option",{value:s,children:s},s))]})]}),t.jsxs("label",{children:[t.jsx("span",{className:"sr-only",children:"Sort"}),t.jsx("select",{value:f.sort,onChange:s=>$({sort:Ce(s.target.value)?s.target.value:"popular"}),children:me.map(s=>t.jsx("option",{value:s.id,children:s.label},s.id))})]})]}),t.jsx("p",{className:"sky-label","aria-live":"polite",children:Cn(f.genre,f.band,L)}),a?A.total===0?t.jsx("p",{className:"no-results",children:"No records match that search."}):t.jsxs(t.Fragment,{children:[t.jsxs("p",{className:"result-count",children:[A.start+1,"–",A.start+A.items.length," of ",A.total]}),t.jsx("div",{className:"orbit","aria-label":"Records",children:A.items.map((s,m)=>t.jsxs("button",{type:"button",className:"planet","data-id":s.id,onClick:P=>{P.preventDefault(),P.stopPropagation(),ft(P.currentTarget.dataset.id||s.id)},children:[t.jsx("span",{className:"planet-vis",children:t.jsx(ge,{id:s.id,photo:s.photos[0],eager:m===0,alt:`${s.artist} — ${s.title}`})}),t.jsxs("span",{className:"planet-meta",children:[t.jsx("span",{className:"artist",children:s.artist}),t.jsx("span",{className:"title",children:s.title}),t.jsxs("span",{className:"price",children:[ae(s),s.listingType==="auction"?" · Auction":"",s.status==="sold"?" · Sold":""]})]})]},s.id))}),t.jsxs("nav",{className:"pager","aria-label":"Record pages",children:[t.jsx("button",{type:"button",className:"hud-btn",disabled:A.page<=1,onClick:()=>$({page:A.page-1},!0),children:"Previous"}),t.jsxs("span",{children:["Page ",A.page," of ",A.pages]}),t.jsx("button",{type:"button",className:"hud-btn",disabled:A.page>=A.pages,onClick:()=>$({page:A.page+1},!0),children:"Next"})]})]}):t.jsx("p",{className:"no-results",children:"Opening the shelves…"}),t.jsx(fe,{})]}),p?t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"backdrop","aria-label":"Close panel",onClick:q}),t.jsxs("aside",{className:"drawer",role:"dialog","aria-modal":"true","aria-labelledby":"rp-title",onPointerDown:yt,onPointerMove:mt,onPointerUp:je,onPointerCancel:je,children:[t.jsxs("div",{className:"drawer-bar",children:[I>=0?t.jsx("p",{className:"drawer-count",children:Ve(I,M.length)}):t.jsx("span",{}),t.jsx("button",{type:"button",className:"drawer-close","aria-label":"Close",onClick:q,children:t.jsx("span",{"aria-hidden":"true",children:"×"})})]}),t.jsxs("div",{className:"turntable",children:[t.jsx("button",{type:"button",className:"crate-arrow is-prev","aria-label":"Previous record",disabled:I<=0,onClick:()=>ke("prev"),children:t.jsx("span",{"aria-hidden":"true",children:"‹"})}),t.jsx("div",{className:"tt-platter",children:t.jsx(ge,{id:p.id,photo:p.photos[ee],eager:!0,sizes:"280px",alt:`${p.artist} — ${p.title}, photo ${ee+1}`})}),t.jsx("div",{className:"tt-arm","aria-hidden":"true"}),t.jsx("button",{type:"button",className:"crate-arrow is-next","aria-label":"Next record",disabled:I<0||I>=M.length-1,onClick:()=>ke("next"),children:t.jsx("span",{"aria-hidden":"true",children:"›"})})]}),p.photos.length>1?t.jsx("ul",{className:"rp-photos","aria-label":"Photos of this record",children:p.photos.map((s,m)=>t.jsx("li",{children:t.jsx("button",{type:"button",className:m===ee?"rp-photo is-on":"rp-photo","aria-label":`Photo ${m+1} of ${p.photos.length}`,"aria-pressed":m===ee,onClick:()=>k({id:p.id,index:m}),children:t.jsx("img",{src:Ee(s),alt:"",width:56,height:56,loading:"lazy",decoding:"async"})})},s))}):null,t.jsx("p",{className:"rp-artist",children:p.artist}),t.jsx("h2",{id:"rp-title",children:p.title}),t.jsxs("p",{className:"rp-meta",children:[p.shelfGenre||Y(p.genre)," · ",p.format," · ",p.catalogNumber]}),t.jsx("p",{children:p.grade}),t.jsxs("p",{className:"rp-price",children:[ae(p),p.listingType==="auction"?" · Auction":""]}),t.jsx("p",{children:p.blurb}),p.buyUrl?t.jsx("a",{className:"btn-primary",href:p.buyUrl,target:"_blank",rel:"noreferrer",children:Nt(p.listingType)}):null,p.status==="sold"?t.jsx("button",{type:"button",className:"btn-primary",disabled:!0,children:"Sold"}):o.ids.includes(p.id)?t.jsx("button",{type:"button",className:"btn-primary",onClick:()=>E("/cargo"),children:"In the basket"}):t.jsx("button",{type:"button",className:"btn-primary",onClick:()=>{o.add(p.id)},children:"Add to basket"})]})]}):null,U?t.jsxs(t.Fragment,{children:[t.jsx("button",{type:"button",className:"backdrop","aria-label":"Close panel",onClick:q}),t.jsxs("aside",{className:"drawer",role:"dialog","aria-modal":"true","aria-labelledby":"cargo-title",onPointerDown:Be,onPointerUp:ve,children:[t.jsx("div",{className:"drawer-bar",children:t.jsx("button",{type:"button",className:"drawer-close","aria-label":"Close",onClick:q,children:t.jsx("span",{"aria-hidden":"true",children:"×"})})}),t.jsx("h2",{id:"cargo-title",children:"Basket"}),o.records.length===0?t.jsx("p",{className:"cargo-empty",children:"Your basket is empty. Add a record from the crate, or from its page."}):t.jsx("ul",{className:"cargo-list",children:o.records.map(s=>t.jsxs("li",{children:[t.jsx(ge,{id:s.id,photo:s.photos[0],sizes:"56px",alt:`${s.artist} — ${s.title}`}),t.jsxs("p",{className:"cargo-item-title",children:[t.jsx("strong",{children:s.title}),t.jsx("span",{children:s.artist})]}),t.jsx("p",{className:"cargo-item-price",children:s.status==="sold"?"Sold":ae(s)}),t.jsx("button",{type:"button",className:"hud-btn",onClick:()=>{o.remove(s.id)},children:"Remove"})]},s.id))}),o.records.length>0?t.jsx($t,{records:o.records}):null]})]}):null]})}function En(){const[e,n]=d.useState(()=>Re(location.pathname,location.hash,"/",location.search));return d.useLayoutEffect(()=>{const a=()=>n(Re(location.pathname,location.hash,"/",location.search));a(),window.addEventListener("hashchange",a),window.addEventListener("popstate",a);const o=vt(a);return()=>{window.removeEventListener("hashchange",a),window.removeEventListener("popstate",a),o()}},[]),e}function jn(){const e=En();return t.jsx(jt,{children:t.jsxs(Bt,{children:[t.jsx(Tt,{}),t.jsx(Mn,{route:e})]})})}const gt=document.getElementById("root");if(!gt)throw new Error("Missing root");bt.createRoot(gt).render(t.jsx(d.StrictMode,{children:t.jsx(jn,{})}));document.documentElement.classList.add("boot-done");
