import { page, email, mailto, phone } from "../build/page.js";

export default page({
  title: "Privacy Policy | The Balm Health Initiative Nigeria",
  description: "How The Balm Health Initiative and Social Intervention collects, uses and protects your personal information.",
  nav: "legal",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; Privacy</p>
      <span class="kicker">Policy</span>
      <h1>Privacy Policy</h1>
      <p class="lead">What information we collect through this website, why, and how we keep it safe.</p>
    </div>
  </div>

  <section>
    <div class="container prose rv">
      <p class="updated">Last updated: 22 November 2026</p>
      <p>The Balm Health Initiative and Social Intervention (&ldquo;TBHISI&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. We handle personal information in line with the Nigeria Data Protection Act 2023.</p>

      <h2>What we collect</h2>
      <ul>
        <li><strong>Things you tell us:</strong> your name, email, phone number and message when you contact us, sign up for updates, apply to volunteer, or tell us about a gift.</li>
        <li><strong>WhatsApp messages:</strong> if you message us on WhatsApp, the message is carried by WhatsApp (owned by Meta) under its own privacy terms. We only use what you send us to reply and help you.</li>
        <li><strong>Gift details:</strong> the amount, date and reference code of a bank transfer you report to us. We never ask for, and never store, your card or bank login details.</li>
        <li><strong>Basic technical data:</strong> our web host may record standard information such as IP address and browser type to keep the site secure. We do not run advertising trackers.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To confirm and acknowledge gifts</li>
        <li>To reply to messages, volunteer applications and partnership requests</li>
        <li>To send updates, only if you asked for them</li>
        <li>To meet our legal and financial reporting duties as a Nigerian nonprofit</li>
      </ul>

      <h2>Who processes it</h2>
      <p>Forms on this site are delivered to us through our website host, Netlify, which processes the data on our behalf. When online card payments are added, they will be handled by a licensed payment provider (such as Paystack) on its own secure systems &mdash; not ours. We do not sell your information, ever.</p>

      <h2>How long we keep it</h2>
      <p>We keep gift records for as long as Nigerian law requires for financial records. We keep other messages only as long as we need them, and you can ask us to delete them at any time.</p>

      <h2>Photos and stories</h2>
      <p>We never publish a photo or story of a child or vulnerable person without documented consent (or a guardian&rsquo;s consent), as set out in our <a href="safeguarding-policy.html">Safeguarding Policy</a>.</p>

      <h2>Your rights</h2>
      <p>You can ask to see, correct or delete the information we hold about you, or to stop receiving emails. Use the details on our <a href="contact.html">Contact page</a>.</p>

      <h2>Contact</h2>
      <p>Privacy questions: <a href="${mailto}">${email}</a> or ${phone}.</p>
    </div>
  </section>
</main>
`,
});
