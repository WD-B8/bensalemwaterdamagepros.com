(function(){
var d=document,h=d.documentElement,hd=d.querySelector('.hd'),tg=d.querySelector('.navtog');
if(tg&&hd){tg.addEventListener('click',function(){var o=hd.classList.toggle('nav-open');tg.setAttribute('aria-expanded',o?'true':'false');h.style.overflow=o&&window.innerWidth<=960?'hidden':'';});}
d.querySelectorAll('.menu>li>button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,o=li.classList.toggle('sub-open');b.setAttribute('aria-expanded',o?'true':'false');});});
var fab=d.querySelector('.fab'),ft=d.querySelector('footer');
if(fab&&ft&&'IntersectionObserver' in window){new IntersectionObserver(function(e){fab.classList.toggle('off',e[0].isIntersecting);}).observe(ft);}
})();
