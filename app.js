(function(){
  var cards=[].slice.call(document.querySelectorAll('#all-articles .acard'));
  var secs=[].slice.call(document.querySelectorAll('.catsec'));
  var input=document.getElementById('q'); if(!input||!cards.length)return;
  var info=document.getElementById('result-info');
  var none=document.getElementById('no-result');
  var rec=document.getElementById('recommended');
  var cats=document.getElementById('categories');
  var activeCat=null;
  function apply(){
    var q=(input.value||'').trim().toLowerCase();
    var shown=0;
    cards.forEach(function(c){
      var groups={storage:['kitchen','washroom','entrance','desk','basic'],daily:['daily'],furniture:['furniture'],appliance:['appliance']};var okCat=!activeCat||c.dataset.cat===activeCat||(groups[activeCat]&&groups[activeCat].indexOf(c.dataset.cat)!==-1);
      var okQ=!q||c.dataset.search.toLowerCase().indexOf(q)!==-1;
      var show=okCat&&okQ;
      c.style.display=show?'':'none';
      if(show)shown++;
    });
    secs.forEach(function(s){
      var any=[].slice.call(s.querySelectorAll('.acard')).some(function(c){return c.style.display!=='none';});
      s.style.display=any?'':'none';
    });
    var filtering=!!q||!!activeCat;
    rec.style.display=filtering?'none':'';
    none.hidden=shown!==0;
    info.textContent=filtering?shown+'件の記事が見つかりました':'';
  }
  input.addEventListener('input',apply);
  document.getElementById('qbtn').addEventListener('click',function(){
    apply();
    document.getElementById('all-articles').scrollIntoView({behavior:'smooth'});
  });
  input.addEventListener('keydown',function(e){
    if(e.key==='Enter'){apply();document.getElementById('all-articles').scrollIntoView({behavior:'smooth'});}
  });
  apply();
  [].slice.call(document.querySelectorAll('[data-filter]')).forEach(function(b){
    b.addEventListener('click',function(){
      activeCat=b.dataset.filter;apply();
      document.getElementById('all-articles').scrollIntoView({behavior:'smooth'});
    });
  });
  document.getElementById('show-all').addEventListener('click',function(){
    activeCat=null;input.value='';apply();
  });
})();

(function(){
  var cards=[].slice.call(document.querySelectorAll('.pcard'));
  if(!cards.length)return;
  var pq=document.getElementById('pq'),fc=document.getElementById('f-cat'),fp=document.getElementById('f-price');
  var info=document.getElementById('p-info'),none=document.getElementById('p-none');
  function applyP(){
    var q=(pq.value||'').trim().toLowerCase(),cat=fc.value,pr=fp.value,shown=0;
    cards.forEach(function(c){
      var okQ=!q||c.dataset.psearch.toLowerCase().indexOf(q)!==-1;
      var okC=!cat||c.dataset.pcat===cat;
      var okP=true;
      if(pr){var a=pr.split('-'),v=+c.dataset.price;okP=v>0&&v>=+a[0]&&v<+a[1];}
      var show=okQ&&okC&&okP;c.style.display=show?'':'none';if(show)shown++;
    });
    none.hidden=shown!==0;
    info.textContent=(q||cat||pr)?shown+'件の商品が見つかりました':'';
  }
  var qs=new URLSearchParams(location.search).get('q'); if(qs&&pq)pq.value=qs; applyP(); [pq,fc,fp].forEach(function(el){if(el){el.addEventListener('input',applyP);el.addEventListener('change',applyP);}});
})();
