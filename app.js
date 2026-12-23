/* Giao diện & logic ứng dụng */
const TOPICS={
 doc:{n:"Đọc, viết, cấu tạo số",i:"🔢",c:"#6366f1"},
 ss:{n:"So sánh & làm tròn số",i:"⚖️",c:"#0ea5e9"},
 tinh:{n:"Bốn phép tính & tìm x",i:"➕",c:"#10b981"},
 dc:{n:"Đặt tính chia – điền từng bước",i:"✍️",c:"#2563eb"},
 dn:{n:"Đặt tính nhân – điền từng bước",i:"✖️",c:"#b45309"},
 tbc:{n:"Trung bình cộng",i:"📊",c:"#f59e0b"},
 th:{n:"Tổng – hiệu",i:"🧮",c:"#ec4899"},
 dv:{n:"Đơn vị đo",i:"📏",c:"#8b5cf6"},
 hh:{n:"Hình học",i:"📐",c:"#14b8a6"},
 cd:{n:"Dấu hiệu chia hết",i:"✂️",c:"#ef4444"},
 ps:{n:"Phân số",i:"🍰",c:"#f97316"},
 tl:{n:"Tỉ số, tổng/hiệu – tỉ, bản đồ",i:"🗺️",c:"#06b6d4"},
 tk:{n:"Biểu đồ & số liệu",i:"📈",c:"#0891b2"},
 lv:{n:"Toán có lời văn",i:"📖",c:"#84cc16"},
 lv3:{n:"⭐ Toán nhiều phép tính (nâng cao)",i:"🧩",c:"#dc2626"},
 th3:{n:"⭐ Tổng – hiệu nâng cao (3 bước)",i:"🎯",c:"#be185d"},
 td:{n:"⭐ Toán tư duy (nâng cao)",i:"💡",c:"#7c3aed"}};
const HARD=["lv3","th3","td"];
/* Mẹo ghi nhớ theo dạng bài – hiện dưới lời giải câu sai */
const TIPS={
 doc:"Đọc, viết số theo từng lớp (đơn vị – nghìn – triệu), mỗi lớp có 3 hàng. Giá trị của một chữ số phụ thuộc vào hàng mà nó đứng.",
 ss:"So sánh từ hàng cao nhất sang phải. Làm tròn: nhìn chữ số ngay bên phải hàng cần làm tròn – từ 5 trở lên thì làm tròn lên, dưới 5 thì làm tròn xuống.",
 tinh:"Nhân, chia trước – cộng, trừ sau; có ngoặc thì tính trong ngoặc trước. Đặt tính thẳng hàng, nhớ đúng. Tìm x: xác định x là thành phần nào của phép tính.",
 dc:"Mỗi lượt chia làm đủ 4 việc: CHIA – NHÂN – TRỪ – HẠ. Số dư ở mỗi lượt luôn phải bé hơn số chia. Hạ một chữ số thì phải viết một chữ số vào thương (không chia được thì viết 0).",
 dn:"Nhân từ phải sang trái, nhớ đúng. Tích riêng thứ hai viết lùi sang trái một cột so với tích riêng thứ nhất, rồi cộng hai tích riêng.",
 tk:"Đọc tên biểu đồ và đơn vị trước. Dóng ngang từ đỉnh cột sang trục số để đọc số liệu, ghi số ra nháp rồi mới tính.",
 tbc:"Trung bình cộng = Tổng các số : số các số. Muốn tìm tổng thì lấy trung bình cộng × số các số.",
 th:"Số lớn = (Tổng + Hiệu) : 2; Số bé = (Tổng − Hiệu) : 2. Tìm xong một số, lấy tổng trừ đi để được số kia và thử lại.",
 dv:"Đổi về cùng một đơn vị trước khi tính hoặc so sánh. Độ dài, khối lượng: hai đơn vị liền nhau gấp 10 lần; diện tích: gấp 100 lần.",
 hh:"Chu vi hình chữ nhật = (dài + rộng) × 2; diện tích = dài × rộng. Các cạnh phải cùng đơn vị đo, ghi đúng đơn vị (cm hay cm²).",
 cd:"Chia hết cho 2: tận cùng 0, 2, 4, 6, 8. Chia hết cho 5: tận cùng 0 hoặc 5. Chia hết cho 3 (cho 9): tổng các chữ số chia hết cho 3 (cho 9).",
 ps:"Quy đồng mẫu số trước khi cộng, trừ, so sánh. Chia cho một phân số = nhân với phân số đảo ngược. Nhớ rút gọn kết quả.",
 tl:"Tổng – tỉ, hiệu – tỉ: vẽ sơ đồ, tìm tổng (hiệu) số phần → giá trị một phần → từng số. Bản đồ: độ dài thật = độ dài trên bản đồ × mẫu số tỉ lệ, rồi đổi đơn vị.",
 lv:"Đọc kĩ đề, gạch chân cái đã cho và cái phải tìm. Trước khi ghi đáp số, đọc lại xem đề hỏi một phần hay cả hai phần.",
 lv3:"Bài nhiều bước: viết ra từng bước, mỗi bước tìm một đại lượng trung gian. Cuối cùng đọc lại câu hỏi xem đề hỏi gì.",
 th3:"Tìm tổng hoặc hiệu bị \"giấu\" trước (qua trung bình cộng, nửa chu vi, chuyển qua lại…). Chuyển k từ bên này sang bên kia thì hiệu thay đổi 2 × k. Hiệu số tuổi không đổi theo thời gian.",
 td:"Thử với số nhỏ, vẽ hình hoặc lập bảng để tìm quy luật. Cẩn thận bẫy: số khoảng cách = số cây − 1 (trồng một đầu) hoặc số cây + 1 (trồng hai đầu)."};
const EXAMS={
 gk1:{name:"Giữa học kỳ 1",icon:"🍂",desc:"Số đến lớp triệu, làm tròn, biểu thức chứa chữ, yến – tạ – tấn, m² – dm² – mm², góc, toán 3 bước",terms:[1],n:15,min:40,col:"#f59e0b,#ef4444",
  plan:{doc:3,ss:2,tinh:2,dv:2,hh:1,lv:1,th:1}},
 ck1:{name:"Cuối học kỳ 1",icon:"❄️",desc:"Toàn bộ HK1: số lớp triệu, cộng trừ nhân chia, tính thuận tiện, đơn vị đo, hình thoi – bình hành, tổng – hiệu",terms:[1,2],n:15,min:40,col:"#3b82f6,#6366f1",
  plan:{doc:2,ss:1,tinh:2,dc:1,dv:2,hh:2,th:1,lv:1}},
 gk2:{name:"Giữa học kỳ 2",icon:"🌸",desc:"Dấu hiệu chia hết, phân số, diện tích, hình bình hành, hình thoi, biểu đồ, đặt tính chia",terms:[3],n:15,min:35,col:"#ec4899,#a855f7",
  plan:{cd:2,ps:4,hh:2,dv:1,lv:1,tk:1,dc:1}},
 ck2:{name:"Cuối học kỳ 2",icon:"☀️",desc:"Phân số, tỉ số, tổng/hiệu – tỉ, bản đồ, biểu đồ, đặt tính chia và tổng hợp",terms:[3,4],n:15,min:40,col:"#10b981,#06b6d4",
  plan:{ps:3,tl:3,cd:1,hh:1,dv:1,lv:1,tk:1,dc:1}}};
const NHARD=3; /* số câu nâng cao mỗi đề */
const TERMF={all:[1,2,3,4],hk1:[1,2],hk2:[3,4]};
const $=id=>document.getElementById(id);
let S=null,timerId=null,CFG={n:15,term:"all"};
const app=$("app");
const hist=()=>JSON.parse(localStorage.getItem("toan4")||"{}");
const setHist=(k,f)=>{const h=hist();h[k]=f(h[k]);localStorage.setItem("toan4",JSON.stringify(h))};
const mm=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");

/* ---- chấm đáp án ---- */
const norm=s=>String(s).replace(/[\s.,]/g,"").toLowerCase();
function pf(s){s=String(s).trim().replace(/\s+/g,"");const m=s.match(/^(\d+)\/(\d+)$/);if(m&&+m[2])return[+m[1],+m[2]];return null}
function eqAns(a,b){const x=pf(a),y=pf(b);
  if(x&&(y||/^\d+$/.test(norm(b)))){const yy=y||[+norm(b),1];return x[0]*yy[1]==yy[0]*x[1]}
  if(y&&/^\d+$/.test(norm(a))){return +norm(a)*y[1]==y[0]}
  return norm(a)==norm(b)}
/* đáp số là số tự nhiên: bỏ đơn vị học sinh ghi thêm phía sau (vd "50 kg", "120 cm²") */
const bareNum=(q,a)=>/^\d+$/.test(norm(q.ans))?String(a).trim().replace(/^([\d\s.,]*\d)\s*[^\d\s.,\/+\-:×x*][^\d]*$/,"$1"):a;
/* đề yêu cầu rút gọn thì phân số phải tối giản */
const unreduced=(q,a)=>{if(q.opts||q.kind||!/rút gọn|tối giản/i.test(q.q))return false;const f=pf(a);return !!f&&gcd(f[0],f[1])!=1};
const cellsOk=(q,a)=>q.blank.filter(c=>a&&a[c]===q.cells[c].v).length;
function isOk(q,a){if(a==null||a==="")return false;
  if(q.kind)return cellsOk(q,a)==q.blank.length;
  if(q.opts)return a===q.ans;
  return eqAns(bareNum(q,a),q.ans)&&!unreduced(q,a)}

/* ---- Trang chủ ---- */
function home(){
 clearInterval(timerId);S=null;const h=hist();
 const done=h._n||0;
 let x=`<section class="hero"><div><h2>Chào bạn nhỏ! 👋</h2><p>Hôm nay mình cùng luyện Toán nhé. Chọn một đề thi thử hoặc ôn theo dạng bài.</p><button class="bv ${isPro()?"on":""}" onclick="moPro()">${isPro()?"⭐ Bản Pro":"Bản Free · Nâng cấp Pro"}</button></div>
 <div class="stats"><div><b>${done}</b><span>lượt làm bài</span></div><div><b>${h._q||0}</b><span>câu đã làm</span></div><div><b>${h._c||0}</b><span>câu đúng</span></div></div></section>`;
 x+=`<h3 class="sec">📝 Thi thử theo kỳ</h3><div class="grid g2">`;
 for(const k in EXAMS){const e=EXAMS[k];
  x+=`<div class="exam ${khoaDe(k)?"khoa":""}" style="--g:linear-gradient(135deg,${e.col.split(",").join(",")})" onclick="startExam('${k}')">
   <div class="ei">${e.icon}</div><div><b>${e.name}${khoaDe(k)?` <i class="lk">🔒 Pro</i>`:""}</b><p>${e.desc}</p>
   <div class="meta"><span>${e.n} câu (có ${NHARD} câu nâng cao)</span><span>⏱ ${e.min} phút</span>${h[k]!=null?`<span class="bst">⭐ Cao nhất ${h[k]}</span>`:""}</div></div></div>`}
 x+=`</div><h3 class="sec">🎯 Tổng ôn theo dạng bài</h3>
 <div class="opts2"><label>Học kỳ <select onchange="CFG.term=this.value;home()">
  <option value="all" ${CFG.term=="all"?"selected":""}>Cả năm</option><option value="hk1" ${CFG.term=="hk1"?"selected":""}>Học kỳ 1</option><option value="hk2" ${CFG.term=="hk2"?"selected":""}>Học kỳ 2</option></select></label>
  <label>Số câu mỗi lượt <select onchange="CFG.n=+this.value">${[5,10,15,20,30,40].map(n=>`<option ${CFG.n==n?"selected":""}>${n}</option>`).join("")}</select></label></div>
 <div class="grid g3">`;
 const terms=TERMF[CFG.term];
 for(const k in TOPICS){
  const cnt=bank().filter(b=>b.topic==k&&terms.includes(b.term)).length;
  if(!cnt)continue;const t=TOPICS[k];
  x+=`<div class="topic ${khoaDang(k)?"khoa":""}" style="--c:${t.c}" onclick="startTopic('${k}')"><div class="ti">${t.i}</div><b>${t.n}</b>
   <small>${khoaDang(k)?`<i class="lk">🔒 Pro</i>`:`${cnt} câu trong ngân hàng`}</small>${h["t_"+k]!=null?`<span class="bst">Tốt nhất: ${h["t_"+k]}%</span>`:""}</div>`}
 x+=`</div><div class="own"><b>✍️ Tự nhập phép chia để luyện từng bước ${isPro()?"":`<i class="lk">🔒 Pro</i>`}</b><input id="oa" inputmode="numeric" value="41257" aria-label="Số bị chia"> : <input id="ob" inputmode="numeric" value="12" aria-label="Số chia" style="width:80px"><select id="om" aria-label="Mức độ"><option value="all">Điền tất cả các ô</option><option value="some">Khuyết một nửa số ô</option></select><button class="chk" onclick="ownDiv()">Bắt đầu</button><span class="er" id="oe"></span></div><p class="foot">${isPro()?`Ngân hàng hiện có ${fmt(BANK.length)} câu.`:`Bản Free có ${fmt(bank().length)} câu, bản Pro có ${fmt(BANK.length)} câu.`} Mỗi đề rút ngẫu nhiên 15 câu từ ngân hàng của kỳ đó.<br>${LIENHE}</p>`;
 app.innerHTML=x;window.scrollTo(0,0);
}

/* ---- Đặt tính điền khuyết ---- */
const CLS={q:"cq",p:"cp",r:"cr",h:"ch",m:"cp"};
/* mode: "in" đang làm, "rev" đã chấm, "sol" lời giải đầy đủ */
function dtHTML(q,i,mode){
 const a=(i>=0&&S.ans[i])||{},bl=new Set(mode=="sol"?[]:q.blank);
 const cell=(c,id,row,col)=>{const pos=`style="grid-row:${row};grid-column:${col}"`;
  if(!bl.has(id))return `<span ${pos}>${c.v}</span>`;
  if(mode=="rev")return `<span class="${a[id]===c.v?"c-ok":"c-bad"}" ${pos}>${a[id]||"?"}</span>`;
  return `<input class="${CLS[c.role]}" id="k${i}_${id}" ${pos} inputmode="numeric" autocomplete="off" aria-label="${CELLN[c.role]}" value="${a[id]||""}" oninput="cellIn(${i},${id},this)" onkeydown="cellKey(event,${i},${id})" onfocus="this.select()">`};
 const T=(t,row,col)=>`<span style="grid-row:${row};grid-column:${col}">${t}</span>`,line=(row,c1,c2)=>`<span class="ln" style="grid-row:${row};grid-column:${c1}/${c2}"></span>`;
 if(q.kind=="mul"){const W=String(q.a*q.b).length,two=q.b>9,n=two?5:3;let x="";
  [...String(q.a)].reverse().forEach((d,j)=>x+=T(d,1,W+1-j));[...String(q.b)].reverse().forEach((d,j)=>x+=T(d,2,W+1-j));
  x+=T("×",2,1)+line(2,1,W+2);if(two)x+=T("+",4,1)+line(4,1,W+2);
  q.cells.forEach((c,id)=>x+=cell(c,id,3+c.row,c.col+2));
  return `<div class="dtw"><div class="dt"><div class="dg" style="grid-template-columns:repeat(${W+1},var(--w))">${x}</div></div></div>`}
 const s=String(q.a),st=divSteps(q.a,q.b);let L="",Q="";
 [...s].forEach((d,j)=>L+=T(d,1,j+2));
 st.forEach((t,k)=>{const c1=t.end-t.w+1;L+=T("−",2*k+2,c1+1)+line(2*k+2,c1+2,t.end+3)});
 q.cells.forEach((c,id)=>{if(c.role=="q")Q+=cell(c,id,1,c.col+1);else L+=cell(c,id,c.row+1,c.col+2)});
 return `<div class="dtw"><div class="dt"><div class="dg" style="grid-template-columns:repeat(${s.length+1},var(--w))">${L}</div><div class="dr"><div class="sc">${q.b}</div><div class="dg" style="grid-template-columns:repeat(${st.length},var(--w))">${Q}</div></div></div></div>`;
}
const CELLN={q:"chữ số ở thương",p:"tích",r:"số dư",h:"chữ số hạ xuống",m:"chữ số của tích"};
function cellIn(i,id,el){const v=el.value.replace(/\D/g,"").slice(-1);el.value=v;const a=S.ans[i]=S.ans[i]||{};
 if(v)a[id]=v;else delete a[id];if(!Object.keys(a).length)delete S.ans[i];upd();if(v)cellGo(i,id,1)}
function cellGo(i,id,d){const b=S.qs[i].blank,e=$("k"+i+"_"+b[b.indexOf(id)+d]);if(e)e.focus()}
function cellKey(e,i,id){
 if(e.key=="Enter")check(i);
 else if(e.key=="Backspace"&&!e.target.value){e.preventDefault();cellGo(i,id,-1)}
 else if(e.key=="ArrowRight"||e.key=="ArrowDown"){e.preventDefault();cellGo(i,id,1)}
 else if(e.key=="ArrowLeft"||e.key=="ArrowUp"){e.preventDefault();cellGo(i,id,-1)}}
/* Gợi ý cho ô đầu tiên còn trống hoặc đang sai (không cho biết đáp số) */
function dtHint(i){const q=S.qs[i],a=S.ans[i]||{},id=q.blank.find(c=>a[c]!==q.cells[c].v),el=$("ht"+i);
 if(id==null){el.innerHTML="👍 Các ô đều đúng rồi, em bấm Kiểm tra nhé!";el.hidden=false;return}
 const c=q.cells[id];let m;
 if(q.kind=="mul"){const u=q.b%10,t=Math.floor(q.b/10);
  m=q.b<10?`Nhân ${q.b} với từng chữ số của ${fmt(q.a)}, từ phải sang trái.`:c.row==0?`Tích riêng thứ nhất: lấy ${u} nhân với ${fmt(q.a)}, từ phải sang trái.`:c.row==1?`Tích riêng thứ hai: lấy ${t} nhân với ${fmt(q.a)}, viết lùi sang trái một cột.`:"Cộng hai tích riêng theo từng cột, từ phải sang trái. Nhớ cộng cả số nhớ."}
 else{const st=divSteps(q.a,q.b),t=st[c.k];
  m=`<b>Lượt chia ${c.k+1}.</b> `+(c.role=="q"?`CHIA: ${t.cur} chia ${q.b} được mấy? Tìm số lớn nhất để khi nhân với ${q.b} không vượt quá ${t.cur}.${t.cur<q.b?" Nếu số đem chia bé hơn số chia thì viết 0.":""}`
   :c.role=="p"?`NHÂN: lấy chữ số vừa viết ở thương nhân với ${q.b}.`:c.role=="r"?`TRỪ: lấy ${t.cur} trừ đi tích vừa tìm được. Số dư phải bé hơn ${q.b}.`:`HẠ: hạ chữ số tiếp theo của số bị chia (chữ số ở hàng trên cùng, thẳng cột với ô này).`)}
 el.innerHTML="💡 "+(a[id]?"Có một ô đang sai. ":"")+m;el.hidden=false;const e=$("k"+i+"_"+id);if(e)e.focus()}
/* Tự nhập phép chia */
function ownDiv(){if(!isPro())return moPro("Tự nhập phép chia có ở bản Pro.");
 const n=id=>+$(id).value.replace(/[\s.,]/g,""),a=n("oa"),b=n("ob"),er=$("oe");
 if(!Number.isInteger(a)||!Number.isInteger(b)||!b||!a){er.textContent="Em nhập đủ số bị chia và số chia nhé.";return}
 if(a>9999999||b>999||b<2){er.textContent="Số bị chia có nhiều nhất 7 chữ số, số chia từ 2 đến 999.";return}
 if(a<b){er.textContent="Số bị chia phải lớn hơn hoặc bằng số chia.";return}
 S={mode:"topic",key:"dc",custom:true,qs:[{id:"own",topic:"dc",term:0,...divQ(a,b,$("om").value=="all")}],ans:{},rv:{},revealAll:false};
 clearInterval(timerId);renderPlay()}

/* ---- Hiển thị câu hỏi ---- */
function qHTML(q,i){
 const a=S.ans[i],rev=S.revealAll||S.rv[i],ok=isOk(q,a),topic=S.mode=="topic";
 const t=TOPICS[q.topic];
 let x=`<div class="qc ${rev?(ok?"qok":"qbad"):""}" id="q${i}"><div class="qh"><span class="num">${i+1}</span><span class="tag" style="--c:${t.c}">${t.i} ${t.n}</span></div><p class="qt">${q.q}</p>`;
 if(q.opts){
  x+=`<div class="opts">`;
  q.opts.forEach((o,j)=>{let c="opt";
   if(rev){if(j==q.ans)c+=" ok";else if(a===j)c+=" bad"}else if(a===j)c+=" sel";
   x+=`<button class="${c}" ${rev?"disabled":""} onclick="choose(${i},${j})"><span class="l">${"ABCD"[j]}</span><span>${o}</span></button>`});
  x+=`</div>`;
 }else if(q.kind){
  if(!rev)x+=`<div class="lg">${q.kind=="div"?`<span style="color:#4f46e5"><i></i>Chia</span><span style="color:#b45309"><i></i>Nhân</span><span style="color:#047857"><i></i>Trừ</span><span style="color:#0369a1"><i></i>Hạ</span>`:"Điền từ phải sang trái."}</div>`;
  x+=dtHTML(q,i,rev?"rev":"in");
  if(topic&&!rev)x+=`<div class="dbtn"><button class="chk" onclick="check(${i})">Kiểm tra</button><button class="chk hb" onclick="dtHint(${i})">Gợi ý</button></div><div class="hintb" id="ht${i}" hidden></div>`;
 }else{
  x+=`<div class="inrow"><input class="ans ${rev?(ok?"ok":"bad"):""}" id="in${i}" value="${a??""}" placeholder="Nhập đáp án..." autocomplete="off" ${rev?"disabled":""} oninput="S.ans[${i}]=this.value;upd()" onkeydown="if(event.key==='Enter')check(${i})">${topic&&!rev?`<button class="chk" onclick="check(${i})">Kiểm tra</button>`:""}</div>`;
 }
 if(rev){
  if(ok)x+=`<div class="exp g">✔ Chính xác!<br><span>${q.exp||""}</span></div>`;
  else{const mine=q.kind?`<b>đúng ${cellsOk(q,a)}/${q.blank.length} ô</b>`:answered(i)?`<b class="wr">${q.opts?q.opts[a]:a}</b>`:`<i>Em chưa làm câu này</i>`;
   x+=`<div class="exp r"><div class="cmp"><span>✘ Bài làm của em: ${mine}</span><span>✔ Đáp án đúng: <b class="rt">${q.opts?q.opts[q.ans]:/^\d{4,}$/.test(q.ans)?fmt(q.ans):q.ans}</b></span></div>${unreduced(q,a)&&eqAns(a,q.ans)?`<div class="tip" style="margin:0 0 8px">Phân số của em có giá trị đúng nhưng <b>chưa rút gọn</b> đến tối giản.</div>`:""}
    <div class="sol"><b>📖 Lời giải:</b>${q.kind?dtHTML(q,-1,"sol"):"<br>"}${q.exp||"(chưa có lời giải)"}</div>${TIPS[q.topic]?`<div class="tip">💡 <b>Ghi nhớ:</b> ${TIPS[q.topic]}</div>`:""}</div>`}
 }
 return x+`</div>`;
}
function repaint(i){const e=$("q"+i);if(e)e.outerHTML=qHTML(S.qs[i],i)}
function choose(i,j){
 if(S.revealAll||S.rv[i])return;
 S.ans[i]=j;if(S.mode=="topic")S.rv[i]=true;
 repaint(i);upd();
}
function check(i){
 if(S.mode!="topic"||S.rv[i])return;
 if(S.qs[i].kind&&!S.ans[i]){dtHint(i);return}
 if(S.ans[i]==null||S.ans[i]==="")return;
 const q=S.qs[i];
 if(q.kind){const left=q.blank.filter(c=>!S.ans[i][c]);
  if(left.length){const el=$("ht"+i);el.innerHTML=`Em còn ${left.length} ô chưa điền.`;el.hidden=false;const e=$("k"+i+"_"+left[0]);if(e)e.focus();return}}
 S.rv[i]=true;repaint(i);upd();
}
function go(i){const e=$("q"+i);if(e)e.scrollIntoView({behavior:"smooth",block:"center"})}
function answered(i){const a=S.ans[i];return a!=null&&a!==""}
function upd(){
 if(!S||S.revealAll)return;
 const n=S.qs.length;let d=0;
 S.qs.forEach((q,i)=>{const a=answered(i);if(a)d++;const c=$("c"+i);if(c)c.className="chip"+(a?" done":"")+(S.mode=="topic"&&S.rv[i]?(isOk(q,S.ans[i])?" good":" wrong"):"")});
 $("pg").style.width=(d/n*100)+"%";$("cnt").textContent=`${d}/${n}`;
}
function navHTML(){return `<div class="nav">${S.qs.map((q,i)=>`<a class="chip" id="c${i}" onclick="go(${i})">${i+1}</a>`).join("")}</div>`}

/* ---- Thi thử ---- */
function startExam(k){
 if(khoaDe(k))return moPro(`Đề ${EXAMS[k].name} có ở bản Pro.`);
 const e=EXAMS[k];
 const pool=bank().filter(b=>e.terms.includes(b.term));
 const hp=pool.filter(q=>HARD.includes(q.topic)),np=pool.filter(q=>!HARD.includes(q.topic)),nh=Math.min(NHARD,hp.length);
 /* lấy theo ma trận đề (plan), thiếu thì bù ngẫu nhiên từ các dạng khác */
 let base=[];const used=new Set();
 if(e.plan)for(const t in e.plan){const tp=np.filter(q=>q.topic==t&&!used.has(q.q)),c=e.plan[t];
  /* mỗi mạch: khoảng một nửa trắc nghiệm, một nửa điền đáp số (giống đề thật) */
  let got=pickBalanced(tp.filter(q=>q.opts),Math.ceil(c/2));got=got.concat(pickBalanced(tp.filter(q=>!q.opts),c-got.length));
  if(got.length<c)got=got.concat(pickBalanced(tp.filter(q=>!got.includes(q)),c-got.length));
  got.forEach(q=>used.add(q.q));base=base.concat(got)}
 if(base.length<e.n-nh){const more=pickBalanced(np.filter(q=>!used.has(q.q)),e.n-nh-base.length);base=base.concat(more)}
 base=base.slice(0,e.n-nh);
 /* trắc nghiệm trước, tự luận (điền đáp số) sau, nâng cao cuối đề */
 const qs=shuffle(base.filter(q=>q.opts)).concat(shuffle(base.filter(q=>!q.opts)),pickBalanced(hp,nh));
 S={mode:"exam",key:k,qs,ans:{},rv:{},revealAll:false,left:e.min*60};
 clearInterval(timerId);
 timerId=setInterval(()=>{S.left--;const t=$("tm");if(t){t.textContent="⏱ "+mm(S.left);if(S.left<300)t.classList.add("warn")}if(S.left<=0)finishExam()},1000);
 renderPlay();
}
function renderPlay(){
 const exam=S.mode=="exam";
 const title=exam?`${EXAMS[S.key].icon} ${EXAMS[S.key].name}`:S.retry?`🔁 Làm lại các câu sai`:`${TOPICS[S.key].i} ${TOPICS[S.key].n}`;
 let x=`<div class="topbar"><div class="tb1"><b>${title}</b><span id="cnt">0/${S.qs.length}</span>${exam?`<span class="timer" id="tm">⏱ ${mm(S.left)}</span>`:`<span class="hint">Chọn/nhập đáp án để xem kết quả ngay</span>`}</div>
  <div class="progress"><i id="pg"></i></div>${navHTML()}</div>`;
 S.qs.forEach((q,i)=>x+=qHTML(q,i));
 x+=`<div class="actions"><button class="btn green" onclick="${exam?"if(confirm('Nộp bài?'))finishExam()":"finishTopic()"}">${exam?"✅ Nộp bài":"🏁 Hoàn thành"}</button><button class="btn sec" onclick="if(confirm('Thoát và bỏ bài làm?'))home()">Thoát</button></div>`;
 app.innerHTML=x;window.scrollTo(0,0);upd();
}
function summary(){
 const n=S.qs.length,by={};let c=0;
 S.qs.forEach((q,i)=>{const o=isOk(q,S.ans[i]);if(o)c++;const b=by[q.topic]=by[q.topic]||[0,0];b[1]++;if(o)b[0]++});
 return {n,c,by};
}
function resultHTML(title,again){
 const {n,c,by}=summary(),pct=Math.round(c/n*100),sc=Math.round(c/n*100)/10;
 const msg=pct>=90?["🏆","Xuất sắc! Bạn làm rất tốt!"]:pct>=70?["🌟","Khá tốt! Ôn thêm chút nữa là hoàn hảo."]:pct>=50?["💪","Cố lên! Hãy xem lại các câu sai nhé."]:["📚","Đừng nản! Luyện thêm theo từng dạng bài nhé."];
 let x=`<div class="result"><div class="emo">${msg[0]}</div><h2>${title}</h2>
  <div class="ring" style="--p:${pct}"><div><b>${S.mode=="exam"?sc:pct+"%"}</b><span>${S.mode=="exam"?"điểm":"đúng"}</span></div></div>
  <p>Đúng <b class="gr">${c}</b>/${n} câu — ${msg[1]}</p><div class="bytopic">`;
 for(const k in by){const [a,b]=by[k],t=TOPICS[k];x+=`<div class="brow"><span>${t.i} ${t.n}</span><div class="bar2"><i style="width:${a/b*100}%;background:${t.c}"></i></div><em>${a}/${b}</em></div>`}
 x+=`</div><div class="actions"><button class="btn" onclick="${again}">🔄 Làm lại bộ mới</button><button class="btn sec" onclick="home()">🏠 Trang chủ</button>${n-c?`<button class="btn amber" onclick="retryWrong()">🔁 Làm lại ${n-c} câu sai</button>`:""}</div></div><div id="rv"></div>`;
 return x;
}
function renderReview(){
 const nw=S.qs.filter((q,i)=>!isOk(q,S.ans[i])).length;
 let x="";S.qs.forEach((q,i)=>{if(!S.onlyWrong||!isOk(q,S.ans[i]))x+=qHTML(q,i)});
 const head=S.onlyWrong?`📖 Lời giải các câu làm sai (${nw} câu)`:`📋 Xem lại toàn bộ bài làm`;
 const tg=`<button class="btn sec sm" onclick="toggleWrong()">${S.onlyWrong?"Xem tất cả các câu":"Chỉ xem câu sai"}</button>`;
 $("rv").innerHTML=`<div class="rvh"><h3 class="sec">${head}</h3>${tg}</div>`+(S.onlyWrong?`<p class="rvnote">Em đọc kĩ lời giải và phần ghi nhớ, sau đó bấm <b>🔁 Làm lại câu sai</b> để luyện lại nhé.</p>`:"")
  +(x||`<div class="qc qok"><p class="qt">🎉 Bạn không sai câu nào!</p></div>`);
}
function toggleWrong(){S.onlyWrong=!S.onlyWrong;renderReview()}
/* Làm lại riêng các câu sai (chấm ngay từng câu) */
function retryWrong(){
 const qs=S.qs.filter((q,i)=>!isOk(q,S.ans[i]));if(!qs.length)return;
 const origin=S.origin||{mode:S.mode,key:S.key};
 S={mode:"topic",retry:true,origin,key:S.key,qs,ans:{},rv:{},revealAll:false};
 clearInterval(timerId);renderPlay();
}
function recordStats(){const {n,c}=summary();setHist("_n",v=>(v||0)+1);setHist("_q",v=>(v||0)+n);setHist("_c",v=>(v||0)+c)}
function finishExam(){
 clearInterval(timerId);S.revealAll=true;S.onlyWrong=true;
 const {n,c}=summary(),sc=Math.round(c/n*100)/10;
 setHist(S.key,v=>Math.max(v||0,sc));recordStats();
 app.innerHTML=resultHTML(EXAMS[S.key].name,`startExam('${S.key}')`);renderReview();window.scrollTo(0,0);
}

/* ---- Luyện theo dạng ---- */
function startTopic(k){
 if(khoaDang(k))return moPro("Dạng toán nâng cao này có ở bản Pro.");
 const terms=TERMF[CFG.term];
 const pool=bank().filter(b=>b.topic==k&&terms.includes(b.term));
 S={mode:"topic",key:k,qs:pickBalanced(pool,CFG.n).sort((a,b)=>(a.lv||0)-(b.lv||0)),ans:{},rv:{},revealAll:false};
 clearInterval(timerId);renderPlay();
}
function finishTopic(){
 S.revealAll=true;S.onlyWrong=true;
 const {n,c}=summary();
 if(S.retry){const o=S.origin;recordStats();
  app.innerHTML=resultHTML("Làm lại các câu sai",o.mode=="exam"?`startExam('${o.key}')`:`startTopic('${o.key}')`);renderReview();window.scrollTo(0,0);return}
 if(!S.custom)setHist("t_"+S.key,v=>Math.max(v||0,Math.round(c/n*100)));recordStats();
 app.innerHTML=resultHTML(TOPICS[S.key].n,`startTopic('${S.key}')`);renderReview();window.scrollTo(0,0);
}
home();
