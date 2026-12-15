/* Zakładka Porównanie: wybór maks. 2 zawodników (karty z grafiką gracza) i tabela obok siebie.
   Kolory: zielony = lepsza wartość, czerwony = gorsza, żółty = różnica niewielka (poniżej KTOL, czyli 5%). */
let KS=[null,null],KT=[null,null],KQ=["",""],KSCOPE=null,KPOOL=[];
const KMAX=2,KTOL=0.05;
const kfind=k=>KPOOL.find(e=>e.key===k);
/* karta gracza (wybór z listy drużyny): grafika, rola, nick */
const kcard=(e,i)=>`<button type="button" class="card pl kc" data-kpp="${i}|${esc(e.key)}">${av(e)}<div class="role">${esc(e.role)}</div><div class="nick">${esc(shown(e))}</div></button>`;
function ksug(i){const D=$("#ks"+i);if(!D)return;const q=KQ[i].trim().toLowerCase();
 if(!q||KS[i]||KT[i]){D.hidden=true;D.innerHTML="";return}
 const teams=[...new Set(KPOOL.map(e=>e.team))].filter(t=>t.toLowerCase().includes(q)).slice(0,5);
 const ps=KPOOL.filter(e=>shown(e).toLowerCase().includes(q)||e.nick.toLowerCase().includes(q)).slice(0,8);
 D.innerHTML=teams.map(t=>`<button type="button" class="ksi" data-kst="${i}|${esc(t)}"><b>${esc(t)}</b><span class="mut">drużyna · ${KPOOL.filter(e=>e.team===t).length} zawodników</span></button>`).join("")
  +ps.map(e=>`<button type="button" class="ksi" data-ksp="${i}|${esc(e.key)}"><b>${esc(shown(e))}</b><span class="mut">${esc(e.role)} · ${esc(e.team)}</span></button>`).join("")
  ||'<div class="ksi mut">Brak wyników</div>';
 D.hidden=false}
function kpanel(i){const D=$("#kt"+i);if(!D)return;const t=KT[i];
 D.innerHTML=t?`<div class="mut" style="margin:10px 0 8px">${esc(t)} – wybierz zawodnika:</div><div class="grid kg">${KPOOL.filter(e=>e.team===t).map(e=>kcard(e,i)).join("")}</div>`:"";}
function kres(){const R=$("#kres");if(R)R.innerHTML=cmpHTML(KS.map(kfind).filter(Boolean))}
function renderK(){const E=$("#kp");if(!E)return;
 const teams=[...new Set(["VFX",...DATA.matches.flatMap(m=>m.neutral?[m.home,m.opp]:[m.opp]),...(DATA.tournaments||[]).flatMap(t=>(t.rounds||[]).flatMap(r=>r.matches.flatMap(m=>[m.a,m.b])))].filter(Boolean))];
 KPOOL=poolGen(teams,KSCOPE,null);
 [0,1].forEach(i=>{if(KS[i]&&!kfind(KS[i])){KS[i]=null;KQ[i]=""}});
 const T=DATA.tournaments||[];
 const chip=(at,on,tx)=>`<button type="button" class="chip${on?" on":""}" ${at}>${tx}</button>`;
 const slot=i=>`<div class="ksl"><label>Zawodnik ${i+1}<input id="k${i}" data-ki="${i}" autocomplete="off" spellcheck="false" placeholder="Wpisz nick zawodnika lub nazwę drużyny" value="${esc(KQ[i])}"></label><div class="ksug" id="ks${i}" hidden></div><div id="kt${i}"></div></div>`;
 E.innerHTML=`<p class="mut">Wpisz nick zawodnika (podpowiedzi pokażą jego linię i drużynę) albo nazwę drużyny, aby zobaczyć jej skład.</p>
 <div class="chips" style="align-items:center;margin:14px 0"><span class="mut">Turniej:</span>${chip('data-ks="all"',KSCOPE===null,"Wszystkie gry")}${T.map((t,i)=>chip(`data-ks="${i}"`,KSCOPE===t.name,esc(t.name))).join("")}</div>
 <div class="kslots">${slot(0)}<span class="kv">VS</span>${slot(1)}</div>
 <div style="margin:12px 0 0"><button type="button" class="chip" data-kc="1">Wyczyść</button></div>
 <div id="kres" style="margin-top:22px"></div>`;
 [0,1].forEach(i=>{ksug(i);kpanel(i)});kres()}
document.addEventListener("input",e=>{const el=e.target.closest&&e.target.closest("[data-ki]");if(!el)return;const i=+el.dataset.ki;
 KQ[i]=el.value;KS[i]=null;KT[i]=null;ksug(i);kpanel(i);kres()});
document.addEventListener("focusin",e=>{const el=e.target.closest&&e.target.closest("[data-ki]");if(el)ksug(+el.dataset.ki)});
document.addEventListener("click",e=>{let c;
 if(!e.target.closest(".ksl"))document.querySelectorAll(".ksug").forEach(d=>d.hidden=true);
 if(c=e.target.closest("[data-ksp],[data-kpp]")){const [i,k]=(c.dataset.ksp||c.dataset.kpp).split(/\|(.*)/s).slice(0,2),n=+i,en=kfind(k);if(!en)return;
  KS[n]=k;KT[n]=null;KQ[n]=shown(en);const inp=$("#k"+n);if(inp)inp.value=KQ[n];ksug(n);kpanel(n);kres();
  if(KS[0]&&KS[1]){const r=$("#kres");r&&r.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"})}return}
 if(c=e.target.closest("[data-kst]")){const [i,t]=c.dataset.kst.split(/\|(.*)/s).slice(0,2),n=+i;KT[n]=t;KS[n]=null;KQ[n]=t;const inp=$("#k"+n);if(inp)inp.value=t;ksug(n);kpanel(n);kres();return}
 if(c=e.target.closest("[data-ks]")){const v=c.dataset.ks;KSCOPE=v==="all"?null:DATA.tournaments[+v].name;renderK();return}
 if(c=e.target.closest("[data-kc]")){KS=[null,null];KT=[null,null];KQ=["",""];renderK()}});
function cmpHTML(sel){
 if(sel.length<2)return '<p class="note">Wybierz 2 zawodników, aby ich porównać.</p>';
 const f=(x,d)=>x.toLocaleString(LOC(),{minimumFractionDigits:d||0,maximumFractionDigits:d||0});
 const A=sel.map(e=>{const a=e.st;return a?{...a,wr:a.w/a.n*100,kdr:(a.k+a.a)/Math.max(a.d,1)}:null});
 const head=`<div class="kvs">${sel.map(e=>`<div class="card kh">${av(e)}<div class="role">${esc(e.team)} · ${esc(e.role)}</div><div class="nick">${esc(shown(e))}</div></div>`).join('<span class="kv">VS</span>')}</div>`;
 const txt=(l,g)=>`<tr><th scope="row">${l}</th>${sel.map((e,i)=>`<td>${g(e,A[i])}</td>`).join("")}</tr>`;
 /* color=true: zielony = większa wartość, czerwony = mniejsza, żółty = różnica poniżej KTOL.
    Tank/min: większa wartość = zielona (jak wcześniej); gdy wolisz odwrotnie, zmień ostatni argument na -1. */
 const num=(l,g,d,suf,color,dir)=>{const v=A.map(a=>a?g(a):null);let c=["",""];
  if(color&&v[0]!=null&&v[1]!=null){const x=v[0]*(dir||1),y=v[1]*(dir||1),m=Math.max(Math.abs(x),Math.abs(y));
   c=(m===0||Math.abs(x-y)/m<KTOL)?["cy","cy"]:x>y?["cg","cr"]:["cr","cg"]}
  return `<tr><th scope="row">${l}</th>${v.map((x,i)=>`<td${c[i]?` class="${c[i]}"`:""}>${x==null?"—":f(x,d)+suf}</td>`).join("")}</tr>`};
 return head+`<div class="tw kt"><table><thead><tr><th></th>${sel.map(e=>`<th>${esc(shown(e))}</th>`).join("")}</tr></thead><tbody>`
  +txt("Drużyna",e=>esc(e.team))+txt("Rola",e=>esc(e.role))
  +num("Rozegrane gry",a=>a.n,0,"",false)+num("Winrate",a=>a.wr,0,"%",true)
  +txt("Śr. K/D/A",(e,a)=>a?f(a.k/a.n,1)+"/"+f(a.d/a.n,1)+"/"+f(a.a/a.n,1):"—")
  +num("KDA (ratio)",a=>a.kdr,2,"",true)+num("DMG/min",a=>a.dpm,0,"",true)+num("Tank/min",a=>a.tpm,0,"",true,1)+num("Gold/min",a=>a.gpm,0,"",true)+num("KP",a=>a.kp,0,"%",true)
  +txt("Top picki",e=>(e.st?e.st.picks.slice(0,3).map(x=>cn(x.c)+" ("+x.n+")").join("&nbsp;&nbsp; "):"")||"—")
  +`</tbody></table></div><div class="klg"><span class="kl cg">Lepsza wartość</span><span class="kl cr">Gorsza wartość</span><span class="kl cy">Różnica poniżej 5%</span></div><p class="mut">Tank/min to obrażenia otrzymane na minutę.</p>`}
