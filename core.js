/* Podstawy: ikony social media, skrót $(), język, escapowanie HTML, ikonka-awatar. */
const ICONS={tt:'<svg viewBox="0 0 24 24"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 3 2.3 4.6 5 4.8"/></svg>',dc:'<svg viewBox="0 0 24 24"><path d="M6 7c2-1.2 4-1.6 6-1.6s4 .4 6 1.6c1.6 3 2.4 6.2 2.2 9.6-1.5 1-3 1.7-4.4 2l-1-1.8H9.2l-1 1.8c-1.4-.3-2.9-1-4.400-2C3.600 13.200 4.400 10 6 7zM8.500 16c2 .8 5 .8 7 0"/><circle cx="9" cy="12" r="1.200"/><circle cx="15" cy="12" r="1.200"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M5 4l14 16M19 4 5 20"/></svg>',yt:'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3.500"/><path d="M10.500 9.500v5l4-2.500z"/></svg>'};
const $=s=>document.querySelector(s);
const baseNick=n=>String(n).split("#")[0].trim();   /* "Rey#達里厄斯" -> "Rey" */
let LANG="pl";try{LANG=localStorage.getItem("vfx-lang")==="en"?"en":"pl"}catch(_){}
const LOC=()=>LANG==="en"?"en-GB":"pl-PL";
const esc=t=>String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const person='<svg viewBox="0 0 40 40" fill="none" stroke="#b48cf0" stroke-width="2"><circle cx="20" cy="14" r="7"/><path d="M6 36c2-9 8-12 14-12s12 3 14 12"/></svg>';
/* Składy: DATA.rosters (wiele) albo stare DATA.players (jeden). DATA.players = wszyscy gracze ze wszystkich składów (używają go statystyki, porównanie i okienko gracza). */
if(!DATA.rosters)DATA.rosters=[{name:"VoidFlare",players:DATA.players||[]}];
DATA.rosters.forEach(r=>{r.players=r.players||[]});
DATA.players=DATA.rosters.flatMap(r=>r.players);
