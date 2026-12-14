"use strict";
/* หน้าผลการแข่งขันตามรายการ (/bracket?t=...) */
let bt=QS.get("t")||"";
const lc=x=>String(x||"").trim().toLowerCase();

const BK_CSS=`<style>
.bchamp{position:relative;display:flex;align-items:center;gap:18px;margin:14px 0 18px;padding:18px 22px;border-radius:14px;border:2px solid #f2b705;
 background:linear-gradient(120deg,rgba(242,183,5,.18),rgba(242,183,5,.04) 55%,rgba(229,72,77,.10));box-shadow:0 0 0 1px rgba(242,183,5,.25),0 8px 30px rgba(242,183,5,.18)}
.bchamp .bclg{width:72px;height:72px;flex:none;object-fit:contain;font-size:22px}
.bchamp small{display:block;color:#f2b705;font-weight:800;letter-spacing:.12em;font-size:12px}
.bchamp b{display:block;font-size:26px;line-height:1.2}
.bchamp span{display:block;color:var(--mute,#a1a1aa);font-size:13px;margin-top:2px}
.bchamp .bclg.mono{display:flex;align-items:center;justify-content:center;border-radius:50%;background:radial-gradient(circle at 30% 30%,#ffe08a,#c98a00);color:#2a1d00;font-weight:900;font-size:24px;box-shadow:0 0 0 3px rgba(242,183,5,.35)}
.bchamp .bcsm{width:18px;height:18px;vertical-align:-4px;object-fit:contain;display:inline-flex;align-items:center;justify-content:center;font-size:8px;border-radius:4px}
.bchamp .bctag{display:inline-block;margin-top:8px;font-style:normal;font-size:11px;color:#f2b705;border:1px solid rgba(242,183,5,.4);border-radius:999px;padding:2px 10px}
.bchamp .bcup{margin-left:auto;font-size:44px;filter:drop-shadow(0 4px 10px rgba(242,183,5,.5))}
.mt .tlg{width:20px;height:20px;flex:none;object-fit:contain;font-size:9px;margin-right:8px;vertical-align:middle}
.mt .tlg.lgw{padding:1px;border-radius:4px}
.mt span{display:flex;align-items:center;min-width:0}
.mt.champ{box-shadow:inset 0 0 0 2px #f2b705;background:linear-gradient(90deg,rgba(242,183,5,.22),rgba(242,183,5,.06));border-radius:6px}
.mt.champ span::after{content:"🏆";margin-left:6px;font-size:13px}
.mt.champ.silver{box-shadow:inset 0 0 0 2px #c0c6d0;background:linear-gradient(90deg,rgba(192,198,208,.18),rgba(192,198,208,.04))}
.mt.champ.silver span::after{content:"🥈"}
.bchamp.silver{border-color:#c0c6d0;background:linear-gradient(120deg,rgba(192,198,208,.16),rgba(192,198,208,.03) 55%,rgba(229,72,77,.08));box-shadow:0 0 0 1px rgba(192,198,208,.25),0 8px 30px rgba(192,198,208,.12)}
.bchamp.silver small,.bchamp.silver .bctag{color:#d6dbe3;border-color:rgba(192,198,208,.4)}
.mc.final{position:relative;overflow:visible;outline:2px solid #f2b705;outline-offset:2px;border-radius:8px;box-shadow:0 0 18px rgba(242,183,5,.25)}
.mc .fl{position:absolute;top:-13px;left:50%;transform:translateX(-50%);z-index:2;white-space:nowrap;font-size:10px;font-weight:800;letter-spacing:.08em;color:#111;background:#f2b705;border-radius:999px;padding:1px 10px;line-height:16px}
.bk{padding-top:6px}
.bsel{margin:0 0 16px;border:1px solid var(--line);border-radius:8px;background:#0f0f11;overflow:hidden}
.byrs{display:flex;overflow-x:auto;border-bottom:1px solid var(--line);scrollbar-width:none}.byrs::-webkit-scrollbar{display:none}
.byr{all:unset;cursor:pointer;display:flex;align-items:center;gap:8px;padding:12px 22px;font:700 20px "Barlow Condensed",Inter,sans-serif;letter-spacing:.04em;color:#8b8b93;border-bottom:3px solid transparent;white-space:nowrap}
.byr span{font:600 11px Inter,sans-serif;color:#6b6b72;background:#1c1c20;border-radius:99px;padding:1px 7px}
.byr:hover{color:#fff}.byr.on{color:#fff;border-bottom-color:var(--red);background:linear-gradient(transparent,rgba(224,58,62,.08))}.byr.on span{background:var(--red);color:#fff}
.byr:focus-visible,.btr:focus-visible{outline:2px solid var(--gold);outline-offset:-2px}
.btrs{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:10px;padding:12px}
.btr{all:unset;cursor:pointer;position:relative;display:flex;flex-direction:column;gap:2px;padding:10px 14px 10px 16px;border:1px solid #26262b;border-radius:6px;background:#141416;transition:border-color .15s,background .15s}
.btr::before{content:"";position:absolute;left:0;top:8px;bottom:8px;width:3px;border-radius:2px;background:#6b6b72}
.btr.k-champ::before{background:var(--red)}.btr.k-masters::before{background:var(--gold)}
.btr small{font:800 10px Inter,sans-serif;letter-spacing:.16em;color:#8b8b93}.btr.k-champ small{color:#ff7b7f}.btr.k-masters small{color:var(--gold)}
.btr b{font:700 22px/1.1 "Barlow Condensed",Kanit,sans-serif;text-transform:uppercase;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.btr i{font-style:normal;font-size:12px;color:#8b8b93}
.btr:hover{border-color:#3a3a40;background:#18181b}
.btr.on{border-color:var(--red);background:linear-gradient(120deg,rgba(224,58,62,.16),#141416 70%)}.btr.k-masters.on{border-color:var(--gold);background:linear-gradient(120deg,rgba(242,183,5,.18),#141416 70%)}
@media(max-width:520px){.btrs{grid-template-columns:1fr 1fr}.btr b{font-size:18px}.byr{padding:10px 16px;font-size:18px}}
.bh.fd{border-color:#f2b705}.bh.fd small{color:#f2b705}
@media (max-width:600px){.bchamp{padding:14px}.bchamp b{font-size:20px}.bchamp .bclg{width:52px;height:52px}.bchamp .bcup{font-size:32px}}
</style>`;

function view(){
 const now=(d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-"))(new Date());
 // เรียงรายการใหม่สุดก่อน
 const T=[...S.tours].sort((a,b)=>String(b.start).localeCompare(String(a.start)));
 const H=phero("ผลตามรายการ",`<b>${T.length}</b> รายการ // <b>${playedResults().length}</b> แมตช์ที่แข่งแล้ว`,role==="admin"?'<a class="btn" href="/results?new=1">บันทึกผล</a>':"");
 if(!T.length)return H+'<div class="wrap"><div class="empty">ยังไม่มีรายการแข่ง</div></div>';
 if(!T.find(t=>t.id===bt))bt=(T.find(t=>S.results.some(r=>r.tour===t.id&&(!r.date||r.date<=now)))||T[0]).id;
 const tr=T.find(t=>t.id===bt),ms=S.results.filter(r=>r.tour===bt).sort((a,b)=>String(b.date).localeCompare(String(a.date))||S.results.indexOf(b)-S.results.indexOf(a));
 // แชมป์ = คิดจากผลการแข่งในระบบ (tourChampOf ใน common.js) — ไม่มีผลก็แสดงหน้าปกติ ไม่มีการ์ดแชมป์
 const C=tourChampOf(tr),champ=C?C.id:"",champN=C?C.n:"",fin=C?C.fin:null;
 const days=[...new Set(ms.map(r=>r.date))];
 const row=(id,s,cls)=>{const n=nm("teams",id);return`<div class="mt ${cls}${champ&&id===champ?" champ":""}"><span>${tLogoHtml(n,"tlg")}${esc(n)}</span><b>${s}</b></div>`};
 const mc=r=>{const w=r.sa>r.sb?1:r.sa<r.sb?2:0,isF=fin&&r===fin;
  return`<div class="mc${isF?" final":""}">${isF?'<span class="fl">นัดชิงชนะเลิศ</span>':""}${row(r.a,r.sa,w===1?"win":w===2?"out":"")}${row(r.b,r.sb,w===2?"win":w===1?"out":"")}${w===0?'<small class="dr">เสมอ</small>':""}</div>`};
 const cols=days.map((d,i)=>`<div class="bc"><div class="bh${fin&&d===fin.date?" fd":""}"><small>${fin&&d===fin.date?"รอบชิงชนะเลิศ":"วันที่แข่ง"}</small><b>${fd(d)}</b></div><div class="bm">${ms.filter(r=>r.date===d).map(mc).join("")}</div></div>`).join("");
 const sts=standings(ms).filter(t=>t.p>0);
 // ตัวเลือกรายการ: แถวปี (แท็บ) + การ์ดรายการของปีที่เลือก
 const yrOf=t=>(t.start||"").slice(0,4)||"ไม่ระบุปี",kd=t=>/^VALORANT\s+Champions\b/i.test(t.name)?"champ":/^VALORANT\s+Masters\b/i.test(t.name)?"masters":"other";
 const city=t=>String(t.name).replace(/^VALORANT\s+(Champions|Masters)\s+/i,"").replace(/\s*\b(19|20)\d{2}\b/,"").trim()||t.name;
 const years=[...new Set(T.map(yrOf))],cy=yrOf(tr);
 const chips=`<div class="bsel"><div class="byrs" role="tablist" aria-label="เลือกปี">${years.map(y=>`<button type="button" role="tab" class="byr ${y===cy?"on":""}" aria-selected="${y===cy}" data-by="${esc(y)}">${esc(y)}<span>${T.filter(t=>yrOf(t)===y).length}</span></button>`).join("")}</div>
 <div class="btrs">${T.filter(t=>yrOf(t)===cy).map(t=>{const n=S.results.filter(r=>r.tour===t.id).length;return`<button type="button" class="btr k-${kd(t)} ${t.id===bt?"on":""}" data-bt="${esc(t.id)}" title="${esc(t.name)}" aria-pressed="${t.id===bt}"><small>${kd(t)==="champ"?"CHAMPIONS":kd(t)==="masters"?"MASTERS":"รายการแข่ง"}</small><b>${esc(city(t))}</b><i>${t.start?fd(t.start):"ยังไม่กำหนดวัน"} · ${n} แมตช์</i></button>`}).join("")}</div></div>`;
 let cb="";
 if(C){const op=fin?nm("teams",C.runner):"";
  const det=fin?`ชนะ ${tLogoHtml(op,"bcsm")} ${esc(op)} ${Math.max(fin.sa,fin.sb)}-${Math.min(fin.sa,fin.sb)} ในนัดชิง · ${fd(fin.date)}`:`คะแนนสูงสุดในรายการ ${C.pt} แต้ม`;
  cb=`<div class="bchamp" role="note" aria-label="แชมป์ ${esc(champN)}">${tLogoHtml(champN,"bclg")}<div><small>🏆 แชมป์ ${esc(tr.name)}</small><b>${esc(champN)}</b><span>${det} · ผลในรายการ ชนะ ${C.w} แพ้ ${C.l}</span></div><i class="bcup" aria-hidden="true">🏆</i></div>`}
 return BK_CSS+H+`${chips}<div class="vban"><small>${tr.game?esc(tr.game):"รายการแข่ง"}</small><h3>${esc(tr.name)}</h3><p class="binfo"><span>เริ่มแข่ง <b>${fd(tr.start)}</b></span>${tr.place?`<span>สถานที่ <b>${esc(tr.place)}</b></span>`:""}<span>เงินรางวัล <b>${Number(tr.prize||0).toLocaleString("th-TH")} บาท</b></span><span>แมตช์ <b>${ms.length}</b></span>${!champN&&sts[0]&&sts[0].pt?`<span>นำโดย <b>${esc(sts[0].n)}</b></span>`:""}</p></div>
 ${cb}${ms.length?`<div class="bk" tabindex="0" aria-label="ผลการแข่งขัน เรียงจากล่าสุด เลื่อนดูตามวันที่">${cols}</div><h2 class="sec">ตารางคะแนนรายการนี้</h2><div class="wrap">${rankList(sts)}</div>`:'<div class="wrap"><div class="empty">รายการนี้ยังไม่มีผลการแข่ง</div></div>'}`;
}

document.addEventListener("click",ev=>{
 const y=ev.target.closest("button[data-by]");
 if(y){const ts=[...S.tours].filter(t=>((t.start||"").slice(0,4)||"ไม่ระบุปี")===y.dataset.by).sort((a,b)=>String(b.start).localeCompare(String(a.start)));
  const pick=ts.find(t=>S.results.some(r=>r.tour===t.id))||ts[0];if(pick){bt=pick.id;history.replaceState(null,"","/bracket?t="+encodeURIComponent(bt));render()}return}
 const b=ev.target.closest("button[data-bt]");if(!b)return;
 bt=b.dataset.bt;history.replaceState(null,"","/bracket?t="+encodeURIComponent(bt));render();
});