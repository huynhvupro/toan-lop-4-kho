/* ===== DẠNG BÀI BỔ SUNG =====
   1) Đặt tính chia điền khuyết từng bước (chia – nhân – trừ – hạ)
   2) Đặt tính nhân điền khuyết (tích riêng)
   3) Biểu đồ, bảng số liệu; phân số bằng hình; rút về đơn vị; chia có dư; thời gian; hình ghép; ... */

/* ================= ĐẶT TÍNH CHIA ĐIỀN KHUYẾT ================= */
/* Các lượt chia: cur = số đem chia, q = chữ số thương, p = tích, r = số dư, end = cột của chữ số vừa hạ */
function divSteps(a,b){const s=String(a);let i=0,cur=+s[0];while(cur<b&&i<s.length-1)cur=cur*10+ +s[++i];
  const L=[];let w=i+1;
  for(;;){const q=Math.floor(cur/b),p=q*b,r=cur-p;L.push({end:i,cur,w,q,p,r,down:i<s.length-1?+s[i+1]:null});
    if(i==s.length-1)return L;w=String(r).length+1;cur=r*10+ +s[++i]}}
/* Danh sách ô theo đúng thứ tự làm bài. role: q thương, p tích, r số dư, h chữ số hạ xuống */
function divCells(a,b){const C=[],st=divSteps(a,b);
  st.forEach((t,k)=>{C.push({k,role:"q",v:String(t.q),row:0,col:k});
    const p=String(t.p),r=String(t.r);
    [...p].forEach((d,j)=>C.push({k,role:"p",v:d,row:2*k+1,col:t.end-p.length+1+j}));
    [...r].forEach((d,j)=>C.push({k,role:"r",v:d,row:2*k+2,col:t.end-r.length+1+j}));
    if(t.down!=null)C.push({k,role:"h",v:String(t.down),row:2*k+2,col:t.end+1})});
  return C}
function divExp(a,b){const st=divSteps(a,b),Q=Math.floor(a/b),r=a%b,nn=t=>t.w>String(t.cur).length?"0".repeat(t.w-String(t.cur).length)+t.cur:t.cur;
  return st.map((t,k)=>`<b>Lượt ${k+1}:</b> ${k?`hạ ${st[k-1].down} được ${nn(t)}; `:""}${nn(t)} chia ${b} được <b>${t.q}</b>, viết ${t.q}; ${t.q} nhân ${b} bằng ${t.p}; ${t.cur} trừ ${t.p} bằng <b>${t.r}</b>.`).join("<br>")
   +`<br><b>Kết quả:</b> ${fmt(a)} : ${b} = ${fmt(Q)}${r?` (dư ${r})`:""}.<br><b>Thử lại:</b> ${fmt(Q)} × ${b}${r?` + ${r}`:""} = ${fmt(a)}.`}
/* chọn ô để trống: all = tất cả, some = khoảng một nửa */
function pickBlank(C,all){if(all)return C.map((_,i)=>i);
  const n=Math.max(4,Math.round(C.length*.5));return shuffle(C.map((_,i)=>i)).slice(0,n).sort((x,y)=>x-y)}
function divQ(a,b,all,lv){const C=divCells(a,b),Q=Math.floor(a/b),r=a%b;
  return {q:`Đặt tính rồi tính: ${fmt(a)} : ${b}. Điền chữ số thích hợp vào ${all?"tất cả các ô trống":"các ô còn trống"}.`,
    opts:null,kind:"div",a,b,cells:C,blank:pickBlank(C,all),lv:lv||0,ans:`${fmt(Q)}${r?` (dư ${r})`:""}`,exp:divExp(a,b)}}
/* ================= ĐẶT TÍNH NHÂN ĐIỀN KHUYẾT ================= */
function mulRows(a,b){const u=b%10,c=Math.floor(b/10);return c?[[a*u,0],[a*c,1],[a*b,0]]:[[a*b,0]]}
function mulCells(a,b){const W=String(a*b).length,C=[];
  mulRows(a,b).forEach(([v,sh],k)=>[...String(v)].reverse().forEach((d,j)=>C.push({k,role:"m",v:d,row:k,col:W-1-sh-j})));return C}
function mulQ(a,b,all,lv){const C=mulCells(a,b),u=b%10,c=Math.floor(b/10);
  return {q:`Đặt tính rồi tính: ${fmt(a)} × ${b}. Điền chữ số thích hợp vào ${all?"tất cả các ô trống":"các ô còn trống"}.`,
    opts:null,kind:"mul",a,b,cells:C,blank:pickBlank(C,all),lv:lv||0,ans:fmt(a*b),
    exp:c?`<b>Tích riêng thứ nhất:</b> ${fmt(a)} × ${u} = ${fmt(a*u)}.<br><b>Tích riêng thứ hai:</b> ${fmt(a)} × ${c} = ${fmt(a*c)}, viết lùi sang trái một cột (vì đây là ${fmt(a*c)} chục).<br><b>Cộng hai tích riêng:</b> ${fmt(a*u)} + ${fmt(a*c*10)} = ${fmt(a*b)}.`
      :`Nhân lần lượt từ phải sang trái, có nhớ: ${fmt(a)} × ${b} = ${fmt(a*b)}.`}}
/* câu viết sẵn */
[[2,41257,12,1,3],[2,41257,12,0,2],[2,8469,7,1,1],[2,25368,6,1,1],[2,9276,12,1,2],[2,10105,43,1,3],[2,26345,35,1,3],
 [3,23576,56,1,3],[3,31628,48,1,3],[3,18510,15,1,3],[3,42546,37,1,3],[3,12345,11,1,2],[3,20407,20,1,2],[3,77560,24,0,3],[3,36135,18,0,3]
].forEach(([t,a,b,all,lv])=>{rnd=seeded(a+b);const q=divQ(a,b,!!all,lv);rnd=Math.random;B.push({id:"d"+B.length,topic:"dc",term:t,...q})});
for(const t of [2,3]){
  G("dc",t,()=>divQ(R(1000,9999),R(2,9),false,0),10);              // chia số có một chữ số, khuyết một nửa
  G("dc",t,()=>divQ(R(10000,99999),R(3,9),true,1),12);             // chia số có một chữ số, điền tất cả
  G("dc",t,()=>divQ(R(1000,9999),R(11,49),false,1),12);            // chia số có hai chữ số, khuyết một nửa
  G("dc",t,()=>divQ(R(1000,9999),R(11,49),true,2),14);             // chia số có hai chữ số, điền tất cả
  G("dc",t,()=>divQ(R(10000,99999),R(12,99),true,3),16);           // số có năm chữ số chia số có hai chữ số
  G("dc",t,()=>{const b=R(12,45),q=R(1,9)*100+R(1,9);return divQ(b*q+R(0,b-1),b,true,3)},8);  // thương có chữ số 0 ở giữa
  G("dn",t,()=>mulQ(R(1000,29999),R(3,9),true,0),6);
  G("dn",t,()=>mulQ(R(102,999),R(1,9)*10+R(2,9),false,1),12);
  G("dn",t,()=>mulQ(R(102,999),R(1,9)*10+R(2,9),true,2),16);
  G("dn",t,()=>mulQ(R(1002,4999),R(1,9)*10+R(2,9),true,3),8);
}

/* ================= HÌNH VẼ ================= */
const SV=(w,h,b)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img">${b}</svg>`;
const TX=(x,y,s,o="")=>`<text x="${x}" y="${y}" font-size="14" fill="#334155" text-anchor="middle" ${o}>${s}</text>`;
function barChart(title,labs,vals,step,unit){const mx=Math.ceil(Math.max(...vals)/step)+1,H=mx*26,x0=52,bw=44,gap=26,w=x0+labs.length*(bw+gap)+16;let b=TX(w/2,16,title,'font-weight="700"')+TX(26,38,`(${unit})`,'font-style="italic"');
  for(let i=0;i<=mx;i++){const y=50+H-i*26;b+=`<line x1="${x0}" x2="${w-8}" y1="${y}" y2="${y}" stroke="${i?"#dbe3ef":"#475569"}"/><text x="${x0-7}" y="${y+5}" font-size="13" fill="#475569" text-anchor="end">${i*step}</text>`}
  labs.forEach((l,i)=>{const h=vals[i]/step*26,x=x0+gap/2+i*(bw+gap);b+=`<rect x="${x}" y="${50+H-h}" width="${bw}" height="${h}" rx="3" fill="#4f7fe0"/>`+TX(x+bw/2,50+H+19,l)});
  return SV(w,H+78,b)}
function fracBar(n,a){const cw=Math.min(44,Math.floor(340/n));let b="";for(let i=0;i<n;i++)b+=`<rect x="${4+i*cw}" y="4" width="${cw}" height="46" fill="${i<a?"#f59e0b":"#fff"}" stroke="#475569" stroke-width="1.5"/>`;return SV(n*cw+8,54,b)}
function angleFig(A){const ox=A>90?130:60,oy=130,r=105,t=A*Math.PI/180,x=ox+r*Math.cos(t),y=oy-r*Math.sin(t);
  return SV(260,158,`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${ox} ${oy}L${ox+r} ${oy}" fill="none" stroke="#334155" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`+TX(ox,oy+20,"O")+TX(ox+r+10,oy+16,"B")+TX(x.toFixed(1)-(A>90?10:-14),+y.toFixed(1)+(A==180?22:4),"A"))}

/* ================= THỐNG KÊ – BIỂU ĐỒ (tk) ================= */
const CH=()=>pick([
 {t:"Số cây các lớp đã trồng",u:"cây",l:["4A","4B","4C","4D"],s:5,w:"Lớp",v:"trồng được"},
 {t:"Số sách các bạn đã đọc",u:"quyển",l:["An","Bình","Chi","Dũng"],s:2,w:"Bạn",v:"đọc được"},
 {t:"Số xe đạp bán được trong 4 tháng",u:"xe",l:["Tháng 1","Tháng 2","Tháng 3","Tháng 4"],s:10,w:"",v:"bán được"},
 {t:"Số học sinh tham gia câu lạc bộ",u:"bạn",l:["Cờ vua","Bóng đá","Múa","Vẽ"],s:4,w:"Câu lạc bộ",v:"có"}]);
const lab=(c,i)=>(c.w?c.w+" ":"")+c.l[i];
const chV=c=>shuffle([1,2,3,4,5,6,7,8]).slice(0,4).map(x=>x*c.s);
G("tk",3,()=>{const c=CH(),v=chV(c),mx=R(0,1),k=v.indexOf(mx?Math.max(...v):Math.min(...v));
  return mcq(`Quan sát biểu đồ. ${c.w||"Tháng"} nào ${c.v} ${mx?"nhiều":"ít"} ${c.u} nhất?${barChart(c.t,c.l,v,c.s,c.u)}`,lab(c,k),c.l.map((_,i)=>lab(c,i)),`Cột ${mx?"cao":"thấp"} nhất là cột ${c.l[k]}: ${v[k]} ${c.u}.`)});
G("tk",3,()=>{const c=CH(),v=chV(c),s=v.reduce((x,y)=>x+y);
  return num(`Quan sát biểu đồ. Tất cả có bao nhiêu ${c.u}?${barChart(c.t,c.l,v,c.s,c.u)}`,s,`Đọc từng cột rồi cộng lại: ${v.join(" + ")} = ${s} ${c.u}.`)});
G("tk",3,()=>{const c=CH(),v=chV(c);let i,j;do{i=R(0,3);j=R(0,3)}while(v[i]<=v[j]);
  return num(`Quan sát biểu đồ. ${lab(c,i)} ${c.v} nhiều hơn ${lab(c,j)} bao nhiêu ${c.u}?${barChart(c.t,c.l,v,c.s,c.u)}`,v[i]-v[j],`${c.l[i]}: ${v[i]}; ${c.l[j]}: ${v[j]}. Nhiều hơn: ${v[i]} − ${v[j]} = ${v[i]-v[j]} ${c.u}.`)});
G("tk",3,()=>{const c=CH();let v,s;do{v=chV(c);s=v.reduce((x,y)=>x+y)}while(s%4);
  return num(`Quan sát biểu đồ. Trung bình mỗi ${(c.w||"Tháng").toLowerCase()} ${c.v} bao nhiêu ${c.u}?${barChart(c.t,c.l,v,c.s,c.u)}`,s/4,`(${v.join(" + ")}) : 4 = ${s} : 4 = ${s/4} ${c.u}.`)});
G("tk",3,()=>{const n=R(7,9),a=Array.from({length:n},()=>R(5,10)),x=pick(a),k=a.filter(t=>t==x).length;
  return num(`Điểm kiểm tra Toán của một nhóm học sinh được ghi lại thành dãy số liệu: ${a.join("; ")}. Có bao nhiêu bạn được ${x} điểm?`,k,`Đếm số lần số ${x} xuất hiện trong dãy: ${k} lần, nên có ${k} bạn được ${x} điểm.`)});
G("tk",3,()=>{const d=["Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu"],v=d.map(()=>R(12,60)),t=R(0,1),s=v.reduce((x,y)=>x+y),df=Math.max(...v)-Math.min(...v);
  const tb=`<span class="tbw"><table class="tbl"><tr><th>Ngày</th>${d.map(x=>`<td>${x}</td>`).join("")}</tr><tr><th>Số vé</th>${v.map(x=>`<td>${x}</td>`).join("")}</tr></table></span>`;
  return num(`Bảng dưới ghi số vé bán được trong 5 ngày. ${t?"Cả 5 ngày bán được bao nhiêu vé?":"Ngày bán nhiều nhất hơn ngày bán ít nhất bao nhiêu vé?"}${tb}`,t?s:df,t?`${v.join(" + ")} = ${s} vé.`:`Nhiều nhất ${Math.max(...v)} vé, ít nhất ${Math.min(...v)} vé: ${Math.max(...v)} − ${Math.min(...v)} = ${df} vé.`)});
G("tk",3,()=>{const n=pick([20,25,30,40,50]),s=R(6,n-6);
  return num(`Tung một đồng xu ${n} lần, mặt sấp xuất hiện ${s} lần. Hỏi mặt ngửa xuất hiện bao nhiêu lần?`,n-s,`Mỗi lần tung chỉ xuất hiện mặt sấp hoặc mặt ngửa: ${n} − ${s} = ${n-s} lần.`)});

/* ================= ĐỌC, VIẾT, SO SÁNH ================= */
G("doc",1,()=>{const n=bigNum(R(5,7),.25),s=String(n),P=[...s].map((d,i)=>+d*10**(s.length-1-i)).filter(x=>x);if(P.length<3)throw 0;const k=R(0,P.length-1);
  return num(`Tìm số thích hợp điền vào dấu ?: ${fmt(n)} = ${P.map((x,i)=>i==k?"?":fmt(x)).join(" + ")}`,P[k],`Viết số thành tổng theo các hàng: ${fmt(n)} = ${P.map(fmt).join(" + ")}.`)});
G("doc",1,()=>{const a=R(1,60),b=a+R(10,60),ev=R(0,1),L=[];for(let i=a+1;i<b;i++)if(i%2==(ev?0:1))L.push(i);
  return num(`Có bao nhiêu số ${ev?"chẵn":"lẻ"} lớn hơn ${a} và bé hơn ${b}?`,L.length,`Các số đó bắt đầu từ ${L[0]} đến ${L[L.length-1]}, cách đều 2 đơn vị: (${L[L.length-1]} − ${L[0]}) : 2 + 1 = ${L.length} số.`)});
G("ss",1,()=>{let a;do{a=R(100,980)}while(a%10==0);const lo=a,t=(Math.floor(a/10)+1)*10,hi=t+R(1,9);
  return num(`Tìm số tròn chục x, biết ${lo} < x < ${hi}.`,t,`Trong khoảng từ ${lo} đến ${hi} chỉ có một số tròn chục là ${t}.`)});
G("ss",1,()=>{const p=R(10,99),d=R(2,7),lon=R(0,1),V=Array.from({length:10},(_,i)=>i).filter(i=>lon?i>d:i<d);
  return num(`Có bao nhiêu chữ số thay được vào dấu * để ${p}* 500 ${lon?">":"<"} ${p}${d} 500?`,V.length,`Hai số chỉ khác nhau ở hàng nghìn nên * phải ${lon?"lớn":"bé"} hơn ${d}. * có thể là: ${V.join(", ")}. Có ${V.length} chữ số.`)});

/* ================= BỐN PHÉP TÍNH ================= */
G("tinh",2,()=>{const d=pick([R(3,9),R(11,40)]),q=R(20,400),r=R(1,d-1),a=d*q+r,f=(x,y)=>`${fmt(x)} (dư ${y})`;
  return mcq(`Kết quả của phép chia ${fmt(a)} : ${d} là:`,f(q,r),[f(q,(r+1)%d||d-1),f(q+1,r),f(q-1,r),f(q+10,r)],`${fmt(q)} × ${d} = ${fmt(q*d)}; ${fmt(a)} − ${fmt(q*d)} = ${r}, mà ${r} bé hơn ${d} nên thương là ${fmt(q)}, số dư là ${r}.`)});
G("tinh",2,()=>{const d=R(4,40),q=R(12,99),r=R(1,d-1);
  return num(`Trong phép chia có số chia là ${d}, thương là ${q} và số dư là ${r}. Số bị chia là:`,d*q+r,`Số bị chia = thương × số chia + số dư = ${q} × ${d} + ${r} = ${fmt(d*q+r)}.`)});
G("tinh",2,()=>{const p=pick([10,100,1000]),t=R(0,1),a=R(12,980);
  return t?num(`Tính nhẩm: ${a} × ${fmt(p)} = ?`,a*p,`Nhân với ${fmt(p)}: viết thêm ${String(p).length-1} chữ số 0 vào bên phải số ${a} được ${fmt(a*p)}.`)
   :num(`Tính nhẩm: ${fmt(a*p)} : ${fmt(p)} = ?`,a,`Chia cho ${fmt(p)}: bỏ bớt ${String(p).length-1} chữ số 0 ở bên phải số ${fmt(a*p)} được ${a}.`)});
G("tinh",2,()=>{const a=R(12,98),b=R(11,89),s=pick([100,10,1000]),t=R(0,1);
  if(t){const x=s==10?R(2,8):s==100?b:R(101,899);return num(`Tính bằng cách thuận tiện: ${a} × ${x} + ${a} × ${s-x} = ?`,a*s,`= ${a} × (${x} + ${s-x}) = ${a} × ${fmt(s)} = ${fmt(a*s)}.`)}
  const y=R(2,30),z=pick([10,100]);return num(`Tính bằng cách thuận tiện: ${a} × ${z+y} − ${a} × ${y} = ?`,a*z,`= ${a} × (${z+y} − ${y}) = ${a} × ${z} = ${fmt(a*z)}.`)});
G("tinh",2,()=>{const x=R(12,150),m=R(2,9),b=R(10,300),t=R(0,1);
  return t?num(`Tìm x biết: x × ${m} + ${b} = ${fmt(x*m+b)}. Giá trị của x là:`,x,`x × ${m} = ${fmt(x*m+b)} − ${b} = ${fmt(x*m)}; x = ${fmt(x*m)} : ${m} = ${x}.`)
   :num(`Tìm x biết: (x + ${b}) × ${m} = ${fmt((x+b)*m)}. Giá trị của x là:`,x,`x + ${b} = ${fmt((x+b)*m)} : ${m} = ${x+b}; x = ${x+b} − ${b} = ${x}.`)});
G("tinh",2,()=>{const a=R(12,95);return num(`Tính nhẩm: ${a} × 11 = ?`,a*11,`${a} × 11 = ${a} × 10 + ${a} = ${a*10} + ${a} = ${fmt(a*11)}.`)});

/* ================= TRUNG BÌNH CỘNG ================= */
G("tbc",2,()=>{const n=pick([3,5,7]),a=R(10,90),L=Array.from({length:n},(_,i)=>a+i);
  return num(`Trung bình cộng của ${n} số tự nhiên liên tiếp là ${a+(n-1)/2}. Số bé nhất trong các số đó là:`,a,`Với ${n} số liên tiếp, trung bình cộng là số ở chính giữa. Các số là ${L.join("; ")} nên số bé nhất là ${a}.`)});
G("tbc",3,()=>{let a,b,x,y;do{a=R(2,3);b=R(2,3);x=R(38,55);y=R(38,55)}while((a*x+b*y)%(a+b)||x==y);
  return num(`Một ô tô trong ${a} giờ đầu, mỗi giờ đi được ${x} km; trong ${b} giờ sau, mỗi giờ đi được ${y} km. Trung bình mỗi giờ ô tô đi được bao nhiêu ki-lô-mét?`,(a*x+b*y)/(a+b),`Quãng đường: ${x} × ${a} + ${y} × ${b} = ${a*x+b*y} km; số giờ: ${a} + ${b} = ${a+b}; trung bình: ${a*x+b*y} : ${a+b} = ${(a*x+b*y)/(a+b)} km.`)});
G("tbc",3,()=>{const n=R(3,5),m=R(5,8),k=n+1;if(m+n>10)throw 0;
  return num(`Sau ${n} bài kiểm tra, điểm trung bình của Lan là ${m-1}. Bài tiếp theo Lan phải được mấy điểm để điểm trung bình của ${k} bài là ${m}?`,k*m-n*(m-1),`Tổng điểm ${n} bài: ${m-1} × ${n} = ${n*(m-1)}; tổng điểm ${k} bài: ${m} × ${k} = ${k*m}; bài tiếp theo: ${k*m} − ${n*(m-1)} = ${k*m-n*(m-1)} điểm.`)});

/* ================= ĐƠN VỊ ĐO ================= */
const gio=t=>`${Math.floor(t/60)} giờ${t%60?` ${t%60} phút`:""}`;
G("dv",1,()=>{const s=R(7,16)*60+R(0,11)*5,d=R(5,28)*5,e=s+d;
  return mcq(`Một buổi học bắt đầu lúc ${gio(s)} và kéo dài ${d} phút. Buổi học kết thúc lúc:`,gio(e),[gio(e+10),gio(e-10),gio(e+60),gio(e-5)],`${gio(s)} cộng thêm ${d} phút${d>=60?` (${gio(d)})`:""} được ${gio(e)}.`)});
G("dv",1,()=>{const s=R(6,18)*60+R(0,11)*5,d=R(5,40)*5;
  return num(`Một đoàn tàu xuất phát lúc ${gio(s)} và đến nơi lúc ${gio(s+d)} cùng ngày. Tàu đi hết bao nhiêu phút?`,d,`Từ ${gio(s)} đến ${gio(s+d)} là ${d>=60?gio(d)+` = ${d} phút`:d+" phút"}.`)});
G("dv",3,()=>{const [u,n,v]=pick([["giờ",60,"phút"],["phút",60,"giây"],["thế kỉ",100,"năm"],["tấn",1000,"kg"],["m²",100,"dm²"],["tạ",100,"kg"]]);let a,b;do{b=pick([2,3,4,5,6,10]);a=R(1,b-1)}while(n%b||gcd(a,b)!=1);
  return num(`Điền số thích hợp: ${a}/${b} ${u} = ? ${v}`,n/b*a,`1 ${u} = ${fmt(n)} ${v}; ${n} : ${b} × ${a} = ${n/b*a} ${v}.`)});

/* ================= HÌNH HỌC ================= */
G("hh",1,()=>{const A=pick([25,35,40,50,60,90,90,115,125,130,140,150,180]),t=A<90?"Góc nhọn":A==90?"Góc vuông":A<180?"Góc tù":"Góc bẹt";
  return mcq(`Góc đỉnh O, cạnh OA, OB trong hình dưới đây là góc gì?${angleFig(A)}`,t,["Góc nhọn","Góc vuông","Góc tù","Góc bẹt"],`So với góc vuông (90°): góc nhọn bé hơn, góc tù lớn hơn, góc bẹt bằng hai góc vuông. Góc trong hình có số đo ${A}° nên là ${t.toLowerCase()}.`)},8);
G("hh",1,()=>{const h=R(1,6),A=h*30,t=A<90?"Góc nhọn":A==90?"Góc vuông":A<180?"Góc tù":"Góc bẹt";
  return mcq(`Lúc ${h} giờ đúng, kim giờ và kim phút của đồng hồ tạo thành góc gì?`,t,["Góc nhọn","Góc vuông","Góc tù","Góc bẹt"],`Giữa hai số liền nhau trên mặt đồng hồ là 30°. Lúc ${h} giờ: 30 × ${h} = ${A} độ, là ${t.toLowerCase()}.`)});
G("hh",2,()=>{const a=R(4,30),t=R(0,1);
  return t?num(`Hình vuông có chu vi ${4*a} cm. Diện tích hình vuông đó là (cm²):`,a*a,`Cạnh: ${4*a} : 4 = ${a} cm; diện tích: ${a} × ${a} = ${a*a} cm².`)
   :(()=>{const b=a+R(2,15);return num(`Hình chữ nhật có diện tích ${fmt(a*b)} cm², chiều rộng ${a} cm. Chu vi hình chữ nhật đó là (cm):`,2*(a+b),`Chiều dài: ${fmt(a*b)} : ${a} = ${b} cm; chu vi: (${b} + ${a}) × 2 = ${2*(a+b)} cm.`)})()});
G("hh",3,()=>{const c=R(3,8),d=R(3,8),a=c+R(3,9),b=d+R(3,7),k=11;/* chữ L: a×b bỏ góc trên phải (a−c)×(b−d) */
  const S=a*b-(a-c)*(b-d),x=46,y=26,f=(u,v)=>`${x+u*k} ${y+v*k}`;
  const fig=SV(a*k+100,b*k+60,`<path d="M${f(0,0)}L${f(c,0)}L${f(c,b-d)}L${f(a,b-d)}L${f(a,b)}L${f(0,b)}Z" fill="#e0ecff" stroke="#334155" stroke-width="2"/>`+TX(x+c*k/2,y-7,`${c} m`)+TX(x-22,y+b*k/2,`${b} m`)+TX(x+a*k/2,y+b*k+19,`${a} m`)+TX(x+a*k+22,y+(b-d/2)*k+5,`${d} m`));
  return num(`Mảnh đất có hình dạng và kích thước như hình vẽ (các góc đều là góc vuông). Diện tích mảnh đất là (m²):${fig}`,S,`Chia thành hai hình chữ nhật: phần dưới ${a} × ${d} = ${a*d} m²; phần trên ${c} × (${b} − ${d}) = ${c*(b-d)} m²; tổng: ${a*d} + ${c*(b-d)} = ${S} m².`)});
G("hh",3,()=>{const a=R(8,30),h=a-R(2,6),t=R(0,1);
  return t?num(`Hình bình hành có độ dài đáy ${a} dm, chiều cao kém đáy ${a-h} dm. Diện tích hình bình hành là (dm²):`,a*h,`Chiều cao: ${a} − ${a-h} = ${h} dm; diện tích: ${a} × ${h} = ${a*h} dm².`)
   :num(`Hình thoi có tổng độ dài hai đường chéo là ${4*a} cm, đường chéo này hơn đường chéo kia ${4*(a-h)} cm. Diện tích hình thoi là (cm²):`,(4*a+4*(a-h))/2*((4*a-4*(a-h))/2)/2,`Đường chéo lớn: (${4*a} + ${4*(a-h)}) : 2 = ${4*a-2*h} cm; đường chéo bé: ${4*a} − ${4*a-2*h} = ${2*h} cm; diện tích: (${4*a-2*h} × ${2*h}) : 2 = ${(4*a-2*h)*h} cm².`)});

/* ================= DẤU HIỆU CHIA HẾT ================= */
G("cd",3,()=>{const k=pick([3,9,5,2]),n=R(1000,9999),r=n%k,ds=[...String(n)].reduce((s,x)=>s+ +x,0);
  return num(`Không thực hiện phép chia, hãy cho biết số ${fmt(n)} chia cho ${k} dư mấy? (chia hết thì ghi 0)`,r,k==3||k==9?`Tổng các chữ số: ${[...String(n)].join(" + ")} = ${ds}; ${ds} chia ${k} dư ${r} nên ${fmt(n)} chia ${k} dư ${r}.`:`Xét chữ số tận cùng ${n%10}: ${n%10} chia ${k} dư ${r} nên ${fmt(n)} chia ${k} dư ${r}.`)});
G("cd",3,()=>{const ks=pick([[2,3],[2,9],[3,5],[5,9]]),l=ks[0]*ks[1],c=R(Math.ceil(1000/l),Math.floor(9999/l))*l,w=[];while(w.length<3){const m=pick(ks),n=R(Math.ceil(1000/m),Math.floor(9999/m))*m;if(n%l&&!w.includes(n))w.push(n)}
  return mcq(`Số nào sau đây chia hết cho cả ${ks[0]} và ${ks[1]}?`,fmt(c),w.map(fmt),`${fmt(c)} có tận cùng là ${c%10} nên chia hết cho ${ks.includes(5)?5:2}; tổng các chữ số ${[...String(c)].join(" + ")} = ${[...String(c)].reduce((s,x)=>s+ +x,0)} chia hết cho ${ks.find(x=>x==3||x==9)}.`)});
G("cd",3,()=>{const m=pick([3,5,9]),a=m*R(3,8);let lo=a-R(1,m-1),hi=a+R(1,m-1);
  return num(`Số học sinh của một nhóm lớn hơn ${lo} và bé hơn ${hi}. Nếu xếp thành ${m} hàng đều nhau thì vừa hết. Nhóm có bao nhiêu học sinh?`,a,`Số học sinh chia hết cho ${m}. Giữa ${lo} và ${hi} chỉ có ${a} chia hết cho ${m} (${a} : ${m} = ${a/m}).`)});

/* ================= PHÂN SỐ ================= */
G("ps",3,()=>{const b=R(3,10),a=R(1,b-1),t=R(0,1),x=t?a:b-a;
  return num(`Phân số chỉ phần ${t?"đã tô màu":"chưa tô màu"} của hình dưới đây là (viết dạng a/b):${fracBar(b,a)}`,`${x}/${b}`,`Hình chia thành ${b} phần bằng nhau, có ${x} phần ${t?"đã":"chưa"} tô màu: ${x}/${b}.`)});
G("ps",3,()=>{const [a,b]=cop(),k=R(2,9),t=R(0,1);
  return num(`Tìm số thích hợp thay cho dấu ?: ${a}/${b} = ${t?`?/${b*k}`:`${a*k}/?`}`,t?a*k:b*k,`${t?`${b*k} : ${b}`:`${a*k} : ${a}`} = ${k}, nên nhân cả tử số và mẫu số với ${k}: ${a}/${b} = ${a*k}/${b*k}.`)});
G("ps",3,()=>{const d=pick([12,18,20,24,30]),n=new Set();while(n.size<4)n.add(R(1,d-1));const x=[...n],up=R(0,1),s=x.slice().sort((p,q)=>up?p-q:q-p),f=v=>fr(v,d),w=new Set();while(w.size<3){const t=shuffle(s).map(f).join("; ");if(t!=s.map(f).join("; "))w.add(t)}
  return mcq(`Sắp xếp các phân số ${shuffle(x).map(f).join("; ")} theo thứ tự từ ${up?"bé đến lớn":"lớn đến bé"}:`,s.map(f).join("; "),[...w],`Quy đồng mẫu số ${d}: ${s.map(v=>`${f(v)} = ${v}/${d}`).join("; ")}. Sắp xếp theo tử số: ${s.map(f).join("; ")}.`)});
G("ps",3,()=>{const b=R(3,9),a=R(1,b-1),n=R(1,6),t=R(0,2);
  if(t==0)return num(`Tính: ${n} + ${a}/${b} = ? (kết quả rút gọn, viết dạng a/b)`,fr(n*b+a,b),`${n} = ${n*b}/${b}; ${n*b}/${b} + ${a}/${b} = ${n*b+a}/${b} = ${fr(n*b+a,b)}.`);
  if(t==1)return num(`Tính: ${n} − ${a}/${b} = ? (kết quả rút gọn, viết dạng a/b)`,fr(n*b-a,b),`${n} = ${n*b}/${b}; ${n*b}/${b} − ${a}/${b} = ${n*b-a}/${b} = ${fr(n*b-a,b)}.`);
  return num(`Tính: ${a}/${b} × ${n+1} = ? (kết quả rút gọn, viết dạng a/b)`,fr(a*(n+1),b),`Nhân tử số với số tự nhiên, giữ nguyên mẫu số: ${a*(n+1)}/${b} = ${fr(a*(n+1),b)}.`)});
G("ps",3,()=>{const b=R(4,12),c=R(1,b-1),w=[`${b}/${b}`,`${b+R(1,5)}/${b}`],lon=R(0,1);
  const be=[`${c}/${b}`,`${R(1,6)}/${R(7,12)}`,`${R(1,4)}/${R(5,6)}`],to=[`${b+R(1,5)}/${b}`,`${R(8,12)}/${R(3,7)}`,`${R(6,9)}/5`];
  return mcq(`Phân số nào ${lon?"lớn hơn":"bé hơn"} 1?`,(lon?to:be)[0],[`${b}/${b}`,...(lon?be:to).slice(0,2)].concat((lon?be:to)[2]),`Tử số ${lon?"lớn":"bé"} hơn mẫu số thì phân số ${lon?"lớn":"bé"} hơn 1; tử số bằng mẫu số thì phân số bằng 1.`)});
G("ps",4,()=>{const [a,b]=cop(),d=pick([5,7,9,11,13]),c=R(1,d-1),t=R(0,1);
  return t?num(`Tính bằng cách thuận tiện: ${a}/${b} × ${c}/${d} + ${a}/${b} × ${d-c}/${d} = ? (viết dạng a/b)`,`${a}/${b}`,`Đặt ${a}/${b} làm thừa số chung: ${c}/${d} + ${d-c}/${d} = 1, nên kết quả là ${a}/${b}.`)
   :num(`Tính bằng cách thuận tiện: ${c}/${d} + ${a}/${b} + ${d-c}/${d} = ? (viết dạng a/b)`,`${a+b}/${b}`,`${c}/${d} + ${d-c}/${d} = 1; 1 + ${a}/${b} = ${a+b}/${b}.`)});
G("ps",4,()=>{let a,b,c,d,x,y;do{[a,b]=cop();[c,d]=cop();x=b*d-a*d-c*b;y=b*d}while(x<=0||b>8||d>8);
  const [n,v]=pick([["Một đội công nhân ngày đầu sửa","quãng đường, ngày thứ hai sửa"],["Buổi sáng cửa hàng bán","số gạo, buổi chiều bán"],["Ngày đầu Minh đọc","quyển sách, ngày thứ hai đọc"]]),o=v.split(",")[0];
  return num(`${n} ${a}/${b} ${v} ${c}/${d} ${o}. Còn lại bao nhiêu phần ${o}? (kết quả rút gọn, viết dạng a/b)`,fr(x,y),`Hai lần: ${a}/${b} + ${c}/${d} = ${fr(a*d+c*b,y)}; còn lại: 1 − ${fr(a*d+c*b,y)} = ${fr(x,y)} ${o}.`)});

/* ================= TOÁN CÓ LỜI VĂN ================= */
const DD=[["hộp","chiếc bút"],["bao","kg gạo"],["thùng","quả cam"],["bó","bông hoa"],["can","lít dầu"]];
G("lv",3,()=>{const [h,v]=pick(DD),u=R(4,25),a=R(3,9);let b;do{b=R(2,15)}while(a==b);const t=R(0,1);
  return t?num(`${a} ${h} như nhau có ${a*u} ${v}. Hỏi ${b} ${h} như thế có bao nhiêu ${v}?`,b*u,`Rút về đơn vị: 1 ${h} có ${a*u} : ${a} = ${u} ${v}; ${b} ${h} có ${u} × ${b} = ${b*u} ${v}.`)
   :num(`${a*u} ${v} chia đều vào ${a} ${h}. Hỏi ${b*u} ${v} thì cần bao nhiêu ${h} như thế?`,b,`Rút về đơn vị: 1 ${h} có ${a*u} : ${a} = ${u} ${v}; số ${h}: ${b*u} : ${u} = ${b} ${h}.`)});
G("lv",2,()=>{const [n,x,v]=pick([["học sinh đi tham quan","xe ô tô","chở được nhiều nhất"],["người qua sông","chiếc thuyền","chở được nhiều nhất"],["quyển sách cần xếp","chiếc thùng","đựng được nhiều nhất"]]),c=pick([12,15,24,30,40,45]),q=R(3,20),r=R(1,c-1),a=c*q+r;
  return num(`Có ${a} ${n}, mỗi ${x} ${v} ${c} ${n.split(" ")[0]=="học"?"học sinh":n.split(" ")[0]=="người"?"người":"quyển"}. Cần ít nhất bao nhiêu ${x}?`,q+1,`${a} : ${c} = ${q} (dư ${r}). Còn dư ${r} nên cần thêm 1 ${x}: ${q} + 1 = ${q+1}.`)});
G("lv",3,()=>{const d=R(3,9),L=d*R(8,30);
  return num(`Một hồ nước hình tròn có chu vi ${L} m. Người ta trồng cây xung quanh hồ, hai cây liên tiếp cách nhau ${d} m. Trồng được bao nhiêu cây?`,L/d,`Trên đường khép kín, số cây bằng số khoảng cách: ${L} : ${d} = ${L/d} cây.`)});
G("lv",4,()=>{let p,q,u;do{[p,q]=pq();u=R(3,15)}while(p>=q);const [x,y,z]=pick([["kg gạo nếp","kg gạo tẻ","kg"],["cây cam","cây bưởi","cây"],["quyển truyện","quyển sách khoa học","quyển"]]),t=R(0,1);
  return num(`Số ${x} bằng ${p}/${q} số ${y}, và ít hơn số ${y} là ${u*(q-p)} ${z}. Có bao nhiêu ${t?x:y}?`,t?u*p:u*q,`Hiệu số phần: ${q} − ${p} = ${q-p}; mỗi phần: ${u*(q-p)} : ${q-p} = ${u}; số ${x}: ${u} × ${p} = ${u*p}; số ${y}: ${u} × ${q} = ${u*q}.`)});
G("tl",4,()=>{const k=R(2,9),b=R(5,60),t=R(0,1),S=b*(k+1);
  return num(`Hai số có tổng là ${S}. Nếu số lớn giảm đi ${k} lần thì được số bé. Số ${t?"lớn":"bé"} là:`,t?b*k:b,`Số lớn gấp ${k} lần số bé. Tổng số phần: ${k} + 1 = ${k+1}; số bé: ${S} : ${k+1} = ${b}; số lớn: ${b} × ${k} = ${b*k}.`)});
G("tl",4,()=>{const b=R(6,80),t=R(0,1);
  return t?num(`Tổng của hai số là ${11*b}. Nếu viết thêm một chữ số 0 vào bên phải số bé thì được số lớn. Số lớn là:`,10*b,`Viết thêm chữ số 0 thì số bé gấp lên 10 lần, nên số lớn = 10 × số bé. Số bé: ${11*b} : 11 = ${b}; số lớn: ${b} × 10 = ${10*b}.`)
   :num(`Hiệu của hai số là ${9*b}. Nếu xoá chữ số 0 ở tận cùng số lớn thì được số bé. Số bé là:`,b,`Số lớn gấp 10 lần số bé. Hiệu số phần: 10 − 1 = 9; số bé: ${9*b} : 9 = ${b}.`)});

/* ================= NÂNG CAO ================= */
G("lv3",2,()=>{const v1=R(35,50),v2=R(35,50),t=R(2,5);
  return num(`Hai ô tô xuất phát cùng lúc từ hai tỉnh và đi ngược chiều nhau. Mỗi giờ xe thứ nhất đi ${v1} km, xe thứ hai đi ${v2} km. Sau ${t} giờ hai xe gặp nhau. Hai tỉnh cách nhau bao nhiêu ki-lô-mét?`,(v1+v2)*t,`Mỗi giờ cả hai xe đi được: ${v1} + ${v2} = ${v1+v2} km; quãng đường: ${v1+v2} × ${t} = ${(v1+v2)*t} km.`)});
G("lv3",2,()=>{const n=R(12,40),m=R(8,25)*1000,h=R(2,9)*1000,k=R(2,n-8);
  return num(`Cô Lan mua ${n} chiếc cốc, mỗi chiếc giá ${fmt(m)} đồng. Cô bán ${n-k} chiếc, mỗi chiếc lãi ${fmt(h)} đồng; ${k} chiếc còn lại bán đúng giá mua. Cô thu về tất cả bao nhiêu đồng?`,n*m+(n-k)*h,`Tiền vốn: ${fmt(m)} × ${n} = ${fmt(n*m)} đồng; tiền lãi: ${fmt(h)} × ${n-k} = ${fmt((n-k)*h)} đồng; thu về: ${fmt(n*m)} + ${fmt((n-k)*h)} = ${fmt(n*m+(n-k)*h)} đồng.`)});
G("lv3",3,()=>{const u=R(4,15),a=R(3,8),b=R(2,9),t=R(2,4);
  return num(`${a} công nhân mỗi ngày làm được ${a*u} sản phẩm (năng suất mỗi người như nhau). Nếu có thêm ${b} công nhân thì trong ${t} ngày cả đội làm được bao nhiêu sản phẩm?`,(a+b)*u*t,`Mỗi người một ngày: ${a*u} : ${a} = ${u} sản phẩm; số người: ${a} + ${b} = ${a+b}; trong ${t} ngày: ${u} × ${a+b} × ${t} = ${(a+b)*u*t} sản phẩm.`)});
G("lv3",4,()=>{const u=R(2,8),n=12*u,c=n/3,r=n-c,x=r/4*1;
  return num(`Một tấm vải dài ${n} m. Lần đầu cắt 1/3 tấm vải, lần sau cắt 3/4 phần còn lại. Mỗi mét vải giá 50 000 đồng. Phần vải còn lại trị giá bao nhiêu đồng?`,x*50000,`Lần đầu cắt ${n} : 3 = ${c} m, còn ${r} m; lần sau cắt ${r} : 4 × 3 = ${r/4*3} m, còn ${x} m; giá trị: 50 000 × ${x} = ${fmt(x*50000)} đồng.`)});
const TH=["Chủ nhật","Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu","Thứ Bảy"];
G("td",2,()=>{const i=R(0,6),n=R(10,100),j=(i+n)%7;
  return mcq(`Hôm nay là ${TH[i]}. Hỏi ${n} ngày nữa là thứ mấy?`,TH[j],[TH[(j+1)%7],TH[(j+6)%7],TH[(j+2)%7]],`Cứ 7 ngày lại lặp lại một lần: ${n} : 7 = ${Math.floor(n/7)} (dư ${n%7}). ${n%7?`Đếm thêm ${n%7} ngày từ ${TH[i]} được ${TH[j]}.`:`Chia hết nên vẫn là ${TH[j]}.`}`)});
G("td",2,()=>{const n=R(8,40);let b="";for(let i=0;i<3;i++)b+=`<rect x="${10+i*46}" y="10" width="46" height="46" fill="none" stroke="#b45309" stroke-width="4"/>`;
  return num(`Dùng que tính xếp các hình vuông liền nhau thành một hàng như hình vẽ (hai hình cạnh nhau có chung một que). Để xếp ${n} hình vuông cần bao nhiêu que tính?${SV(230,68,b+TX(180,40,"..."))}`,3*n+1,`Hình đầu tiên cần 4 que, mỗi hình sau thêm 3 que: 4 + ${n-1} × 3 = ${3*n+1} que.`)});
G("td",1,()=>{const a=R(3,20),b=R(3,20);
  return num(`Các bạn xếp thành một hàng dọc. Đếm từ trên xuống Hà đứng thứ ${a}, đếm từ dưới lên Hà đứng thứ ${b}. Hàng đó có bao nhiêu bạn?`,a+b-1,`Hà được đếm hai lần nên phải bớt 1: ${a} + ${b} − 1 = ${a+b-1} bạn.`)});
G("td",2,()=>{let x,y;do{x=R(1,9);y=R(0,9)}while(x<=y);const T=x+y,H=x-y;
  return num(`Tìm số có hai chữ số, biết tổng hai chữ số là ${T}, chữ số hàng chục hơn chữ số hàng đơn vị ${H}.`,10*x+y,`Chữ số hàng chục: (${T} + ${H}) : 2 = ${x}; chữ số hàng đơn vị: ${T} − ${x} = ${y}. Số cần tìm là ${10*x+y}.`)});
G("td",3,()=>{const n=R(6,20);
  return num(`Tổng của ${n} số chẵn liên tiếp đầu tiên: 2 + 4 + 6 + ... + ${2*n} = ?`,n*(n+1),`Có ${n} số hạng, ghép cặp mỗi cặp có tổng 2 + ${2*n} = ${2*n+2}: ${2*n+2} × ${n} : 2 = ${n*(n+1)}.`)});
G("td",4,()=>{const n=R(3,6),v=n*(n+1)/2,w=60;let b=`<path d="M130 12L20 110H${20+w*(n)}Z" fill="none" stroke="#334155" stroke-width="2"/>`;for(let i=1;i<n;i++)b+=`<path d="M130 12L${20+w*i} 110" stroke="#334155" stroke-width="2"/>`;
  return num(`Hình dưới đây có tất cả bao nhiêu hình tam giác?${SV(40+w*n,122,b)}`,v,`Có ${n} tam giác đơn. Đếm theo số phần ghép: ${Array.from({length:n},(_,i)=>n-i).join(" + ")} = ${v} hình.`)},8);
