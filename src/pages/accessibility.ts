import { page, email, mailto, phone } from "../build/page.js";

export default page({
  title: "Accessibility Statement | The Balm Health Initiative Nigeria",
  description: "Our commitment to making this website usable by everyone, including people who use screen readers or keyboards, and how to report a problem.",
  nav: "legal",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <p class="crumb"><a href="index.html">Home</a> &rsaquo; Accessibility</p>
      <span class="kicker">Policy</span>
      <h1>Accessibility Statement</h1>
      <p class="lead">We want everyone to be able to use this website, including people using screen readers, magnifiers or a keyboard only.</p>
    </div>
  </div>

  <section>
    <div class="container prose rv">
      <p class="updated">Last updated: 22 November 2026</p>

      <h2>What we&rsquo;ve done</h2>
      <ul>
        <li>We aim for <strong>WCAG 2.1 Level AA</strong>, the international standard, including on our forms.</li>
        <li>Every form field has a clear label and plain-language error messages.</li>
        <li>Every page is checked automatically with the axe accessibility scanner, on computer and phone sizes, each time the site changes. The latest check found no failures.</li>
        <li>Menus, buttons, tabs, accordions and forms all work with a keyboard, with a visible focus outline.</li>
        <li>Meaningful images have text descriptions; decorative ones are hidden from screen readers.</li>
        <li>A &ldquo;skip to main content&rdquo; link sits at the top of every page.</li>
        <li>If your device is set to reduce motion, all animation is switched off.</li>
      </ul>

      <h2>Honest status</h2>
      <p>This is a careful, good-faith effort &mdash; not a claim of full compliance. Automated scanners catch many problems, but not all of them. We have not yet tested every page by hand with a screen reader. That is on our list, and we&rsquo;ll update this page when it&rsquo;s done.</p>

      <h2>Tell us about a problem</h2>
      <p>If something on this site is hard to use, email <a href="${mailto}">${email}</a> or call ${phone}. Tell us the page and what happened, and we&rsquo;ll fix it.</p>
    </div>
  </section>
</main>
`,
});
