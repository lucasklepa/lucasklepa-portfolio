const featuredProjects = [
  {
    slug: "der-klassiker", title: "Der Klassiker", year: "2023", cover: "der-klassiker.jpeg",
    category: "Motion / Film",
    sections: ["Overview", "The edit", "The film"],
    story: `
      <div class="case-lead">
        <h3>A build-up to kickoff</h3>
        <div><p>For the Bundesliga’s 2023 campaign, Der Klassiker brought Borussia Dortmund and Bayern Munich face to face. The film needed to make the fixture feel like an event before the first whistle.</p>
        <p>I edited the film and created motion graphics to build pace, connect moments, and keep the rivalry at the center.</p></div>
      </div>
      <dl class="team">
        <div><dt>Video Editing / Motion</dt><dd>Lucas Klepa</dd></div>
        <div><dt>Creative Direction</dt><dd>Gabriel Mesquita</dd></div>
        <div><dt>Art Direction</dt><dd>Felipe Martins</dd></div>
        <div><dt>Screenwriting</dt><dd>Nick Müller-Hohenstein</dd></div>
        <div><dt>Account Management</dt><dd>Joris Schwitalla</dd></div>
        <div><dt>Agency</dt><dd>M&amp;C Saatchi Sport &amp; Entertainment</dd></div>
        <div><dt>Client</dt><dd>Bundesliga / DFL</dd></div>
      </dl>
      <section class="chapter">
        <div class="spread">
          <h3>Build the tension</h3>
          <p>The edit gives each moment room to land, then tightens the rhythm as kickoff gets closer. Motion links the cuts and adds energy without distracting from the match-up.</p>
        </div>
        <div class="pair">
          ${["Sequence-01.00_00_03_12.Still001.jpeg","Sequence-01.00_00_29_11.Still007.jpeg","Sequence-01.00_00_30_04.Still006.jpeg","Sequence-01.00_00_32_14.Still003.jpeg","Sequence-01.00_00_50_14.Still005.jpeg","Sequence-01.00_00_55_12.Still004.jpeg"].map((file,i)=>`<img src="https://raw.githubusercontent.com/lucasklepa/lucasklepa.webflow/main/images/${file}" width="854" height="480" loading="lazy" alt="Der Klassiker campaign film still ${i+1}">`).join("")}
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Campaign reach</h3>
          <p>The film ran on major German TV channels and social media, and was broadcast in 20+ other countries.</p>
        </div>
        <dl class="results nlm-results">
          <div><dt>Broadcast countries</dt><dd>20+</dd></div>
          <div><dt>Social video views (est.)</dt><dd>1M+</dd></div>
          <div><dt>Total campaign reach (est.)</dt><dd>5M+</dd></div>
        </dl>
        <figure class="launch-film">
          <iframe class="detail-image" width="1600" height="900" loading="lazy" title="Der Klassiker — Bundesliga 2023 campaign film" src="https://www.youtube-nocookie.com/embed/CakL7Pp6w-U?rel=0&amp;playsinline=1" allow="encrypted-media; picture-in-picture; web-share" allowfullscreen></iframe>
          <figcaption><span>Der Klassiker — Bundesliga 2023</span><a href="https://www.youtube.com/watch?v=CakL7Pp6w-U" target="_blank" rel="noopener">Watch on YouTube</a></figcaption>
        </figure>
      </section>`
  },
  {
    slug: "next-level-medical", title: "Next Level Medical", year: "2022", cover: "next-level-medical.jpeg",
    category: "Product / UI & UX",
    sections: ["Overview", "Journey", "Course experience", "Practice growth"],
    story: `
      <div class="case-lead">
        <h3>From course library to learning journey</h3>
        <div><p>Next Level Medical teaches plastic surgeons both surgical technique and the business of running a practice. Its earlier platform made courses available, but left learners to work out what to take next and how to return to useful material.</p>
        <p>I designed a more connected experience: discover a course, follow its lessons, and keep the conversation and study resources close by. The goal was to make learning easier to pick up between a surgeon’s other commitments.</p></div>
      </div>
      <dl class="team">
        <div><dt>UI / UX Design</dt><dd>Lucas Klepa</dd></div>
        <div><dt>Art Direction</dt><dd>Bruno Diza</dd></div>
        <div><dt>Product Design</dt><dd>Gustavo Melles</dd></div>
        <div><dt>Development</dt><dd>Humberto Falcão<br>Henrique Guerra</dd></div>
        <div><dt>Agencies</dt><dd>Upper ADucation<br>Alta Performance Web</dd></div>
      </dl>
      <section class="chapter">
        <div class="spread">
          <h3>Make the next step clear</h3>
          <p>The landing and course discovery screens set up a simple route from browsing to starting. Course context stays visible, so learners can compare options and understand where a program leads before committing their time.</p>
        </div>
        <img src="assets/next-level-medical-detail-2.png" width="1200" height="663" loading="lazy" alt="Responsive landing and course discovery screens designed to guide learners from browsing into a course">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Keep the lesson useful after play</h3>
          <p>Course pages bring the lesson, supporting material, and discussion into one flow. Learners can follow a program in smaller steps, revisit a point, and ask questions in context instead of losing their place across separate tools.</p>
        </div>
        <img src="assets/next-level-medical-detail-1.png" width="1200" height="663" loading="lazy" alt="Course interface connecting lesson playback, modular learning, study materials, and peer discussion">
      </section>
      <section class="chapter">
        <h3 class="nlm-results-heading">Six months after launch</h3>
        <dl class="results nlm-results">
          <div><dt>Sign-ups</dt><dd>1,000+</dd></div>
          <div><dt>Courses sold</dt><dd>300+</dd></div>
          <div><dt>Full courses</dt><dd>20+</dd></div>
        </dl>
      </section>`
  },
  {
    slug: "comunidade-led", title: "Comunidade LED", year: "2022", cover: "comunidade-led.jpeg",
    category: "Product / UI & UX",
    sections: ["Overview", "Projects", "Profiles", "Timeline", "Forum", "Events"],
    story: `
      <div class="case-lead">
        <h3>About Comunidade LED</h3>
          <div><p>Rede Globo, a Brazilian TV network, launched Movimento LED – Luz na Educação with Fundação Roberto Marinho to recognize and share effective approaches to education across Brazil.</p>
          <p>I helped design Comunidade LED, the movement’s online platform. There, people can learn from the teams behind successful projects and adapt those ideas to their own communities.</p></div>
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
          <h3>A library of social initiatives</h3>
          <p>The library brings together projects recognized by the Prêmio LED. It documents what changed for the people involved and how each team made it happen.</p>
        </div>
        <figure><img src="assets/comunidade-led-detail-1.jpg" width="1200" height="663" loading="lazy" decoding="async" alt="Desktop project cards alongside a mobile summary with the initiative’s category, scope and locations"></figure>
        <div class="spread led-follow">
          <h3>Could it work here?</h3>
          <p>Each team explains how they got started and what resources they needed. That gives others a starting point for getting similar results locally.</p>
        </div>
        <img src="assets/comunidade-led-detail-2.jpg" width="1200" height="663" loading="lazy" decoding="async" alt="Programa Futuras Cientistas on desktop and a three-level scale for replicating a project on mobile">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Meet the people behind each project</h3>
          <p>Members can contact the original team directly to ask what worked, what they’d do differently and where to start.</p>
        </div>
        <img src="assets/led-profiles-v2.jpg" width="1200" height="663" loading="lazy" decoding="async" alt="Profile details on desktop and a member’s activity, connection and messaging options on mobile">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Project updates</h3>
          <p>Teams share progress reports, setbacks and lessons learned on the timeline. Members can follow the projects they care about in real time.</p>
        </div>
        <img src="assets/led-timeline.webp" width="1200" height="663" loading="lazy" decoding="async" alt="Community timeline with a video post, a calendar and active members on desktop and a compact mobile feed">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Conversas</h3>
          <p>In the forum, members can ask for advice from people who’ve tackled the same problem in another community.</p>
        </div>
        <img src="assets/led-groups.webp" width="1200" height="663" loading="lazy" decoding="async" alt="Conversas group directory and the mobile group page for Educando em Libras">
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Events and the Prêmio LED</h3>
          <p>Members can find upcoming talks and workshops, get to know the candidates for the Prêmio LED and see which projects won.</p>
        </div>
        <figure><img src="assets/led-overview.webp" width="1200" height="940" loading="lazy" decoding="async" alt="Comunidade LED across desktop and mobile, including the awards, learning resources, feed and event calendar"></figure>
        <div class="spread led-follow">
          <h3>Movimento LED in 2023</h3>
          <p>The platform grew from over 980 users in 2022 to 1,600 by the end of 2023. That year, six projects won R$200,000 each and the public chose a seventh to receive R$100,000.</p>
        </div>
        <dl class="results">
          <div><dt>Registered platform users</dt><dd>1,600</dd></div>
          <div><dt>LED ambassadors from past winners and finalists</dt><dd>30</dd></div>
          <div><dt>Prêmio LED entries</dt><dd>2,000+</dd></div>
          <div><dt>Winning projects, including the public vote</dt><dd>7</dd></div>
        </dl>
      </section>`
  },
  {
    slug: "wizecore", title: "WizeCore", year: "2024–2026", cover: "wm-thumb.webp",
    category: "Creative direction / Product design",
    sections: ["Overview", "Identity", "R&D", "Interface", "WizeHost", "Launch"],
    summary: "A standalone pedal that brings desktop audio plug-ins to the stage, without the computer.",
    story: `
      <div class="case-lead">
        <h3>Your plug-ins on stage, without a laptop</h3>
          <div><p>Most multi-effects pedals lock musicians into the manufacturer’s ecosystem. If the pedal can’t run the plug-ins used on a record, musicians either have to bring a laptop on stage or recreate the sound with different effects. Getting it to sound exactly like the record is rarely that simple.</p>
          <p>WizeCore runs third-party plug-ins directly on a standalone pedal. That means musicians can use the same tools live and in the studio, whether they play guitar, bass, keys or sing.</p></div>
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
          <h3>The WizeMice identity</h3>
          <div><p>On a dark stage, can you spot the delay before you read its name? That question shaped the way I paired colors and icons for each family of effects.</p>
          <p>I carried that visual language through the desktop software and website so musicians would recognize WizeMice even without the logo.</p></div>
        </div>
        <div class="pair identity">
          <div class="brand-board">
            <img class="brand-logo" src="assets/brand/WmHorizontalColor.svg" width="674" height="105" loading="lazy" alt="WizeMice">
            <img class="brand-palette" src="assets/brand/wizecore-color-palette.svg" width="563" height="347" loading="lazy" alt="WizeMice palette: a spectrum strip, seven effect colors and five neutral colors">
            <div class="brand-type" aria-label="Barlow typeface specimen">
              <div class="brand-type-head"><strong>Barlow</strong><span class="brand-type-sample" aria-hidden="true">Aa</span></div>
              <div class="brand-weight-grid">
                <span class="weight-bold"><b>Bold</b><small>700</small></span>
                <span class="weight-regular">Regular<small>400</small></span>
                <span class="weight-medium">Medium<small>500</small></span>
                <span class="weight-extralight">ExtraLight<small>200</small></span>
              </div>
            </div>
          </div>
          <div class="icon-board">
            <div class="icon-board-head">
              <h4 id="wm-icon-title">WizeMice icons</h4>
            </div>
            <ul class="fx-icons" aria-labelledby="wm-icon-title">
              ${["Amplifier", "Cabinet", "Compression", "Delay", "Distortion", "Equalizer", "Filter", "Modulation", "Pitch", "Reverb", "Virtual instrument", "Volume"].map((label,index) =>
                `<li><span class="icon-index" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span><img width="112" height="112" loading="lazy" alt="" src="assets/fx-${label.toLowerCase().replace(" ", "-")}.webp"><span class="icon-name">${label}</span></li>`).join("")}
            </ul>
            <figure class="tone-icons">
              <div>${Array.from({ length: 7 }, (_, i) => `<img width="56" height="56" loading="lazy" alt="" src="assets/tone-${i}.webp">`).join("")}</div>
              <figcaption>From Tone3000’s community-made amp capture library.</figcaption>
            </figure>
          </div>
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>What musicians needed</h3>
          <div><p>I interviewed musicians and tested pedals to find out what else got in the way. Some setups needed more inputs and outputs. Even when the hardware worked, musicians struggled to organize presets and keep them in sync with the desktop software.</p>
          <p>Live editing was a particular headache. A few extra steps to change a setting might be fine at a desk. Mid-song, every tap counts.</p></div>
        </div>
        <div class="pair research">
          <figure><img src="assets/wm-early.webp" srcset="assets/wm-early-sm.webp 720w, assets/wm-early.webp 1137w" sizes="auto, 91vw" width="1137" height="1068" loading="lazy" alt="First prototype with two knobs and a dark display in a clear enclosure"><figcaption>Early WizeCore prototype</figcaption></figure>
          <figure><img src="assets/wm-prototype.webp" srcset="assets/wm-prototype-sm.webp 720w, assets/wm-prototype.webp 1305w" sizes="auto, 91vw" decoding="async" width="1305" height="864" loading="lazy" alt="Working touchscreen prototype in a clear enclosure connected to audio cables"><figcaption>Working prototype</figcaption></figure>
        </div>
      </section>
      <section class="chapter">
        <div class="spread">
          <h3>Everything within reach</h3>
          <div><p>The challenge was to keep the full set of desktop tools on a small touchscreen. Shrinking the controls made them hard to tap, and adding more menus made it easy to lose your place.</p>
          <p>I built navigation around the signal chain so players could edit one effect without losing sight of the others. I kept the same terms and order of actions in WizeHost, our desktop plug-in. Learn it at home and you already know your way around the pedal.</p></div>
        </div>
        <div class="screens">
          <div class="host-views core-views">
            <div role="group" aria-label="WizeCore touchscreen views">
              <button type="button" aria-pressed="true" aria-controls="core-presets">Presets</button>
              <button type="button" aria-pressed="false" aria-controls="core-library">Sound library</button>
              <button type="button" aria-pressed="false" aria-controls="core-chain">Signal chain</button>
            </div>
            <img id="core-presets" src="assets/wm-presets.png" width="1280" height="400" loading="lazy" decoding="async" alt="WizeCore preset browser with Amber Crunch selected">
            <img id="core-library" hidden src="assets/wm-browse.webp" srcset="assets/wm-browse-sm.webp 720w, assets/wm-browse.webp 1280w" sizes="auto, 91vw" decoding="async" width="1280" height="400" loading="lazy" alt="WizeCore browser showing filters and amp and cabinet models">
            <img id="core-chain" hidden src="assets/wm-chain.webp" srcset="assets/wm-chain-sm.webp 720w, assets/wm-chain.webp 1280w" sizes="auto, 91vw" decoding="async" width="1280" height="400" loading="lazy" alt="WizeCore signal chain with two parallel rows of color-coded effects">
          </div>
        </div>
      </section>
      <section class="chapter">
        <div class="spread desktop">
          <h3>From studio to stage</h3>
          <div><p>We released the software behind WizeCore as WizeHost, a free desktop plug-in. Anyone could use it to record music and share presets, even if they never planned to buy a pedal.</p>
          <p>We got feedback from real recording sessions while the pedal was still in development. And because both products use the same presets, a sound shared by one musician in WizeHost can go straight onto another’s pedal.</p></div>
        </div>
        <div class="studio">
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
          <div><p>Long before the campaign, I shared the WizeCore blueprint on Reddit, where musicians were already comparing pedals and plug-ins. I wanted to hear how the pedal would fit into their own rigs.</p>
          <p>Our launch film gave people a chance to hear the pedal in action. It was the first video on the WizeMice YouTube channel and drew over 150,000 views in its first week.</p>
          <p>The site gave musicians two ways to get involved. They could join the WizeCore waitlist or download WizeHost and start building sounds right away. For investors, I turned the same studio-to-stage problem into a pitch deck that helped us attract backing.</p></div>
        </div>
        <div class="pair campaign">
          <figure><img src="assets/wm-blueprint.webp" srcset="assets/wm-blueprint-sm.webp 720w, assets/wm-blueprint.webp 894w" sizes="auto, 91vw" decoding="async" width="894" height="1192" loading="lazy" alt="Blueprint illustration of the pedal and its specifications"></figure>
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
  for (const option of button.closest(".host-views").querySelectorAll("button")) {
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
    <div class="detail-heading"><h2 id="project-title">${project.title}</h2><span>${project.year} · ${project.category}</span></div>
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



