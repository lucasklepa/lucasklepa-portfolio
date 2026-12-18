const featuredProjects = [
  {
    slug: "der-klassiker", title: "Der Klassiker", cover: "der-klassiker.jpeg",
    category: "Motion / Film",
    description: "An advertising film for the 2023 German football derby between Borussia Dortmund and Bayern Munich, created for the Bundesliga.",
    credits: "Video editing / Motion — Lucas Klepa\nCreative direction — Gabriel Mesquita\nArt direction — Felipe Martins\nAgency — M&C Saatchi Sport & Entertainment\nClient — Bundesliga / DFL",
    gallery: ["der-klassiker-detail-1.jpeg", "der-klassiker-detail-2.jpeg"]
  },
  {
    slug: "next-level-medical", title: "Next Level Medical", cover: "next-level-medical.jpeg",
    category: "Product / UI & UX",
    description: "A learning experience platform for physicians, offering on-demand courses focused on plastic surgery and cosmetic procedures.",
    credits: "UI / UX design — Lucas Klepa\nArt direction — Bruno Diza\nProduct design — Gustavo Melles\nAgencies — Upper ADucation / Alta Performance Web",
    gallery: ["next-level-medical-detail-1.png", "next-level-medical-detail-2.png"]
  },
  {
    slug: "comunidade-led", title: "Comunidade LED", cover: "comunidade-led.jpeg",
    category: "Product / UI & UX",
    sections: ["Overview", "Projects", "Profiles", "Timeline", "Groups", "Devices"],
    story: `
      <div class="case-lead">
        <h3>What happens after the awards are handed out?</h3>
        <div><p>Across Brazil, people are finding new ways to teach and learn. Globo and Fundação Roberto Marinho created Movimento LED – Luz na Educação to give that work a wider audience. The Prêmio LED recognizes outstanding initiatives, and the Festival LED brings people together to exchange ideas.</p>
        <p>I helped design Comunidade LED, a learning experience platform that pairs courses and project stories with member profiles, a shared timeline and discussion groups. Launched at the first festival in 2022, it gives educators, students, creators and organizations a place to learn from one another all year.</p></div>
      </div>
      <dl class="team led-team">
        <div><dt>UI / UX Design</dt><dd>Lucas Klepa<br>Gabriel Abussafi</dd></div>
        <div><dt>Project Manager</dt><dd>Gustavo Melles</dd></div>
        <div><dt>Lead Development</dt><dd>Leandro Fortes</dd></div>
        <div><dt>Agencies</dt><dd>Upper ADucation<br>Alta Performance Web</dd></div>
        <div><dt>Back-end Development</dt><dd>Humberto Falcão</dd></div>
        <div><dt>Front-end Development</dt><dd>Henrique Guerra</dd></div>
        <div><dt>Full Stack Development</dt><dd>Yan Ramos</dd></div>
        <div><dt>Client</dt><dd>Rede Globo</dd></div>
      </dl>
      <section class="chapter">
        <div class="spread">
          <h3>Giving projects a life beyond the prize</h3>
          <div><p>In the project library, a program encouraging girls to pursue science sits alongside an initiative training young farmers. How do you help someone discover an idea from a field they might never think to explore?</p>
          <p>We gave every project a simple introduction. A photograph, a title and a few lines about its purpose invite people to look closer. Inside, members can see where the initiative began, who it serves and what the team set out to change.</p></div>
        </div>
        <figure><img src="assets/comunidade-led-detail-1.jpg" width="1200" height="663" loading="lazy" decoding="async" alt="Desktop project cards alongside a mobile summary with the initiative’s category, scope and locations"></figure>
        <div class="spread led-follow">
          <h3>Could it work somewhere else?</h3>
          <p>For a community interested in adapting a project, one of the first questions is what it would take to get started. We made that part of the project page. A three-level scale shows whether the idea is easy to put into practice or might require extra funding and support.</p>
        </div>
        <img src="assets/comunidade-led-detail-2.jpg" width="1200" height="663" loading="lazy" decoding="async" alt="Programa Futuras Cientistas on desktop and a three-level scale for replicating a project on mobile">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Finding the people behind the ideas</h3>
          <p>A shared interest can be a better introduction than a job title. Alongside a photo and a short bio, members can add their skills and interests to their profiles. Recent activity gives visitors a sense of what someone is working on and a reason to send that first message.</p>
        </div>
        <img src="assets/led-profiles-v2.jpg" width="1200" height="663" loading="lazy" decoding="async" alt="Profile details on desktop and a member’s activity, connection and messaging options on mobile">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Sharing the work as it happens</h3>
          <p>A project page captures the big picture. The timeline is where members can share the workshop that just ended, a video of an experiment or a question they’re still trying to answer. We brought text, photos, videos, GIFs and polls into a single feed so the community could follow along and weigh in.</p>
        </div>
        <img src="assets/led-timeline.webp" width="1200" height="663" loading="lazy" decoding="async" alt="Community timeline with a video post, a calendar and active members on desktop and a compact mobile feed">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Keeping a conversation going</h3>
          <div><p>A post can spark a discussion that lasts much longer than its time in the feed. We organized groups around subjects people wanted to revisit, from everyday classroom experiences to teaching in Libras, Brazilian Sign Language.</p>
          <p>Within each group, members can ask questions, compare approaches and share what they’ve learned with people facing similar challenges.</p></div>
        </div>
        <img src="assets/led-groups.webp" width="1200" height="663" loading="lazy" decoding="async" alt="Conversas group directory and the mobile group page for Educando em Libras">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>From the festival to everyday life</h3>
          <p>On desktop, we placed the feed alongside upcoming events and active members. On mobile, we gave the conversation the full width of the screen and kept courses, projects and groups within reach. Someone who discovered an initiative at the festival could follow its progress long after going home.</p>
        </div>
        <figure><img src="assets/led-overview.webp" width="1200" height="940" loading="lazy" decoding="async" alt="Comunidade LED across desktop and mobile, including the awards, learning resources, feed and event calendar"></figure>
      </section>`
  },
  {
    slug: "wizecore", title: "WizeCore", cover: "wm-thumb.webp",
    category: "Creative direction / Product design",
    sections: ["Overview", "Identity", "R&D", "Interface", "WizeHost", "Launch"],
    summary: "A standalone pedal that brings desktop audio plug-ins to the stage, without the computer.",
    story: `
      <div class="case-lead">
        <h3>How do you take your favorite plug-ins on stage without bringing a computer?</h3>
        <div><p>WizeCore is a standalone pedal for guitar, bass, keys, vocals and any other instrument you want to run through effects. I designed the interface around a musician’s sound, whatever the source.</p>
        <p>Most pedals I tried made it hard to share a preset or download one from another player. I wanted musicians to be able to discover a community-made sound, download it directly to the pedal and try it while they were still playing.</p></div>
      </div>
      <dl class="team">
        <div><dt>Creative Director / Product Designer</dt><dd>Lucas Klepa</dd></div>
        <div><dt>Software Engineer</dt><dd>Pedro Nonino</dd></div>
        <div><dt>Electronic Engineer</dt><dd>Arthur Hiroyuki</dd></div>
        <div><dt>Project Manager</dt><dd>Matias Redard</dd></div>
        <div><dt>Client</dt><dd>WizeMice</dd></div>
      </dl>
      <section class="chapter">
        <div class="spread">
          <h3>A visual identity for WizeMice</h3>
          <div><p>I started with a practical question. Could a musician recognize an effect before reading its name? I paired each effect category with a distinct icon and color, then used those pairings across the pedal and desktop interfaces.</p>
          <p>I built the rest of the identity around that palette. The gradients in the WizeMice mark echo the colors on the screen, and the same typeface carries through from the software to the website. I wanted people to recognize WizeMice even when the logo wasn’t in sight.</p></div>
        </div>
        <div class="pair identity">
          <img src="assets/wm-guide.webp" srcset="assets/wm-guide-sm.webp 720w, assets/wm-guide.webp 1168w" sizes="auto, 91vw" decoding="async" width="1168" height="949" loading="lazy" alt="WizeMice logo, color palette, gradients and Barlow typography">
          <div class="icon-board">
            <h4 id="wm-icon-title">WizeMice icons</h4>
            <ul class="fx-icons" aria-labelledby="wm-icon-title">
              ${["Amplifier", "Cabinet", "Compression", "Delay", "Distortion", "Equalizer", "Filter", "Modulation", "Pitch", "Reverb", "Virtual instrument", "Volume"].map(label =>
                `<li><img width="112" height="112" loading="lazy" alt="" src="assets/fx-${label.toLowerCase().replace(" ", "-")}.webp">${label}</li>`).join("")}
            </ul>
            <figure class="tone-icons">
              <div>${Array.from({ length: 7 }, (_, i) => `<img width="56" height="56" loading="lazy" alt="" src="assets/tone-${i}.webp">`).join("")}</div>
              <figcaption>Icons belonging to Tone3000, a third-party library of community-made amp captures.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Research and development</h3>
          <div><p>I interviewed musicians and tested multi-effects pedals to understand where players ran into trouble. The biggest frustration was that players couldn’t install the third-party plug-ins they already relied on. Some pedals also lacked the inputs and outputs their setups required.</p>
          <p>Even when the hardware fit, the workflow could get in the way. Players struggled to organize presets and move them between the pedal and its desktop companion. On stage, finding the right setting in a menu took time they didn’t have.</p></div>
        </div>
        <div class="pair research">
          <figure><img src="assets/wm-early.webp" srcset="assets/wm-early-sm.webp 720w, assets/wm-early.webp 1137w" sizes="auto, 91vw" width="1137" height="1068" loading="lazy" alt="First prototype with two knobs and a dark display in a clear enclosure"><figcaption>Early WizeCore prototype</figcaption></figure>
          <figure><img src="assets/wm-prototype.webp" srcset="assets/wm-prototype-sm.webp 720w, assets/wm-prototype.webp 1305w" sizes="auto, 91vw" decoding="async" width="1305" height="864" loading="lazy" alt="Working touchscreen prototype in a clear enclosure connected to audio cables"><figcaption>Later prototype with the interface running</figcaption></figure>
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Everything within reach</h3>
          <div><p>The hardest part of designing WizeCore was keeping the full desktop toolset within reach on a small touchscreen. Shrinking the desktop layout made the controls too small to tap. Burying them in menus made it easy to lose your place in the chain.</p>
          <p>I made the signal chain the starting point for navigation. Tap an empty slot to browse sounds full screen. Choose a sound and you’re back in the chain, with the new effect in place. Tap the effect to edit it without losing sight of the signal path.</p>
          <p>The layout changes with the task, but the icons, terminology and order of actions stay familiar across WizeCore and WizeHost. Players can move from a mouse to a touchscreen without relearning how to build a sound.</p></div>
        </div>
        <div class="screens">
          <img class="pedal" src="assets/wm-pedal.webp" srcset="assets/wm-pedal-sm.webp 720w, assets/wm-pedal.webp 1424w" sizes="auto, 91vw" width="1424" height="1092" loading="lazy" alt="WizeCore pedal with the signal chain and effect editor open">
          <figure><img src="assets/wm-browse.webp" srcset="assets/wm-browse-sm.webp 720w, assets/wm-browse.webp 1280w" sizes="auto, 91vw" decoding="async" width="1280" height="400" loading="lazy" alt="WizeCore browser showing filters and amp and cabinet models"><figcaption>Choosing an amp and cabinet</figcaption></figure>
          <figure><img src="assets/wm-chain.webp" srcset="assets/wm-chain-sm.webp 720w, assets/wm-chain.webp 1280w" sizes="auto, 91vw" decoding="async" width="1280" height="400" loading="lazy" alt="WizeCore signal chain with two parallel rows of color-coded effects"><figcaption>Tracing two signal paths from input to output</figcaption></figure>
        </div>
      </section>
      <section class="chapter">
        <div class="spread desktop">
          <h3>One sound, from studio to stage</h3>
          <div>
          <p>WizeHost is a free desktop plug-in for building, recording and sharing sounds. You can use it on its own, without a pedal.</p>
          <p>I built the WizeMice experience around presets that travel between musicians and devices. A sound you record at home or discover in the community will be ready to take on stage with WizeCore.</p></div>
        </div>
        <div class="studio">
          <img src="assets/wm-laptop.webp" srcset="assets/wm-laptop-sm.webp 720w, assets/wm-laptop.webp 1058w" sizes="auto, 91vw" decoding="async" width="1058" height="706" loading="lazy" alt="Laptop running WizeHost with a preset browser and two signal paths">
        <div class="host-views">
          <div role="group" aria-label="WizeHost desktop views">
            <button type="button" aria-pressed="true" aria-controls="host-eq">Signal chain</button>
            <button type="button" aria-pressed="false" aria-controls="host-library">Sound library</button>
          </div>
          <img id="host-eq" src="assets/wm-eq.webp" srcset="assets/wm-eq-sm.webp 720w, assets/wm-eq.webp 1500w" sizes="auto, 91vw" decoding="async" width="1500" height="750" loading="lazy" alt="WizeHost signal chain with an equalizer open below it">
          <img id="host-library" hidden src="assets/wm-library.webp" srcset="assets/wm-library-sm.webp 720w, assets/wm-library.webp 1500w" sizes="auto, 91vw" decoding="async" width="1500" height="750" loading="lazy" alt="WizeHost library of amp and cabinet captures beside saved presets">
        </div>
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Finding an audience before launch</h3>
          <div><p>Before the campaign began, I shared WizeCore in Reddit communities where musicians were already comparing pedals and plug-ins. A blueprint post gave people a closer look at the hardware and a way to ask questions about their own setups.</p>
          <p>Our product film was the first video on the WizeMice YouTube channel. It passed 150,000 views in its first week. I built the WizeCore website around the waitlist and designed the pitch deck that helped attract investors.</p></div>
        </div>
        <div class="pair campaign">
          <figure><img src="assets/wm-blueprint.webp" srcset="assets/wm-blueprint-sm.webp 720w, assets/wm-blueprint.webp 894w" sizes="auto, 91vw" decoding="async" width="894" height="1192" loading="lazy" alt="Blueprint illustration of the pedal and its specifications"><figcaption>Blueprint post</figcaption></figure>
          <img src="assets/wm-shirt.webp" srcset="assets/wm-shirt-sm.webp 720w, assets/wm-shirt.webp 978w" sizes="auto, 91vw" decoding="async" width="978" height="944" loading="lazy" alt="Black WizeMice shirt with a small chest logo and an exploded view of the pedal on the back">
        </div>
        <dl class="results">
          <div><dt>Reddit upvotes before the campaign</dt><dd>2,000+</dd></div>
          <div><dt>YouTube views in the first week</dt><dd>150,000+</dd></div>
          <div><dt>WizeCore website waitlist sign-ups</dt><dd>2,500+</dd></div>
          <div><dt>WizeHost downloads, Oct–Dec 2026</dt><dd>10,000+</dd></div>
        </dl>
        <figure class="launch-film">
          <div class="film-player">
            <button type="button" class="film-poster" aria-label="Play WizeCore product film on YouTube">
              <img loading="lazy" width="1280" height="720" src="https://i.ytimg.com/vi/hrKP9CslvL0/maxresdefault.jpg" alt="">
              <svg aria-hidden="true" viewBox="0 0 68 48"><rect width="68" height="48" rx="11" fill="#f00"/><path d="M27 14v20l18-10Z" fill="white"/></svg>
            </button>
          </div>
          <figcaption><span>WizeCore product film</span>
            <button type="button" class="film-switch">Use alternate player</button>
            <a href="https://www.youtube.com/watch?v=hrKP9CslvL0" target="_blank" rel="noopener">Watch on YouTube</a>
          </figcaption>
        </figure>
        <div class="tour"><h3 class="tour-title">The WizeHost and WizeCore websites</h3>
        <video class="detail-image" width="1600" height="900" aria-label="Scrolling through the WizeHost and WizeCore websites" controls muted playsinline loop preload="auto" poster="assets/wm-tour.jpg?v=3" data-src="assets/wm-tour-v2.mp4?v=3" data-mobile="assets/wm-tour-mobile-v2.mp4?v=3"></video>
        <nav class="case-links" aria-label="Explore WizeMice">
          <a href="https://wizemice.com/wizecore/" target="_blank" rel="noopener">Visit WizeCore</a>
          <a href="https://wizemice.com/wizehost/" target="_blank" rel="noopener">Visit WizeHost</a>
        </nav></div>
      </section>`
  }
];
const projects = [...featuredProjects].sort((a, b) =>
  Number(b.slug === "wizecore") - Number(a.slug === "wizecore"));

const grid = document.querySelector("#projects");
const dialog = document.querySelector("#project-dialog");
const content = document.querySelector("#project-content");
let activeIndex = -1;
let lastCard = null;

function coverSources(project, sizes) {
  if (project.slug !== "wizecore") return "";
  return `srcset="assets/wm-thumb-sm.webp 720w, assets/wm-thumb.webp 1500w" sizes="${sizes}"`;
}

for (const [index, project] of projects.entries()) {
  const card = document.createElement("a");
  card.className = project.summary ? "project-card featured" : "project-card";
  card.href = "#project/" + project.slug;
  card.innerHTML = `<div class="cover"><img ${coverSources(project, "(max-width: 760px) 91vw, 52vw")} src="assets/${project.cover}" alt="" ${index ? 'loading="lazy"' : 'fetchpriority="high"'}></div>
    <div class="card-caption">
      <h3 class="card-title">${project.title}</h3>
      <span class="card-category">${project.category}</span>
      ${project.summary ? `<p>${project.summary}</p><span class="case-action">View case study</span>` : ""}
    </div>`;
  card.addEventListener("click", () => { lastCard = card; });
  grid.append(card);
}

content.addEventListener("click", event => {
  const filmButton = event.target.closest(".film-poster, .film-switch");
  if (filmButton) {
    const player = content.querySelector(".film-player");
    const toggle = content.querySelector(".film-switch");
    const youtube = filmButton.matches(".film-poster") || player.querySelector("video");
    releaseFilm();
    player.innerHTML = youtube
      ? `<iframe class="detail-image" title="WizeCore product film on YouTube"
          src="https://www.youtube-nocookie.com/embed/hrKP9CslvL0?autoplay=1&amp;playsinline=1"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`
      : `<video class="detail-image" controls playsinline aria-label="WizeCore product film" poster="assets/wm-launch.jpg"></video>`;
    if (!youtube) {
      const film = player.querySelector("video");
      const controller = new AbortController();
      let url;
      releaseFilm = () => {
        controller.abort();
        film.pause();
        if (url) URL.revokeObjectURL(url);
        releaseFilm = () => {};
      };
      fetch("assets/wm-launch.mp4", { signal: controller.signal })
        .then(response => {
          if (!response.ok) throw new Error("Film request failed");
          return response.blob();
        })
        .then(blob => {
          if (!controller.signal.aborted) film.src = url = URL.createObjectURL(blob);
        })
        .catch(() => { if (!controller.signal.aborted) film.src = "assets/wm-launch.mp4"; })
        .then(() => { if (!controller.signal.aborted) film.play().catch(() => {}); });
    }
    toggle.textContent = youtube ? "Use alternate player" : "Use YouTube player";
    player.firstElementChild.focus({ preventScroll: true });
    return;
  }
  const button = event.target.closest(".host-views button");
  if (!button) return;
  for (const option of content.querySelectorAll(".host-views button")) {
    option.setAttribute("aria-pressed", String(option === button));
    document.getElementById(option.getAttribute("aria-controls")).hidden = option !== button;
  }
});

let releaseFilm = () => {};
const videoCleanups = [];
function watchAutoplayVideo(video) {
  const request = new AbortController();
  let objectUrl;
  let loading = false;
  let inView = false;
  let resume = true;
  video.muted = true;

  async function update(visible) {
    if (visible === inView) return;
    inView = visible;
    if (!visible) {
      if (!loading) resume = !video.paused;
      video.pause();
      return;
    }
    if (loading) return;
    if (!video.hasAttribute("src")) {
      loading = true;
      const file = matchMedia("(max-width: 800px)").matches ? video.dataset.mobile : video.dataset.src;
      // Serve short loops from memory so seeking works even without HTTP range support.
      try {
        const response = await fetch(file, { signal: request.signal });
        if (!response.ok) throw new Error("Video request failed");
        const blob = await response.blob();
        if (request.signal.aborted) return;
        objectUrl = URL.createObjectURL(blob);
        video.src = objectUrl;
      } catch {
        if (request.signal.aborted) return;
        video.src = file;
      }
      loading = false;
    }
    if (inView && resume) video.play().catch(() => { /* Keep native controls available. */ });
  }

  const observer = new IntersectionObserver(([entry]) => {
    update(entry.intersectionRatio >= 0.25);
  }, { root: dialog, threshold: 0.25 });
  observer.observe(video);
  videoCleanups.push(() => {
    observer.disconnect();
    request.abort();
    video.pause();
    video.removeAttribute("src");
    video.load();
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  });
}

const bar = dialog.querySelector(".dialog-bar");
const chapterMenu = document.createElement("nav");
chapterMenu.className = "chapter-menu";
const sectionPicker = document.createElement("select");
let jumps = [];
function buildMenu(project) {
  chapterMenu.replaceChildren();
  chapterMenu.setAttribute("aria-label", project.title + " sections");
  const sectionNames = project.sections;
  jumps = sectionNames.map((name, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    button.onclick = () => {
      const target = index ? content.querySelectorAll(".chapter")[index - 1] : content;
      dialog.scrollTo({top: index ? dialog.scrollTop + target.getBoundingClientRect().top - bar.offsetHeight : 0,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"});
    };
    chapterMenu.append(button);
    return button;
  });
  sectionPicker.replaceChildren();
  sectionPicker.setAttribute("aria-label", "Jump to section");
  sectionNames.forEach(name => sectionPicker.add(new Option(name)));
  sectionPicker.onchange = () => jumps[sectionPicker.selectedIndex].click();
  chapterMenu.append(sectionPicker);
}

function highlightChapter() {
  if (!chapterMenu.isConnected) return;
  const active = [...content.querySelectorAll(".chapter")].filter(section =>
    section.getBoundingClientRect().top <= bar.offsetHeight + 20).length;
  if (jumps[active].hasAttribute("aria-current") && sectionPicker.selectedIndex === active) return;
  sectionPicker.selectedIndex = active;
  jumps.forEach((button, index) => {
    if (index === active) button.setAttribute("aria-current", "location");
    else button.removeAttribute("aria-current");
  });
}
dialog.addEventListener("scroll", highlightChapter, { passive: true });

function renderRoute() {
  chapterMenu.remove();
  releaseFilm();
  videoCleanups.splice(0).forEach(cleanup => cleanup());
  content.querySelector("iframe")?.remove();
  const slug = location.hash.startsWith("#project/") ? location.hash.slice(9) : "";
  const index = projects.findIndex(project => project.slug === slug);
  if (index < 0) {
    if (dialog.open) dialog.close();
    activeIndex = -1;
    document.body.style.overflow = "";
    if (lastCard) { lastCard.focus({ preventScroll: true }); lastCard = null; }
    return;
  }
  const project = projects[index];
  activeIndex = index;
  content.classList.toggle("case-study", Boolean(project.story));
  content.classList.toggle("led", project.slug === "comunidade-led");
  content.innerHTML = `
    <div class="detail-heading"><h2 id="project-title">${project.title}</h2><span>${project.category}</span></div>
    ${project.slug === "wizecore"
      ? `<video class="detail-image" width="1280" height="720" aria-label="WizeCore pedal in action" controls muted playsinline loop preload="auto" poster="assets/${project.cover}" data-src="assets/wm-hero-v2.mp4" data-mobile="assets/wm-hero-mobile-v2.mp4"></video>`
      : `<img class="detail-image" fetchpriority="high" src="assets/${project.cover}" alt="${project.title} project cover">`}
    ${project.story ?? `<div class="detail-copy"><p>${project.description}</p><p class="credits">${project.credits}</p></div>
    ${project.gallery.map((file, i) => `<img class="detail-image" src="assets/${file}" alt="${project.title} project image ${i + 1}" loading="lazy">`).join("")}`}`;
  const poster = content.querySelector(".film-poster img");
  poster?.addEventListener("error", () => { poster.src = "assets/wm-launch.jpg"; }, { once: true });
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = "hidden";
  if (project.sections) {
    buildMenu(project);
    sectionPicker.selectedIndex = -1;
    bar.prepend(chapterMenu);
  }
  dialog.scrollTop = 0;
  highlightChapter();
  content.querySelectorAll("video[data-src]").forEach(watchAutoplayVideo);
  document.title = project.title + " — Lucas Klepa";
}

function closeProject() {
  history.replaceState(null, "", location.pathname + location.search);
  renderRoute();
  document.title = "Lucas Klepa — Creative Direction / Product Design";
}
document.querySelector("#close-project").addEventListener("click", closeProject);
dialog.addEventListener("cancel", event => { event.preventDefault(); closeProject(); });
document.querySelector("#previous-project").addEventListener("click", () => {
  location.hash = "project/" + projects[(activeIndex - 1 + projects.length) % projects.length].slug;
});
document.querySelector("#next-project").addEventListener("click", () => {
  location.hash = "project/" + projects[(activeIndex + 1) % projects.length].slug;
});
window.addEventListener("hashchange", () => {
  renderRoute();
  if (activeIndex < 0) document.title = "Lucas Klepa — Creative Direction / Product Design";
});
renderRoute();



