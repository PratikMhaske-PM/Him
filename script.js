/* =========================================================
   HEY BEAUTIFUL — script.js
   Vanilla JS only. Sections:
   0. Loader           5. Date Challenge
   1. Cursor/glow/fx   6. Timeline reveal (AOS-lite)
   2. Ambient (hearts, stars, petals)
   3. Gallery + Lightbox
   4. Quiz             7. Love Letter typing
                        8. Slideshow
                        9. Final proposal sequence
                       10. Music + progress bar + nav dots
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 0. LOADER ---------- */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('hidden'), 600);
  });
  // fallback in case 'load' is slow / assets missing
  setTimeout(() => loader.classList.add('hidden'), 2500);

  /* ---------- 1. CURSOR TRAIL + MOUSE GLOW ---------- */
  const trail = document.getElementById('cursor-trail');
  const glow = document.getElementById('mouse-glow');
  let mouseX = window.innerWidth / 2, mouseY = window.innerHeight / 2;
  let trailX = mouseX, trailY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX; mouseY = e.clientY;
    glow.style.left = mouseX + 'px';
    glow.style.top = mouseY + 'px';
  });

  function animateTrail(){
    trailX += (mouseX - trailX) * 0.2;
    trailY += (mouseY - trailY) * 0.2;
    trail.style.left = trailX + 'px';
    trail.style.top = trailY + 'px';
    requestAnimationFrame(animateTrail);
  }
  animateTrail();

  /* ---------- AOS-lite scroll reveal ---------- */
  const aosEls = document.querySelectorAll('[data-aos]');
  const aosObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        entry.target.classList.add('aos-in');
      }
    });
  }, { threshold: 0.15 });
  aosEls.forEach(el => aosObserver.observe(el));

  /* ---------- Ambient: floating hearts (hero) ---------- */
  const heartsLayer = document.getElementById('hearts-layer');
  function spawnHeart(){
    const h = document.createElement('div');
    h.className = 'floating-heart';
    h.textContent = '❤';
    const size = 10 + Math.random() * 20;
    h.style.left = Math.random() * 100 + '%';
    h.style.fontSize = size + 'px';
    h.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
    h.style.animationDuration = (8 + Math.random() * 8) + 's';
    h.style.opacity = 0.4 + Math.random() * 0.5;
    heartsLayer.appendChild(h);
    setTimeout(() => h.remove(), 17000);
  }
  const heartInterval = setInterval(spawnHeart, 900);
  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 300);

  /* ---------- Ambient: stars (hero) ---------- */
  const starsLayer = document.getElementById('stars-layer');
  for (let i = 0; i < 90; i++){
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2 + 0.5;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDuration = (2 + Math.random() * 4) + 's';
    s.style.animationDelay = (Math.random() * 4) + 's';
    starsLayer.appendChild(s);
  }

  /* ---------- Ambient: final section stars ---------- */
  const finalStars = document.getElementById('final-stars');
  for (let i = 0; i < 120; i++){
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.2 + 0.4;
    s.style.width = size + 'px';
    s.style.height = size + 'px';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDuration = (2 + Math.random() * 5) + 's';
    s.style.animationDelay = (Math.random() * 4) + 's';
    finalStars.appendChild(s);
  }

  /* ---------- Start Journey button ---------- */
  document.getElementById('start-journey').addEventListener('click', () => {
    document.getElementById('memories').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- 3. GALLERY + LIGHTBOX ---------- */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  let currentImgIndex = 0;

  function openLightbox(index){
    currentImgIndex = index;
    updateLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function updateLightbox(){
    const item = galleryItems[currentImgIndex];
    const img = item.querySelector('img');
    const caption = item.querySelector('.gallery-overlay span').textContent;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxImg.style.display = item.classList.contains('img-fallback') ? 'none' : 'block';
    lightboxCaption.textContent = caption;
  }
  galleryItems.forEach((item, i) => {
    item.addEventListener('click', () => openLightbox(i));
  });
  document.getElementById('lightbox-close').addEventListener('click', () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  });
  document.getElementById('lightbox-prev').addEventListener('click', () => {
    currentImgIndex = (currentImgIndex - 1 + galleryItems.length) % galleryItems.length;
    updateLightbox();
  });
  document.getElementById('lightbox-next').addEventListener('click', () => {
    currentImgIndex = (currentImgIndex + 1) % galleryItems.length;
    updateLightbox();
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') lightbox.classList.remove('open');
    if (e.key === 'ArrowLeft') document.getElementById('lightbox-prev').click();
    if (e.key === 'ArrowRight') document.getElementById('lightbox-next').click();
  });

  /* Tilt effect on gallery hover */
  galleryItems.forEach(item => {
    item.classList.add('tilt');
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      item.style.transform = `perspective(600px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.03)`;
    });
    item.addEventListener('mouseleave', () => { item.style.transform = ''; });
  });

  /* ---------- 4. LOVE QUIZ ---------- */
  const quizData = [
    {
      q: "Favorite food?",
      options: ["Butter Panner", "Pizza", "Momos", "Ice cream (obviously)"],
      correct: 2
    },
    {
      q: "Favorite movie?",
      options: ["The one we fell asleep in", "A rom-com you pretend to hate", "Anything with popcorn", "Whatever you pick, honestly"],
      correct: 3
    },
    {
      q: "Who says sorry first?",
      options: ["You, always", "Me, always", "Whoever misses the other more", "Neither, we just hug it out"],
      correct: 2
    },
    {
      q: "Dream destination?",
      options: ["Paris", "A quiet beach, just us", "Anywhere with good food", "Wherever you are"],
      correct: 3
    }
  ];
  let quizIndex = 0;
  let quizScore = 0;
  const quizCard = document.getElementById('quiz-card');
  const quizScoreNum = document.getElementById('quiz-score-num');
  const quizProgressFill = document.getElementById('quiz-progress-fill');

  function renderQuiz(){
    if (quizIndex >= quizData.length){
      quizCard.innerHTML = `<p class="quiz-done">You know me too well ❤️</p>`;
      quizProgressFill.style.width = '100%';
      return;
    }
    const item = quizData[quizIndex];
    quizProgressFill.style.width = (quizIndex / quizData.length * 100) + '%';
    quizCard.innerHTML = `
      <p class="quiz-question">${item.q}</p>
      <div class="quiz-options">
        ${item.options.map((opt, i) => `<button class="quiz-option" data-i="${i}">${opt}</button>`).join('')}
      </div>
    `;
    quizCard.querySelectorAll('.quiz-option').forEach(btn => {
      btn.addEventListener('click', () => handleQuizAnswer(btn, item));
    });
  }

  function handleQuizAnswer(btn, item){
    const chosen = parseInt(btn.dataset.i, 10);
    const allBtns = quizCard.querySelectorAll('.quiz-option');
    allBtns.forEach(b => b.style.pointerEvents = 'none');
    if (chosen === item.correct){
      btn.classList.add('correct');
      quizScore++;
      quizScoreNum.textContent = quizScore;
      spawnMiniHearts(btn);
    } else {
      btn.classList.add('wrong');
      allBtns[item.correct].classList.add('correct');
    }
    setTimeout(() => {
      quizIndex++;
      renderQuiz();
    }, 1000);
  }

  function spawnMiniHearts(originEl){
    const rect = originEl.getBoundingClientRect();
    for (let i = 0; i < 8; i++){
      const h = document.createElement('div');
      h.textContent = '❤';
      h.style.position = 'fixed';
      h.style.left = (rect.left + rect.width / 2) + 'px';
      h.style.top = (rect.top + rect.height / 2) + 'px';
      h.style.color = '#FF4F81';
      h.style.fontSize = (12 + Math.random() * 10) + 'px';
      h.style.pointerEvents = 'none';
      h.style.zIndex = 9500;
      h.style.transition = 'transform 1s ease, opacity 1s ease';
      document.body.appendChild(h);
      requestAnimationFrame(() => {
        const dx = (Math.random() - 0.5) * 160;
        const dy = -100 - Math.random() * 80;
        h.style.transform = `translate(${dx}px, ${dy}px) rotate(${(Math.random()-0.5)*60}deg)`;
        h.style.opacity = '0';
      });
      setTimeout(() => h.remove(), 1100);
    }
  }
  renderQuiz();

  /* ---------- MINI GAME: Catch My Heart ---------- */
  const gameField = document.getElementById('game-field');
  const gameHeart = document.getElementById('game-heart');
  const gameScoreEl = document.getElementById('game-score');
  const gameStartBtn = document.getElementById('game-start');
  const gameTaunt = document.getElementById('game-taunt');
  let gameScore = 0;
  let gameActive = false;
  const taunts = ["Oye almost!", "Haha too slow!", "So close 😏", "Try again!"];

  function moveHeart(){
    const fw = gameField.clientWidth, fh = gameField.clientHeight;
    const heartSize = 50;
    const x = Math.random() * (fw - heartSize);
    const y = Math.random() * (fh - heartSize);
    gameHeart.style.left = x + 'px';
    gameHeart.style.top = y + 'px';
  }

  function showTaunt(text){
    gameTaunt.textContent = text;
    gameTaunt.classList.add('show');
    setTimeout(() => gameTaunt.classList.remove('show'), 900);
  }

  gameHeart.addEventListener('click', () => {
    if (!gameActive) return;
    gameScore++;
    gameScoreEl.textContent = gameScore;
    if (gameScore >= 10){
      gameActive = false;
      showTaunt("You got my heart ❤️");
      launchConfetti();
      gameHeart.style.animation = 'none';
    } else {
      showTaunt(taunts[Math.floor(Math.random() * taunts.length)]);
      moveHeart();
    }
  });

  gameStartBtn.addEventListener('click', () => {
    gameScore = 0;
    gameScoreEl.textContent = 0;
    gameActive = true;
    gameHeart.style.animation = '';
    moveHeart();
    gameStartBtn.textContent = 'Restart';
  });

  // Heart dodges a little on hover too, for extra teasing (desktop only)
  gameField.addEventListener('mousemove', (e) => {
    if (!gameActive) return;
    const rect = gameHeart.getBoundingClientRect();
    const fieldRect = gameField.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    const dist = Math.hypot(dx, dy);
    if (dist < 55 && Math.random() < 0.5){
      moveHeart();
    }
  });

  /* ---------- 5. DATE CHALLENGE ---------- */
  const dateNo = document.getElementById('date-no');
  const dateYes = document.getElementById('date-yes');
  const dateMsg = document.getElementById('date-msg');
  const dateMessages = ["Nice Try 😂", "No option disabled", "Think Again 😝"];
  let dateNoMoves = 0;

  function escapeButton(btn, container){
    const rect = container.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const maxX = rect.width - btnRect.width;
    const maxY = rect.height - btnRect.height;
    const x = Math.random() * Math.max(maxX, 40);
    const y = (Math.random() - 0.5) * Math.max(maxY, 40);
    btn.style.position = 'relative';
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
  }

  function dodgeNo(e){
    dateNoMoves++;
    const container = dateNo.closest('.date-btns');
    escapeButton(dateNo, container);
    dateMsg.textContent = dateMessages[dateNoMoves % dateMessages.length];
  }
  dateNo.addEventListener('mouseenter', dodgeNo);
  dateNo.addEventListener('click', (e) => { e.preventDefault(); dodgeNo(); });
  dateNo.addEventListener('touchstart', (e) => { e.preventDefault(); dodgeNo(); }, { passive: false });

  let dateYesScale = 1;
  const dateGrowInterval = setInterval(() => {
    if (dateYesScale < 1.5){
      dateYesScale += 0.06;
      dateYes.style.transform = `scale(${dateYesScale})`;
    }
  }, 2500);

  dateYes.addEventListener('click', () => {
    clearInterval(dateGrowInterval);
    dateMsg.style.color = '#FFD700';
    dateMsg.textContent = "Yesss! It's a date ❤️";
    launchConfetti();
    spawnBurstHearts(dateYes);
  });

  /* ---------- 7. LOVE LETTER — typing animation ---------- */
  const letterText = document.getElementById('letter-text');
  const letterSection = document.getElementById('letter');
  const letterMessage = `My Love,

I don't know how to say this without sounding like every love song ever written, so I'll just say it plainly: you make ordinary days feel like something worth remembering.

I love the way you laugh at your own jokes before you've even finished telling them. I love how you fall asleep mid-sentence and swear you were "just resting your eyes." I love that being around you feels less like effort and more like home.

This whole little page, every silly game, every corny animation, it's all just my long way of saying one thing:

I'm the luckiest person for getting to love you.


from your love
`;

  let letterTyped = false;
  let letterCharIndex = 0;
  function typeLetter(){
    if (letterCharIndex < letterMessage.length){
      letterText.textContent += letterMessage.charAt(letterCharIndex);
      letterCharIndex++;
      setTimeout(typeLetter, 22);
    }
  }
  const letterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !letterTyped){
        letterTyped = true;
        typeLetter();
      }
    });
  }, { threshold: 0.4 });
  letterObserver.observe(letterSection);

  /* ---------- 8. SLIDESHOW (15 placeholder slides) ---------- */
  const slideshowTrack = document.getElementById('slideshow-track');
  const slideshowDots = document.getElementById('slideshow-dots');
  const slideCaptions = [
    "Where it all started", "A quiet afternoon", "Our first real fight (and hug after)",
    "That road trip", "Rain-soaked and laughing", "The playlist we made",
    "Midnight snack runs", "Your favorite hoodie (that I stole)", "That one bad haircut phase",
    "Handwritten notes", "Our tiny apartment plans", "Movie night, every time",
    "The photo you hate", "The photo I love", "Right up to now"
  ];
  for (let i = 0; i < 15; i++){
    const slide = document.createElement('figure');
    slide.className = 'slide' + (i === 0 ? ' active' : '');
    slide.innerHTML = `
      <img src="images/slide${i + 1}.jpg" alt="${slideCaptions[i]}" loading="lazy" onerror="this.parentElement.classList.add('img-fallback')">
      <figcaption>${slideCaptions[i]}</figcaption>
    `;
    slideshowTrack.appendChild(slide);
    const dot = document.createElement('span');
    if (i === 0) dot.classList.add('active');
    slideshowDots.appendChild(dot);
  }
  const slides = slideshowTrack.querySelectorAll('.slide');
  const dots = slideshowDots.querySelectorAll('span');
  let slideIndex = 0;
  function showSlide(i){
    slides[slideIndex].classList.remove('active');
    dots[slideIndex].classList.remove('active');
    slideIndex = i % slides.length;
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
  }
  setInterval(() => showSlide(slideIndex + 1), 3200);

  /* ---------- 9. FINAL PROPOSAL SEQUENCE ---------- */
  const finalSection = document.getElementById('final');
  const revealLines = document.querySelectorAll('.reveal-line');
  const finalQuestion = document.getElementById('final-question');
  const finalButtons = document.getElementById('final-buttons');
  const finalMessage = document.getElementById('final-message');
  const finalBg = document.getElementById('final-bg');
  const petalsLayer = document.getElementById('petals-layer');
  let finalTriggered = false;

  function spawnPetal(){
    const p = document.createElement('div');
    p.className = 'petal';
    p.textContent = '❁';
    p.style.left = Math.random() * 100 + '%';
    p.style.fontSize = (10 + Math.random() * 14) + 'px';
    p.style.setProperty('--drift', (Math.random() * 150 - 75) + 'px');
    p.style.animationDuration = (6 + Math.random() * 6) + 's';
    petalsLayer.appendChild(p);
    setTimeout(() => p.remove(), 13000);
  }

  function runFinalSequence(){
    if (finalTriggered) return;
    finalTriggered = true;
    for (let i = 0; i < 40; i++) setTimeout(spawnPetal, i * 300);
    setInterval(spawnPetal, 700);

    let delay = 400;
    revealLines.forEach((line, i) => {
      setTimeout(() => {
        revealLines.forEach(l => l.classList.remove('show'));
        line.classList.add('show');
      }, delay);
      delay += 1400;
    });
    setTimeout(() => {
      revealLines.forEach(l => l.classList.remove('show'));
      finalQuestion.classList.add('show');
    }, delay);
    delay += 900;
    setTimeout(() => {
      finalButtons.classList.add('show');
    }, delay);
  }

  const finalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) runFinalSequence();
    });
  }, { threshold: 0.5 });
  finalObserver.observe(finalSection);

  const finalNo = document.getElementById('final-no');
  function dodgeFinalNo(){
    const container = finalButtons;
    escapeButton(finalNo, container);
  }
  finalNo.addEventListener('mouseenter', dodgeFinalNo);
  finalNo.addEventListener('click', (e) => { e.preventDefault(); dodgeFinalNo(); });
  finalNo.addEventListener('touchstart', (e) => { e.preventDefault(); dodgeFinalNo(); }, { passive: false });

  function acceptForever(){
    finalBg.classList.add('galaxy');
    finalMessage.classList.add('show');
    finalMessage.setAttribute('aria-hidden', 'false');
    launchConfetti(true);
    launchFireworks();
    for (let i = 0; i < 30; i++) setTimeout(spawnHeart, i * 60);
    playMusic();
  }
  document.getElementById('final-yes').addEventListener('click', acceptForever);
  document.getElementById('final-absolutely').addEventListener('click', acceptForever);

  /* ---------- CONFETTI + FIREWORKS (canvas) ---------- */
  const canvas = document.getElementById('fx-canvas');
  const ctx = canvas.getContext('2d');
  function resizeCanvas(){
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let particles = [];
  const confettiColors = ['#FF4F81', '#E6B17E', '#FFD700', '#FFFFFF'];

  function launchConfetti(big){
    const count = big ? 220 : 90;
    for (let i = 0; i < count; i++){
      particles.push({
        type: 'confetti',
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 200,
        vx: (Math.random() - 0.5) * 4,
        vy: 2 + Math.random() * 4,
        size: 4 + Math.random() * 6,
        color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
        rotation: Math.random() * 360,
        vr: (Math.random() - 0.5) * 10,
        life: 0,
        maxLife: 240
      });
    }
    ensureLoop();
  }

  function launchFireworks(){
    const bursts = 5;
    for (let b = 0; b < bursts; b++){
      setTimeout(() => {
        const cx = canvas.width * (0.2 + Math.random() * 0.6);
        const cy = canvas.height * (0.2 + Math.random() * 0.4);
        const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        for (let i = 0; i < 60; i++){
          const angle = (Math.PI * 2 * i) / 60;
          const speed = 2 + Math.random() * 3;
          particles.push({
            type: 'spark',
            x: cx, y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: 2 + Math.random() * 2,
            color,
            life: 0,
            maxLife: 70
          });
        }
      }, b * 450);
    }
    ensureLoop();
  }

  let loopRunning = false;
  function ensureLoop(){
    if (!loopRunning){
      loopRunning = true;
      requestAnimationFrame(fxLoop);
    }
  }

  function fxLoop(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.life++;
      p.x += p.vx;
      p.y += p.vy;
      if (p.type === 'confetti'){
        p.vy += 0.03;
        p.rotation += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      } else if (p.type === 'spark'){
        p.vy += 0.02;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life < p.maxLife && p.y < canvas.height + 40);
    if (particles.length > 0){
      requestAnimationFrame(fxLoop);
    } else {
      loopRunning = false;
    }
  }

  function spawnBurstHearts(originEl){
    const rect = originEl.getBoundingClientRect();
    for (let i = 0; i < 12; i++){
      const h = document.createElement('div');
      h.textContent = '❤';
      h.style.position = 'fixed';
      h.style.left = (rect.left + rect.width / 2) + 'px';
      h.style.top = (rect.top + rect.height / 2) + 'px';
      h.style.color = i % 2 === 0 ? '#FF4F81' : '#FFD700';
      h.style.fontSize = (14 + Math.random() * 16) + 'px';
      h.style.pointerEvents = 'none';
      h.style.zIndex = 9500;
      h.style.transition = 'transform 1.2s ease, opacity 1.2s ease';
      document.body.appendChild(h);
      requestAnimationFrame(() => {
        const angle = Math.random() * Math.PI * 2;
        const dist = 80 + Math.random() * 120;
        h.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) rotate(${(Math.random()-0.5)*90}deg)`;
        h.style.opacity = '0';
      });
      setTimeout(() => h.remove(), 1300);
    }
  }

  /* ---------- 10. MUSIC TOGGLE ---------- */
  const musicToggle = document.getElementById('music-toggle');
  const bgMusic = document.getElementById('bg-music');
  let musicPlaying = false;

  function playMusic(){
    bgMusic.play().then(() => {
      musicPlaying = true;
      musicToggle.classList.add('playing');
    }).catch(() => { /* autoplay blocked or file missing — silently ignore */ });
  }
  musicToggle.addEventListener('click', () => {
    if (musicPlaying){
      bgMusic.pause();
      musicPlaying = false;
      musicToggle.classList.remove('playing');
    } else {
      playMusic();
    }
  });

  /* ---------- Scroll progress bar ---------- */
  const progressFill = document.getElementById('progress-fill');
  function updateProgress(){
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressFill.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  /* ---------- Dot navigation active state ---------- */
  const dotLinks = document.querySelectorAll('#dot-nav .dot');
  const sections = document.querySelectorAll('main .section');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting){
        const id = entry.target.id;
        dotLinks.forEach(d => d.classList.toggle('active', d.getAttribute('href') === '#' + id));
      }
    });
  }, { threshold: 0.5 });
  sections.forEach(s => navObserver.observe(s));

  /* ---------- Ending date ---------- */
  const frameDate = document.getElementById('frame-date');
  frameDate.textContent = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

  /* cleanup on unload */
  window.addEventListener('beforeunload', () => clearInterval(heartInterval));

});