import { page, icon } from "../build/page.js";

export default page({
  title: "About Us | Mission, Vision & B.A.L.M Values | The Balm Health Initiative",
  description: "Who we are: a registered health and social intervention NGO in Ota, Ogun State, improving health and wellbeing for vulnerable people across Nigeria. Our mission, vision and values.",
  nav: "about",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; About</p>
      <span class="kicker">About us</span>
      <h1>Compassion, <em>backed by structure</em></h1>
      <p class="lead">The Balm is a nonprofit health and social care organisation helping vulnerable people and underserved communities across Nigeria live healthier, safer lives.</p>
    </div>
  </div>

  <section>
    <div class="container">
      <div class="split top">
        <div class="rv">
          <span class="kicker">Our story</span>
          <h2>Why The Balm exists</h2>
        </div>
        <div class="prose rv">
          <p class="lead">A balm is something that soothes and heals. That&rsquo;s what we want to be for people facing illness, poverty and isolation at the same time.</p>
          <p>Our founder spent more than three decades as a Medical Social Worker in Nigerian hospitals. Again and again she saw that the hardest part of being sick and poor wasn&rsquo;t only the treatment &mdash; it was the bills, the lost income, the fear, and being alone.</p>
          <p>The Balm was set up to answer all of that together: medical help, emotional support and a real path back to independence. We work closely with hospitals, government agencies, other charities and community leaders so that help reaches the people who need it most.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-dark">
    <div class="container">
      <div class="grid g2 rv-stagger">
        <div class="card">
          <div class="ibadge">${icon("eye")}</div>
          <h3>Our vision</h3>
          <p>A healthy, fair society where vulnerable people and underserved communities can get good healthcare, social protection and real opportunities to live with dignity.</p>
        </div>
        <div class="card">
          <div class="ibadge coral">${icon("flag")}</div>
          <h3>Our mission</h3>
          <p>To improve health and wellbeing through healthcare support, advocacy, community programs, strong partnerships and lasting social support for those who need it most.</p>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="sec-head rv">
        <span class="kicker">Our values</span>
        <h2>Four letters we live by</h2>
        <p>Our name spells out what guides every decision we make.</p>
      </div>
      <div class="values rv-stagger">
        <div class="value"><span class="letter">B</span><h3>Benevolence</h3><p>Care and compassion for every person we serve, without conditions.</p></div>
        <div class="value"><span class="letter">A</span><h3>Accountability</h3><p>Honest use of every naira, and open reporting on what it achieved.</p></div>
        <div class="value"><span class="letter">L</span><h3>Life &amp; Dignity</h3><p>Everyone deserves healthcare, support and respect &mdash; no exceptions.</p></div>
        <div class="value"><span class="letter">M</span><h3>Mutual Collaboration</h3><p>We go further together with hospitals, government, charities and communities.</p></div>
      </div>
    </div>
  </section>

  <section class="sec-white">
    <div class="container">
      <div class="sec-head rv">
        <span class="kicker">Our goals</span>
        <h2>What we&rsquo;re working toward</h2>
      </div>
      <div class="grid g2 rv-stagger">
        <div class="card"><span class="card-num">1</span><div class="ibadge coral">${icon("cross")}</div><h3>Better access to healthcare</h3><p>More people getting care and health information through outreach, prevention and direct medical support.</p></div>
        <div class="card"><span class="card-num">2</span><div class="ibadge">${icon("brain")}</div><h3>Support that lasts</h3><p>Counselling, rehabilitation and welfare for women, children, young people, older people and people with disabilities.</p></div>
        <div class="card"><span class="card-num">3</span><div class="ibadge amber">${icon("handshake")}</div><h3>Stronger partnerships</h3><p>Working with hospitals, government and charities to improve health and social outcomes together.</p></div>
        <div class="card"><span class="card-num">4</span><div class="ibadge">${icon("sprout")}</div><h3>Resilient communities</h3><p>Training, empowerment and evidence-based programs that keep improving lives long after we leave.</p></div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="split">
        <div class="rv">
          <span class="kicker">Where we work</span>
          <h2>Rooted in Ota, growing across Nigeria</h2>
          <p>We&rsquo;re based in the Progressive Egbusi community, off Oladele, Bells Drive, Ota, Ogun State. We focus first on areas with little access to healthcare or social support, in both towns and villages, and plan to expand to more states over time.</p>
          <p class="mb0">We serve women and girls, children and teenagers, young people, older people, people with disabilities, low-income families, and anyone facing health or emotional hardship.</p>
        </div>
        <div class="callout rv" style="margin:0">
          <p><strong>Led by the community.</strong> Every program is shaped with local leaders and the people it&rsquo;s for &mdash; through conversations, needs assessments and feedback &mdash; so it fits real needs and keeps working.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-sand">
    <div class="container">
      <div class="grid g2 rv-stagger">
        <a class="card" href="leadership.html">
          <div class="ibadge">${icon("people")}</div>
          <h3>Leadership &amp; board</h3>
          <p>Meet our founder and the seven trustees who oversee our work.</p>
          <span class="text-link">Meet the team ${icon("arrow")}</span>
        </a>
        <a class="card" href="financial-transparency.html">
          <div class="ibadge coral">${icon("file")}</div>
          <h3>Registration &amp; transparency</h3>
          <p>Our CAC and SCUML certificates, and how we handle money.</p>
          <span class="text-link">See the papers ${icon("arrow")}</span>
        </a>
      </div>
    </div>
  </section>
</main>
`,
});
