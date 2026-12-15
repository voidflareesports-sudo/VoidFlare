/* Okienko (dialog) ze statystykami zawodnika + otwieranie/zamykanie. */
function showP(o){const st=o.e.st,dl=$("#pm");
 const f=(x,d)=>x==null?"—":x.toLocaleString(LOC(),{minimumFractionDigits:d||0,maximumFractionDigits:d||0}),
 kda=(k,d,a,n)=>f(k/n,1)+"/"+f(d/n,1)+"/"+f(a/n,1),
 pm=t=>`<td>${f(t.dpm)}</td><td>${f(t.tpm)}</td><td>${f(t.gpm)}</td><td>${f(t.kp)}%</td>`;
 let h=`<div class="row"><div><div class="role">${esc(o.role)}${o.tn?" · "+esc(o.tn):""}</div><h3 class="disp" style="font-size:26px;overflow-wrap:anywhere">${esc(o.nick)}</h3></div><button type="button" class="btn ghost" id="pmx">Zamknij</button></div>`;
 if(!st)h+=`<p class="mut" style="margin-top:16px">${o.tn?"Brak rozegranych gier tego zawodnika w tym turnieju.":"Brak danych o grach tego zawodnika."}</p>`;
 else{const t=st,tile=(v,l)=>`<div class="card"><div class="num">${v}</div><div class="mut">${l}</div></div>`;
  h+=`<div class="grid pst">${tile(t.n,"Rozegrane gry")}${tile(f(t.w/t.n*100)+"%","Winrate")}${tile(kda(t.k,t.d,t.a,t.n),"Śr. K/D/A")}${tile(f(t.dpm),"DMG/min")}${tile(f(t.tpm),"Tank/min")}${tile(f(t.gpm),"Gold/min")}${tile(f(t.kp)+"%","KP")}</div>`;
  h+=`<h4 class="tt">Picki</h4><div class="tw"><table><thead><tr><th>Pick</th><th>Gry</th><th>W–L</th><th>K/D/A</th><th>DMG/min</th><th>Tank/min</th><th>Gold/min</th><th>KP</th></tr></thead><tbody>`+st.picks.map(u=>{return `<tr><td>${cn(u.c)}</td><td>${u.n}</td><td>${u.w}–${u.n-u.w}</td><td>${kda(u.k,u.d,u.a,u.n)}</td>${pm(u)}</tr>`}).join("")+`</tbody></table></div>`;
  h+=`<h4 class="tt">Historia gier</h4><div class="tw"><table><thead><tr><th>Mecz</th><th>Rola</th><th>Pick</th><th>Wynik</th><th>K/D/A</th><th>DMG/min</th><th>Tank/min</th><th>Gold/min</th><th>KP</th></tr></thead><tbody>`+o.e.hist.map(x=>`<tr><td>${esc(x.vs)} · ${fmt(x.date,x.nt)} · G${x.gi+1}</td><td>${x.role}</td><td>${cn(x.pick)}</td><td class="${x.w?"win":"loss"}">${x.w?"Wygrana":"Porażka"}</td><td>${x.k}/${x.d}/${x.a}</td><td>${f(x.dmg/x.min)}</td><td>${f(x.tank/x.min)}</td><td>${f(x.gold/x.min)}</td><td>${x.kp}%</td></tr>`).join("")+`</tbody></table></div>`;
  h+='<p class="mut">Wartości na minutę liczone z całkowitego czasu gier danego zawodnika. Tank/min to obrażenia otrzymane na minutę. Dane z meczów i scrimów w bazie.</p>'}
 $("#pmb").innerHTML=h;if(!dl.open)dl.showModal()}
function openP(i,ti){const p=DATA.players[i],tn=(ti==null||ti==="")?null:DATA.tournaments[ti].name;const e=poolOf(tn).find(x=>x.vfx&&x.nick===p.nick);LASTP=()=>showP({role:p.role,nick:p.nick,e,tn});LASTP()}
function openR(id){const e=RPOOL[id];if(!e)return;LASTP=()=>showP({role:e.role,nick:e.nick,e,tn:null});LASTP()}
function openG(id){const e=POOL[id];if(!e)return;LASTP=()=>showP({role:e.role,nick:e.nick,e,tn:e.tn});LASTP()}
document.addEventListener("click",e=>{const c=e.target.closest("[data-pi]");if(c){openP(+c.dataset.pi,c.dataset.ti);return}
 if(e.target.id==="pmx"||e.target===$("#pm"))$("#pm").close()});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("[data-pi]")){e.preventDefault();openP(+e.target.dataset.pi,e.target.dataset.ti)}});
