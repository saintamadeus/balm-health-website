import { page, email, mailto } from "../build/page.js";

export default page({
  title: "Safeguarding & Child Protection Policy | The Balm NGO Nigeria",
  description: "How The Balm Health Initiative protects children and vulnerable people across every program, and how to report a concern.",
  nav: "legal",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; Safeguarding</p>
      <span class="kicker">Policy</span>
      <h1>Safeguarding &amp; Child Protection</h1>
      <p class="lead">Keeping children and vulnerable people safe is a condition of everything we do &mdash; not an add-on.</p>
    </div>
  </div>

  <section>
    <div class="container prose rv">
      <p class="updated">Last updated: 22 November 2026</p>

      <div class="callout coral">
        <p>If you are worried that a child or vulnerable person has been harmed by anyone connected to our work, email <a href="${mailto}">${email}</a> with &ldquo;Safeguarding&rdquo; in the subject.</p>
      </div>

      <p>We work directly with women, children, young people, older people and people with disabilities. Protecting the safety, dignity and wellbeing of everyone we serve &mdash; and everyone who works with us &mdash; comes first.</p>

      <h2>Our commitment</h2>
      <ul>
        <li>Zero tolerance for abuse, exploitation or harassment of anyone connected to our work.</li>
        <li>Every staff member, volunteer, consultant and intern must follow this policy to work with us.</li>
        <li>Concerns raised in good faith are investigated and acted on, and no one is punished for raising one.</li>
      </ul>

      <h2>Photos and stories</h2>
      <p>No photo, video or story showing a child or vulnerable person is published anywhere &mdash; including social media &mdash; without documented consent, or a parent or guardian&rsquo;s consent where needed. Consent can be withdrawn at any time by contacting us.</p>

      <h2>Working with children and vulnerable people</h2>
      <ul>
        <li>Staff and volunteers must behave professionally and in line with this policy at all times.</li>
        <li>Programs involving children or vulnerable people include proper consent and, where relevant, involve guardians or community leaders.</li>
        <li>We are putting formal background checks and training in place as we grow. See our <a href="financial-transparency.html">transparency page</a> for where our systems are still developing.</li>
      </ul>

      <h2>Who oversees this</h2>
      <p>The Board of Trustees oversees safeguarding across the organisation.</p>
    </div>
  </section>
</main>
`,
});
