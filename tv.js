/* ===== TIẾNG VIỆT 4 =====
   Ngân hàng luyện từ và câu, chính tả, từ vựng, tập làm văn. Câu hỏi soạn riêng cho app, theo chủ điểm từng tuần của
   chương trình Kết nối tri thức. Bài đọc hiểu nằm ở tv-doc.js. */
const TVT={
 v_dh:{n:"Đọc hiểu",i:"📖",c:"#0d9488"},
 v_dt:{n:"Danh từ (chung, riêng)",i:"🏷️",c:"#2563eb"},
 v_tcq:{n:"Viết hoa tên cơ quan, tổ chức",i:"🏛️",c:"#7c3aed"},
 v_dgt:{n:"Động từ",i:"🏃",c:"#dc2626"},
 v_tt:{n:"Tính từ",i:"🎨",c:"#db2777"},
 v_tl:{n:"Ôn danh từ, động từ, tính từ",i:"🧺",c:"#4f46e5"},
 v_nh:{n:"Biện pháp nhân hoá",i:"🌞",c:"#ea580c"},
 v_cau:{n:"Câu và kiểu câu",i:"💬",c:"#0891b2"},
 v_cv:{n:"Chủ ngữ, vị ngữ",i:"🔗",c:"#16a34a"},
 v_tn:{n:"Trạng ngữ",i:"🕰️",c:"#ca8a04"},
 v_dc:{n:"Dấu câu",i:"✒️",c:"#9333ea"},
 v_gl:{n:"Từ ghép, từ láy",i:"🧩",c:"#e11d48"},
 v_tv:{n:"Từ vựng, lựa chọn từ ngữ",i:"📚",c:"#0284c7"},
 v_tn2:{n:"Thành ngữ, tục ngữ",i:"🎋",c:"#65a30d"},
 v_td:{n:"Dùng từ điển",i:"🔎",c:"#475569"},
 v_ct:{n:"Chính tả",i:"✏️",c:"#b45309"},
 v_vt:{n:"Kĩ năng tập làm văn",i:"📝",c:"#be123c"}};
/* Sổ tay kiến thức: tóm tắt ngắn, hiện ở mục Sổ tay và dưới lời giải câu sai */
const TVTIP={
 v_dh:"Đọc cả bài một lượt, sau đó đọc câu hỏi rồi quay lại tìm đúng câu văn chứa câu trả lời. Câu hỏi về ý nghĩa: đọc kĩ đoạn cuối.",
 v_dt:"Danh từ là từ chỉ sự vật: người, vật, hiện tượng tự nhiên, thời gian… Danh từ chung là tên gọi chung của một loại sự vật. Danh từ riêng là tên của một sự vật cụ thể và luôn viết hoa.",
 v_tcq:"Tên cơ quan, tổ chức: viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên. Ví dụ: Trường | Tiểu học | Kim Đồng.",
 v_dgt:"Động từ là từ chỉ hoạt động (chạy, viết, hót…) hoặc trạng thái (vui, buồn, ngủ, yêu, nghĩ…) của sự vật. Thử thêm \"đang, đã, hãy\" vào trước từ để kiểm tra.",
 v_tt:"Tính từ là từ chỉ đặc điểm của sự vật, hoạt động, trạng thái: màu sắc, hình dáng, kích thước, âm thanh, hương vị, tính chất… Thử thêm \"rất\" vào trước hoặc \"lắm\" vào sau để kiểm tra.",
 v_tl:"Danh từ trả lời Ai? Cái gì? Động từ trả lời Làm gì? Tính từ trả lời Như thế nào? Đặt từ vào câu rồi mới xác định từ loại.",
 v_nh:"Ba cách nhân hoá: (1) gọi vật bằng từ gọi người: bác, chị, cô…; (2) tả vật bằng từ tả hoạt động, đặc điểm của người; (3) trò chuyện, xưng hô với vật như với người.",
 v_cau:"Câu là tập hợp từ thường diễn đạt một ý trọn vẹn. Các từ trong câu được sắp xếp theo trật tự hợp lí. Chữ cái đầu câu viết hoa, cuối câu có dấu kết thúc.",
 v_cv:"Chủ ngữ nêu người, vật, sự việc được nói đến, trả lời Ai? Cái gì? Con gì? Vị ngữ nêu hoạt động, trạng thái, đặc điểm hoặc giới thiệu, trả lời Làm gì? Thế nào? Là ai (là gì)?",
 v_tn:"Trạng ngữ là thành phần phụ, bổ sung ý về thời gian (Khi nào?), nơi chốn (Ở đâu?), nguyên nhân (Vì sao?), mục đích (Để làm gì?), phương tiện (Bằng gì? Với gì?). Thường đứng đầu câu, ngăn cách bằng dấu phẩy.",
 v_dc:"Gạch ngang: đánh dấu lời nói nhân vật, các ý liệt kê, nối các từ trong liên danh, đánh dấu phần chú thích. Ngoặc kép: dẫn lời nói trực tiếp, đánh dấu tên tác phẩm, tài liệu. Ngoặc đơn: đánh dấu phần chú thích.",
 v_gl:"Từ ghép: ghép các tiếng có nghĩa với nhau (cây cỏ, xe đạp). Từ láy: các tiếng lặp lại âm đầu, vần hoặc cả tiếng (long lanh, lao xao, xanh xanh). Nếu cả hai tiếng đều có nghĩa và nghĩa liên quan nhau thì là từ ghép, dù âm đầu giống nhau.",
 v_tv:"Đặt từ vào câu, đọc cả câu xem nghĩa có hợp với sự vật, hoàn cảnh không. Từ đồng nghĩa vẫn có thể khác nhau về sắc thái.",
 v_tn2:"Hiểu nghĩa cả câu chứ không hiểu từng tiếng. Khi học một câu, em nhớ luôn một tình huống dùng câu đó.",
 v_td:"Từ điển xếp từ theo bảng chữ cái: a, ă, â, b, c, d, đ, e, ê, g, h, i, k, l, m, n, o, ô, ơ, p, q, r, s, t, u, ư, v, x, y. Chữ đầu giống nhau thì so tiếp chữ thứ hai.",
 v_ct:"Đọc chậm từng tiếng, chú ý l/n, s/x, tr/ch, r/d/gi và dấu hỏi, dấu ngã. Từ nào hay sai, em chép lại vào sổ tay.",
 v_vt:"Bài văn đủ ba phần: mở bài, thân bài, kết bài. Lập dàn ý trước khi viết, viết xong đọc lại để sửa lỗi dùng từ, đặt câu, chính tả."};

/* ---------- Từ theo từ loại ---------- */
const TU={
 dt:{"người":"bác sĩ,cô giáo,nông dân,học sinh,thợ mộc,bộ đội,ca sĩ,ông bà,thuỷ thủ,kĩ sư","vật":"quyển sách,cái bàn,con mèo,ngôi nhà,chiếc thuyền,cây bưởi,dòng sông,bông hoa,cánh diều,chiếc nón","hiện tượng tự nhiên":"cơn mưa,ánh nắng,cơn gió,cơn bão,tiếng sấm,tia chớp,sương mù,lũ lụt,động đất,cầu vồng","thời gian":"buổi sáng,hôm nay,mùa xuân,tháng Hai,giờ,tuần lễ,năm học,ban đêm,ngày mai,thế kỉ"},
 dgt:{"hoạt động":"chạy,viết,hát,nấu,trồng,bơi,nhảy,vẽ,quét,đọc,gieo,khâu,trèo","trạng thái":"ngủ,nhớ,thương,lo lắng,hi vọng,ghét,yêu,sợ,kính trọng,mong"},
 tt:{"màu sắc":"xanh biếc,đỏ rực,vàng ươm,trắng tinh,tím ngắt,đen láy","hình dáng, kích thước":"tròn xoe,cao,mập mạp,nhỏ xíu,dài,vuông vức,mảnh mai","âm thanh":"ồn ào,êm dịu,vang dội,trong trẻo,rì rào,ầm ĩ","hương vị":"thơm ngát,ngọt lịm,chua,cay,đắng,mặn","tính cách, phẩm chất":"dũng cảm,hiền lành,chăm chỉ,thật thà,kiên trì,rụt rè"}};
const LOAI={dt:"danh từ",dgt:"động từ",tt:"tính từ"},NHOM={dt:"chỉ",dgt:"chỉ",tt:"chỉ"};
const ls=s=>s.split(",");
const allTu=k=>Object.values(TU[k]).flatMap(ls);
/* Câu đã tách từ: D danh từ, V động từ, T tính từ, x từ khác. Dấu _ nối các tiếng của một từ */
const CTU=[
"Mặt_trời/D toả/V ánh_nắng/D rực_rỡ/T .","Đàn_trâu/D gặm/V cỏ/D trên/x cánh_đồng/D .","Gió/D thổi/V nhẹ/T qua/x vườn_cây/D .",
"Học_sinh/D đọc/V sách/D trong/x thư_viện/D .","Bà/D kể/V chuyện/D cho/x cháu/D .","Dòng_sông/D trong_xanh/T uốn/V quanh/x làng/D .",
"Mẹ/D nấu/V nồi/D cháo/D thơm/T .","Bầu_trời/D cao/T và/x trong_xanh/T .","Nông_dân/D gặt/V lúa/D vàng/T .",
"Ong/D hút/V mật/D từ/x hoa/D .","Bố/D sửa/V xe_đạp/D cũ/T .","Bạn/D Lan/D vẽ/V bức_tranh/D đẹp/T .",
"Mưa/D rơi/V trên/x mái_nhà/D .","Thuyền/D lướt/V nhanh/T trên/x mặt_hồ/D phẳng_lặng/T .","Trẻ_em/D thả/V diều/D trên/x đê/D .",
"Ông/D trồng/V rau/D xanh_tốt/T .","Trăng/D sáng/T như/x gương/D .","Chim_non/D tập/V bay/V .",
"Cô_giáo/D khen/V bài_văn/D hay/T .","Ngọn_núi/D cao/T sừng_sững/T giữa/x mây/D .","Bác_sĩ/D khám/V bệnh/D rất/x cẩn_thận/T .",
"Hoa_phượng/D nở/V đỏ_rực/T .","Bé/D ôm/V gấu_bông/D và/x ngủ/V .","Tiếng_hát/D trong_trẻo/T vang/V khắp/x sân_trường/D .",
"Thợ_xây/D dựng/V những/x ngôi_nhà/D vững_chãi/T .","Mèo/D rình/V chuột/D trong/x bếp/D .","Sóng/D vỗ/V vào/x bờ_cát/D trắng/T ."]
 .map(s=>s.split(" ").map(w=>{const[a,b]=w.split("/");return{w:a.replace(/_/g," "),l:b||"."}}));
const cauTu=c=>c.map(t=>t.w).join(" ").replace(" .",".");

/* ---------- Danh từ riêng, tên cơ quan ---------- */
const RIENG="Hà Nội,Kim Đồng,Hồ Gươm,Trần Hưng Đạo,Sông Hồng,Đà Lạt,Phan Xi Păng,Hoàng Sa,Nguyễn Hiền,Việt Nam,Cần Thơ,Hai Bà Trưng";
const CHUNG="thành phố,anh hùng,hồ nước,vị tướng,dòng sông,cao nguyên,ngọn núi,quần đảo,học trò,đất nước,cánh đồng,ngôi trường";
const COQUAN=["Trường|Tiểu học|Lê Quý Đôn","Trường|Trung học cơ sở|Chu Văn An","Trường|Mầm non|Hoa Mai","Bệnh viện|Nhi|Trung ương","Bộ|Giáo dục và Đào tạo","Nhà xuất bản|Kim Đồng","Công ty|Cổ phần|Ánh Dương","Bảo tàng|Lịch sử|Quốc gia","Đài|Truyền hình|Việt Nam","Hội|Chữ thập đỏ|Việt Nam","Nhà hát|Múa rối|Thăng Long","Thư viện|Quốc gia|Việt Nam","Bệnh viện|Bạch Mai","Viện|Khoa học|Giáo dục|Việt Nam","Trường|Đại học|Sư phạm|Hà Nội","Cung|Văn hoá|Thiếu nhi"];
const lo=s=>s[0].toLowerCase()+s.slice(1),capAll=s=>s.split(" ").map(w=>w=="và"?w:w[0].toUpperCase()+w.slice(1)).join(" ");
const viet=p=>p.join(" ");

/* ---------- Câu phân tích: loại trạng ngữ ~ trạng ngữ | chủ ngữ | vị ngữ ---------- */
const TNL={tg:["thời gian","Khi nào?"],nc:["nơi chốn","Ở đâu?"],nn:["nguyên nhân","Vì sao?"],md:["mục đích","Để làm gì?"],pt:["phương tiện","Bằng cái gì? Với cái gì?"]};
const CAU=`tg~Sáng sớm|đàn chim sẻ|hót ríu rít trên cành bưởi
tg~Mùa thu năm ngoái|gia đình em|về thăm quê ngoại
tg~Khi tiếng trống vang lên|học sinh|ùa ra sân chơi
tg~Đêm khuya|mẹ|vẫn ngồi khâu áo cho em
tg~Từ mờ sáng|các bác nông dân|đã ra đồng gặt lúa
tg~Mỗi buổi chiều|ông nội|tưới nước cho vườn hoa
tg~Tuần trước|lớp chúng em|trồng hai cây phượng
nc~Trên cành cao|chú sóc nâu|chuyền thoăn thoắt
nc~Ngoài khơi xa|những con thuyền|đang giăng lưới
nc~Trong thư viện|các bạn nhỏ|say sưa đọc sách
nc~Dưới gốc đa đầu làng|các cụ già|ngồi hóng mát
nc~Giữa hồ|những bông sen hồng|toả hương thơm ngát
nc~Bên kia sông|bãi ngô|xanh mướt một màu
nc~Ở góc sân|đàn gà con|chạy lích chích quanh mẹ
nn~Vì trời mưa to|trận bóng đá|phải hoãn lại
nn~Nhờ chăm chỉ luyện tập|bạn Hà|đã đạt giải Nhất
nn~Do thiếu nước|những luống rau|héo rũ
nn~Tại ngủ dậy muộn|Nam|bị lỡ chuyến xe
nn~Nhờ sự giúp đỡ của bạn bè|Lan|tiến bộ rất nhanh
nn~Vì lo lắng cho con|mẹ|thức trắng cả đêm
md~Để có sức khoẻ tốt|bố em|tập thể dục mỗi sáng
md~Để bảo vệ môi trường|cả trường|cùng nhặt rác trên bãi biển
md~Vì một tương lai xanh|chúng em|trồng thêm nhiều cây
md~Để không bị muộn học|Tú|đi ngủ sớm
md~Nhằm giúp đỡ đồng bào vùng lũ|nhà trường|tổ chức quyên góp sách vở
pt~Bằng đôi tay khéo léo|bà|đan những chiếc giỏ tre
pt~Với chiếc kính lúp nhỏ|Minh|quan sát đàn kiến
pt~Bằng giọng kể ấm áp|cô giáo|đưa chúng em vào thế giới cổ tích
pt~Với vài mẩu gỗ vụn|ông|làm cho em chiếc ô tô đồ chơi
pt~Bằng chiếc xe đạp cũ|chú Tư|chở thư đến khắp bản làng
~|Mặt hồ|phẳng lặng như gương
~|Những đám mây trắng|bồng bềnh trôi trên bầu trời
~|Chị Hoa|là vận động viên bơi lội
~|Chiếc áo mới của em|rất vừa vặn
~|Con đường làng|uốn lượn quanh cánh đồng
~|Tiếng sáo diều|ngân nga trong gió
~|Bác Hùng|là người thợ điện giỏi nhất xóm
~|Đôi mắt của bé|tròn xoe và đen láy
~|Hà Nội|là thủ đô của nước ta
~|Các chú công nhân|đang xây cây cầu mới
~|Quyển sách này|kể về những loài chim quý
~|Hương hoa bưởi|thơm ngát cả khu vườn`.split("\n").map(l=>{const[a,b]=l.split("~"),[t,c,v]=b.split("|");return{k:a,t,c,v,s:(t?t+", ":"")+c+" "+v+"."}});
const hoa=s=>s[0].toUpperCase()+s.slice(1);

/* ---------- Nhân hoá: [câu có nhân hoá, sự vật, cách (1 gọi, 2 tả, 3 trò chuyện)] ---------- */
const NHOA=[["Bác mặt trời thức dậy sau dãy núi.","mặt trời",1],["Chị gió mang hương lúa đi khắp làng.","gió",1],["Cô mây trắng rong chơi trên bầu trời.","mây",1],["Ông sấm đi qua, để lại tiếng ầm ì.","sấm",1],
["Hàng tre thì thầm trò chuyện suốt trưa hè.","hàng tre",2],["Những bông hoa mỉm cười đón nắng.","bông hoa",2],["Cây đa già trầm ngâm nhìn dòng sông.","cây đa",2],["Dòng suối vừa đi vừa hát.","dòng suối",2],["Luống rau vui sướng tắm mình trong mưa.","luống rau",2],["Chiếc bàn học buồn bã vì bị bỏ quên.","bàn học",2],
["Trâu ơi, ta bảo trâu này!","trâu",3],["Trăng ơi, trăng từ đâu đến?","trăng",3],["Mưa ơi, đừng rơi nữa nhé, mẹ tớ chưa về!","mưa",3],["Bàng ơi, cậu có lạnh không?","cây bàng",3]];
const KNH=["Mặt trời mọc ở phía đông.","Cây bưởi có rất nhiều quả.","Con đường làng dài gần hai cây số.","Bầu trời hôm nay nhiều mây.","Dòng sông chảy qua ba tỉnh.","Bông hoa có năm cánh màu trắng.","Chiếc lá bàng to bằng bàn tay.","Hồ nước rộng và sâu."];
const CNH=["","Gọi sự vật bằng từ ngữ dùng để gọi người","Dùng từ chỉ hoạt động, đặc điểm của người để tả sự vật","Trò chuyện, xưng hô với sự vật như với người"];

/* ---------- Dấu câu: [câu, dấu, tác dụng] ---------- */
const TD_={gl:"Đánh dấu lời nói trực tiếp của nhân vật",lk:"Đánh dấu các ý trong một đoạn liệt kê",ld:"Nối các từ ngữ trong một liên danh",ct:"Đánh dấu phần chú thích, giải thích",tp:"Đánh dấu tên tác phẩm, tài liệu",db:"Đánh dấu từ ngữ được dùng với ý nghĩa đặc biệt",gt:"Báo hiệu phần giải thích, liệt kê đứng sau"};
const DAU=[
["Bà hỏi:<br>– Cháu đã ăn cơm chưa?","gạch ngang","gl"],["Thấy tôi, bác bảo vệ cười:<br>– Hôm nay cháu đến sớm thế!","gạch ngang","gl"],
["Khi đi bơi, em cần nhớ:<br>– Khởi động kĩ.<br>– Mặc áo phao.<br>– Có người lớn đi cùng.","gạch ngang","lk"],["Đồ dùng cần mang:<br>– Bút chì.<br>– Thước kẻ.<br>– Giấy màu.","gạch ngang","lk"],
["Chuyến tàu Hà Nội – Vinh khởi hành lúc 6 giờ.","gạch ngang","ld"],["Đường bay Huế – Đà Lạt vừa được mở lại.","gạch ngang","ld"],["Trận đấu Việt Nam – Thái Lan rất hấp dẫn.","gạch ngang","ld"],
["Anh Khoa – đội trưởng đội bóng – ghi bàn đầu tiên.","gạch ngang","ct"],["Hồ Ba Bể – hồ nước ngọt nổi tiếng – nằm ở vùng núi phía Bắc.","gạch ngang","ct"],
["Mẹ dặn: \"Con nhớ khoá cửa cẩn thận nhé!\".","ngoặc kép","gl"],["Cậu bé reo lên: \"A, cầu vồng kìa!\".","ngoặc kép","gl"],["Thầy khẽ nói: \"Các em làm tốt lắm!\".","ngoặc kép","gl"],
["Em rất thích truyện \"Dế Mèn phiêu lưu kí\".","ngoặc kép","tp"],["Cả lớp hát bài \"Lớp chúng ta đoàn kết\".","ngoặc kép","tp"],["Bức tranh \"Đám cưới chuột\" có màu sắc tươi vui.","ngoặc kép","tp"],
["Chú mèo nhà tôi là một \"dũng sĩ\" diệt chuột.","ngoặc kép","db"],["Mỗi tổ ong là một \"toà lâu đài\" tí hon.","ngoặc kép","db"],
["Phan-xi-păng (3 143 mét) là đỉnh núi cao nhất nước ta.","ngoặc đơn","ct"],["Bạn Hạnh (lớp 4B) đạt giải Nhất cuộc thi kể chuyện.","ngoặc đơn","ct"],["Sầu riêng (loại quả đặc sản miền Nam) có mùi thơm đậm.","ngoặc đơn","ct"],["Vịnh Hạ Long (Quảng Ninh) có hàng nghìn hòn đảo.","ngoặc đơn","ct"],
["Vườn nhà em có đủ loại quả: xoài, mít, ổi, na.","hai chấm","gt"],["Hôm nay trời rất đẹp: nắng nhẹ, gió mát, mây trắng.","hai chấm","gt"]];
/* [câu thiếu dấu ở chỗ □, dấu đúng] */
const DIEN=[["Bạn đã làm xong bài tập chưa□","?"],["Ôi, bông hoa này đẹp quá□","!"],["Hôm nay, lớp em học bài mới□","."],["Bạn tên là gì□","?"],["Hãy giữ trật tự trong thư viện□","!"],["Chiều qua□ em sang nhà bà ngoại.",","],["Trong giỏ có cam□ quýt, bưởi và táo.",","],["Bố bảo□ \"Con giỏi lắm!\".",":"],["Mẹ mua ba thứ□ gạo, muối và đường.",":"],["Đàn bò đang gặm cỏ trên đồi□","."],["Vì sao bầu trời có màu xanh□","?"],["Để đạt kết quả tốt□ em chăm chỉ ôn bài.",","]];
const TENDAU={"?":"Dấu chấm hỏi","!":"Dấu chấm than",".":"Dấu chấm",",":"Dấu phẩy",":":"Dấu hai chấm"};

/* ---------- Kiểu câu ---------- */
const KIEU={"Câu kể":"Đàn cò trắng bay về tổ.;Bố em là công nhân.;Chiếc cặp này rất bền.;Hôm qua, trời mưa to.","Câu hỏi":"Bạn có thích đọc sách không?;Mấy giờ thì tàu chạy?;Ai đã trồng cây khế này?;Vì sao em đến muộn?","Câu khiến":"Em hãy đóng cửa sổ lại!;Đừng hái hoa trong công viên!;Các bạn trật tự nào!;Cho mình mượn cây bút nhé!","Câu cảm":"Ôi, cảnh biển đẹp quá!;Chao ôi, em bé dễ thương làm sao!;A, mẹ đã về!;Bạn Nam chạy nhanh thật!"};
const KYDO={"Câu kể":"dùng để kể, tả, giới thiệu, nêu ý kiến; cuối câu có dấu chấm","Câu hỏi":"dùng để hỏi điều chưa biết; cuối câu có dấu chấm hỏi","Câu khiến":"dùng để nêu yêu cầu, đề nghị, mong muốn","Câu cảm":"dùng để bộc lộ cảm xúc"};

/* ---------- Từ ghép, từ láy ---------- */
const GHEP="cây cỏ,xe đạp,bút chì,nhà cửa,quần áo,học hành,sách vở,núi non,bàn ghế,yêu thương,đất nước,hoa hồng,tươi tốt,mong ngóng,nhỏ nhẹ,phương hướng,bờ bãi,đi đứng";
const LAY="long lanh,lấp lánh,rì rào,xôn xao,chăm chỉ,mênh mông,thoang thoảng,lung linh,khấp khểnh,xinh xắn,chậm chạp,ngoan ngoãn,lao xao,bồng bềnh,rực rỡ,nhanh nhẹn,xanh xanh,tim tím";
const GPL="xe đạp,bút chì,hoa hồng,cá chép,áo mưa,bánh mì,nhà bếp,máy bay,dưa hấu,gà trống",GTH="quần áo,sách vở,nhà cửa,bàn ghế,cây cỏ,ruộng vườn,ăn uống,mua bán,xe cộ,ông bà";

/* ---------- Đồng nghĩa, trái nghĩa, chọn từ ---------- */
const DN=[["chăm chỉ","siêng năng"],["dũng cảm","gan dạ"],["to lớn","khổng lồ"],["đẹp đẽ","xinh đẹp"],["trẻ em","nhi đồng"],["đất nước","Tổ quốc"],["giúp đỡ","hỗ trợ"],["yên tĩnh","tĩnh lặng"],["vui vẻ","phấn khởi"],["thông minh","sáng dạ"],["bao la","mênh mông"],["hiền lành","hiền hậu"],["hi vọng","mong đợi"],["bắt đầu","khởi đầu"]];
const TN_=[["chăm chỉ","lười biếng"],["dũng cảm","hèn nhát"],["đoàn kết","chia rẽ"],["thật thà","dối trá"],["khiêm tốn","kiêu căng"],["rộng rãi","chật hẹp"],["ồn ào","yên tĩnh"],["cẩn thận","cẩu thả"],["hoà bình","chiến tranh"],["thành công","thất bại"],["nhanh nhẹn","chậm chạp"],["ấm áp","lạnh lẽo"],["bình minh","hoàng hôn"],["tiết kiệm","lãng phí"]];
/* [câu có chỗ trống ..., đúng, sai, sai, sai] */
const CHON=[["Mặt hồ ... như một tấm gương khổng lồ.","phẳng lặng","gồ ghề","ồn ào","sắc nhọn"],["Đàn ong ... đi tìm mật từ sáng sớm.","chăm chỉ","lười nhác","kiêu căng","buồn ngủ"],["Bạn Hải ... nhận lỗi trước cả lớp.","dũng cảm","gian dối","hèn nhát","lạnh lùng"],["Tiếng suối chảy ... trong rừng vắng.","róc rách","ầm ĩ","khúc khích","lạch bạch"],["Ngôi chùa cổ ... giữa rừng thông.","trầm mặc","nhốn nháo","tất bật","sôi nổi"],["Những vì sao ... trên bầu trời đêm.","lấp lánh","lộp độp","thoăn thoắt","lom khom"],["Chú bộ đội đứng gác với dáng vẻ ... .","hiên ngang","rụt rè","uể oải","co ro"],["Bà cụ có mái tóc ... như cước.","bạc trắng","đen nhánh","vàng hoe","đỏ rực"],["Mùi hoa nhài ... trong đêm.","thoang thoảng","chói chang","rì rào","lóng lánh"],["Các y bác sĩ ... cứu chữa người bệnh.","tận tình","thờ ơ","hờ hững","vội vã bỏ mặc"],["Em bé bước những bước ... đầu tiên.","chập chững","oai vệ","hùng dũng","vững chãi"],["Trước giờ thi, em thấy ... trong lòng.","hồi hộp","mênh mông","rực rỡ","xanh ngắt"],["Người dân vùng cao rất ... , luôn mời khách ở lại dùng cơm.","hiếu khách","hiếu thắng","hiếu động","hiếu kì"],["Nhân dân ta có truyền thống ... chống giặc ngoại xâm.","kiên cường","kiên cố","kiêng nể","kiêu kì"]];
/* từ khác nhóm: [từ lạc, ba từ cùng nhóm, lí do] */
const LAC=[["chăm chỉ","chạy, nhảy, bơi","\"chăm chỉ\" là tính từ, các từ còn lại là động từ"],["quyển vở","xanh, đỏ, vàng","\"quyển vở\" là danh từ, các từ còn lại là tính từ"],["thầy giáo","mưa, gió, bão","\"thầy giáo\" chỉ người, các từ còn lại chỉ hiện tượng tự nhiên"],["ngọt ngào","viết, đọc, nghe","\"ngọt ngào\" là tính từ, các từ còn lại là động từ"],["nấu nướng","cao, thấp, dài","\"nấu nướng\" là động từ, các từ còn lại là tính từ"],["Đà Nẵng","thành phố, dòng sông, ngọn núi","\"Đà Nẵng\" là danh từ riêng, các từ còn lại là danh từ chung"],["nhà cửa","long lanh, lấp lánh, lung linh","\"nhà cửa\" là từ ghép, các từ còn lại là từ láy"],["dũng cảm","nhát gan, hèn nhát, yếu hèn","\"dũng cảm\" trái nghĩa với các từ còn lại"],["Tổ quốc","trường học, sân chơi, lớp học","\"Tổ quốc\" chỉ đất nước, các từ còn lại chỉ nơi học tập, vui chơi ở trường"]];

/* ---------- Thành ngữ, tục ngữ: [vế đầu, từ thiếu, vế sau, nghĩa, nhiễu] ---------- */
const TNGU=[["Thương người như thể thương","thân","","Yêu thương người khác như yêu chính bản thân mình","bạn,mình,nhà"],["Lá lành đùm lá","rách","","Người đủ đầy giúp đỡ người khó khăn","xanh,vàng,khô"],["Uống nước nhớ","nguồn","","Biết ơn những người đã đem lại điều tốt đẹp cho mình","sông,giếng,suối"],["Có công mài sắt, có ngày nên","kim","","Kiên trì, nhẫn nại thì sẽ thành công","dao,đinh,vàng"],["Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi","cao","","Đoàn kết tạo nên sức mạnh","to,xanh,xa"],["Ăn quả nhớ kẻ trồng","cây","","Hưởng thành quả phải nhớ ơn người làm ra","hoa,rau,vườn"],["Đói cho sạch, rách cho","thơm","","Dù khó khăn vẫn giữ phẩm chất trong sạch","đẹp,lành,mới"],["Gần mực thì đen, gần đèn thì","sáng","","Môi trường và bạn bè ảnh hưởng đến con người","tối,nóng,trắng"],["Tốt gỗ hơn tốt nước","sơn","","Phẩm chất bên trong quý hơn vẻ đẹp bên ngoài","da,men,màu"],["Đi một ngày đàng, học một sàng","khôn","","Đi nhiều nơi giúp mở rộng hiểu biết","gạo,chữ,hay"],["Chớ thấy sóng cả mà ngã tay","chèo","","Đừng nản lòng trước khó khăn","lái,bơi,buồm"],["Không thầy đố mày làm","nên","","Đề cao vai trò và công ơn của người thầy","xong,được,giỏi"],["Môi hở răng","lạnh","","Người thân, hàng xóm gắn bó, ảnh hưởng lẫn nhau","đau,ấm,trắng"],["Ở hiền gặp","lành","","Sống tốt sẽ gặp điều tốt","may,vui,phúc"],["Thẳng như ruột","ngựa","","Tính tình ngay thẳng, nghĩ gì nói nấy","trâu,mèo,bò"],["Học thầy không tày học","bạn","","Học hỏi bạn bè cũng rất quan trọng","sách,nhà,hỏi"],["Máu chảy ruột","mềm","","Người ruột thịt đau xót khi người thân gặp nạn","đau,rối,xót"],["Muôn người như","một","","Mọi người đồng lòng, đoàn kết","nhau,ai,không"]];

/* ---------- Chính tả: [đúng, sai...] ---------- */
const CTA=`nói năng/lói năng;lung linh/nung ninh;long lanh/nong nanh;no nê/lo lê;lo lắng/no nắng;nương rẫy/lương rẫy;làng xóm/nàng xóm;leo núi/neo lúi;nắng nôi/lắng lôi;năng nổ/lăng lổ;xinh xắn/sinh sắn;sáng sủa/xáng xủa;sạch sẽ/xạch xẽ;xuất sắc/suất xắc;xôn xao/sôn sao;sừng sững/xừng xững;xanh xao/sanh sao;sản xuất/xản suất;sâu sắc/xâu xắc;xứ sở/sứ xở;trong trẻo/chong chẻo;chăm chỉ/trăm trỉ;trồng trọt/chồng chọt;chải chuốt/trải truốt;chong chóng/trong tróng;trập trùng/chập chùng;che chở/tre trở;trân trọng/chân chọng;tròn trịa/chòn chịa;câu chuyện/câu truyện;rực rỡ/dực dỡ;dịu dàng/rịu ràng;giản dị/dản dị;rung rinh/dung dinh;giữ gìn/dữ gìn;dòng sông/ròng sông;dạy dỗ/giạy giỗ;giục giã/dục dã;rộn ràng/dộn dàng;mạnh mẽ/mạnh mẻ;vui vẻ/vui vẽ;nghỉ ngơi/nghĩ ngơi;suy nghĩ/suy nghỉ;sửa chữa/sữa chửa;kĩ lưỡng/kỉ lưởng;bảo vệ/bão vệ;cơn bão/cơn bảo;dũng cảm/dủng cãm;khoẻ mạnh/khoẽ mạnh;lễ phép/lể phép;nghi ngờ/ngi ngờ;ghế gỗ/gế gỗ;nghe ngóng/nge nghóng;kiên trì/ciên trì;quanh co/cuanh co`.split(";").map(x=>x.split("/"));
const VAN=[["Bà em có mái tóc bạc ...ắng.","tr","ch"],["Con thuyền ...ôi trên sông.","tr","ch"],["Mẹ mua cho em đôi ...ày mới.","gi","d"],["Cô giáo ...ảng bài rất hay.","gi","d"],["Chú chim ...ẻ đậu trên mái nhà.","s","x"],["Buổi ...áng, em dậy sớm.","s","x"],["Mùa ...uân, hoa đào nở.","x","s"],["Bầu trời ...ắng xanh cao vời vợi.","n","l"],["Chiếc ...á vàng rơi nhẹ.","l","n"],["Quả ...a chín thơm lừng.","n","l"],["Em xếp ...ách vào cặp.","s","x"]];

/* ---------- Câu soạn sẵn: khoá chủ đề → [câu hỏi, đúng, sai, sai, sai, giải thích] ---------- */
const TVB={
v_dt:[["Danh từ là gì?","Từ chỉ sự vật (người, vật, hiện tượng tự nhiên, thời gian…)","Từ chỉ hoạt động, trạng thái","Từ chỉ đặc điểm, tính chất","Từ dùng để nối các câu","Đây là định nghĩa danh từ."],["Danh từ riêng khác danh từ chung ở điểm nào?","Danh từ riêng gọi tên một sự vật cụ thể và phải viết hoa","Danh từ riêng chỉ hoạt động","Danh từ riêng luôn có hai tiếng","Danh từ riêng chỉ đứng cuối câu","Ví dụ: sông (chung) – Cửu Long (riêng)."],["Câu nào viết đúng danh từ riêng?","Hè này, em đi Đà Nẵng cùng bạn Mai.","Hè này, em đi đà nẵng cùng bạn Mai.","Hè này, em đi Đà nẵng cùng bạn mai.","Hè này, em đi Đà Nẵng cùng Bạn mai.","Đà Nẵng và Mai là tên riêng, viết hoa các chữ cái đầu mỗi tiếng."],["Từ \"niềm vui\" trong câu \"Niềm vui lan toả khắp lớp học.\" thuộc từ loại nào?","Danh từ","Động từ","Tính từ","Không xác định được","\"vui\" chỉ trạng thái, nhưng thêm \"niềm\" ở trước thì thành danh từ."]],
v_dgt:[["Động từ là gì?","Từ chỉ hoạt động, trạng thái của sự vật","Từ chỉ tên người","Từ chỉ màu sắc","Từ chỉ số lượng","Đây là định nghĩa động từ."],["Trong câu \"Bé đang tưới cây.\", từ nào giúp em nhận ra \"tưới\" là động từ?","đang","bé","cây","dấu chấm","Các từ đang, đã, sẽ, hãy, đừng thường đứng trước động từ."],["Từ nào điền được vào chỗ trống: \"Trên sân, các bạn đang ... dây.\"?","nhảy","đẹp","cao","sân","Sau \"đang\" cần một động từ."],["Câu nào có hai động từ?","Mẹ rửa rau rồi nấu canh.","Bầu trời rất cao.","Chiếc áo màu đỏ.","Đây là quyển sách mới.","\"rửa\" và \"nấu\" là hai động từ."]],
v_tt:[["Tính từ là gì?","Từ chỉ đặc điểm của sự vật, hoạt động, trạng thái…","Từ chỉ tên riêng","Từ chỉ hoạt động","Từ dùng để hỏi","Đây là định nghĩa tính từ."],["Cách nào làm tăng mức độ của tính từ \"trắng\"?","Thêm từ: rất trắng, trắng quá, trắng tinh","Đổi thành: trắng ơi","Thêm từ: đang trắng cây","Viết hoa: Trắng","Có thể thêm rất, quá, lắm hoặc tạo từ mới như trắng tinh, trắng muốt."],["Từ nào chỉ mức độ cao nhất?","đỏ rực","đo đỏ","hơi đỏ","đỏ","\"đo đỏ\", \"hơi đỏ\" chỉ mức độ nhẹ; \"đỏ rực\" chỉ mức độ mạnh."],["Trong câu \"Chú thỏ chạy rất nhanh.\", tính từ \"nhanh\" chỉ đặc điểm của gì?","Hoạt động chạy","Con thỏ có màu gì","Nơi thỏ ở","Thời gian","Tính từ có thể chỉ đặc điểm của hoạt động."]],
v_tl:[["Từ \"thật thà\" trong câu \"Bạn Loan rất thật thà.\" là loại từ gì?","Tính từ","Danh từ","Động từ","Danh từ riêng","\"thật thà\" chỉ tính cách, kết hợp được với \"rất\"."],["Trong câu \"Những suy nghĩ của em rất hay.\", từ \"suy nghĩ\" là loại từ gì?","Danh từ","Động từ","Tính từ","Trạng ngữ","Có \"những\" đứng trước nên ở đây là danh từ."],["Trong câu \"Em suy nghĩ rất lâu.\", từ \"suy nghĩ\" là loại từ gì?","Động từ","Danh từ","Tính từ","Danh từ riêng","Ở đây từ này chỉ hoạt động của em."]],
v_nh:[["Nhân hoá là gì?","Gọi hoặc tả sự vật bằng những từ ngữ dùng để gọi, tả người","Đối chiếu hai sự vật có nét giống nhau","Lặp lại một từ nhiều lần","Kể lại một câu chuyện","Đối chiếu hai sự vật là so sánh."],["Nhân hoá có tác dụng gì?","Làm sự vật trở nên sinh động, gần gũi với con người","Làm câu văn dài hơn","Giúp câu văn không cần dấu câu","Để giới thiệu tên riêng","Nhân hoá giúp sự vật có tâm hồn, gần gũi hơn."],["Câu nào là so sánh chứ không phải nhân hoá?","Trăng tròn như cái đĩa bạc.","Chị trăng dịu dàng mỉm cười.","Trăng ơi, xuống đây chơi với tớ!","Ông trăng trốn sau rặng tre.","Từ \"như\" nối hai sự vật giống nhau: đó là so sánh."]],
v_cau:[["Dòng nào là một câu?","Chúng em chăm sóc vườn trường.","Những bông hoa trong vườn","Trên cánh đồng làng em","Khi mùa xuân đến","Câu phải diễn đạt một ý trọn vẹn."],["Khi viết câu, em cần chú ý điều gì?","Viết hoa chữ cái đầu câu, cuối câu có dấu kết thúc","Viết hoa tất cả các chữ","Không cần dấu câu","Luôn viết đúng năm tiếng","Đây là quy tắc viết câu."],["Sắp xếp các từ \"bay / đàn cò / về tổ\" thành câu đúng:","Đàn cò bay về tổ.","Bay về đàn cò tổ.","Về tổ đàn cò bay cò.","Tổ về bay đàn cò.","Trật tự hợp lí: Ai (con gì) + làm gì."],["Sắp xếp các từ \"đang / em bé / ngủ say\" thành câu đúng:","Em bé đang ngủ say.","Đang em bé ngủ say.","Ngủ say đang em bé.","Em ngủ bé say đang.","Trật tự hợp lí: Em bé + đang ngủ say."],["Trong câu \"Bé vẽ con mèo.\", nếu đổi thành \"Con mèo vẽ bé.\" thì điều gì xảy ra?","Nghĩa của câu thay đổi","Nghĩa vẫn giữ nguyên","Câu trở thành câu hỏi","Câu có thêm trạng ngữ","Trật tự từ thay đổi thì nghĩa của câu có thể thay đổi."]],
v_cv:[["Chủ ngữ trả lời cho câu hỏi nào?","Ai? Cái gì? Con gì?","Làm gì? Thế nào?","Khi nào? Ở đâu?","Vì sao?","Chủ ngữ nêu đối tượng được nói đến trong câu."],["Vị ngữ của câu \"Cô Lan là bác sĩ.\" cho biết điều gì?","Giới thiệu, nhận xét về cô Lan","Hoạt động của cô Lan","Nơi ở của cô Lan","Thời gian","Vị ngữ \"là bác sĩ\" dùng để giới thiệu."],["Chọn vị ngữ thích hợp: \"Đàn kiến ...\"","tha mồi về tổ.","trên bờ tường.","của chúng em.","những chú kiến.","Cần bộ phận nêu hoạt động: tha mồi về tổ."],["Chọn chủ ngữ thích hợp: \"... rủ bóng xuống mặt hồ.\"","Hàng liễu","Chạy nhanh","Rất đẹp","Ngày mai","Cần bộ phận chỉ sự vật: Hàng liễu."],["Câu \"Trên cành cây đang hót.\" sai vì sao?","Thiếu chủ ngữ","Thiếu vị ngữ","Thiếu trạng ngữ","Thừa dấu chấm","Chưa biết con gì đang hót. Sửa: Trên cành cây, chú chim đang hót."]],
v_tn:[["Trạng ngữ thường ngăn cách với phần còn lại của câu bằng dấu gì?","Dấu phẩy","Dấu chấm","Dấu gạch ngang","Dấu ngoặc đơn","Ví dụ: Sáng nay, em đi học."],["Thêm trạng ngữ chỉ nơi chốn cho câu: \"..., hoa cúc nở vàng rực.\"","Trong vườn","Mùa thu","Nhờ mưa nhiều","Để đón Tết","\"Trong vườn\" trả lời câu hỏi Ở đâu?"],["Thêm trạng ngữ chỉ thời gian cho câu: \"..., hoa cúc nở vàng rực.\"","Mùa thu","Trong vườn","Nhờ bà chăm sóc","Bằng đất tốt","\"Mùa thu\" trả lời câu hỏi Khi nào?"],["Thêm trạng ngữ chỉ mục đích cho câu: \"..., em đọc sách mỗi ngày.\"","Để mở rộng hiểu biết","Trong phòng khách","Buổi tối","Vì trời mưa","\"Để mở rộng hiểu biết\" trả lời câu hỏi Để làm gì?"]],
v_dc:[["Dấu nào thường dùng để đánh dấu tên một bài thơ, cuốn sách trong câu?","Dấu ngoặc kép","Dấu ngoặc đơn","Dấu hai chấm","Dấu gạch ngang","Ví dụ: truyện \"Dế Mèn phiêu lưu kí\"."],["Câu nào đặt dấu gạch ngang đúng chỗ?","Tuyến xe Hà Nội – Hải Phòng rất đông khách.","Tuyến – xe Hà Nội Hải Phòng rất đông khách.","Tuyến xe Hà Nội Hải Phòng – rất đông khách.","Tuyến xe Hà – Nội Hải Phòng rất đông khách.","Dấu gạch ngang nối hai địa danh trong một liên danh."],["Câu nào dùng dấu ngoặc đơn đúng?","Cô Hiền (mẹ bạn Lan) là y tá.","Cô (Hiền mẹ) bạn Lan là y tá.","Cô Hiền mẹ bạn Lan (là) y tá.","(Cô Hiền) mẹ bạn Lan là y tá.","\"mẹ bạn Lan\" là phần chú thích cho \"Cô Hiền\"."]],
v_gl:[["Dòng nào gồm toàn từ láy?","lung linh, rì rào, xôn xao","cây cỏ, nhà cửa, sách vở","xe đạp, bút chì, áo mưa","lấp lánh, bàn ghế, học hành","Các tiếng trong từ láy giống nhau ở âm đầu, vần hoặc cả tiếng."],["Từ nào KHÔNG phải từ láy dù hai tiếng có âm đầu giống nhau?","tươi tốt","long lanh","xinh xắn","chăm chỉ","\"tươi\" và \"tốt\" đều có nghĩa nên đây là từ ghép."]],
v_tv:[["Từ \"kết\" trong \"đoàn kết\" có nghĩa gần với từ nào?","gắn bó","kết quả","kết thúc","kết luận","\"đoàn kết\" là gắn bó thành một khối."],["Từ nào nói về người có tài năng, sáng tạo?","tài hoa","tai hoạ","tài sản","tài liệu","\"tài hoa\" chỉ người có tài về nghệ thuật, khéo léo."],["Từ nào KHÔNG cùng nhóm nghĩa \"ước mơ\"?","ước lượng","mong ước","ước ao","mơ tưởng","\"ước lượng\" là tính gần đúng, không phải mong muốn."],["Từ \"chân\" trong câu nào mang nghĩa gốc?","Bé bị đau chân.","Chân núi phủ đầy hoa.","Chân bàn bị gãy.","Phía chân trời ửng hồng.","Nghĩa gốc: bộ phận của cơ thể người, động vật."]],
v_tn2:[["Câu nào nói về lòng nhân hậu?","Lá lành đùm lá rách","Có chí thì nên","Học một biết mười","Chân cứng đá mềm","Câu này khuyên giúp đỡ người khó khăn."],["Câu nào nói về ý chí, nghị lực?","Có chí thì nên","Ở hiền gặp lành","Máu chảy ruột mềm","Môi hở răng lạnh","Người có ý chí sẽ thành công."],["Bạn Nam định bỏ cuộc khi tập đi xe đạp. Em chọn câu nào để khuyên bạn?","Thất bại là mẹ thành công","Đói cho sạch, rách cho thơm","Uống nước nhớ nguồn","Lá rụng về cội","Câu này động viên bạn học từ thất bại."],["Câu nào nhắc ta biết ơn cha ông?","Uống nước nhớ nguồn","Gần mực thì đen, gần đèn thì sáng","Có công mài sắt, có ngày nên kim","Học thầy không tày học bạn","Khi hưởng thành quả, phải nhớ người đi trước."]],
v_td:[["Từ điển dùng để làm gì?","Tra nghĩa, cách viết, cách dùng của từ","Giải bài toán","Xem thời tiết","Vẽ tranh","Từ điển giúp ta hiểu và dùng từ đúng."],["Muốn tra từ \"bình minh\", em tìm ở mục chữ cái nào?","B","I","M","N","Tìm theo chữ cái đầu của từ."],["Trong từ điển, từ nào đứng trước?","an ủi","ăn uống","âm thanh","biển cả","Bảng chữ cái: a, ă, â, b…"],["Trong từ điển, từ nào đứng sau cùng?","xôn xao","siêng năng","thông minh","vui vẻ","Thứ tự: s, t, v, x."],["Từ điển ghi: \"cần cù (tính từ): chăm chỉ, chịu khó một cách thường xuyên\". Phần trong ngoặc cho biết gì?","Từ loại","Nghĩa của từ","Ví dụ","Cách đọc","Sau từ, từ điển thường ghi từ loại rồi mới ghi nghĩa."],["Từ điển có nhiều nghĩa cho một từ. Em chọn nghĩa nào?","Nghĩa phù hợp với câu văn đang đọc","Luôn chọn nghĩa đầu tiên","Luôn chọn nghĩa cuối cùng","Nghĩa ngắn nhất","Cần dựa vào câu văn để chọn nghĩa đúng."],["Các bước tra từ điển theo thứ tự đúng là:","Tìm chữ cái đầu → tìm từ → đọc nghĩa → chọn nghĩa phù hợp","Đọc nghĩa → tìm chữ cái đầu → tìm từ","Tìm từ ở trang cuối → đọc nghĩa","Đoán nghĩa → đóng từ điển","Đây là trình tự hợp lí."]],
v_tcq:[["Khi viết tên cơ quan, tổ chức, em viết hoa thế nào?","Viết hoa chữ cái đầu của mỗi bộ phận tạo thành tên","Viết hoa tất cả các tiếng","Chỉ viết hoa tiếng đầu tiên","Không viết hoa","Ví dụ: Trường Tiểu học Lê Quý Đôn."],["Tên \"Trường Tiểu học Võ Thị Sáu\" gồm mấy bộ phận?","3 bộ phận","2 bộ phận","4 bộ phận","6 bộ phận","Trường | Tiểu học | Võ Thị Sáu."]],
v_ct:[],v_dh:[],
v_vt:[
["Câu chủ đề của đoạn văn có nhiệm vụ gì?","Nêu ý chính của đoạn","Kết thúc bài văn","Giới thiệu tác giả","Nêu tên các nhân vật","Câu chủ đề thường đứng ở đầu hoặc cuối đoạn.",1],
["Trong đoạn văn, chữ đầu đoạn được viết thế nào?","Lùi vào đầu dòng và viết hoa","Viết sát lề, không viết hoa","Viết bằng bút màu","Viết sau dấu gạch ngang","Đây là hình thức trình bày đoạn văn.",1],
["Đoạn văn nêu ý kiến thường mở đầu bằng gì?","Nêu ý kiến của người viết về vấn đề, câu chuyện","Kể toàn bộ câu chuyện","Liệt kê từ khó","Lời chào tạm biệt","Mở đầu nêu ý kiến, sau đó đưa ra lí do.",2],
["Để đoạn văn nêu ý kiến có sức thuyết phục, em cần:","Đưa ra lí do và dẫn chứng cụ thể","Viết thật dài","Dùng nhiều dấu chấm than","Chép lại ý kiến của bạn","Lí do kèm dẫn chứng giúp người đọc tin tưởng.",2],
["Báo cáo thảo luận nhóm cần có nội dung nào?","Chủ đề, thành viên, ý kiến và kết luận của nhóm","Bài hát của nhóm","Tranh vẽ các bạn","Lời kể một giấc mơ","Báo cáo ghi lại đầy đủ quá trình và kết quả thảo luận.",3],
["Ngôn ngữ trong báo cáo cần như thế nào?","Ngắn gọn, rõ ràng, chính xác","Bay bổng, nhiều hình ảnh","Hài hước","Bí ẩn","Báo cáo cần cung cấp thông tin chính xác.",4],
["Bài văn thuật lại một sự việc cần kể theo trình tự nào?","Trình tự diễn biến của sự việc","Từ cuối lên đầu","Không cần trình tự","Theo số trang vở","Kể theo thứ tự giúp người đọc dễ theo dõi.",5],
["Từ ngữ nào giúp nối các sự việc theo thời gian?","đầu tiên, sau đó, cuối cùng","xanh, đỏ, tím","rất, quá, lắm","tôi, bạn, chúng em","Đó là các từ ngữ chỉ trình tự.",5],
["Phần mở bài của bài văn kể lại một câu chuyện cần làm gì?","Giới thiệu câu chuyện","Kể diễn biến chi tiết","Nêu bài học rút ra","Tả ngoại hình nhân vật thật dài","Thân bài mới kể diễn biến.",6],
["Mở bài gián tiếp là:","Nói chuyện khác có liên quan rồi dẫn vào câu chuyện","Giới thiệu ngay câu chuyện định kể","Không viết mở bài","Nêu kết thúc trước","Giới thiệu ngay là mở bài trực tiếp.",7],
["Kết bài mở rộng khác kết bài không mở rộng ở điểm nào?","Có thêm suy nghĩ, liên tưởng, bài học của người viết","Ngắn hơn","Không có dấu chấm","Kể lại từ đầu","Kết bài mở rộng nêu thêm cảm nghĩ, liên tưởng.",7],
["Trước khi viết bài văn kể chuyện, việc nào nên làm?","Lập dàn ý","Viết ngay kết bài","Chép bài mẫu","Tô màu bài viết","Dàn ý giúp bài viết đủ ý, đúng trình tự.",8],
["Đoạn văn tưởng tượng có thể viết theo cách nào?","Thay đổi hoặc thêm chi tiết, đóng vai nhân vật để kể","Chép y nguyên câu chuyện","Chỉ liệt kê nhân vật","Giải thích từ khó","Sáng tạo thêm chi tiết nhưng vẫn hợp lí với câu chuyện.",10],
["Chi tiết tưởng tượng cần bảo đảm điều gì?","Hợp lí và gắn với câu chuyện","Càng vô lí càng tốt","Phải có thật","Không có nhân vật","Tưởng tượng cần phù hợp với nhân vật, sự việc.",11],
["Bản hướng dẫn thực hiện một công việc gồm mấy phần chính?","Chuẩn bị và các bước thực hiện","Mở bài và kết bài","Lời chào và chữ kí","Nhân vật và cốt truyện","Người đọc cần biết chuẩn bị gì, làm theo thứ tự nào.",12],
["Một lá đơn cần có phần nào?","Quốc hiệu, tên đơn, nơi nhận, nội dung, chữ kí","Mở bài gián tiếp","Lời thoại nhân vật","Tranh minh hoạ","Đơn viết theo mẫu với đủ các phần quy định.",13],
["Phần thân bài của bài văn miêu tả con vật tả những gì?","Ngoại hình và hoạt động, thói quen của con vật","Chỉ giá tiền con vật","Chỉ tên con vật","Lí do viết bài","Thân bài tả ngoại hình rồi tả hoạt động, thói quen.",14],
["Câu nào tả ngoại hình của chú gà trống?","Chú có chiếc mào đỏ rực như bông hoa.","Chú cất tiếng gáy vang xóm.","Chú bới đất tìm giun.","Chú nhường mồi cho gà mái.","Các câu còn lại tả hoạt động.",15],
["Câu nào tả hoạt động của chú mèo?","Chú rón rén bước, mắt không rời con chuột.","Lông chú mượt như nhung.","Đôi tai chú nhỏ và nhọn.","Cái đuôi dài có khoang đen.","Các câu còn lại tả ngoại hình.",15],
["Khi quan sát con vật để viết bài, em nên dùng những giác quan nào?","Nhiều giác quan: mắt, tai, tay…","Chỉ dùng mắt","Chỉ dùng tai","Không cần quan sát","Dùng nhiều giác quan giúp bài văn sinh động.",16],
["Phần đầu của bức thư thường ghi gì?","Địa điểm, thời gian viết thư và lời chào","Lời hứa và chữ kí","Địa chỉ siêu thị","Lời kết truyện","Lời chúc, lời hứa, chữ kí nằm ở cuối thư.",17],
["Đoạn văn nêu tình cảm, cảm xúc về một người cần có gì?","Điều em yêu quý ở người đó và cảm xúc của em","Chỉ số tuổi của người đó","Chỉ chiều cao","Danh sách bạn bè","Cần nêu lí do yêu quý và cảm xúc chân thật.",19],
["Câu nào bộc lộ tình cảm rõ nhất?","Em yêu bà nhiều lắm, chỉ mong bà luôn khoẻ mạnh.","Bà em năm nay bảy mươi tuổi.","Nhà bà ở cuối làng.","Bà có một khu vườn.","Câu này nói trực tiếp tình cảm của người viết.",20],
["Khi nêu cảm xúc về một nhân vật văn học, em cần làm gì?","Nêu điều ấn tượng ở nhân vật qua lời nói, việc làm","Kể lại tất cả các truyện đã đọc","Tả bìa sách","Chỉ ghi tên tác giả","Dựa vào chi tiết trong truyện để nêu cảm xúc.",21],
["Bản hướng dẫn sử dụng sản phẩm cần viết thế nào?","Theo từng bước, ngắn gọn, dễ hiểu","Bằng thơ","Có mở bài gián tiếp","Có nhiều hình ảnh so sánh","Người dùng cần làm theo từng bước.",22],
["Khi kể lại câu chuyện, em cần giữ lại điều gì?","Các sự việc chính theo đúng trình tự","Tất cả từng chữ trong sách","Chỉ phần kết thúc","Chỉ tên nhân vật","Kể bằng lời của mình nhưng đủ sự việc chính.",23],
["Trong đoạn văn nêu ý kiến, câu kết thường làm gì?","Khẳng định lại ý kiến","Nêu ý kiến hoàn toàn khác","Đặt câu đố","Giới thiệu nhân vật mới","Câu kết khẳng định lại ý kiến đã nêu.",24],
["Khi thuật lại một sự việc, em có thể thêm điều gì để bài hay hơn?","Cảm xúc, suy nghĩ của em về sự việc","Những việc không có thật","Bảng cửu chương","Tên tất cả bạn trong trường","Cảm xúc giúp bài văn chân thực, sinh động.",26],
["Bài văn miêu tả cây cối có thể tả theo trình tự nào?","Từng bộ phận hoặc từng thời kì phát triển của cây","Theo bảng chữ cái","Theo số nhà","Theo giờ ra chơi","Hai trình tự thường dùng: từng bộ phận, từng thời kì.",28],
["Câu nào miêu tả cây có dùng nhân hoá?","Cây bàng dang tay che nắng cho chúng em.","Cây bàng cao khoảng năm mét.","Lá bàng to và dày.","Quả bàng chín màu vàng.","\"dang tay\" là hoạt động của người.",29],
["Kết bài nào là kết bài mở rộng cho bài tả cây phượng?","Mai này dù đi xa, em vẫn nhớ mãi gốc phượng, nơi giữ bao kỉ niệm tuổi học trò.","Em rất thích cây phượng.","Cây phượng ở sân trường em.","Cây phượng có hoa màu đỏ.","Kết bài mở rộng có thêm suy nghĩ, liên tưởng.",30],
["Phần mở bài của bài văn tả cây cối cần làm gì?","Giới thiệu cây được tả","Tả thật kĩ từng chiếc lá","Nêu ích lợi và cảm nghĩ cuối cùng","Kể một câu chuyện dài","Mở bài giới thiệu cây: cây gì, trồng ở đâu, có từ bao giờ.",31],
["Khi viết đoạn kết mới cho một câu chuyện, em nên:","Dựa vào các sự việc đã có để kết thúc hợp lí","Đổi hết tên nhân vật","Bỏ qua cốt truyện","Chép kết của truyện khác","Phần kết mới phải nối tiếp hợp lí với câu chuyện.",32],
["Phần chính của bức thư thăm hỏi có nội dung gì?","Lời hỏi thăm và kể tình hình của em","Quốc hiệu, tiêu ngữ","Danh mục đồ dùng","Các bước thực hiện","Phần chính: hỏi thăm, kể chuyện, chia sẻ.",33],
["Giấy mời cần ghi rõ những gì?","Người được mời, sự kiện, thời gian, địa điểm","Cảm xúc của người viết về mùa hè","Bài học rút ra","Diễn biến câu chuyện","Người được mời cần biết dự việc gì, khi nào, ở đâu.",34],
["Viết xong bài văn, em nên làm gì?","Đọc lại, sửa lỗi dùng từ, đặt câu, chính tả","Nộp ngay không đọc lại","Xé bỏ dàn ý","Viết thêm một bài khác","Đọc soát lại giúp bài viết tốt hơn.",35]]};

/* ---------- Đề tập làm văn theo tuần: [đề, các gợi ý] ---------- */
const VIET=[
["Viết đoạn văn (5 – 7 câu) giới thiệu một nét riêng của em. Gạch dưới câu chủ đề.",["Câu chủ đề: nét riêng của em là gì?","Nét riêng ấy thể hiện qua việc làm, thói quen nào?","Em nghĩ gì về nét riêng đó?"]],
["Viết đoạn văn nêu ý kiến: vì sao em thích một câu chuyện đã đọc.",["Câu mở đầu: tên câu chuyện và ý kiến của em","Hai đến ba lí do (nhân vật, chi tiết, bài học)","Câu kết: khẳng định lại ý kiến"]],
["Viết đoạn văn nêu ý kiến về một nhân vật em thích, có ít nhất ba danh từ riêng hoặc danh từ chỉ người.",["Giới thiệu nhân vật","Điều em thích: lời nói, việc làm","Điều em học được"]],
["Viết báo cáo thảo luận nhóm về chủ đề: Làm đẹp lớp học.",["Tên nhóm, thành viên, thời gian","Ý kiến của từng bạn","Phân công và kết luận"]],
["Lập dàn ý thuật lại một buổi em tham gia hoạt động trải nghiệm (cắm trại, trồng cây, tham quan…).",["Mở bài: giới thiệu sự việc, thời gian, nơi diễn ra","Thân bài: các việc theo trình tự","Kết bài: cảm xúc của em"]],
["Viết bài văn thuật lại một việc tốt em đã làm.",["Hoàn cảnh xảy ra sự việc","Em đã làm gì? Kết quả ra sao?","Em cảm thấy thế nào?"]],
["Viết mở bài gián tiếp và kết bài mở rộng cho một câu chuyện về lòng nhân hậu.",["Dẫn vào từ một câu tục ngữ, một kỉ niệm…","Giới thiệu câu chuyện","Kết bài: bài học, liên hệ bản thân"]],
["Kể lại một câu chuyện em thích bằng lời của mình.",["Mở bài: giới thiệu câu chuyện","Thân bài: kể sự việc theo trình tự, có lời nói nhân vật","Kết bài: suy nghĩ của em"]],
["Thuật lại một tiết học hoặc một kỉ niệm đáng nhớ ở trường.",["Khi nào? Ở đâu? Có ai?","Diễn biến chính","Vì sao em nhớ mãi?"]],
["Tưởng tượng một đồ dùng học tập của em biết nói. Viết đoạn văn kể lại lời nó tâm sự.",["Đồ vật xưng hô thế nào?","Nó kể chuyện vui, buồn gì?","Nó mong muốn điều gì ở em?"]],
["Viết đoạn văn tưởng tượng em trò chuyện với một dòng sông hoặc một cái cây.",["Hoàn cảnh gặp gỡ","Lời nói, cảm xúc của sự vật (dùng nhân hoá)","Kết thúc cuộc trò chuyện"]],
["Viết hướng dẫn làm một món đồ chơi hoặc món ăn đơn giản.",["Chuẩn bị: nguyên liệu, dụng cụ","Các bước, đánh số thứ tự","Lưu ý an toàn"]],
["Viết đơn xin tham gia một câu lạc bộ em yêu thích.",["Quốc hiệu, tên đơn, nơi nhận","Giới thiệu bản thân, lí do xin tham gia","Lời hứa, lời cảm ơn, chữ kí"]],
["Quan sát một con vật và ghi lại những điều em thấy.",["Hình dáng, màu lông, mắt, chân…","Thói quen, hoạt động","Điều làm em thích thú nhất"]],
["Viết đoạn văn tả ngoại hình hoặc hoạt động của một con vật em yêu thích.",["Câu mở đoạn: giới thiệu đặc điểm nổi bật","Tả chi tiết, dùng tính từ, so sánh hoặc nhân hoá","Tình cảm của em"]],
["Viết bài văn miêu tả một con vật nuôi trong nhà.",["Mở bài: giới thiệu con vật","Thân bài: ngoại hình; hoạt động, thói quen","Kết bài: tình cảm, cách em chăm sóc"]],
["Viết thư cho bạn hoặc người thân ở xa kể về ước mơ của em.",["Địa điểm, ngày tháng, lời chào","Hỏi thăm; kể ước mơ và việc em đang làm","Lời chúc, lời hứa, chữ kí"]],
["Viết đoạn văn miêu tả một con vật, có dùng ít nhất một hình ảnh nhân hoá.",["Giới thiệu con vật","Hai đến ba đặc điểm nổi bật","Câu có hình ảnh nhân hoá"]],
["Tìm ý cho đoạn văn nêu tình cảm với một người thân.",["Người đó là ai?","Điều gì khiến em yêu quý, xúc động?","Em muốn làm gì cho người đó?"]],
["Viết đoạn văn nêu tình cảm, cảm xúc của em về một người gần gũi, thân thiết.",["Câu mở đầu: giới thiệu người đó và tình cảm chung","Kỉ niệm, việc làm khiến em xúc động","Câu kết: mong muốn, lời hứa"]],
["Viết đoạn văn nêu cảm xúc về một nhân vật trong câu chuyện em đã đọc.",["Tên nhân vật, tên truyện","Chi tiết làm em ấn tượng","Cảm xúc và điều em học được"]],
["Viết hướng dẫn sử dụng một đồ dùng trong nhà (nồi cơm điện, quạt, đèn học…).",["Tên sản phẩm","Các bước sử dụng","Lưu ý an toàn, cách bảo quản"]],
["Kể lại một câu chuyện về lòng biết ơn hoặc về một nhân vật lịch sử.",["Giới thiệu câu chuyện, nhân vật","Kể các sự việc chính","Suy nghĩ của em"]],
["Viết đoạn văn nêu ý kiến: Có nên giữ gìn các trò chơi dân gian không?",["Nêu ý kiến","Hai đến ba lí do, ví dụ cụ thể","Khẳng định lại ý kiến"]],
["Lập dàn ý thuật lại một hoạt động đền ơn đáp nghĩa hoặc một ngày Tết của gia đình.",["Thời gian, địa điểm, người tham gia","Các hoạt động theo trình tự","Cảm nghĩ của em"]],
["Viết bài văn thuật lại một sự việc thể hiện truyền thống Uống nước nhớ nguồn.",["Mở bài: giới thiệu sự việc","Thân bài: diễn biến, việc em tham gia","Kết bài: ý nghĩa, cảm xúc"]],
["Viết đoạn văn nêu tình cảm, cảm xúc về một người thân trong gia đình.",["Giới thiệu người thân","Những điều khiến em yêu quý","Lời muốn nói với người ấy"]],
["Lập dàn ý miêu tả một cây bóng mát ở trường hoặc ở quê em.",["Mở bài: cây gì, ở đâu","Thân bài: bao quát, rồi gốc, thân, cành, lá, hoa, quả","Kết bài: ích lợi, tình cảm"]],
["Viết đoạn văn tả một bộ phận của cây (thân, lá, hoa hoặc quả).",["Câu mở đoạn nêu bộ phận được tả","Màu sắc, hình dáng, mùi hương; so sánh, nhân hoá","Cảm nhận của em"]],
["Viết mở bài và kết bài cho bài văn tả một cây ăn quả.",["Mở bài trực tiếp hoặc gián tiếp","Kết bài mở rộng: kỉ niệm, mong ước","Đọc lại xem hai đoạn đã khớp nhau chưa"]],
["Viết bài văn miêu tả một cây em yêu thích.",["Mở bài: giới thiệu cây","Thân bài: tả bao quát, tả từng bộ phận hoặc theo mùa","Kết bài: tình cảm, việc em chăm sóc cây"]],
["Viết đoạn văn tưởng tượng: nếu là một con vật ở biển, em sẽ nói gì với con người?",["Em là con vật nào, sống ở đâu?","Em gặp khó khăn gì?","Lời nhắn gửi con người"]],
["Viết thêm một cái kết khác cho câu chuyện em đã đọc.",["Tóm tắt tình huống trước phần kết","Sự việc mới do em tưởng tượng","Ý nghĩa của cái kết"]],
["Viết giấy mời bố mẹ hoặc bạn bè dự một buổi sinh hoạt của lớp.",["Người mời, người được mời","Tên sự kiện, thời gian, địa điểm","Lời mời trân trọng, chữ kí"]],
["Viết bài văn miêu tả một cây gắn với kỉ niệm mùa hè của em.",["Giới thiệu cây và kỉ niệm","Tả cây kết hợp kể kỉ niệm","Cảm xúc khi chia tay năm học"]]];

/* ================= BỘ TẠO CÂU HỎI TIẾNG VIỆT ================= */
const P4=(a,n,bo)=>shuffle(a.filter(x=>!(bo||[]).includes(x))).slice(0,n);
const mq=(q,c,w,exp)=>mcq(q,c,shuffle(w),exp); /* mcq() trộn đáp án, bỏ trùng */
const cd=t=>{const b=TVB[t].slice();return b.length?()=>{const x=pick(b);return mcq(x[0],x[1],x.slice(2,5),x[5])}:null};
/* bấm chọn nhiều từ: multi = các từ, dung = vị trí đúng */
const chonTu=(k,c)=>{const m=c.map(t=>t.w),d=c.map((t,i)=>t.l==k?i:-1).filter(i=>i>=0),ten={D:"danh từ",V:"động từ",T:"tính từ"}[k];
 return{q:`Bấm chọn <b>tất cả</b> các ${ten} trong câu sau (có ${d.length} từ):`,multi:m,dung:d,opts:null,ans:"",exp:`Các ${ten}: <b>${d.map(i=>m[i]).join(", ")}</b>.`}};
const gChon=k=>()=>{const c=CTU.filter(c=>c.some(t=>t.l==k));return chonTu(k,pick(c))};
const gLoai=k=>()=>{const o=["dt","dgt","tt"].filter(x=>x!=k),w=pick(allTu(k)); /* từ nào là … */
 return mcq(`Từ nào sau đây là ${LOAI[k]}?`,w,[...P4(allTu(o[0]),2),...P4(allTu(o[1]),1)],`"${w}" là ${LOAI[k]}.`)};
const gNhom=k=>()=>{const n=pick(Object.keys(TU[k])),w=pick(ls(TU[k][n])),sai=Object.keys(TU[k]).filter(x=>x!=n).flatMap(x=>ls(TU[k][x]));
 return mcq(`${hoa(LOAI[k])} nào sau đây chỉ ${n}?`,w,P4(sai,3),`"${w}" là ${LOAI[k]} chỉ ${n}.`)};
const gDong=k=>()=>{const o=["dt","dgt","tt"].filter(x=>x!=k),d=P4(allTu(k),3).join(", ");
 const lan=x=>shuffle([...P4(allTu(k),2),pick(allTu(x))]).join(", ");
 return mcq(`Dòng nào gồm toàn ${LOAI[k]}?`,d,[lan(o[0]),lan(o[1]),shuffle([pick(allTu(o[0])),pick(allTu(o[1])),pick(allTu(k))]).join(", ")],`Cả ba từ "${d}" đều là ${LOAI[k]}.`)};
const TVG={v_dh:[()=>docHoi(pick(DOCN))[0]],
v_dt:[gChon("D"),gLoai("dt"),gNhom("dt"),gDong("dt"),()=>{const r=pick(ls(RIENG));return mcq("Từ nào sau đây là danh từ riêng (cần viết hoa)?",r,P4(ls(CHUNG),3).map(hoa),`"${r}" là tên riêng của một người hoặc một địa điểm cụ thể.`)},
  ()=>{const r=pick(ls(CHUNG));return mcq("Từ nào sau đây là danh từ chung?",r,P4(ls(RIENG),3),`"${r}" gọi chung một loại sự vật, các từ còn lại là tên riêng.`)},cd("v_dt")],
v_tcq:[()=>{const p=pick(COQUAN).split("|"),d=viet(p),i=p.length>1?1:0,q=p.slice();q[i]=lo(q[i]);
  return mcq("Cách viết tên cơ quan, tổ chức nào đúng?",d,[capAll(d),viet(q),lo(d),[p[0],...p.slice(1).map(lo)].join(" ")].filter(x=>x!=d),`Các bộ phận: ${p.join(" | ")}. Viết hoa chữ cái đầu mỗi bộ phận.`)},
  ()=>{const p=pick(COQUAN).split("|"),d=viet(p);return{q:`Viết lại cho đúng tên cơ quan, tổ chức sau:<br><i>${d.toLowerCase()}</i>`,opts:null,ans:d,exact:true,exp:`Các bộ phận tạo thành tên: ${p.join(" | ")}. Viết đúng là: <b>${d}</b>.`}},
  ()=>{const p=pick(COQUAN).split("|");return num(`Tên "${viet(p)}" gồm mấy bộ phận tạo thành? (nhập số)`,p.length,`${p.join(" | ")}: có ${p.length} bộ phận.`)},cd("v_tcq")],
v_dgt:[gChon("V"),gLoai("dgt"),gNhom("dgt"),gDong("dgt"),gChon("V"),cd("v_dgt")],
v_tt:[gChon("T"),gLoai("tt"),gNhom("tt"),gDong("tt"),gChon("T"),cd("v_tt")],
v_tl:[gChon("D"),gChon("V"),gChon("T"),()=>{const c=pick(CTU),t=pick(c.filter(t=>"DVT".includes(t.l))),n={D:"Danh từ",V:"Động từ",T:"Tính từ"};
  return mcq(`Trong câu "${cauTu(c)}", từ "${t.w}" thuộc từ loại nào?`,n[t.l],Object.values(n),`"${t.w}" là ${n[t.l].toLowerCase()}.`)},
  ()=>{const l=pick(LAC);return mcq("Từ nào không cùng nhóm với các từ còn lại?",l[0],l[1].split(", "),hoa(l[2])+".")},cd("v_tl")],
v_nh:[()=>{const n=pick(NHOA);return mcq("Câu nào có sử dụng biện pháp nhân hoá?",n[0],P4(KNH,3),`Sự vật được nhân hoá: ${n[1]}. Cách nhân hoá: ${lo(CNH[n[2]])}.`)},
  ()=>{const n=pick(NHOA);return mcq(`Trong câu "${n[0]}", sự vật được nhân hoá bằng cách nào là rõ nhất?`,CNH[n[2]],[...CNH.slice(1),"So sánh sự vật với con người"],`Sự vật được nhân hoá: ${n[1]}.`)},
  ()=>{const n=pick(NHOA),w=P4(NHOA.map(x=>x[1]).filter(x=>!n[0].toLowerCase().includes(x)),3);return mcq(`Sự vật nào được nhân hoá trong câu "${n[0]}"?`,n[1],w,`Sự vật "${n[1]}" được gọi, tả hoặc trò chuyện như với người.`)},
  ()=>{const k=pick(KNH);return mcq("Câu nào KHÔNG sử dụng biện pháp nhân hoá?",k,P4(NHOA,3).map(x=>x[0]),"Câu này chỉ tả đặc điểm thật của sự vật.")},cd("v_nh")],
v_cau:[()=>{const k=pick(Object.keys(KIEU)),c=pick(KIEU[k].split(";"));return mcq(`"${c}" thuộc kiểu câu nào?`,k,Object.keys(KIEU),`${k} ${KYDO[k]}.`)},
  ()=>{const k=pick(Object.keys(KIEU)),c=pick(KIEU[k].split(";"));return mcq(`Câu nào là ${k.toLowerCase()}?`,c,Object.keys(KIEU).filter(x=>x!=k).map(x=>pick(KIEU[x].split(";"))),`${k} ${KYDO[k]}.`)},
  ()=>{const c=pick(CAU.filter(c=>c.t)),d=pick(CAU.filter(x=>x!=c&&x.t)),e=pick(CAU.filter(x=>x!=c&&x!=d));return mcq("Dòng nào sau đây là một câu diễn đạt ý trọn vẹn?",c.s,[d.t+", "+d.c,hoa(e.c),hoa(d.v)],"Câu đúng có đủ ý: ai (cái gì, con gì) và làm gì (thế nào, là gì).")},cd("v_cau"),cd("v_cau")],
v_cv:[()=>{const c=pick(CAU);return mcq(`Chủ ngữ của câu "${c.s}" là:`,hoa(c.c),[c.v,c.t||c.c.split(" ").slice(0,1).join(" ")+" "+c.v,c.c+" "+c.v.split(" ")[0],c.v.split(" ").slice(-2).join(" ")].map(hoa).filter(x=>x!=hoa(c.c)),`Chủ ngữ: "${c.c}". Vị ngữ: "${c.v}".${c.t?` Trạng ngữ: "${c.t}".`:""}`)},
  ()=>{const c=pick(CAU);return mcq(`Vị ngữ của câu "${c.s}" là:`,c.v,[c.c,c.t||c.v.split(" ").slice(-2).join(" "),c.c+" "+c.v.split(" ")[0],c.v.split(" ").slice(1).join(" ")].filter(x=>x&&x!=c.v),`Chủ ngữ: "${c.c}". Vị ngữ: "${c.v}".${c.t?` Trạng ngữ: "${c.t}".`:""}`)},
  ()=>{const c=pick(CAU.filter(c=>!c.t)),L=c.v.startsWith("là "),N=["Giới thiệu, nhận xét về sự vật","Hoạt động, trạng thái hoặc đặc điểm của sự vật","Thời gian diễn ra sự việc","Nguyên nhân của sự việc"];
   return mcq(`Vị ngữ trong câu "${c.s}" cho biết điều gì?`,N[L?0:1],N,`Vị ngữ "${c.v}" ${L?"có từ \"là\", dùng để giới thiệu, nhận xét":"nêu hoạt động, trạng thái hoặc đặc điểm"}.`)},cd("v_cv")],
v_tn:[()=>{const c=pick(CAU.filter(c=>c.t));return mcq(`Trạng ngữ trong câu "${c.s}" là:`,c.t,[c.c,c.v,c.c+" "+c.v].map(hoa),`"${c.t}" là trạng ngữ chỉ ${TNL[c.k][0]}.`)},
  ()=>{const c=pick(CAU.filter(c=>c.t));return mcq(`Trạng ngữ trong câu "${c.s}" bổ sung ý nghĩa gì?`,hoa(TNL[c.k][0]),shuffle(Object.keys(TNL).filter(k=>k!=c.k)).map(k=>hoa(TNL[k][0])),`"${c.t}" trả lời câu hỏi ${TNL[c.k][1]}`)},
  ()=>{const k=pick(Object.keys(TNL)),c=pick(CAU.filter(c=>c.k==k));return mcq(`Câu nào có trạng ngữ chỉ ${TNL[k][0]}?`,c.s,shuffle(Object.keys(TNL).filter(x=>x!=k)).slice(0,3).map(x=>pick(CAU.filter(c=>c.k==x)).s),`"${c.t}" trả lời câu hỏi ${TNL[k][1]}`)},
  ()=>{const c=pick(CAU.filter(c=>c.t));return mcq(`Bộ phận "${c.t}" trong câu "${c.s}" trả lời cho câu hỏi nào?`,TNL[c.k][1],shuffle(Object.keys(TNL).filter(k=>k!=c.k)).map(k=>TNL[k][1]),`Đây là trạng ngữ chỉ ${TNL[c.k][0]}.`)},cd("v_tn")],
v_dc:[gDau(),gDau(),()=>{const d=pick(DIEN);return mcq(`Dấu câu nào thích hợp để điền vào ô □?<br>${d[0]}`,TENDAU[d[1]],P4(Object.keys(TENDAU),3,[d[1]]).map(x=>TENDAU[x]),`Câu hoàn chỉnh: ${d[0].replace("□",d[1])}`)},cd("v_dc")],
v_gl:[()=>{const w=pick(ls(LAY));return mcq("Từ nào sau đây là từ láy?",w,P4(ls(GHEP),3),`"${w}" có các tiếng giống nhau về âm đầu, vần hoặc lặp cả tiếng.`)},
  ()=>{const w=pick(ls(GHEP));return mcq("Từ nào sau đây là từ ghép?",w,P4(ls(LAY),3),`Các tiếng trong "${w}" đều có nghĩa và ghép lại với nhau.`)},
  ()=>{const w=pick(ls(GTH));return mcq("Từ nào là từ ghép có nghĩa tổng hợp?",w,P4(ls(GPL),3),`"${w}" có nghĩa bao quát chung. Các từ còn lại chỉ một loại nhỏ, là từ ghép có nghĩa phân loại.`)},
  ()=>{const w=pick(ls(GPL));return mcq("Từ nào là từ ghép có nghĩa phân loại?",w,P4(ls(GTH),3),`"${w}" chỉ một loại sự vật cụ thể. Các từ còn lại có nghĩa tổng hợp.`)},
  ()=>{const s=shuffle([...P4(ls(LAY),3).map(w=>({w,l:"L"})),...P4(ls(GHEP),4).map(w=>({w,l:"x"}))]),d=s.map((t,i)=>t.l=="L"?i:-1).filter(i=>i>=0);return{q:"Bấm chọn <b>tất cả</b> các từ láy (có 3 từ):",multi:s.map(t=>t.w),dung:d,opts:null,ans:"",exp:`Các từ láy: <b>${d.map(i=>s[i].w).join(", ")}</b>. Các từ còn lại là từ ghép.`}},cd("v_gl")],
v_tv:[()=>{const d=pick(DN);return mcq(`Từ nào cùng nghĩa hoặc gần nghĩa với "${d[0]}"?`,d[1],P4(DN.filter(x=>x!=d&&!["to lớn","bao la"].includes(x[0])).map(x=>x[1]),3),`"${d[0]}" và "${d[1]}" có nghĩa giống hoặc gần giống nhau.`)},
  ()=>{const d=pick(TN_);return mcq(`Từ nào trái nghĩa với "${d[0]}"?`,d[1],P4(TN_.filter(x=>x!=d).map(x=>x[1]),3),`"${d[0]}" trái nghĩa với "${d[1]}".`)},
  ()=>{const c=pick(CHON);return mcq(`Chọn từ ngữ thích hợp nhất để điền vào chỗ trống:<br>${c[0]}`,c[1],c.slice(2),`Câu hoàn chỉnh: ${c[0].replace("...",`<b>${c[1]}</b>`)}`)},
  ()=>{const c=pick(CHON);return mcq(`Chọn từ ngữ thích hợp nhất để điền vào chỗ trống:<br>${c[0]}`,c[1],c.slice(2),`Câu hoàn chỉnh: ${c[0].replace("...",`<b>${c[1]}</b>`)}`)},cd("v_tv")],
v_tn2:[()=>{const t=pick(TNGU);return mcq(`Điền từ còn thiếu: "${t[0]} ..."`,t[1],t[4].split(","),`"${t[0]} ${t[1]}": ${lo(t[3])}.`)},
  ()=>{const t=pick(TNGU);return mcq(`Câu "${t[0]} ${t[1]}" có ý nghĩa gì?`,t[3],P4(TNGU.filter(x=>x!=t&&x[3]!=t[3]&&!(/đoàn|ơn/.test(x[3])&&/đoàn|ơn/.test(t[3]))).map(x=>x[3]),3),`"${t[0]} ${t[1]}": ${lo(t[3])}.`)},cd("v_tn2")],
v_td:[cd("v_td"),cd("v_td"),()=>{const A="aăâbcdđeêghiklmnoôơpqrstuưvxy",W=P4(ls("an toàn,bánh mì,cá heo,dũng cảm,em bé,gà trống,hoa hồng,kiên trì,lúa mới,măng tre,núi non,ong mật,phố xá,quê hương,rực rỡ,sách vở,thuyền buồm,vui vẻ,xinh xắn,yêu thương"),4),s=W.slice().sort((a,b)=>A.indexOf(a[0])-A.indexOf(b[0]));
   return mcq("Trong từ điển, từ nào được xếp đứng trước nhất?",s[0],s.slice(1),`Thứ tự trong từ điển: ${s.join(" → ")}.`)}],
v_ct:[()=>{const c=pick(CTA),o=P4(CTA,3,[c]);return mcq("Từ nào viết đúng chính tả?",c[0],o.map(x=>x[1]),`Viết đúng: <b>${c[0]}</b>. Sửa các từ còn lại: ${o.map(x=>x[0]).join(", ")}.`)},
  ()=>{const c=pick(CTA),o=P4(CTA,3,[c]);return mcq("Từ nào viết SAI chính tả?",c[1],o.map(x=>x[0]),`"${c[1]}" viết sai, phải viết là <b>${c[0]}</b>.`)},
  ()=>{const v=pick(VAN);return mcq(`Điền "${v[1]}" hay "${v[2]}" vào chỗ trống?<br>${v[0]}`,v[1],[v[2]],`Câu đúng: ${v[0].replace("...",`<b>${v[1]}</b>`)}`)},
  ()=>{const c=pick(CTA);return{q:`Từ "${c[1]}" viết sai chính tả. Em viết lại cho đúng:`,opts:null,ans:c[0],exp:`Viết đúng là <b>${c[0]}</b>.`}}],
v_vt:[cd("v_vt")]};
function gDau(){return()=>{const d=pick(DAU),w=Object.keys(TD_).filter(k=>k!=d[2]).map(k=>TD_[k]);return mcq(`Dấu ${d[1]} trong ví dụ sau có tác dụng gì?<br><i>${d[0]}</i>`,TD_[d[2]],shuffle(w).slice(0,3),`${TD_[d[2]]}.`)}}

/* Lấy n câu của chủ đề t, không trùng nhau. Dùng rnd hiện hành */
function layTV(t,n,da){da=da||new Set();const o=[],G=shuffle(TVG[t]);let k=0;
 for(let i=0;o.length<n&&i<n*25;i++){const q=G[k++%G.length]();const id=q.q+(q.multi?q.multi.join():"");if(da.has(id)||(q.opts&&q.opts.length<2))continue;da.add(id);o.push({topic:t,lv:0,...q})}
 return o}
/* Câu hỏi đọc hiểu của một bài */
const docHoi=(d,n)=>d.q.slice(0,n||9).map(x=>({topic:"v_dh",doc:{t:d.t,x:d.x},...mcq(x[0],x[1],x.slice(2,5),x[5]||`Em đọc lại bài "${d.t}" để tìm chi tiết liên quan.`)}));
/* Câu tập làm văn đúng tuần (hoặc gần nhất trước đó) */
const vietHoi=(w,n)=>{const L=TVB.v_vt.filter(x=>x[6]<=w).slice(-n-1);return shuffle(L).slice(0,n).map(x=>({topic:"v_vt",...mcq(x[0],x[1],x.slice(2,5),x[5])}))};
