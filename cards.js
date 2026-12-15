/* Karty zawodników i formatowanie dat. Statystyki pochodzą z bazy: DATA.pool (generuje db/build.py). */
const poolOf=tn=>DATA.pool[tn||""]||[];   /* wpisy zawodników dla zakresu: null = wszystkie gry, albo nazwa turnieju */
const gry=n=>n===1?"gra":(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?"gry":"gier";
/* najczęściej wybierany champion: ten z największą liczbą gier; przy remisie (np. Fearless, gdzie nic się nie powtarza) pokazujemy wszystkich remisujących (max 3) */
const sig=e=>{const P=e&&e.st&&e.st.picks;if(!P||!P.length)return"—";const mx=P[0].n,L=P.filter(x=>x.n===mx);
 return L.slice(0,3).map(x=>cn(x.c)).join("")+`<span class="mut">${L.length>1?mx+"× każdy"+(L.length>3?` (+${L.length-3})`:""):mx+" "+gry(mx)}</span>`};
/* grafika najczęściej wybieranego championa zamiast pustej ikony gracza (brak picków = stara ikona) */
const av=e=>{const P=e&&e.st&&e.st.picks,c=P&&P[0]?CH[chKey(P[0].c)]:null;
 return `<div class="av${c?" has":""}">${c?`<img src="${c[1]}" alt="${esc(c[0])}" width="72" height="72">`:person}</div>`};
const cardP=(p,ti)=>{const tn=ti==null?null:DATA.tournaments[ti].name,isP=DATA.players.includes(p),en=isP?poolOf(tn).find(e=>e.vfx&&e.nick===p.nick):null,sp=isP?sig(en):"—";
 return `<article class="card pl"${isP?` tabindex="0" role="button" data-pi="${DATA.players.indexOf(p)}"${ti==null?"":` data-ti="${ti}"`}`:""}>${av(en)}<div class="role">${p.role}</div><div class="nick">${esc(p.nick)}</div><div class="sig">Najczęściej wybierany</div><div class="sp">${sp}</div>${isP?'<div class="role" style="margin-top:8px;font-size:12px">Statystyki →</div>':""}</article>`};
const card=p=>p.nick?cardP(p)
 :`<article class="card free"><div class="role">${p.role}</div><div class="nick">FREE</div><div class="mut">Miejsce wolne</div></article>`;
const fmt=(d,nt)=>new Date(d).toLocaleString(LOC(),nt?{dateStyle:"medium",timeZone:"Europe/Warsaw"}:{dateStyle:"medium",timeStyle:"short",timeZone:"Europe/Warsaw"});
