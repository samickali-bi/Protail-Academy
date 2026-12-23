'use strict';

const screens={login:document.querySelector('#login-screen'),loading:document.querySelector('#loading-screen'),home:document.querySelector('#home-screen'),courseLoading:document.querySelector('#course-loading-screen')};
const form=document.querySelector('#login-form');
const username=document.querySelector('#username');
const fields=[...document.querySelectorAll('.pin-fields input')];
const statusIcon=document.querySelector('#pin-status');
const pinWrap=document.querySelector('.pin-wrap');
const message=document.querySelector('#form-message');
const submit=document.querySelector('#login-button');
const progress=document.querySelector('#progress');
const fill=document.querySelector('#progress-fill');
const animationDuration=9000;
const demoUsers={Alireza:'\u0639\u0644\u06cc\u0631\u0636\u0627',Nima:'\u0646\u06cc\u0645\u0627',Mehdi:'\u0645\u0647\u062f\u06cc'};
let loadingTimer,progressTimer,verificationTimer;

function showScreen(name){
  Object.entries(screens).forEach(([key,element])=>{element.hidden=key!==name});
  if(name==='home'){const account=sessionStorage.getItem('protail-demo-user');document.querySelector('#home-title').textContent='\u0633\u0644\u0627\u0645\u060c '+(demoUsers[account]||demoUsers.Alireza)+'!'}
  document.title=name==='login'?'پروتیل آکادمی | ورود':'پروتیل آکادمی';
}
function asciiDigits(text){
  return String(text).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x06f0)).replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x0660)).replace(/[^0-9]/g,'');
}
function clearStatus(){
  clearTimeout(verificationTimer);submit.disabled=false;
  statusIcon.className='pin-status';statusIcon.textContent='';pinWrap.classList.remove('invalid');
  message.textContent='';message.classList.remove('success');
}
function putDigits(start,text){
  const digits=asciiDigits(text).slice(0,fields.length-start);
  if(!digits)return false;
  [...digits].forEach((digit,offset)=>{fields[start+offset].value=digit});
  fields[Math.min(start+digits.length,fields.length-1)].focus();clearStatus();return true;
}
fields.forEach((field,index)=>{
  field.addEventListener('input',()=>{
    const digits=asciiDigits(field.value);
    field.value='';
    if(digits)putDigits(index,digits);
    else clearStatus();
  });
  field.addEventListener('paste',event=>{
    event.preventDefault();putDigits(index,event.clipboardData.getData('text'));
  });
  field.addEventListener('keydown',event=>{
    if(event.key==='Backspace'&&!field.value&&index>0){fields[index-1].value='';fields[index-1].focus();clearStatus();event.preventDefault()}
    if(event.key==='ArrowLeft'&&index>0){fields[index-1].focus();event.preventDefault()}
    if(event.key==='ArrowRight'&&index<fields.length-1){fields[index+1].focus();event.preventDefault()}
  });
  field.addEventListener('focus',()=>field.select());
});
username.addEventListener('input',clearStatus);

function startLoading(){
  showScreen('loading');
  const holder=document.querySelector('#loading-image');holder.replaceChildren();
  const image=document.createElement('img');image.alt='انیمیشن لوگوی پروتیل آکادمی';
  fill.style.transition='none';fill.style.width='0%';progress.setAttribute('aria-valuenow','0');
  let started=false;
  function beginProgress(){
    if(started)return;started=true;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{fill.style.transition=`width ${animationDuration}ms linear`;fill.style.width='100%'}));
    const startTime=performance.now();
    progressTimer=setInterval(()=>progress.setAttribute('aria-valuenow',String(Math.min(100,Math.floor((performance.now()-startTime)/animationDuration*100)))),200);
    loadingTimer=setTimeout(()=>{clearInterval(progressTimer);progress.setAttribute('aria-valuenow','100');sessionStorage.setItem('protail-demo-session','1');showScreen('home')},animationDuration);
  }
  image.addEventListener('load',beginProgress,{once:true});
  image.addEventListener('error',()=>{image.alt='لوگوی آکادمی در دسترس نیست';beginProgress()},{once:true});
  holder.append(image);image.src=`assets/protail-academy-preview.gif?run=${Date.now()}`;
}
form.addEventListener('submit',event=>{
  event.preventDefault();clearStatus();
  const account=username.value.trim();
  const correct=Object.hasOwn(demoUsers,account)&&fields.map(field=>field.value).join('')==='123456';
  statusIcon.classList.add('checking');submit.disabled=true;
  message.textContent='در حال بررسی اطلاعات ورود...';
  verificationTimer=setTimeout(()=>{
    statusIcon.classList.remove('checking');
    if(correct)sessionStorage.setItem('protail-demo-user',account);
    statusIcon.classList.add(correct?'success':'error');statusIcon.textContent=correct?'✓':'×';
    message.textContent=correct?'اطلاعات ورود تأیید شد.':'نام کاربری یا رمز عبور درست نیست.';
    if(!correct){pinWrap.classList.add('invalid');submit.disabled=false;return}
    message.classList.add('success');verificationTimer=setTimeout(startLoading,700);
  },2000);
});
document.querySelector('#logout').addEventListener('click',()=>{
  clearTimeout(loadingTimer);clearInterval(progressTimer);sessionStorage.removeItem('protail-demo-session');sessionStorage.removeItem('protail-demo-user');
  form.reset();clearStatus();submit.disabled=false;showScreen('login');username.focus();
});
if(sessionStorage.getItem('protail-demo-session')==='1')showScreen('home');else showScreen('login');

// All course cards share this transition, including cards added later.
screens.home.addEventListener('click', event => {
  const card = event.target.closest('.course-card');
  if (!card || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || card.target || card.hasAttribute('download')) return;
  event.preventDefault();
  showScreen('courseLoading');
  setTimeout(() => { window.location.href = card.href; }, 3000);
});
window.addEventListener('pageshow', event => {
  if (event.persisted && sessionStorage.getItem('protail-demo-session') === '1') showScreen('home');
});

const sideMain=document.querySelector('#side-main');
const sideViews=[...document.querySelectorAll('.side-view')];
let sideTrigger;
document.querySelectorAll('[data-side-view]').forEach(button=>button.addEventListener('click',()=>{
  const target=document.querySelector('#side-'+button.dataset.sideView);
  sideTrigger=button;sideMain.hidden=true;
  sideViews.forEach(view=>{view.hidden=view!==target});
  target.querySelector('h2').focus();
}));
document.querySelectorAll('.side-back').forEach(button=>button.addEventListener('click',()=>{
  sideViews.forEach(view=>{view.hidden=true});sideMain.hidden=false;
  if(sideTrigger)sideTrigger.focus();
}));
document.querySelectorAll('.side-form').forEach(sideForm=>sideForm.addEventListener('submit',event=>{
  event.preventDefault();
  sideForm.querySelector('.side-status').textContent='امکان ارسال هنوز فعال نشده است. لطفاً بعداً دوباره تلاش کنید.';
}));
