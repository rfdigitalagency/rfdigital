// Google Analytics, plus a count of taps on the text, call, email and WhatsApp links.
// The visitor can switch it off on the privacy page. It only runs on the live site.
(function(){
  var ID='G-XRWFHDL8B2', KEY='rf-nocount', off=false;
  try{off=localStorage.getItem(KEY)==='1'}catch(e){}

  var b=document.getElementById('nocount');
  if(b){
    var tell=document.getElementById('nocount-say');
    var paint=function(){
      b.setAttribute('aria-pressed',String(off));
      b.textContent=off?'Count my visits again':"Don't count my visits";
    };
    paint();
    b.addEventListener('click',function(){
      off=!off;
      try{off?localStorage.setItem(KEY,'1'):localStorage.removeItem(KEY)}
      catch(e){off=false;tell.textContent="Your browser wouldn't save that choice.";paint();return}
      window['ga-disable-'+ID]=off;
      tell.textContent=off?'Done. Your visits are no longer counted in this browser.':'Your visits will be counted from the next page you open.';
      paint();
    });
  }

  if(off||!/(^|\.)rfdigitalagency\.com$/.test(location.hostname))return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){window.dataLayer.push(arguments)};
  window.gtag('js',new Date());
  window.gtag('config',ID);
  var s=document.createElement('script');
  s.async=true; s.src='https://www.googletagmanager.com/gtag/js?id='+ID;
  document.head.appendChild(s);

  var ways=[['sms:','text'],['tel:','call'],['mailto:','email'],['https://wa.me/','whatsapp']];
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a)return;
    var h=a.getAttribute('href');
    ways.forEach(function(w){if(h.indexOf(w[0])===0)window.gtag('event','contact_tap',{method:w[1]})});
  });
})();
