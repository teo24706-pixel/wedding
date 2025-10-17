
// Simple JS: smooth scroll and button handlers
document.addEventListener('DOMContentLoaded', function(){
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', function(e){
      e.preventDefault();
      const id = this.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });
  document.querySelectorAll('[data-href]').forEach(btn=>{
    btn.addEventListener('click', function(e){
      const url = this.getAttribute('data-href');
      if(!url) return;
      window.open(url, '_blank', 'noopener');
    });
  });
});
