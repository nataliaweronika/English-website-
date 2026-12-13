/* Skills Studio line icons for the WordBloom sidebar (2026-12-13).
   Swaps the leading emoji of each sidebar button for an icon tile. Safe to run many times. */
(function(){
  'use strict';
  var P={
    home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    reading:'<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    listening:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
    speaking:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1"/><path d="M12 18v4"/>',
    writing:'<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    teacher:'<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/>',
    target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/>',
    check:'<path d="M20 6 9 17l-5-5"/>',
    chart:'<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
    chat:'<path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3h.5a8.5 8.5 0 0 1 8 8z"/>',
    star:'<path d="m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    grammar:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
    bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    sprout:'<path d="M7 20h10"/><path d="M12 20v-8"/><path d="M12 12c0-4-3-6-7-6 0 4 3 6 7 6z"/><path d="M12 12c0-3 2.5-5 6-5 0 3.5-2.5 5-6 5z"/>',
    user:'<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>'
  };
  var BRAND=['#8b6cc9','#f1ebfb'],SP=['#e5625b','#fde8e6'],LI=['#c94f9a','#f8e3f0'],WR=['#d98a1c','#fbeedb'],RD=['#2f9e6e','#e0f3ea'],INK=['#544b66','#f1eef5'];
  // selector -> [icon, colours]
  var MAP=[
    ['[data-page="home"]','home',BRAND],
    ['#wbNavAccess','key',INK],
    ['[data-page="students"]','target',BRAND],
    ['[data-page="speaking"]','speaking',SP],
    ['[data-page="listening"]','listening',LI],
    ['[data-page="writing"]','writing',WR],
    ['[data-page="reading"]','reading',RD],
    ['[data-page="grammar"]','grammar',BRAND],
    ['[data-page="vocab"]','chat',LI],
    ['#wbMyWordsNav','star',WR],
    ['[data-page="progress"]','chart',RD],
    ['#wbMaterialsNav','bag',SP],
    ['#wbPoetryNav','writing',BRAND],
    ['#wbAboutNav','sprout',RD],
    ['[data-page="teacher"]','teacher',BRAND],
    ['[data-page="admin"]','key',INK]
  ];
  function svg(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(P[n]||'')+'</svg>';}
  function stripLead(btn){
    // remove the text before the <label> (the old emoji)
    var n=btn.firstChild;
    while(n&&n.nodeType===3){var nx=n.nextSibling;btn.removeChild(n);n=nx;}
  }
  function apply(){
    var nav=document.querySelector('.side .nav');if(!nav)return;
    MAP.forEach(function(m){
      var b=nav.querySelector('button'+m[0]);if(!b)return;
      var ico=m[1];
      if(m[0]==='#wbNavAccess'&&/Admin/.test(b.textContent)===false&&b.textContent.indexOf('Logowanie')<0)ico='check';
      var first=b.firstElementChild;
      if(first&&first.classList.contains('wbs-ni')&&first.getAttribute('data-i')===ico&&!(b.firstChild.nodeType===3&&b.firstChild.textContent.trim()))return;
      if(first&&first.classList.contains('wbs-ni'))b.removeChild(first);
      stripLead(b);
      var s=document.createElement('span');
      s.className='wbs-ni';s.setAttribute('data-i',ico);
      s.style.setProperty('--c',m[2][0]);s.style.setProperty('--soft',m[2][1]);
      s.innerHTML=svg(ico);
      b.insertBefore(s,b.firstChild);
    });
    var mode=document.querySelectorAll('.side .mode button');
    Array.prototype.forEach.call(mode,function(b){
      if(b.querySelector('.wbs-mi'))return;
      stripLead(b);
      var s=document.createElement('span');s.className='wbs-mi';s.style.cssText='display:inline-grid;vertical-align:-3px;width:16px;height:16px;margin-right:4px';
      s.innerHTML=svg(b.id==='tm'?'teacher':'user');
      b.insertBefore(s,b.firstChild);
    });
  }
  function boot(){
    apply();
    var nav=document.querySelector('.side .nav');
    if(nav&&window.MutationObserver){
      var busy=false;
      new MutationObserver(function(){if(busy)return;busy=true;try{apply();}finally{setTimeout(function(){busy=false;},0);}}).observe(nav,{childList:true,subtree:true,characterData:true});
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
