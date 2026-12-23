/* Bổ sung theo đề Kết nối tri thức – HK1 (giữa kỳ & cuối kỳ): số đến lớp triệu, làm tròn hàng trăm nghìn,
   chẵn/lẻ, dãy số, biểu thức chứa chữ, tính thuận tiện, đơn vị khối lượng – diện tích – thời gian,
   hình thoi/bình hành, lát gạch, hàng rào, tổng – hiệu có đổi đơn vị */
const addB=(topic,term,q,opts,ans,exp)=>B.push({id:"k"+B.length,topic,term,q,opts,ans,exp});

/* ---- đọc số tiếng Việt ---- */
const DS=["không","một","hai","ba","bốn","năm","sáu","bảy","tám","chín"];
function r3(n,full){const h=Math.floor(n/100),t=Math.floor(n/10)%10,u=n%10,o=[];
  if(full||h)o.push(DS[h]+" trăm");
  if(t==0){if(u)o.push((full||h?"linh ":"")+DS[u])}
  else if(t==1)o.push("mười"+(u==5?" lăm":u?" "+DS[u]:""));
  else o.push(DS[t]+" mươi"+(u==1?" mốt":u==4?" tư":u==5?" lăm":u?" "+DS[u]:""));
  return o.join(" ")}
function docSo(n){if(!n)return"Không";const tr=Math.floor(n/1e6),ng=Math.floor(n/1000)%1000,dv=n%1000,p=[];let f=true;
  if(tr){p.push(r3(tr,false)+" triệu");f=false}
  if(ng){p.push(r3(ng,!f)+" nghìn");f=false}
  if(dv)p.push(r3(dv,!f));
  const s=p.join(" ");return s[0].toUpperCase()+s.slice(1)}
const HANG=["đơn vị","chục","trăm","nghìn","chục nghìn","trăm nghìn","triệu","chục triệu","trăm triệu"];
const LOP=k=>k<3?"đơn vị":k<6?"nghìn":"triệu";
const swapAdj=n=>{const s=String(n).split("");for(let t=0;t<20;t++){const i=R(1,s.length-2);if(s[i]!=s[i+1]){[s[i],s[i+1]]=[s[i+1],s[i]];return +s.join("")}}return n+R(1,9)*1000};
function bigNum(L,zeroP){return +Array.from({length:L},(_,i)=>i==0?R(1,9):(rnd()<zeroP?0:R(0,9))).join("")}

/* ================= SỐ ĐẾN LỚP TRIỆU (giữa HK1) ================= */
G("doc",1,()=>{let n,k,d,s;do{n=bigNum(R(7,9),.1);s=String(n);k=R(0,s.length-1);d=s[s.length-1-k]}while(s.split(d).length!=2);
  const ok=`Hàng ${HANG[k]}, lớp ${LOP(k)}`,w=[];
  if(k>0)w.push(`Hàng ${HANG[k-1]}, lớp ${LOP(k-1)}`);if(k<8)w.push(`Hàng ${HANG[k+1]}, lớp ${LOP(k+1)}`);
  w.push(`Hàng ${HANG[k]}, lớp ${LOP(k)=="nghìn"?"triệu":"nghìn"}`,`Hàng ${HANG[(k+3)%9]}, lớp ${LOP((k+3)%9)}`);
  return mcq(`Trong số ${fmt(n)}, chữ số ${d} thuộc hàng nào, lớp nào?`,ok,shuffle(w),`Đếm từ phải sang trái: đơn vị, chục, trăm (lớp đơn vị); nghìn, chục nghìn, trăm nghìn (lớp nghìn); triệu, chục triệu, trăm triệu (lớp triệu). Chữ số ${d} ở hàng ${HANG[k]}, thuộc lớp ${LOP(k)}.`)});
G("doc",1,()=>{let n,k,d,s;do{n=bigNum(R(7,9),.1);s=String(n);k=R(2,s.length-1);d=s[s.length-1-k]}while(d=="0"||s.split(d).length!=2);
  const v=+d*10**k;
  return mcq(`Giá trị của chữ số ${d} trong số ${fmt(n)} là:`,fmt(v),[v/10,v*10,v/100,+d,v*100].filter(x=>x>=1&&x!=v).map(fmt),`Chữ số ${d} ở hàng ${HANG[k]} nên có giá trị ${fmt(v)}.`)});
G("doc",1,()=>{const n=bigNum(R(7,9),.3),w=new Set();while(w.size<3){const t=rnd()<.6?swapAdj(n):(R(0,1)?Math.floor(n/10):n*10+R(0,9)%1);if(t!=n&&t<1e9)w.add(t)}
  return mcq(`Số "${docSo(n)}" viết là:`,fmt(n),[...w].map(fmt),`Viết lần lượt từng lớp: triệu – nghìn – đơn vị (lớp nào thiếu hàng thì viết chữ số 0): ${fmt(n)}.`)});
G("doc",1,()=>{const n=bigNum(R(7,9),.3),w=new Set();while(w.size<3){const t=swapAdj(n);if(t!=n)w.add(t)}
  return mcq(`Số ${fmt(n)} đọc là:`,docSo(n),[...w].map(docSo),`Tách số thành từng lớp (${fmt(n)}) rồi đọc lần lượt từ lớp triệu đến lớp đơn vị.`)});
G("doc",1,()=>{const ks=shuffle([8,7,6,5,4,3,2,1,0]).slice(0,R(3,4)).sort((a,b)=>b-a);if(ks[0]<6)ks[0]=6;const ds=ks.map(()=>R(1,9));
  const n=ks.reduce((s,k,i)=>s+ds[i]*10**k,0);
  return num(`Viết số gồm ${ks.map((k,i)=>`${ds[i]} ${HANG[k]}`).join(", ")}:`,n,`${ks.map((k,i)=>fmt(ds[i]*10**k)).join(" + ")} = ${fmt(n)} (hàng nào không có thì viết chữ số 0).`)});
G("doc",1,()=>{const ev=R(0,1),c=R(5000,49999)*2+(ev?0:1),w=[];while(w.length<3){const x=R(5000,49999)*2+(ev?1:0);if(!w.includes(x))w.push(x)}
  return mcq(`Trong các số dưới đây, số ${ev?"chẵn":"lẻ"} là:`,fmt(c),w.map(fmt),`Số ${ev?"chẵn có chữ số tận cùng là 0, 2, 4, 6, 8":"lẻ có chữ số tận cùng là 1, 3, 5, 7, 9"} → ${fmt(c)}.`)});
G("doc",1,()=>{const s=R(1000,9900),d=pick([2,3,5,10,20,100]),k=R(4,9),v=s+(k-1)*d;
  return num(`Cho dãy số ${fmt(s)}; ${fmt(s+d)}; ${fmt(s+2*d)}; ... Số thứ ${k} của dãy là:`,v,`Hai số liên tiếp hơn kém nhau ${d} đơn vị. Số thứ ${k}: ${fmt(s)} + ${d} × ${k-1} = ${fmt(v)}.`)});
G("doc",1,()=>{const ds=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,3),ev=R(0,1),all=[];
  for(const a of ds)for(const b of ds)for(const c of ds)if(a!=b&&b!=c&&a!=c&&(c%2==(ev?0:1)))all.push(100*a+10*b+c);
  if(!all.length)throw 0;
  return num(`Từ ba chữ số ${ds.join(", ")}, viết được bao nhiêu số ${ev?"chẵn":"lẻ"} có ba chữ số khác nhau?`,all.length,`Chữ số hàng đơn vị phải là chữ số ${ev?"chẵn":"lẻ"}. Các số đó là: ${all.join("; ")} → ${all.length} số.`)});
G("doc",1,()=>{const k=R(2,9),t=pick([1e6,1e5,1e7]),n=k*t,up=R(0,1);
  return num(`Số liền ${up?"sau":"trước"} của số ${fmt(n)} là:`,up?n+1:n-1,`Số liền ${up?"sau":"trước"} ${up?"lớn":"bé"} hơn số đã cho 1 đơn vị: ${fmt(n)} ${up?"+":"−"} 1 = ${fmt(up?n+1:n-1)}.`)});
G("doc",1,()=>{const L=R(7,9),z=R(2,3),d=Array.from({length:L-z},()=>R(1,9)).concat(Array(z).fill(0)),mx=R(0,1);
  const a=d.slice().sort((x,y)=>x-y),nz=a.findIndex(x=>x>0);const mn=[a[nz],...a.slice(0,nz),...a.slice(nz+1)].join("");
  const v=mx?d.slice().sort((x,y)=>y-x).join(""):mn;
  return num(`Cho các thẻ số: ${shuffle(d).join(", ")}. Số ${mx?"lớn":"bé"} nhất có ${L} chữ số lập được từ các thẻ số trên là:`,+v,
   mx?`Xếp các chữ số từ lớn đến bé: ${fmt(+v)}.`:`Chữ số đầu tiên phải là chữ số bé nhất khác 0 (${a[nz]}), sau đó xếp các chữ số còn lại từ bé đến lớn: ${fmt(+v)}.`)});

/* ================= LÀM TRÒN – SO SÁNH ================= */
G("ss",1,()=>{const n=bigNum(R(8,9),.05),r=Math.round(n/1e5)*1e5;
  return mcq(`Làm tròn số ${fmt(n)} đến hàng trăm nghìn được số:`,fmt(r),[Math.floor(n/1e5)*1e5,Math.ceil(n/1e5)*1e5,Math.round(n/1e4)*1e4,Math.round(n/1e6)*1e6,r+1e5,r-1e5,r+2e5].map(fmt),
   `Xét chữ số hàng chục nghìn là ${Math.floor(n/1e4)%10}: ${Math.floor(n/1e4)%10>=5?"lớn hơn hoặc bằng 5 nên làm tròn lên":"bé hơn 5 nên làm tròn xuống"} → ${fmt(r)}.`)});
G("ss",1,()=>{const b=R(1000,9999)*1000,a=new Set();while(a.size<4)a.add(b+R(-2,2)*R(10000,200000)+R(0,999));const x=[...a],up=R(0,1),s=x.slice().sort((p,q)=>up?p-q:q-p);
  const w=new Set();while(w.size<3){const t=shuffle(s).map(fmt).join("; ");if(t!=s.map(fmt).join("; "))w.add(t)}
  return mcq(`Các số ${shuffle(x).map(fmt).join(", ")} được sắp xếp theo thứ tự từ ${up?"bé đến lớn":"lớn đến bé"} là:`,s.map(fmt).join("; "),[...w],`So sánh từng hàng từ trái sang phải để sắp xếp: ${s.map(fmt).join("; ")}.`)});

/* ================= BIỂU THỨC – TÍNH THUẬN TIỆN ================= */
G("tinh",1,()=>{const R1=R(20,90)*1000,a=R1-R(100,999),b=R(1000,9000),R2=(Math.floor(b/1000)+1)*1000,c=R1-a,d=R2-b;
  return num(`Tính bằng cách thuận tiện: ${fmt(a)} + ${fmt(b)} + ${fmt(c)} + ${fmt(d)} = ?`,R1+R2,`= (${fmt(a)} + ${fmt(c)}) + (${fmt(b)} + ${fmt(d)}) = ${fmt(R1)} + ${fmt(R2)} = ${fmt(R1+R2)}.`)});
G("tinh",1,()=>{const c=R(11,99),a=R(1,9)*1000+c,b=R(10000,30000),d=(Math.floor(b/1000)+1)*1000-b;
  return num(`Tính bằng cách thuận tiện: ${fmt(a)} + ${fmt(b)} − ${c} + ${fmt(d)} = ?`,a-c+b+d,`= (${fmt(a)} − ${c}) + (${fmt(b)} + ${fmt(d)}) = ${fmt(a-c)} + ${fmt(b+d)} = ${fmt(a-c+b+d)}.`)});
G("tinh",1,()=>{const t=R(0,3);
  if(t==0){const a=R(100,999),m=R(100,300),n=R(2,9);return num(`Tính giá trị biểu thức ${a} + m × n với m = ${m}, n = ${n}.`,a+m*n,`${a} + ${m} × ${n} = ${a} + ${m*n} = ${fmt(a+m*n)} (nhân trước, cộng sau).`)}
  if(t==1){const p=R(2,9),q=R(5,40),s=p*q,m=R(1,s-1);return num(`Tính giá trị biểu thức (m + n) : p với m = ${m}, n = ${s-m}, p = ${p}.`,q,`(${m} + ${s-m}) : ${p} = ${s} : ${p} = ${q}.`)}
  if(t==2){const m=R(2,9),q=R(1000,3000),n=R(10,99);return num(`Tính giá trị biểu thức ${fmt(m*q)} : m − n với m = ${m}, n = ${n}.`,q-n,`${fmt(m*q)} : ${m} − ${n} = ${fmt(q)} − ${n} = ${fmt(q-n)} (chia trước, trừ sau).`)}
  const a=R(100,500),c=R(1000,3000),b=R(10,99),k=R(2,9);return num(`Tính giá trị biểu thức a + ${fmt(c)} − b × ${k} với a = ${a}, b = ${b}.`,a+c-b*k,`${a} + ${fmt(c)} − ${b} × ${k} = ${fmt(a+c)} − ${b*k} = ${fmt(a+c-b*k)}.`)});
G("tinh",1,()=>{const m=pick([4,5,6]),K=pick([60,120,180,240]),mx=R(0,1),as=shuffle(Array.from({length:m},(_,i)=>i)).slice(0,4).sort((x,y)=>x-y);
  const c=mx?as[as.length-1]:as[0];
  return mcq(`Biểu thức ${K} : (${m} − a) có giá trị ${mx?"lớn":"nhỏ"} nhất khi a bằng:`,String(c),as.map(String),`Số bị chia không đổi, số chia (${m} − a) càng ${mx?"bé":"lớn"} thì thương càng ${mx?"lớn":"bé"}; vậy a = ${c} (khi đó ${K} : ${m-c} = ${K/(m-c)}).`)});
G("tinh",2,()=>{const d=pick([R(3,9),R(11,40)]),q=R(10,99),v=q*d+d-1;
  return num(`Tìm một số, biết số đó chia cho ${d} được thương là ${q} và số dư là số dư lớn nhất có thể.`,v,`Số dư luôn bé hơn số chia nên số dư lớn nhất là ${d-1}. Số cần tìm: ${q} × ${d} + ${d-1} = ${fmt(v)}.`)});
G("tinh",2,()=>{const a=R(100000,699999),b=R(100000,299999);return num(`Đặt tính rồi tính: ${fmt(a)} + ${fmt(b)} = ?`,a+b,`${fmt(a)} + ${fmt(b)} = ${fmt(a+b)}.`)});
G("tinh",2,()=>{const a=R(400000,999999),b=R(100000,a-1000);return num(`Đặt tính rồi tính: ${fmt(a)} − ${fmt(b)} = ?`,a-b,`${fmt(a)} − ${fmt(b)} = ${fmt(a-b)}.`)});
G("tinh",2,()=>{const a=R(10000,120000),b=R(2,8);return num(`Đặt tính rồi tính: ${fmt(a)} × ${b} = ?`,a*b,`${fmt(a)} × ${b} = ${fmt(a*b)}.`)});
G("tinh",2,()=>{const b=R(2,9),q=R(2000,19999);return num(`Đặt tính rồi tính: ${fmt(b*q)} : ${b} = ?`,q,`${fmt(b*q)} : ${b} = ${fmt(q)}.`)});

/* ================= ĐƠN VỊ ĐO ================= */
G("dv",1,()=>{const t=R(0,4),a=R(2,20);let q,v,e;
  if(t==0){const b=R(5,999);q=`${a} tấn ${b} kg = ? kg`;v=a*1000+b;e=`${a} tấn = ${fmt(a*1000)} kg; ${fmt(a*1000)} + ${b} = ${fmt(v)} kg.`}
  else if(t==1){const b=R(1,99);q=`${a} tấn ${b} yến = ? kg`;v=a*1000+b*10;e=`${a} tấn = ${fmt(a*1000)} kg; ${b} yến = ${b*10} kg; cộng lại: ${fmt(v)} kg.`}
  else if(t==2){const b=R(1,99);q=`${a} tạ ${b} kg = ? kg`;v=a*100+b;e=`${a} tạ = ${a*100} kg; ${a*100} + ${b} = ${fmt(v)} kg.`}
  else if(t==3){const b=R(1,9);q=`${a} tấn ${b} tạ = ? kg`;v=a*1000+b*100;e=`${a} tấn = ${fmt(a*1000)} kg; ${b} tạ = ${b*100} kg; cộng lại: ${fmt(v)} kg.`}
  else{const b=R(1,99);q=`${a} tấn ${b} yến = ? yến`;v=a*100+b;e=`1 tấn = 100 yến nên ${a} tấn = ${a*100} yến; ${a*100} + ${b} = ${fmt(v)} yến.`}
  return num(`Điền số thích hợp: ${q}`,v,e)});
G("dv",1,()=>{const t=R(0,5),a=R(2,30);let q,v,e;
  if(t==0){const b=R(1,99);q=`${a} m² ${b} dm² = ? dm²`;v=a*100+b;e=`1 m² = 100 dm² nên ${a} m² = ${a*100} dm²; ${a*100} + ${b} = ${fmt(v)} dm².`}
  else if(t==1){const b=R(1,99);q=`${a} dm² ${b} cm² = ? cm²`;v=a*100+b;e=`1 dm² = 100 cm² nên ${a} dm² = ${a*100} cm²; ${a*100} + ${b} = ${fmt(v)} cm².`}
  else if(t==2){const b=R(1,999);q=`${a} m² ${b} cm² = ? cm²`;v=a*10000+b;e=`1 m² = 10 000 cm² nên ${a} m² = ${fmt(a*10000)} cm²; cộng ${b} được ${fmt(v)} cm².`}
  else if(t==3){const b=R(1,999);q=`${a} dm² ${b} mm² = ? mm²`;v=a*10000+b;e=`1 dm² = 10 000 mm² nên ${a} dm² = ${fmt(a*10000)} mm²; cộng ${b} được ${fmt(v)} mm².`}
  else if(t==4){const b=R(1,99);q=`${a} cm² ${b} mm² = ? mm²`;v=a*100+b;e=`1 cm² = 100 mm² nên ${a} cm² = ${a*100} mm²; ${a*100} + ${b} = ${fmt(v)} mm².`}
  else{q=`${fmt(a*100)} dm² = ? m²`;v=a;e=`100 dm² = 1 m² nên ${fmt(a*100)} dm² = ${a} m².`}
  return num(`Điền số thích hợp: ${q}`,v,e)});
G("dv",1,()=>{const t=R(0,3);let L,Ls,u,conv;
  if(t==0){const a=R(2,9),b=R(11,99);L=a*1000+b*10;Ls=`${a} tấn ${b} yến`;u="kg";conv=`${a} tấn ${b} yến = ${fmt(L)} kg`}
  else if(t==1){const a=R(2,9),b=R(1,9);L=a*100+b;Ls=`${a} tạ ${b} kg`;u="kg";conv=`${a} tạ ${b} kg = ${L} kg`}
  else if(t==2){const a=R(2,30),b=R(1,9);L=a*10000+b;Ls=`${a} m² ${b} cm²`;u="cm²";conv=`${a} m² ${b} cm² = ${fmt(L)} cm²`}
  else{const a=R(2,30),b=R(10,99);L=a*100+b;Ls=`${a} dm² ${b} cm²`;u="cm²";conv=`${a} dm² ${b} cm² = ${fmt(L)} cm²`}
  const naive=+(Ls.match(/\d+/g).join("")),Rv=pick([L,naive==L?L+R(1,9)*10:naive,L-R(1,9)*10,L+R(1,9)]),c=L<Rv?"<":L>Rv?">":"=";
  return mcq(`Điền dấu thích hợp: ${Ls} ... ${fmt(Rv)} ${u}`,c,["<",">","="],`Đổi về cùng đơn vị: ${conv}; so sánh với ${fmt(Rv)} ${u} → ${Ls} ${c} ${fmt(Rv)} ${u}.`)});
G("dv",1,()=>{const E=[["Ngô Quyền đánh thắng quân Nam Hán trên sông Bạch Đằng",938],["Lý Công Uẩn dời đô ra Thăng Long",1010],["Nhà Trần được thành lập",1226],["Chiến thắng Bạch Đằng lần thứ ba đánh tan quân Mông – Nguyên",1288],["Lê Lợi lên ngôi vua, lập ra nhà Hậu Lê",1428],["Quang Trung đại phá quân Thanh",1789],["Bác Hồ đọc Tuyên ngôn Độc lập",1945],["Chiến thắng Điện Biên Phủ",1954],["Giải phóng miền Nam, thống nhất đất nước",1975]];
  const [ev,y]=pick(E),c=Math.ceil(y/100);
  return mcq(`${ev} vào năm ${y}. Năm đó thuộc thế kỉ nào?`,ROM[c],[c-1,c+1,c+2,c-2].map(i=>ROM[i]).filter(Boolean),`Từ năm ${(c-1)*100+1} đến năm ${c*100} là thế kỉ ${ROM[c]}, nên năm ${y} thuộc thế kỉ ${ROM[c]}.`)});
G("dv",2,()=>{const t=R(0,2);
  if(t==0){const a=R(1,9),b=R(1,59);return num(`Điền số thích hợp: ${a} giờ ${b} phút = ? phút`,a*60+b,`${a} giờ = ${a*60} phút; ${a*60} + ${b} = ${a*60+b} phút.`)}
  if(t==1){const a=R(2,15),b=R(1,59);return num(`Điền số thích hợp: ${a} phút ${b} giây = ? giây`,a*60+b,`${a} phút = ${a*60} giây; ${a*60} + ${b} = ${a*60+b} giây.`)}
  const n=R(61,239),h=Math.floor(n/60),m=n%60;
  return mcq(`${n} phút = ... giờ ... phút`,`${h} giờ ${m} phút`,[`${h} giờ ${(m+20)%60} phút`,`${h+1} giờ ${m} phút`,`${h} giờ ${n-100>0?n-100:m+10} phút`,`${Math.floor(n/100)} giờ ${n%100} phút`,`${h} giờ ${(m+10)%60} phút`],`1 giờ = 60 phút; ${n} : 60 = ${h} (dư ${m}) → ${h} giờ ${m} phút.`)});

/* ================= HÌNH HỌC ================= */
G("hh",1,()=>{const a=R(5,30),b=R(3,a-1),c=R(1,3);
  return num(`Một khu vườn hình chữ nhật có chiều dài ${a} m, chiều rộng ${b} m. Người ta rào xung quanh khu vườn và để một cửa ra vào rộng ${c} m. Hàng rào dài bao nhiêu mét?`,(a+b)*2-c,`Chu vi khu vườn: (${a} + ${b}) × 2 = ${(a+b)*2} m; hàng rào: ${(a+b)*2} − ${c} = ${(a+b)*2-c} m.`)});
G("hh",1,()=>{let D;do{D=[0,1,2].map(()=>{const w=R(2,8);return[w+R(1,6),w]})}while(new Set(D.map(d=>d[0]*d[1])).size<3);
  const S=D.map(d=>d[0]*d[1]),i=S.indexOf(Math.max(...S)),nm=["A","B","C"];
  return mcq(`Có ba khoảng sân hình chữ nhật: sân A dài ${D[0][0]} m, rộng ${D[0][1]} m; sân B dài ${D[1][0]} m, rộng ${D[1][1]} m; sân C dài ${D[2][0]} m, rộng ${D[2][1]} m. Sân nào có diện tích lớn nhất?`,`Sân ${nm[i]}`,["Sân A","Sân B","Sân C","Ba sân bằng nhau"],`Diện tích: A = ${S[0]} m², B = ${S[1]} m², C = ${S[2]} m² → sân ${nm[i]} lớn nhất.`)});
G("hh",2,()=>{const F=[["có 2 cặp cạnh đối diện song song, 4 cạnh bằng nhau và không có góc vuông","Hình thoi"],["có 4 góc vuông và 4 cạnh bằng nhau","Hình vuông"],["có 4 góc vuông, chiều dài và chiều rộng khác nhau","Hình chữ nhật"],["có 2 cặp cạnh đối diện song song và bằng nhau, hai cạnh kề không bằng nhau, không có góc vuông","Hình bình hành"]],[d,c]=pick(F);
  return mcq(`Một hình ${d}. Hình đó là:`,c,F.map(f=>f[1]),`Hình ${d} là ${c.toLowerCase()}.`)});
G("hh",2,()=>{let a,b,c;do{a=R(3,12);b=R(3,10);c=pick([2,3,4,5,6])}while(a<=b||(a*b*100)%(c*c));const n=a*b*100/(c*c);
  return num(`Một căn phòng hình chữ nhật dài ${a} m, rộng ${b} m. Người ta lát nền bằng những viên gạch hình vuông cạnh ${c} dm. Cần bao nhiêu viên gạch để lát kín nền phòng?`,n,`Diện tích phòng: ${a} × ${b} = ${a*b} m² = ${fmt(a*b*100)} dm²; diện tích một viên gạch: ${c} × ${c} = ${c*c} dm²; số viên: ${fmt(a*b*100)} : ${c*c} = ${fmt(n)} viên.`)});

/* ================= TOÁN CÓ LỜI VĂN ================= */
G("lv",1,()=>{const C=pick([["Nhà bác An","nhà bác Bình","nhà bác Cường","kg cà phê","thu hoạch được"],["Đàn vịt nhà bác Tư","nhà bác Năm","nhà bác Sáu","con vịt","có"],["Trại A","trại B","trại C","con gà","nuôi"]]);
  const a=R(1000,9000),x=R(100,900),y=R(100,900),b=a-x,c=b+y;
  return num(`${C[0]} ${C[4]} ${fmt(a)} ${C[3]}, ${C[1]} ít hơn ${x}, ${C[2]} nhiều hơn ${C[1]} ${y}. Cả ba ${C[4]} bao nhiêu ${C[3]}?`,a+b+c,`${C[1]}: ${fmt(a)} − ${x} = ${fmt(b)}; ${C[2]}: ${fmt(b)} + ${y} = ${fmt(c)}; cả ba: ${fmt(a)} + ${fmt(b)} + ${fmt(c)} = ${fmt(a+b+c)} ${C[3]}.`)});
G("lv",1,()=>{const p=R(3,9)*1000,k=R(3,9),r=R(10,40)*1000,M=pick([100000,200000]);if(p*k+r>=M)throw 0;
  return num(`Em có tờ ${fmt(M)} đồng, mua ${k} củ khoai, mỗi củ giá ${fmt(p)} đồng và một mớ rau giá ${fmt(r)} đồng. Người bán phải trả lại em bao nhiêu đồng?`,M-p*k-r,`Tiền khoai: ${fmt(p)} × ${k} = ${fmt(p*k)} đồng; tổng: ${fmt(p*k)} + ${fmt(r)} = ${fmt(p*k+r)} đồng; trả lại: ${fmt(M)} − ${fmt(p*k+r)} = ${fmt(M-p*k-r)} đồng.`)});
G("lv3",1,()=>{const a=R(1,3),b=R(1,9),c=R(1,4),d=R(10,99),e=R(1,c+a-1),f=R(1,9)*5;
  const x1=a*1000+b*100,x2=x1+c*1000+d,x3=x2-e*1000-f*10;if(x3<=500)throw 0;
  return num(`Xe thứ nhất chở ${a} tấn ${b} tạ gạo, xe thứ hai chở nhiều hơn xe thứ nhất ${c} tấn ${d} kg, xe thứ ba chở ít hơn xe thứ hai ${e} tấn ${f} yến. Cả ba xe chở bao nhiêu ki-lô-gam gạo?`,x1+x2+x3,
   `Đổi ra kg. Xe 1: ${fmt(x1)} kg; xe 2: ${fmt(x1)} + ${fmt(c*1000+d)} = ${fmt(x2)} kg; xe 3: ${fmt(x2)} − ${fmt(e*1000+f*10)} = ${fmt(x3)} kg; cả ba xe: ${fmt(x1+x2+x3)} kg.`)});
G("lv3",2,()=>{let a,h,m,s;do{a=R(3,8);h=R(2,4);m=R(1,3);s=pick([0,30])}while((a*h*2*s)%60);const S=a*h*2,T=S*m+S*s/60;
  return num(`Một người sơn cả hai mặt của một bức tường hình chữ nhật dài ${a} m, cao ${h} m. Cứ sơn 1 m² mất ${m} phút${s?` ${s} giây`:""}. Hỏi sơn xong bức tường mất bao nhiêu phút?`,T,`Diện tích một mặt: ${a} × ${h} = ${a*h} m²; hai mặt: ${S} m²; thời gian: ${S} × ${m} phút${s?` ${s} giây = ${fmt(S*(m*60+s))} giây`:""} = ${T} phút.`)});
G("lv3",2,()=>{const k=R(1,3),A=360*k,ws=[5,6,8,9,10,12,15,18].filter(w=>A%w==0&&A/w>w),w=pick(ws),L=A/w;
  return num(`Một ruộng ngô hình chữ nhật có diện tích ${k} sào (1 sào = 360 m²), chiều rộng ${w} m. Người ta quây lưới xung quanh ruộng. Cần bao nhiêu mét lưới?`,(L+w)*2,`Diện tích: 360 × ${k} = ${fmt(A)} m²; chiều dài: ${fmt(A)} : ${w} = ${L} m; chu vi: (${L} + ${w}) × 2 = ${(L+w)*2} m.`)});

/* ================= TỔNG – HIỆU (có đổi đơn vị, bài toán thực tế) ================= */
G("th",1,()=>{const C=pick([["Trường","học sinh","học sinh nam","học sinh nữ"],["Trang trại","con gà","gà trống","gà mái"],["Thư viện","quyển sách","sách tiếng Việt","sách thiếu nhi"]]);
  let S,H;do{S=R(200,900);H=R(20,300)}while((S+H)%2||H>=S);const lo=(S-H)/2,hi=(S+H)/2,ask=R(0,1);
  return num(`${C[0]} có ${S} ${C[1]}, số ${C[2]} ít hơn số ${C[3]} ${H}. Có bao nhiêu ${ask?C[3]:C[2]}?`,ask?hi:lo,`Số ${C[2]} (số bé): (${S} − ${H}) : 2 = ${lo}; số ${C[3]}: ${S} − ${lo} = ${hi}.`)});
G("th",2,()=>{let a,b;do{a=R(3,9);b=R(2,9)}while((10*a+b)%2);const x=(10*a+b)/2,y=(10*a-b)/2,f=t=>`${Math.floor(t/10)} tấn ${t%10} tạ`;
  return mcq(`Hai xe chở ${a} tấn hàng, xe thứ nhất chở nhiều hơn xe thứ hai ${b} tạ. Xe thứ nhất chở:`,f(x),[f(y),f(x+1),f(Math.max(1,x-2)),`${Math.floor(x/10)} tấn ${x%10} yến`],`Đổi ${a} tấn = ${10*a} tạ. Xe thứ nhất: (${10*a} + ${b}) : 2 = ${x} tạ = ${f(x)}.`)});
G("th3",2,()=>{const M=pick([50000,80000,100000,150000]),r=R(1,9)*1000;let h,T;do{h=R(2,30)*1000;T=M-r}while((T+h)%2000||h>=T);const big=(T+h)/2,sm=T-big,ask=R(0,1);
  return num(`Mẹ cho Lan ${fmt(M)} đồng mua một quyển vở và một hộp bút; Lan còn lại ${fmt(r)} đồng. Quyển vở rẻ hơn hộp bút ${fmt(h)} đồng. Giá ${ask?"hộp bút":"quyển vở"} là bao nhiêu đồng?`,ask?big:sm,
   B3(`Tiền mua vở và bút (tổng): ${fmt(M)} − ${fmt(r)} = ${fmt(T)} đồng.`,`Giá hộp bút: (${fmt(T)} + ${fmt(h)}) : 2 = ${fmt(big)} đồng.`,`Giá quyển vở: ${fmt(T)} − ${fmt(big)} = ${fmt(sm)} đồng.`))});
G("th3",1,()=>{const a=R(22,32),con=R(5,15),S=a+2*con;
  return num(`Mẹ sinh con năm mẹ ${a} tuổi. Hiện nay tổng số tuổi của hai mẹ con là ${S} tuổi. Hỏi hiện nay con bao nhiêu tuổi?`,con,
   B3(`Mẹ sinh con năm ${a} tuổi nên mẹ luôn hơn con ${a} tuổi (hiệu).`,`Tuổi con: (${S} − ${a}) : 2 = ${con} tuổi.`,`Tuổi mẹ: ${con} + ${a} = ${con+a} tuổi (thử lại: ${con} + ${con+a} = ${S} ✔).`))});
G("th3",2,()=>{const em=R(3,10),e=R(2,6),anh=em+e,bo=anh+em+R(20,32),S=bo+anh+em,d=bo-anh-em;
  return num(`Tổng số tuổi của ba bố con là ${S} tuổi. Tuổi bố hơn tổng số tuổi của hai anh em là ${d} tuổi. Anh hơn em ${e} tuổi. Tính tuổi em.`,em,
   B3(`Tuổi bố: (${S} + ${d}) : 2 = ${bo} tuổi.`,`Tổng tuổi hai anh em: ${S} − ${bo} = ${anh+em} tuổi.`,`Tuổi em: (${anh+em} − ${e}) : 2 = ${em} tuổi.`))});
G("th3",2,()=>{let k,d,c;do{k=R(1,4);d=R(2,30)*10;c=R(2,5)}while(d>=360*k||(360*k-d)%2);const S=360*k,rau=(S-d)/2,kg=rau*c;if(kg%10)throw 0;
  return num(`Bác Ba có ${k} sào đất (1 sào = 360 m²) để đào ao và trồng rau. Diện tích trồng rau ít hơn diện tích ao ${d} m². Mỗi mét vuông thu được ${c} kg rau. Bác thu được bao nhiêu yến rau?`,kg/10,
   B3(`Diện tích đất: 360 × ${k} = ${fmt(S)} m².`,`Diện tích trồng rau: (${fmt(S)} − ${d}) : 2 = ${rau} m².`,`Số rau: ${rau} × ${c} = ${fmt(kg)} kg = ${kg/10} yến.`))});

/* ================= CÂU LÝ THUYẾT (viết sẵn) ================= */
[["doc",1,"Số tự nhiên bé nhất là:",["0","1","10","Không có"],0,"Dãy số tự nhiên bắt đầu từ 0: 0, 1, 2, 3, ... nên số tự nhiên bé nhất là 0."],
 ["doc",1,"Dãy số nào dưới đây là dãy số tự nhiên?",["0, 1, 2, 3, 4, ...","1, 2, 3, 4, 5, ...","0, 2, 4, 6, 8, ...","1, 3, 5, 7, 9, ..."],0,"Dãy số tự nhiên bắt đầu từ số 0, hai số liền nhau hơn kém nhau 1 đơn vị."],
 ["doc",1,"Hai số tự nhiên liên tiếp hơn (kém) nhau bao nhiêu đơn vị?",null,"1","Số liền sau hơn số liền trước 1 đơn vị."],
 ["doc",1,"Số chẵn lớn nhất có sáu chữ số là:",null,"999998","Số lớn nhất có sáu chữ số là 999 999 (lẻ), số chẵn liền trước là 999 998."],
 ["doc",1,"Số lẻ bé nhất có bảy chữ số là:",null,"1000001","Số bé nhất có bảy chữ số là 1 000 000 (chẵn), số lẻ liền sau là 1 000 001."],
 ["doc",1,"Các số không chia hết cho 2 là:",["Các số lẻ","Các số chẵn","Các số tròn chục","Các số có tận cùng là 0"],0,"Số không chia hết cho 2 là số lẻ (tận cùng 1, 3, 5, 7, 9)."],
 ["doc",1,"Số bé nhất có chín chữ số là:",null,"100000000","Số bé nhất có chín chữ số là 100 000 000 (một trăm triệu)."],
 ["dv",1,"1 m² = ? dm²",null,"100","Hai đơn vị diện tích liền nhau gấp 100 lần: 1 m² = 100 dm²."],
 ["dv",1,"1 dm² = ? mm²",null,"10000","1 dm² = 100 cm² = 10 000 mm²."],
 ["dv",1,"1 m² = ? cm²",null,"10000","1 m² = 100 dm² = 10 000 cm²."],
 ["dv",1,"1 tấn = ? yến",null,"100","1 tấn = 10 tạ = 100 yến = 1 000 kg."],
 ["dv",1,"Năm 2000 thuộc thế kỉ nào?",["XX","XXI","XIX","XVIII"],0,"Thế kỉ XX gồm các năm từ 1901 đến 2000, nên năm 2000 thuộc thế kỉ XX (chưa sang thế kỉ XXI)."],
 ["hh",1,"Góc có số đo 140° là:",["Góc tù","Góc nhọn","Góc vuông","Góc bẹt"],0,"Góc lớn hơn 90° và bé hơn 180° là góc tù."],
 ["hh",1,"Góc bẹt bằng mấy lần góc vuông?",null,"2","Góc bẹt 180° = 2 × 90°."],
 ["hh",2,"Hình thoi có mấy cặp cạnh song song?",null,"2","Hình thoi có 2 cặp cạnh đối diện song song và 4 cạnh bằng nhau."],
 ["hh",2,"Hình bình hành có đặc điểm nào sau đây?",["Hai cặp cạnh đối diện song song và bằng nhau","Bốn góc vuông","Bốn cạnh bằng nhau và bốn góc vuông","Chỉ có một cặp cạnh song song"],0,"Hình bình hành có hai cặp cạnh đối diện song song và bằng nhau."],
 ["tinh",2,"Trong phép chia cho 9, số dư lớn nhất có thể là:",null,"8","Số dư luôn bé hơn số chia nên số dư lớn nhất là 9 − 1 = 8."]
].forEach(a=>addB(...a));
