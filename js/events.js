/* Wspólna obsługa kliknięć/klawiatury dla Turniejów i Porównania. */
const refocus=q=>{const x=[...document.querySelectorAll(q.s)].find(n=>n.dataset[q.k]===q.v);x&&x.focus()};
document.addEventListener("click",e=>{let c=e.target.closest("[data-ts]");
 if(c){TSEL=c.dataset.ts==="back"?null:+c.dataset.ts;if(TSEL!==null){TTEAM=null;TMT="VFX";CSEL=[];CSCOPE=hasT(DATA.tournaments[TSEL])?"t":"all"}renderT();scrollTo(0,0);return}
 if(c=e.target.closest("[data-tt]")){const n=TEAMS[+c.dataset.tt];TTEAM=TTEAM===n?null:n;renderT();refocus({s:"[data-tt]",k:"tt",v:c.dataset.tt});return}
 if(c=e.target.closest("[data-mt]")){TMT=TEAMS[+c.dataset.mt];renderT();refocus({s:"[data-mt]",k:"mt",v:c.dataset.mt});return}
 if(c=e.target.closest("[data-sc]")){CSCOPE=c.dataset.sc;renderT();refocus({s:"[data-sc]",k:"sc",v:c.dataset.sc});return}
 if(c=e.target.closest("[data-rs]")){RSEL=+c.dataset.rs;RTEAM=null;renderRoster();refocus({s:"[data-rs]",k:"rs",v:c.dataset.rs});return}
 if(c=e.target.closest("[data-rt]")){RTEAM=RIV[+c.dataset.rt];renderRoster();refocus({s:"[data-rt]",k:"rt",v:c.dataset.rt});return}
 if(c=e.target.closest("[data-rp]")){openR(+c.dataset.rp);return}
 if(c=e.target.closest("[data-pp]"))openG(+c.dataset.pp)});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("[data-ts],[data-tt],[data-pp],[data-rp]")){e.preventDefault();e.target.click()}});
