import { page, icon } from "../build/page.js";

export default page({
  title: "Page Not Found | The Balm Health Initiative",
  description: "This page doesn't exist or has moved. Find your way back to The Balm Health Initiative's programs, donate page or contact details.",
  nav: "404",
  robots: "noindex, follow",
  body: `<main id="main">
  <div class="page-hero">
    <div class="container">
      <span class="kicker">Error 404</span>
      <h1>We can&rsquo;t find <em>that page</em></h1>
      <p class="lead">It may have moved, or the link may have a typo. Here are some places to go instead.</p>
    </div>
  </div>

  <section class="lift">
    <div class="container">
      <div class="grid g4 rv-stagger">
        <a class="card" href="index.html"><div class="ibadge">${icon("heart")}</div><h2 class="h3">Home</h2><p>Start from the beginning.</p></a>
        <a class="card" href="programs.html"><div class="ibadge coral">${icon("cross")}</div><h2 class="h3">Programs</h2><p>Reach the Sick, OPTRTE and more.</p></a>
        <a class="card" href="donate.html"><div class="ibadge amber">${icon("handheart")}</div><h2 class="h3">Donate</h2><p>Support someone today.</p></a>
        <a class="card" href="contact.html"><div class="ibadge">${icon("mail")}</div><h2 class="h3">Contact</h2><p>Tell us about the broken link.</p></a>
      </div>
    </div>
  </section>
</main>
`,
});
