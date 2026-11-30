const views=['home','population','regions','economy','sectors','trade','data'];
const titles={
  home:'Нүүр',
  population:'Хүн ам',
  regions:'Бүс нутаг',
  economy:'Эдийн засаг',
  sectors:'Салбарууд',
  trade:'Гадаад худалдаа',
  data:'Хүснэгт'
};

function route(){
  const h=(location.hash||'').slice(1);
  const id=views.includes(h)?h:'home';

  document.querySelectorAll('.view').forEach(v=>v.classList.remove('show'));
  document.getElementById('v-'+id).classList.add('show');

  document.querySelectorAll('nav>ul>li>a').forEach(a=>{
    a.classList.toggle('on',a.dataset.v===id);
  });

  document.getElementById('tgl').checked=false;

  document.title=id==='home'
    ? 'Монгол орны эдийн засаг ба хүн амын судалгаа'
    : titles[id]+' | Монгол орны эдийн засаг ба хүн ам';

  if(id==='home' && location.hash){
    history.replaceState(null,'',location.pathname);
  }
  window.scrollTo(0,0);
}

window.addEventListener('hashchange',route);
route();