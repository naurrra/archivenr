// Project details: CFC Insight — Market Basket Analysis
// Loaded into the portfolio page when its folder is clicked.
// Edit the text below. Keep the class names and the backticks ` around html.
registerProject('cfc-insight', {
  date: 'DD/MM/YY - DD/MM/YY',
  role: 'Role',
  html: `
    <span class="d-label">Research</span>
    <p class="d-desc">Segmented 1,019 restaurant transactions with K-Medoids, then mined buying patterns per segment with FP-Growth — written from scratch in Python and wrapped in a Django web app.</p>
    <div class="chips"><span class="chip">Python</span><span class="chip">Django</span><span class="chip">Chart.js</span></div>

    <!-- optional image (path is from index.html, e.g. images/projects/...): -->
    <!-- <img class="d-img" src="images/projects/cfc-insight-1.png" alt="Screenshot of the project" /> -->

    <!-- optional gallery, several images side by side: -->
    <!--
    <div class="d-gallery">
      <img class="d-img" src="images/projects/cfc-insight-1.png" alt="Screenshot 1" />
      <img class="d-img" src="images/projects/cfc-insight-2.png" alt="Screenshot 2" />
    </div>
    -->

    <!-- optional link: -->
    <!-- <a class="d-link" href="https://..." target="_blank" rel="noopener">View project</a> -->
  `
});
