/* Start aplikacji: paint() rysuje listy meczów, odliczanie do następnego meczu, przełączanie gier G1/G2/G3. */
/* Strona główna: turnieje ze statusem "live" + pod każdym jego mecze, które jeszcze nie są "done" (z bazy: matches.status='upcoming') */
function renderHomeT(){const el=$("#homeT");if(!el)return;
 const T=(DATA.tournaments||[]).filter(t=>t.status==="live");
 el.innerHTML=T.length?T.map(t=>{
  const ms=DATA.matches.filter(m=>m.tournament===t.name&&m.status!=="done").sort((a,b)=>new Date(a.date)-new Date(b.date));
  const c=m=>`<div class="card"><b>${esc(m.neutral?m.home:"VFX")} vs ${esc(m.opp)}</b><div class="mut">${fmt(m.date,m.nt)}${!m.nt&&new Date(m.date)<Date.now()?" · Czeka na wynik":""}</div></div>`;
  return `<div class="card ht" style="margin-bottom:18px"><div class="row"><div><div class="role">W trakcie</div><div class="nick" style="font-size:22px">${esc(t.name)}</div><div class="mut">${t.date?fmt(t.date,true):""}${t.format?" · "+esc(t.format):""}</div></div><a class="btn ghost" href="#turnieje">Drabinka i skład →</a></div>`
   +`<h4 class="tt">Następne mecze</h4>`+(ms.length?`<div class="grid g3">${ms.map(c).join("")}</div>`:'<p class="mut">Brak zaplanowanych meczów w tym turnieju.</p>')+`</div>`}).join(""):'<p class="mut">Brak trwających turniejów.</p>'}
function paint(){renderT();renderHomeT();renderK();renderTop();renderCh();
$("#last").innerHTML=done[0]?`Ostatni mecz: <b>VFX ${done[0].us}:${done[0].them} ${esc(done[0].opp)}</b>`:"Ostatni mecz: —";
}paint();
function tick(){const n=upc[0];if(!n){$("#next").textContent="Następny mecz: brak terminu";return}
 let s=Math.max(0,Math.floor((new Date(n.date)-Date.now())/1000));const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);
 $("#next").innerHTML=`Następny: <b>${esc(n.opp)}</b> za ${d}d ${h}h ${m}m ${s%60}s`}
tick();setInterval(tick,1000);
document.addEventListener("click",e=>{const b=e.target.closest(".gbt");if(!b)return;const d=b.closest("details");d.querySelectorAll(".gbt").forEach(x=>x.classList.toggle("on",x===b));d.querySelectorAll(".gp").forEach((x,i)=>x.hidden=i!=b.dataset.g)});
