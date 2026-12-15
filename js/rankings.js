/* Rankingi: najlepsi zawodnicy (strona główna) i zakładka Champions (najczęściej pickowane, banowane, najwyższy win ratio).
   Zawodnicy: DATA.pool[""] (statystyki z bazy). Championy: liczone z DATA.matches (gry z tabelami p/e).
   Bany: opcjonalne pole g.bans = ["Ahri","Zed",...] w grze (wszystkie bany obu drużyn). Bez niego lista banów jest pusta. */
const TOPN=5,CHN=10,MINN=2;
let CHALL={pick:false,ban:false,win:false},TOPL=[];
const nf=(x,d)=>x.toLocaleString(LOC(),{minimumFractionDigits:d||0,maximumFractionDigits:d||0});

/* ===== strona główna: top 5 w KDA, DMG/min, Gold/min ===== */
function renderTop(){const el=$("#homeTop");if(!el)return;
 const L=((DATA.pool||{})[""]||[]).filter(e=>e.st&&e.st.n);
 if(!L.length){el.innerHTML='<p class="mut">Brak danych o zawodnikach.</p>';return}
 TOPL=L;
 const q=L.filter(e=>e.st.n>=MINN),ok=q.length>=TOPN,use=ok?q:L,
 M=[["KDA",e=>(e.st.k+e.st.a)/Math.max(e.st.d,1),2],["DMG/min",e=>e.st.dpm,0],["Gold/min",e=>e.st.gpm,0]];
 el.innerHTML=`<div class="grid g3">`+M.map(([t,f,d])=>{
  const top=use.map(e=>[e,f(e)]).sort((a,b)=>b[1]-a[1]).slice(0,TOPN);
  return `<div class="card"><h4 class="tt" style="margin-top:0">${t}</h4><ol class="top">`
   +top.map(([e,v],i)=>`<li><span class="rk">${i+1}</span><button type="button" class="lk" data-tp="${L.indexOf(e)}">${esc(shown(e))}</button><span class="mut tm">${esc(e.team)}</span><b>${nf(v,d)}</b></li>`).join("")
   +`</ol></div>`}).join("")+`</div>`
  +`<p class="note">${ok?"Ranking z zawodników z min. 2 grami. KDA = (zabójstwa + asysty) / śmierci. Wartości na minutę liczone z całkowitego czasu gier."
   :"Za mało danych na próg 2 gier, więc w rankingu są wszyscy zawodnicy. KDA = (zabójstwa + asysty) / śmierci. Wartości na minutę liczone z całkowitego czasu gier."}</p>`}

/* ===== zakładka Champions ===== */
function champData(){const M=new Map();let games=0;
 const get=c=>{const k=chKey(c);let o=M.get(k);if(!o){o={c,g:0,w:0,b:0};M.set(k,o)}return o};
 DATA.matches.filter(m=>m.status==="done").forEach(m=>(m.games||[]).forEach(g=>{
  if(!g.p&&!g.e)return;games++;
  (g.p||[]).forEach(q=>{const o=get(q[0]);o.g++;if(g.r==="W")o.w++});   /* p = VFX albo lewa drużyna meczu neutralnego */
  (g.e||[]).forEach(q=>{const o=get(q[0]);o.g++;if(g.r!=="W")o.w++});   /* e = rywal: wygrywa, gdy p przegrało */
  (g.bans||[]).forEach(c=>{get(c).b++})}));
 return{games,L:[...M.values()]}}
const byName=(a,b)=>String(CH[chKey(a.c)]?CH[chKey(a.c)][0]:a.c).localeCompare(String(CH[chKey(b.c)]?CH[chKey(b.c)][0]:b.c));
const chTbl=(rows,cols)=>`<div class="tw ct"><table><thead><tr>${cols.map(c=>`<th>${c[0]}</th>`).join("")}</tr></thead><tbody>${rows.map((r,i)=>`<tr>${cols.map(c=>`<td>${c[1](r,i)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
function chSec(id,title,rows,cols,note,empty){const all=CHALL[id],show=all?rows:rows.slice(0,CHN);
 return `<h3 class="disp chh">${title}</h3>`+(rows.length
  ?chTbl(show,cols)+(rows.length>CHN?`<p><button type="button" class="chip" data-chm="${id}">${all?"Pokaż mniej":"Pokaż wszystkie ("+rows.length+")"}</button></p>`:"")+(note?`<p class="mut">${note}</p>`:"")
  :`<p class="mut">${empty}</p>`)}
function renderCh(){if(!$("#chPick"))return;
 const{games,L}=champData(),none="Brak danych o championach.";
 $("#chInfo").innerHTML=games?`<p class="mut">Liczba gier w bazie: <b>${games}</b></p>`:"";
 const rk=(r,i)=>i+1,wl=r=>r.w+"–"+(r.g-r.w),wr=r=>nf(r.w/r.g*100)+"%",C=["Champion",r=>cn(r.c)];
 const pk=L.filter(x=>x.g>0).sort((a,b)=>b.g-a.g||b.w/b.g-a.w/a.g||byName(a,b));
 $("#chPick").innerHTML=chSec("pick","Najczęściej pickowane",pk,[["#",rk],C,["Picki",r=>r.g],["Pick rate",r=>nf(r.g/games*100)+"%"],["W–L",wl],["Win ratio",wr]],"",none);
 const bn=L.filter(x=>x.b>0).sort((a,b)=>b.b-a.b||byName(a,b));
 $("#chBan").innerHTML=chSec("ban","Najczęściej banowane",bn,[["#",rk],C,["Bany",r=>r.b],["Ban rate",r=>nf(r.b/games*100)+"%"]],"","Brak danych o banach. Bany nie są jeszcze zapisywane w bazie.");
 const q=pk.filter(x=>x.g>=2),ok=q.length>=3,wn=(ok?q:pk).slice().sort((a,b)=>b.w/b.g-a.w/a.g||b.g-a.g||byName(a,b));
 $("#chWin").innerHTML=chSec("win","Największy win ratio",wn,[["#",rk],C,["Win ratio",wr],["W–L",wl],["Gry",r=>r.g]],ok?"Tylko championy z min. 2 grami.":"Za mało danych na próg 2 gier, więc pokazane są wszystkie championy.",none)}
document.addEventListener("click",e=>{let c=e.target.closest("[data-chm]");
 if(c){const k=c.dataset.chm;CHALL[k]=!CHALL[k];renderCh();refocus({s:"[data-chm]",k:"chm",v:k});return}
 if(c=e.target.closest("[data-tp]")){RPOOL=TOPL;openR(+c.dataset.tp)}});
