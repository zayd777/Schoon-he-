// Footer jaartal
document.getElementById('year').textContent = new Date().getFullYear();

// Simpele stats-animatie
function animateNumber(el, to, duration=1200){
  const startTime = performance.now();
  function step(now){
    const p = Math.min((now - startTime)/duration, 1);
    el.textContent = Math.floor(p * to);
    if(p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
animateNumber(document.getElementById('statKlanten'), 120); // pas aan
animateNumber(document.getElementById('statTevreden'), 99); // pas aan
animateNumber(document.getElementById('statJaren'), 5);     // pas aan

// WhatsApp helper
function sendWhatsApp(){
  const n = document.querySelector('input[name=naam]').value || '';
  const b = document.querySelector('input[name=bedrijf]').value || '';
  const t = document.querySelector('input[name=telefoon]').value || '';
  const m = document.querySelector('textarea[name=bericht]').value || '';
  const msg = `Hallo, ik ben ${n} (${b}). ${m} Tel: ${t}`;
  window.open('https://wa.me/0619189910?text=' + encodeURIComponent(msg), '_blank');
}
