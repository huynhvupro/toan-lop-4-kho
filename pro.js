/* ===== BẢN FREE / BẢN PRO =====
   Một file cài dùng chung. Mặc định là Free; nhập mã kích hoạt hợp lệ thì thành Pro.
   Mã do thầy tạo bằng công cụ riêng (chữ ký số), app chỉ kiểm tra được mã chứ không tạo được mã. */
const LIENHE="ThS. Huỳnh Vũ - 0979383428";
const FREE={exams:["gk1"],          // các đề thi thử được mở ở bản Free
  lock:["lv3","th3","td"],          // các dạng chỉ có ở bản Pro
  tuan:2,                           // số tuần đầu mở ở mục Theo ngày, Theo tuần, đọc hiểu, đề viết
  tv:["v_dt","v_dgt","v_ct"],       // các chủ đề Tiếng Việt được mở
  hsg:["c1"],                       // các chuyên đề học sinh giỏi được mở
  moi:12, moiKho:6};                // số câu mỗi dạng, mỗi giai đoạn ở bản Free (dạng thường / nâng cao)

/* --- SHA-256 và kiểm tra chữ ký ECDSA P-256 --- */
const sha256=(()=>{const K=[],H0=[];let n=2;const fr=x=>((x-Math.floor(x))*4294967296)|0;
  while(K.length<64){let p=true;for(let i=2;i*i<=n;i++)if(n%i==0){p=false;break}if(p){if(H0.length<8)H0.push(fr(Math.sqrt(n)));K.push(fr(Math.cbrt(n)))}n++}
  const r=(x,k)=>x>>>k|x<<32-k;
  return b=>{const l=b.length,N=((l+8>>6)+1)*64,m=new Uint8Array(N);m.set(b);m[l]=128;new DataView(m.buffer).setUint32(N-4,l*8);const H=H0.slice(),W=new Int32Array(64),D=new DataView(m.buffer);
   for(let o=0;o<N;o+=64){for(let i=0;i<64;i++)W[i]=i<16?D.getInt32(o+i*4):(r(W[i-2],17)^r(W[i-2],19)^W[i-2]>>>10)+W[i-7]+(r(W[i-15],7)^r(W[i-15],18)^W[i-15]>>>3)+W[i-16]|0;
    let [a,c,d,e,f,g,h,j]=H;for(let i=0;i<64;i++){const t=j+(r(f,6)^r(f,11)^r(f,25))+(f&g^~f&h)+K[i]+W[i]|0,u=(r(a,2)^r(a,13)^r(a,22))+(a&c^a&d^c&d)|0;j=h;h=g;g=f;f=e+t|0;e=d;d=c;c=a;a=t+u|0}
    [a,c,d,e,f,g,h,j].forEach((x,i)=>H[i]=H[i]+x|0)}
   const o=new Uint8Array(32);H.forEach((x,i)=>new DataView(o.buffer).setInt32(i*4,x));return o}})();
const utf8=s=>new TextEncoder().encode(s);
const unb=s=>Uint8Array.from(atob(s.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));
const hex=b=>[...b].map(x=>x.toString(16).padStart(2,"0")).join("");
function ecVerify(data,sig){if(sig.length!=64)return false;const B=h=>BigInt("0x"+h),_0=BigInt(0),_1=BigInt(1),_2=BigInt(2),_3=BigInt(3),_4=BigInt(4),_8=BigInt(8);
  const p=B("ffffffff00000001000000000000000000000000ffffffffffffffffffffffff"),n=B("ffffffff00000000ffffffffffffffffbce6faada7179e84f3b9cac2fc632551");
  const G=[B("6b17d1f2e12c4247f8bce6e563a440f277037d812deb33a0f4a13945d898c296"),B("4fe342e2fe1a7f9b8ee7eb4a7c0f9e162bce33576b315ececbb6406837bf51f5"),_1],Q=[B("f27c9f5b7af79ca1eefe49ad7eb7a3cfe4209a402657a5794e7ce8eb1bb75066"),B("dbad8a5e16231d1d872bd71b2c112dd93bf37f44b873347e861a0bf3a51164e7"),_1];
  const M=(a,m)=>{a%=m;return a<_0?a+m:a},inv=(a,m)=>{let [x,y,u,v]=[M(a,m),m,_1,_0];while(x>_1){const q=y/x;[y,x]=[x,y%x];[v,u]=[u,v-q*u]}return M(u,m)};
  const dbl=([x,y,z])=>{if(!z)return[_0,_1,_0];const d=M(z*z,p),g=M(y*y,p),b=M(x*g,p),a=M(_3*(x-d)*(x+d),p),X=M(a*a-_8*b,p);return[X,M(a*(_4*b-X)-_8*g*g,p),M(_2*y*z,p)]};
  const add=(P,R)=>{if(!P[2])return R;if(!R[2])return P;const a=M(P[2]*P[2],p),b=M(R[2]*R[2],p),u=M(P[0]*b,p),v=M(R[0]*a,p),s=M(P[1]*b*R[2],p),t=M(R[1]*a*P[2],p);
    if(u==v)return s==t?dbl(P):[_0,_1,_0];const h=v-u,r=t-s,h2=M(h*h,p),h3=M(h2*h,p),w=M(u*h2,p),X=M(r*r-h3-_2*w,p);return[X,M(r*(w-X)-s*h3,p),M(h*P[2]*R[2],p)]};
  const r=B(hex(sig.slice(0,32))),s=B(hex(sig.slice(32)));if(r<=_0||s<=_0||r>=n||s>=n)return false;
  const w=inv(s,n),u1=M(B(hex(sha256(data)))*w,n).toString(2).padStart(256,"0"),u2=M(r*w,n).toString(2).padStart(256,"0"),GQ=add(G,Q);let P=[_0,_1,_0];
  for(let i=0;i<256;i++){P=dbl(P);const a=u1[i]=="1",b=u2[i]=="1";if(a&&b)P=add(P,GQ);else if(a)P=add(P,G);else if(b)P=add(P,Q)}
  if(!P[2])return false;const z=inv(P[2],p);return M(M(P[0]*z*z,p),n)==r}

/* --- Mã máy --- */
const LS={g:k=>{try{return localStorage.getItem(k)}catch(e){return null}},s:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},d:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const MAMAY=(()=>{let s="";
  try{if(window.MayAndroid)s="a"+MayAndroid.id()}catch(e){}
  if(!s){const m=location.hash.match(/m=([\w-]{8,})/);if(m)s="w"+m[1]}
  if(!s){s=LS.g("toan4_may");if(!s){s="r"+hex(crypto.getRandomValues(new Uint8Array(12)));LS.s("toan4_may",s)}}
  const A="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",c=[...sha256(utf8("toan4:"+s))].slice(0,8).map(x=>A[x&31]).join("");return c.slice(0,4)+"-"+c.slice(4)})();

/* --- Đọc mã kích hoạt: T4.<nội dung>.<chữ ký>; nội dung = mã máy|hạn dùng|tên --- */
function docMa(txt){const m=String(txt||"").replace(/\s+/g,"").match(/T4\.([\w-]+)\.([\w-]{86})/);
  if(!m)return{loi:"Mã chưa đúng. Hãy sao chép toàn bộ mã, bắt đầu bằng T4."};
  let d;try{const b=unb(m[1]);if(!ecVerify(utf8("T4."+m[1]),unb(m[2])))throw 0;d=new TextDecoder().decode(b).split("|")}catch(e){return{loi:"Mã không hợp lệ hoặc bị sao chép thiếu."}}
  const [may,han,ten]=d;
  if(may!="*"&&may!=MAMAY)return{loi:`Mã này cấp cho máy khác (${may}). Mã máy này là ${MAMAY}.`};
  const t=new Date(),nay=t.getFullYear()*1e4+(t.getMonth()+1)*100+t.getDate();
  if(+han&&nay>+han)return{loi:`Mã đã hết hạn ngày ${ngay(han)}.`,het:true};
  return{ok:true,ma:m[0],han:+han,ten:ten||""}}
const ngay=h=>{h=String(h);return `${h.slice(6)}/${h.slice(4,6)}/${h.slice(0,4)}`};
let PRO=docMa(LS.g("toan4_pro"));
const isPro=()=>!!PRO.ok;

/* --- Phần câu hỏi mở cho bản Free: lấy đều theo dạng và giai đoạn, cố định --- */
const FREEBANK=(()=>{const c={};rnd=seeded(4);const L=shuffle(BANK);rnd=Math.random;return L.filter(q=>{const k=q.topic+q.term;c[k]=(c[k]||0)+1;return c[k]<=(FREE.lock.includes(q.topic)?FREE.moiKho:FREE.moi)})})();
const bank=()=>isPro()?BANK:FREEBANK;
const khoaDe=k=>!isPro()&&!FREE.exams.includes(k),khoaDang=k=>!isPro()&&FREE.lock.includes(k);
const khoaTuan=w=>!isPro()&&w>FREE.tuan,khoaTV=k=>!isPro()&&!FREE.tv.includes(k),khoaHSG=k=>!isPro()&&!FREE.hsg.includes(k);
const khoaBai=b=>!isPro()&&!TOANW.slice(0,FREE.tuan).flat().includes(+b);

/* --- Hộp thoại kích hoạt --- */
function moPro(vi){let d=document.getElementById("pro");if(!d){d=document.createElement("div");d.id="pro";d.className="pm";document.body.append(d);d.onclick=e=>{if(e.target==d)dongPro()}}
  const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1),tab=ios&&!navigator.standalone;
  d.innerHTML=`<div class="pb" role="dialog" aria-modal="true" aria-label="Bản Pro"><button class="px" onclick="dongPro()" aria-label="Đóng">✕</button>`+(isPro()?
   `<h2>Bản Pro đã kích hoạt</h2><p>${PRO.ten?`Cấp cho: <b id="pten"></b><br>`:""}Hạn dùng: <b>${PRO.han?ngay(PRO.han):"không giới hạn"}</b><br>Mã máy: <b>${MAMAY}</b></p>`
   :`<h2>Nâng cấp bản Pro</h2>${vi?`<p class="pv">${vi}</p>`:""}
    <ul><li>Bài làm theo ngày và theo tuần đủ 35 tuần, cả Toán và Tiếng Việt</li><li>Đủ 17 chủ đề Tiếng Việt, 70 bài đọc hiểu, 35 đề viết</li><li>11 chuyên đề Toán nâng cao và đề thử sức học sinh giỏi</li><li>Toàn bộ ${fmt(BANK.length)} câu hỏi Toán (bản Free có ${fmt(FREEBANK.length)} câu)</li><li>Đủ 4 đề thi thử: giữa kì, cuối kì của cả hai học kì</li><li>Tự nhập phép chia để luyện từng bước</li></ul>
    ${tab?`<p class="pv">Trên iPhone, iPad: hãy thêm app vào MH chính trước, rồi mở app từ biểu tượng để kích hoạt.</p>`:""}
    <p><b>1.</b> Gửi mã máy này cho <b>${LIENHE}</b>:</p><div class="mm"><b>${MAMAY}</b><button class="chk" onclick="chepMa(this)">Sao chép</button></div>
    <p><b>2.</b> Dán mã kích hoạt nhận được vào đây:</p><textarea id="pma" rows="3" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Mã kích hoạt" placeholder="T4...."></textarea><p class="pe" id="pe" role="alert"></p>
    <button class="btn green" onclick="kichHoat()">Kích hoạt</button>`)+`</div>`;
  if(isPro()&&PRO.ten)document.getElementById("pten").textContent=PRO.ten;d.hidden=false}
function dongPro(){const d=document.getElementById("pro");if(d)d.hidden=true}
function kichHoat(){const r=docMa(document.getElementById("pma").value);if(!r.ok){document.getElementById("pe").textContent=r.loi;return}
  PRO=r;LS.s("toan4_pro",r.ma);if(!S)home();moPro()}
function chepMa(b){const ok=()=>{b.textContent="Đã chép";setTimeout(()=>b.textContent="Sao chép",1500)};
  const cu=()=>{const t=document.createElement("textarea");t.value=MAMAY;document.body.append(t);t.select();try{if(document.execCommand("copy"))ok()}catch(e){}t.remove()};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(MAMAY).then(ok,cu);else cu()}
