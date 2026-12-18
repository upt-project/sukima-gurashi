(function(){
  var cards=[].slice.call(document.querySelectorAll('#all-articles .acard'));
  var secs=[].slice.call(document.querySelectorAll('.catsec'));
  var input=document.getElementById('q');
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
