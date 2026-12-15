/* Nawigacja po #hash (widoki), menu mobilne i formularze (kopiują treść i odsyłają na Discord). */
/* nawigacja po #hash */
const views=["glowna","roster","champions","turnieje","porownanie","o-nas","rekrutacja","partnerzy"];
function route(){const h=location.hash.slice(1);const v=views.includes(h)?h:"glowna";if(v==="turnieje"&&TSEL!==null){TSEL=null;renderT()}
 document.querySelectorAll(".view").forEach(e=>e.classList.toggle("on",e.id==="v-"+v));
 document.querySelectorAll("nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+v));
 $("#menu").classList.remove("open");$("#bg").setAttribute("aria-expanded","false");window.scrollTo(0,0)}
addEventListener("hashchange",route);route();
$("#bg").onclick=()=>{const o=$("#menu").classList.toggle("open");$("#bg").setAttribute("aria-expanded",o)};
/* formularze: opublikowana strona nie może wysłać webhooka, więc kopiujemy wiadomość i otwieramy Discord */
document.querySelectorAll("form").forEach(f=>f.addEventListener("submit",async e=>{e.preventDefault();
 const t=[`**${f.dataset.kind}**`,...[...new FormData(f)].map(([k,v])=>`${k}: ${v}`)].join("\n");
 let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(_){}
 const n=f.querySelector(".note");n.hidden=false;
 n.innerHTML=(ok?"Treść zgłoszenia skopiowana. ":"Skopiuj treść zgłoszenia poniżej. ")+`Wklej ją na naszym serwerze: <a href="${DATA.discord}" target="_blank" rel="noopener">discord.gg/MYxRAfrEK</a>.`+(ok?"":`<pre style="white-space:pre-wrap">${esc(t)}</pre>`);}));
