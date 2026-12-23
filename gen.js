/* Bộ sinh câu hỏi ngẫu nhiên + câu hỏi bổ sung */
function seeded(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rnd=Math.random;
const R=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const pick=a=>a[R(0,a.length-1)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g," ");
const gcd=(a,b)=>b?gcd(b,a%b):a;
const fr=(a,b)=>{const g=gcd(a,b);a/=g;b/=g;return b==1?String(a):a+"/"+b};
const NAMES=["An","Bình","Chi","Dũng","Hà","Lan","Minh","Nam","Phúc","Quỳnh","Sơn","Thảo"];
const ROM=["","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];

function mcq(q,c,w,exp){
  w=[...new Set(w.map(String))].filter(x=>x!==String(c)).slice(0,3);
  const o=shuffle([String(c),...w]);
  return {q,opts:o,ans:o.indexOf(String(c)),exp};
}
const num=(q,a,exp)=>({q,opts:null,ans:String(a),exp});

const GENS=[];
const G=(topic,term,f,n)=>GENS.push({topic,term,f,n}); /* n: số lượt sinh riêng (nếu có) */

/* ================= HỌC KỲ 1 – nội dung giữa kỳ (term 1) ================= */
const DIG=["trăm nghìn","chục nghìn","nghìn","trăm","chục","đơn vị"];
G("doc",1,()=>{const s=Array.from({length:6},()=>R(1,9));const n=+s.join("");const p=R(0,5);const v=s[p]*10**(5-p);
  return num(`Trong số ${fmt(n)}, chữ số ${s[p]} ở hàng ${DIG[p]} có giá trị là:`,v,`Chữ số ${s[p]} ở hàng ${DIG[p]} nên có giá trị ${fmt(v)}.`)});
G("doc",1,()=>{const d=Array.from({length:6},(_,i)=>R(i?0:1,9));const n=+d.join("");
  return num(`Viết số gồm ${d[0]} trăm nghìn, ${d[1]} chục nghìn, ${d[2]} nghìn, ${d[3]} trăm, ${d[4]} chục, ${d[5]} đơn vị:`,n,`Viết lần lượt từng hàng ta được ${fmt(n)}.`)});
G("doc",1,()=>{const n=R(10000,999998);const up=R(0,1);
  return num(up?`Số liền sau của ${fmt(n)} là:`:`Số liền trước của ${fmt(n)} là:`,up?n+1:n-1,up?`${fmt(n)} + 1 = ${fmt(n+1)}.`:`${fmt(n)} − 1 = ${fmt(n-1)}.`)});
G("ss",1,()=>{const a=R(10000,99999);let b=R(0,3)==0?a:(R(0,1)?a+R(1,900):a-R(1,900));
  const c=a<b?"<":a>b?">":"=";
  return mcq(`Điền dấu thích hợp vào chỗ chấm: ${fmt(a)} ... ${fmt(b)}`,c,["<",">","="],`So sánh từng hàng từ trái sang phải: ${fmt(a)} ${c} ${fmt(b)}.`)});
G("ss",1,()=>{const n=R(10000,999999),p=pick([10,100,1000,10000]);
  const nm={10:"chục",100:"trăm",1000:"nghìn",10000:"chục nghìn"}[p];const r=Math.round(n/p)*p;
  return num(`Làm tròn số ${fmt(n)} đến hàng ${nm} ta được:`,r,`Xét chữ số ở hàng bên phải: từ 5 trở lên làm tròn lên, dưới 5 làm tròn xuống → ${fmt(r)}.`)});
G("ss",1,()=>{const s=new Set();while(s.size<4)s.add(R(10000,99999));const a=[...s];const mx=R(0,1);
  const c=mx?Math.max(...a):Math.min(...a);
  return mcq(`Số ${mx?"lớn":"bé"} nhất trong các số ${a.map(fmt).join("; ")} là:`,fmt(c),a.filter(x=>x!=c).map(fmt),`So sánh các số, số ${mx?"lớn":"bé"} nhất là ${fmt(c)}.`)});
G("tinh",1,()=>{const a=R(10000,99999),b=R(1000,99999);return num(`Tính: ${fmt(a)} + ${fmt(b)} = ?`,a+b,`${fmt(a)} + ${fmt(b)} = ${fmt(a+b)}.`)});
G("tinh",1,()=>{const a=R(50000,99999),b=R(1000,49999);return num(`Tính: ${fmt(a)} − ${fmt(b)} = ?`,a-b,`${fmt(a)} − ${fmt(b)} = ${fmt(a-b)}.`)});
G("tinh",1,()=>{const a=R(1000,19999),b=R(2,9);return num(`Tính: ${fmt(a)} × ${b} = ?`,a*b,`${fmt(a)} × ${b} = ${fmt(a*b)}.`)});
G("tinh",1,()=>{const b=R(2,9),c=R(1000,9999);return num(`Tính: ${fmt(b*c)} : ${b} = ?`,c,`${fmt(b*c)} : ${b} = ${fmt(c)}.`)});
G("tinh",1,()=>{const t=R(0,2);let q,v,s;
  if(t==0){const a=R(10,99),b=R(2,9),c=R(2,9);q=`${a} + ${b} × ${c}`;v=a+b*c;s=`${a} + ${b*c} = ${v} (nhân trước, cộng sau)`}
  else if(t==1){const b=R(10,50),a=b+R(5,50),c=R(2,9);q=`(${a} − ${b}) × ${c}`;v=(a-b)*c;s=`${a-b} × ${c} = ${v} (trong ngoặc trước)`}
  else{const b=R(2,9),c=R(2,9),a=b*c+R(5,60);q=`${a} − ${b} × ${c}`;v=a-b*c;s=`${a} − ${b*c} = ${v} (nhân trước, trừ sau)`}
  return num(`Giá trị của biểu thức ${q} là:`,v,`${q} = ${s}.`)});
G("tinh",1,()=>{const t=R(0,4),x=R(1000,9999),a=R(10,999),m=R(2,9),y=R(10,500);let eq,ans,s;
  if(t==0){eq=`x + ${a} = ${fmt(x+a)}`;ans=x;s=`Muốn tìm số hạng, lấy tổng trừ đi số hạng kia: x = ${fmt(x+a)} − ${a}`}else if(t==1){eq=`x − ${a} = ${fmt(x-a)}`;ans=x;s=`Muốn tìm số bị trừ, lấy hiệu cộng với số trừ: x = ${fmt(x-a)} + ${a}`}
  else if(t==2){eq=`${fmt(x+a)} − x = ${a}`;ans=x;s=`Muốn tìm số trừ, lấy số bị trừ trừ đi hiệu: x = ${fmt(x+a)} − ${a}`}else if(t==3){eq=`x × ${m} = ${fmt(x*m)}`;ans=x;s=`Muốn tìm thừa số, lấy tích chia cho thừa số kia: x = ${fmt(x*m)} : ${m}`}else{eq=`x : ${m} = ${y}`;ans=y*m;s=`Muốn tìm số bị chia, lấy thương nhân với số chia: x = ${y} × ${m}`}
  return num(`Tìm x biết: ${eq}. Giá trị của x là:`,ans,`${s} = ${fmt(ans)}.`)});
G("tinh",1,()=>{const k=R(2,9),[a,b]=pick([[25,4],[125,8],[5,2]]);
  return num(`Tính nhanh: ${a} × ${k} × ${b} = ?`,a*k*b,`Nhân ${a} × ${b} = ${a*b} trước, rồi nhân với ${k} được ${fmt(a*b*k)}.`)});
G("tinh",1,()=>{const a=R(11,89),b=R(11,89);return num(`Tính nhanh: ${a} + ${b} + ${100-b} = ?`,a+100,`${b} + ${100-b} = 100 nên kết quả là ${a} + 100 = ${a+100}.`)});
function listWithMean(n,m){const a=[];let s=0;for(let i=0;i<n-1;i++){const v=m+R(-8,8);a.push(v);s+=v}const l=m*n-s;return l<1?listWithMean(n,m):(a.push(l),a)}
G("tbc",1,()=>{const n=R(3,5),m=R(20,99),a=listWithMean(n,m);
  return num(`Trung bình cộng của các số ${a.join("; ")} là:`,m,`(${a.join(" + ")}) : ${n} = ${m*n} : ${n} = ${m}.`)});
G("tbc",1,()=>{const n=R(3,4),t=R(0,1),m=t?R(125,145):R(20,99)*2,a=listWithMean(n,m);
  const [pre,u,ask]=t?[`${n} bạn học sinh có chiều cao lần lượt là`,"cm","Trung bình mỗi bạn cao bao nhiêu xăng-ti-mét?"]:[`Một cửa hàng bán gạo trong ${n} ngày, số gạo bán được mỗi ngày lần lượt là`,"kg","Trung bình mỗi ngày bán được bao nhiêu ki-lô-gam gạo?"];
  return num(`${pre} ${a.join(` ${u}, `)} ${u}. ${ask}`,m,`(${a.join(" + ")}) : ${n} = ${m}.`)});
G("th",1,()=>{let S,H;do{S=R(20,200);H=R(2,S-2)}while((S+H)%2);const big=R(0,1);
  return num(`Tổng của hai số là ${S}, hiệu của hai số là ${H}. Tìm số ${big?"lớn":"bé"}:`,big?(S+H)/2:(S-H)/2,big?`Số lớn = (${S} + ${H}) : 2 = ${(S+H)/2}.`:`Số bé = (${S} − ${H}) : 2 = ${(S-H)/2}.`)});
G("th",1,()=>{let S,H;do{S=R(20,120);H=R(2,S-2)}while((S+H)%2);const [n1,n2]=shuffle(NAMES).slice(0,2);const a=R(0,1);
  return num(`${n1} và ${n2} có tất cả ${S} quyển vở. ${n1} có nhiều hơn ${n2} ${H} quyển. ${a?n1:n2} có bao nhiêu quyển vở?`,a?(S+H)/2:(S-H)/2,`Số lớn = (${S} + ${H}) : 2 = ${(S+H)/2}; số bé = (${S} − ${H}) : 2 = ${(S-H)/2}.`)});
G("dv",1,()=>{const x=R(2,60),y=R(1,99),t=R(0,7);
  const L=[[`${x} yến = ? kg`,x*10,"1 yến = 10 kg."],[`${x} tạ = ? kg`,x*100,"1 tạ = 100 kg."],[`${x} tấn = ? kg`,x*1000,"1 tấn = 1 000 kg."],
   [`${x} tạ ${y} kg = ? kg`,x*100+y,`${x} tạ = ${x*100} kg; ${x*100} + ${y} = ${x*100+y} kg.`],[`${x*10} kg = ? yến`,x,"10 kg = 1 yến."],[`${x*100} kg = ? tạ`,x,"100 kg = 1 tạ."],
   [`${x%9+1} phút ${y%60} giây = ? giây`,(x%9+1)*60+y%60,"1 phút = 60 giây."],[`${x%9+2} giờ = ? phút`,(x%9+2)*60,"1 giờ = 60 phút."]][t];
  return num(L[0].replace(/^(\S+)/,"Đổi: $1"),L[1],L[2])});
G("dv",1,()=>{const y=R(1000,2020),c=Math.ceil(y/100);
  return mcq(`Năm ${y} thuộc thế kỉ nào?`,ROM[c],[c-1,c+1,c-2,c+2,c-3].map(i=>ROM[i]).filter(Boolean),`Năm ${y} nằm trong khoảng từ ${(c-1)*100+1} đến ${c*100} nên thuộc thế kỉ ${ROM[c]}.`)});
G("hh",1,()=>{const A=pick([20,30,45,60,75,80,90,100,110,120,135,150,170,180]);
  const t=A<90?"Góc nhọn":A==90?"Góc vuông":A<180?"Góc tù":"Góc bẹt";
  return mcq(`Góc có số đo ${A}° là:`,t,["Góc nhọn","Góc vuông","Góc tù","Góc bẹt"],`Góc nhọn < 90°; góc vuông = 90°; góc tù lớn hơn 90° và nhỏ hơn 180°; góc bẹt = 180°.`)});
G("lv",1,()=>{const a=R(12,48),b=R(5,20),tot=a*b,c=pick([2,3,4,5,6,8,10]);if(tot%c)throw 0;
  return num(`Mỗi hộp có ${a} chiếc bút, cô giáo mua ${b} hộp rồi chia đều cho ${c} bạn. Mỗi bạn nhận được bao nhiêu chiếc bút?`,tot/c,`Số bút: ${a} × ${b} = ${tot}; mỗi bạn: ${tot} : ${c} = ${tot/c}.`)});
G("lv",1,()=>{const a=R(500,2000),h=R(50,300);
  return num(`Tuần đầu một đội trồng được ${a} cây, tuần thứ hai trồng nhiều hơn tuần đầu ${h} cây. Cả hai tuần đội trồng được bao nhiêu cây?`,2*a+h,`Tuần hai: ${a} + ${h} = ${a+h}; cả hai tuần: ${a} + ${a+h} = ${2*a+h}.`)});

/* ================= HỌC KỲ 1 – cuối kỳ (term 2) ================= */
G("doc",2,()=>{const k=R(4,7),big=R(0,1);
  return num(`Số ${big?"lớn":"bé"} nhất có ${k} chữ số là:`,big?10**k-1:10**(k-1),`Số ${big?"lớn":"bé"} nhất có ${k} chữ số là ${fmt(big?10**k-1:10**(k-1))}.`)});
G("doc",2,()=>{const x=R(1,9),y=R(1,9),z=R(1,9);const n=x*1000000+y*100000+z*10000;
  return num(`Viết số gồm ${x} triệu, ${y} trăm nghìn, ${z} chục nghìn:`,n,`${x} triệu = ${fmt(x*1000000)}; ${y} trăm nghìn = ${fmt(y*100000)}; ${z} chục nghìn = ${fmt(z*10000)} → ${fmt(n)}.`)});
G("tinh",2,()=>{const a=R(100,999),b=R(11,99);return num(`Tính: ${a} × ${b} = ?`,a*b,`${a} × ${b} = ${fmt(a*b)}.`)});
G("tinh",2,()=>{const b=R(11,99),c=R(100,999);return num(`Tính: ${fmt(b*c)} : ${b} = ?`,c,`${fmt(b*c)} : ${b} = ${c}.`)});
G("tinh",2,()=>{const a=R(2,9)*100,b=R(2,9)*10;return num(`Tính: ${fmt(a*b*10)} : ${a*10} = ?`,b,`Cùng xoá ba chữ số 0 ở tận cùng số bị chia và số chia: ${fmt(a*b*10)} : ${a*10} = ${a*b/100} : ${a/100} = ${b}.`)});
G("tbc",2,()=>{let a,b,c;do{a=R(10,99);b=R(10,99);c=R(10,99)}while((a+b+c)%3);
  return num(`Trung bình cộng của ba số là ${(a+b+c)/3}. Biết hai số là ${a} và ${b}, số thứ ba là:`,c,`Tổng ba số: ${(a+b+c)/3} × 3 = ${a+b+c}; số thứ ba: ${a+b+c} − ${a} − ${b} = ${c}.`)});
G("th",2,()=>{let S,H;do{S=R(20,60);H=R(2,S-2)}while((S+H)%2);const w=(S+H)/2,l=(S-H)/2;
  return num(`Một mảnh vườn hình chữ nhật có nửa chu vi ${S} m, chiều dài hơn chiều rộng ${H} m. Diện tích mảnh vườn là (m²):`,w*l,`Chiều dài ${w} m, chiều rộng ${l} m; diện tích ${w} × ${l} = ${w*l} m².`)});
G("dv",2,()=>{const x=R(2,9),y=R(1,99),t=R(0,3);
  const L=[[`Đổi: ${x} tấn ${y} kg = ? kg`,x*1000+y,`${x} tấn = ${x*1000} kg; ${x*1000} + ${y} = ${x*1000+y} kg.`],[`Đổi: ${x} thế kỉ = ? năm`,x*100,`1 thế kỉ = 100 năm; ${x} × 100 = ${x*100} năm.`],[`Đổi ${x*60+y%60} giây = ${x} phút và bao nhiêu giây?`,y%60,`${x} phút = ${x*60} giây; ${x*60+y%60} − ${x*60} = ${y%60} giây.`],[`Đổi: ${x} tấn = ? tạ`,x*10,`1 tấn = 10 tạ; ${x} × 10 = ${x*10} tạ.`]][t];
  return num(L[0],L[1],L[2])});
G("dv",2,()=>{const c=R(15,21);
  return mcq(`Thế kỉ ${ROM[c]} bắt đầu từ năm nào?`,(c-1)*100+1,[(c-1)*100,c*100,c*100+1],`Thế kỉ ${ROM[c]} bắt đầu từ năm ${(c-1)*100+1} và kết thúc năm ${c*100}.`)});
G("lv",2,()=>{let n,a,b,c;do{n=R(500,900);a=R(50,200);b=R(50,200);c=pick([2,3,4,5,6,8,10])}while((n-a-b)%c);
  return num(`Cửa hàng có ${n} kg gạo, buổi sáng bán ${a} kg, buổi chiều bán ${b} kg. Số gạo còn lại chia đều vào ${c} túi. Mỗi túi có bao nhiêu ki-lô-gam gạo?`,(n-a-b)/c,`Còn lại: ${n} − ${a} − ${b} = ${n-a-b} kg; mỗi túi: ${n-a-b} : ${c} = ${(n-a-b)/c} kg.`)});
G("lv",2,()=>{const a=R(12,30),b=R(25,40);
  return num(`Một trường có ${a} lớp, mỗi lớp có ${b} học sinh. Hỏi trường đó có tất cả bao nhiêu học sinh?`,a*b,`${a} × ${b} = ${a*b} học sinh.`)});

/* ================= HỌC KỲ 2 – giữa kỳ (term 3) ================= */
const DEN=[2,3,4,5,6,8,9,10,12];
function cop(){let a,b;do{b=pick([3,4,5,6,7,8,9,10,11,12]);a=R(1,b-1)}while(gcd(a,b)!=1);return [a,b]}
const RULE={2:"Số có chữ số tận cùng là 0, 2, 4, 6, 8 thì chia hết cho 2.",3:"Số có tổng các chữ số chia hết cho 3 thì chia hết cho 3.",5:"Số có chữ số tận cùng là 0 hoặc 5 thì chia hết cho 5.",9:"Số có tổng các chữ số chia hết cho 9 thì chia hết cho 9."};
G("cd",3,()=>{const k=pick([2,3,5,9]);const c=R(Math.ceil(1000/k),Math.floor(9999/k))*k;
  const w=(k==9&&c<9990)?[c+3]:[];while(w.length<3){const n=R(1000,9999);if(n%k&&!w.includes(n))w.push(n)}
  return mcq(`Số nào sau đây chia hết cho ${k}?`,fmt(c),w.map(fmt),RULE[k])});
G("cd",3,()=>{for(;;){const d=[R(1,9),R(0,9),R(0,9)],p=R(0,2),v=[];
  for(let x=(p==0?1:0);x<=9;x++){const t=[...d];t[p]=x;if((t[0]+t[1]+t[2])%9==0)v.push(x)}
  if(v.length==1){const s=d.map((e,i)=>i==p?"*":e).join("");
    return num(`Tìm chữ số thích hợp thay cho dấu * để số ${s} chia hết cho 9:`,v[0],`Tổng các chữ số phải chia hết cho 9, nên chữ số cần tìm là ${v[0]}.`)}}});
G("cd",3,()=>{const c=R(100,999)*10;const w=[];while(w.length<3){const n=R(100,999)*10+pick([1,2,4,5,6,8]);if(!w.includes(n))w.push(n)}
  return mcq("Số nào sau đây chia hết cho cả 2 và 5?",fmt(c),w.map(fmt),"Số chia hết cho cả 2 và 5 có chữ số tận cùng là 0.")});
G("ps",3,()=>{const [a,b]=cop(),k=R(2,6);
  return num(`Rút gọn phân số ${a*k}/${b*k} ta được phân số tối giản:`,`${a}/${b}`,`Chia cả tử số và mẫu số cho ${k}: ${a}/${b}.`)});
G("ps",3,()=>{const [a,b]=cop(),k=R(2,5);
  return mcq(`Phân số nào bằng phân số ${a}/${b}?`,`${a*k}/${b*k}`,[`${a+k}/${b+k}`,`${a*k}/${b}`,`${a}/${b*k}`,`${a+1}/${b+1}`],`Nhân cả tử số và mẫu số với ${k}: ${a*k}/${b*k}.`)});
G("ps",3,()=>{let a,b,c,d;do{b=pick(DEN);d=pick(DEN);a=R(1,b);c=R(1,d)}while(b==d);
  const x=a*d,y=c*b,s=x<y?"<":x>y?">":"=";
  return mcq(`So sánh hai phân số: ${a}/${b} ... ${c}/${d}`,s,["<",">","="],`Quy đồng: ${x}/${b*d} và ${y}/${b*d} nên ${a}/${b} ${s} ${c}/${d}.`)});
function twoFr(){const b=pick(DEN),d=R(0,2)?pick(DEN):b;return [R(1,b-1),b,R(1,d-1),d]}
G("ps",3,()=>{const [a,b,c,d]=twoFr(),m=b*d,n=a*d+c*b;
  return num(`Tính: ${a}/${b} + ${c}/${d} = ? (kết quả rút gọn, viết dạng a/b)`,fr(n,m),`Quy đồng: ${a*d}/${m} + ${c*b}/${m} = ${n}/${m} = ${fr(n,m)}.`)});
G("ps",3,()=>{for(;;){const [a,b,c,d]=twoFr(),m=b*d,x=a*d-c*b;
  if(x>0)return num(`Tính: ${a}/${b} − ${c}/${d} = ? (kết quả rút gọn, viết dạng a/b)`,fr(x,m),`Quy đồng: ${a*d}/${m} − ${c*b}/${m} = ${x}/${m} = ${fr(x,m)}.`)}});
G("ps",3,()=>{const [a,b,c,d]=twoFr();
  return num(`Tính: ${a}/${b} × ${c}/${d} = ? (kết quả rút gọn, viết dạng a/b)`,fr(a*c,b*d),`${a} × ${c} = ${a*c}; ${b} × ${d} = ${b*d}; rút gọn được ${fr(a*c,b*d)}.`)});
G("ps",3,()=>{const [a,b,c,d]=twoFr();
  return num(`Tính: ${a}/${b} : ${c}/${d} = ? (kết quả rút gọn, viết dạng a/b)`,fr(a*d,b*c),`${a}/${b} × ${d}/${c} = ${a*d}/${b*c} = ${fr(a*d,b*c)}.`)});
G("ps",3,()=>{const L=[];while(L.length<4){const [a,b]=cop();const t=`${a}/${b}`;if(!L.includes(t))L.push(t)}
  const bad=[];while(bad.length<3){const b=pick([4,6,8,9,10,12]),k=pick([2,3]);const a=R(1,b-1)*k,B2=b*k;if(!bad.includes(`${a}/${B2}`)&&gcd(a,B2)>1)bad.push(`${a}/${B2}`)}
  return mcq("Phân số nào sau đây là phân số tối giản?",L[0],bad,"Phân số tối giản là phân số mà tử số và mẫu số không cùng chia hết cho số nào lớn hơn 1.")});
G("lv",3,()=>{const b=R(3,9),a=R(1,b-1),u=R(2,12),n=b*u,t=R(0,1);
  return num(`Một cửa hàng có ${n} kg đường, đã bán ${a}/${b} số đường đó. ${t?"Cửa hàng còn lại":"Cửa hàng đã bán"} bao nhiêu ki-lô-gam đường?`,t?n-a*u:a*u,`${n} : ${b} × ${a} = ${a*u} kg đã bán; còn lại ${n-a*u} kg.`)});
G("dv",3,()=>{const x=R(2,50),y=R(1,99),t=R(0,6);
  const L=[[`${x} m² = ? dm²`,x*100],[`${x} dm² = ? cm²`,x*100],[`${x} cm² = ? mm²`,x*100],[`${x} m² ${y} dm² = ? dm²`,x*100+y],[`${x} dm² ${y} cm² = ? cm²`,x*100+y],[`${x*100} dm² = ? m²`,x],[`${x*10000} cm² = ? m²`,x]][t];
  return num("Đổi: "+L[0],L[1],"1 m² = 100 dm²; 1 dm² = 100 cm²; 1 cm² = 100 mm².")});
G("hh",3,()=>{const a=R(5,30),h=R(3,20),t=R(0,1);
  return t?num(`Hình bình hành có diện tích ${a*h} cm², độ dài đáy ${a} cm. Chiều cao là (cm):`,h,`Chiều cao = ${a*h} : ${a} = ${h} cm.`)
         :num(`Hình bình hành có độ dài đáy ${a} cm, chiều cao ${h} cm. Diện tích là (cm²):`,a*h,`S = ${a} × ${h} = ${a*h} cm².`)});
G("hh",3,()=>{const d1=R(2,15)*2,d2=R(3,20);
  return num(`Hình thoi có độ dài hai đường chéo là ${d1} cm và ${d2} cm. Diện tích hình thoi là (cm²):`,d1*d2/2,`S = (${d1} × ${d2}) : 2 = ${d1*d2/2} cm².`)});
G("hh",3,()=>{const a=R(3,25),t=R(0,2);
  return t==0?num(`Hình thoi có độ dài cạnh ${a} cm. Chu vi hình thoi là (cm):`,a*4,`${a} × 4 = ${a*4} cm.`)
   :t==1?num(`Hình thoi có chu vi ${a*4} cm. Độ dài một cạnh là (cm):`,a,`${a*4} : 4 = ${a} cm.`)
   :(()=>{const b=R(3,25);return num(`Hình bình hành có hai cạnh liên tiếp dài ${a} cm và ${b} cm. Chu vi là (cm):`,(a+b)*2,`(${a} + ${b}) × 2 = ${(a+b)*2} cm.`)})()});

/* ================= HỌC KỲ 2 – cuối kỳ (term 4) ================= */
G("cd",4,()=>{const ks=pick([[2],[3],[5],[9],[2,5],[2,9],[3,5],[5,9]]),l=ks.reduce((x,y)=>x*y/gcd(x,y)),big=R(0,1);
  let a=big?999:100;while(a%l)a+=big?-1:1;
  return num(`Số ${big?"lớn":"bé"} nhất có ba chữ số chia hết cho ${ks.length>1?"cả ":""}${ks.join(" và ")} là:`,a,`Số cần tìm chia hết cho ${l}; số ${big?"lớn":"bé"} nhất có ba chữ số là ${a}.`)});
G("tl",4,()=>{const [p,q]=cop(),k=R(2,9),sw=R(0,1);const a=sw?q*k:p*k,b=sw?p*k:q*k;
  return num(`Tỉ số của ${a} và ${b} viết dưới dạng phân số tối giản là:`,fr(a,b),`${a}/${b} = ${fr(a,b)}.`)});
function pq(){let p,q;do{p=R(1,6);q=R(2,8)}while(p==q||gcd(p,q)!=1);return [p,q]}
G("tl",4,()=>{const [p,q]=pq(),u=R(3,30),S=u*(p+q),f=R(0,1);
  return num(`Tổng của hai số là ${S}. Tỉ số của số thứ nhất và số thứ hai là ${p}/${q}. Số thứ ${f?"nhất":"hai"} là:`,f?u*p:u*q,`Tổng số phần: ${p} + ${q} = ${p+q}; mỗi phần: ${S} : ${p+q} = ${u}; số thứ ${f?"nhất":"hai"}: ${u} × ${f?p:q} = ${u*(f?p:q)}.`)});
G("tl",4,()=>{let p,q;do{p=R(2,8);q=R(1,p-1)}while(gcd(p,q)!=1);const u=R(3,30),H=u*(p-q),f=R(0,1);
  return num(`Hiệu của hai số là ${H}. Tỉ số của số thứ nhất và số thứ hai là ${p}/${q}. Số thứ ${f?"nhất":"hai"} là:`,f?u*p:u*q,`Hiệu số phần: ${p} − ${q} = ${p-q}; mỗi phần: ${H} : ${p-q} = ${u}; số thứ ${f?"nhất":"hai"}: ${u*(f?p:q)}.`)});
G("tl",4,()=>{const k=pick([100,200,500,1000,2000,5000,10000]),t=R(0,1);
  if(t){const a=R(2,20);return num(`Trên bản đồ tỉ lệ 1 : ${fmt(k)}, quãng đường từ A đến B dài ${a} cm. Độ dài thật của quãng đường là (mét):`,a*k/100,`${a} × ${fmt(k)} = ${fmt(a*k)} cm = ${fmt(a*k/100)} m.`)}
  const m=R(2,12),L=m*k/100;return num(`${k<=500?"Một khoảng sân":"Một đoạn đường"} dài ${fmt(L)} m, vẽ trên bản đồ tỉ lệ 1 : ${fmt(k)} thì dài bao nhiêu xăng-ti-mét?`,m,`${fmt(L)} m = ${fmt(L*100)} cm; ${fmt(L*100)} : ${fmt(k)} = ${m} cm.`)});
G("lv",4,()=>{const [p,q0]=pq();const p1=Math.min(p,q0),q1=Math.max(p,q0);
  const u=R(2,12),P=2*u*(p1+q1),w=u*p1,l=u*q1,t=R(0,2);
  const ask=["chiều dài (m)","chiều rộng (m)","diện tích (m²)"][t],ans=[l,w,w*l][t];
  return num(`Hình chữ nhật có chu vi ${P} m, chiều rộng bằng ${p1}/${q1} chiều dài. Tính ${ask}:`,ans,`Nửa chu vi: ${P/2} m = ${p1+q1} phần; mỗi phần ${u} m; rộng ${w} m, dài ${l} m; diện tích ${w*l} m².`)});
G("lv",4,()=>{let c,k;do{c=R(5,15);k=R(3,6)}while(c*(k-1)<20||c*(k-1)>38);const H=c*(k-1),f=R(0,1);
  return num(`Mẹ hơn con ${H} tuổi, tuổi mẹ gấp ${k} lần tuổi con. Tuổi ${f?"mẹ":"con"} là:`,f?c*k:c,`Hiệu số phần: ${k} − 1 = ${k-1}; tuổi con: ${H} : ${k-1} = ${c}; tuổi mẹ: ${c*k}.`)});
G("lv",4,()=>{let p,q,u;do{[p,q]=pq();u=R(2,9)}while(u*(p+q)<24||u*(p+q)>45);const S=u*(p+q);
  return num(`Lớp 4A có ${S} học sinh, số bạn nữ bằng ${p}/${q} số bạn nam. Số bạn nam là:`,u*q,`Tổng số phần: ${p+q}; mỗi phần ${u} học sinh; số bạn nam: ${u} × ${q} = ${u*q}.`)});
G("lv",4,()=>{const b=R(3,9),a=R(1,b-1),u=R(2,12);
  return num(`${a}/${b} số quả cam trong rổ là ${a*u} quả. Hỏi rổ có tất cả bao nhiêu quả cam?`,b*u,`Mỗi phần: ${a*u} : ${a} = ${u}; cả rổ: ${u} × ${b} = ${b*u} quả.`)});
G("tinh",4,()=>{const [a,b]=cop(),t=R(0,2);
  if(t==0){const m=R(1,8);return num(`Tìm x: x × ${a}/${b} = ${a*m}. Giá trị của x là:`,b*m,`x = ${a*m} : ${a}/${b} = ${a*m} × ${b}/${a} = ${b*m}.`)}
  if(t==1){const m=R(1,8);return num(`Tìm x: x : ${a}/${b} = ${b*m}. Giá trị của x là:`,a*m,`x = ${b*m} × ${a}/${b} = ${a*m}.`)}
  const c=R(a+1,a+5);return num(`Tìm x: x + ${a}/${b} = ${c}/${b}. Giá trị của x là: (viết dạng a/b)`,fr(c-a,b),`x = ${c}/${b} − ${a}/${b} = ${fr(c-a,b)}.`)});
G("ps",4,()=>{const [a,b,c,d]=twoFr(),[e,f]=cop();
  return num(`Tính: ${a}/${b} × ${c}/${d} + ${e}/${f} = ? (kết quả rút gọn, viết dạng a/b)`,fr(a*c*f+e*b*d,b*d*f),`Nhân trước: ${fr(a*c,b*d)}; sau đó cộng với ${e}/${f}.`)});

/* ================= Câu hỏi lý thuyết bổ sung ================= */
[
["hh",1,"Góc nhọn là góc có số đo:",["Nhỏ hơn 90°","Bằng 90°","Lớn hơn 90°","Bằng 180°"],0,"Góc nhọn bé hơn góc vuông (90°)."],
["hh",2,"Trong hình chữ nhật ABCD, cạnh AB vuông góc với cạnh nào?",["CD","AD","AC","BD"],1,"Hai cạnh liền kề của hình chữ nhật vuông góc với nhau."],
["hh",2,"Hai đường thẳng cùng vuông góc với một đường thẳng thứ ba thì hai đường thẳng đó:",["Song song với nhau","Vuông góc với nhau","Cắt nhau","Trùng nhau"],0,"Trong cùng một mặt phẳng, hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì song song."],
["hh",3,"Trong các hình sau, hình nào có hai cặp cạnh đối song song và bằng nhau?",["Hình tam giác","Hình bình hành","Hình tròn","Hình thang vuông"],1,"Đó là đặc điểm của hình bình hành."],
["hh",3,"Hình thoi có đặc điểm nào sau đây?",["Bốn cạnh bằng nhau","Bốn góc vuông","Chỉ có hai cạnh bằng nhau","Không có cạnh nào song song"],0,"Hình thoi có bốn cạnh bằng nhau, các cạnh đối song song."],
["hh",3,"Hai đường chéo của hình thoi:",["Song song với nhau","Vuông góc với nhau","Luôn bằng nhau","Không cắt nhau"],1,"Hai đường chéo hình thoi vuông góc với nhau."],
["cd",3,"Dấu hiệu chia hết cho 3 là:",["Tổng các chữ số chia hết cho 3","Chữ số tận cùng là 3","Chữ số tận cùng là số chẵn","Chữ số tận cùng là 0 hoặc 5"],0,"Số có tổng các chữ số chia hết cho 3 thì chia hết cho 3."],
["cd",3,"Số nào chia hết cho 2 nhưng không chia hết cho 5?",["340","215","512","1 000"],2,"512 tận cùng là 2 (chia hết cho 2), không tận cùng 0 hoặc 5."],
["ps",3,"Phân số 5/5 bằng:",["0","1","5","10"],1,"Tử số bằng mẫu số thì phân số bằng 1."],
["ps",3,"Phân số nào lớn hơn 1?",["3/4","7/7","9/5","2/3"],2,"Phân số có tử số lớn hơn mẫu số thì lớn hơn 1."],
["ps",3,"Muốn cộng hai phân số khác mẫu số ta làm thế nào?",["Cộng tử số với tử số, mẫu số với mẫu số","Quy đồng mẫu số rồi cộng hai tử số","Nhân hai mẫu số với nhau","Cộng hai mẫu số rồi giữ nguyên tử số"],1,"Quy đồng mẫu số rồi cộng hai tử số, giữ nguyên mẫu số chung."],
["ps",3,"Muốn chia một phân số cho một phân số ta:",["Nhân phân số thứ nhất với phân số thứ hai đảo ngược","Cộng hai phân số","Trừ hai phân số","Giữ nguyên phân số thứ nhất"],0,"Chia cho một phân số là nhân với phân số đảo ngược."],
["tl",4,"Tỉ lệ bản đồ 1 : 1000 cho biết:",["Độ dài thu nhỏ 1 000 lần so với độ dài thật","Độ dài thật nhỏ hơn bản đồ 1 000 lần","Độ dài trên bản đồ gấp 1 000 lần độ dài thật","Độ dài thật bằng độ dài trên bản đồ"],0,"Tỉ lệ 1 : 1000 nghĩa là 1 đơn vị trên bản đồ ứng với 1 000 đơn vị thật."],
["dv",1,"Đơn vị đo khối lượng nào lớn nhất?",["Yến","Tạ","Tấn","Ki-lô-gam"],2,"1 tấn = 10 tạ = 100 yến = 1 000 kg."],
["dv",1,"1 thế kỉ có bao nhiêu năm?",["10","100","1 000","50"],1,"1 thế kỉ = 100 năm."],
["ss",1,"Số nào làm tròn đến hàng nghìn được 36 000?",["36 540","35 480","36 499","37 100"],2,"36 499 có chữ số hàng trăm là 4 nên làm tròn xuống 36 000."],
["doc",2,"Trong số 12 345 678, chữ số 3 thuộc hàng nào?",["Hàng nghìn","Hàng chục nghìn","Hàng trăm nghìn","Hàng triệu"],2,"Từ trái sang: chục triệu, triệu, trăm nghìn → chữ số 3 ở hàng trăm nghìn."],
["tbc",2,"Trung bình cộng của hai số là 15, một trong hai số là 10. Số kia là:",null,"20","Tổng hai số: 15 × 2 = 30; số kia: 30 − 10 = 20."]
].forEach(a=>B.push({id:"x"+B.length,topic:a[0],term:a[1],q:a[2],opts:a[3],ans:a[4],exp:a[5]}));

/* ================= Tạo ngân hàng ================= */
let GID=0;
function genQs(topic,terms,times){
  const out=[],seen=new Set();
  GENS.filter(g=>(!topic||g.topic==topic)&&terms.includes(g.term)).forEach(g=>{
    for(let t=0;t<(g.n||times);t++){
      let q;try{q=g.f()}catch(e){continue}
      if(!q||seen.has(q.q))continue;seen.add(q.q);
      q.topic=g.topic;q.term=g.term;q.id="g"+(GID++);out.push(q);
    }});
  return out;
}
/* ===== NGÂN HÀNG ĐỀ CỐ ĐỊNH =====
   Câu viết sẵn + câu sinh một lần bằng bộ ngẫu nhiên cố định (seed) => mỗi lần mở app ngân hàng luôn giống nhau.
   Đề thi / luyện tập chỉ rút câu từ ngân hàng này. */

/* lấy n câu, chia đều theo dạng bài */
function pickBalanced(pool,n){
  const seen=new Set(),by={};
  shuffle(pool).forEach(q=>{if(seen.has(q.q))return;seen.add(q.q);(by[q.topic]=by[q.topic]||[]).push(q)});
  const keys=shuffle(Object.keys(by)),out=[];
  while(out.length<n&&keys.some(k=>by[k].length))keys.forEach(k=>{if(out.length<n&&by[k].length)out.push(by[k].pop())});
  return shuffle(out);
}
