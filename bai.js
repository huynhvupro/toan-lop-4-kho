/* ===== BÀI HỌC VÀ LỊCH ÔN 35 TUẦN (Kết nối tri thức) =====
   L[số bài] = [tên bài, nguồn câu hỏi…]. Nguồn là "dạng|mẫu" (lọc trong ngân hàng BANK) hoặc hàm tự sinh câu hỏi. */
const L={},BL=(n,t,...s)=>L[n]=[t,...s];
const s5=()=>R(10000,99999),lon=k=>R(10**(k-1),10**k-1);
const hv=(w,h,s)=>`<svg class="fig" viewBox="0 0 ${w} ${h}" style="max-width:${w}px" role="img" aria-label="Hình vẽ">${s}</svg>`;
/* hình chữ nhật ABCD để hỏi song song, vuông góc */
const HCN=hv(240,130,`<rect x="30" y="25" width="180" height="80" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><g font-size="16" font-weight="700" fill="#1e293b"><text x="14" y="24">A</text><text x="214" y="24">B</text><text x="214" y="122">C</text><text x="14" y="122">D</text></g>`);
const gSS=()=>{const p=pick([["AB","DC"],["AD","BC"],["DC","AB"],["BC","AD"]]);return mcq(`Trong hình chữ nhật ABCD, cạnh ${p[0]} song song với cạnh nào?${HCN}`,p[1],["AB","BC","DC","AD","AC"].filter(x=>x!=p[0]&&x!=p[1]),`Hai cạnh đối diện của hình chữ nhật song song với nhau: ${p[0]} song song với ${p[1]}.`)};
const gVG=()=>{const p=pick([["AB","DC","AD"],["AD","BC","AB"],["DC","AB","BC"],["BC","AD","DC"]]);return mcq(`Trong hình chữ nhật ABCD, cạnh ${p[0]} vuông góc với cạnh nào?${HCN}`,p[2],[p[1],"AC"],`Hai cạnh liền nhau của hình chữ nhật vuông góc với nhau: ${p[0]} vuông góc với ${p[2]}.`)};
const DH=(h)=>{const a=(h%12)*30,P=(r,g)=>`${60+r*Math.sin(g*Math.PI/180)},${60-r*Math.cos(g*Math.PI/180)}`;return hv(120,120,`<circle cx="60" cy="60" r="54" fill="#fff" stroke="#4f46e5" stroke-width="3"/>${[...Array(12)].map((_,i)=>{const[x,y]=P(43,(i+1)*30).split(",");return`<text x="${(+x).toFixed(1)}" y="${(+y+4).toFixed(1)}" font-size="11" text-anchor="middle" fill="#1e293b">${i+1}</text>`}).join("")}<polyline points="${P(24,a)} 60,60 ${P(34,0)}" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`)};
const gDH=()=>{const h=pick([1,2,3,4,5,6]);return num(`Đồng hồ chỉ ${h} giờ đúng. Góc tạo bởi kim giờ và kim phút có số đo bao nhiêu độ?${DH(h)}`,h*30,`Mặt đồng hồ chia 12 khoảng, mỗi khoảng 360° : 12 = 30°. Lúc ${h} giờ hai kim cách nhau ${h} khoảng: 30° × ${h} = ${h*30}°.`)};
const gLG=()=>{const a=pick([[R(10,89),"Góc nhọn"],[90,"Góc vuông"],[R(91,179),"Góc tù"],[180,"Góc bẹt"]]);return mcq(`Góc có số đo ${a[0]}° là góc gì?`,a[1],["Góc nhọn","Góc vuông","Góc tù","Góc bẹt"],"Góc nhọn bé hơn 90°; góc vuông bằng 90°; góc tù lớn hơn 90° và bé hơn 180°; góc bẹt bằng 180°.")};
const gHBH=()=>{const c=pick([["Hình thoi","có hai cặp cạnh đối diện song song và bốn cạnh bằng nhau"],["Hình bình hành","có hai cặp cạnh đối diện song song và bằng nhau, hai cạnh liền nhau không bằng nhau và không vuông góc"],["Hình chữ nhật","có bốn góc vuông, hai cạnh liền nhau không bằng nhau"],["Hình vuông","có bốn góc vuông và bốn cạnh bằng nhau"]]);
 const q=c[0]=="Hình thoi"?c[1]+", không có góc vuông":c[1];return mcq(`Hình tứ giác ${q} là hình gì?`,c[0],["Hình thoi","Hình bình hành","Hình chữ nhật","Hình vuông"],`Đó là đặc điểm của ${c[0].toLowerCase()}.`)};
const gThoi=()=>{const a=R(3,25);return num(`Hình thoi có cạnh ${a} cm. Tổng độ dài bốn cạnh của hình thoi là bao nhiêu xăng-ti-mét?`,a*4,`Bốn cạnh hình thoi bằng nhau: ${a} × 4 = ${a*4} cm.`)};
const gBH=()=>{const a=R(6,20),b=a-R(1,4);return num(`Hình bình hành ABCD có AB = ${a} cm, BC = ${b} cm. Tính tổng độ dài các cạnh của hình bình hành (cm).`,2*(a+b),`Các cạnh đối diện bằng nhau: (${a} + ${b}) × 2 = ${2*(a+b)} cm.`)};
const TK=(t,a)=>()=>{const x=pick(a);return mcq(x[0],x[1],x.slice(2,5),x[5])};
const VEA=[["Muốn vẽ đường thẳng đi qua điểm E và vuông góc với đường thẳng AB, ta thường dùng dụng cụ nào?","Ê ke","Com pa","Đồng hồ","Cân","Đặt một cạnh góc vuông của ê ke trùng với AB, trượt đến khi cạnh kia đi qua E rồi kẻ."],["Hai đường thẳng cùng vuông góc với đường thẳng thứ ba thì:","Song song với nhau","Vuông góc với nhau","Cắt nhau tại một điểm","Luôn trùng nhau","Đây là cách thường dùng để vẽ hai đường thẳng song song."],["Để kiểm tra một góc có phải góc vuông không, em dùng:","Ê ke","Thước dây","Com pa","Bút chì","Ê ke có một góc vuông dùng để kiểm tra."],["Hai đường thẳng vuông góc với nhau tạo thành mấy góc vuông có chung đỉnh?","4","1","2","3","Hai đường thẳng vuông góc cắt nhau tạo thành 4 góc vuông."],["Hình ảnh nào gợi cho em về hai đường thẳng song song?","Hai đường ray tàu hoả trên đoạn thẳng","Hai kim đồng hồ lúc 3 giờ","Hai lưỡi kéo đang mở","Hai cạnh liền nhau của quyển vở","Hai đường ray không bao giờ cắt nhau."],["Vẽ đường thẳng qua E, song song với AB: bước đầu tiên là gì?","Vẽ đường thẳng qua E và vuông góc với AB","Vẽ một đường tròn","Đo độ dài AB","Tô màu đường thẳng AB","Bước 1: vẽ đường thẳng CD qua E, vuông góc với AB. Bước 2: vẽ đường thẳng qua E, vuông góc với CD."]];
const VE=TK(0,VEA),VE1=TK(0,VEA.filter(x=>!x[0].includes("song song")));

BL(1,"Ôn tập các số đến 100 000","ss|^Điền dấu thích hợp vào chỗ chấm","ss|^Số (lớn|bé) nhất","doc|^Số liền (sau|trước) của \\d\\d \\d{3} ",
 ()=>{const n=s5();return num(`Viết số: ${docSo(n).toLowerCase()}.`,n,`Viết lần lượt từng lớp: ${fmt(n)}.`)},
 ()=>{const n=s5(),p=R(0,4),s=String(n);if(s[p]=="0")return null;return num(`Giá trị của chữ số ở hàng ${HANG[4-p]} trong số ${fmt(n)} là:`,s[p]*10**(4-p),`Chữ số ${s[p]} ở hàng ${HANG[4-p]} có giá trị ${fmt(s[p]*10**(4-p))}.`)},
 ()=>{const n=s5(),p=pick([[100,"trăm"],[1000,"nghìn"],[10000,"chục nghìn"]]),r=Math.round(n/p[0])*p[0];return num(`Làm tròn số ${fmt(n)} đến hàng ${p[1]} ta được:`,r,`Xét chữ số ở hàng ngay bên phải: từ 5 trở lên thì làm tròn lên, dưới 5 thì làm tròn xuống. Kết quả: ${fmt(r)}.`)});
BL(2,"Ôn tập các phép tính trong phạm vi 100 000","tinh|^Tính: [\\d ]+ \\+","tinh|^Tính: [\\d ]+ −","tinh|^Tính: [\\d ]+ × \\d = ","tinh|^Tính: [\\d ]+ : \\d = ","tinh|^Giá trị của biểu thức","tinh|^Tìm x biết",
 ()=>{const u=R(3,9)*1000,a=R(3,6),b=R(7,9);return num(`Mua ${a} cái bút cùng loại phải trả ${fmt(u*a)} đồng. Mua ${b} cái bút như thế phải trả bao nhiêu đồng?`,u*b,`Một cái bút: ${fmt(u*a)} : ${a} = ${fmt(u)} đồng. ${b} cái bút: ${fmt(u)} × ${b} = ${fmt(u*b)} đồng.`)});
BL(3,"Số chẵn, số lẻ","doc|số chẵn",
 ()=>{const c=R(0,1),n=()=>R(100,9999);let a;do{a=n()}while(a%2!=c);const w=[];while(w.length<3){const x=n();if(x%2!=c)w.push(fmt(x))}return mcq(`Số nào sau đây là số ${c?"lẻ":"chẵn"}?`,fmt(a),w,`Số ${c?"lẻ có chữ số tận cùng là 1, 3, 5, 7, 9":"chẵn có chữ số tận cùng là 0, 2, 4, 6, 8"}.`)},
 ()=>{const a=R(20,200)*2;return num(`Hai số chẵn liên tiếp có tổng là ${2*a+2}. Số bé là:`,a,`Hai số chẵn liên tiếp hơn kém nhau 2 đơn vị. Số bé: (${2*a+2} − 2) : 2 = ${a}.`)},
 ()=>{const a=R(10,400)*2+1;return num(`Dãy số lẻ: ${a}; ${a+2}; ${a+4}; … Số tiếp theo là:`,a+6,`Mỗi số lẻ liền nhau hơn kém nhau 2 đơn vị: ${a+4} + 2 = ${a+6}.`)},
 ()=>{const a=R(1,20)*2,b=a+R(4,20)*2;return num(`Từ ${a} đến ${b} có bao nhiêu số chẵn?`,(b-a)/2+1,`(${b} − ${a}) : 2 + 1 = ${(b-a)/2+1} số.`)});
BL(4,"Biểu thức chứa chữ","tinh|với a =","tinh|\\(6 − a\\)|khi a bằng",
 ()=>{const a=R(6,30),b=R(3,a-1);return num(`Chu vi hình chữ nhật là P = (a + b) × 2. Tính P (cm) với a = ${a} cm, b = ${b} cm.`,(a+b)*2,`P = (${a} + ${b}) × 2 = ${a+b} × 2 = ${(a+b)*2} cm.`)},
 ()=>{const m=R(20,200),n=R(2,30),p=R(2,9);return num(`Tính giá trị biểu thức m + n × p với m = ${m}, n = ${n}, p = ${p}.`,m+n*p,`${m} + ${n} × ${p} = ${m} + ${n*p} = ${m+n*p}.`)},
 ()=>{const a=R(20,300),b=R(5,a-5);return num(`Tính giá trị biểu thức ${a+b} − a với a = ${b}.`,a,`${a+b} − ${b} = ${a}.`)},
 ()=>{const b=R(2,9),q=R(12,90);return num(`Tính giá trị biểu thức a : b với a = ${b*q}, b = ${b}.`,q,`${b*q} : ${b} = ${q}.`)});
BL(5,"Giải bài toán có ba bước tính","lv3|^(Ngày thứ nhất|Thùng thứ nhất|Mẹ mua|Xe thứ nhất chở 3)","lv|Em có tờ|thu hoạch được",
 ()=>{const a=R(20,28),k=R(2,5),h=R(2,9);return num(`Lớp 4B có ${a} bạn nam, số bạn nữ nhiều hơn số bạn nam ${k} bạn. Lớp 4A có ít hơn lớp 4B ${h} học sinh. Lớp 4A có bao nhiêu học sinh?`,2*a+k-h,`Nữ: ${a} + ${k} = ${a+k} bạn. Lớp 4B: ${a} + ${a+k} = ${2*a+k} bạn. Lớp 4A: ${2*a+k} − ${h} = ${2*a+k-h} bạn.`)},
 ()=>{const a=R(60,240),h=R(10,50),T=a+2*a+(2*a-h)+R(50,300);return num(`Kho có ${T} kg gạo. Ngày đầu bán ${a} kg, ngày thứ hai bán gấp đôi ngày đầu, ngày thứ ba bán ít hơn ngày thứ hai ${h} kg. Kho còn lại bao nhiêu ki-lô-gam gạo?`,T-5*a+h,`Ngày 2: ${2*a} kg; ngày 3: ${2*a-h} kg; đã bán: ${5*a-h} kg. Còn lại: ${T} − ${5*a-h} = ${T-5*a+h} kg.`)});
BL(6,"Luyện tập chung",1,2,3,4,5);
BL(7,"Đo góc, đơn vị đo góc",gDH,gLG,()=>{const a=R(2,7)*10,b=R(2,8)*10;return num(`Góc AOB gồm hai góc kề nhau: góc AOM bằng ${a}° và góc MOB bằng ${b}°. Góc AOB có số đo bao nhiêu độ?`,a+b,`${a}° + ${b}° = ${a+b}°.`)},
 TK(0,[["Đơn vị thường dùng để đo góc là gì?","Độ (°)","Xăng-ti-mét","Ki-lô-gam","Giây","Kí hiệu của độ là °."],["Dụng cụ dùng để đo góc là:","Thước đo góc","Ê ke","Com pa","Thước dây","Thước đo góc có vạch chia từ 0° đến 180°."],["Hai góc vuông ghép lại được góc có số đo là:","180°","90°","360°","120°","90° + 90° = 180°."],["Khi đo góc, tâm của thước đo góc đặt trùng với:","Đỉnh của góc","Một điểm trên cạnh góc","Trung điểm cạnh góc","Mép vở","Đặt tâm thước trùng đỉnh, vạch 0 nằm trên một cạnh."]]));
BL(8,"Góc nhọn, góc tù, góc bẹt","hh|Góc đỉnh O","hh|giờ đúng, kim giờ","hh|^Góc có số đo",gLG,
 ()=>{const a=[["Góc nhọn",R(10,89)],["Góc vuông",90],["Góc tù",R(91,179)],["Góc bẹt",180]],i=R(0,2);return mcq("Trong các góc sau, góc nào lớn nhất?",a[i+1][0],a.slice(0,i+1).map(x=>x[0]).concat(i==0?[]:[]),"Thứ tự từ bé đến lớn: góc nhọn, góc vuông, góc tù, góc bẹt.")});
BL(9,"Luyện tập chung",5,7,8,4);
BL(10,"Số có sáu chữ số. Số 1 000 000","doc|^Trong số \\d{3} \\d{3},","doc|^Viết số gồm \\d trăm nghìn",
 ()=>{const n=lon(6);return num(`Viết số: ${docSo(n).toLowerCase()}.`,n,`Viết từng lớp từ trái sang phải: ${fmt(n)}.`)},
 ()=>{const n=lon(6);return mcq(`Số ${fmt(n)} đọc là:`,docSo(n),[docSo(swapAdj(n)),docSo(swapAdj(n+1000)),docSo(swapAdj(n+10))].filter(x=>x!=docSo(n)),`Đọc lớp nghìn trước, lớp đơn vị sau: ${docSo(n).toLowerCase()}.`)},
 ()=>{const a=R(1,9)*100000;return num(`Số liền sau của ${fmt(a+99999)} là:`,a+100000,`${fmt(a+99999)} + 1 = ${fmt(a+100000)}.`)});
BL(11,"Hàng và lớp","doc|hàng nào, lớp nào","doc|^Tìm số thích hợp điền vào dấu","doc|^Trong số \\d{3} \\d{3},",
 ()=>{const n=lon(6),k=R(0,1),s=String(n);return num(`Trong số ${fmt(n)}, lớp ${k?"nghìn":"đơn vị"} gồm các chữ số nào? (viết liền ba chữ số)`,k?s.slice(0,3):s.slice(3),`Lớp đơn vị là ba chữ số cuối: ${s.slice(3)}; lớp nghìn là ba chữ số trước đó: ${s.slice(0,3)}.`)},
 ()=>{const k=R(0,5);return mcq(`Hàng ${HANG[k]} thuộc lớp nào?`,"Lớp "+LOP(k),["Lớp đơn vị","Lớp nghìn","Lớp triệu"],"Lớp đơn vị: đơn vị, chục, trăm. Lớp nghìn: nghìn, chục nghìn, trăm nghìn. Lớp triệu: triệu, chục triệu, trăm triệu.")});
BL(12,"Các số trong phạm vi lớp triệu","doc|^Số \"","doc|^Giá trị của chữ số \\d trong số \\d+ \\d{3} \\d{3}","doc|^Viết số gồm .*triệu","doc|^Số \\d+ \\d{3} \\d{3} đọc là",
 ()=>{const n=R(2,99)*1000000+R(0,9)*100000;return num(`Viết số gồm ${Math.floor(n/1e6)} triệu và ${n%1e6/1e5} trăm nghìn:`,n,`${fmt(Math.floor(n/1e6)*1e6)} + ${fmt(n%1e6)} = ${fmt(n)}.`)});
BL(13,"Làm tròn số đến hàng trăm nghìn","ss|^Làm tròn số .*trăm nghìn",
 ()=>{const n=lon(R(6,8)),r=Math.round(n/1e5)*1e5;return num(`Làm tròn số ${fmt(n)} đến hàng trăm nghìn ta được:`,r,`Chữ số hàng chục nghìn là ${Math.floor(n/1e4)%10} nên làm tròn ${Math.floor(n/1e4)%10>=5?"lên":"xuống"}: ${fmt(r)}.`)},
 ()=>{const r=R(12,98)*1e5,c=r+(R(0,1)?R(1000,49999):-R(1000,49999));return mcq(`Số nào khi làm tròn đến hàng trăm nghìn được ${fmt(r)}?`,fmt(c),[r+R(50000,99000),r-R(51000,99000),r+R(100000,140000)].map(fmt),`${fmt(c)} gần ${fmt(r)} nhất trong các số tròn trăm nghìn.`)});
BL(14,"So sánh các số có nhiều chữ số","ss|sắp xếp theo thứ tự","ss|chữ số thay được",
 ()=>{const a=lon(R(6,8)),b=R(0,3)?swapAdj(a):a,c=a<b?"<":a>b?">":"=";return mcq(`Điền dấu thích hợp: ${fmt(a)} … ${fmt(b)}`,c,["<",">","="],`So sánh từng cặp chữ số ở cùng một hàng từ trái sang phải: ${fmt(a)} ${c} ${fmt(b)}.`)},
 ()=>{const a=lon(7),S=new Set([a]);while(S.size<4)S.add(swapAdj(a)+R(0,2)*1000);const b=[...S],m=R(0,1),c=m?Math.max(...b):Math.min(...b);return mcq(`Số ${m?"lớn":"bé"} nhất trong các số ${shuffle(b).map(fmt).join("; ")} là:`,fmt(c),b.filter(x=>x!=c).map(fmt),`Các số có cùng số chữ số nên so sánh từ hàng cao nhất. Số ${m?"lớn":"bé"} nhất là ${fmt(c)}.`)});
BL(15,"Làm quen với dãy số tự nhiên","doc|^Cho dãy số","doc|^Số liền",
 ()=>{const a=R(100,9000),d=pick([2,5,10,100]);return num(`Viết số tiếp theo của dãy: ${fmt(a)}; ${fmt(a+d)}; ${fmt(a+2*d)}; …`,a+3*d,`Mỗi số hơn số liền trước ${d} đơn vị: ${fmt(a+2*d)} + ${d} = ${fmt(a+3*d)}.`)},
 TK(0,[["Số tự nhiên bé nhất là số nào?","0","1","10","Không có","Số 0 là số tự nhiên bé nhất."],["Có số tự nhiên lớn nhất không?","Không có","Có, là 999 999 999","Có, là 1 000 000","Có, là 9","Thêm 1 vào bất kì số tự nhiên nào cũng được số lớn hơn."],["Hai số tự nhiên liên tiếp hơn kém nhau bao nhiêu đơn vị?","1","2","10","0","Đây là đặc điểm của dãy số tự nhiên."]]),
 ()=>{const a=R(100,99990);return num(`Trong ba số tự nhiên liên tiếp ${fmt(a)}; ? ; ${fmt(a+2)}, số ở giữa là:`,a+1,`${fmt(a)} + 1 = ${fmt(a+1)}.`)});
BL(16,"Luyện tập chung",10,11,12,13,14,15);
BL(17,"Yến, tạ, tấn","dv|(kg|tấn|tạ|yến).*= \\? (kg|tấn|tạ|yến)","lv3|tấn|tạ",
 ()=>{const t=pick([["yến",10],["tạ",100],["tấn",1000]]),a=R(2,60),r=R(0,1);return num(r?`${fmt(a*t[1])} kg = ? ${t[0]}`:`${a} ${t[0]} = ? kg`,r?a:a*t[1],`1 ${t[0]} = ${fmt(t[1])} kg nên ${a} ${t[0]} = ${fmt(a*t[1])} kg.`)},
 ()=>{const a=R(2,9),b=R(1,9);return num(`${a} tấn ${b} tạ = ? tạ`,a*10+b,`1 tấn = 10 tạ: ${a} × 10 + ${b} = ${a*10+b} tạ.`)},
 ()=>{const c=pick([["con voi","4 tấn","4 yến","4 kg"],["con bò","3 tạ","3 tấn","3 kg"],["con chó","2 yến","2 tấn","2 tạ"],["bao xi măng","50 kg","50 tạ","50 tấn"]]);return mcq(`Cân nặng nào phù hợp nhất với một ${c[0]}?`,c[1],c.slice(2),"Ước lượng dựa trên thực tế: 1 yến = 10 kg, 1 tạ = 100 kg, 1 tấn = 1 000 kg.")});
BL(18,"Đề-xi-mét vuông, mét vuông, mi-li-mét vuông","dv|(m|dm|cm|mm)²",
 ()=>{const t=pick([["m²","dm²",100],["dm²","cm²",100],["cm²","mm²",100],["m²","cm²",10000]]),a=R(2,40);return R(0,1)?num(`${a} ${t[0]} = ? ${t[1]}`,a*t[2],`1 ${t[0]} = ${fmt(t[2])} ${t[1]}: ${a} × ${fmt(t[2])} = ${fmt(a*t[2])}.`):num(`${fmt(a*t[2])} ${t[1]} = ? ${t[0]}`,a,`${fmt(t[2])} ${t[1]} = 1 ${t[0]}: ${fmt(a*t[2])} : ${fmt(t[2])} = ${a}.`)},
 ()=>{const a=R(3,12),b=R(2,a);return num(`Một căn phòng hình chữ nhật dài ${a} m, rộng ${b} m. Diện tích căn phòng là bao nhiêu mét vuông?`,a*b,`${a} × ${b} = ${a*b} m².`)});
BL(19,"Giây, thế kỉ","dv|thế kỉ","dv|giây",()=>{const a=R(2,12),b=R(5,55);return num(`${a} phút ${b} giây = ? giây`,a*60+b,`1 phút = 60 giây: ${a} × 60 + ${b} = ${a*60+b} giây.`)},
 ()=>{const y=R(1001,2020),t=Math.ceil(y/100);return mcq(`Năm ${y} thuộc thế kỉ nào?`,ROM[t],[ROM[t-1],ROM[t+1]||"XXII",ROM[t-2]],`Từ năm ${(t-1)*100+1} đến năm ${t*100} là thế kỉ ${ROM[t]}.`)},
 ()=>{const a=R(2,20);return num(`${a} thế kỉ = ? năm`,a*100,`1 thế kỉ = 100 năm: ${a} × 100 = ${a*100}.`)});
BL(20,"Thực hành đo đại lượng","dv|buổi học|đoàn tàu",17,18,19,()=>{const a=R(3,9),t=R(6,15);return num(`Vòi nước chảy mỗi phút được ${t} lít. Sau ${a} phút vòi chảy được bao nhiêu lít nước?`,a*t,`${t} × ${a} = ${a*t} lít.`)});
BL(21,"Luyện tập chung",17,18,19);
BL(22,"Phép cộng các số có nhiều chữ số","tinh|^Đặt tính rồi tính: [\\d ]+ \\+",
 ()=>{const a=lon(6),b=lon(R(5,6));return num(`Tính: ${fmt(a)} + ${fmt(b)} = ?`,a+b,`Đặt tính thẳng hàng, cộng từ phải sang trái: ${fmt(a+b)}.`)},
 ()=>{const a=R(12,60)*1000,b=R(5,20)*1000;return num(`Thư viện A có ${fmt(a)} quyển sách, thư viện B có nhiều hơn thư viện A ${fmt(b)} quyển. Cả hai thư viện có bao nhiêu quyển sách?`,2*a+b,`Thư viện B: ${fmt(a+b)} quyển. Cả hai: ${fmt(a)} + ${fmt(a+b)} = ${fmt(2*a+b)} quyển.`)},
 ()=>{const x=lon(5),a=lon(5);return num(`Tìm x: x − ${fmt(a)} = ${fmt(x)}`,x+a,`x = ${fmt(x)} + ${fmt(a)} = ${fmt(x+a)}.`)});
BL(23,"Phép trừ các số có nhiều chữ số","tinh|^Đặt tính rồi tính: [\\d ]+ −",
 ()=>{const a=lon(6),b=lon(5);return num(`Tính: ${fmt(a)} − ${fmt(b)} = ?`,a-b,`Đặt tính thẳng hàng, trừ từ phải sang trái: ${fmt(a-b)}.`)},
 ()=>{const x=lon(5),a=lon(5);return num(`Tìm x: x + ${fmt(a)} = ${fmt(x+a)}`,x,`x = ${fmt(x+a)} − ${fmt(a)} = ${fmt(x)}.`)},
 ()=>{const a=R(200,900)*1000,b=R(50,190)*1000;return num(`Mẹ có ${fmt(a)} đồng, mẹ mua thức ăn hết ${fmt(b)} đồng. Mẹ còn lại bao nhiêu đồng?`,a-b,`${fmt(a)} − ${fmt(b)} = ${fmt(a-b)} đồng.`)});
BL(24,"Tính chất giao hoán và kết hợp của phép cộng","tinh|thuận tiện: [\\d ]+ \\+ [\\d ]+ [+−]","tinh|^Tính nhanh: \\d+ \\+",
 ()=>{const a=R(1000,99999),b=R(100,999);return num(`Điền số thích hợp: ${fmt(a)} + ${b} = ${b} + ?`,a,`Khi đổi chỗ các số hạng thì tổng không thay đổi.`)},
 ()=>{const a=R(1100,4900),b=R(100,900);return num(`Tính bằng cách thuận tiện: ${fmt(a)} + ${b} + ${fmt(5000-a)} + ${1000-b}`,6000,`(${fmt(a)} + ${fmt(5000-a)}) + (${b} + ${1000-b}) = 5 000 + 1 000 = 6 000.`)});
BL(25,"Tìm hai số khi biết tổng và hiệu","th|.");
BL(26,"Luyện tập chung",22,23,24,25);
BL(27,"Hai đường thẳng vuông góc",gVG,VE1,gVG);
BL(28,"Vẽ hai đường thẳng vuông góc",VE1,gVG,gVG);
BL(29,"Hai đường thẳng song song",gSS,VE,gSS,"hh|song song");
BL(30,"Vẽ hai đường thẳng song song",VE,gSS,VE);
BL(31,"Hình bình hành, hình thoi",gHBH,gThoi,gBH,"hh|^Một hình có 2 cặp");
BL(32,"Luyện tập chung",27,29,31,8,25);
BL(33,"Ôn tập các số đến lớp triệu",10,11,12,13,14);
BL(34,"Ôn tập phép cộng, phép trừ",22,23,24,25);
BL(35,"Ôn tập hình học",7,8,27,29,31);
BL(36,"Ôn tập đo lường",17,18,19,20);
BL(37,"Ôn tập chung học kì 1",12,13,17,18,22,23,24,25,8,31);
BL(38,"Nhân với số có một chữ số","tinh|^(Đặt tính rồi tính|Tính): [\\d ]+ × \\d = ","dn|× \\d\\.",()=>{const a=lon(5),b=R(3,9);return num(`Tính: ${fmt(a)} × ${b} = ?`,a*b,`Nhân từ phải sang trái: ${fmt(a*b)}.`)},
 ()=>{const a=R(1200,9800),b=R(3,8);return num(`Mỗi xe chở ${fmt(a)} kg hàng. ${b} xe như thế chở bao nhiêu ki-lô-gam hàng?`,a*b,`${fmt(a)} × ${b} = ${fmt(a*b)} kg.`)});
BL(39,"Chia cho số có một chữ số","tinh|^(Đặt tính rồi tính|Tính): [\\d ]+ : \\d = ","dc|: \\d\\.",()=>{const b=R(3,9),q=R(1200,9900);return num(`Tính: ${fmt(b*q)} : ${b} = ?`,q,`Chia lần lượt từ trái sang phải: ${fmt(q)}. Thử lại: ${fmt(q)} × ${b} = ${fmt(b*q)}.`)},
 ()=>{const b=R(4,9),q=R(120,900),r=R(1,b-1);return num(`Phép chia ${fmt(b*q+r)} : ${b} có số dư là bao nhiêu?`,r,`${fmt(b*q+r)} = ${b} × ${q} + ${r}. Số dư là ${r}.`)});
BL(40,"Tính chất giao hoán và kết hợp của phép nhân","tinh|^Tính nhanh: \\d+ × \\d+ × \\d+",()=>{const a=pick([[25,4,100],[125,8,1000],[5,2,10],[50,2,100],[5,20,100]]),b=R(7,99);return num(`Tính bằng cách thuận tiện: ${a[0]} × ${b} × ${a[1]}`,a[2]*b,`(${a[0]} × ${a[1]}) × ${b} = ${fmt(a[2])} × ${b} = ${fmt(a[2]*b)}.`)},
 ()=>{const a=R(100,9999),b=R(3,9);return num(`Điền số thích hợp: ${fmt(a)} × ${b} = ${b} × ?`,a,"Khi đổi chỗ các thừa số thì tích không thay đổi.")});
BL(41,"Nhân, chia với 10, 100, 1 000…","tinh|^Tính nhẩm: [\\d ]+ [×:] (10|100|1 ?000) ",()=>{const p=pick([10,100,1000]),a=R(12,980);return R(0,1)?num(`Tính nhẩm: ${a} × ${fmt(p)} = ?`,a*p,`Viết thêm ${String(p).length-1} chữ số 0 vào bên phải: ${fmt(a*p)}.`):num(`Tính nhẩm: ${fmt(a*p)} : ${fmt(p)} = ?`,a,`Bỏ bớt ${String(p).length-1} chữ số 0 ở bên phải: ${a}.`)});
BL(42,"Tính chất phân phối của phép nhân đối với phép cộng","tinh|thuận tiện: \\d+ × \\d+ \\+",()=>{const a=R(12,95),b=R(11,89);return num(`Tính bằng cách thuận tiện: ${a} × ${b} + ${a} × ${100-b}`,a*100,`${a} × (${b} + ${100-b}) = ${a} × 100 = ${fmt(a*100)}.`)},
 ()=>{const a=R(12,95),b=R(2,9);return num(`Tính bằng cách thuận tiện: ${a} × ${100+b}`,a*(100+b),`${a} × (100 + ${b}) = ${a*100} + ${a*b} = ${fmt(a*(100+b))}.`)},
 ()=>{const a=R(3,9),b=R(20,90),c=R(11,80);return mcq(`Biểu thức nào có giá trị bằng ${a} × (${b} + ${c})?`,`${a} × ${b} + ${a} × ${c}`,[`${a} × ${b} + ${c}`,`${a} + ${b} × ${c}`,`${b} + ${a} × ${c}`],"Muốn nhân một số với một tổng, ta nhân số đó với từng số hạng rồi cộng các kết quả lại.")});
BL(43,"Nhân với số có hai chữ số","tinh|^Tính: [\\d ]+ × \\d\\d = ","dn|× \\d\\d\\.","tinh|× 11 = ",()=>{const a=R(24,98),b=R(12,45);return num(`Rạp hát có ${b} hàng ghế, mỗi hàng ${a} ghế. Rạp có tất cả bao nhiêu ghế?`,a*b,`${a} × ${b} = ${fmt(a*b)} ghế.`)});
BL(44,"Chia cho số có hai chữ số","tinh|^Tính: [\\d ]+ : \\d\\d = ","dc|: \\d\\d\\.","tinh|^Kết quả của phép chia","tinh|^Trong phép chia có số chia",()=>{const b=R(12,48),q=R(15,99);return num(`Xếp ${fmt(b*q)} quyển vở vào các thùng, mỗi thùng ${b} quyển. Cần bao nhiêu thùng?`,q,`${fmt(b*q)} : ${b} = ${q} thùng.`)});
BL(45,"Ước lượng trong tính toán",()=>{const a=R(21,89),b=R(21,89);if(a%10==5||b%10==5||a%10==0)return null;const x=Math.round(a/10)*10,y=Math.round(b/10)*10;return num(`Ước lượng kết quả của phép nhân ${a} × ${b} bằng cách làm tròn mỗi thừa số đến hàng chục:`,x*y,`${a} ≈ ${x}; ${b} ≈ ${y}. Kết quả ước lượng: ${x} × ${y} = ${fmt(x*y)}.`)},
 ()=>{const a=R(210,890)*100+R(1,40),b=R(110,890)*100+R(1,40),x=Math.round(a/1000)*1000,y=Math.round(b/1000)*1000;return num(`Ước lượng tổng ${fmt(a)} + ${fmt(b)} bằng cách làm tròn đến hàng nghìn:`,x+y,`${fmt(a)} ≈ ${fmt(x)}; ${fmt(b)} ≈ ${fmt(y)}. Tổng ước lượng: ${fmt(x+y)}.`)},
 ()=>{const p=R(12,48)*1000+pick([-300,-200,200,300]),n=R(3,6),x=Math.round(p/1000)*1000;return mcq(`Một hộp sữa giá ${fmt(p)} đồng. Mua ${n} hộp hết khoảng bao nhiêu tiền?`,`Khoảng ${fmt(x*n)} đồng`,[`Khoảng ${fmt(x*n*10)} đồng`,`Khoảng ${fmt(x)} đồng`,`Khoảng ${fmt(x*(n+4))} đồng`],`${fmt(p)} ≈ ${fmt(x)}; ${fmt(x)} × ${n} = ${fmt(x*n)} đồng.`)});
BL(46,"Tìm số trung bình cộng","tbc|.");
BL(47,"Bài toán liên quan đến rút về đơn vị","lv|như (nhau|thế).*Hỏi",()=>{const a=R(3,9),u=R(12,45),b=a+R(2,9);return num(`${a} hộp bút như nhau có ${a*u} chiếc bút. ${b} hộp như thế có bao nhiêu chiếc bút?`,b*u,`Một hộp: ${a*u} : ${a} = ${u} chiếc. ${b} hộp: ${u} × ${b} = ${b*u} chiếc.`)},
 ()=>{const u=R(6,25),a=R(4,9),b=a+R(2,12);return num(`${a} túi gạo như nhau nặng ${a*u} kg. Có ${b*u} kg gạo thì đóng được bao nhiêu túi như thế?`,b,`Một túi: ${a*u} : ${a} = ${u} kg. Số túi: ${b*u} : ${u} = ${b} túi.`)});
BL(48,"Luyện tập chung",43,44,46,47,42);
BL(49,"Dãy số liệu thống kê","tk|dãy số liệu","tk|Bảng dưới",()=>{const a=Array.from({length:6},()=>R(118,145)),m=R(0,1);return num(`Chiều cao (cm) của các bạn trong một tổ: ${a.join("; ")}. Bạn ${m?"cao":"thấp"} nhất cao bao nhiêu xăng-ti-mét?`,m?Math.max(...a):Math.min(...a),`Số ${m?"lớn":"bé"} nhất trong dãy số liệu là ${m?Math.max(...a):Math.min(...a)}.`)});
BL(50,"Biểu đồ cột","tk|biểu đồ");
BL(51,"Số lần xuất hiện của một sự kiện","tk|đồng xu",()=>{const n=R(20,60),a=R(5,n-6);return num(`Gieo một xúc xắc ${n} lần, có ${a} lần xuất hiện mặt có số chấm chẵn. Mặt có số chấm lẻ xuất hiện bao nhiêu lần?`,n-a,`${n} − ${a} = ${n-a} lần.`)},
 ()=>{const m=["Đỏ","Xanh","Vàng"],a=[0,1,2].map(()=>R(4,20));if(new Set(a).size<3)return null;const c=m[a.indexOf(Math.max(...a))];return mcq(`Quay vòng quay nhiều lần: kim dừng ở ô đỏ ${a[0]} lần, ô xanh ${a[1]} lần, ô vàng ${a[2]} lần. Màu nào xuất hiện nhiều lần nhất?`,c,m,`${Math.max(...a)} là số lần lớn nhất nên đó là màu ${c.toLowerCase()}.`)},
 TK(0,[["Trong túi chỉ có 5 viên bi đỏ. Lấy ra một viên, sự kiện nào chắc chắn xảy ra?","Lấy được bi đỏ","Lấy được bi xanh","Lấy được bi vàng","Không lấy được viên nào","Túi chỉ có bi đỏ nên chắc chắn lấy được bi đỏ."],["Gieo một xúc xắc, sự kiện nào không thể xảy ra?","Xuất hiện mặt 7 chấm","Xuất hiện mặt 1 chấm","Xuất hiện mặt 6 chấm","Xuất hiện mặt có số chấm lẻ","Xúc xắc chỉ có các mặt từ 1 đến 6 chấm."]]));
BL(52,"Luyện tập chung",49,50,51,46);
BL(53,"Khái niệm phân số","ps|phần đã tô màu",()=>{const b=R(3,12),a=R(1,b-1);return num(`Một cái bánh chia thành ${b} phần bằng nhau, em ăn ${a} phần. Phân số chỉ phần bánh đã ăn là (viết dạng a/b):`,`${a}/${b}`,`Tử số là số phần đã lấy (${a}), mẫu số là số phần bằng nhau (${b}).`)},
 ()=>{const b=R(3,20),a=R(1,b-1);return num(`Viết phân số "${docSo(a).toLowerCase()} phần ${docSo(b).toLowerCase()}" (dạng a/b):`,`${a}/${b}`,`Tử số ${a}, mẫu số ${b}.`)},
 ()=>{const b=R(4,15),a=R(1,b-1),m=R(0,1);return num(`${m?"Mẫu số":"Tử số"} của phân số ${a}/${b} là:`,m?b:a,"Số viết trên gạch ngang là tử số, số viết dưới gạch ngang là mẫu số.")});
BL(54,"Phân số và phép chia số tự nhiên","ps|bé hơn 1",()=>{const b=R(3,15),a=R(2,15);if(a%b==0)return null;return num(`Viết thương của phép chia ${a} : ${b} dưới dạng phân số:`,`${a}/${b}`,`Số bị chia là tử số, số chia là mẫu số: ${a} : ${b} = ${a}/${b}.`)},
 ()=>{const a=R(2,30);return num(`Viết số ${a} dưới dạng phân số có mẫu số là 1:`,`${a}/1`,`${a} = ${a} : 1 = ${a}/1.`)},
 ()=>{const b=R(4,12),r=R(0,2),t=r==0?R(1,b-1):r==1?b:b+R(1,6);return mcq(`So sánh phân số ${t}/${b} với 1:`,["Bé hơn 1","Bằng 1","Lớn hơn 1"][r],["Bé hơn 1","Bằng 1","Lớn hơn 1"],"Tử số bé hơn mẫu số thì phân số bé hơn 1; bằng nhau thì bằng 1; lớn hơn thì lớn hơn 1.")});
BL(55,"Tính chất cơ bản của phân số","ps|^Phân số nào bằng","ps|^Tìm số thích hợp thay",()=>{const b=R(3,9),a=R(1,b-1),k=R(2,8);return num(`Điền số thích hợp: ${a}/${b} = ?/${b*k}`,a*k,`Nhân cả tử số và mẫu số với ${k}: ${a}/${b} = ${a*k}/${b*k}.`)});
BL(56,"Rút gọn phân số","ps|^Rút gọn","ps|tối giản\\?");
BL(57,"Quy đồng mẫu số các phân số",()=>{const b=R(2,6),k=R(2,5),a=R(1,b-1)||1,c=R(1,b*k-1);return num(`Quy đồng mẫu số hai phân số ${a}/${b} và ${c}/${b*k} với mẫu số chung là ${b*k}. Phân số ${a}/${b} được viết thành ?/${b*k}. Số cần điền là:`,a*k,`${b*k} : ${b} = ${k}; nhân cả tử và mẫu của ${a}/${b} với ${k}: ${a*k}/${b*k}.`)},
 ()=>{const p=pick([[2,3],[3,4],[2,5],[3,5],[4,5],[3,7],[2,7]]);const a=R(1,p[0]-1)||1,c=R(1,p[1]-1);return mcq(`Quy đồng mẫu số hai phân số ${a}/${p[0]} và ${c}/${p[1]} ta được:`,`${a*p[1]}/${p[0]*p[1]} và ${c*p[0]}/${p[0]*p[1]}`,[`${a}/${p[0]*p[1]} và ${c}/${p[0]*p[1]}`,`${a+p[1]}/${p[0]*p[1]} và ${c+p[0]}/${p[0]*p[1]}`,`${a*p[1]+1}/${p[0]*p[1]} và ${c*p[0]+1}/${p[0]*p[1]}`],`Mẫu số chung ${p[0]} × ${p[1]} = ${p[0]*p[1]}. Nhân tử và mẫu của ${a}/${p[0]} với ${p[1]}, của ${c}/${p[1]} với ${p[0]}.`)},
 ()=>{const a=R(2,6),k=R(2,5);return num(`Mẫu số chung bé nhất của hai phân số có mẫu số là ${a} và ${a*k} là:`,a*k,`${a*k} chia hết cho ${a} nên chọn ${a*k} làm mẫu số chung.`)});
BL(58,"So sánh phân số","ps|^So sánh","ps|^Sắp xếp các phân số",()=>{const b=R(5,15);let a=R(1,b),c=R(1,b);if(a==c)return null;return mcq(`Điền dấu thích hợp: ${a}/${b} … ${c}/${b}`,a<c?"<":">",["<",">","="],"Hai phân số cùng mẫu số: phân số nào có tử số bé hơn thì bé hơn.")});
BL(59,"Luyện tập chung",53,55,56,57,58);
BL(60,"Phép cộng phân số","ps|^Tính: \\d+/\\d+ \\+ \\d+/\\d+ = ","ps|thuận tiện",()=>{const b=R(5,15),a=R(1,b-1),c=R(1,b-1);return num(`Tính: ${a}/${b} + ${c}/${b} = ? (rút gọn nếu được)`,fr(a+c,b),`Cộng hai tử số, giữ nguyên mẫu số: ${a+c}/${b}${fr(a+c,b)!=`${a+c}/${b}`?` = ${fr(a+c,b)}`:""}.`)});
BL(61,"Phép trừ phân số","ps|^Tính: \\d+/\\d+ − \\d+/\\d+ = ","ps|^Tính: \\d+ − \\d+/","ps|đội công nhân",()=>{const b=R(5,15),a=R(3,b),c=R(1,a-1);return num(`Tính: ${a}/${b} − ${c}/${b} = ? (rút gọn nếu được)`,fr(a-c,b),`Trừ hai tử số, giữ nguyên mẫu số: ${a-c}/${b}${fr(a-c,b)!=`${a-c}/${b}`?` = ${fr(a-c,b)}`:""}.`)});
BL(62,"Luyện tập chung",60,61,58);
BL(63,"Phép nhân phân số","ps|^Tính: \\d+/\\d+ × \\d+/\\d+ = ",()=>{const b=R(3,9),a=R(1,b-1),k=R(2,9);return num(`Tính: ${a}/${b} × ${k} = ? (rút gọn nếu được)`,fr(a*k,b),`${a}/${b} × ${k} = ${a*k}/${b}${fr(a*k,b)!=`${a*k}/${b}`?` = ${fr(a*k,b)}`:""}.`)},
 ()=>{const p=pick([[4,5,2,3],[3,4,1,2],[5,6,3,5],[7,8,4,7],[2,3,1,4]]);return num(`Hình chữ nhật có chiều dài ${p[0]}/${p[1]} m, chiều rộng ${p[2]}/${p[3]} m. Diện tích hình chữ nhật là bao nhiêu mét vuông? (phân số tối giản)`,fr(p[0]*p[2],p[1]*p[3]),`${p[0]}/${p[1]} × ${p[2]}/${p[3]} = ${p[0]*p[2]}/${p[1]*p[3]} = ${fr(p[0]*p[2],p[1]*p[3])} (m²).`)});
BL(64,"Phép chia phân số","ps|^Tính: \\d+/\\d+ : \\d+/\\d+ = ","tinh|^Tìm x: x [×:] \\d+/\\d+",()=>{const b=R(3,9),a=R(1,b-1),k=R(2,6);return num(`Tính: ${a}/${b} : ${k} = ? (rút gọn nếu được)`,fr(a,b*k),`${a}/${b} : ${k} = ${a}/${b} × 1/${k} = ${a}/${b*k}${fr(a,b*k)!=`${a}/${b*k}`?` = ${fr(a,b*k)}`:""}.`)});
BL(65,"Tìm phân số của một số","lv|đã bán \\d/\\d|\\d/\\d số (bi|gạo|học sinh)",()=>{const [a,b]=pick([[2,3],[3,4],[2,5],[3,5],[5,6],[3,8],[4,7],[5,9]]),k=R(3,15),t=pick([["quyển truyện","Thư viện lớp","truyện lịch sử"],["cây","Vườn trường","cây hoa"],["quả trứng","Cửa hàng","trứng vịt"]]);return num(`${t[1]} có ${b*k} ${t[0]}, trong đó ${a}/${b} là ${t[2]}. Có bao nhiêu ${t[2]}?`,a*k,`${b*k} × ${a}/${b} = ${a*k}.`)},
 ()=>{const [a,b]=pick([[2,3],[3,4],[2,5],[3,5],[5,6]]),k=R(4,20);return num(`${a}/${b} của ${b*k} là bao nhiêu?`,a*k,`${b*k} × ${a}/${b} = ${b*k} : ${b} × ${a} = ${a*k}.`)});
BL(66,"Luyện tập chung",63,64,65,60);
BL(67,"Ôn tập số tự nhiên",12,13,14,3,15);
BL(68,"Ôn tập phép tính với số tự nhiên",22,23,43,44,42,46,47);
BL(69,"Ôn tập phân số",53,55,56,57,58);
BL(70,"Ôn tập phép tính với phân số",60,61,63,64,65);
BL(71,"Ôn tập hình học và đo lường",8,27,29,31,17,18,19);
BL(72,"Ôn tập yếu tố thống kê và xác suất",49,50,51);
BL(73,"Ôn tập chung cả năm",43,44,46,56,58,60,63,65,25,18,50);

/* Lịch: tuần → bài Toán của 5 ngày; chủ đề Tiếng Việt chính; chủ đề Tiếng Việt phụ; tên nội dung */
const TOANW=["1,1,2,2,2","3,3,4,4,5","5,6,7,7,8","8,8,9,10,10","10,11,11,12,12","12,12,13,13,14","14,14,15,15,16","16,16,17,17,17","18,18,18,19,19","19,20,20,21,21","21,22,22,23,23","24,24,24,25,25","25,26,26,27,27","28,29,29,30,30","30,31,31,31,32","32,32,33,33,34","34,34,35,35,36","36,36,37,37,37",
 "38,38,39,39,40","40,41,41,42,42","42,43,43,43,43","44,44,44,45,46","46,46,47,47,48","48,48,49,49,50","50,50,51,52,53","53,54,54,55,55","56,56,57,57,58","58,58,59,59,60","60,60,60,61,61","61,62,62,63,63","63,63,64,64,64","65,65,65,66,66","67,67,68,68,68","69,69,70,70,71","71,72,72,73,73"].map(x=>x.split(",").map(Number));
const TVW=[["v_dt","v_ct"],["v_dt","v_gl"],["v_dt","v_ct"],["v_tcq","v_dt"],["v_dgt","v_ct"],["v_dgt","v_gl"],["v_dgt","v_tn2"],["v_td","v_dgt"],["v_tl","v_dt"],["v_nh","v_ct"],["v_nh","v_tn2"],["v_tt","v_gl"],["v_tt","v_tv"],["v_tt","v_nh"],["v_dc","v_tt"],["v_dc","v_ct"],["v_tl","v_dc"],["v_tl","v_nh"],
 ["v_cau","v_ct"],["v_cv","v_tn2"],["v_cv","v_cau"],["v_cv","v_tv"],["v_cv","v_ct"],["v_tn","v_tn2"],["v_tn","v_cv"],["v_tn","v_gl"],["v_cv","v_tn"],["v_tn","v_ct"],["v_dc","v_tn"],["v_dc","v_gl"],["v_tcq","v_dc"],["v_tv","v_ct"],["v_tv","v_tn2"],["v_dc","v_tv"],["v_cv","v_dc"]];
const NGAY=["Thứ Hai","Thứ Ba","Thứ Tư","Thứ Năm","Thứ Sáu"];
const TVN=["Đọc hiểu","Luyện từ và câu","Từ vựng, chính tả","Luyện tập thêm","Tập làm văn, ôn tập"];

/* ---- Bộ tạo phiếu ---- */
const _loc={};
function nguon(b){ /* các nguồn câu hỏi của bài b (bài luyện tập chung lấy từ các bài con) */
 return L[b].slice(1).flatMap(s=>typeof s=="number"?nguon(s).map(f=>f):typeof s=="function"?[s]:[_loc[s]=_loc[s]||(()=>{const i=s.indexOf("|"),t=s.slice(0,i),r=new RegExp(s.slice(i+1)),a=BANK.filter(q=>q.topic==t&&r.test(q.q));const f=()=>a.length?pick(a):null;f.n=a.length;f.s=s;return f})()])}
const DANG={so:"doc",ss:"ss"};
const topicBai=b=>b<=1||(b>=10&&b<=12)||b==15||b==3||b==16||b==33||b==67?"doc":b==13||b==14?"ss":[7,8,9,27,28,29,30,31,32,35,71].includes(b)?"hh":[17,18,19,20,21,36].includes(b)?"dv":b==5||b==47?"lv":b==25?"th":b==46?"tbc":b>=49&&b<=52||b==72?"tk":b>=53&&b<=64||b==69||b==70||b==62?"ps":b==65||b==66?"lv":"tinh";
function layBai(ds,n,da){da=da||new Set();const o=[];const src=ds.map(b=>shuffle(nguon(b)).map(f=>[b,f]));const v=[];for(let j=0;j<40;j++)src.forEach(a=>{if(a[j])v.push(a[j])});
 for(let t=0;o.length<n&&t<600;t++){const [b,f]=v[t%v.length],q=f();if(!q||da.has(q.q)||(q.opts&&q.opts.length<2))continue;da.add(q.q);o.push({topic:q.topic||topicBai(b),lv:q.lv||0,...q})}return o}
/* seed cố định theo tuần, ngày để mọi máy có cùng một phiếu; lần làm lại (v) sẽ đổi số */
function voiSeed(s,f){rnd=seeded(s);try{return f()}finally{rnd=Math.random}}
function phieuNgay(w,d,mon,v){return voiSeed(w*1000+d*10+(mon=="t"?1:2)+(v||0)*100003,()=>{
 if(mon=="t")return layBai([TOANW[w-1][d]],8);
 const [a,b]=TVW[w-1],da=new Set();
 if(d==0)return [...docHoi(DOCN[w-1]),...layTV(a,3,da)];
 if(d==1)return layTV(a,7,da);
 if(d==2)return [...layTV("v_ct",3,da),...layTV("v_tv",2,da),...layTV("v_tn2",2,da)];
 if(d==3)return [...layTV(b,4,da),...layTV(a,3,da)];
 return [...vietHoi(w,2),...layTV(a,3,da),...layTV("v_gl",2,da)]})}
function phieuTuan(w,mon,v){return voiSeed(w*1000+(mon=="t"?901:902)+(v||0)*100003,()=>{
 if(mon=="t"){const ds=[...new Set(TOANW[w-1])],q=layBai(shuffle(ds),10),tm=w<=9?1:w<=18?2:w<=27?3:4,H_=BANK.filter(x=>["lv3","th3","td"].includes(x.topic)&&x.term==tm);
  const k=q.filter(x=>x.opts),t=q.filter(x=>!x.opts);return [...k,...t,...shuffle(H_).slice(0,2)]}
 const [a,b]=TVW[w-1],da=new Set();return [...docHoi(DOCT[w-1]),...layTV(a,4,da),...layTV(b,2,da),...vietHoi(w,1)]})}
