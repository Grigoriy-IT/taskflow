'use strict';
const p=document.getElementById('panel');
const body=p.querySelector('.panel-body');
const title=document.getElementById('panel-title');
const lead=document.getElementById('panel-lead');
const content=document.getElementById('panel-content');
const actions=document.getElementById('panel-actions');
const menu=document.getElementById('mobile-nav');
const toggle=document.querySelector('.menu-toggle');
const narrow=matchMedia('(max-width: 890px)');
const demoFile=window.TASKFLOW_DEMO ? URL.createObjectURL(new Blob([window.TASKFLOW_DEMO],{type:'text/html;charset=utf-8'})) : 'demo.html';
document.querySelectorAll('a[download]').forEach(a=>{a.href=demoFile;});
let opener=null, fromBackdrop=false;
const price={
 basic:['Базовый','4 990 ₽',['Модель для одного пользователя','Основные функции','Обновления на один год в примере']],
 pro:['Профессиональный','9 990 ₽',['Модель для команды до пяти человек','Расширенные функции','Обновления на два года в примере']],
 business:['Бизнес','от 24 990 ₽',['Модель для компании от десяти пользователей','Роли и права доступа','Персональная поддержка в примере']]
};
const lists={
 docs:{title:'Документация',lead:'Быстрый старт в офлайн-песочнице.',items:[
  ['Скачайте файл','Кнопка «Скачать интерфейс» сохраняет TaskFlow-Interactive.html. Откройте его в браузере: установка, подключение к интернету и регистрация не нужны.'],
  ['Попробуйте доску','Выберите проект и смените статус задачи. Счётчик прогресса обновится сразу.'],
  ['Сбросьте пример','Данные вымышлены. Изменения хранятся до перезагрузки файла и никуда не отправляются. Коммерческая лицензия не активируется.']
 ]},
 features:{title:'Возможности TaskFlow',lead:'Что можно попробовать сейчас и что предусмотрено концептом.',items:[
  ['В интерактивной версии','Три проекта, фильтр статусов и интерактивная доска. Можно менять статусы и видеть долю завершённых задач.'],
  ['В концепте','Работа с ролями и доступами, аналитика проектов и автоматизация повторяющихся действий. Эти функции не подключены в офлайн-примере.']
 ]},
 contact:{title:'Контакты',lead:'Это концепт. Отдела продаж и приёма заявок нет.',items:[
  ['Чтобы изучить возможности','Откройте интерактивную доску или инструкцию. Файлы работают локально и не требуют контактных данных.']
 ]}
};
function add(parent,tag,text,klass){
 const el=document.createElement(tag); if(klass)el.className=klass;if(text)el.textContent=text;parent.append(el);return el;
}
function makeLink(label,href,kind){
 const el=add(actions,'a',label,'btn '+kind); el.href=href;return el;
}
function menuState(open,chair=false){
 menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
 toggle.querySelector('.sr-only').textContent=open?'Закрыть меню':'Открыть меню';
 if(chair)toggle.focus();
}
function render(mode){
 const item=lists[mode];content.replaceChildren();actions.replaceChildren();
 if(item){
  title.textContent=item.title;lead.textContent=item.lead;
  const dl=add(content,'dl');
  for(const [name,text] of item.items){const block=add(dl,'div');add(block,'dt',name);add(block,'dd',text);}
 }else{
  const [name,sum,items]=price[mode];
  title.textContent='Тариф «'+name+'»';lead.textContent='Пример цен, не оферта. Оплата, активация и отправка заявки не предусмотрены.';
  add(content,'p',sum,'panel-price');const list=add(content,'ul');
  items.forEach(item=>add(list,'li',item));
 }
 const download=makeLink('Скачать интерфейс',demoFile,'btn-lilac');download.download='TaskFlow-Interactive.html';
 if(mode!=='docs'){
  const docs=add(actions,'button','Документация','btn btn-ghost');docs.type='button';docs.dataset.panel='docs';
 }
}
function open(mode,start){
 if(!Object.hasOwn(lists,mode)&&!Object.hasOwn(price,mode))return;
 if(!p.open){opener=menu.contains(start)?toggle:start;menuState(false);render(mode);p.showModal();}
 else render(mode);
 document.documentElement.classList.add('dialog-active');body.scrollTop=0;title.focus({preventScroll:true});
}
function close(){
 const back=opener;opener=null;
 if(p.open)p.close();
 document.documentElement.classList.remove('dialog-active');
 back?.focus({preventScroll:true});
}
function outside(e){
 if(e.target!==p)return false;const b=p.getBoundingClientRect();
 return e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom;
}
p.addEventListener('pointerdown',e=>{fromBackdrop=outside(e);});
p.addEventListener('click',e=>{if(fromBackdrop&&outside(e))close();fromBackdrop=false;});
p.addEventListener('cancel',e=>{e.preventDefault();close();});
p.addEventListener('close',()=>{if(!p.open&&opener)close();});
toggle.addEventListener('click',()=>menuState(menu.hidden));
narrow.addEventListener('change',()=>menuState(false));
document.addEventListener('click',e=>{
 const action=e.target.closest('[data-panel]');
 if(action)open(action.dataset.panel,action);
 else if(e.target.closest('[data-close]'))close();
 else if(!menu.hidden&&!e.target.closest('.menu-toggle')&&(e.target.closest('#mobile-nav a')||!menu.contains(e.target)))menuState(false);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!p.open&&!menu.hidden){e.preventDefault();menuState(false,true);}});
