const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element {
  constructor(){this.classList={add(){},remove(){},toggle(){}};this.style={};this.dataset={};this.children=[];this.attributes={};this.handlers={};this.hidden=false;this.innerHTML='';}
  setAttribute(k,v){this.attributes[k]=v} removeAttribute(k){delete this.attributes[k]}
  append(...x){this.children.push(...x)} replaceChildren(...x){this.children=x}
  addEventListener(k,v){this.handlers[k]=v} querySelector(s){return s==='.actions'||s==='.visual'?new Element():null}
}
const seenImages=new Map();
const crypto=require('node:crypto');
for(const name of ['culture','sales','advanced-layout','customer-heart','layout','cashier']){
  const elements=Object.fromEntries(['#tree-nav','#menu','.menu-toggle','#content','#prev','#next','#count','#dots'].map(k=>[k,new Element()]));
  const created=[];
  const document={querySelector:s=>elements[s],querySelectorAll:()=>[],createElement:tag=>{const el=new Element();el.tag=tag;created.push(el);return el},addEventListener(){}};
  const context={document,history:{replaceState(){}},location:{hash:''},console,Set};
  const supplemental=[...(name==='layout'?['layout-updates.js']:name==='cashier'?['cashier-additions.js']:name==='culture'?['culture-additions.js','culture-enrichment.js']:name==='sales'?['sales-additions.js','sales-enrichment.js']:[]),`${name}-images.js`];
  const script=name==='layout'?'layout.js':name==='cashier'?'cashier.js':'academy-course.js';
  vm.runInNewContext(fs.readFileSync(`dist/${name}-data.js`,'utf8')+'\n'+supplemental.map(file=>fs.readFileSync(`dist/${file}`,'utf8')).join('\n')+'\n'+fs.readFileSync(`dist/${script}`,'utf8')+'\n;globalThis.testGroups=COURSE;globalThis.testSources=SOURCES;',context);
  assert(elements['#content'].children.length,`${name} renders cover`);
  elements['#next'].handlers.click();
  assert(elements['#content'].children.length,`${name} renders lesson`);
  assert.match(elements['#count'].textContent,/صفحه/);
  for(const group of context.testGroups)for(const slide of group.slides){
    if((name==='advanced-layout'&&['برچسب و ظاهر کالا','چرا چیدمان مهم است؟','گپ‌گیری قفسه','چیدمان وزنی'].includes(slide[0]))||(name==='layout'&&slide[0]==='مشاهدهٔ واقعی مسیر')||(name==='culture'&&slide[0]==='مدل کوه یخ')){
      assert.equal(slide[2],'',`${name}: ${slide[0]} should use its section icon`);
      continue;
    }
    assert(slide[2],`${name}: ${slide[0]} needs an image`);
    const folder=name==='layout'||name==='cashier'?name:'academy';
    const imagePath=`dist/images/${folder}/${slide[2]}`;
    assert(fs.existsSync(imagePath),`${name}: missing ${imagePath}`);
    const digest=crypto.createHash('sha256').update(fs.readFileSync(imagePath)).digest('hex');
    assert(!seenImages.has(digest),`${name}: ${slide[0]} repeats ${seenImages.get(digest)}`);
    seenImages.set(digest,`${name}: ${slide[0]}`);
  }
  if(name==='culture'){
    const slides=context.testGroups.flatMap(group=>group.slides);
    const videos=slides.filter(slide=>slide[6]?.url);
    assert.equal(videos.length,4);
    assert(slides.every(slide=>context.testSources[slide[3]]));
    assert(videos.every(slide=>new URL(slide[6].url).hostname==='www.youtube.com'),'All culture videos link to YouTube');
    assert(slides.every(slide=>(slide[1].match(/[.؟!]/g)||[]).length>=4),'Every culture lesson has at least four sentences');
    const notesContext={};vm.runInNewContext(fs.readFileSync('dist/culture-more-data.js','utf8')+';globalThis.notes=CULTURE_MORE;',notesContext);
    assert(slides.filter(slide=>slide[8]).every(slide=>notesContext.notes[slide[8]]),'Every further-reading topic exists');
    assert.equal(new Set(videos.map(slide=>slide[6].url)).size,4);
    const count=context.testGroups.length+slides.length;
    for(let i=2;i<count;i++)elements['#next'].handlers.click();
    const links=created.filter(el=>el.tag==='a'&&el.className==='play video-external');
    assert.equal(links.length,4);
    assert(links.every(link=>link.target==='_blank'&&link.rel==='noopener noreferrer'));
    assert(created.filter(el=>el.tag==='a'&&el.className==='culture-more').length>=30);
    console.log('Culture:',context.testGroups.length,'sections,',slides.length,'lessons, four video links');
  }
  if(name==='sales'){
    const slides=context.testGroups.flatMap(group=>group.slides);
    const videos=slides.filter(slide=>slide[6]?.url);
    assert.equal(videos.length,4);
    assert(videos.every(slide=>new URL(slide[6].url).hostname==='www.youtube.com'));
    assert(slides.every(slide=>context.testSources[slide[3]]));
    assert(slides.every(slide=>(slide[1].match(/[.؟!]/g)||[]).length>=4),'Every sales lesson has at least four sentences');
    const notesContext={};vm.runInNewContext(fs.readFileSync('dist/sales-more-data.js','utf8')+';globalThis.notes=SALES_MORE;',notesContext);
    assert(slides.filter(slide=>slide[8]).every(slide=>notesContext.notes[slide[8]]));
    const count=context.testGroups.length+slides.length;
    for(let i=2;i<count;i++)elements['#next'].handlers.click();
    assert.equal(created.filter(el=>el.tag==='a'&&el.className==='play video-external').length,4);
    assert(created.filter(el=>el.tag==='a'&&el.className==='culture-more').every(el=>el.href.startsWith('sales-more.html?')));
    console.log('Sales:',context.testGroups.length,'sections,',slides.length,'lessons, four YouTube links');
  }
  console.log(name,'cover and lesson rendered');
}

for(const topic of ['psych','not-a-topic']){
  const selectors=['#title','#heading','#text','#source','#previous','#next','#back','#count'];
  const elements=Object.fromEntries(selectors.map(key=>[key,new Element()]));
  elements['#source'].parentElement=new Element();
  const context={document:{querySelector:key=>elements[key]},location:{search:`?topic=${topic}&slide=14`},URLSearchParams};
  vm.runInNewContext(fs.readFileSync('dist/culture-more-data.js','utf8')+'\n'+fs.readFileSync('dist/culture-more.js','utf8'),context);
  assert.equal(elements['#back'].href,'culture.html#slide-14');
  if(topic==='psych'){
    assert.match(elements['#source'].href,/cipd\.org/);
    assert.equal(elements['#previous'].disabled,true);
    elements['#next'].handlers.click();
    assert.equal(elements['#next'].disabled,true);
    elements['#previous'].handlers.click();
    assert.equal(elements['#previous'].disabled,true);
  }else assert.equal(elements['#source'].parentElement.hidden,true);
}
console.log('Culture further-reading navigation, fallback and return link passed.');
{
  const selectors=['#title','#heading','#text','#source','#previous','#next','#back','#count'];
  const elements=Object.fromEntries(selectors.map(key=>[key,new Element()]));elements['#source'].parentElement=new Element();
  const context={document:{querySelector:key=>elements[key]},location:{search:'?topic=consult&slide=14'},URLSearchParams};
  vm.runInNewContext(fs.readFileSync('dist/sales-more-data.js','utf8')+'\n'+fs.readFileSync('dist/sales-more.js','utf8'),context);
  assert.equal(elements['#back'].href,'sales.html#slide-14');assert.match(elements['#source'].href,/salesforce\.com/);
  elements['#next'].handlers.click();assert.equal(elements['#next'].disabled,true);
  elements['#previous'].handlers.click();assert.equal(elements['#previous'].disabled,true);
  console.log('Sales further-reading navigation and return link passed.');
}
