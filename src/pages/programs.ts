import { page, icon, scene } from "../build/page.js";

export default page({
  title: "Our Programs | Reach the Sick, OPTRTE & The Balm Basket | The Balm",
  description: "How The Balm helps: hospital visits through Reach the Sick, the OPTRTE crisis-to-independence program, The Balm Basket family support, and five areas of health and social work in Nigeria.",
  nav: "programs",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; Programs</p>
      <span class="kicker">Our programs</span>
      <h1>What we <em>actually</em> do</h1>
      <p class="lead">Four named programs, each built around a real gap: the patient nobody visits, the person who falls back into crisis after treatment, the family quietly running out.</p>
    </div>
  </div>

  <section class="sec-tight lift">
    <div class="container">
      <div class="callout warn rv" style="margin-bottom:0">
        <p><strong>Where we are today:</strong> The Balm was registered in November 2025 and our first outreach is being planned. This page describes how each program works. As we deliver them, we&rsquo;ll add real dates, places and results on our <a href="stories.html">stories page</a> &mdash; never made-up numbers.</p>
      </div>
    </div>
  </section>

  <section style="padding-top:clamp(30px,4vw,50px)">
    <div class="container">

      <article class="feature rv" id="reach-the-sick">
        <div class="feature-media"><div class="frame">${scene("hospital", "Hospital visits")}</div></div>
        <div class="feature-body">
          <div class="meta-row"><span class="tag coral">${icon("calendar")} Four times a year</span></div>
          <h2 class="feature-title">Reach the Sick</h2>
          <p class="sub">Because no one should recover alone.</p>
          <p>Four times a year, our team visits people admitted in hospital &mdash; those facing long treatment, few visitors, or a ward far from home.</p>
          <p>We help with costs where we can. But the heart of this program is <strong>being there</strong>: sitting with patients, listening, and easing the fear and loneliness that treatment alone doesn&rsquo;t touch.</p>
          <p class="mb0">Where a patient agrees, we keep in touch after the visit instead of leaving encouragement at the bedside.</p>
        </div>
      </article>

      <article class="feature flip rv" id="optrte">
        <div class="feature-media"><div class="frame">${scene("journey", "Crisis to independence")}</div></div>
        <div class="feature-body">
          <div class="meta-row"><span class="tag">${icon("refresh")} Full-cycle program</span></div>
          <h2 class="feature-title">OPTRTE</h2>
          <p class="sub">Operation Pick, Treat, Rehabilitate, Teach &amp; Empower.</p>
          <p>Our most intensive program. Instead of offering relief and moving on, OPTRTE carries one person all the way from crisis to earning a living.</p>
          <p class="mb0"><strong>People are chosen at random, not by application</strong> &mdash; so help reaches people who would never think to ask, and who most programs miss.</p>
        </div>
      </article>

      <div class="journey light rv" data-journey style="margin-top:clamp(40px,5vw,64px)">
        <ul class="journey-steps" role="tablist" aria-label="The five stages of OPTRTE">
          <li role="presentation"><button role="tab" id="pt-1" aria-controls="pp-1" aria-selected="true"><span class="dot">${icon("search")}</span><span class="txt"><span class="num">01</span><span class="lbl">Pick</span></span></button></li>
          <li role="presentation"><button role="tab" id="pt-2" aria-controls="pp-2" aria-selected="false" tabindex="-1"><span class="dot">${icon("steth")}</span><span class="txt"><span class="num">02</span><span class="lbl">Treat</span></span></button></li>
          <li role="presentation"><button role="tab" id="pt-3" aria-controls="pp-3" aria-selected="false" tabindex="-1"><span class="dot">${icon("refresh")}</span><span class="txt"><span class="num">03</span><span class="lbl">Rehabilitate</span></span></button></li>
          <li role="presentation"><button role="tab" id="pt-4" aria-controls="pp-4" aria-selected="false" tabindex="-1"><span class="dot">${icon("book")}</span><span class="txt"><span class="num">04</span><span class="lbl">Teach</span></span></button></li>
          <li role="presentation"><button role="tab" id="pt-5" aria-controls="pp-5" aria-selected="false" tabindex="-1"><span class="dot">${icon("briefcase")}</span><span class="txt"><span class="num">05</span><span class="lbl">Empower</span></span></button></li>
        </ul>
        <div class="journey-panel show" role="tabpanel" id="pp-1" aria-labelledby="pt-1"><h3>Pick</h3><p>We identify and take in an individual in urgent need &mdash; chosen at random so the overlooked are not passed over again.</p></div>
        <div class="journey-panel" role="tabpanel" id="pp-2" aria-labelledby="pt-2" hidden><h3>Treat</h3><p>We provide the medical care their condition requires, start to finish.</p></div>
        <div class="journey-panel" role="tabpanel" id="pp-3" aria-labelledby="pt-3" hidden><h3>Rehabilitate</h3><p>We support their physical and psychosocial recovery, so they leave stronger, not just discharged.</p></div>
        <div class="journey-panel" role="tabpanel" id="pp-4" aria-labelledby="pt-4" hidden><h3>Teach</h3><p>We equip them with a skill or trade they can earn from.</p></div>
        <div class="journey-panel" role="tabpanel" id="pp-5" aria-labelledby="pt-5" hidden><h3>Empower</h3><p>We set them up with the tools or starter support to sustain themselves &mdash; then we step back.</p></div>
      </div>

      <article class="feature rv" id="balm-basket" style="margin-top:clamp(64px,8vw,110px)">
        <div class="feature-media"><div class="frame">${scene("basket", "Family support")}</div></div>
        <div class="feature-body">
          <div class="meta-row"><span class="tag amber">${icon("clock")} Ongoing</span></div>
          <h2 class="feature-title">The Balm Basket</h2>
          <p class="sub">For households under quiet strain.</p>
          <p>Not every need looks like a medical emergency. Sometimes it&rsquo;s food on the table, a broken home, or simply getting through the month.</p>
          <p class="mb0">We give direct financial support alongside food, provisions and household essentials &mdash; delivered quietly and with dignity. The point is that a family is steadier afterwards, not that the giving was seen.</p>
        </div>
      </article>

      <article class="feature flip rv" id="summit">
        <div class="feature-media"><div class="frame">${scene("summit", "Annual review")}</div></div>
        <div class="feature-body">
          <div class="meta-row"><span class="tag">${icon("calendar")} Once a year &middot; By invitation</span></div>
          <h2 class="feature-title">The Balm Summit</h2>
          <p class="sub">Where we hold ourselves to account.</p>
          <p>At the close of each year, our Board of Trustees and invited guests review the year honestly &mdash; what was delivered, what fell short, and what must change.</p>
          <p class="mb0">It&rsquo;s a working session, not a ceremony. Attendance is limited to the Board and invited dignitaries so the discussion stays candid.</p>
        </div>
      </article>

    </div>
  </section>

  <section class="sec-white">
    <div class="container">
      <div class="sec-head rv">
        <span class="kicker">Areas of work</span>
        <h2>Five areas, one mission</h2>
        <p>Every program above falls under one or more of these areas.</p>
      </div>
      <div class="grid g2 rv" data-acc-group style="align-items:start">
        <div>
          <div class="acc">
            <button class="acc-btn" type="button"><span style="display:flex;gap:14px;align-items:center"><span class="ibadge coral" style="margin:0;width:42px;height:42px;border-radius:12px">${icon("pulse")}</span>Public health &amp; prevention</span>${icon("plus")}</button>
            <div class="acc-panel"><div class="acc-panel-inner"><p>Health education, awareness campaigns, screenings and outreach that help people seek care early and avoid preventable illness &mdash; including hygiene, nutrition, and mother-and-child health.</p></div></div>
          </div>
          <div class="acc">
            <button class="acc-btn" type="button"><span style="display:flex;gap:14px;align-items:center"><span class="ibadge" style="margin:0;width:42px;height:42px;border-radius:12px">${icon("cross")}</span>Healthcare support</span>${icon("plus")}</button>
            <div class="acc-panel"><div class="acc-panel-inner"><p>Medical assistance, referrals and links to hospitals for people blocked from care by cost, distance or circumstance.</p></div></div>
          </div>
          <div class="acc">
            <button class="acc-btn" type="button"><span style="display:flex;gap:14px;align-items:center"><span class="ibadge amber" style="margin:0;width:42px;height:42px;border-radius:12px">${icon("brain")}</span>Mental health &amp; emotional support</span>${icon("plus")}</button>
            <div class="acc-panel"><div class="acc-panel-inner"><p>Counselling, trauma-aware community support, rehabilitation and help returning to normal life after illness or crisis.</p></div></div>
          </div>
        </div>
        <div>
          <div class="acc">
            <button class="acc-btn" type="button"><span style="display:flex;gap:14px;align-items:center"><span class="ibadge" style="margin:0;width:42px;height:42px;border-radius:12px">${icon("people")}</span>Women, children &amp; vulnerable groups</span>${icon("plus")}</button>
            <div class="acc-panel"><div class="acc-panel-inner"><p>Protection and support for women, children, young people, older people and people living with disabilities &mdash; including help for struggling households.</p></div></div>
          </div>
          <div class="acc">
            <button class="acc-btn" type="button"><span style="display:flex;gap:14px;align-items:center"><span class="ibadge coral" style="margin:0;width:42px;height:42px;border-radius:12px">${icon("sprout")}</span>Community development</span>${icon("plus")}</button>
            <div class="acc-panel"><div class="acc-panel-inner"><p>Life-skills training, small-business support and relief in emergencies, built with local leaders so the community owns the result.</p></div></div>
          </div>
          <div class="acc">
            <button class="acc-btn" type="button"><span style="display:flex;gap:14px;align-items:center"><span class="ibadge amber" style="margin:0;width:42px;height:42px;border-radius:12px">${icon("chart")}</span>Measuring what works</span>${icon("plus")}</button>
            <div class="acc-panel"><div class="acc-panel-inner"><p>We record who we help and what changes, before and after each program, so our impact is measured &mdash; not just claimed.</p></div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-dark">
    <div class="container">
      <div class="sec-head rv">
        <span class="kicker">How we work</span>
        <h2>Close to the community, <em>open about results</em></h2>
      </div>
      <div class="grid g3 rv-stagger">
        <div class="card">
          <div class="ibadge">${icon("people")}</div>
          <h3>We listen first</h3>
          <p>Every program starts with community leaders and the people affected &mdash; what they need, not what we assume.</p>
        </div>
        <div class="card">
          <div class="ibadge amber">${icon("handshake")}</div>
          <h3>We work with others</h3>
          <p>Hospitals, government agencies and other charities help us reach further than we could alone.</p>
        </div>
        <div class="card">
          <div class="ibadge coral">${icon("chart")}</div>
          <h3>We report back</h3>
          <p>We track results and publish them, including what didn&rsquo;t work, at our annual Balm Summit and online.</p>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="cta-band rv">
        <div>
          <h2>Want to see this <em>happen?</em></h2>
          <p>Fund a program, lend your skills, or partner with us to reach more people.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-light" href="donate.html">${icon("heart")} Donate</a>
          <a class="btn btn-ghost-light" href="get-involved.html">Volunteer or partner</a>
        </div>
      </div>
    </div>
  </section>
</main>
`,
});
