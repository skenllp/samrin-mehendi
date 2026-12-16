const MUSIC = 'assets/music.mp3';
const TARGET = new Date('2026-12-23T18:00:00+05:30').getTime();
const VENUE = 'Royal Convention Centre, Marampally, Aluva, Ernakulam';
const $ = s => document.querySelector(s);

function countdown() {
  const left = TARGET - Date.now(), s = Math.max(0, Math.floor(left / 1000));
  $('.count').innerHTML = left <= 0 ? '' : [['Days', s / 86400], ['Hours', s / 3600 % 24], ['Minutes', s / 60 % 60], ['Seconds', s % 60]]
    .map(([label, v]) => `<div><b>${String(Math.floor(v)).padStart(2, '0')}</b><span>${label}</span></div>`).join('');
  if (left <= 0) { $('.count').className = 'count script mid'; $('.count').style.display = 'block'; $('.count').textContent = 'The celebration has begun!'; }
}
countdown(); setInterval(countdown, 1000);

function calendar(){
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Samrin//Mehendi//EN','BEGIN:VEVENT','UID:samrin-mehendi-20261223','DTSTAMP:20261216T000000Z','DTSTART:20261223T123000Z','DTEND:20261223T153000Z','SUMMARY:Samrin’s Mehendi Night',`LOCATION:${VENUE.replaceAll(',','\\,')}`,'DESCRIPTION:Dress code: Pastel colours','END:VEVENT','END:VCALENDAR',''].join('\r\n')
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='samrin-mehendi-night.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

$('#calendar').onclick = calendar;

$('#share').onclick = async () => {
  const data = { title: 'Samrin’s Mehendi Night', text: `You’re invited! 23 December 2026, 6:00 PM at ${VENUE}.`, url: location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(`${data.text} ${data.url}`); $('#note').textContent = 'Invitation copied'; }
  } catch (e) {
    if (e.name !== 'AbortError') $('#note').textContent = 'Couldn’t share. Copy the page address instead.';
  }
};

if (MUSIC) {
  const audio = new Audio(MUSIC), button = $('#music');
  audio.loop = true; button.hidden = false;
  button.onclick = () => audio.paused ? audio.play() : audio.pause();

  // Play on load; if the browser blocks it, start on the guest's first tap or key press.
  const events = ['click', 'touchend', 'keydown'];
  const stop = () => events.forEach(n => document.removeEventListener(n, start));
  const start = e => {
    if (e && button.contains(e.target)) return stop(); // the button handles itself
    audio.play().then(stop).catch(() => {});
  };
  events.forEach(n => document.addEventListener(n, start));
  start();
  audio.onplay = () => { button.textContent = '❚❚'; button.ariaLabel = 'Pause music'; };
  audio.onpause = () => { button.textContent = '♪'; button.ariaLabel = 'Play music'; };
}

// Scroll reveals and gentle parallax
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const seen = new IntersectionObserver(list => list.forEach(e => e.isIntersecting && e.target.classList.add('seen')), { threshold: .2 });
  document.querySelectorAll('section').forEach(el => seen.observe(el));
}
if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
  addEventListener('scroll', () => $('.arch').style.setProperty('--shift', Math.min(scrollY, 700) / 10 + 'px'), { passive: true });
