// منطق مشترک صفحه کاربران و پنل مدیر
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fa=n=>Number(n).toLocaleString("fa-IR");
// ===== اطلاعات فروشگاه (اینجا ویرایش کنید) =====
const SHOP={city:"ایلام",address:"خیابان شهید سمندری، سر کوچه آهنگ، نبش گالری دختر خوب",phone:"",
  tg:"ali_yaghoobi110",bale:"ali_yaghoobi110",channel:"shazdekocholobook",
  balad:"https://balad.ir/p/کتاب-فروشی-شازده-کوچولو-ilam_cultural-goods-store-1JjQunWfntUrkZ",
  map:"https://www.google.com/maps?q=33.63977,46.43133"};
// آدرس Web App گوگل (راهنما: GOOGLE-SETUP.md)
const API_URL="https://script.google.com/macros/s/AKfycbxDsoKchvn0SnWa7vu_TZX9QSSAyNUBYG-RVRnerS-_XYsDXh0a73DZo_aq_xudn6G7Rw/exec";
async function api(body){const r=await fetch(API_URL,{method:"POST",body:JSON.stringify({...body,key:sessionStorage.getItem("pk")})});return r.json()}
let books=[],log=[];
async function loadData(){
  try{
    const k=new AbortController();setTimeout(()=>k.abort(),12000);
    const r=await fetch(API_URL+"?t="+Date.now(),{signal:k.signal});
    const d=await r.json();
    if(!Array.isArray(d))throw new Error("bad data");
    books=d;window.loadErr=false;
  }catch(e){console.error(e);if(!books.length)window.loadErr=true}
}
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove("on"),2600)}
function pager(el,page,pages,go){el.innerHTML="";if(pages<2)return;
  const add=(t,p,on,dis)=>{const b=document.createElement("button");b.textContent=t;if(on)b.className="on";b.disabled=!!dis;if(!dis)b.onclick=()=>go(p);el.appendChild(b)};
  add("‹ قبلی",page-1,0,page<=1);let last=0;
  for(let p=1;p<=pages;p++)if(p==1||p==pages||Math.abs(p-page)<=1){if(p-last>1)add("…",0,0,1);add(fa(p),p,p==page);last=p}
  add("بعدی ›",page+1,0,page>=pages)}