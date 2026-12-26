/* Cài app lên màn hình chính (chỉ hiện khi mở bằng đường link https) */
(()=>{
 if(location.protocol=="file:"||!("serviceWorker" in navigator))return;
 navigator.serviceWorker.register("sw.js").catch(()=>{});
 if(matchMedia("(display-mode:standalone)").matches||navigator.standalone)return;
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform=="MacIntel"&&navigator.maxTouchPoints>1);
 const box=document.createElement("div");box.className="cai";box.hidden=true;document.body.append(box);
 const show=(t,btn)=>{box.innerHTML=`<img src="icons/icon-192.png" alt=""><div>${t}</div>${btn?`<button class="chk">Cài app</button>`:""}<button class="x" aria-label="Đóng">✕</button>`;box.hidden=false;
  box.querySelector(".x").onclick=()=>{box.hidden=true;try{sessionStorage.setItem("caiX","1")}catch(e){}}};
 let off=false;try{off=!!sessionStorage.getItem("caiX")}catch(e){}
 if(off)return;
 if(ios)show(`<b>Cài app lên iPhone, iPad</b><br>Mở trang này bằng Safari, bấm nút Chia sẻ (ô vuông có mũi tên lên), chọn <b>Thêm vào MH chính</b>, rồi bấm <b>Thêm</b>.`);
 addEventListener("beforeinstallprompt",e=>{e.preventDefault();show("<b>Cài app Ôn tập lớp 4</b><br>Mở nhanh từ màn hình, dùng được khi không có mạng.",true);
  box.querySelector(".chk").onclick=()=>{e.prompt();box.hidden=true}});
 addEventListener("appinstalled",()=>box.hidden=true);
})();
