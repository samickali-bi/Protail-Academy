'use strict';
const params=new URLSearchParams(location.search);
const topic=params.get('topic');
const item=Object.hasOwn(SALES_MORE,topic)?SALES_MORE[topic]:null;
const title=document.querySelector('#title'),heading=document.querySelector('#heading'),text=document.querySelector('#text'),source=document.querySelector('#source'),previous=document.querySelector('#previous'),next=document.querySelector('#next'),back=document.querySelector('#back'),count=document.querySelector('#count');
const slide=params.get('slide');
back.href=/^\d+$/.test(slide||'')?`sales.html#slide-${slide}`:'sales.html';
let index=0;
function show(){
  if(!item){title.textContent='مطلب پیدا نشد';heading.textContent='';text.textContent='از دکمهٔ بازگشت برای ادامهٔ درس استفاده کنید.';source.parentElement.hidden=true;previous.hidden=true;next.hidden=true;count.textContent='';return}
  title.textContent=item.title;heading.textContent=item.pages[index][0];text.textContent=item.pages[index][1];
  source.href=item.url;source.textContent=item.name;previous.disabled=index===0;next.disabled=index===item.pages.length-1;
  count.textContent=`صفحهٔ ${(index+1).toLocaleString('fa-IR')} از ${item.pages.length.toLocaleString('fa-IR')}`;
}
previous.addEventListener('click',()=>{if(index>0){index--;show()}});
next.addEventListener('click',()=>{if(item&&index<item.pages.length-1){index++;show()}});
show();
