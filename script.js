/* =========================================================
   OUR LITTLE WORLD — script.js
   ⚙️ Semua yang perlu kamu GANTI ada di bagian CONFIG di bawah.
   ========================================================= */

const CONFIG = {
  // Lagu yang diputar tombol "Play Our Song" (taruh file di folder assets/)
  songLabel: "Our Song",

  // Foto kenangan — ganti "caption" sesuai momennya, dan tambahkan foto asli
  // dengan mengganti gallery-photo di JS jadi <img src="assets/foto1.jpg">
  memories: [
    { 
      image: "./assets/memories/1.jpg",
      caption: "Eyes" 
    },
    { 
      image: "./assets/memories/2.jpg",
      caption: "Song" 
    },
    { 
      image: "./assets/memories/3.jpg",
      caption: "Song" 
    },
    { 
      image: "./assets/memories/4.png",
      caption: "Chibi" 
    }
  ],

  letter: {
    greeting: "Selamat ulang tahunnn sayanggkuu Cacaa🎂💖,",
    body: "Engga kerasa udah 10 Juli aja nihh, 23 tahun ya sekarang... makin tua dikit nih hehe, tapi makin cantik dan makin dewasa juga pastinya😌💕. Di hari ulang tahunmu ini, ada banyak banget doa yang aku titipkan buat kamu, Sayang. Semoga ke depannya semua langkahmu dimudahkan, rezeki kamu dilancarkan, dan apa pun yang lagi kamu perjuangkan sekarang akhirnya berbuah manis. Semoga kamu juga selalu dikelilingi hal-hal baik, ketenangan, and kebahagiaan yang nggak putus-putus. Semoga di umur yang baru ini kamu makin sehat, makin kuat ngadepin apapun yang datang, dan makin percaya sama diri kamu sendiri kalau kamu itu hebat, Sayangg. Semoga semua mimpi-mimpi kamu yang selama ini kamu perjuangkan pelan-pelan, satu-satu bisa kewujud. Aku selalu percaya kamu bisa, dan aku bakal selalu ada buat dukung kamu di setiap langkahnya🤍. Semoga tahun ini jadi tahun yang paling baik buat kamu, penuh kejutan indah, penuh cerita bahagia, dan penuh hal-hal yang bikin kamu makin bersyukur tiap harinya. Sekali lagi, happy birthday Cacaa sayangku🎉",
    signoff: "— Dari aku, untukmu"
  },

  letter2: {
    greeting: "Happy Birthday, Sayangkuu",
    body: "Last but not least, makasih ya udah dateng ke hidup aku. Aku tuh masih suka mikir, gimana ya caranya bisa seberuntung ini ketemu kamu. U're seriously one of the best things that ever happened to me. Kamu itu orangnya lucu, baik banget, dan sayang banget sama orang-orang di sekitar kamu, termasuk aku. Setiap kali aku lagi bete atau capek, entah gimana caranya kamu selalu bisa bikin aku ketawa lagi. U always know exactly what to say, even kalau itu cuma hal receh. Makasih juga karena udah selalu ada, udah nerima aku apa adanya, dan udah sayang aku dengan cara yang bikin aku ngerasa cukup. I want u to know, kamu tuh berharga bukan cuma karena hari ini ulang tahun kamu, tapi setiap hari. Kamu deserve semua hal baik di dunia ini, dan aku nggak pernah mau kehilangan kamu. Semoga ulang tahun kamu tahun ini penuh hal-hal seru dan bikin bahagia ya. Happy birthday, sayangku. I love u i, hari ini dan selamanya💓💗💖",
    signoff: "— I hope you are a part of my never ending story"
  },

  giftMessage: "There is one more thing I want to say… I love you, now and forever. ♡"
};

/* ---------------------------------------------------------
   Background: bintang & hati mengambang
--------------------------------------------------------- */
function initStars(){
  const el = document.getElementById('stars');
  const count = 40;
  for(let i=0;i<count;i++){
    const s = document.createElement('span');
    s.className = 'star';
    s.style.left = Math.random()*100+'%';
    s.style.top = Math.random()*45+'%';
    s.style.animationDelay = (Math.random()*3)+'s';
    el.appendChild(s);
  }
}

function initFloatingHearts(){
  const el = document.getElementById('floatingHearts');
  const symbols = ['♡','♥'];
  const count = 14;
  for(let i=0;i<count;i++){
    const h = document.createElement('span');
    h.className = 'fh';
    h.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    h.style.left = Math.random()*100+'%';
    h.style.fontSize = (12 + Math.random()*14)+'px';
    h.style.animationDuration = (10 + Math.random()*10)+'s';
    h.style.animationDelay = (Math.random()*10)+'s';
    el.appendChild(h);
  }
}

/* ---------------------------------------------------------
   Play song button
--------------------------------------------------------- */
function initSongButton(){
  const btn = document.getElementById('playSongBtn');
  const audio = document.getElementById('bgAudio');
  document.getElementById('songLabel').textContent = CONFIG.songLabel;

  btn.addEventListener('click', () => {
    if(audio.paused){
      audio.play().catch(()=>{ /* file lagu belum ditambahkan */ });
      btn.classList.add('playing');
    } else {
      audio.pause();
      btn.classList.remove('playing');
    }
  });
}

/* ---------------------------------------------------------
   Character tap -> radial bubble menu
--------------------------------------------------------- */
function initBubbleMenu(){
  const character = document.getElementById('character');
  const fab = document.getElementById('heartFab');
  const menu = document.getElementById('bubbleMenu');
  const hint = document.getElementById('hintBubble');
  const speechText = document.getElementById('speechText');

  function toggleMenu(){
    const isOpen = menu.classList.toggle('open');
    fab.classList.toggle('active', isOpen);
    hint.classList.add('hidden');
    speechText.innerHTML = isOpen
      ? "Mau lihat yang mana dulu? 💕"
      : "Hi sayang 💕<br>Mau lihat apa hari ini?";
  }

  character.addEventListener('click', toggleMenu);
  fab.addEventListener('click', toggleMenu);

  menu.querySelectorAll('.bubble').forEach(bubble => {
    bubble.addEventListener('click', () => {
      const name = bubble.dataset.panel;
      openPanel(name);
    });
  });
}

/* ---------------------------------------------------------
   Panels (Memories / Letters / Playlist / Countdown / Surprise)
--------------------------------------------------------- */
function openPanel(name){
  const overlay = document.getElementById('overlay');
  const panel = document.getElementById('panel-' + name);
  if(!panel) return;
  overlay.classList.add('show');
  panel.classList.add('show');

  // close bubble menu behind it
  document.getElementById('bubbleMenu').classList.remove('open');
  document.getElementById('heartFab').classList.remove('active');
}

function closeAllPanels(){
  document.getElementById('overlay').classList.remove('show');
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('show'));
}

function initPanelClosers(){
  document.getElementById('overlay').addEventListener('click', closeAllPanels);
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', closeAllPanels);
  });
  document.addEventListener('keydown', e => { if(e.key === 'Escape') closeAllPanels(); });
}

/* ---------------------------------------------------------
   Memories gallery
--------------------------------------------------------- */
function initMemories(){
  const gallery = document.getElementById('gallery');
  const dots = document.getElementById('galleryDots');
  gallery.innerHTML = '';
  dots.innerHTML = '';

  CONFIG.memories.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'gallery-photo';
    // Ganti isi ini dengan <img src="assets/namafoto.jpg" alt="..."> untuk foto asli
    // card.innerHTML = `<span class="cam">📷</span><span>${m.caption}</span>`;
    card.innerHTML = `<img src="${m.image}" alt="${m.caption}"><span>${m.caption}</span>`;
    gallery.appendChild(card);

    const dot = document.createElement('span');
    if(i === 0) dot.className = 'active';
    dots.appendChild(dot);
  });
}

/* ---------------------------------------------------------
   Letters (bisa dipakai untuk lebih dari satu surat)
--------------------------------------------------------- */
function setupLetter(ids, content){
  document.getElementById(ids.greeting).textContent = content.greeting;
  document.getElementById(ids.body).textContent = content.body;
  document.getElementById(ids.signoff).textContent = content.signoff;

  const envelope = document.getElementById(ids.envelope);
  const paper = document.getElementById(ids.paper);
  envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');
    paper.classList.toggle('show');
  });
}

function initLetters(){
  setupLetter({
    envelope: 'envelope', paper: 'letterPaper',
    greeting: 'letterGreeting', body: 'letterBody', signoff: 'letterSignoff'
  }, CONFIG.letter);

  setupLetter({
    envelope: 'envelope2', paper: 'letterPaper2',
    greeting: 'letterGreeting2', body: 'letterBody2', signoff: 'letterSignoff2'
  }, CONFIG.letter2);
}

function initSurprise(){
  document.getElementById('giftMessage').textContent = '';
  const p = document.createElement('p');
  p.innerHTML = CONFIG.giftMessage;
  document.getElementById('giftMessage').appendChild(p);

  const btn = document.getElementById('openGiftBtn');
  const wrap = document.getElementById('giftWrap');
  const msg = document.getElementById('giftMessage');
  const photoWrap = document.getElementById('giftPhotoWrap');
  const photo = document.getElementById('giftPhoto');

  btn.addEventListener('click', () => {
    wrap.classList.add('opened');
    photo.src = `./assets/aster.png`;
    photoWrap.hidden = false;
    msg.hidden = false;
    btn.textContent = 'Opened 🎉';
    btn.disabled = true;
  });
}

/* ---------------------------------------------------------
   Init
--------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initStars();
  initFloatingHearts();
  initSongButton();
  initBubbleMenu();
  initPanelClosers();
  initMemories();
  initLetters();
  initSurprise();
});
