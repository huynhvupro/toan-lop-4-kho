/* ===== CÁC MỤC CỦA APP: Hôm nay, Theo ngày, Theo tuần, Toán, Tiếng Việt, HSG ===== */
let TAB="nay",XEM=0; /* XEM: tuần đang xem ở mục Theo ngày */
const MUC=[["nay","🏠","Hôm nay"],["ngay","📅","Theo ngày"],["tuan","🗓️","Theo tuần"],["toan","➕","Toán"],["tv","📚","Tiếng Việt"],["hsg","🏆","HSG"]];
function mo(t){TAB=t;home()}
const thu2=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-(x.getDay()+6)%7);return x};
/* Tuần học hiện tại: tuần 1 bắt đầu từ thứ Hai đầu tiên kể từ ngày 5/9; học sinh có thể chỉnh lại cho khớp với lớp */
function tuanNay(){const n=thu2(new Date()),kep=w=>Math.min(35,Math.max(1,w)),cach=(a,b)=>Math.round((a-b)/6048e5);
 let o=null;try{o=JSON.parse(localStorage.getItem("toan4_tuan"))}catch(e){}
 if(o&&o.w){const w=o.w+cach(n,new Date(o.t));if(w>=1&&w<=43)return kep(w)}
 const h=new Date(),y=h.getMonth()>=7?h.getFullYear():h.getFullYear()-1,b=new Date(y,8,5);b.setDate(b.getDate()+(8-b.getDay())%7);return kep(cach(n,b)+1)}
function datTuan(w){try{localStorage.setItem("toan4_tuan",JSON.stringify({w:+w,t:+thu2(new Date())}))}catch(e){}XEM=0;home()}
const chonTuan=(v,f,them)=>`<select ${them||""} aria-label="Chọn tuần" onchange="${f}">${TOANW.map((_,i)=>`<option value="${i+1}" ${v==i+1?"selected":""}>Tuần ${i+1}${khoaTuan(i+1)?" (Pro)":""}</option>`).join("")}</select>`;
const tenBai=w=>[...new Set(TOANW[w-1])].filter(b=>!/^Luyện tập chung/.test(L[b][0])).map(b=>L[b][0]).join("; ")||"Luyện tập chung";
const LK=`<i class="lk">🔒 Pro</i>`;
const SO=()=>{try{return JSON.parse(localStorage.getItem("toan4_sai"))||[]}catch(e){return[]}};
const luuSo=a=>{try{localStorage.setItem("toan4_sai",JSON.stringify(a.slice(-60)))}catch(e){}};

/* ---- Thẻ phiếu bài ---- */
function theNgay(w,d,m){const h=hist(),k=`d_${w}_${d}_${m}`,v=h[k],kh=khoaTuan(w);
 return `<button class="ph ${m} ${kh?"khoa":""} ${v!=null?"xong":""}" onclick="lamNgay(${w},${d},'${m}')"><b>${m=="t"?"➕ Toán":"📚 Tiếng Việt"}</b><span>${m=="t"?`Bài ${TOANW[w-1][d]}. ${L[TOANW[w-1][d]][0]}`:`${TVN[d]}${d==0?`: ${DOCN[w-1].t}`:d==1?`: ${TVT[TVW[w-1][0]].n}`:d==3?`: ${TVT[TVW[w-1][1]].n}`:""}`}</span><em>${kh?LK:v!=null?`✓ Đã làm · ${v}%`:"Bắt đầu ›"}</em></button>`}
function theTuan(w,m){const h=hist(),v=h[`w_${w}_${m}`],kh=khoaTuan(w);
 return `<button class="ph ${m} ${kh?"khoa":""} ${v!=null?"xong":""}" onclick="lamTuan(${w},'${m}')"><b>${m=="t"?"➕ Toán":"📚 Tiếng Việt"}</b><span>${m=="t"?tenBai(w):`Đọc hiểu: ${DOCT[w-1].t}; ${TVT[TVW[w-1][0]].n}`}</span><em>${kh?LK:v!=null?`✓ ${v} điểm`:"12 câu ›"}</em></button>`}

/* ---- Trang chủ theo mục ---- */
function home(){
 clearInterval(timerId);S=null;document.body.classList.remove("choi");
 $("tabs").innerHTML=MUC.map(m=>`<button class="${m[0]==TAB?"on":""}" ${m[0]==TAB?'aria-current="page"':""} onclick="mo('${m[0]}')"><i>${m[1]}</i><span>${m[2]}</span></button>`).join("");
 app.innerHTML=({nay:mucNay,ngay:mucNgay,tuan:mucTuan,toan:mucToan,tv:mucTV,hsg:mucHSG})[TAB]()+`<p class="foot">${LIENHE}</p>`;window.scrollTo(0,0)}
function veDau(){if(S&&(S.qs.length&&!S.revealAll)&&!confirm("Thoát và bỏ bài làm?"))return;TAB="nay";home()}

function mucNay(){
 const h=hist(),w=tuanNay(),t=new Date().getDay(),nghi=t==0||t==6,d=t-1,so=SO().length;
 let x=`<section class="hero"><div><h2>Chào em! 👋</h2><p>${nghi?`Cuối tuần ${w}: em làm phiếu tuần để ôn lại những gì đã học nhé.`:`${NGAY[d]}, tuần ${w}. Mỗi ngày hai phiếu ngắn, khoảng 20 phút.`}</p><button class="bv ${isPro()?"on":""}" onclick="moPro()">${isPro()?"⭐ Bản Pro":"Bản Free · Nâng cấp Pro"}</button></div>
 <div class="stats"><div><b>${chuoi(h)}</b><span>ngày liên tiếp</span></div><div><b>${h._q||0}</b><span>câu đã làm</span></div><div><b>${h._c||0}</b><span>câu đúng</span></div></div></section>`;
 x+=`<h3 class="sec">${nghi?`🗓️ Phiếu ôn tuần ${w}`:"📅 Bài hôm nay"}</h3><div class="phs">${nghi?theTuan(w,"t")+theTuan(w,"v"):theNgay(w,d,"t")+theNgay(w,d,"v")}</div>`;
 if(khoaTuan(w))x+=`<p class="ghi">Bản Free mở đủ bài của tuần 1 và tuần 2. <button class="lkb" onclick="XEM=1;mo('ngay')">Làm thử tuần 1</button></p>`;
 x+=`<div class="tien"><b>Tuần ${w} của em</b><div class="cham">${NGAY.map((n,i)=>`<button onclick="XEM=0;mo('ngay')" aria-label="${n}"><small>${n.replace("Thứ ","")}</small><i class="${h[`d_${w}_${i}_t`]!=null?"t":""}"></i><i class="${h[`d_${w}_${i}_v`]!=null?"v":""}"></i></button>`).join("")}</div>
  <label class="chinh">Lớp em đang học ${chonTuan(w,"datTuan(this.value)")}</label></div>`;
 if(so)x+=`<button class="the sai" onclick="onSai()"><i>📒</i><span><b>Sổ câu sai: ${so} câu</b><small>Làm lại những câu em từng sai. Làm đúng thì câu đó được xoá khỏi sổ.</small></span></button>`;
 x+=`<h3 class="sec">Học thêm</h3><div class="grid g3">${[["toan","📝","Thi thử và luyện dạng Toán","4 đề thi theo kì, 17 dạng bài, 73 bài học"],["tv","📚","Ôn tập Tiếng Việt","Luyện từ và câu, đọc hiểu, tập làm văn"],["hsg","🏆","Toán nâng cao","11 chuyên đề và đề thử sức học sinh giỏi"]].map(m=>`<button class="the" onclick="mo('${m[0]}')"><i>${m[1]}</i><span><b>${m[2]}</b><small>${m[3]}</small></span></button>`).join("")}</div>`;
 return x}

function mucNgay(){const w=XEM||tuanNay(),n=tuanNay();
 return `<div class="dau"><h3 class="sec">📅 Bài làm theo ngày</h3><div class="wk"><button onclick="XEM=${w-1};home()" ${w==1?"disabled":""} aria-label="Tuần trước">‹</button>${chonTuan(w,"XEM=+this.value;home()")}<button onclick="XEM=${w+1};home()" ${w==35?"disabled":""} aria-label="Tuần sau">›</button></div></div>
 <p class="ghi">${w==n?"Đây là tuần lớp em đang học. ":""}Mỗi ngày có một phiếu Toán và một phiếu Tiếng Việt. Em biết đúng sai ngay sau mỗi câu.</p>`+NGAY.map((t,d)=>`<section class="ngay"><h4>${t}</h4><div class="phs">${theNgay(w,d,"t")}${theNgay(w,d,"v")}</div></section>`).join("")}

function mucTuan(){const n=tuanNay(),g=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i).map(w=>`<section class="ngay ${w==n?"nay":""}" id="tw${w}"><h4>Tuần ${w}${w==n?` <small>đang học</small>`:""}</h4><div class="phs">${theTuan(w,"t")}${theTuan(w,"v")}</div></section>`).join("");
 return `<div class="dau"><h3 class="sec">🗓️ Bài làm theo tuần</h3><button class="btn sm" onclick="$('tw${n}').scrollIntoView({behavior:'smooth',block:'center'})">Đến tuần ${n}</button></div><p class="ghi">Mỗi phiếu 12 câu, làm xong mới chấm điểm trên thang 10. Phiếu Toán có 2 câu nâng cao, phiếu Tiếng Việt có bài đọc và một đề viết.</p>
 <h3 class="sec">Học kì 1</h3>${g(1,18)}<h3 class="sec">Học kì 2</h3>${g(19,35)}`}

const theDang=(k,t,kh,f,mo_)=>{const v=hist()["t_"+k];return `<button class="topic ${kh?"khoa":""}" style="--c:${t.c}" onclick="${f}"><span class="ti">${t.i}</span><b>${t.n}</b><small>${kh?LK:mo_||""}</small>${v!=null?`<span class="bst">Tốt nhất: ${v}%</span>`:""}</button>`};
const chonSo=()=>`<label>Số câu mỗi lượt <select onchange="CFG.n=+this.value">${[5,10,15,20,30,40].map(n=>`<option ${CFG.n==n?"selected":""}>${n}</option>`).join("")}</select></label>`;
function mucToan(){const h=hist();
 let x=`<h3 class="sec">📝 Thi thử theo kì</h3><div class="grid g2">`;
 for(const k in EXAMS){const e=EXAMS[k];
  x+=`<button class="exam ${khoaDe(k)?"khoa":""}" style="--g:linear-gradient(135deg,${e.col})" onclick="startExam('${k}')"><span class="ei">${e.icon}</span><span><b>${e.name}${khoaDe(k)?` ${LK}`:""}</b><span class="ed">${e.desc}</span>
   <span class="meta"><span>${e.n} câu (có ${NHARD} câu nâng cao)</span><span>⏱ ${e.min} phút</span>${h[k]!=null?`<span class="bst">⭐ Cao nhất ${h[k]}</span>`:""}</span></span></button>`}
 x+=`</div><h3 class="sec">📘 Luyện theo bài học</h3><div class="own"><select id="bai" aria-label="Chọn bài học" class="rong">${Object.keys(L).map(b=>`<option value="${b}">Bài ${b}. ${L[b][0]}${khoaBai(b)?" (Pro)":""}</option>`).join("")}</select><button class="chk" onclick="lamBai(+$('bai').value)">Làm 10 câu</button></div>
 <h3 class="sec">🎯 Tổng ôn theo dạng bài</h3>
 <div class="opts2"><label>Học kì <select onchange="CFG.term=this.value;home()"><option value="all" ${CFG.term=="all"?"selected":""}>Cả năm</option><option value="hk1" ${CFG.term=="hk1"?"selected":""}>Học kì 1</option><option value="hk2" ${CFG.term=="hk2"?"selected":""}>Học kì 2</option></select></label>${chonSo()}</div><div class="grid g3">`;
 const terms=TERMF[CFG.term],bk=bank();
 for(const k in TOPICS){const cnt=bk.filter(b=>b.topic==k&&terms.includes(b.term)).length;if(cnt)x+=theDang(k,TOPICS[k],khoaDang(k),`startTopic('${k}')`,`${cnt} câu trong ngân hàng`)}
 return x+`</div><div class="own"><b>✍️ Tự nhập phép chia để luyện từng bước ${isPro()?"":LK}</b><input id="oa" inputmode="numeric" value="41257" aria-label="Số bị chia"> : <input id="ob" inputmode="numeric" value="12" aria-label="Số chia" style="width:80px"><select id="om" aria-label="Mức độ"><option value="all">Điền tất cả các ô</option><option value="some">Khuyết một nửa số ô</option></select><button class="chk" onclick="ownDiv()">Bắt đầu</button><span class="er" id="oe"></span></div>
 <p class="foot">${isPro()?`Ngân hàng hiện có ${fmt(BANK.length)} câu.`:`Bản Free có ${fmt(bk.length)} câu, bản Pro có ${fmt(BANK.length)} câu.`} Mỗi đề rút ngẫu nhiên 15 câu từ ngân hàng của kì đó.</p>`}

const soTay=(T,M)=>Object.keys(T).filter(k=>M[k]).map(k=>`<details class="st"><summary>${T[k].i} ${T[k].n}</summary><p>${M[k]}</p></details>`).join("");
function mucTV(){
 let x=`<h3 class="sec">🎯 Ôn theo chủ đề</h3><div class="opts2">${chonSo()}</div><div class="grid g3">`;
 for(const k in TVT)if(k!="v_dh")x+=theDang(k,TVT[k],khoaTV(k),`lamTV('${k}')`);
 x+=`</div><h3 class="sec">📖 Đọc hiểu</h3><p class="ghi">70 bài đọc theo 35 tuần: bài ngắn có 3 câu hỏi, bài dài có 5 câu hỏi.</p><div class="own"><select id="bd" aria-label="Chọn bài đọc" class="rong">${DOCN.map((d,i)=>[["n",d,"ngắn"],["d",DOCT[i],"dài"]].map(([l,b,t])=>`<option value="${l}${i+1}">Tuần ${i+1} (${t}): ${b.t}${khoaTuan(i+1)?" (Pro)":""}</option>`).join("")).join("")}</select><button class="chk" onclick="lamDoc($('bd').value)">Đọc và trả lời</button></div>
 <h3 class="sec">📝 Tập làm văn</h3><p class="ghi">Mỗi tuần một đề có gợi ý dàn ý. Bài viết được lưu ngay trên máy.</p><div class="own"><select id="tl" aria-label="Chọn đề viết" class="rong">${VIET.map((v,i)=>`<option value="${i+1}">Tuần ${i+1}: ${v[0].replace(/<[^>]+>/g,"")}${khoaTuan(i+1)?" (Pro)":""}</option>`).join("")}</select><button class="chk" onclick="moViet(+$('tl').value)">Viết bài</button></div>
 <h3 class="sec">📒 Sổ tay kiến thức</h3>${soTay(TVT,TVTIP)}`;return x}

function mucHSG(){const v=hist().hsg;
 let x=`<h3 class="sec">🏆 Toán nâng cao cho học sinh giỏi</h3><button class="exam ${isPro()?"":"khoa"}" style="--g:linear-gradient(135deg,#7c3aed,#db2777)" onclick="thiHSG()"><span class="ei">🥇</span><span><b>Đề thử sức học sinh giỏi${isPro()?"":` ${LK}`}</b><span class="ed">10 câu rút từ các chuyên đề, mỗi lần làm là một đề mới.</span><span class="meta"><span>10 câu</span><span>⏱ 45 phút</span>${v!=null?`<span class="bst">⭐ Cao nhất ${v}</span>`:""}</span></span></button>
 <h3 class="sec">Luyện theo chuyên đề</h3><p class="ghi">Mỗi lượt 8 câu, số liệu đổi mới mỗi lần làm. Em nên học lần lượt từ chuyên đề 1.</p><div class="grid g3">`;
 for(const k in HSG)x+=theDang(k,HSG[k],khoaHSG(k),`lamHSG('${k}')`);
 return x+`</div><h3 class="sec">📒 Cách làm từng chuyên đề</h3>${soTay(HSG,HTIP)}`}

/* ---- Mở bài làm ---- */
/* o: ten, icon, hk (khoá lưu kết quả), again (lệnh làm lại), viet, left */
const batDau=(mode,qs,o)=>{S={mode,qs,ans:{},rv:{},revealAll:false,...o};clearInterval(timerId);
 if(S.left)timerId=setInterval(()=>{S.left--;const t=$("tm");if(t){t.textContent="⏱ "+mm(S.left);if(S.left<300)t.classList.add("warn")}if(S.left<=0)finishExam()},1000);
 renderPlay()};
const luot=k=>hist()["l_"+k]||0;
const deViet=w=>({de:VIET[w-1][0],goi:VIET[w-1][1],key:"w"+w});
const PROT="Bản Free mở tuần 1 và tuần 2. Các tuần còn lại có ở bản Pro.";
function lamNgay(w,d,m){if(khoaTuan(w))return moPro(PROT);const k=`d_${w}_${d}_${m}`;
 batDau("topic",phieuNgay(w,d,m,luot(k)),{icon:m=="t"?"➕":"📚",ten:`${m=="t"?"Toán":"Tiếng Việt"}, ${NGAY[d].toLowerCase()} tuần ${w}`,hk:k,phieu:true,again:`lamNgay(${w},${d},'${m}')`,viet:m=="v"&&d==4?deViet(w):null})}
function lamTuan(w,m){if(khoaTuan(w))return moPro(PROT);const k=`w_${w}_${m}`;
 batDau("exam",phieuTuan(w,m,luot(k)),{icon:"🗓️",ten:`Phiếu ${m=="t"?"Toán":"Tiếng Việt"} tuần ${w}`,hk:k,phieu:true,again:`lamTuan(${w},'${m}')`,viet:m=="v"?deViet(w):null})}
function lamBai(b){if(khoaBai(b))return moPro(PROT);batDau("topic",layBai([b],10),{icon:"📘",ten:`Bài ${b}. ${L[b][0]}`,hk:"b_"+b,again:`lamBai(${b})`})}
function lamTV(k){if(khoaTV(k))return moPro("Chủ đề Tiếng Việt này có ở bản Pro.");batDau("topic",layTV(k,CFG.n),{icon:TVT[k].i,ten:TVT[k].n,hk:"t_"+k,again:`lamTV('${k}')`})}
function lamDoc(v){const w=+v.slice(1),d=(v[0]=="n"?DOCN:DOCT)[w-1];if(khoaTuan(w))return moPro(PROT);batDau("topic",docHoi(d),{icon:"📖",ten:`Đọc hiểu: ${d.t}`,hk:"doc_"+v,again:`lamDoc('${v}')`})}
function lamHSG(k){if(khoaHSG(k))return moPro("Bản Free mở chuyên đề 1. Các chuyên đề còn lại có ở bản Pro.");batDau("topic",layHSG([k],8),{icon:"🏆",ten:HSG[k].n,hk:"t_"+k,again:`lamHSG('${k}')`})}
function thiHSG(){if(!isPro())return moPro("Đề thử sức học sinh giỏi có ở bản Pro.");batDau("exam",layHSG(shuffle(Object.keys(HSG)),10),{icon:"🥇",ten:"Đề thử sức học sinh giỏi",hk:"hsg",again:"thiHSG()",left:45*60})}
function onSai(){const a=SO();if(!a.length)return mo("nay");batDau("topic",shuffle(a).sort((x,y)=>(x.doc?x.doc.t:"").localeCompare(y.doc?y.doc.t:"")).slice(0,15),{icon:"📒",ten:"Sổ câu sai",again:"onSai()"})}

/* ---- Tập làm văn ---- */
const DOVIET=["Đúng yêu cầu của đề","Đủ mở đầu (mở bài), triển khai (thân bài), kết thúc (kết bài)","Có hình ảnh, từ ngữ gợi tả hoặc cảm xúc của em","Viết hoa, dấu câu đúng","Đã đọc lại và sửa lỗi chính tả"];
const vietHTML=v=>{let t="";try{t=localStorage.getItem("toan4_viet_"+v.key)||""}catch(e){}
 return `<section class="viet"><h3>📝 Đề viết của tuần</h3><p class="de">${v.de}</p><details open><summary>Gợi ý</summary><ul>${v.goi.map(g=>`<li>${g}</li>`).join("")}</ul></details>
 <textarea rows="9" aria-label="Bài viết của em" placeholder="Em viết bài ở đây, hoặc viết vào vở..." oninput="luuViet('${v.key}',this.value)">${esc(t)}</textarea><p class="ghi" id="sv">${t?demTu(t)+" từ, đã lưu trên máy.":"Bài viết tự lưu trên máy, không tính điểm."}</p>
 <details><summary>Tự kiểm tra trước khi nộp cho thầy cô</summary>${DOVIET.map(d=>`<label class="dk"><input type="checkbox"> ${d}</label>`).join("")}</details></section>`};
const demTu=t=>(t.trim().match(/\S+/g)||[]).length;
function luuViet(k,t){let ok=true;try{localStorage.setItem("toan4_viet_"+k,t)}catch(e){ok=false}const e=$("sv");if(e)e.textContent=ok?`${demTu(t)} từ, đã lưu trên máy.`:"Máy không lưu được, em hãy chép bài vào vở nhé."}
function moViet(w){if(khoaTuan(w))return moPro(PROT);S={qs:[],viet:deViet(w)};document.body.classList.add("choi");
 app.innerHTML=vietHTML(S.viet)+`<div class="actions"><button class="btn green" onclick="home()">Xong</button></div>`;window.scrollTo(0,0)}

/* ---- Chuỗi ngày học và sổ câu sai ---- */
const nd=d=>`${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`;
const homQua=()=>{const d=new Date();d.setDate(d.getDate()-1);return nd(d)};
const chuoi=h=>h._d==nd(new Date())||h._d==homQua()?h._s||0:0;
function ghiNgay(){const h=hist(),n=nd(new Date());if(h._d==n)return;const s=h._d==homQua()?(h._s||0)+1:1;setHist("_s",()=>s);setHist("_d",()=>n)}
const idCau=q=>q.q+(q.multi?q.multi.join():"");
function ghiSo(){const a=SO(),m=new Map(a.map(q=>[idCau(q),q]));
 S.qs.forEach((q,i)=>{if(S.custom)return;const id=idCau(q);if(isOk(q,S.ans[i]))m.delete(id);else if(answered(i)){m.delete(id);m.set(id,q)}});luuSo([...m.values()])}
home();
