
// Consolidated script for index + checkout
(function(){
  // Countdown for the homepage offer (2 hours from visit)
  function initCountdown(id){
    const el = document.getElementById(id);
    if(!el) return;
    const end = Date.now() + 2*60*60*1000;
    function tick(){
      const d = end - Date.now();
      if(d<=0){ el.innerText = '¡OFERTA FINALIZADA!'; clearInterval(interval); return; }
      const h = Math.floor(d/3600000); const m = Math.floor((d%3600000)/60000); const s = Math.floor((d%60000)/1000);
      el.innerText = `${String(h).padStart(2,'0')}h : ${String(m).padStart(2,'0')}m : ${String(s).padStart(2,'0')}s`;
    }
    tick();
    const interval = setInterval(tick,1000);
  }
  initCountdown('countdown');

  // Delivery date range (7-12 days)
  (function setDelivery(){
    const el = document.getElementById('delivery-date-range');
    if(!el) return;
    const today = new Date();
    const a = new Date(today); a.setDate(today.getDate()+7);
    const b = new Date(today); b.setDate(today.getDate()+12);
    const opts = { month:'short', day:'numeric' };
    el.innerText = `${a.toLocaleDateString('es-MX',opts)} - ${b.toLocaleDateString('es-MX',opts)}`;
  })();

  // Stock simulation
  (function stockSim(){
    const stockEl = document.getElementById('stock-units');
    if(!stockEl) return;
    let stock = parseInt(stockEl.innerText)||9;
    setInterval(()=>{
      if(stock>1) stock = stock - Math.floor(Math.random()*2); 
      if(stock<1) stock=1;
      stockEl.innerText = stock;
    }, 90*1000);
  })();

  // Viewers simulation
  (function viewersSim(){
    const v = document.getElementById('viewers-count');
    if(!v) return;
    setInterval(()=>{ v.innerText = Math.floor(Math.random()*15)+8; }, 7000);
  })();
})();
