/* Strona główna: liczniki (zawodnicy, turnieje) + logowanie przez Discord z nazwą z gry.
   Strona jest statyczna, więc używamy Discord OAuth2 w trybie "implicit" (response_type=token) – bez serwera.
   USTAWIENIE: wpisz poniżej Client ID swojej aplikacji z https://discord.com/developers/applications
   i dodaj w OAuth2 → Redirects dokładny adres strony (np. https://twoja-domena.pl/index.html). */
const DISCORD_CLIENT_ID="";
const LKEY="vfx-session",PKEY="vfx-pending-nick";
const lget=(st,k)=>{try{return JSON.parse(st.getItem(k))}catch(_){return null}};
const lset=(st,k,v)=>{try{v==null?st.removeItem(k):st.setItem(k,JSON.stringify(v))}catch(_){}};

/* ---- liczniki ---- */
(function(){
 const uniq=new Set(poolOf(null).map(e=>e.key));
 DATA.players.forEach(p=>{if(p.nick)uniq.add("VFX|"+p.nick)});
 /* policz też graczy z tabel, którzy mają wpis tylko w turniejowych zakresach */
 Object.values(DATA.pool).forEach(a=>a.forEach(e=>uniq.add(e.key)));
 $("#sp").textContent=uniq.size;
 $("#st").textContent=(DATA.tournaments||[]).filter(t=>t.status==="done"||t.status==="live").length;
})();

/* ---- logowanie ---- */
const knownNicks=()=>{const m=new Map();
 Object.values(DATA.pool).forEach(a=>a.forEach(e=>m.set(e.nick,e)));
 DATA.players.forEach(p=>{if(p.nick&&!m.has(p.nick))m.set(p.nick,{nick:p.nick,role:p.role,team:"VoidFlare",st:null,hist:[]})});
 return m};
const findEntry=nick=>{const all=poolOf(null).find(e=>e.nick===nick);return all||knownNicks().get(nick)||null};
const session=()=>lget(localStorage,LKEY);
function renderLogin(msg){const el=$("#login"),s=session();
 if(s){const e=findEntry(s.nick);
  el.innerHTML=`<div class="ok"><div><div class="role">Zalogowano</div><h3 class="disp" style="font-size:22px;overflow-wrap:anywhere">${esc(s.nick)}</h3><div class="mut">Discord: ${esc(s.discord)}</div></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" id="lprof">Mój profil</button><button type="button" class="btn ghost" id="lout">Wyloguj</button></div></div>`;
  return}
 el.innerHTML=`<h3 class="disp" style="font-size:22px">Zaloguj się</h3>
 <p class="mut">Połącz konto Discord z nazwą z gry, żeby zobaczyć swój profil i statystyki.</p>
 ${msg?`<div class="err" role="alert">${esc(msg)}</div>`:""}
 <form id="lform" autocomplete="off" novalidate>
  <label>Nazwa w grze<input id="lnick" name="nick" placeholder="np. Rey#達里厄斯" required spellcheck="false"></label>
  <div class="warn">Nazwa musi zgadzać się <b>1 do 1</b> z nazwą w grze – wraz z znakiem <b>#</b> i tym, co jest po nim (wielkość liter, spacje i znaki specjalne też się liczą).</div>
  <div><button type="submit" class="btn dcb">${ICONS.dc.replace("<svg","<svg width=\"20\" height=\"20\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\"")}<span>Zaloguj przez Discord</span></button></div>
  ${DISCORD_CLIENT_ID?"":'<div class="note">Logowanie Discord nie jest jeszcze skonfigurowane (brak Client ID w js/login.js).</div>'}
 </form>`}
document.addEventListener("submit",e=>{if(e.target.id!=="lform")return;e.preventDefault();
 const nick=$("#lnick").value;  /* bez trim/zmiany wielkości liter – ma pasować dokładnie */
 if(!nick.includes("#"))return renderLogin("Nazwa musi zawierać znak # (np. Nick#1234).");
 const en=findEntry(nick);
 if(!en)return renderLogin("Nie ma na stronie zawodnika o takiej nazwie. Wpisz ją dokładnie tak jak w grze, razem z #.");
 if(!DISCORD_CLIENT_ID)return renderLogin("Nazwa jest poprawna, ale logowanie Discord nie jest jeszcze skonfigurowane (brak Client ID w js/login.js).");
 lset(sessionStorage,PKEY,nick);
 const u="https://discord.com/oauth2/authorize?"+new URLSearchParams({client_id:DISCORD_CLIENT_ID,response_type:"token",scope:"identify",redirect_uri:location.origin+location.pathname,prompt:"none"});
 location.href=u});
document.addEventListener("click",e=>{
 if(e.target.closest("#lout")){lset(localStorage,LKEY,null);renderLogin();return}
 if(e.target.closest("#lprof")){openLoggedProfile();return}
 const c=e.target.closest("a.hdrcta.out");if(c&&session()){e.preventDefault();openLoggedProfile()}});
function openLoggedProfile(){const s=session();if(!s)return;const e=findEntry(s.nick);if(!e)return;
 LASTP=()=>showP({role:e.role,nick:e.nick,e,tn:null});LASTP()}

/* powrót z Discorda: #access_token=... w adresie */
(async function(){
 const h=new URLSearchParams(location.hash.slice(1)),tok=h.get("access_token");
 if(!tok){renderLogin();return}
 history.replaceState(null,"",location.pathname+location.search+"#glowna");
 const nick=lget(sessionStorage,PKEY);lset(sessionStorage,PKEY,null);
 try{
  const r=await fetch("https://discord.com/api/users/@me",{headers:{Authorization:"Bearer "+tok}});
  if(!r.ok)throw 0;const u=await r.json();
  if(!nick||!findEntry(nick))throw 1;
  lset(localStorage,LKEY,{discord:u.global_name||u.username,discordId:u.id,nick});renderLogin();route&&route()
 }catch(x){renderLogin(x===1?"Nie udało się powiązać nazwy z gry. Spróbuj ponownie.":"Logowanie przez Discord nie powiodło się. Spróbuj ponownie.")}
})();
