import { page, art, icon, scene } from "../build/page.js";

export default page({
  title: "The Balm Health Initiative | Health NGO in Ota, Ogun State, Nigeria",
  description: "A registered health NGO in Nigeria. We visit the sick, support families under strain and walk with vulnerable people from crisis back to independence. Give, volunteer or partner.",
  nav: "home",
  body: `<main id="main">

  <section class="hero">
    <div class="container">
      <div class="hero-grid">
        <div class="rv">
          <span class="kicker">Health &amp; social care &middot; Ogun State, Nigeria</span>
          <h1>Care that reaches the people <em>others miss.</em></h1>
          <p class="lead">We sit with patients no one visits, steady families under quiet strain, and walk with one person at a time from crisis back to standing on their own feet.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="donate.html">${icon("heart")} Donate</a>
            <a class="btn btn-ghost-dark" href="programs.html">See how we help ${icon("arrow")}</a>
          </div>
          <p class="hero-note">${icon("shield")} Registered with CAC &amp; SCUML. Every gift is acknowledged personally.</p>
        </div>

        <div class="hero-media rv">
          <div class="hero-photo">
            ${art("green", "heart")}
            <img src="assets/images/founder_comfort_samuel.jpg" alt="Comfort Oluremilekun Samuel, founder of The Balm" width="644" height="654" fetchpriority="high">
            <div class="hero-caption">
              <div class="n">Comfort Oluremilekun Samuel</div>
              <div class="r">Founder &amp; Medical Social Worker</div>
            </div>
          </div>
          <div class="hero-badge">
            <span class="big">35+</span>
            <span class="small">years in Nigeria&rsquo;s public hospitals</span>
          </div>
          <div class="hero-leaf" aria-hidden="true"><img src="assets/images/logo_icon.png" alt="" width="56" height="60"></div>
        </div>
      </div>
    </div>
  </section>

  <div class="trust-strip">
    <div class="container trust-items">
      <div class="trust-item">${icon("shield")}<span><strong>CAC registered</strong><span>Incorporated Trustees &middot; RN 9000092</span></span></div>
      <div class="trust-item">${icon("check")}<span><strong>SCUML registered</strong><span>Under the EFCC &middot; SC 281404687</span></span></div>
      <div class="trust-item">${icon("people")}<span><strong>7-member board</strong><span>Board of Trustees oversees our work</span></span></div>
      <div class="trust-item">${icon("file")}<span><a href="financial-transparency.html">See the certificates</a><span>Nothing hidden</span></span></div>
    </div>
  </div>

  <section>
    <div class="container">
      <div class="statement rv">
        <span class="kicker">Why we exist</span>
        <h2 class="big">For a poor family, illness is never just a medical problem. It is <em>the bill, the lost wages, the fear</em> <span class="soft">&mdash; and the loneliness of a hospital ward.</span></h2>
        <p class="lead muted">The Balm was set up to treat all of it, not just the part a prescription can fix.</p>
      </div>
      <div class="pillars rv-stagger">
        <div class="pillar">
          <div class="ibadge coral">${icon("cross")}</div>
          <h3>Medical help</h3>
          <p>Treatment costs, referrals and health outreach for people who can&rsquo;t afford care.</p>
        </div>
        <div class="pillar">
          <div class="ibadge">${icon("brain")}</div>
          <h3>Emotional support</h3>
          <p>Counselling and companionship, because recovery is harder when you feel forgotten.</p>
        </div>
        <div class="pillar">
          <div class="ibadge amber">${icon("sprout")}</div>
          <h3>A way back</h3>
          <p>Skills, tools and support so people leave our care able to provide for themselves.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-white">
    <div class="container">
      <div class="sec-head left rv">
        <span class="kicker">Our programs</span>
        <h2>Three ways we show up</h2>
      </div>
      <div class="grid g3 rv-stagger">
        <a class="prog-card" href="programs.html#reach-the-sick">
          <div class="frame">${scene("hospital", "Quarterly")}</div>
          <div class="body">
            <h3>Reach the Sick</h3>
            <p>Four times a year we visit people in hospital who have few visitors &mdash; with practical help and real company.</p>
            <span class="text-link">Read more ${icon("arrow")}</span>
          </div>
        </a>
        <a class="prog-card" href="programs.html#optrte">
          <div class="frame">${scene("journey", "Full-cycle")}</div>
          <div class="body">
            <h3>OPTRTE</h3>
            <p>Our deepest commitment: carrying one person all the way from crisis to earning a living again.</p>
            <span class="text-link">Read more ${icon("arrow")}</span>
          </div>
        </a>
        <a class="prog-card" href="programs.html#balm-basket">
          <div class="frame">${scene("basket", "Ongoing")}</div>
          <div class="body">
            <h3>The Balm Basket</h3>
            <p>Food, essentials and cash support for households getting through a hard month &mdash; given quietly, with dignity.</p>
            <span class="text-link">Read more ${icon("arrow")}</span>
          </div>
        </a>
      </div>
    </div>
  </section>

  <section class="sec-dark">
    <div class="container">
      <div class="split top">
        <div class="rv">
          <span class="kicker">How OPTRTE works</span>
          <h2>Not a handout. <em>A whole journey.</em></h2>
          <p class="lead">Most help stops at relief. OPTRTE stays with one person through five stages until they no longer need us.</p>
          <p>People are chosen at random, not by application &mdash; so help reaches those who would never think to ask for it.</p>
          <a class="btn btn-ghost-light" href="programs.html#optrte">The full program ${icon("arrow")}</a>
        </div>
        <div class="journey rv" data-journey>
          <ul class="journey-steps" role="tablist" aria-label="The five stages of OPTRTE">
            <li role="presentation"><button role="tab" id="jt-1" aria-controls="jp-1" aria-selected="true"><span class="dot">${icon("search")}</span><span class="txt"><span class="num">01</span><span class="lbl">Pick</span></span></button></li>
            <li role="presentation"><button role="tab" id="jt-2" aria-controls="jp-2" aria-selected="false" tabindex="-1"><span class="dot">${icon("steth")}</span><span class="txt"><span class="num">02</span><span class="lbl">Treat</span></span></button></li>
            <li role="presentation"><button role="tab" id="jt-3" aria-controls="jp-3" aria-selected="false" tabindex="-1"><span class="dot">${icon("refresh")}</span><span class="txt"><span class="num">03</span><span class="lbl">Rehabilitate</span></span></button></li>
            <li role="presentation"><button role="tab" id="jt-4" aria-controls="jp-4" aria-selected="false" tabindex="-1"><span class="dot">${icon("book")}</span><span class="txt"><span class="num">04</span><span class="lbl">Teach</span></span></button></li>
            <li role="presentation"><button role="tab" id="jt-5" aria-controls="jp-5" aria-selected="false" tabindex="-1"><span class="dot">${icon("briefcase")}</span><span class="txt"><span class="num">05</span><span class="lbl">Empower</span></span></button></li>
          </ul>
          <div class="journey-panel show" role="tabpanel" id="jp-1" aria-labelledby="jt-1"><h3>Pick</h3><p>We find someone in urgent need &mdash; often a person no other program has reached &mdash; and take them in.</p></div>
          <div class="journey-panel" role="tabpanel" id="jp-2" aria-labelledby="jt-2" hidden><h3>Treat</h3><p>We pay for and arrange the medical care their condition needs, start to finish.</p></div>
          <div class="journey-panel" role="tabpanel" id="jp-3" aria-labelledby="jt-3" hidden><h3>Rehabilitate</h3><p>We support their physical and emotional recovery, so they come back stronger, not just discharged.</p></div>
          <div class="journey-panel" role="tabpanel" id="jp-4" aria-labelledby="jt-4" hidden><h3>Teach</h3><p>We train them in a skill or trade they can actually earn from.</p></div>
          <div class="journey-panel" role="tabpanel" id="jp-5" aria-labelledby="jt-5" hidden><h3>Empower</h3><p>We set them up with the tools or starter support to provide for themselves &mdash; and then we step back.</p></div>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="sec-head rv">
        <span class="kicker">What your gift can do</span>
        <h2>Your gift, someone&rsquo;s <em>next step</em></h2>
        <p>Here is what a gift is planned to cover in each of our programs.</p>
      </div>
      <div class="tiers rv-stagger">
        <div class="tier">
          <div class="amt">&#8358;5,000</div>
          <p>Medical help and a hospital referral for one patient who can&rsquo;t afford it.</p>
          <a class="text-link" href="donate.html?amount=5000">Give &#8358;5,000 ${icon("arrow")}</a>
        </div>
        <div class="tier featured">
          <span class="flag">Most lasting</span>
          <div class="amt">&#8358;25,000</div>
          <p>A full series of counselling sessions for one person going through a hard recovery.</p>
          <a class="text-link" href="donate.html?amount=25000">Give &#8358;25,000 ${icon("arrow")}</a>
        </div>
        <div class="tier">
          <div class="amt">&#8358;50,000</div>
          <p>Helps run a whole community health outreach day &mdash; screenings, advice and referrals.</p>
          <a class="text-link" href="donate.html?amount=50000">Give &#8358;50,000 ${icon("arrow")}</a>
        </div>
      </div>
      <p class="small-print tc mt-lg">These are planned costs from our program model. Once programs begin, we will publish what gifts actually paid for on our <a href="financial-transparency.html">transparency page</a>.</p>
    </div>
  </section>

  <section class="sec-sand">
    <div class="container">
      <div class="founder-band rv">
        <div class="facts" aria-label="The founder in numbers">
          <div class="fact"><span class="n">35+</span><span class="l">years as a Medical Social Worker</span></div>
          <div class="fact"><span class="n">2</span><span class="l">national hospitals served, Kano &amp; Lagos</span></div>
          <div class="fact"><span class="n">3</span><span class="l">qualifications in social work &amp; administration</span></div>
        </div>
        <div>
          <span class="kicker">Who leads us</span>
          <h2>Three decades beside Nigeria&rsquo;s patients</h2>
          <p class="lead">Comfort Oluremilekun Samuel spent over 35 years as a Medical Social Worker at the National Orthopaedic Hospitals in Kano and Lagos &mdash; supporting patients and families through the hardest weeks of their lives.</p>
          <p>The Balm is that same work, now reaching people outside the hospital walls too.</p>
          <ul class="creds">
            <li>M.Sc. Medical Social Work, LASU</li>
            <li>B.Sc. Social Work, University of Ibadan</li>
            <li>Diploma, Public Administration, BUK</li>
          </ul>
          <a class="text-link" href="leadership.html">Meet our leadership and board ${icon("arrow")}</a>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="updates rv">
        <div>
          <span class="kicker">Stories &amp; updates</span>
          <h2>Our first stories are on the way</h2>
          <p>We are a new organisation and our first outreach is being planned now. Leave your email and you&rsquo;ll hear about it first &mdash; with real numbers, real photos (shared with permission) and what your support made possible.</p>
        </div>
        <form name="updates" method="POST" data-netlify="true" netlify-honeypot="bot-field" data-form data-success="You’re on the list. Thank you!" novalidate>
          <input type="hidden" name="form-name" value="updates">
          <p class="hp"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>
          <div class="inline-form">
            <div class="field">
              <label for="u-email">Email address</label>
              <input type="email" id="u-email" name="email" autocomplete="email" required data-msg="Please enter your email.">
              <span class="err"></span>
            </div>
          </div>
          <button type="submit" class="btn btn-dark" style="margin-top:4px">Keep me updated ${icon("send")}</button>
          <div class="form-status" data-form-status role="status" aria-live="polite"></div>
          <p class="small-print" style="margin-top:12px">A few emails a year. Unsubscribe any time. See our <a href="privacy-policy.html">privacy policy</a>.</p>
        </form>
      </div>
    </div>
  </section>

  <section style="padding-top:0">
    <div class="container">
      <div class="cta-band rv">
        <div>
          <h2>Healthier communities start with <em>one decision.</em></h2>
          <p>Give, volunteer or partner &mdash; each one puts care within reach of someone who would otherwise go without.</p>
        </div>
        <div class="cta-actions">
          <a class="btn btn-light" href="donate.html">${icon("heart")} Donate</a>
          <a class="btn btn-ghost-light" href="get-involved.html">Other ways to help</a>
        </div>
      </div>
    </div>
  </section>

</main>
`,
});
