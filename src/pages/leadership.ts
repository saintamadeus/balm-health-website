import { page, art, icon } from "../build/page.js";

export default page({
  title: "Leadership & Board of Trustees | The Balm Health Initiative Nigeria",
  description: "Meet the founder and Board of Trustees of The Balm Health Initiative and Social Intervention, and see how the organisation is governed and structured.",
  nav: "about",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; <a href="about.html">About</a> &rsaquo; Leadership</p>
      <span class="kicker">Leadership &amp; governance</span>
      <h1>The people <em>accountable</em> for our work</h1>
      <p class="lead">Who leads The Balm, who oversees it, and how decisions are made &mdash; out in the open, not buried in a footer.</p>
    </div>
  </div>

  <section>
    <div class="container">
      <div class="person rv">
        <figure class="person-media">
          <div class="frame">
            ${art("green", "people")}
            <img src="assets/images/founder_comfort_samuel.jpg" alt="Comfort Oluremilekun Samuel, Founder and Executive Director" width="644" height="654" loading="lazy" decoding="async">
          </div>
          <figcaption>
            <span class="cap-n">Comfort Oluremilekun Samuel</span>
            <span class="cap-r">Founder &amp; Executive Director</span>
          </figcaption>
        </figure>
        <div>
          <span class="tag coral">${icon("star")} Founder &amp; Executive Director</span>
          <h2 style="margin-top:16px">Comfort Oluremilekun Samuel</h2>
          <p class="lead">A Medical Social Worker and public servant with more than 35 years of experience supporting patients and families in Nigeria&rsquo;s public hospitals.</p>
          <p>She began her career in the Audit Department of the National Orthopaedic Hospital, Dala, Kano State, before moving to the National Orthopaedic Hospital, Igbobi, Lagos. There she rose through the Medical Social Services Department &mdash; providing counselling, patient advocacy and welfare support to vulnerable people.</p>
          <p>She holds a Diploma in Public Administration from Bayero University, Kano, a B.Sc. in Social Work from the University of Ibadan, and a Master&rsquo;s in Medical Social Work from Lagos State University. She leads The Balm&rsquo;s strategy, programs and day-to-day operations.</p>
          <ul class="creds" style="margin-top:20px">
            <li>35+ years in hospital social work</li>
            <li>National Orthopaedic Hospitals, Kano &amp; Lagos</li>
            <li>M.Sc. Medical Social Work</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-white">
    <div class="container">
      <div class="split top">
        <div class="rv">
          <span class="kicker">Board of Trustees</span>
          <h2>Our highest governing body</h2>
          <p>The Board sets direction, approves policies, checks that we follow the law, oversees money and risk, helps raise funds, and holds the Executive Director to account.</p>
          <p class="small-print">Names are copied directly from our incorporation documents. Short bios for each trustee will be added as they are finalised.</p>
        </div>
        <ul class="trustees rv-stagger">
          <li><span class="av">IS</span><span>Isaac Samuel</span></li>
          <li><span class="av">OA</span><span>Olubunmi Ajegunmo</span></li>
          <li><span class="av">TO</span><span>Tunde Olokode</span></li>
          <li><span class="av">IS</span><span>Israel Samuel</span></li>
          <li><span class="av">CS</span><span>Comfort Samuel<small>Founder &amp; Executive Director</small></span></li>
          <li><span class="av">AS</span><span>Alaba Simpson</span></li>
          <li><span class="av">OO</span><span>Oluwole Omoyele</span></li>
        </ul>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="split">
        <div class="prose rv">
          <span class="kicker">Legal status</span>
          <h2>Registered and accountable</h2>
          <p>The Balm is registered in Nigeria as Incorporated Trustees under Part F of the Companies and Allied Matters Act (CAMA) 2020. This gives us legal recognition to run programs, raise funds, form partnerships and work in communities.</p>
        </div>
        <div class="callout rv" style="margin:0">
          <p>Our registration numbers, certificates and compliance status are all on the <a href="financial-transparency.html">transparency page</a>, with scans of the real certificates.</p>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-dark">
    <div class="container rv">
      <div class="sec-head">
        <span class="kicker">How we&rsquo;re organised</span>
        <h2>Our structure</h2>
      </div>
      <div class="org" role="img" aria-label="Organisation chart: Board of Trustees, then Executive Director, then Program, Finance and Admin, and Monitoring and Evaluation managers, their officers, then interns and volunteers.">
        <div class="org-box lead">Board of Trustees</div>
        <div class="org-line"></div>
        <div class="org-box lead">Executive Director / Founder</div>
        <div class="org-line"></div>
        <div class="org-row">
          <div class="org-box">Program Manager</div>
          <div class="org-box">Finance &amp; Admin Manager</div>
          <div class="org-box">M&amp;E Manager</div>
        </div>
        <div class="org-line"></div>
        <div class="org-row">
          <div class="org-box">Project Assistant<br>Community Engagement Officer<br>Medical &amp; Healthcare Officer</div>
          <div class="org-box">Finance &amp; Admin Assistant<br>Procurement &amp; Logistics<br>Fundraising Officer</div>
          <div class="org-box">Communications &amp;<br>Media Officer</div>
        </div>
        <div class="org-line"></div>
        <div class="org-box">Interns &amp; Volunteers</div>
      </div>

      <div class="grid g3 rv-stagger" style="margin-top:60px">
        <div class="card">
          <div class="ibadge">${icon("file")}</div>
          <h3>Programs unit</h3>
          <p>Plans, runs and checks our programs, and works with communities and partners.</p>
        </div>
        <div class="card">
          <div class="ibadge amber">${icon("chart")}</div>
          <h3>Monitoring &amp; learning</h3>
          <p>Collects data, measures results, writes reports and makes sure we learn from them.</p>
        </div>
        <div class="card">
          <div class="ibadge coral">${icon("scales")}</div>
          <h3>Finance &amp; admin</h3>
          <p>Manages money, budgets, purchasing, assets and legal compliance.</p>
        </div>
      </div>
    </div>
  </section>
</main>
`,
});
