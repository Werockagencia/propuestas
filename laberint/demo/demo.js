/* Demo Laberint · We Rock. Comportamiento compartido: menú, reveal, HalconBot flotante, formato de moneda. */
(function(){
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
  window.cop=v=>'$'+Math.round(v).toLocaleString('es-CO');
  window.usd=v=>'US$'+Math.round(v).toLocaleString('en-US');
  const b=$('.burger'),m=$('nav.menu');if(b&&m)b.addEventListener('click',()=>m.classList.toggle('open'));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target);}}),{threshold:.12});
  $$('.rv').forEach(el=>io.observe(el));
  // HalconBot
  const wa=$('.wa');if(wa){const btn=wa.querySelector(':scope>button'),msgs=wa.querySelector('.msgs'),inp=wa.querySelector('input'),send=wa.querySelector('.in button');
    btn.addEventListener('click',()=>wa.classList.toggle('open'));
    const replies=[['alquil','Claro. Para alquiler tenemos Hub 75", Note Board y Classmeet desde $450.000 por día con entrega e instalación en Bogotá. ¿Para qué fecha y cuántas personas?'],['note','El Note Board cuesta US$899 e incluye 12 meses de software Laberint Cloud. La renovación es US$149 al año. ¿Lo quieres con envío nacional o internacional?'],['precio','Te paso tarifas al instante. ¿Es para alquiler por día, un proyecto de una semana o compra con licencia anual?'],['hola','¡Hola! Soy el asistente de Laberint. Puedo cotizarte alquiler, Note Board o una sala completa y agendar una demo. ¿Qué necesitas?']];
    const say=(t,me)=>{const d=document.createElement('div');d.className='m'+(me?' me':'');d.textContent=t;msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;};
    const go=()=>{const t=inp.value.trim();if(!t)return;say(t,true);inp.value='';const r=(replies.find(x=>t.toLowerCase().includes(x[0]))||[0,'Perfecto, lo registro. Un asesor de Laberint te confirma en minutos, y mientras tanto te dejo la cotización en PDF. ¿Me compartes tu correo?'])[1];setTimeout(()=>say(r,false),700);};
    send.addEventListener('click',go);inp.addEventListener('keydown',e=>{if(e.key==='Enter')go();});
  }
})();
