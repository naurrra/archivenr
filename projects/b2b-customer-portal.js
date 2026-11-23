// Project details: Customizable Data Viz Portal
// Loaded into the portfolio page when its folder is clicked.
// Edit the text below. Keep the class names and the backticks ` around html.
registerProject('b2b-customer-portal', {
  date: 'June 2023 - December 2023',
  role: 'UI/UX Designer & Front End Developer',
  tools: 'Figma, HTML/CSS, JavaScript',
  html: `
    <span class="d-label">Client Project</span>

    <p class="d-note"><em><b>Disclaimer:</b> The company identity in this case study has been anonymized to maintain confidentiality per the NDA agreement with the client. The design structure, flow, and work process shown represent the actual project.</em></p>


    <h4 class="d-h">Overview</h4>
    <p class="d-desc">A telecommunications company needed a portal to integrate and display dashboards from Tableau Server for their business clients (B2B users) with a specific requirement: the portal had to reflect each business client's own branding when accessing their dashboards, rather than a single unified branding from the telco company itself.</p>
    <p class="d-desc">I was responsible for the design process (mockups) and front-end implementation of the user portal, including the theming system for white-labeling. The Tableau dashboards themselves were built and maintained by the data analytics team; my focus was integrating and presenting those dashboards within the portal through custom embedding and styling. The admin panel and backend features such as CRM logic and authentication were handled by a Backend Engineer.</p>

    <h4 class="d-h">Problem</h4>
    <p class="d-desc">The portal served two types of users with different needs:</p>
    <ol class="d-list">
      <li><strong>B2B Users:</strong> Access their Tableau dashboards through a portal styled to match their own company's branding (not the telco's)</li>
      <li><strong>Admin (client/telco team):</strong> Manage each business client's portal appearance through an admin panel: updating logo, color, and URL</li>
    </ol>
    <p class="d-desc">The challenge had two layers: handling Tableau dashboards with inconsistent layout sizes (sometimes too tall or too wide, exceeding the portal's container), while keeping the interface clean and professional despite logos and colors changing across different business clients; including cases where a client wanted a fully custom brand color, not just a choice from a limited palette.</p>

    <h4 class="d-h">Process</h4>
    <ol class="d-list">
      <li><strong>Mockup</strong><br />
        Built manually screen by screen in Figma that can be accessed <a href="https://www.figma.com/design/ZtHiSmT3jZCK2NrMpX8cP6/Viz-Portal?t=qq72XVc7LvyRCYlq-0" target="_blank">here</a>. 
        It covering two flows: the user portal (with auth) and the admin panel (for branding configuration). Mockups were designed following the design guide provided by the client at the start of the project.
        <a href="projects/image/viz-pv.png" data-lightbox>
          <img class="d-preview" src="projects/image/viz-pv.png" alt="Screenshot of Design" />
        </a>
      </li>
      <li><strong>Client Review</strong><br />
        Mockups were reviewed verbally with the client before moving into development, the client viewed the designs directly and gave feedback based on their company's design guide.</li>
      <li><strong>Design Challenge: Tableau Dashboards Overflowing the Container</strong><br />
        Dashboards built in Tableau Server didn't always have consistent layout sizes, sometimes too tall (requiring excessive scrolling) or too wide, exceeding the portal's designed container. To solve this, I added custom CSS to the div handling the dashboard embed, and set a fixed size for the overall portal when opened in the browser, so dashboards from any client would remain neatly contained without breaking the overall layout.</li>
      <li><strong>Design Challenge: Layout Consistency with Dynamic Logos</strong><br />
        Since each business client's logo could vary significantly in size and proportion (landscape, square, elongated, etc.), I needed to design containers and spacing flexible enough to keep the layout clean without requiring a redesign for every new client. This became a key consideration at the component level, not just per page.</li>
      <li><strong>Translating to Front End</strong><br />
        Once mockups were approved, I translated the designs into code. The white-labeling system was implemented using a <strong>separate class/theme loaded per client configuration</strong>—so each business client had its own theme class controlling colors and branding, configurable through the admin panel.</li>
    </ol>

    <h4 class="d-h">Solution</h4>
    <p class="d-desc">The final result was a portal consisting of two main parts, User Portal and Admin Panel. 
    My contribution focused on the User Portal to building the wrapper that displays the business client's Tableau Server dashboard, with branding (logo, color) that adapts automatically based on the active theme of the logged-in client. </p>
    
    <p class="d-desc">Beside my main task, I also assisted the backend developer by creating CSS placeholders and determining component sizing, including the base styling for each client's color scheme and logo. The final version of the application can be viewed at this <a href="https://naurrra.github.io/viz-portal/" target="_blank">site</a>.</p>

    <h4 class="d-h">Testing &amp; Revisions</h4>
    <p class="d-desc">After the portal went live, testing was conducted with the client directly on the live web app (not on the mockup). This testing surfaced a significant revision: the client wanted their customer brand to have a fully custom color, rather than being limited to the palette prepared beforehand.</p>
    <p class="d-desc">Since this requirement emerged after the web app was already built, I made the revision directly in the code (custom CSS) without first looping back to the mockup—prioritizing turnaround speed, given that I was also the one handling the implementation.</p>

    <h4 class="d-h">Outcome &amp; Learnings</h4>
    <ul class="d-list">
      <li>The theming system built ended up accommodating a more flexible branding need than initially expected (shifting from "choose a palette" to "fully custom color")</li>
      <li>Learned the importance of designing a system that <strong>anticipates changing requirements</strong>, especially for multi-tenant/white-label products — not just one that looks good under a single condition</li>
      <li>If I were to redo this project, I'd consider building the color system on CSS custom properties from the start (instead of fixed classes/themes), so custom client colors could be accommodated without adding a new theme for every new client</li>
    </ul>

    <!-- <p class="d-note"><strong>Other team contributions:</strong> CRM logic, authentication, and backend systems were handled by a Backend Engineer.</p> -->
<h4 class="d-h">Team</h4>
<p class="d-desc">
  I was responsible for the UI/UX design and frontend development, covering the design of application interfaces, user experience flows, and frontend implementation. The Backend Engineer handled the CRM logic, authentication, and backend system development, ensuring the integration of frontend components with the application's core functionality.
</p>
    <!-- optional image (path is from index.html, e.g. images/projects/...): -->
    <!-- <img class="d-img" src="images/projects/b2b-customer-portal-1.png" alt="Screenshot of the project" /> -->

    <!-- optional gallery, several images side by side: -->
    <!--
    <div class="d-gallery">
      <img class="d-img" src="images/projects/b2b-customer-portal-1.png" alt="Screenshot 1" />
      <img class="d-img" src="images/projects/b2b-customer-portal-2.png" alt="Screenshot 2" />
    </div>
    -->

    <!-- optional link: -->
    <!-- <a class="d-link" href="https://..." target="_blank" rel="noopener">View project</a> -->
  `
});