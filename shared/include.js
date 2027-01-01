(async function(){
  var names={en:"English",fr:"Fran\u00e7ais",de:"Deutsch",es:"Espa\u00f1ol",ja:"\u65e5\u672c\u8a9e",ro:"Rom\u00e2n\u0103"};
  var nodes=[].slice.call(document.querySelectorAll('[data-include]'));
  await Promise.all(nodes.map(function(n){
    var u=new URL(n.getAttribute('data-include'), location.href);
    return fetch(u,{cache:"no-cache"}).then(function(r){return r.ok?r.text():"";}).then(function(t){ if(t) n.innerHTML=t; }).catch(function(){});
  }));
  // language selector: mark current, set summary label
  var lang=(document.documentElement.getAttribute('lang')||'en').slice(0,2);
  var cur=document.querySelector('.lang a[data-lang="'+lang+'"]');
  if(cur){ var s=document.createElement('span'); s.className='here'; s.textContent=cur.textContent; cur.parentNode.replaceChild(s,cur); }
  var sum=document.querySelector('.lang summary'); if(sum) sum.innerHTML='\ud83c\udf10 '+(names[lang]||'Language');
  // primary menu: mark the active section
  var path=location.pathname;
  document.querySelectorAll('.pills:not(.sub) a').forEach(function(a){
    var lp=new URL(a.getAttribute('href'), location.origin).pathname;
    if(lp!=='/' && path.indexOf(lp)===0) a.classList.add('here');
  });
  // submenu: mark the exact page
  document.querySelectorAll('.pills.sub a').forEach(function(a){
    var lp=new URL(a.getAttribute('href'), location.origin).pathname;
    if(lp===path || (lp.slice(-1)==='/' && lp===path)) a.classList.add('here');
  });
})();