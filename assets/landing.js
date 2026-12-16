'use strict';

const $ = selector => document.querySelector(selector);
const bar = $('#bar');
const toggle = $('#toggle');
const links = [...document.querySelectorAll('#menu a')];
const sections = links.map(link => $(link.hash));

function showMenu(open) {
  bar.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('use').setAttribute('href', open ? '#close' : '#hamburger');
}
toggle.onclick = () => showMenu(!bar.classList.contains('open'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) showMenu(false);
});
document.addEventListener('focusin', event => {
  if (!bar.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && bar.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
function highlightSection() {
  bar.classList.toggle('solid', scrollY > 30);
  const active = sections.findLastIndex(s => s.getBoundingClientRect().top <= innerHeight * .36);
  links.forEach((link, index) => {
    if (index === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', highlightSection, {passive:true});
addEventListener('resize', () => {
  if (innerWidth > 760) showMenu(false);
  highlightSection();
});
highlightSection();

const full = $('#full');
full.hidden = !document.fullscreenEnabled;
full.onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { full.hidden = true; }
};
document.addEventListener('fullscreenchange', () => {
  const expanded = Boolean(document.fullscreenElement);
  full.querySelector('use').setAttribute('href', expanded ? '#shrink' : '#expand');
  full.title = expanded ? 'Keluar dari layar penuh' : 'Layar penuh';
  full.setAttribute('aria-label', full.title);
});

const music = $('#music');
const track = $('#track');
const trailer = $('#trailer');
const video = trailer.querySelector('video');
let sound = false;
track.volume = .46;
function updateAudio() {
  if (sound && !trailer.open && !document.hidden) {
    track.play().catch(error => {
      if (error.name === 'AbortError') return;
      sound = false;
      updateAudio();
    });
  } else track.pause();
  $('#audio-text').textContent = sound ? 'Musik Aktif' : 'Musik Mati';
  music.setAttribute('aria-pressed', String(sound));
  music.title = sound ? 'Matikan musik' : 'Aktifkan musik';
}
music.onclick = () => { sound = !sound; updateAudio(); };
document.addEventListener('visibilitychange', () => {
  if (document.hidden) video.pause();
  updateAudio();
});
addEventListener('pagehide', () => { track.pause(); video.pause(); });
addEventListener('pageshow', updateAudio);
$('#watch').onclick = () => {
  trailer.showModal();
  updateAudio();
  video.play().catch(() => { /* Kontrol video tetap tersedia untuk memutar manual. */ });
};
trailer.querySelector('button').onclick = () => trailer.close();
trailer.onclick = event => { if (event.target === trailer) trailer.close(); };
trailer.onclose = () => {
  video.pause();
  video.currentTime = 0;
  updateAudio();
};

const pad = n => String(n).padStart(2, '0');
const planets = [
  {name:'Aurelia', light:'#57dfff'},
  {name:'Kronos', light:'#ffb57a', type:'Raksasa gas', spec:'542 km', rings:true,
    text:'Cincin Kronos terlihat seperti satu pita emas dari kejauhan. Dekati dari samping untuk melihat celah di antara lapisannya.'},
  {name:'Nysa', light:'#cfc2ff', type:'Bebatuan', spec:'176 km',
    text:'Nysa tampak seperti titik kecil di antara planet-planet raksasa. Terbang mendekat untuk melihat lekuk permukaannya yang kelabu keunguan.'},
  {name:'Vesper', light:'#ff825a', type:'Vulkanik', spec:'846 km',
    text:'Di sisi gelap Vesper, pijar lava membentuk garis-garis jingga di antara bebatuan. Ikuti alurnya dari atas permukaan planet.'},
  {name:'Boreas', light:'#89b9ff', type:'Es', spec:'630 km',
    text:'Lapisan es dan awan pucat menyelimuti Boreas. Coba matikan tampilan pesawat dengan mengganti kamera untuk menikmati seluruh cakrawalanya.'},
  {name:'Lyra', light:'#cf89ff', type:'Raksasa gas', spec:'904 km', rings:true,
    text:'Lyra adalah planet terbesar di semesta ASTRA. Lintasi bidang cincinnya untuk melihat bayangan planet jatuh di sepanjang pita keemasan.'},
  {name:'Kirana', light:'#5deead', type:'Samudra', spec:'518 km',
    text:'Kirana mudah dikenali dari semburat hijau di tepi atmosfernya. Terbanglah di atas lautan untuk melihat awan bergerak perlahan.'}
];
const ships = [
  {name:'Arunika', light:'#57dfff'},
  {name:'Rajawali', light:'#37f7cc', type:'Sayap sabit', spec:'Pendorong linear',
    text:'Ujung sayap Rajawali melengkung ke depan seperti bulan sabit. Saat turbo aktif, pendorong di belakangnya meninggalkan jejak hijau terang.'},
  {name:'Cakra', light:'#ff8951', type:'Bodi modular', spec:'Empat mesin plasma',
    text:'Empat mesin plasma berjajar di buritan Cakra. Lihat semburan jingganya dari kamera belakang saat melesat melewati asteroid.'}
];

// Tombol, tombol panah keyboard, dan usapan berbagi urutan yang sama.
function gallery(controls, surface, size, render) {
  let index = 0;
  function select(i) {
    index = (i + size) % size;
    render(index);
  }
  controls.querySelector('.prev').onclick = () => select(index - 1);
  controls.querySelector('.next').onclick = () => select(index + 1);
  controls.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      select(index + (event.key === 'ArrowRight' ? 1 : -1));
      if (event.target.closest('.choices')) controls.querySelector('[aria-pressed=true]').focus();
    }
  });
  let start;
  surface.addEventListener('pointerdown', event => {
    if (event.isPrimary && event.pointerType !== 'mouse') start = event;
  });
  surface.addEventListener('pointercancel', () => { start = null; });
  surface.addEventListener('pointerup', event => {
    if (!start || start.pointerId !== event.pointerId) return;
    const x = event.clientX - start.clientX, y = event.clientY - start.clientY;
    start = null;
    if (Math.abs(x) > 38 && Math.abs(x) > 1.4 * Math.abs(y)) select(index + (x < 0 ? 1 : -1));
  });
  return select;
}

function catalog(selector, folder, items) {
  const section = $(selector);
  const find = selector => section.querySelector(selector);
  const model = find('.model');
  const image = find('.model img');
  const [type, spec] = section.querySelectorAll('dd');
  // Bagian pertama tetap bisa dibaca sebelum JavaScript berjalan.
  Object.assign(items[0], {type:type.textContent, spec:spec.textContent, text:find('.details p').textContent});
  const choose = gallery(section, model, items.length, i => {
    const item = items[i];
    section.style.setProperty('--light', item.light);
    find('h2').textContent = item.name;
    find('.kicker span').textContent = pad(i+1) + ' / ' + pad(items.length);
    find('.details p').textContent = item.text;
    type.textContent = item.type;
    spec.textContent = item.spec;
    model.classList.toggle('ringed', Boolean(item.rings));
    image.src = item.src;
    image.alt = item.name;
    buttons.forEach((button,j) => button.setAttribute('aria-pressed', String(j===i)));
    const fly = find('#fly');
    if (fly) {
      fly.firstChild.textContent = 'Terbang dengan ' + item.name;
      fly.hash = 'pesawat=' + item.name.toLowerCase();
    }
  });
  const buttons = items.map((item, i) => {
    const button = document.createElement('button');
    const icon = new Image();
    const label = document.createElement('span');
    item.src = 'assets/' + folder + '/' + item.name.toLowerCase() + '.webp';
    icon.loading = 'lazy';
    icon.src = item.src;
    icon.alt = '';
    label.textContent = item.name;
    button.append(icon, label);
    button.setAttribute('aria-pressed', String(i===0));
    button.onclick = () => choose(i);
    find('.choices').append(button);
    return button;
  });
  return choose;
}
catalog('#planet', 'planet', planets);
const selectShip = catalog('#hanggar', 'pesawat', ships);

const scenes = document.querySelectorAll('.scene');
const callout = $('.callout');
gallery($('.slideshow'), $('.scenes'), scenes.length, i => {
  scenes.forEach((el,j) => {
    el.classList.toggle('visible', i === j);
    el.setAttribute('aria-hidden', String(i !== j));
  });
  $('.counter b').textContent = pad(i+1);
  $('.counter i').style.transform = 'translateX(' + 100*i + '%)';
  $('#scene-status').textContent = ships[i].name + ', ' + (i+1) + ' dari ' + scenes.length;
  callout.querySelector('small').textContent = 'Pesawat ' + pad(i+1);
  callout.querySelector('strong').textContent = ships[i].name;
  callout.setAttribute('aria-label', 'Lihat ' + ships[i].name + ' di hanggar');
  selectShip(i);
});
callout.onclick = () => selectShip([...scenes].indexOf($('.scene.visible')));

const devices = document.querySelectorAll('.devices button');
devices.forEach(button => {
  button.onclick = () => {
    devices.forEach(option => {
      option.setAttribute('aria-pressed', String(option === button));
      document.getElementById(option.getAttribute('aria-controls')).hidden = option !== button;
    });
  };
});
if (matchMedia('(pointer:coarse)').matches || innerWidth <= 620) devices[1].click();

const stars = $('#stars');
for (let i=0; i<46; i++) {
  const star = document.createElement('i');
  star.style.left = Math.random() * 55 + '%';
  star.style.top = Math.random() * 96 + '%';
  star.style.animationDelay = -Math.random() * 9 + 's';
  star.style.scale = .4 + Math.random() * .8;
  stars.append(star);
}
