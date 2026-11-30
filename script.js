const progressBar = document.querySelector('#progressBar');
const updateProgress = () => { const max = document.documentElement.scrollHeight - innerHeight; progressBar.style.width = `${max ? (scrollY / max) * 100 : 0}%`; };
addEventListener('scroll', updateProgress, { passive: true }); updateProgress();

const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); } }), { threshold: .12 });
document.querySelectorAll('.reveal').forEach(item => revealObserver.observe(item));

document.querySelectorAll('.memory-card').forEach(card => card.addEventListener('click', () => card.classList.toggle('flipped')));

const sky = document.querySelector('.sky-section');
const counter = document.querySelector('#starCount');
let stars = 0;
function leaveStar(x, y) {
  const star = document.createElement('span'); star.className = 'floating-star'; star.textContent = Math.random() > .5 ? '✦' : '✧';
  star.style.left = `${x}px`; star.style.top = `${y}px`; star.style.fontSize = `${12 + Math.random() * 14}px`; sky.appendChild(star);
  setTimeout(() => star.remove(), 2300);
  stars++; counter.textContent = `${stars} ${stars === 1 ? 'star' : 'stars'} for Hannah`;
}
sky.addEventListener('click', event => { if (event.target.closest('button')) return; const rect = sky.getBoundingClientRect(); leaveStar(event.clientX - rect.left, event.clientY - rect.top); });
document.querySelector('#starButton').addEventListener('click', () => leaveStar(sky.clientWidth * (.35 + Math.random() * .3), sky.clientHeight * (.36 + Math.random() * .24)));

const playButton = document.querySelector('#playButton');
const songFile = document.querySelector('#songFile');
const songAudio = document.querySelector('#songAudio');
const trackProgress = document.querySelector('.track-progress span');
const playStatus = document.querySelector('#playStatus');
const chooseSong = () => songFile.click();
playButton.addEventListener('click', () => {
  if (!songAudio.src) { chooseSong(); return; }
  if (songAudio.paused) songAudio.play(); else songAudio.pause();
});
document.querySelector('#chooseSong').addEventListener('click', chooseSong);
songFile.addEventListener('change', () => {
  const file = songFile.files?.[0]; if (!file) return;
  songAudio.src = URL.createObjectURL(file);
  document.querySelector('#trackName').textContent = file.name.replace(/\.[^.]+$/, '');
  songAudio.play();
});
songAudio.addEventListener('play', () => { playButton.textContent = 'Ⅱ'; playButton.setAttribute('aria-label', 'Pause music'); document.querySelector('.music-card').classList.add('playing'); playStatus.textContent = 'Playing your song for Hannah ♡'; });
songAudio.addEventListener('pause', () => { playButton.textContent = '▶'; playButton.setAttribute('aria-label', 'Play music'); document.querySelector('.music-card').classList.remove('playing'); if (songAudio.src) playStatus.textContent = 'Paused — whenever you’re ready ♡'; });
songAudio.addEventListener('timeupdate', () => { if (songAudio.duration) trackProgress.style.width = `${(songAudio.currentTime / songAudio.duration) * 100}%`; });
songAudio.addEventListener('ended', () => { trackProgress.style.width = '0'; });

const note = document.querySelector('#answerNote');
const whatsappLink = document.querySelector('#whatsappLink');
const answerPrivacy = document.querySelector('#answerPrivacy');
function offerWhatsAppResponse(answer, acknowledgement) {
  note.textContent = acknowledgement;
  const message = `Hi Noah, I visited your page for me. My answer is: ${answer}`;
  whatsappLink.href = `https://wa.me/263716942118?text=${encodeURIComponent(message)}`;
  whatsappLink.hidden = false;
  answerPrivacy.hidden = false;
}
document.querySelector('#yesButton').addEventListener('click', () => offerWhatsAppResponse('Yes, I’d like that.', 'That makes me really happy. Thank you for choosing this with me. ♡'));
document.querySelector('#thinkButton').addEventListener('click', () => offerWhatsAppResponse('I need a little time.', 'Of course. Take all the time you need — I’m glad you’re here. ♡'));

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => { const open = navLinks.classList.toggle('open'); menuToggle.setAttribute('aria-expanded', open); menuToggle.textContent = open ? '×' : '☰'; });
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { navLinks.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰'; }));
