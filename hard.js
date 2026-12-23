/* Bài khó: toán 3 phép tính trở lên (lv3) & toán tư duy (td) */
const mkB=(topic,term,q,opts,ans,exp)=>B.push({id:"h"+B.length,topic,term,q,opts,ans,exp});

/* ===== Toán nhiều phép tính – nâng cao ===== */
// HK1 giữa kỳ
G("lv3",1,()=>{const a=R(120,600),h=R(20,150),b=2*a,c=b-h;
  return num(`Ngày thứ nhất cửa hàng bán được ${a} kg gạo. Ngày thứ hai bán gấp đôi ngày thứ nhất. Ngày thứ ba bán ít hơn ngày thứ hai ${h} kg. Cả ba ngày cửa hàng bán được bao nhiêu ki-lô-gam gạo?`,a+b+c,`Ngày 2: ${a} × 2 = ${b} kg; ngày 3: ${b} − ${h} = ${c} kg; cả ba ngày: ${a} + ${b} + ${c} = ${a+b+c} kg.`)});
G("lv3",1,()=>{let a,h,k;do{a=R(20,80);h=R(5,30);k=R(2,20)}while((2*h-k)%3);
  const t2=a+h,t3=t2-k,s=a+t2+t3;
  return num(`Thùng thứ nhất có ${a} lít dầu, thùng thứ hai có nhiều hơn thùng thứ nhất ${h} lít, thùng thứ ba có ít hơn thùng thứ hai ${k} lít. Trung bình mỗi thùng có bao nhiêu lít dầu?`,s/3,`Thùng 2: ${t2} lít; thùng 3: ${t3} lít; tổng: ${s} lít; trung bình: ${s} : 3 = ${s/3} lít.`)});
G("lv3",1,()=>{let S,H;do{S=R(56,80);H=R(2,8)}while((S+H)%2);const c=R(2,6),A=(S+H)/2,Bq=(S-H)/2;
  return num(`Hai lớp 4A và 4B có tất cả ${S} học sinh, lớp 4A nhiều hơn lớp 4B ${H} học sinh. Mỗi học sinh trồng ${c} cây. Lớp 4A trồng được bao nhiêu cây?`,A*c,`Lớp 4A có (${S} + ${H}) : 2 = ${A} học sinh (lớp 4B có ${Bq}); lớp 4A trồng ${A} × ${c} = ${A*c} cây.`)});
G("lv3",1,()=>{const a=R(3,9),p=R(2,9)*1000+R(0,1)*500,b=R(2,6),q=R(3,15)*1000,t=a*p+b*q,M=Math.ceil((t+1)/10000)*10000;
  return num(`Mẹ mua ${a} quyển vở, mỗi quyển giá ${fmt(p)} đồng và ${b} chiếc bút, mỗi chiếc giá ${fmt(q)} đồng. Mẹ đưa cô bán hàng ${fmt(M)} đồng. Cô bán hàng phải trả lại mẹ bao nhiêu đồng?`,M-t,`Tiền vở: ${fmt(a*p)} đồng; tiền bút: ${fmt(b*q)} đồng; tổng: ${fmt(t)} đồng; trả lại: ${fmt(M)} − ${fmt(t)} = ${fmt(M-t)} đồng.`)});
G("lv3",1,()=>{let a,b;do{a=R(300,900);b=R(300,900)}while(5*b<=3*a);
  return num(`Xe thứ nhất chở 3 chuyến hàng, mỗi chuyến ${a} kg. Xe thứ hai chở 5 chuyến hàng, mỗi chuyến ${b} kg. Xe thứ hai chở nhiều hơn xe thứ nhất bao nhiêu ki-lô-gam hàng?`,5*b-3*a,`Xe 1: ${3*a} kg; xe 2: ${5*b} kg; hơn nhau: ${5*b} − ${3*a} = ${5*b-3*a} kg.`)});
// HK1 cuối kỳ
G("lv3",2,()=>{const a=R(12,30),b=R(2,5),d=R(5,20),V=a*b*d;
  return num(`Một xưởng may mỗi ngày may ${a} cái áo, mỗi cái áo cần ${b} m vải. Xưởng có ${fmt(V)} m vải thì may được tất cả bao nhiêu cái áo?`,a*d,`Mỗi ngày dùng ${a} × ${b} = ${a*b} m vải; may được ${V} : ${a*b} = ${d} ngày; số áo: ${a} × ${d} = ${a*d} cái.`)});
G("lv3",2,()=>{let a,b,c,d;do{a=R(20,45);b=R(5,20)*1000;c=R(5,25);d=R(5,30)*1000}while(a*b<=c*d);
  return num(`Lớp có ${a} học sinh, mỗi bạn góp ${fmt(b)} đồng để mua ${c} quyển sách, mỗi quyển giá ${fmt(d)} đồng. Số tiền còn lại sau khi mua sách là bao nhiêu đồng?`,a*b-c*d,`Tiền góp: ${fmt(a*b)} đồng; tiền sách: ${fmt(c*d)} đồng; còn lại: ${fmt(a*b-c*d)} đồng.`)});
G("lv3",2,()=>{let a,m;do{a=R(10,40);m=R(30,90)}while(m<=a);
  return num(`Trung bình cộng của ba số là ${m}. Số thứ nhất là ${a}, số thứ hai gấp đôi số thứ nhất. Số thứ ba là:`,3*m-3*a,`Tổng ba số: ${m} × 3 = ${3*m}; số thứ hai: ${2*a}; số thứ ba: ${3*m} − ${a} − ${2*a} = ${3*m-3*a}.`)});
// HK2 giữa kỳ
G("lv3",3,()=>{const [b1,b2]=pick([[2,3],[3,2],[4,3],[2,5],[5,2],[3,4]]),u=R(1,6),n=b1*b2*u*R(1,3),r1=n/b1,rem=n-r1,r2=rem/b2;
  return num(`Một thùng có ${n} lít dầu. Lần thứ nhất lấy 1/${b1} số dầu, lần thứ hai lấy 1/${b2} số dầu còn lại. Sau hai lần lấy, trong thùng còn bao nhiêu lít dầu?`,rem-r2,`Lần 1 lấy ${n} : ${b1} = ${r1} lít, còn ${rem} lít; lần 2 lấy ${rem} : ${b2} = ${r2} lít; còn lại ${rem} − ${r2} = ${rem-r2} lít.`)});
G("lv3",3,()=>{let a,b,k;do{a=R(10,40);b=R(10,40);k=pick([2,4,5])}while(a<=b||(a*b)%k);const c=R(2,5),S=a*b,hoa=S/k;
  return num(`Mảnh vườn hình chữ nhật dài ${a} m, rộng ${b} m. Người ta trồng hoa trên 1/${k} diện tích, phần còn lại trồng rau, mỗi mét vuông thu hoạch ${c} kg rau. Cả vườn thu hoạch được bao nhiêu ki-lô-gam rau?`,(S-hoa)*c,`Diện tích: ${a} × ${b} = ${S} m²; diện tích trồng rau: ${S} − ${hoa} = ${S-hoa} m²; số rau: ${S-hoa} × ${c} = ${(S-hoa)*c} kg.`)});
// HK2 cuối kỳ
G("lv3",4,()=>{let p,q,m,u;do{[p,q]=pq();m=pick([2,3,4,5]);u=R(2,9)}while((u*q)%m||u*(p+q)<24||u*(p+q)>45);const S=u*(p+q),nam=u*q;
  return num(`Lớp 4A có ${S} học sinh, số nữ bằng ${p}/${q} số nam. Trong số các bạn nam, 1/${m} số bạn đạt học sinh giỏi. Số bạn nam đạt học sinh giỏi là:`,nam/m,`Tổng số phần: ${p+q}; mỗi phần ${u} học sinh; số nam: ${u} × ${q} = ${nam}; số nam giỏi: ${nam} : ${m} = ${nam/m}.`)});
G("lv3",4,()=>{const k=R(2,5),b=R(5,30),t=R(1,b),H=b*(k-1);
  return num(`Kho A có số thóc gấp ${k} lần kho B, kho A hơn kho B ${H} tấn. Nếu chuyển ${t} tấn thóc từ kho A sang kho B thì kho A còn lại bao nhiêu tấn thóc?`,k*b-t,`Hiệu số phần: ${k-1}; kho B: ${H} : ${k-1} = ${b} tấn; kho A: ${b} × ${k} = ${k*b} tấn; sau khi chuyển: ${k*b} − ${t} = ${k*b-t} tấn.`)});
G("lv3",4,()=>{const k=pick([100,200,500]),b=R(2,7),a=b+R(1,5),L=a*k/100,W=b*k/100;
  return num(`Trên bản đồ tỉ lệ 1 : ${k}, một mảnh đất hình chữ nhật có chiều dài ${a} cm, chiều rộng ${b} cm. Diện tích thật của mảnh đất là (m²):`,L*W,`Chiều dài thật: ${L} m; chiều rộng thật: ${W} m; diện tích: ${L} × ${W} = ${L*W} m².`)});

/* ===== Toán tư duy ===== */
G("td",1,()=>{const t=R(0,3),s=R(1,9),d=R(2,9);let seq,nx,ru;
  if(t==0){seq=[0,1,2,3,4].map(i=>s+i*d);nx=s+5*d;ru=`Mỗi số hơn số liền trước ${d} đơn vị.`}
  else if(t==1){const r=R(2,3);seq=[0,1,2,3].map(i=>s*r**i);nx=s*r**4;ru=`Mỗi số gấp số liền trước ${r} lần.`}
  else if(t==2){const n=R(1,5);seq=[0,1,2,3,4].map(i=>(n+i)**2);nx=(n+5)**2;ru="Các số là bình phương của các số tự nhiên liên tiếp."}
  else{seq=[R(1,4),R(1,4)];for(let i=2;i<6;i++)seq.push(seq[i-1]+seq[i-2]);nx=seq[5]+seq[4];ru="Mỗi số (kể từ số thứ ba) bằng tổng hai số liền trước nó."}
  return num(`Tìm số tiếp theo của dãy số: ${seq.join("; ")}; ...`,nx,`Quy luật: ${ru} Số tiếp theo là ${nx}.`)});
G("td",1,()=>{let a,k;do{a=R(5,12);k=R(3,6)}while(a*(k-1)<20||a*(k-1)>38);const n=R(3,9);
  return num(`Năm nay con ${a} tuổi, tuổi bố gấp ${k} lần tuổi con. Sau ${n} năm nữa, bố hơn con bao nhiêu tuổi?`,a*(k-1),`Hiệu số tuổi của hai người không thay đổi theo thời gian: ${a*k} − ${a} = ${a*(k-1)} tuổi.`)});
G("td",1,()=>{const n=R(3,7),t=R(2,6);
  return num(`Một người cưa một thanh gỗ thành ${n} đoạn bằng nhau, mỗi lần cưa mất ${t} phút (không nghỉ giữa các lần cưa). Hỏi cưa xong thanh gỗ mất bao nhiêu phút?`,(n-1)*t,`Cưa thành ${n} đoạn cần cưa ${n-1} lần: ${n-1} × ${t} = ${(n-1)*t} phút.`)});
G("td",1,()=>{const d=R(2,6),L=d*R(5,20);
  return num(`Người ta trồng cây hai bên một con đường thẳng dài ${L} m, hai cây liên tiếp cách nhau ${d} m, trồng cả hai đầu đường. Tổng số cây phải trồng là:`,2*(L/d+1),`Mỗi bên có ${L} : ${d} + 1 = ${L/d+1} cây; hai bên: ${2*(L/d+1)} cây.`)});
G("td",1,()=>{const x=R(5,40),a=R(2,9),b=R(1,50),c=a*x+b;
  return num(`Một số nhân với ${a} rồi cộng thêm ${b} thì được ${c}. Số đó là:`,x,`Làm ngược lại: (${c} − ${b}) : ${a} = ${x}.`)});
G("td",1,()=>{const n=R(10,60);
  return num(`Tính nhanh: 1 + 2 + 3 + ... + ${n} = ?`,n*(n+1)/2,`Ghép cặp: (${n} + 1) × ${n} : 2 = ${n*(n+1)/2}.`)});
G("td",2,()=>{const n=R(4,14);
  return num(`Trong buổi gặp mặt có ${n} bạn, mỗi bạn bắt tay với tất cả các bạn còn lại đúng một lần. Tổng số cái bắt tay là:`,n*(n-1)/2,`${n} × ${n-1} : 2 = ${n*(n-1)/2} (mỗi cái bắt tay được tính hai lần nên chia 2).`)});
G("td",2,()=>{const n=R(20,99);
  return num(`Để đánh số trang một quyển sách dày ${n} trang (bắt đầu từ trang 1) cần dùng bao nhiêu chữ số?`,9+2*(n-9),`Trang 1–9: 9 chữ số; trang 10–${n}: ${n-9} × 2 = ${2*(n-9)} chữ số; tổng ${9+2*(n-9)} chữ số.`)});
G("td",2,()=>{const n1=R(2,5),k=R(2,5),n2=R(6,12);
  return num(`Đồng hồ gõ ${n1} tiếng hết ${(n1-1)*k} giây. Hỏi khi đồng hồ gõ ${n2} tiếng thì hết bao nhiêu giây? (khoảng cách giữa các tiếng gõ bằng nhau)`,(n2-1)*k,`${n1} tiếng có ${n1-1} khoảng nghỉ → mỗi khoảng ${k} giây; ${n2} tiếng có ${n2-1} khoảng: ${n2-1} × ${k} = ${(n2-1)*k} giây.`)});
G("td",3,()=>{const k=pick([2,3,4,5,6,7,8,9]),c=Math.floor(99/k)-Math.floor(9/k);
  return num(`Có bao nhiêu số có hai chữ số chia hết cho ${k}?`,c,`Từ 10 đến 99 có ${Math.floor(99/k)} − ${Math.floor(9/k)} = ${c} số chia hết cho ${k}.`)});
G("td",3,()=>{const k=R(2,5),v={2:5,3:14,4:30,5:55}[k];
  return num(`Trên một lưới ô vuông ${k} × ${k} (mỗi ô nhỏ có cạnh 1), có tất cả bao nhiêu hình vuông (kể cả các hình vuông ghép từ nhiều ô)?`,v,`Đếm theo cạnh: ${Array.from({length:k},(_,i)=>`${(k-i)*(k-i)} hình cạnh ${i+1}`).join(", ")} → tổng ${v} hình.`)});
G("td",3,()=>{const H=R(6,15),a=R(3,5),b=R(1,a-1),days=Math.ceil((H-a)/(a-b))+1;
  return num(`Một con ốc sên leo lên cột cao ${H} m. Ban ngày nó leo lên ${a} m, ban đêm tụt xuống ${b} m. Hỏi sau bao nhiêu ngày thì ốc sên lên tới đỉnh cột?`,days,`Ngày cuối lên thẳng tới đỉnh nên không tụt. Mỗi ngày đêm tiến ${a-b} m; cần ${days} ngày.`)});
G("td",3,()=>{const a=R(3,15);
  return num(`Ghép hai hình vuông có cạnh ${a} cm sát nhau thành một hình chữ nhật. Chu vi hình chữ nhật đó là (cm):`,6*a,`Hình chữ nhật dài ${2*a} cm, rộng ${a} cm: (${2*a} + ${a}) × 2 = ${6*a} cm.`)});
G("td",4,()=>{const g=R(5,25),c=R(5,25),f=R(0,1);
  return num(`Vừa gà vừa chó có ${g+c} con và ${2*g+4*c} chân. Hỏi có bao nhiêu con ${f?"chó":"gà"}?`,f?c:g,`Giả sử tất cả là gà: ${2*(g+c)} chân, thiếu ${2*c} chân; mỗi con chó hơn gà 2 chân nên có ${c} con chó, ${g} con gà.`)});
G("td",4,()=>{const [a,b]=pick([[3,6],[4,12],[10,15],[20,5],[12,6],[6,3],[4,4],[6,6],[20,30],[12,4]]);
  return num(`Vòi A chảy một mình ${a} giờ thì đầy bể, vòi B chảy một mình ${b} giờ thì đầy bể. Hỏi hai vòi cùng chảy thì sau mấy giờ đầy bể?`,a*b/(a+b),`Mỗi giờ vòi A chảy 1/${a} bể, vòi B chảy 1/${b} bể; cả hai: ${b+a}/${a*b} bể; thời gian: ${a*b}/${a+b} = ${a*b/(a+b)} giờ.`)});

/* ===== Câu tư duy viết tay ===== */
mkB("td",1,"An cao hơn Bình, Bình cao hơn Chi. Bạn nào thấp nhất?",["An","Bình","Chi","Không xác định được"],2,"An > Bình > Chi nên Chi thấp nhất.");
mkB("td",1,"Số liền sau của số chẵn lớn nhất có hai chữ số là:",null,"99","Số chẵn lớn nhất có hai chữ số là 98; liền sau là 99.");
mkB("td",2,"Tổng của số lớn nhất có ba chữ số và số bé nhất có ba chữ số là:",null,"1099","999 + 100 = 1 099.");
mkB("td",2,"Trong hộp có 5 bi đỏ, 4 bi xanh, 3 bi vàng. Phải lấy ít nhất bao nhiêu bi (không nhìn) để chắc chắn có ít nhất 1 bi đỏ?",null,"8","Trường hợp xấu nhất lấy hết 4 + 3 = 7 bi không đỏ, bi thứ 8 chắc chắn là bi đỏ.");
mkB("td",2,"Trong hộp có 5 bi đỏ, 4 bi xanh, 3 bi vàng. Phải lấy ít nhất bao nhiêu bi (không nhìn) để chắc chắn có 2 viên cùng màu?",null,"4","Có 3 màu: lấy 3 viên có thể khác màu, viên thứ 4 chắc chắn trùng màu.");
mkB("td",3,"Số bé nhất có ba chữ số khác nhau chia hết cho 9 là:",null,"108","Số bé nhất có ba chữ số chia hết cho 9 là 108 (1 + 0 + 8 = 9), các chữ số khác nhau.");
mkB("td",3,"Số lớn nhất có ba chữ số khác nhau chia hết cho 2 là:",null,"986","988 có hai chữ số 8 giống nhau, 987 là số lẻ nên số cần tìm là 986.");
mkB("td",3,"Số bé nhất có bốn chữ số khác nhau chia hết cho 5 là:",null,"1025","Số cần tìm tận cùng 0 hoặc 5; 1 020 lặp chữ số 0, 1 025 có các chữ số khác nhau.");
mkB("td",4,"Một hình chữ nhật có chiều dài tăng lên 2 lần, chiều rộng không đổi. Diện tích hình chữ nhật:",["Tăng lên 2 lần","Tăng lên 4 lần","Không đổi","Giảm đi 2 lần"],0,"Diện tích = dài × rộng; dài gấp 2 lần, rộng không đổi nên diện tích gấp 2 lần.");
mkB("td",4,"3 người làm xong một công việc trong 6 ngày. Hỏi 6 người (năng suất như nhau) làm xong công việc đó trong mấy ngày?",null,"3","Số người gấp đôi thì thời gian giảm một nửa: 6 : 2 = 3 ngày.");

/* ===== Tổng – hiệu nâng cao (giải 3 bước: tìm tổng/hiệu ẩn → số lớn → số bé / đại lượng hỏi) ===== */
const B3=(a,b,c)=>`<b>Bước 1:</b> ${a}<br><b>Bước 2:</b> ${b}<br><b>Bước 3:</b> ${c}`;
const sh=(lo,hi,hlo,hhi)=>{let S,H;do{S=R(lo,hi);H=R(hlo,hhi)}while((S+H)%2||H>=S);return[S,H]};
// HK1 – giữa kỳ
G("th3",1,()=>{let m,H;do{m=R(20,90);H=R(2,40)}while(H%2||H>=2*m);const S=2*m,L=(S+H)/2,b=(S-H)/2,ask=R(0,1);
  return num(`Trung bình cộng của hai số là ${m}. Số thứ nhất hơn số thứ hai ${H} đơn vị. Tìm số ${ask?"thứ nhất":"thứ hai"}.`,ask?L:b,
   B3(`Tổng hai số: ${m} × 2 = ${S}.`,`Số thứ nhất (số lớn): (${S} + ${H}) : 2 = ${L}.`,`Số thứ hai: ${S} − ${L} = ${b}.`))});
G("th3",1,()=>{let S,k;do{S=R(40,300);k=R(3,40)}while(S%2||2*k>=S);const H=2*k,L=(S+H)/2,b=(S-H)/2,[n1,n2]=shuffle(NAMES).slice(0,2),ask=R(0,1);
  return num(`${n1} và ${n2} có tất cả ${S} viên bi. Nếu ${n1} cho ${n2} ${k} viên bi thì số bi của hai bạn bằng nhau. Hỏi lúc đầu ${ask?n1:n2} có bao nhiêu viên bi?`,ask?L:b,
   B3(`${n1} cho ${k} viên thì hai bạn bằng nhau, nên lúc đầu ${n1} hơn ${n2}: ${k} × 2 = ${H} viên.`,`Số bi của ${n1}: (${S} + ${H}) : 2 = ${L} viên.`,`Số bi của ${n2}: ${S} − ${L} = ${b} viên.`))});
G("th3",1,()=>{let S,k,d;do{S=R(60,400);k=R(3,30);d=R(2,30)}while((S+2*k+d)%2||2*k+d>=S);const H=2*k+d,A=(S+H)/2,Bk=(S-H)/2,ask=R(0,1);
  return num(`Hai kho có tất cả ${S} tấn thóc. Nếu chuyển ${k} tấn thóc từ kho A sang kho B thì kho A vẫn nhiều hơn kho B ${d} tấn. Hỏi lúc đầu kho ${ask?"A":"B"} có bao nhiêu tấn thóc?`,ask?A:Bk,
   B3(`Lúc đầu kho A hơn kho B: ${k} × 2 + ${d} = ${H} tấn.`,`Kho A: (${S} + ${H}) : 2 = ${A} tấn.`,`Kho B: ${S} − ${A} = ${Bk} tấn.`))});
G("th3",1,()=>{let S,k,d;do{S=R(60,300);k=R(10,40);d=R(2,15)}while((S+d-2*k)%2||d>=2*k||S<=2*k-d+10);
  const H=2*k-d,T=(S+H)/2,D=(S-H)/2;
  return num(`Hai ngăn sách có tất cả ${S} quyển. Nếu chuyển ${k} quyển từ ngăn trên xuống ngăn dưới thì ngăn dưới nhiều hơn ngăn trên ${d} quyển. Hỏi lúc đầu ngăn trên có bao nhiêu quyển sách?`,T,
   B3(`Chuyển ${k} quyển thì hiệu thay đổi ${k} × 2 = ${2*k} quyển; lúc đầu ngăn trên hơn ngăn dưới: ${2*k} − ${d} = ${H} quyển.`,`Ngăn trên: (${S} + ${H}) : 2 = ${T} quyển.`,`Kiểm tra: ngăn dưới ${S} − ${T} = ${D} quyển; sau khi chuyển: ${T-k} và ${D+k} (hơn ${d}) ✔.`))});
G("th3",1,()=>{const k=R(3,40);let s2;do{s2=R(25,200)*2}while((s2/2-(k+1))%2||s2<=2*(k+1)+4);const H=2*(k+1),L=(s2+H)/2,b=(s2-H)/2;
  return num(`Tìm hai số chẵn có tổng bằng ${s2}, biết giữa chúng có ${k} số chẵn khác. Số bé là:`,b,
   B3(`Hai số chẵn liên tiếp hơn nhau 2 đơn vị; giữa hai số có ${k} số chẵn nên hiệu là: (${k} + 1) × 2 = ${H}.`,`Số lớn: (${s2} + ${H}) : 2 = ${L}.`,`Số bé: ${s2} − ${L} = ${b}.`))});
G("th3",1,()=>{const k=R(2,30);let s2;do{s2=R(25,250)*2}while(((s2-2*(k+1))/2)%2==0||s2<=2*(k+1)+2);const H=2*(k+1),L=(s2+H)/2,b=(s2-H)/2;
  return num(`Tìm hai số lẻ có tổng bằng ${s2}, biết giữa chúng có ${k} số lẻ khác. Số lớn là:`,L,
   B3(`Hai số lẻ liên tiếp hơn nhau 2 đơn vị; giữa hai số có ${k} số lẻ nên hiệu là: (${k} + 1) × 2 = ${H}.`,`Số lớn: (${s2} + ${H}) : 2 = ${L}.`,`Số bé: ${s2} − ${L} = ${b}.`))});
G("th3",1,()=>{const SS=[["số lớn nhất có ba chữ số",999],["số chẵn lớn nhất có ba chữ số",998],["số tròn trăm lớn nhất có ba chữ số",900],["số bé nhất có bốn chữ số",1000],["số lớn nhất có ba chữ số khác nhau",987],["số lẻ bé nhất có ba chữ số",101]],
  HH=[["số lẻ bé nhất có hai chữ số",11],["số lớn nhất có hai chữ số",99],["số bé nhất có hai chữ số",10],["số chẵn lớn nhất có hai chữ số",98],["số tròn chục lớn nhất có hai chữ số",90],["số lớn nhất có một chữ số",9],["số lớn nhất có hai chữ số khác nhau",98]];
  let s,h;do{s=pick(SS);h=pick(HH)}while((s[1]+h[1])%2||h[1]>=s[1]);const L=(s[1]+h[1])/2,b=(s[1]-h[1])/2,ask=R(0,1);
  return num(`Tổng của hai số là ${s[0]}, hiệu của hai số là ${h[0]}. Số ${ask?"lớn":"bé"} là:`,ask?L:b,
   B3(`Tổng là ${s[0]}: ${fmt(s[1])}; hiệu là ${h[0]}: ${h[1]}.`,`Số lớn: (${fmt(s[1])} + ${h[1]}) : 2 = ${L}.`,`Số bé: ${fmt(s[1])} − ${L} = ${b}.`))});
G("th3",1,()=>{let me,con,n;do{con=R(4,15);me=con+R(20,35);n=R(2,10)}while(0);const T=me+con+2*n,H=me-con,S=T-2*n,ask=R(0,1);
  return num(`Sau ${n} năm nữa, tổng số tuổi của hai mẹ con là ${T} tuổi. Mẹ hơn con ${H} tuổi. Tuổi ${ask?"mẹ":"con"} hiện nay là:`,ask?me:con,
   B3(`Mỗi năm mỗi người thêm 1 tuổi, nên tổng tuổi hiện nay: ${T} − ${n} × 2 = ${S} tuổi.`,`Tuổi con hiện nay: (${S} − ${H}) : 2 = ${con} tuổi.`,`Tuổi mẹ hiện nay: ${con} + ${H} = ${me} tuổi.`))});
G("th3",1,()=>{let bo,con,n;do{con=R(5,15);bo=con+R(22,38);n=R(2,5)}while(con-n<1);const T=bo+con-2*n,H=bo-con,S=bo+con,m=R(2,10);
  return num(`Cách đây ${n} năm, tổng số tuổi của hai bố con là ${T} tuổi. Bố hơn con ${H} tuổi. Hỏi sau ${m} năm nữa con bao nhiêu tuổi?`,con+m,
   B3(`Tổng tuổi hiện nay: ${T} + ${n} × 2 = ${S} tuổi.`,`Tuổi con hiện nay: (${S} − ${H}) : 2 = ${con} tuổi.`,`Sau ${m} năm nữa con: ${con} + ${m} = ${con+m} tuổi.`))});
G("th3",1,()=>{let m,c,H;do{m=R(20,80);c=R(10,120);H=R(2,40)}while((3*m-c+H)%2||3*m-c-H<4);const S=3*m,S2=S-c,a=(S2+H)/2,b=(S2-H)/2,ask=R(0,1);
  return num(`Trung bình cộng của ba số là ${m}. Số thứ ba là ${c}, số thứ nhất hơn số thứ hai ${H} đơn vị. Tìm số ${ask?"thứ nhất":"thứ hai"}.`,ask?a:b,
   B3(`Tổng ba số: ${m} × 3 = ${S}.`,`Tổng số thứ nhất và số thứ hai: ${S} − ${c} = ${S2}.`,`Số thứ nhất: (${S2} + ${H}) : 2 = ${a}; số thứ hai: ${S2} − ${a} = ${b}.`))});
G("th3",1,()=>{let m,H,n;do{n=pick([2,3,4,5]);m=R(15,90)*n;H=R(1,20)*n*2}while(H>=2*m||((2*m-H)/2)%n);const S=2*m,a=(S+H)/2,b=(S-H)/2;
  return num(`Trung bình mỗi thùng có ${m} lít dầu (có 2 thùng), thùng thứ nhất nhiều hơn thùng thứ hai ${H} lít. Người ta rót hết dầu ở thùng thứ hai vào các can, mỗi can ${n} lít. Cần bao nhiêu can?`,b/n,
   B3(`Tổng số dầu hai thùng: ${m} × 2 = ${S} lít.`,`Thùng thứ hai (số bé): (${S} − ${H}) : 2 = ${b} lít.`,`Số can: ${b} : ${n} = ${b/n} can.`))});
G("th3",2,()=>{let P,H;do{P=R(10,60)*2;H=R(2,30)}while((P/2+H)%2||H>=P/2-2);const nc=P/2,d=(nc+H)/2,r=(nc-H)/2;
  return num(`Một hình chữ nhật có chu vi ${P} cm, chiều dài hơn chiều rộng ${H} cm. Diện tích hình chữ nhật đó là (cm²):`,d*r,
   B3(`Nửa chu vi (tổng chiều dài và chiều rộng): ${P} : 2 = ${nc} cm.`,`Chiều dài: (${nc} + ${H}) : 2 = ${d} cm; chiều rộng: ${nc} − ${d} = ${r} cm.`,`Diện tích: ${d} × ${r} = ${d*r} cm².`))});
G("th3",2,()=>{let P,k;do{P=R(12,60)*2;k=R(1,12)}while(2*k>=P/2-2||(P/2)%2);const nc=P/2,H=2*k,d=(nc+H)/2,r=(nc-H)/2;
  return num(`Một mảnh vườn hình chữ nhật có chu vi ${P} m. Nếu giảm chiều dài ${k} m và tăng chiều rộng ${k} m thì mảnh vườn trở thành hình vuông. Diện tích mảnh vườn là (m²):`,d*r,
   B3(`Nửa chu vi: ${P} : 2 = ${nc} m; chiều dài hơn chiều rộng: ${k} + ${k} = ${H} m.`,`Chiều dài: (${nc} + ${H}) : 2 = ${d} m; chiều rộng: ${nc} − ${d} = ${r} m.`,`Diện tích: ${d} × ${r} = ${d*r} m².`))});
G("th3",2,()=>{let P,H,c;do{P=R(20,80)*2;H=R(2,30);c=R(2,6)}while((P/2+H)%2||H>=P/2-2);const nc=P/2,d=(nc+H)/2,r=(nc-H)/2;
  return num(`Một thửa ruộng hình chữ nhật có chu vi ${P} m, chiều dài hơn chiều rộng ${H} m. Trung bình mỗi mét vuông thu hoạch được ${c} kg thóc. Cả thửa ruộng thu hoạch được bao nhiêu ki-lô-gam thóc?`,d*r*c,
   B3(`Nửa chu vi: ${P} : 2 = ${nc} m.`,`Chiều dài: (${nc} + ${H}) : 2 = ${d} m; chiều rộng: ${nc} − ${d} = ${r} m; diện tích: ${d} × ${r} = ${d*r} m².`,`Số thóc: ${d*r} × ${c} = ${fmt(d*r*c)} kg.`))});
G("th3",2,()=>{let m,H;do{m=R(25,40);H=R(1,5)*2}while(H>=m);const S=2*m,x=R(2,5),A=(S+H)/2,Bq=(S-H)/2;
  return num(`Trung bình mỗi lớp 4A và 4B có ${m} học sinh, lớp 4A nhiều hơn lớp 4B ${H} học sinh. Mỗi học sinh lớp 4B góp ${x} quyển vở. Lớp 4B góp được bao nhiêu quyển vở?`,Bq*x,
   B3(`Tổng số học sinh hai lớp: ${m} × 2 = ${S} bạn.`,`Số học sinh lớp 4B (số bé): (${S} − ${H}) : 2 = ${Bq} bạn.`,`Số vở lớp 4B góp: ${Bq} × ${x} = ${Bq*x} quyển.`))});

/* Câu viết sẵn – tổng hiệu nâng cao */
mkB("th3",1,"Tổng của hai số là số lớn nhất có ba chữ số. Hiệu của hai số là số lẻ bé nhất có hai chữ số. Số bé là:",null,"494",B3("Tổng là 999; hiệu là 11.","Số lớn: (999 + 11) : 2 = 505.","Số bé: 999 − 505 = 494."));
mkB("th3",1,"Hai số có tổng là 98. Nếu thêm vào số bé 16 đơn vị và bớt ở số lớn 8 đơn vị thì hai số bằng nhau. Số lớn là:",null,"61",B3("Số lớn hơn số bé: 16 + 8 = 24.","Số lớn: (98 + 24) : 2 = 61.","Số bé: 98 − 61 = 37 (kiểm tra: 37 + 16 = 53 = 61 − 8 ✔)."));
mkB("th3",1,"Tìm hai số có tổng là 1 000, biết rằng giữa chúng có tất cả 49 số tự nhiên khác. Số bé là:",null,"475",B3("Giữa hai số có 49 số tự nhiên nên số lớn hơn số bé: 49 + 1 = 50.","Số lớn: (1 000 + 50) : 2 = 525.","Số bé: 1 000 − 525 = 475."));
mkB("th3",1,"Một phép cộng hai số có tổng là 136. Nếu giữ nguyên số hạng thứ nhất và gấp số hạng thứ hai lên 2 lần thì được tổng mới là 188. Số hạng thứ nhất là:",null,"84",B3("Tổng tăng thêm đúng bằng số hạng thứ hai: 188 − 136 = 52.","Vậy số hạng thứ hai là 52.","Số hạng thứ nhất: 136 − 52 = 84."));
mkB("th3",2,"Năm nay tổng số tuổi của ông và cháu là 80 tuổi. Biết ông hơn cháu 62 tuổi. Hỏi khi cháu 15 tuổi thì ông bao nhiêu tuổi?",null,"77",B3("Tuổi cháu năm nay: (80 − 62) : 2 = 9 tuổi.","Hiệu số tuổi không đổi: ông luôn hơn cháu 62 tuổi.","Khi cháu 15 tuổi, ông: 15 + 62 = 77 tuổi."));

/* ===== NGÂN HÀNG ĐỀ CỐ ĐỊNH (câu viết sẵn + câu bài khó, sinh một lần bằng seed cố định) ===== */
const BANK=(()=>{rnd=seeded(20261215);const out=[],seen=new Set();
  B.concat(genQs(null,[1,2,3,4],12)).forEach(q=>{if(seen.has(q.q))return;seen.add(q.q);
    /* viết số có từ 5 chữ số trở lên theo từng lớp; bỏ đoạn lặp kiểu "7/18 = 7/18" */
    if(!q.kind&&!q.q.includes("<svg"))q.q=q.q.replace(/\d{5,}/g,fmt);
    q.exp=String(q.exp).replace(/(\d+\/\d+) = \1(?!\d)/g,"$1");if(!q.kind)q.exp=q.exp.replace(/\d{5,}/g,fmt);
    out.push(q)});
  rnd=Math.random;return out})();
