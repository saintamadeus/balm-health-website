import { page, icon } from "../build/page.js";

export default page({
  title: "Get Involved | Volunteer or Partner with a Health NGO in Nigeria | The Balm",
  description: "Give, volunteer your skills, or partner with The Balm Health Initiative — a registered health and social intervention NGO in Ota, Ogun State, Nigeria.",
  nav: "involved",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; Get Involved</p>
      <span class="kicker">Get involved</span>
      <h1>There&rsquo;s a place <em>for you</em> here</h1>
      <p class="lead">Give money, give time, or bring your organisation alongside ours. Every path below puts care within reach of someone who needs it.</p>
    </div>
  </div>

  <section class="lift">
    <div class="container">
      <div class="grid g3 rv-stagger">
        <a class="card" href="donate.html">
          <div class="ibadge coral">${icon("heart")}</div>
          <h2 class="h3">Give</h2>
          <p>A one-off gift or a monthly standing order funds medical help, counselling and family support.</p>
          <span class="text-link">Donate now ${icon("arrow")}</span>
        </a>
        <a class="card" href="#volunteer">
          <div class="ibadge">${icon("people")}</div>
          <h2 class="h3">Volunteer</h2>
          <p>Health workers, organisers, writers, photographers, data people &mdash; we need your skills.</p>
          <span class="text-link">See roles ${icon("arrow")}</span>
        </a>
        <a class="card" href="#partner">
          <div class="ibadge amber">${icon("handshake")}</div>
          <h2 class="h3">Partner</h2>
          <p>Hospitals, companies, government agencies and charities: let&rsquo;s reach more people together.</p>
          <span class="text-link">Partner with us ${icon("arrow")}</span>
        </a>
      </div>
    </div>
  </section>

  <section class="sec-white" id="volunteer">
    <div class="container">
      <div class="split">
        <div class="rv">
          <span class="kicker">Volunteer</span>
          <h2>Give your time and skill</h2>
          <p class="lead">We work with professionals, students and community members who want to make a direct difference.</p>
          <p>Tell us what you&rsquo;re good at and how much time you have. We&rsquo;ll match you to something that fits &mdash; a single outreach day, or something regular.</p>
          <a class="btn btn-green" href="contact.html?reason=Volunteering">Apply to volunteer ${icon("arrow")}</a>
        </div>
        <div class="grid g2 rv-stagger">
          <div class="card"><div class="ibadge coral">${icon("steth")}</div><h3>Health care</h3><p>Doctors, nurses, pharmacists, counsellors.</p></div>
          <div class="card"><div class="ibadge">${icon("people")}</div><h3>Community</h3><p>Organising, outreach and local language support.</p></div>
          <div class="card"><div class="ibadge amber">${icon("camera")}</div><h3>Media</h3><p>Photography, writing and social media.</p></div>
          <div class="card"><div class="ibadge">${icon("chart")}</div><h3>Data &amp; admin</h3><p>Records, reporting, finance and logistics.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-dark" id="partner">
    <div class="container">
      <div class="split">
        <div class="rv">
          <span class="kicker">Partner with us</span>
          <h2>Institutional &amp; corporate <em>partnership</em></h2>
          <p class="lead">We work with hospitals, government agencies, charities, donors and companies whose goals match ours.</p>
          <p>Our governance is public, our registrations are verifiable and our reporting is honest. That makes us an easy partner to trust.</p>
          <a class="btn btn-light" href="contact.html?reason=Partnership">Start a conversation ${icon("arrow")}</a>
        </div>
        <div class="card rv">
          <h3 class="mt0">Ways we can work together</h3>
          <ul style="padding-left:1.2em;margin:0;display:grid;gap:8px">
            <li>Running programs together</li>
            <li>Sponsoring an outreach or a program</li>
            <li>Grants and program funding</li>
            <li>Health outreach and community campaigns</li>
            <li>Sharing skills, training and research</li>
            <li>Donating goods, medicines or services</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band rv">
        <div>
          <h2>Not sure where <em>you fit?</em></h2>
          <p>Send us a message and tell us a little about yourself. We&rsquo;ll reply within a few working days.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-light" href="contact.html">Talk to us</a>
          <a class="btn btn-ghost-light" href="donate.html">Donate</a>
        </div>
      </div>
    </div>
  </section>
</main>
`,
});
