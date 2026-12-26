const PROJECTS=[
  {id:'hongxing-web',category:'hongxing',categoryLabel:'Hong Xing / Web',state:'在线',live:true,title:'Hong Xing 官网',repoName:'HongXingWeb',tags:['Static Web','Cloudflare Pages','Hong Xing'],summary:'Hong Xing 的官网，集中收录系统项目、服务及发布信息。',detail:'页面由 Cloudflare Pages 托管，提供更新、生命周期、基础设施及支持信息。',site:'https://hx.mizuki.top',repo:'https://github.com/HX-Wrdzgzs/HongXingWeb'},
  {id:'hongxing-os',category:'hongxing',categoryLabel:'Hong Xing / Linux',state:'开发中',live:false,title:'HongXingOS Linux',repoName:'HongXingOS-ArchLinux',tags:['Arch Linux','KDE Plasma','archiso'],summary:'基于 Arch Linux 的 HongXingOS Linux 分支，制作可启动的开发预览镜像。',detail:'通过 archiso 集成 KDE Plasma、网络、声音和启动组件，并检查 VMware 兼容性。',repo:'https://github.com/HX-Wrdzgzs/HongXingOS-ArchLinux'},
  {id:'authlit',category:'system',categoryLabel:'身份 / 设备',state:'开发中',live:false,title:'AuthLit 5',repoName:'AuthLit5-HXNJ · 私有仓库',tags:['Identity','Trusted Device','Sync'],summary:'为 Sync 提供身份认证及可信设备管理。',detail:'负责设备注册、签名校验、短期会话、撤销与恢复；仅公开项目介绍。',private:true},
  {id:'ham',category:'radio',categoryLabel:'无线电 / Windows',state:'维护中',live:false,title:'业余无线电点名助手',repoName:'ham-checkin-assistant',tags:['Windows','SQLite','Excel'],summary:'为中继点名减少手工登记和重复填写。',detail:'按场次保存在 SQLite，支持历史提示以及 Excel 同步和导出。',detailUrl:'./projects/hx-ham.html',repo:'https://github.com/HX-Wrdzgzs/ham-checkin-assistant'},
  {id:'qso',category:'radio',categoryLabel:'无线电 / Web',state:'在线',live:true,title:'QSO 通联档案',repoName:'BA4THG-QSO',tags:['Cloudflare Pages','D1','QSO'],summary:'存档并查找个人业余无线电通联记录。',detail:'支持呼号查询、上游数据同步、去重和历史记录导入，确认的数据存入 D1。',detailUrl:'./projects/qso-archive.html',site:'https://qso.mizuki.top',repo:'https://github.com/HX-Wrdzgzs/BA4THG-QSO'},
  {id:'qsl',category:'radio',categoryLabel:'无线电 / Web',state:'公开',live:false,title:'QSL 卡片档案',repoName:'BA4THG-QSL',tags:['Static Web','WebP','QSL'],summary:'收藏和展示收到的 QSL 卡片。',detail:'用 WebP 整理图片，通过缩略图浏览，点击可查看完整图像。',site:'https://qsl.mizuki.top',repo:'https://github.com/HX-Wrdzgzs/BA4THG-QSL'},
  {id:'uvk5',category:'radio',categoryLabel:'无线电 / 固件',state:'维护中',live:false,title:'UV-K5 / UV-K6 自定义固件',repoName:'uv-k5-losehu132-wrdzgzs',tags:['C','Firmware','UV-K5'],summary:'面向 UV-K5 / UV-K6 的自定义固件分支。',detail:'仓库提供源码、构建产物及版本说明，维护中文功能和日常使用的扩展。',repo:'https://github.com/HX-Wrdzgzs/uv-k5-losehu132-wrdzgzs'},
  {id:'mizuki',category:'bot',categoryLabel:'舞萌 / Android',state:'重做中',live:false,title:'Amia Sync Android',repoName:'Amia-Sync-Android',tags:['Kotlin','Android','FastAPI'],summary:'为舞萌 DX 玩家做的手机端查询工具。',detail:'将玩家资料、成绩和曲库集中在 Android 应用中，服务端负责接口适配和数据处理。',detailUrl:'./projects/mizukisync.html',repo:'https://github.com/HX-Wrdzgzs/Amia-Sync-Android'},
  {id:'pjsk',category:'bot',categoryLabel:'PJSK / Web',state:'公开',live:false,title:'PJSK Gateway',repoName:'hx-pjsk-gateway',tags:['React','FastAPI','Redis'],summary:'连接 PJSK 网页查询、Bot 验证与数据服务。',detail:'网关为请求分配独立标识，管理会话并返回数据节点的查询结果。',detailUrl:'./projects/pjsk-gateway.html',repo:'https://github.com/HX-Wrdzgzs/hx-pjsk-gateway'},
  {id:'gensokyo',category:'bot',categoryLabel:'Bot / OneBot',state:'维护中',live:false,title:'Gensokyo-NewQQ',repoName:'Gensokyo-NewQQ',tags:['Go','QQ Bot','OneBot'],summary:'衔接 QQ 官方机器人与 OneBot 的适配项目。',detail:'维护消息、Markdown、图片、事件、配置和 ID 映射等兼容问题。',repo:'https://github.com/HX-Wrdzgzs/Gensokyo-NewQQ'},
  {id:'gensokyo-web',category:'bot',categoryLabel:'Bot / 文档',state:'公开',live:false,title:'GensokyoNewQQ 文档站',repoName:'GensokyoNewQQWeb',tags:['VitePress','Vue','Docs'],summary:'给 Gensokyo-NewQQ 使用者和开发者查阅的文档。',detail:'基于 VitePress 整理配置、API、CQ 码及不同版本的兼容情况。',detailUrl:'./projects/gensokyo-web.html',repo:'https://github.com/HX-Wrdzgzs/GensokyoNewQQWeb'},
  {id:'retro',category:'system',categoryLabel:'系统 / 硬件',state:'公开',live:false,title:'Retro Monitor',repoName:'retro-monitor',tags:['C#','Home Assistant','ESP32-S3'],summary:'把电脑的运行状态放到桌面独立小屏幕上。',detail:'Windows 采集硬件数据，由 Home Assistant 转发，ESP32-S3 负责显示。',detailUrl:'./projects/retro-monitor.html',repo:'https://github.com/HX-Wrdzgzs/retro-monitor'},
  {id:'invoice',category:'tool',categoryLabel:'Windows / 工具',state:'验证中',live:false,title:'发票邮件助手',repoName:'InvoiceMailAssistant',tags:['.NET 8','WPF','SQLite'],summary:'把邮箱收到的开票申请整理进登记表。',detail:'从指定邮箱读取邮件，提取所需字段，再录入现有 Excel 表格。',repo:'https://github.com/HX-Wrdzgzs/InvoiceMailAssistant'},
  {id:'form',category:'tool',categoryLabel:'浏览器 / 工具',state:'公开',live:false,title:'Edge 表单自动填写',repoName:'Edge-Web-Form-Auto-Filler',tags:['Edge','JavaScript','Automation'],summary:'针对常用的固定网页表单，减少重复填写。',detail:'保存经常使用的字段，在指定页面自动填入对应的输入框。',repo:'https://github.com/HX-Wrdzgzs/Edge-Web-Form-Auto-Filler'}
];

const PAGE_SIZE=6;
const grid=document.querySelector('#project-grid');
const pagination=document.querySelector('#pagination');
const searchInput=document.querySelector('#project-search');
const filterButtons=[...document.querySelectorAll('.filter')];
const summary=document.querySelector('[data-result-summary]');
const totalCount=document.querySelector('[data-total-count]');
const emptyState=document.querySelector('#empty-state');
const modalBackdrop=document.querySelector('#project-modal');
const modalClose=document.querySelector('.modal-close');
const modalTitle=document.querySelector('#modal-title');
const modalRepo=document.querySelector('[data-modal-repo]');
const modalSummary=document.querySelector('[data-modal-summary]');
const modalDetail=document.querySelector('[data-modal-detail]');
const modalTags=document.querySelector('[data-modal-tags]');
const modalActions=document.querySelector('[data-modal-actions]');
const params=new URLSearchParams(location.search);
let state={filter:params.get('filter')||'all',query:params.get('q')||'',page:Math.max(1,Number(params.get('page'))||1)};
if(!['all','hongxing','radio','bot','tool','system'].includes(state.filter))state.filter='all';
if(searchInput)searchInput.value=state.query;
if(totalCount)totalCount.textContent=String(PROJECTS.length);

function norm(value){return value.toLowerCase().replace(/\s+/g,' ').trim()}
function getFiltered(){
  const q=norm(state.query);
  return PROJECTS.filter((p)=>{
    if(state.filter!=='all'&&p.category!==state.filter)return false;
    if(!q)return true;
    return norm([p.title,p.repoName,p.categoryLabel,p.summary,p.detail,...p.tags].join(' ')).includes(q);
  });
}
function syncUrl(){
  const next=new URLSearchParams();
  if(state.filter!=='all')next.set('filter',state.filter);
  if(state.query)next.set('q',state.query);
  if(state.page>1)next.set('page',String(state.page));
  history.replaceState(null,'',next.toString()?`?${next}`:location.pathname);
}
function cardTemplate(p){
  const tags=p.tags.map((tag)=>`<span>${tag}</span>`).join('');
  const detail=p.detailUrl?`<a class="text-link" href="${p.detailUrl}">项目详情</a>`:'';
  const site=p.site?`<a class="text-link" href="${p.site}" target="_blank" rel="noreferrer">访问网站</a>`:'';
  const repo=p.repo?`<a class="repo-link" href="${p.repo}" target="_blank" rel="noreferrer">GitHub</a>`:`<span class="repo-link">非公开仓库</span>`;
  return `<article class="project-card"><div class="card-top"><span>${p.categoryLabel}</span><span class="card-state ${p.live?'live':''}"><i></i>${p.state}</span></div><h2>${p.title}</h2><div class="repo-name">${p.repoName}</div><p class="project-summary">${p.summary}</p><p class="project-detail">${p.detail}</p><div class="card-tags">${tags}</div><div class="card-actions"><div class="card-actions-left"><button class="text-link" type="button" data-quick="${p.id}">快速了解</button>${detail}${site}</div>${repo}</div></article>`;
}
function renderPagination(totalPages){
  if(!pagination)return;
  if(totalPages<=1){pagination.innerHTML='';return}
  const parts=[`<button class="page-btn" type="button" data-page="${state.page-1}" ${state.page===1?'disabled':''} aria-label="上一页">←</button>`];
  for(let i=1;i<=totalPages;i++)parts.push(`<button class="page-btn ${i===state.page?'is-active':''}" type="button" data-page="${i}">${i}</button>`);
  parts.push(`<button class="page-btn" type="button" data-page="${state.page+1}" ${state.page===totalPages?'disabled':''} aria-label="下一页">→</button>`);
  pagination.innerHTML=parts.join('');
  pagination.querySelectorAll('[data-page]').forEach((button)=>button.addEventListener('click',()=>{
    const page=Number(button.dataset.page);
    if(!page||page<1||page>totalPages)return;
    state.page=page;render();
    document.querySelector('.project-toolbar')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }));
}
function render(){
  filterButtons.forEach((button)=>button.classList.toggle('is-active',button.dataset.filter===state.filter));
  const filtered=getFiltered();
  const totalPages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));
  if(state.page>totalPages)state.page=totalPages;
  const start=(state.page-1)*PAGE_SIZE;
  const visible=filtered.slice(start,start+PAGE_SIZE);
  if(grid)grid.innerHTML=visible.map(cardTemplate).join('');
  if(emptyState)emptyState.hidden=filtered.length!==0;
  if(summary)summary.textContent=filtered.length===PROJECTS.length?`${filtered.length} 个项目`:`符合条件的项目：${filtered.length} 个`;
  renderPagination(filtered.length?totalPages:0);
  document.querySelectorAll('[data-quick]').forEach((button)=>button.addEventListener('click',()=>openModal(button.dataset.quick)));
  syncUrl();
}
function openModal(id){
  const p=PROJECTS.find((item)=>item.id===id);
  if(!p||!modalBackdrop)return;
  modalTitle.textContent=p.title;
  modalRepo.textContent=p.repoName;
  modalSummary.textContent=p.summary;
  modalDetail.textContent=p.detail;
  modalTags.innerHTML=p.tags.map((tag)=>`<span>${tag}</span>`).join('');
  const actions=[];
  if(p.detailUrl)actions.push(`<a class="button primary" href="${p.detailUrl}">项目详情</a>`);
  if(p.site)actions.push(`<a class="button" href="${p.site}" target="_blank" rel="noreferrer">访问网站</a>`);
  if(p.repo)actions.push(`<a class="button" href="${p.repo}" target="_blank" rel="noreferrer">GitHub</a>`);
  modalActions.innerHTML=actions.join('');
  modalBackdrop.classList.add('is-open');
  modalBackdrop.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
  modalClose?.focus({preventScroll:true});
}
function closeModal(){
  if(!modalBackdrop)return;
  modalBackdrop.classList.remove('is-open');
  modalBackdrop.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}
modalClose?.addEventListener('click',closeModal);
modalBackdrop?.addEventListener('click',(event)=>{if(event.target===modalBackdrop)closeModal()});
document.addEventListener('keydown',(event)=>{
  if(event.key==='Escape'&&modalBackdrop?.classList.contains('is-open'))closeModal();
  if(event.key==='/'&&document.activeElement!==searchInput&&!modalBackdrop?.classList.contains('is-open')){event.preventDefault();searchInput?.focus()}
});
filterButtons.forEach((button)=>button.addEventListener('click',()=>{state.filter=button.dataset.filter;state.page=1;render()}));
let searchTimer;
searchInput?.addEventListener('input',()=>{clearTimeout(searchTimer);searchTimer=setTimeout(()=>{state.query=searchInput.value;state.page=1;render()},90)});
render();