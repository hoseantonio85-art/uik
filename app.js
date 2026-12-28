'use strict';
const byId=id=>document.getElementById(id);
const sidebar=byId('sidebar'),nav=byId('nav'),search=byId('search'),content=byId('content'),workspace=byId('workspace'),gallery=byId('gallery'),frame=gallery.querySelector('iframe'),galleryBar=byId('gallery-bar'),menuButton=sidebar.querySelector('.menu-toggle');
const repository='https://github.com/hoseantonio85-art/uik/blob/main/';
let sections=[],entries=[],sectionMap=new Map(),entryMap=new Map();
const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=text;return x};
const link=(text,id,cls)=>{const a=el('a',cls,text);a.href='#'+encodeURIComponent(id);return a};
const external=(text,url)=>{const a=el('a','link',text);a.href=url;a.target='_blank';a.rel='noopener';return a};
const count=(n,label)=>el('span','count',label?label+' · '+n:String(n));
const tag=(text,style,description)=>{const span=el('span','tag'+(style?' '+style:''),text);if(description)span.title=description;return span};
function currentId(){try{return decodeURIComponent(location.hash.slice(1))||'components'}catch{return 'components'}}
function currentSection(key=currentId()){return sectionMap.get(key)||sectionMap.get(entryMap.get(key)?.section)}
function setMenu(open){sidebar.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open))}
menuButton.addEventListener('click',()=>setMenu(!sidebar.classList.contains('open')));
sidebar.addEventListener('click',e=>{if(e.target.closest('a[href^="#"]'))setMenu(false)});
function groups(items){
 const result=new Map();
 for(const entry of items){const group=entry.group||'';if(!result.has(group))result.set(group,[]);result.get(group).push(entry)}
 const order=['Галереи','Поверхности и компоновка','Действия и поля','Выбор и фильтрация','Данные и типографика','Обратная связь','Окна и подсказки','Примеры сборок','Списки и реестры','Модалки и формы','Аналитические блоки',''];
 return [...result].sort((a,b)=>order.indexOf(a[0])-order.indexOf(b[0]));
}
function matches(entry,term){return !term||[entry.title,entry.id,entry.group,entry.summary,...(entry.body||[])].filter(Boolean).join(' ').toLowerCase().includes(term)}
let previousNavContext="";
function renderNav(){
 const key=currentId(),activeSection=currentSection(key),term=search.value.trim().toLowerCase();
 const sectionList=el('div','nav-sections'),entryList=el('div','nav-entries');
 const navContext=term?'search:'+term:'section:'+activeSection?.id;
 const oldScroll=navContext===previousNavContext?(nav.querySelector('.nav-entries')?.scrollTop||0):0;
 previousNavContext=navContext;
 let total=0;
 for(const section of sections){
  const all=entries.filter(x=>x.section===section.id),found=all.filter(x=>matches(x,term)),sectionMatches=term&&[section.name,section.summary].join(' ').toLowerCase().includes(term);
  const a=link(section.name,section.id,'section-link');
  if(key===section.id){a.classList.add('active');a.setAttribute('aria-current','page')}
  else if(activeSection?.id===section.id)a.classList.add('trail');
  a.append(el('span','nav-count',String(term?found.length:all.length)));sectionList.append(a);
  if(term?(found.length||sectionMatches):activeSection?.id===section.id){
    total+=(found.length||(sectionMatches?1:0));
    if(term)entryList.append(el('div','nav-group',section.name));
    for(const [name,items] of groups(found)){
      if(name)entryList.append(el('div','nav-group',name));
      for(const entry of items){const item=link('',entry.id,'nav-item');if(entry.publication==='gallery')item.append(el('span','nav-dot'));item.append(document.createTextNode(entry.title));if(key===entry.id){item.classList.add('active');item.setAttribute('aria-current','page')}entryList.append(item)}
    }
  }
 }
 if(!entryList.children.length&&!term){const section=currentSection(key);if(section?.id==='scenarios')entryList.append(el('p','muted','Полные сценарии пока не опубликованы'))}
 nav.replaceChildren(sectionList,entryList);entryList.scrollTop=oldScroll;
 entryList.hidden=entryList.children.length===0;byId('no-results').hidden=!term||total>0;
}
function crumb(section,entry){
 const x=el('div','breadcrumb');x.append(link('UIK','components'));
 if(section){x.append(el('span','sep','/'),entry?link(section.name,section.id):el('span','',section.name))}
 if(entry)x.append(el('span','sep','/'),el('span','',entry.title));return x;
}
function heading(section,entry){
 const head=el('header','docs-head');head.append(crumb(section,entry),el('h1','',entry?.title||section.name));return head;
}
function summaryOf(entry){return entry.summary||(entry.body||[]).find(x=>!x.startsWith('## '))||''}
function entryCard(entry){
 const isGallery=entry.publication==='gallery',a=link('',entry.id,'entry-card'+(isGallery?' gallery-entry':''));
 const top=el('div','entry-top');top.append(el('span','entry-name',entry.title),el('span','arrow','↗'));a.append(top);
 const summary=summaryOf(entry);if(summary)a.append(el('p','entry-description',summary));
 const meta=el('div','entry-meta');meta.append(tag(isGallery?'Галерея':'Описание',isGallery?'green':''));
 if(isGallery&&entry.designStatus)meta.append(tag(entry.designStatus,'','Концепция согласована; соответствие актуальному frontend требует проверки.'));
 a.append(meta);return a;
}
function relatedBlock(ids,title='Связанные материалы'){
 const items=ids.map(id=>entryMap.get(id)).filter(Boolean);if(!items.length)return null;
 const x=el('section','related'),links=el('div','related-links');x.append(el('h2','',title));
 for(const item of items)links.append(link(item.title,item.id));x.append(links);return x;
}
function showSection(section){
 content.replaceChildren(crumb(section));
 const items=entries.filter(x=>x.section===section.id),row=el('div','heading-row');row.append(el('h1','',section.name),count(items.length,'Материалы'));content.append(row,el('p','intro',section.summary));
 if(!items.length){
   const empty=el('div','empty-state');empty.append(el('h2','','Полные сценарии пока не опубликованы'),el('p','','Для будущих сценариев уже есть описания отдельных композиций и паттернов взаимодействия.'));content.append(empty);
   const refs=relatedBlock(['entity-registry','large-modals','drawers','related-objects','modal-dialogs'],'Материалы для сборки сценариев');if(refs)content.append(refs);return;
 }
 for(const [name,groupItems] of groups(items)){
   const block=el('section','group'),title=el('div','group-heading');
   if(name){title.append(el('h2','',name),count(groupItems.length));block.append(title)}
   const grid=el('div','cards'+(name==='Галереи'?' gallery-cards':''));
   for(const entry of groupItems)grid.append(entryCard(entry));block.append(grid);content.append(block)
 }
}
function showDocument(entry,section){
 content.replaceChildren();
 const head=heading(section,entry),meta=el('div','docs-links');meta.append(tag('Описание'));
 if(entry.implementation==='unverified')meta.append(tag('Требует сверки','amber','Публичная выдержка; актуальность реализации, API и токенов ещё не подтверждена.'));
 meta.append(external('Markdown ↗',repository+entry.doc));head.append(meta);content.append(head);
 const body=el('article','docs-body');
 for(const line of entry.body||[]){
   if(line.startsWith('## '))body.append(el('h2','',line.slice(3)));
   else if(/^(Что проверить|Как выбрать|Проверка)\. /.test(line)){
     body.append(el('h2','',line.split('.')[0]),el('p','',line.slice(line.indexOf('.')+2)))
   }else body.append(el('p','',line));
 }
 content.append(body);const related=relatedBlock(entry.related||[]);if(related)content.append(related);
}
function showGallery(entry,section){
 galleryBar.replaceChildren(crumb(section,entry));
 const meta=el('div','entry-meta');
 if(entry.designStatus)meta.append(tag(entry.designStatus,'green','Концепция согласована; актуальный frontend требует проверки.'));
 meta.append(tag('API не проверен','amber'),external('Спецификация ↗',repository+entry.doc));galleryBar.append(meta);
 frame.title='Галерея '+entry.title;
 if(frame.getAttribute('src')!==entry.path)frame.setAttribute('src',entry.path)
}
function showNotFound(){
 content.replaceChildren(el('h1','','Материал не найден'),el('p','intro','Выберите раздел или воспользуйтесь поиском.'));
 const x=el('div','docs-links');x.append(link('Открыть Components','components','link'));content.append(x)
}
function route(){
 const id=currentId(),entry=entryMap.get(id),section=currentSection(id),isGallery=entry?.publication==='gallery';
 byId('loader').hidden=true;gallery.hidden=!isGallery;content.hidden=!!isGallery;
 if(isGallery)showGallery(entry,section);else if(entry)showDocument(entry,section);else if(section)showSection(section);else showNotFound();
 document.title=(entry?.title||section?.name||'Каталог')+' · UIK';workspace.scrollTop=0;renderNav();
}
async function start(){
 try{
  const response=await fetch('catalog.json',{cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);
  const catalog=await response.json();sections=catalog.sections;entries=catalog.entries;
  sectionMap=new Map(sections.map(x=>[x.id,x]));entryMap=new Map(entries.map(x=>[x.id,x]));
  search.addEventListener('input',renderNav);window.addEventListener('hashchange',route);route();
 }catch(error){const loader=byId('loader');loader.textContent='Не удалось загрузить каталог. ';const retry=el('button','','Повторить');retry.addEventListener('click',()=>location.reload());loader.append(retry);console.error(error)}
}
start();
