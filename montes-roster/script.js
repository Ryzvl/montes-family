const roster = [
  { id: 'ryys-wife', title: "Ryy's Wife", names: ['Erin Villamor Montes'] },
  { id: 'godfathers', title: 'Godfathers', names: ['Dagul Montes', 'Ryy Montes', 'Kiel Montes'] },
  { id: 'founders', title: 'Founders', names: ['Luthor Montes', 'Jherwin Montes', 'Asiong Montes', 'Chester Montes', 'Hudas Montes', 'Kel Montes'] },
  { id: 'respected', title: 'Respected', names: ['Ghion Montes', 'Cris Montes', 'Art Montes', 'Youzen Montes', 'James Montes', 'Prince Montes', 'Ryan Montes', 'Natch Montes', 'Broke Montes', 'Stan Montes'] },
  { id: 'expensive', title: 'Expensive', names: ['Heart', 'Kaye', 'Smokey', 'Yamii', 'Steve', 'Riku', 'Jay', 'Soj', 'Ibara', 'Prens', 'Divine', 'Robz'] }
];

const portraitFiles = Array.from({ length: 28 }, (_, index) => `roster-${String(index + 1).padStart(2, '0')}.jpg`);
const portraits = new Map();
roster.flatMap((group) => group.names).filter((name) => name !== 'Heart' && name !== 'Kaye').forEach((name, index) => portraits.set(name, portraitFiles[index]));
portraits.set('Erin Villamor Montes', 'roster-erin.jpg');
portraits.set('Heart', 'roster-heart.jpg');
portraits.set('Kaye', 'roster-kaye.jpg');
portraits.set('Divine', 'divine.jpg');
portraits.set('Robz', 'robz.jpg');
portraits.set('Stan Montes', 'stan-montes.jpg');

const rosterRoot = document.querySelector('#roster');
roster.forEach((group, groupIndex) => {
  const section = document.createElement('section');
  section.className = 'roster-section';
  section.id = group.id;
  section.innerHTML = `<div class="section-label"><h2>${group.title}</h2><span>Roster · 00${groupIndex + 1}</span></div><div class="people-grid"></div>`;
  const grid = section.querySelector('.people-grid');
  group.names.forEach((name, index) => {
    const initials = name.split(' ').map((part) => part[0]).join('').slice(0, 2);
    const person = document.createElement('article');
    person.className = 'person';
    person.dataset.initials = initials;
    if (portraits.has(name)) person.style.setProperty('--portrait', `url('${portraits.get(name)}')`);
    person.style.setProperty('--hue', 92 + ((index * 19 + groupIndex * 33) % 48));
    person.innerHTML = `<div class="person__info"><div class="person__name">${name}</div><div class="person__role">${group.title}</div></div>`;
    grid.appendChild(person);
  });
  rosterRoot.appendChild(section);
});

const weather = document.querySelector('#weather');
const lightning = document.createElement('b');
lightning.className = 'lightning';
weather.appendChild(lightning);
for (let index = 0; index < 70; index += 1) {
  const drop = document.createElement('i');
  drop.style.setProperty('--x', `${Math.random() * 100}%`);
  drop.style.setProperty('--delay', `${Math.random() * -1.8}s`);
  drop.style.setProperty('--duration', `${.65 + Math.random() * .7}s`);
  weather.appendChild(drop);
}

const flashLightning = () => {
  if (!document.body.classList.contains('entered')) return;
  weather.classList.add('is-flashing');
  lightning.classList.add('is-visible');
  window.setTimeout(() => {
    weather.classList.remove('is-flashing');
    lightning.classList.remove('is-visible');
  }, 220);
};
window.setInterval(() => {
  if (Math.random() > .42) flashLightning();
}, 4200);

const siteCursor = document.querySelector('#siteCursor');
let cursorMoveTimer;
document.addEventListener('pointermove', (event) => {
  siteCursor.style.left = `${event.clientX}px`;
  siteCursor.style.top = `${event.clientY}px`;
  siteCursor.classList.add('is-moving');
  window.clearTimeout(cursorMoveTimer);
  cursorMoveTimer = window.setTimeout(() => siteCursor.classList.remove('is-moving'), 140);
});

const musicButton = document.querySelector('#musicButton');
const backgroundMusic = document.querySelector('#backgroundMusic');

const setMusicState = (active) => {
  musicButton.classList.toggle('is-playing', active);
  musicButton.setAttribute('aria-pressed', String(active));
  musicButton.querySelector('span').textContent = active ? 'sound on' : 'sound off';
};

backgroundMusic.addEventListener('play', () => setMusicState(true));
backgroundMusic.addEventListener('pause', () => setMusicState(false));

document.querySelector('#enterButton').addEventListener('click', async () => {
  document.querySelector('#intro').classList.add('is-hidden');
  document.body.classList.add('entered');

  try {
    backgroundMusic.load();
    await backgroundMusic.play();
    setMusicState(true);
  } catch {
    setMusicState(false);
  }
});

musicButton.addEventListener('click', async () => {
  if (backgroundMusic.paused) {
    try {
      backgroundMusic.load();
      await backgroundMusic.play();
    } catch {
      setMusicState(false);
      return;
    }
  } else {
    backgroundMusic.pause();
  }

  setMusicState(!backgroundMusic.paused);
});

const navLinks = [...document.querySelectorAll('.site-header nav a')];
const observedSections = [...document.querySelectorAll('main section[id]')];
const observer = new IntersectionObserver((entries) => {
  const visible = entries.find((entry) => entry.isIntersecting);
  if (!visible) return;
  navLinks.forEach((link) => link.classList.toggle('active', link.hash === `#${visible.target.id}`));
}, { rootMargin: '-35% 0px -55% 0px' });
observedSections.forEach((section) => observer.observe(section));
