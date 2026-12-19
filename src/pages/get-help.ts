import { page, icon, phone, tel, whatsapp } from "../build/page.js";

export default page({
  title: "Get Help | The Balm Health Initiative, Ota, Ogun State",
  description: "Facing illness, hospital bills or a hard time at home? Call or WhatsApp The Balm Health Initiative in Ota, Ogun State. Our help is free.",
  nav: "help",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; Get Help</p>
      <span class="kicker">Get help</span>
      <h1>You don&rsquo;t have to <em>face this alone</em></h1>
      <p class="lead">If you, or someone you know, is struggling with illness, hospital bills, or a hard time at home, reach out. We will listen. Our help is free.</p>
    </div>
  </div>

  <section class="sec-tight lift">
    <div class="container">
      <div class="callout coral rv" style="margin-bottom:0">
        <p><strong>Emergency?</strong> If someone is in danger or seriously ill right now, call <a href="tel:112"><strong>112</strong></a> (Nigeria&rsquo;s emergency number) or go straight to the nearest hospital. We are not an emergency service.</p>
      </div>
    </div>
  </section>

  <section style="padding-top:clamp(20px,3vw,40px)" id="reach-us">
    <div class="container">
      <div class="sec-head left rv" style="margin-bottom:32px">
        <span class="kicker">Reach us</span>
        <h2>Call us, or send a WhatsApp message</h2>
        <p>Call first. If nobody picks up, please don&rsquo;t give up &mdash; send us a WhatsApp message and we will reply as soon as we can.</p>
      </div>
      <div class="help-ways rv-stagger">
        <div class="help-way">
          <div class="ibadge coral">${icon("phone")}</div>
          <h3>Call</h3>
          <p class="help-num">${phone}</p>
          <p>Talk to someone on our team.</p>
          <a class="btn btn-primary" href="${tel}">${icon("phone")} Call now</a>
        </div>
        <div class="help-way">
          <div class="ibadge">${icon("whatsapp")}</div>
          <h3>WhatsApp</h3>
          <p class="help-num">${phone}</p>
          <p>Send a message or a voice note. Good if a call doesn&rsquo;t go through.</p>
          <a class="btn btn-green" href="${whatsapp("Hello, I would like to ask The Balm for help.")}" rel="noopener">${icon("whatsapp")} Open WhatsApp</a>
        </div>
        <div class="help-way">
          <div class="ibadge amber">${icon("pin")}</div>
          <h3>Visit</h3>
          <p class="help-num">Ota, Ogun State</p>
          <p>Progressive Egbusi Community, off Oladele, Bells Drive, Ota.</p>
          <a class="btn btn-ghost-dark" href="contact.html">Send a message instead</a>
        </div>
      </div>
    </div>
  </section>

  <section class="sec-white">
    <div class="container">
      <div class="split top">
        <div class="rv">
          <span class="kicker">Who we help</span>
          <h2>We may be able to help if&hellip;</h2>
          <p>We are a small, new organisation, so we can&rsquo;t help everyone &mdash; but every person who reaches out is listened to.</p>
        </div>
        <ul class="help-list rv-stagger">
          <li>${icon("cross")}<span>You or a family member is sick and can&rsquo;t afford treatment or a referral.</span></li>
          <li>${icon("bed")}<span>Someone is in hospital with little or no support from family.</span></li>
          <li>${icon("brain")}<span>You are struggling emotionally after illness, loss or a hard experience.</span></li>
          <li>${icon("basket")}<span>Your household can&rsquo;t cover food or basic needs this month.</span></li>
          <li>${icon("people")}<span>You care for an older person or someone living with a disability and need support.</span></li>
        </ul>
      </div>
    </div>
  </section>

  <section>
    <div class="container">
      <div class="sec-head rv">
        <span class="kicker">What happens next</span>
        <h2>Four simple steps</h2>
      </div>
      <ol class="steps rv-stagger">
        <li><span class="step-n">1</span><h3>You reach out</h3><p>By call, WhatsApp or a visit. Tell us a little about what&rsquo;s going on.</p></li>
        <li><span class="step-n">2</span><h3>We listen</h3><p>Someone from our team talks with you to understand your situation.</p></li>
        <li><span class="step-n">3</span><h3>We meet you</h3><p>Where needed, we visit or meet you to understand the full picture.</p></li>
        <li><span class="step-n">4</span><h3>We tell you honestly</h3><p>What we can do, or who else can help if it&rsquo;s something we can&rsquo;t do ourselves.</p></li>
      </ol>
    </div>
  </section>

  <section class="sec-sand">
    <div class="container">
      <div class="grid g3 rv-stagger">
        <div class="card">
          <div class="ibadge">${icon("handshake")}</div>
          <h3>Asking for someone else?</h3>
          <p>Hospitals, churches, mosques, neighbours and family can tell us about someone who needs help. Please ask that person first if they&rsquo;re happy for you to contact us.</p>
        </div>
        <div class="card">
          <div class="ibadge coral">${icon("shield")}</div>
          <h3>Our help is free</h3>
          <p>We will <strong>never</strong> ask you to pay to receive help. If anyone claims to be from The Balm and asks you for money, don&rsquo;t pay &mdash; <a href="contact.html">tell us</a>.</p>
        </div>
        <div class="card">
          <div class="ibadge amber">${icon("lock")}</div>
          <h3>Your story stays private</h3>
          <p>What you tell us is kept confidential. We never share your story or photo without your written permission. See our <a href="safeguarding-policy.html">safeguarding policy</a>.</p>
        </div>
      </div>
    </div>
  </section>
</main>
`,
});
