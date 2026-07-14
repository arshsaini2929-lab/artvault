/* ===== ArtVault – script.js ===== */

// ── Gallery Data with Real Photos ─────────────────────────────────────────────
const artworks = [
  { id:'modern_abstract',      src:'asset/modern_abstract.png', title:'Chromatic Storm',      cat:'abstract',     artist:'James Okafor',   year:2023, medium:'Acrylic on Canvas', price:'$2,400', desc:'A bold explosion of color and movement, this large-scale abstract commands attention with its raw energy and dynamic layered brushwork.' },
  { id:'impressionist_garden', src:'asset/impressionist_garden.png', title:'Golden Reverie',       cat:'portrait',     artist:'Marco Bellini',  year:2022, medium:'Oil on Canvas',    price:'$5,100', desc:'A luminous portrait capturing delicate emotion. Bellini\'s masterful technique creates skin that seems to glow from within.' },
  { id:'classical_portrait',   src:'asset/classical_portrait.png', title:'Venetian Legacy',      cat:'portrait',     artist:'Marco Bellini',  year:2021, medium:'Oil on Canvas',    price:'$4,800', desc:'Inspired by Renaissance masters, this classical portrait demonstrates extraordinary technical skill and profound psychological depth.' },
  { id:'ancient_portrait', src:'asset/ancient_queen.png', title:'The Eternal Queen', cat:'portrait', artist:'Unknown Master', year:1450, medium:'Oil on Canvas', price:'Priceless', desc:'A stunning, museum-quality portrait of an ancient queen, featuring masterful chiaroscuro lighting and intricate Renaissance details.' },
  { id:'realistic_landscape',  src:'asset/wanderer.png', title:'Wanderer above the Sea of Fog', cat:'landscape', artist:'Caspar David Friedrich', year:1818, medium:'Oil on Canvas', price:'Priceless', desc:'A masterpiece of Romanticism, this iconic painting depicts a lone figure standing upon a rocky precipice, gazing out over a tumultuous sea of fog and jagged peaks.' },
  { id:'ancient_painting',     src:'asset/ancient_painting.png', title:'Echoes of Time',       cat:'portrait',     artist:'Marco Bellini',  year:2020, medium:'Egg Tempera',      price:'$3,800', desc:'Bridging millennia with timeless classical technique and deep cultural reverence for the ancient civilizations that shaped humanity.' },
  { id:'watercolor_bloom',     src:'asset/watercolor_bloom.png', title:'Bloom & Flow',          cat:'watercolor',   artist:'Aiko Tanaka',    year:2023, medium:'Watercolor on Paper',  price:'$1,600', desc:'Vibrant botanical blooms dissolve into soft washes of colour — a celebration of nature\'s fleeting beauty through the fluid medium of watercolour.' },
  { id:'modern_city',          src:'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=700&q=85',   title:'Urban Pulse',          cat:'modern',       artist:'James Okafor',   year:2024, medium:'Digital & Acrylic', price:'$3,200', desc:'The relentless energy of the city distilled into bold geometric forms and neon-lit abstraction. A love letter to metropolitan life.' },
  { id:'golden_landscape',     src:'https://commons.wikimedia.org/wiki/Special:FilePath/Vincent_van_Gogh_-_Wheatfield_with_crows_-_Google_Art_Project.jpg?width=800', title:'Wheatfield with Crows', cat:'landscape', artist:'Vincent van Gogh', year:1890, medium:'Oil on Canvas', price:'Priceless', desc:'One of Van Gogh\'s final masterpieces — a turbulent sky over a golden wheat field filled with dramatic emotional intensity and raw power.' },
  { id:'impressionist_light',  src:'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=700&q=85', title:'Azure Horizon',          cat:'watercolor',   artist:'Elena Vasquez',  year:2022, medium:'Watercolor on Paper',  price:'$2,100', desc:'Sweeping washes of indigo and cerulean blue evoke the vast tranquility of open sky and sea — watercolour at its most meditative and expressive.' },
  { id:'abstract_energy',      src:'https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=700&q=85',   title:'Kinetic Dream',        cat:'abstract',     artist:'James Okafor',   year:2024, medium:'Mixed Media',      price:'$2,900', desc:'Swirling forms and colliding energies create a sense of perpetual motion — abstract art that feels alive and ever-changing.' },
  { id:'surreal_ocean',        src:'https://commons.wikimedia.org/wiki/Special:FilePath/Sandro_Botticelli_-_La_nascita_di_Venere_-_Google_Art_Project_-_edited.jpg?width=800', title:'Birth of Venus', cat:'renaissance', artist:'Sandro Botticelli', year:1484, medium:'Tempera on Canvas', price:'Priceless', desc:'A defining masterpiece of the Italian Renaissance. Botticelli portrays the goddess Venus emerging from the sea in breathtaking classical beauty.' },
];

// ── Artist Data with Real Photos ──────────────────────────────────────────────
const artists = [
  { name:'Elena Vasquez', style:'Abstract & Surrealist', bio:'A Madrid-born visionary whose dreamlike canvases dissolve the boundary between the conscious and the subconscious.', works:48, followers:'12K', photo:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { name:'Marco Bellini', style:'Classical & Portrait',  bio:'A Florence-trained master who breathes emotional depth into portraits with unmatched technique and luminous realism.', works:62, followers:'18K', photo:'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { name:'Aiko Tanaka',   style:'Impressionist & Nature',bio:'Tokyo-born Aiko transforms natural landscapes into luminous impressionist scenes filled with peace, light, and serenity.', works:55, followers:'21K', photo:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80' },
  { name:'James Okafor',  style:'Modern & Abstract',     bio:'A Lagos-based artist fusing African cultural motifs with bold modern abstraction for visceral and powerful visual impact.', works:39, followers:'9K',  photo:'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
];

// ── Hero Background ───────────────────────────────────────────────────────────
const heroBg = document.getElementById('heroBg');
if (heroBg) {
  heroBg.style.backgroundImage = "url('https://images.unsplash.com/photo-1517697471339-4aa32003c11a?w=1920&q=80')";
  heroBg.style.backgroundSize = 'cover';
  heroBg.style.backgroundPosition = 'center';
}

// ── Cursor ────────────────────────────────────────────────────────────────────
const cursor       = document.getElementById('cursor');
const cursorFollow = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;
document.addEventListener('mousemove', e => { 
  mx = e.clientX; 
  my = e.clientY; 
  cursor.style.left = mx+'px'; 
  cursor.style.top = my+'px'; 

  const target = e.target;
  const isLink = target.closest && target.closest('a, button, .filter-btn, .theme-toggle');
  const isView = target.closest && target.closest('.gallery-card, .cat-card, .artist-card, .featured-small, .featured-main');

  if (isLink) {
    cursorFollow.classList.add('hover-link');
    cursor.classList.add('hover-link');
    cursorFollow.classList.remove('hover-view');
    cursor.classList.remove('hover-view');
  } else if (isView) {
    cursorFollow.classList.add('hover-view');
    cursor.classList.add('hover-view');
    cursorFollow.classList.remove('hover-link');
    cursor.classList.remove('hover-link');
    cursorFollow.setAttribute('data-text', 'VIEW');
  } else {
    cursorFollow.classList.remove('hover-view', 'hover-link');
    cursor.classList.remove('hover-view', 'hover-link');
  }
});

(function animateCursor(){
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  cursorFollow.style.left = fx+'px';
  cursorFollow.style.top  = fy+'px';
  requestAnimationFrame(animateCursor);
})();

// ── Navbar ────────────────────────────────────────────────────────────────────
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
window.addEventListener('scroll', () => { navbar.classList.toggle('scrolled', window.scrollY > 50); });
hamburger.addEventListener('click', () => { navLinks.classList.toggle('open'); hamburger.classList.toggle('active'); });
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { navLinks.classList.remove('open'); hamburger.classList.remove('active'); }));

// ── Theme Toggle ──────────────────────────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
let darkMode = true;
themeToggle.addEventListener('click', () => {
  darkMode = !darkMode;
  document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  themeToggle.textContent = darkMode ? '🌙' : '☀️';
});

// ── Parallax Hero ─────────────────────────────────────────────────────────────
let lastScrollY = window.scrollY;
let ticking = false;
window.addEventListener('scroll', () => {
  lastScrollY = window.scrollY;
  if (!ticking) {
    window.requestAnimationFrame(() => {
      if (heroBg) heroBg.style.transform = `translate3d(0, ${lastScrollY * 0.45}px, 0)`;
      ticking = false;
    });
    ticking = true;
  }
}, { passive: true });

// ── Scroll Reveal ─────────────────────────────────────────────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if(e.isIntersecting){
      setTimeout(() => e.target.classList.add('visible'), (e.target.dataset.delay || 0));
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach((el, i) => { el.dataset.delay = (i % 4) * 100; revealObs.observe(el); });

// ── Counter Animation ─────────────────────────────────────────────────────────
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(!e.isIntersecting) return;
    const el = e.target, end = +el.getAttribute('data-target');
    let cur = 0, step = end / 70;
    const timer = setInterval(() => {
      cur += step;
      if(cur >= end){ el.textContent = end; clearInterval(timer); } else { el.textContent = Math.floor(cur); }
    }, 20);
    cntObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num').forEach(c => cntObs.observe(c));

// ── Build Gallery ─────────────────────────────────────────────────────────────
const grid = document.getElementById('galleryGrid');
artworks.forEach((art, idx) => {
  const card = document.createElement('div');
  card.className = 'gallery-card reveal';
  card.setAttribute('data-category', art.cat);
  card.innerHTML = `
    <div class="gallery-img-wrap">
      <img src="${art.src}" alt="${art.title}" loading="lazy">
      <div class="gallery-overlay">
        <button class="gallery-view-btn">🔍 View Details</button>
      </div>
      <div class="gallery-quick-info">
        <span class="gallery-cat">${art.cat}</span>
        <span class="gallery-price">${art.price}</span>
      </div>
    </div>
    <div class="gallery-info">
      <h3>${art.title}</h3>
      <div class="gallery-footer">
        <span class="gallery-artist">✦ ${art.artist}</span>
        <span class="gallery-medium">${art.medium}</span>
      </div>
    </div>`;
  card.addEventListener('click', () => openModal(art.id));
  grid.appendChild(card);
  revealObs.observe(card);
});

// ── Build Artists Section ─────────────────────────────────────────────────────
const artistsGrid = document.getElementById('artistsGrid');
if (artistsGrid) {
  artistsGrid.innerHTML = '';
  artists.forEach(artist => {
    const card = document.createElement('div');
    card.className = 'artist-card glass-card reveal';
    card.innerHTML = `
      <div class="artist-photo-wrap">
        <img src="${artist.photo}" alt="${artist.name}" loading="lazy">
        <div class="artist-photo-ring"></div>
      </div>
      <h3>${artist.name}</h3>
      <p class="artist-style">${artist.style}</p>
      <p class="artist-bio">${artist.bio}</p>
      <div class="artist-stats">
        <span>🖼 ${artist.works} Works</span>
        <span>❤️ ${artist.followers} Fans</span>
      </div>`;
    artistsGrid.appendChild(card);
    revealObs.observe(card);
  });
}

// ── Gallery Filter ────────────────────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    document.querySelectorAll('.gallery-card').forEach(card => {
      const match = filter === 'all' || card.getAttribute('data-category') === filter;
      if(match){ card.style.display = ''; card.style.animation = 'fadeInUp 0.5s ease forwards'; }
      else { card.style.display = 'none'; }
    });
  });
});

// ── Category Cards → Filter ───────────────────────────────────────────────────
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    const cat = card.getAttribute('data-cat');
    document.querySelector('#gallery').scrollIntoView({ behavior:'smooth' });
    setTimeout(() => {
      const btn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
      if(btn) btn.click();
    }, 700);
  });
});

// ── Modal ─────────────────────────────────────────────────────────────────────
const overlay = document.getElementById('modalOverlay');
const mClose  = document.getElementById('modalClose');

function openModal(id) {
  const art = artworks.find(a => a.id === id);
  if(!art) return;
  document.getElementById('modalImg').src            = art.src;
  document.getElementById('modalImg').alt            = art.title;
  document.getElementById('modalCat').textContent    = art.cat;
  document.getElementById('modalTitle').textContent  = art.title;
  document.getElementById('modalDesc').textContent   = art.desc;
  document.getElementById('modalArtist').textContent = art.artist;
  document.getElementById('modalYear').textContent   = art.year;
  document.getElementById('modalMedium').textContent = art.medium;
  document.getElementById('modalPrice').textContent  = art.price;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal() { overlay.classList.remove('open'); document.body.style.overflow = ''; }
mClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if(e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeModal(); });

// ── Contact Form ──────────────────────────────────────────────────────────────
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.style.display = 'block';
  e.target.reset();
  setTimeout(() => { success.style.display = 'none'; }, 5000);
});

// ── Active Nav Link on Scroll ─────────────────────────────────────────────────
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-links a[href="#${id}"]`);
    if(link){
      link.classList.toggle('active-link', scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight);
    }
  });
}, { passive: true });

// ── 3D Tilt & Dynamic Glare on Gallery Cards ──────────────────────────────────
document.querySelectorAll('.gallery-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const rx = (y - r.height/2) / r.height * 10;
    const ry = (x - r.width/2)  / r.width  * -10;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px)`;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
  });
  card.addEventListener('mouseleave', () => { 
    card.style.transform = ''; 
    card.style.setProperty('--x', '50%');
    card.style.setProperty('--y', '50%');
  });
});

// ── Magnetic Interactions on Buttons ──────────────────────────────────────────
document.querySelectorAll('.btn-primary, .btn-outline, .nav-cta, .theme-toggle').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left) - rect.width/2;
    const y = (e.clientY - rect.top) - rect.height/2;
    btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
  });
});

// ── Scroll Progress Bar ───────────────────────────────────────────────────────
const scrollBar = document.getElementById('scrollBar');
window.addEventListener('scroll', () => {
  if (scrollBar) {
    const scrollPx = document.documentElement.scrollTop || document.body.scrollTop;
    const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    scrollBar.style.width = `${(scrollPx / winHeightPx) * 100}%`;
  }
}, { passive: true });

// ── Typing Text in Hero ───────────────────────────────────────────────────────
const typingEl = document.getElementById('typingText');
if(typingEl){
  const words = ['Imagination','Creativity','Expression','Wonder','Emotion'];
  let wi = 0, ci = 0, deleting = false;
  function type(){
    const word = words[wi];
    typingEl.textContent = deleting ? word.slice(0,ci--) : word.slice(0,ci++);
    if(!deleting && ci > word.length){ deleting = true; setTimeout(type, 3000); return; }
    if(deleting && ci < 0){ deleting = false; wi = (wi+1)%words.length; }
    setTimeout(type, deleting ? 100 : 200);
  }
  type();
}

// ── Particle Effect on Hero ───────────────────────────────────────────────────
const canvas = document.getElementById('particleCanvas');
if(canvas){
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
  const particles = Array.from({length:70},()=>({ x:Math.random()*canvas.width, y:Math.random()*canvas.height, r:Math.random()*2+0.5, vx:(Math.random()-0.5)*0.5, vy:(Math.random()-0.5)*0.5, alpha:Math.random()*0.5+0.2 }));
  function drawParticles(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    particles.forEach(p=>{
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = `rgba(201,169,110,${p.alpha})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = 'rgba(201,169,110,0.6)';
      ctx.fill();
      
      const dx = mx - p.x;
      const dy = my - p.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if(dist < 120) {
        p.x -= dx * 0.02;
        p.y -= dy * 0.02;
      }

      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>canvas.width) p.vx*=-1;
      if(p.y<0||p.y>canvas.height) p.vy*=-1;
    });
    requestAnimationFrame(drawParticles);
  }
  drawParticles();
}

// ── Hamburger animation ───────────────────────────────────────────────────────
const style = document.createElement('style');
style.textContent=`
  .hamburger.active span:nth-child(1){transform:translateY(7px) rotate(45deg)}
  .hamburger.active span:nth-child(2){opacity:0;transform:scaleX(0)}
  .hamburger.active span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
  .nav-links a.active-link{color:var(--accent)!important}
  @keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
`;
document.head.appendChild(style);
