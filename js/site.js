// RF Digital. Four small behaviors: the hero changing outfits, the floor slider,
// the shop lights, and the call/text bar on phones.
(function(){
  var $=function(s,r){return (r||document).querySelector(s)}, $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var still=matchMedia('(prefers-reduced-motion: reduce)');

  // ---- Hero ----
  var hero=$('.hero');
  if(hero){
    var order=['rf','fs','occ','ms'], now='rf', busy=false, queued=null, timer=null, touring=false, seen=true;
    var world={}; order.forEach(function(k){world[k]=$('.w-'+k)});
    var say=$('#wearing'), picks=$$('.picks button[data-w]'), hold=$('#hold');
    var lines={
      rf:['This page can dress like any business. Try one on.'],
      fs:['Now it’s dressed as FiberSprung.','https://fibersprung.com/','See their site'],
      occ:['Now it’s dressed as Oviedo Car Care.','https://oviedocarcare.com/','See their site'],
      ms:['Now it’s dressed as Mike Smoke Shop 2.','https://www.mikesmokeshop2.com/','See their site (21+)']
    };
    $('.dress').hidden=false;

    function load(k){
      return Promise.all($$('img[data-src]',world[k]).map(function(i){
        if(i.dataset.srcset){i.sizes=i.dataset.sizes||'100vw';i.srcset=i.dataset.srcset}
        i.src=i.dataset.src; i.removeAttribute('data-src');
        return i.decode?i.decode().catch(function(){}):null;
      }));
    }
    function label(k){
      var l=lines[k]; say.textContent=l[0];
      if(l[1]){var a=document.createElement('a');a.href=l[1];a.textContent=l[2];say.append(' ',a)}
      picks.forEach(function(b){b.setAttribute('aria-pressed',String(b.dataset.w===k))});
    }
    function wear(k){
      if(busy){queued=k;return}
      if(k===now)return;
      busy=true; label(k);
      load(k).then(function(){
        var to=world[k], from=world[now], done=false;
        function end(e){
          if(done||(e&&e.target!==to))return; done=true;
          to.removeEventListener('animationend',end);
          from.classList.remove('on'); from.inert=true;
          to.classList.remove('in'); to.classList.add('on'); to.inert=false;
          now=k; busy=false;
          if(queued&&queued!==now){var q=queued;queued=null;wear(q)}else queued=null;
        }
        if(still.matches){end();return}
        to.addEventListener('animationend',end); to.classList.add('in'); setTimeout(end,1400);
      });
    }
    // One lap on arrival, then it rests. Anything the visitor does ends the lap.
    function stop(){clearTimeout(timer);touring=false;hold.hidden=true}
    function step(i){
      if(!touring)return;
      if(!seen||document.hidden){timer=setTimeout(function(){step(i)},600);return}
      wear(order[i%4]);
      if(i>=4){stop();return}
      timer=setTimeout(function(){step(i+1)},4200);
    }
    picks.forEach(function(b){b.addEventListener('click',function(){stop();wear(b.dataset.w)})});
    hold.addEventListener('click',function(){stop();picks[0].focus()});
    hero.addEventListener('focusin',stop);
    hero.addEventListener('pointerdown',stop);
    if('IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].intersectionRatio>.35},{threshold:[0,.35,.6]}).observe(hero);
    if(!still.matches){
      touring=true; hold.hidden=false;
      var go=function(){timer=setTimeout(function(){step(1)},1900);load('fs');setTimeout(function(){load('occ');load('ms')},2500)};
      if(document.readyState==='complete')go();else addEventListener('load',go);
    }
    if('IntersectionObserver' in window){
      var reach=$('.reach'), talk=$('.talk'), past=false, at=false;
      var show=function(){reach.classList.toggle('up',past&&!at)};
      new IntersectionObserver(function(e){past=!e[0].isIntersecting;show()}).observe(hero);
      new IntersectionObserver(function(e){at=e[0].isIntersecting;show()}).observe(talk);
    }
  }

  // ---- Floor slider ----
  $$('.xray').forEach(function(x){
    var r=$('input',x), set=function(){x.style.setProperty('--x',r.value+'%')};
    r.addEventListener('input',set); set();
  });

  // ---- Shop lights ----
  var lamp=$('#lamp');
  if(lamp){
    var colors=['','#a64bff','#3dff6e','#ff3d8f','#2fb4ff','#ff8a1f'], c=0, stage=$('#stage');
    lamp.addEventListener('click',function(){
      c=(c+1)%colors.length; stage.classList.toggle('colored',c>0);
      if(colors[c])stage.style.setProperty('--lamp',colors[c]);
    });
  }
})();
