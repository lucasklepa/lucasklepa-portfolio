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
    slug: "wizecore", title: "WizeCore", cover: "wizecore.jpg",
    category: "Creative direction / Product design",
    story: `
      <div class="case-lead">
        <h3>How do you take your favorite audio plug-ins on stage without bringing a computer?</h3>
        <p>At WizeMice, I designed the interface and visual identity for WizeCore, a standalone pedal that runs plug-ins and Neural Amp Modeler captures.</p>
      </div>
      <section class="case-row">
        <div><h3>From the desk to the stage</h3><p>When I interviewed musicians and tried other multi-effects pedals, I kept coming back to the moment a player needs to change sounds mid-song. At a desk, you can take your time dialing in a reverb. On stage, you need to see what’s active and make the switch with your foot.</p></div>
        <figure><img src="assets/wizecore-prototype.jpg" loading="lazy" alt="Working WizeCore prototype on a wooden desk"><figcaption>Early prototype</figcaption></figure>
      </section>
      <section class="case-row case-reverse">
        <div><h3>Keeping the chain in view</h3><p>I mapped the main tasks in Figma and tested the interface with musicians. The signal chain stays visible while you edit a sound. Tap the reverb and its controls appear below, so you can adjust the decay without losing track of where the effect sits in the chain.</p></div>
        <figure><img src="assets/wizecore-ui.jpg" loading="lazy" alt="WizeCore touchscreen showing two signal paths above three footswitches"><figcaption>Touchscreen and footswitch layout</figcaption></figure>
      </section>
      <section class="case-wide">
        <div><h3>The desktop version</h3><p>On <a href="https://wizemice.com/wizehost/">WizeHost</a>, I used the extra space for a preset browser alongside the chain. The same colors and symbols identify each effect on both screens, so a player who builds a sound on a computer can recognize it on the pedal.</p></div>
        <img class="detail-image" src="assets/wizecore-host.jpg" loading="lazy" alt="WizeHost desktop interface with the preset browser beside the signal chain and effect controls">
      </section>
      <section class="case-wide">
        <div><h3>Introducing WizeCore</h3><p>I carried the interface colors into the product film and <a href="https://wizemice.com/wizecore/">launch page</a>. In the opening sequence, the footswitches light up before the screen comes into view. That first glimpse gives guitarists a familiar place to start. I shared the film with guitar communities on Reddit to hear how they’d use the pedal in their own rigs.</p></div>
        <figure><video class="detail-image" width="1600" height="900" aria-label="WizeCore product film, silent excerpt" controls playsinline preload="none" poster="assets/wizecore-film.jpg" src="assets/wizecore-film.mp4"></video>
          <figcaption>Product film / 30-second silent excerpt</figcaption>
        </figure>
      </section>`
  }
];
const projects = featuredProjects;

const grid = document.querySelector("#projects");
const dialog = document.querySelector("#project-dialog");
const content = document.querySelector("#project-content");
let activeIndex = -1;
let lastCard = null;

for (const [index, project] of projects.entries()) {
  const card = document.createElement("a");
  card.className = "project-card";
  card.href = "#project/" + project.slug;
  card.innerHTML = `<div class="cover"><img src="assets/${project.cover}" alt="" ${index > 1 ? 'loading="lazy"' : 'fetchpriority="high"'}></div>
    <div class="card-caption"><h2 class="card-title">${project.title}</h2><span class="card-category">${project.category}</span></div>`;
  card.addEventListener("click", () => { lastCard = card; });
  grid.append(card);
}

function renderRoute() {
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
    <img class="detail-image" src="assets/${project.cover}" alt="${project.title} project cover">
    ${project.story ?? `<div class="detail-copy"><p>${project.description}</p><p class="credits">${project.credits}</p></div>
    ${project.gallery.map((file, i) => `<img class="detail-image" src="assets/${file}" alt="${project.title} project image ${i + 1}" loading="lazy">`).join("")}`}`;
  if (!dialog.open) dialog.showModal();
  document.body.style.overflow = "hidden";
  dialog.scrollTop = 0;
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



