"use strict";
/* หน้าภาพรวม (/home) */
function hero(){
 const now=new Date();
 const today=[now.getFullYear(),String(now.getMonth()+1).padStart(2,"0"),String(now.getDate()).padStart(2,"0")].join("-");
 const T=[...S.tours].sort((a,b)=>a.start.localeCompare(b.start));
 if(!T.length)return'<header class="top"><h1>Overview</h1></header>';
 // รายการหลัก = รายการที่มีผลการแข่งล่าสุด (ถ้ายังไม่มีผลเลย ใช้รายการที่กำลังจะมาถึง)
 const last=[...playedResults()].filter(r=>T.some(t=>t.id===r.tour)).sort((a,b)=>String(b.date).localeCompare(String(a.date))||S.results.indexOf(b)-S.results.indexOf(a))[0];
 const cur=(last&&T.find(t=>t.id===last.tour))||T.find(t=>t.start&&t.start>=today)||[...T].reverse().find(t=>t.start)||T[0];
 const mon=d=>d?new Date(d+"T00:00:00").toLocaleDateString("en-US",{month:"short"}).toUpperCase():"";
 // ชื่อสั้นบนไทม์ไลน์: "VALORANT Champions Berlin 2021" → "Berlin" (ปีย้ายไปอยู่บรรทัดเดือน)
 const kind=n=>/^VALORANT\s+Masters\b/i.test(n)?"MASTERS":/^VALORANT\s+Champions\b/i.test(n)?"CHAMPIONS":"";
 const short=n=>{const x=String(n).replace(/^VALORANT\s+/i,"").replace(/^(Champions|Masters)\s+/i,"").replace(/\s*\b(19|20)\d{2}\b\s*/g," ").trim();return x||n};
 const yr=d=>d?d.slice(0,4):"";
 const tl=T.map(t=>{const s=t===cur?"now":t.start&&t.start<today?"done":"next";
  return`<a class="tl ${s}" href="/bracket?t=${encodeURIComponent(t.id)}" title="${esc(t.name)}${t.place?" · "+esc(t.place):""}" style="color:inherit;text-decoration:none"><small>${t.start===today?"วันนี้":kind(t.name)&&t.start?kind(t.name)+" "+yr(t.start):t.start?mon(t.start)+" "+yr(t.start):"ยังไม่กำหนดวัน"}</small><b>${esc(short(t.name))}</b><i>${s==="done"?"✓":""}</i></a>`}).join("");
 return`<style>.hcw{display:flex;align-items:center;gap:14px}.hclg{width:56px;height:56px;flex:none;object-fit:contain;font-size:18px}.hcsm{width:20px;height:20px;vertical-align:-5px;display:inline-flex;align-items:center;justify-content:center;font-size:9px;object-fit:contain}.hcsm.lgw{padding:1px;border-radius:4px}.tls{overflow-x:auto;scrollbar-width:thin;padding-bottom:16px;margin-bottom:18px}.tls a.tl{min-width:112px}.tls a.tl{cursor:pointer;transition:background .15s}.tls a.tl:hover{background:rgba(255,255,255,.05)}.tls a.tl:focus-visible{outline:2px solid #f2b705;outline-offset:-2px}.tls a.tl small{letter-spacing:.06em}.tls a.tl b{font-size:15px}</style><div class="tls">${tl}</div>${heroBanner(cur,today,kind(cur.name))}`;
}

/* แบนเนอร์รายการหลัก (สไตล์หน้าแรก VCT): ประเภท+ปี / ชื่อเมืองตัวใหญ่ / ข้อมูลเป็นคอลัมน์ / การ์ดนัดชิง */
function heroBanner(cur,today,kind){
 const ms=S.results.filter(r=>r.tour===cur.id);
 const next=[...S.tours].filter(t=>t.start&&t.start>today).sort((a,b)=>a.start.localeCompare(b.start))[0];
 const days=next?Math.round((new Date(next.start+"T00:00:00")-new Date(today+"T00:00:00"))/864e5):0;
 const yr=(cur.start||"").slice(0,4),city=String(cur.name).replace(/^VALORANT\s+(Champions|Masters)\s+/i,"").replace(/\s*\b(19|20)\d{2}\b/,"").trim()||cur.name;
 const fin=[...ms].sort((a,b)=>String(b.date).localeCompare(String(a.date))||S.results.indexOf(b)-S.results.indexOf(a))[0];
 const stat=(l,v)=>`<div class="hbs"><small>${l}</small><b>${v}</b></div>`;
 let fc="";
 if(fin){const A=nm("teams",fin.a),B=nm("teams",fin.b),aw=fin.sa>fin.sb,bw=fin.sb>fin.sa;
  const side=(n,w)=>`<div class="hfs ${w?"w":""}"><span class="hfl">${tLogoHtml(n,"hflg")}</span><b>${esc(n)}</b>${w?'<em>ชนะ</em>':""}</div>`;
  fc=`<a class="hfin" href="/bracket?t=${encodeURIComponent(cur.id)}"><div class="hfh"><span>นัดล่าสุดของรายการ</span><time>${fd(fin.date)}</time></div>
   <div class="hfb">${side(A,aw)}<div class="hfsc"><b class="${aw?"w":""}">${fin.sa}</b><i>:</i><b class="${bw?"w":""}">${fin.sb}</b></div>${side(B,bw)}</div></a>`}
 return`<section class="hban"><div class="hbx">
  <p class="hbk"><i></i>${esc(kind||"รายการแข่ง")}${yr?" "+yr:""}</p>
  <h1 title="${esc(cur.name)}">${esc(city)}</h1>
  <div class="hbss">${stat("วันที่",cur.start?fd(cur.start):"—")}${stat("สถานที่",esc(cur.place||"—"))}${stat("เงินรางวัล","฿"+Number(cur.prize||0).toLocaleString("th-TH"))}${stat("แมตช์",ms.length)}</div>
  <div class="hbcta"><a class="hbtn" href="/bracket?t=${encodeURIComponent(cur.id)}">ดูผลการแข่งขัน</a><a class="hlink" href="#standings">ตารางคะแนน →</a></div>
  ${next?`<a class="hbnext" href="/bracket?t=${encodeURIComponent(next.id)}"><small>รายการถัดไป</small><b>${esc(next.name)}</b><span>อีก <u>${days}</u> วัน · ${fd(next.start)}</span></a>`:""}
 </div>${fc}</section>`;
}

/* แถบผลการแข่งล่าสุด เลื่อนซ้าย-ขวา (ข้อมูลจาก SQL JOIN: results + teams ×2 + tours) */
function matchStrip(){
 const rs=(S.results_view||[]).slice(0,14);if(!rs.length)return"";
 const short=n=>String(n).replace(/^VALORANT\s+/i,"");
 const row=(n,sc,w)=>`<div class="msr ${w?"w":""}">${tLogoHtml(n,"mslg")}<span class="msn">${esc(n)}</span><b>${sc}</b></div>`;
 return`<section class="mst" aria-label="ผลการแข่งล่าสุด"><div class="msh"><h2>ผลการแข่งล่าสุด</h2><a href="/results">ดูทั้งหมด →</a></div>
 <div class="msl">${rs.map(r=>`<a class="msc" href="/bracket?t=${encodeURIComponent(r.tour_id)}" title="${esc(r.tour_name)}"><div class="msm"><span>${esc(short(r.tour_name))}</span><time>${fd(r.date)}</time></div>${row(r.a_name,r.sa,r.sa>r.sb)}${row(r.b_name,r.sb,r.sb>r.sa)}</a>`).join("")}</div></section>`;
}

/* ผู้เล่นเด่น: K/D สูงสุด (เล่นอย่างน้อย 10 เกม) */
function topPlayers(){
 const ps=S.players.map(p=>{const A=p.agents||[],g=A.reduce((a,x)=>a+x.g,0),k=A.reduce((a,x)=>a+x.k,0),d=A.reduce((a,x)=>a+x.d,0),m=[...A].sort((a,b)=>b.g-a.g)[0];return{p,g,kd:d?k/d:0,main:m?m.n:"—"}})
  .filter(x=>x.g>=10).sort((a,b)=>b.kd-a.kd).slice(0,5);
 if(!ps.length)return'<div class="empty">ยังไม่มีสถิตินักแข่ง</div>';
 return ps.map((x,i)=>{const t=S.teams.find(y=>y.id===x.p.team);return`<a class="tpr" href="${playerUrl(x.p.id)}"><em>${i+1}</em><span class="tpf">${x.p.photo?`<img src="${esc(x.p.photo)}" alt="" referrerpolicy="no-referrer">`:faceSvg(x.p.name,t?t.name:"")}</span><span class="tpn"><b>${esc(x.p.name)}</b><small>${t?tLogoHtml(t.name,"t-logo tpl"):""}${esc(t?t.name:"ไม่มีทีม")} · ${esc(x.main)}</small></span><span class="tpk"><b>${x.kd.toFixed(2)}</b><small>K/D · ${x.g} เกม</small></span></a>`}).join("");
}

const hb=rows=>{const mx=Math.max(1,...rows.map(r=>r.v));return rows.map(r=>`<div class="hb"><span class="hl" title="${esc(r.l)}">${esc(r.l)}</span><div class="ht"><i style="width:${Math.max(3,r.v/mx*100)}%;${r.c?"background:"+r.c:""}"></i></div><b>${r.t!==undefined?r.t:r.v}</b></div>`).join("")};

function charts(st){
 const act=st.filter(t=>t.p>0).slice(0,8);
 const wl=act.map(t=>`<div class="hb"><span class="hl" title="${esc(t.n)}">${esc(t.n)}</span><div class="ht st" role="img" aria-label="ชนะ ${t.w} เสมอ ${t.d} แพ้ ${t.l}">${t.w?`<i class="sw" style="flex:${t.w}"></i>`:""}${t.d?`<i class="sd" style="flex:${t.d}"></i>`:""}${t.l?`<i class="sl" style="flex:${t.l}"></i>`:""}</div><b>${t.w}-${t.d}-${t.l}</b></div>`).join("");
 const AG={};S.players.forEach(p=>(p.agents||[]).forEach(a=>AG[a.n]=(AG[a.n]||0)+a.g));
 const ags=Object.entries(AG).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([n,v])=>({l:n,v,t:v+" เกม"}));
 const GT={};S.gear.forEach(g=>GT[g.type]=(GT[g.type]||0)+1);
 const gts=Object.entries(GT).sort((a,b)=>b[1]-a[1]).map(([n,v])=>({l:n,v,c:TC[n]||"#9a9aa2"}));
 const cnt=s=>S.gear.filter(g=>g.status===s).length;
 const no=m=>`<p class="nodata">${m}</p>`;
 return`<div class="more"><span>สถิติและกราฟ</span></div><div class="cg">
 <div class="cc"><h3>ผลงานทีม</h3>${act.length?wl+`<p class="lgd"><span><i style="background:var(--win)"></i>ชนะ</span><span><i style="background:var(--draw)"></i>เสมอ</span><span><i style="background:var(--loss)"></i>แพ้</span></p>`:no("ยังไม่มีผลการแข่ง")}</div>
 <div class="cc"><h3>ตัวละครยอดนิยม</h3>${ags.length?hb(ags):no("ยังไม่มีสถิติตัวละคร")}</div>
 <div class="cc"><h3>อุปกรณ์ตามประเภท</h3>${gts.length?hb(gts)+`<p class="lgd"><span><i style="background:var(--win)"></i>พร้อมใช้ ${cnt("พร้อมใช้")}</span><span><i style="background:var(--draw)"></i>ส่งซ่อม ${cnt("ส่งซ่อม")}</span><span><i style="background:var(--loss)"></i>สูญหาย ${cnt("สูญหาย")}</span></p>`:no("ยังไม่มีอุปกรณ์")}</div></div>`;
}


/* เบื้องหลังฐานข้อมูล: โครงสร้างจริงจาก SQLite (PRAGMA) + คำสั่ง SQL JOIN ที่หน้าเว็บใช้ (ไว้สาธิต/อธิบายในคลิป) */
function dbSection(){
 const D=S.db;if(!D)return"";
 const total=D.tables.reduce((a,t)=>a+t.rows,0);
 const card=t=>{const fk=c=>t.fks.find(f=>f.from===c.name);
  const rows=t.cols.map(c=>{const f=fk(c);return`<li><span class="dbk">${c.pk?"🔑":f?"🔗":""}</span><code>${esc(c.name)}</code><em>${esc(c.type||"")}</em>${c.notnull&&!c.pk?'<i class="dbt">NOT NULL</i>':""}${t.unique.includes(c.name)?'<i class="dbt u">UNIQUE</i>':""}${f?`<small>→ ${esc(f.table)}.${esc(f.to)}</small>`:""}</li>`}).join("");
  return`<div class="dbc"><div class="dbh"><b>${esc(t.name)}</b><span>${esc(t.th)}</span><u>${t.rows.toLocaleString("th-TH")} แถว</u></div><ul>${rows}</ul></div>`};
 const rel=D.tables.flatMap(t=>t.fks.map(f=>`<li><code>${esc(t.name)}.${esc(f.from)}</code> → <code>${esc(f.table)}.${esc(f.to)}</code><span>หลาย ${esc(t.th)} : 1 ${esc((D.tables.find(x=>x.name===f.table)||{}).th||f.table)}</span><i class="dbt">ON DELETE ${esc(f.on_delete)}</i></li>`)).join("");
 const rep=D.reports.map(r=>`<details class="dbq"><summary>${esc(r.title)}</summary><pre>${esc(r.sql)}</pre><a class="btn g sm" href="/api/report/${esc(r.key)}" target="_blank" rel="noopener">ดูผลลัพธ์จากฐานข้อมูล ↗</a></details>`).join("");
 return`<style>
.dbg{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}
.dbc{border:1px solid var(--line);border-radius:8px;background:#111114;overflow:hidden}
.dbh{display:flex;align-items:baseline;gap:8px;padding:10px 12px;background:#17171a;border-bottom:1px solid var(--line)}.dbh b{font-family:ui-monospace,monospace;color:var(--gold)}.dbh span{color:var(--mute);font-size:12px;flex:1}.dbh u{text-decoration:none;font-size:12px;color:#fff}
.dbc ul{list-style:none;margin:0;padding:8px 12px;font-size:12px}.dbc li{display:flex;flex-wrap:wrap;align-items:center;gap:6px;padding:3px 0}
.dbk{width:16px;text-align:center}.dbc code,.dbr code{color:#fff}.dbc em{font-style:normal;color:var(--mute)}.dbc small{color:#8fb8ff}
.dbt{font-style:normal;font-size:10px;padding:0 6px;border-radius:3px;background:#26262b;color:#cfcfd4}.dbt.u{background:#3a2f0c;color:var(--gold)}
.dbr{list-style:none;padding:0;margin:0;display:grid;gap:6px;font-size:13px}.dbr li{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 12px;border:1px solid var(--line);border-radius:6px;background:#111114}.dbr span{color:var(--mute)}
.dbq{border:1px solid var(--line);border-radius:6px;background:#111114;margin-bottom:8px}.dbq summary{cursor:pointer;padding:10px 12px;font-weight:600}
.dbq pre{margin:0 12px 10px;padding:12px;background:#0a0a0b;border:1px solid var(--line);border-radius:6px;overflow:auto;font-size:12px;line-height:1.5;color:#e8e8ea}.dbq .btn{margin:0 12px 12px}
</style><div class="more"><span>เบื้องหลังฐานข้อมูล</span></div>
<p class="sub">ข้อมูลส่วนนี้อ่านจากไฟล์ SQLite โดยตรง: ${D.tables.length} ตาราง รวม <b>${total.toLocaleString("th-TH")}</b> แถว · 🔑 Primary Key · 🔗 Foreign Key</p>
<div class="dbg">${D.tables.map(card).join("")}</div>
<h2 class="sec">ความสัมพันธ์ระหว่างตาราง (Foreign Key)</h2><ul class="dbr">${rel}</ul>
<h2 class="sec">คำสั่ง SQL JOIN ที่หน้าเว็บใช้</h2>${rep}`;
}

function view(){
 const st=standings().filter(t=>t.p>0);
 const stats=[["ทีม",S.teams.length],["นักแข่ง",S.players.length],["อุปกรณ์ที่พร้อมใช้",S.gear.filter(g=>g.status==="พร้อมใช้").length+"/"+S.gear.length],["รายการแข่ง",S.tours.length],["แมตช์ที่แข่งแล้ว",playedResults().length]];
 return`${hero()}
 ${matchStrip()}
 <div class="stats">${stats.map(s=>`<div class="stat"><b>${s[1]}</b><span>${s[0]}</span></div>`).join("")}</div>
 ${S.teams.length?`<div class="more"><span>ทีมพาร์ทเนอร์</span></div><p class="tsum"><b>${S.teams.length}</b> ทีม // <b>${new Set(S.teams.map(leagueOf).filter(Boolean)).size}</b> พื้นที่</p>${teamsByLeague(S.teams,{tools:false})}`:""}
 <div class="more" id="standings"><span>ตารางคะแนนและผู้เล่นเด่น</span></div><div class="grid2"><div><h2>ตารางคะแนนรวม</h2><p class="sub">รวมผลทุกการแข่งขันที่บันทึกไว้ ชนะ 3 แต้ม เสมอ 1 แต้ม แพ้ 0 แต้ม</p><div class="wrap">${st.length?rankList(st):'<div class="empty">ยังไม่มีผลการแข่งสำหรับจัดอันดับ</div>'}</div></div>
 <div><h2>ผู้เล่นเด่น</h2><p class="sub">K/D สูงสุดจากสถิติตัวละคร (เล่นอย่างน้อย 10 เกม)</p><div class="wrap tpw">${topPlayers()}</div></div></div>${charts(st)}${dbSection()}`;
}
/* ไทม์ไลน์ยาวกว่าจอ: เลื่อนให้เห็นรายการปัจจุบัน */
function onStart(){const w=document.querySelector(".tls"),n=w&&w.querySelector(".tl.now");if(n)w.scrollLeft=n.offsetLeft-w.offsetLeft-(w.clientWidth-n.offsetWidth)/2}
