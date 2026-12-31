const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scroll progress bar
const bar = document.body.appendChild(document.createElement('div'));
bar.id = 'bar';
addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
});

// Click a gallery picture to enlarge it
const box = document.body.appendChild(document.createElement('dialog'));
const big = box.appendChild(document.createElement('img'));
box.onclick = () => box.close();
document.querySelectorAll('figure').forEach(card => {
  const img = card.querySelector('img');
  card.tabIndex = 0;
  const open = () => { big.src = img.src; big.alt = img.alt; box.showModal(); };
  card.onclick = open;
  card.onkeydown = e => { if (e.key === 'Enter') open(); };
  if (calm) return;
  // 3D tilt that follows the mouse
  card.onpointermove = e => {
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
  };
  card.onpointerleave = () => card.style.transform = '';
});

if (!calm) {
  // Banner drifts with the mouse
  const hero = document.querySelector('.hero');
  const art = hero.querySelector('img');
  hero.onpointermove = e => {
    const x = e.clientX / innerWidth - 0.5;
    art.style.transform = `scale(1.06) translateX(${-x * 24}px)`;
  };
  hero.onpointerleave = () => art.style.transform = '';

  // Star burst on every click
  addEventListener('pointerdown', e => {
    for (let i = 0; i < 8; i++) {
      const s = document.body.appendChild(document.createElement('i'));
      s.className = 'spark';
      s.style.left = e.clientX - 8 + 'px';
      s.style.top = e.clientY - 8 + 'px';
      s.style.setProperty('--x', Math.cos(i * Math.PI / 4) * 60 + 'px');
      s.style.setProperty('--y', Math.sin(i * Math.PI / 4) * 60 + 'px');
      setTimeout(() => s.remove(), 600);
    }
  });
}
