import { page, icon } from "../build/page.js";

export default page({
  title: "Registration & Financial Transparency | The Balm NGO Nigeria",
  description: "CAC, SCUML and TIN registration for The Balm Health Initiative, with scans of the real certificates, how we handle money, and when our first financial report will be published.",
  nav: "transparency",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; Transparency</p>
      <span class="kicker">Transparency</span>
      <h1>See the papers. <em>Follow the money.</em></h1>
      <p class="lead">Trust comes from what we show, not what we say. Here are our registrations, the real certificates, and an honest account of what we don&rsquo;t have yet.</p>
    </div>
  </div>

  <section class="lift">
    <div class="container">
      <div class="callout warn rv">
        <p><strong>Honest starting point:</strong> The Balm was registered with the Corporate Affairs Commission on 17 November 2025. Because we are new, we do not yet have an audited financial statement or annual report. We&rsquo;d rather say that plainly than make claims we can&rsquo;t back up. Our first report will be published here as soon as our first financial year closes and is reviewed.</p>
      </div>

      <div class="sec-head left rv" style="margin-bottom:24px">
        <span class="kicker">Registration status</span>
        <h2>Where we stand today</h2>
      </div>
      <div class="tbl-wrap rv" tabindex="0" role="region" aria-label="Registration status table">
        <table class="tbl">
          <thead><tr><th>Registration</th><th>Reference</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Corporate Affairs Commission (CAC) &mdash; Incorporated Trustees</td><td>RN 9000092</td><td><span class="pill pill-done">${icon("check")} Done &middot; 17 Nov 2025</span></td></tr>
            <tr><td>Special Control Unit Against Money Laundering (SCUML)</td><td>RN SC 281404687</td><td><span class="pill pill-done">${icon("check")} Done &middot; 18 Dec 2025</span></td></tr>
            <tr><td>Tax Identification Number (TIN)</td><td>33699195-0001</td><td><span class="pill pill-done">${icon("check")} Done</span></td></tr>
            <tr><td>Audited annual financial statement</td><td>&mdash;</td><td><span class="pill pill-none">Not yet available</span></td></tr>
            <tr><td>State &amp; local government approvals</td><td>&mdash;</td><td><span class="pill pill-prog">In progress</span></td></tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>

  <section class="sec-white">
    <div class="container">
      <div class="sec-head rv">
        <span class="kicker">The certificates</span>
        <h2>Don&rsquo;t take our word for it</h2>
        <p>Here are the actual certificates. Tap either one to see it full size.</p>
      </div>
      <div class="grid g2 rv-stagger" style="max-width:860px;margin:0 auto">
        <div class="cert" data-lightbox tabindex="0" role="button">
          <span class="zoom">${icon("zoom")}</span>
          <img src="assets/images/cac_certificate.jpg" alt="Certificate of Incorporation from the Corporate Affairs Commission of Nigeria, Registration Number 9000092, for The Balm Health Initiative and Social Interventions, issued 17 November 2025" width="1000" height="1209" loading="lazy">
          <div class="cert-body">
            <p class="t">CAC Certificate of Incorporation</p>
            <p class="m">RN 9000092 &middot; issued 17 Nov 2025<span class="sr-only"> (view full size)</span></p>
          </div>
        </div>
        <div class="cert" data-lightbox tabindex="0" role="button">
          <span class="zoom">${icon("zoom")}</span>
          <img src="assets/images/scuml_certificate.jpg" alt="SCUML Certificate of Registration from the Special Control Unit Against Money Laundering under the EFCC, Registration Number SC 281404687, issued 18 December 2025" width="1000" height="827" loading="lazy">
          <div class="cert-body">
            <p class="t">SCUML Certificate of Registration</p>
            <p class="m">RN SC 281404687 &middot; issued 18 Dec 2025<span class="sr-only"> (view full size)</span></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="split top">
        <div class="prose rv">
          <span class="kicker">How we handle money</span>
          <h2>Our promises about your gift</h2>
          <p>We haven&rsquo;t completed a full financial year, so we won&rsquo;t publish a spending split we can&rsquo;t prove. Here is what we commit to &mdash; and you can hold us to it:</p>
          <ul>
            <li>If you choose a program when you give, your gift is tracked against that program.</li>
            <li>Every gift made through our <a href="donate.html">donate page</a> is matched to a bank record and personally acknowledged.</li>
            <li>Our Finance &amp; Administration unit and Board of Trustees oversee budgets, purchases and risk.</li>
            <li>When our first accounts are ready, we&rsquo;ll publish income, spending, and how much went to programs versus running costs &mdash; the real numbers, not a glossy summary.</li>
          </ul>
        </div>
        <div class="rv">
          <div class="card" style="background:var(--sage-50)">
            <h3 class="mt0">How we&rsquo;ll stay funded</h3>
            <p>So we never depend on one source, we&rsquo;re building a mix of:</p>
            <ul style="padding-left:1.2em;margin-bottom:0">
              <li>Grants and donor partnerships</li>
              <li>Gifts from individuals</li>
              <li>Company partnerships and sponsorship</li>
              <li>Community and church support</li>
              <li>Donated goods and services</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-mist">
    <div class="container">
      <div class="split">
        <div class="rv">
          <span class="kicker">Our only bank account</span>
          <h2>Give directly</h2>
          <p>This is the only account we use. If anyone asks you to pay into a different or personal account in our name, please don&rsquo;t &mdash; and <a href="contact.html">let us know</a>.</p>
          <a class="btn btn-primary" href="donate.html">How to give ${icon("arrow")}</a>
        </div>
        <div class="bank rv">
          <h3 class="mt0">${icon("bank")} Bank details</h3>
          <dl>
            <div><dt>Account name</dt><dd>The Balm Health Initiative and Social Interventions (TBHISI)</dd></div>
            <div><dt>Account number</dt><dd class="acct">1312023013 <button type="button" class="copy-btn" data-copy="1312023013">${icon("copy")} <span>Copy</span></button></dd></div>
            <div><dt>Bank</dt><dd>Zenith Bank PLC</dd></div>
          </dl>
        </div>
      </div>
    </div>
  </section>
</main>
`,
});
