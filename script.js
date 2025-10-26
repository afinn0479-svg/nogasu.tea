// Smooth internal scroll
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const tgt = document.querySelector(a.getAttribute('href'));
    if(tgt){ e.preventDefault(); tgt.scrollIntoView({behavior:'smooth', block:'start'}); }
  });
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');
navToggle && navToggle.addEventListener('click', ()=>{
  if(mainNav.style.display === 'flex') mainNav.style.display = '';
  else { mainNav.style.display = 'flex'; mainNav.style.flexDirection = 'column'; mainNav.style.position='absolute'; mainNav.style.right='1rem'; mainNav.style.top='68px'; mainNav.style.background='#fff'; mainNav.style.padding='1rem'; mainNav.style.borderRadius='8px'; }
});

// Register service worker for PWA
if('serviceWorker' in navigator){
  navigator.serviceWorker.register('service-worker.js').then(()=>{
    console.log('Service worker registered');
  }).catch(err=>console.log('SW reg error', err));
}

// Handle beforeinstallprompt for A2HS (Add to Home Screen)
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e)=>{
  e.preventDefault();
  deferredPrompt = e;
  // show custom install button if needed
  const installBtn = document.createElement('button');
  installBtn.textContent = 'Tambah ke Layar Utama';
  installBtn.className = 'btn btn-outline install-btn';
  document.querySelector('.hero-left').appendChild(installBtn);
  installBtn.addEventListener('click', async ()=>{
    installBtn.disabled = true;
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if(choice.outcome === 'accepted') installBtn.remove();
    deferredPrompt = null;
  });
});
