const tracks = [
  {
    n: "01",
    title: "Wake Up Call",
    act: "ACT I — THE FALL",
    desc: "Sparse 6LACK-style heartbeat bass. Opening eyes to fluorescent lights, gasoline and regret. Three days gone. The wake up call."
  },
  {
    n: "02",
    title: "JOKERS",
    act: "ACT I — THE FALL",
    desc: "Hypnotic Gunna pocket over syncopated Afro-trap drums. The night at JOKERS, the borrowed money, the stolen keys, the reckless momentum."
  },
  {
    n: "03",
    title: "3 Times",
    act: "ACT I — THE FALL",
    desc: "Dark reversed-piano Brent Faiyaz atmosphere. The crash frame by frame: roof hits the earth three times. Blood on the dash. Still breathing."
  },
  {
    n: "04",
    title: "Nothing Short of A Miracle",
    act: "ACT I — THE FALL",
    desc: "Soaring gospel-tinged R&B. Walking out of folded metal. Physics said no. Grace said yes."
  },
  {
    n: "05",
    title: "Pinn",
    act: "ACT II — THE SYSTEM",
    desc: "Claustrophobic minimalist 6LACK space. Strip search, slab bed, heavy door. 72 hours in the Penn staring at the wall."
  },
  {
    n: "06",
    title: "Eight to Four",
    act: "ACT II — THE SYSTEM",
    desc: "Jazzy boom-bap + Afro-guitar sample. Mick Jenkins-style dense verse breaking down the 8k to 4k bail negotiation and the economics of freedom."
  },
  {
    n: "07",
    title: "Minority Report",
    act: "ACT II — THE SYSTEM",
    desc: "Cinematic drums and choir chops. Zooming out from one crash to the systemic cage, lack of infrastructure and generational pressure."
  },
  {
    n: "08",
    title: "Solitary",
    act: "ACT II — THE SYSTEM",
    desc: "Raw acoustic guitar, no autotune. Direct prayer. The ego breaks; the turnaround begins."
  },
  {
    n: "09",
    title: "The Operating System",
    act: "ACT III — THE ASCENT",
    desc: "Clean melodic trap + Afro-bass bounce. Deleted vices, gym at 5AM, Gold Bot, journal, code. Building the system so you don't crash in the crash."
  },
  {
    n: "10",
    title: "Grace & Grit",
    act: "ACT III — THE ASCENT",
    desc: "Anthemic bass-heavy Faiyaz hook. Cuffs couldn't cuff the mind. Turning pain into protocol and building the legacy."
  },
  {
    n: "11",
    title: "Xndrulxno Milano",
    act: "ACT III — THE ASCENT",
    desc: "Spoken-word outro over cinematic Afro-fusion horns. The rebrand. The arrival of the new man: Xndrulxno Milano."
  }
];

const tracklistEl = document.getElementById('tracklist');
const detailEl = document.getElementById('trackDetail');

if (tracklistEl) {
  tracks.forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'track-item';
    div.innerHTML = `
      <span class="track-num">${t.n}</span>
      <span class="track-title">${t.title}</span>
      <span class="track-act">${t.act}</span>
    `;
    div.addEventListener('click', () => {
      document.querySelectorAll('.track-item').forEach(el => el.classList.remove('active'));
      div.classList.add('active');
      detailEl.innerHTML = `<strong>${t.title}</strong> — ${t.desc}`;
    });
    tracklistEl.appendChild(div);
  });
}

const toggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}
