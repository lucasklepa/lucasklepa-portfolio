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
    description: "A learning platform with social features that brings together participants in Movimento LED and makes educational initiatives easier to explore.",
    credits: "UI / UX design — Lucas Klepa and Gabriel Abussafi\nProduct design — Gustavo Melles\nAgencies — Upper ADucation / Alta Performance Web",
    gallery: ["comunidade-led-detail-1.jpg", "comunidade-led-detail-2.jpg"]
  },
  {
    slug: "wizecore", title: "WizeCore", cover: "wm-thumb.webp",
    category: "Creative direction / Product design",
    story: `
      <div class="case-lead">
        <h3>How do you take your favorite plug-ins on stage without bringing a computer?</h3>
        <p>A guitarist might switch to bass or keys halfway through a set. I wanted that musician to be able to bring one pedal, plug in each instrument and call up the sounds they’d built at home. That was the idea behind WizeCore, a standalone pedal that runs third-party audio plug-ins.</p>
      </div>
      <section class="chapter">
        <div class="spread">
          <h3>Research and development</h3>
          <div><p>I tested multi-effects pedals and documented more than ten interviews with musicians. The biggest frustration was that players couldn’t install the third-party plug-ins they already relied on. Some pedals also lacked the inputs and outputs their setups required.</p>
          <p>Even when the hardware fit, the workflow could get in the way. Players struggled to organize presets and move them between the pedal and its desktop companion. On stage, finding the right setting in a menu took time they didn’t have.</p></div>
        </div>
        <div class="pair research">
          <figure><img src="assets/wm-prototype.webp" srcset="assets/wm-prototype-sm.webp 720w, assets/wm-prototype.webp 1305w" sizes="auto, 91vw" decoding="async" width="1305" height="864" loading="lazy" alt="Working touchscreen prototype in a clear enclosure connected to audio cables"><figcaption>Early WizeCore prototype</figcaption></figure>
          <figure><img src="assets/wm-blueprint.webp" srcset="assets/wm-blueprint-sm.webp 720w, assets/wm-blueprint.webp 894w" sizes="auto, 91vw" decoding="async" width="894" height="1192" loading="lazy" alt="Blueprint illustration of the pedal and its specifications"><figcaption>Blueprint post</figcaption></figure>
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>A visual identity for WizeMice</h3>
          <div><p>I started with a practical question. Could a musician recognize an effect before reading its name? I paired each effect category with a distinct icon and color, then used those pairings across the pedal and desktop interfaces.</p>
          <p>I brought the logo, palette, icons and Barlow typeface together in a brand guide. On a small screen, the icons help players find their way. On a shirt, the same colors bring a technical drawing of the pedal to life.</p></div>
        </div>
        <div class="pair identity">
          <img src="assets/wm-brand.webp" srcset="assets/wm-brand-sm.webp 720w, assets/wm-brand.webp 1168w" sizes="auto, 91vw" decoding="async" width="1168" height="949" loading="lazy" alt="WizeMice logo, color palette, effect symbols and Barlow typography">
          <img src="assets/wm-shirt.webp" srcset="assets/wm-shirt-sm.webp 720w, assets/wm-shirt.webp 978w" sizes="auto, 91vw" decoding="async" width="978" height="944" loading="lazy" alt="Black WizeMice shirt with a small chest logo and an exploded view of the pedal on the back">
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Everything within reach</h3>
          <div><p>On a desktop, you can keep a plug-in browser, a signal chain and an editor open at once. On a pedal, fitting all three onto one screen would make every control harder to touch.</p>
          <p>I wanted players to keep the controls they knew from desktop software without having to learn a new set of menus. When you’re choosing a sound, the browser gets the full screen. Once you’ve chosen, you can see how the signal travels through each effect. Tap one to edit its settings while the rest of the chain stays in view.</p></div>
        </div>
        <div class="screens">
          <figure><img src="assets/wm-browse.webp" srcset="assets/wm-browse-sm.webp 720w, assets/wm-browse.webp 1280w" sizes="auto, 91vw" decoding="async" width="1280" height="400" loading="lazy" alt="WizeCore browser showing filters and amp and cabinet models"><figcaption>Choosing an amp and cabinet</figcaption></figure>
          <figure><img src="assets/wm-chain.webp" srcset="assets/wm-chain-sm.webp 720w, assets/wm-chain.webp 1280w" sizes="auto, 91vw" decoding="async" width="1280" height="400" loading="lazy" alt="WizeCore signal chain with two parallel rows of color-coded effects"><figcaption>Tracing two signal paths from input to output</figcaption></figure>
        </div>
      </section>
      <section class="chapter">
        <div class="spread desktop">
          <div><h3>Testing the pedal on a desktop</h3>
          <p>We released the software inside WizeCore as a free desktop audio plug-in called WizeHost. While the hardware was still in development, musicians could already test the software in their own sessions and tell us what needed work.</p>
          <p>They could also build and share presets designed to work on WizeCore once the pedal ships. Those exchanges gave the first users a reason to come back and introduced the pedal to other musicians.</p></div>
          <img src="assets/wm-laptop.webp" srcset="assets/wm-laptop-sm.webp 720w, assets/wm-laptop.webp 1058w" sizes="auto, 91vw" decoding="async" width="1058" height="706" loading="lazy" alt="Laptop running WizeHost with a preset browser and two signal paths">
        </div>
        <div class="host-views">
          <div role="group" aria-label="WizeHost desktop views">
            <button type="button" aria-pressed="true" aria-controls="host-eq">Signal chain</button>
            <button type="button" aria-pressed="false" aria-controls="host-library">Sound library</button>
          </div>
          <img id="host-eq" src="assets/wm-eq.webp" srcset="assets/wm-eq-sm.webp 720w, assets/wm-eq.webp 1500w" sizes="auto, 91vw" decoding="async" width="1500" height="750" loading="lazy" alt="WizeHost signal chain with an equalizer open below it">
          <img id="host-library" hidden src="assets/wm-library.webp" srcset="assets/wm-library-sm.webp 720w, assets/wm-library.webp 1500w" sizes="auto, 91vw" decoding="async" width="1500" height="750" loading="lazy" alt="WizeHost library of amp and cabinet captures beside saved presets">
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Finding an audience before launch</h3>
          <div><p>Long before the official campaign, I started small. I posted WizeCore in Reddit communities where musicians were already talking about pedals and plug-ins. It was a grassroots way to reach the people most likely to use WizeCore.</p>
          <p>When the campaign began, I used the product film to show the pedal in action and built the WizeCore site around one invitation to join the waitlist. WizeHost gave them something they could try right away. I also designed the pitch deck that helped attract investors.</p></div>
        </div>
        <dl class="results">
          <div><dt>Reddit upvotes before the campaign</dt><dd>2,000+</dd></div>
          <div><dt>YouTube views in the first week</dt><dd>150,000+</dd></div>
          <div><dt>WizeCore website waitlist sign-ups</dt><dd>2,500+</dd></div>
          <div><dt>WizeHost downloads, Oct–Dec 2026</dt><dd>10,000+</dd></div>
        </dl>
        <video class="detail-image" width="1600" height="900" aria-label="Scrolling through the WizeHost and WizeCore websites" controls autoplay muted playsinline loop preload="none" poster="assets/wm-sites.jpg" data-src="assets/wm-sites.mp4" data-mobile="assets/wm-sites-mobile.mp4"></video>
        <nav class="case-links" aria-label="Explore WizeMice">
          <a href="https://wizemice.com/wizecore/" target="_blank" rel="noopener">Visit WizeCore</a>
          <a href="https://wizemice.com/wizehost/" target="_blank" rel="noopener">Visit WizeHost</a>
          <a href="https://www.youtube.com/watch?v=hrKP9CslvL0" target="_blank" rel="noopener">Watch the film on YouTube</a>
        </nav>
      </section>`
  }
];
const projects = featuredProjects;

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
  card.className = "project-card";
  card.href = "#project/" + project.slug;
  card.innerHTML = `<div class="cover"><img ${coverSources(project, "(max-width: 700px) 91vw, 45vw")} src="assets/${project.cover}" alt="" ${index > 1 ? 'loading="lazy"' : 'fetchpriority="high"'}></div>
    <div class="card-caption"><h2 class="card-title">${project.title}</h2><span class="card-category">${project.category}</span></div>`;
  card.addEventListener("click", () => { lastCard = card; });
  grid.append(card);
}

content.addEventListener("click", event => {
  const button = event.target.closest(".host-views button");
  if (!button) return;
  for (const option of content.querySelectorAll(".host-views button")) {
    option.setAttribute("aria-pressed", String(option === button));
    document.getElementById(option.getAttribute("aria-controls")).hidden = option !== button;
  }
});

let videoObserver;
function watchWalkthrough(video) {
  video.muted = true;
  let inView = false;
  let resume = true;
  function update(visible) {
    if (visible === inView) return;
    inView = visible;
    if (!visible) {
      resume = !video.paused;
      video.autoplay = false;
      video.pause();
      return;
    }
    if (!video.hasAttribute("src")) {
      video.src = matchMedia("(max-width: 800px)").matches ? video.dataset.mobile : video.dataset.src;
    }
    if (resume) video.play().catch(() => { /* Native controls remain available. */ });
  }
  if (!("IntersectionObserver" in window)) return update(true);
  videoObserver = new IntersectionObserver(([entry]) => {
    update(entry.intersectionRatio >= 0.25);
  }, { root: dialog, threshold: 0.25 });
  videoObserver.observe(video);
}

function renderRoute() {
  videoObserver?.disconnect();
  content.querySelector("video")?.pause();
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
  content.classList.toggle("wizecore", project.slug === "wizecore");
  content.innerHTML = `
    <div class="detail-heading"><h2 id="project-title">${project.title}</h2><span>${project.category}</span></div>
    <img class="detail-image" fetchpriority="high" ${coverSources(project, "91vw")} src="assets/${project.cover}" alt="${project.title} project cover">
    ${project.story ?? `<div class="detail-copy"><p>${project.description}</p><p class="credits">${project.credits}</p></div>
    ${project.gallery.map((file, i) => `<img class="detail-image" src="assets/${file}" alt="${project.title} project image ${i + 1}" loading="lazy">`).join("")}`}`;
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = "hidden";
  dialog.scrollTop = 0;
  const walkthrough = content.querySelector("video[data-src]");
  if (walkthrough) watchWalkthrough(walkthrough);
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



