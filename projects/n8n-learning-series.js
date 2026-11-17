// Project details: n8n Automation & AI Agent Development Bootcamp
// Loaded into the portfolio page when its folder is clicked.
// Edit the text below. Keep the class names and the backticks ` around html.
registerProject('n8n-learning-series', {
  date: '',
  role: 'n8n Instructor & AI Automation Facilitator',
  tools: 'n8n, JavaScript, Google Serivce, LLM, AI Agent, RAG, Embeddings, Vector Database, Email Integration',
  html: `
    <span class="d-label">Technical Training</span>

    <h4 class="d-h">Overview</h4>
    <p class="d-desc">Designed and delivered hands-on bootcamp sessions introducing workflow automation and AI Agent development with n8n. Participants explored practical business scenarios involving data processing, AI integration, RAG, external services, and conversational assistants.</p>

    <h4 class="d-h">Problem</h4>
    <p class="d-desc">Many beginners understand the basic functionality of individual n8n nodes but struggle to combine them into practical, end-to-end automation workflows. They may also find it challenging to work with business data, integrate AI Agents, and connect different services to solve real-world business problems.</p>
    <p class="d-desc">The bootcamp was designed to bridge this gap by providing structured, hands-on learning experiences that help participants move from understanding individual components to building functional AI-powered automation workflows.</p>

    <h4 class="d-h">Process</h4>
    <ol class="d-list">
      <li>Prepared structured learning materials, technical demonstrations, and hands-on exercises.</li>
      <li>Introduced n8n fundamentals, workflow design, node configuration, and orchestration.</li>
      <li>Taught JavaScript data processing in Code Nodes, including filtering, aggregation, transformation, and calculations.</li>
      <li>Guided participants through LLM integrations and AI Agent workflows.</li>
      <li>Explained RAG implementation, including document loading, chunking, embeddings, vector databases, and retrieval.</li>
      <li>Demonstrated Google Sheets and email integrations, then facilitated workflow development and output evaluation.</li>
    </ol>

    <h4 class="d-h">Solution</h4>
    <p class="d-desc">The bootcamp was organized into four practical modules:</p>

    <p class="d-desc"><strong>Module 1 &mdash; Sales Data Analysis</strong></p>
    <ul class="d-list">
      <li>Processed sales transaction data with JavaScript and n8n Code Nodes.</li>
      <li>Analyzed the top five customers by purchase value and purchase frequency.</li>
      <li>Integrated an AI Agent to generate sales insights and marketing recommendations.</li>
    </ul>

    <p class="d-desc"><strong>Module 2 &mdash; Marketing Strategy (Non-RAG)</strong></p>
    <ul class="d-list">
      <li>Built a Marketing Strategy Agent using the sales analysis results.</li>
      <li>Generated LLM-based recommendations without external knowledge retrieval.</li>
      <li>Introduced a Critic Agent to review strategies, surface assumptions, and identify overlooked insights.</li>
    </ul>

    <p class="d-desc"><strong>Module 3 &mdash; Marketing Strategy with RAG</strong></p>
    <ul class="d-list">
      <li>Built an alternative workflow using the same sales data.</li>
      <li>Implemented document processing, chunking, embeddings, and vector database integration.</li>
      <li>Retrieved relevant internal company information to provide context for the Marketing Strategy Agent.</li>
      <li>Introduced human verification to compare RAG and non-RAG outputs.</li>
    </ul>

    <p class="d-desc"><strong>Module 4 &mdash; Naya AI Assistant</strong></p>
    <ul class="d-list">
      <li>Built a conversational AI Assistant for a Sales Manager using n8n and Google Sheets as a sales data source.</li>
      <li>Implemented weekly top-five product analysis, sales comparisons, cross-selling recommendations, and sales target calculations.</li>
      <li>Integrated email automation for requested reports and scheduled weekly sales reports every Monday morning.</li>
    </ul>

    <h4 class="d-h">Testing</h4>
    <p class="d-desc">Conducted final hands-on testing with participants to validate the completed workflows. Participants were asked to trigger the email functionality and verify that the generated reports were successfully delivered to their Gmail inboxes.</p>
    <p class="d-desc">The testing also demonstrated the integration between n8n, AI Agents, Google Sheets, and email automation, including the execution of scheduled reporting workflows.</p>

    <h4 class="d-h">Outcome &amp; Learnings</h4>
    <p class="d-desc">The training was designed to introduce participants to:</p>
    <ul class="d-list">
      <li>Multi-step workflow automation and orchestration with n8n.</li>
      <li>JavaScript programming and data transformation in Code Nodes.</li>
      <li>LLM integration, AI Agent orchestration, and output evaluation with human verification.</li>
      <li>RAG using embeddings, vector databases, and retrieval.</li>
      <li>External data and service integrations, conversational AI Assistants, and scheduled business automation.</li>
    </ul>
    <p class="d-desc">These are training objectives and intended learning outcomes, not claims of verified participant achievement.</p>

    <h4 class="d-h">Team</h4>
    <p class="d-desc">For this class, I served as the n8n Instructor, preparing the curriculum and learning materials, delivering technical demonstrations, and designing practical workflow exercises.</p>
    <p class="d-desc">I guided participants through hands-on implementation, explained the underlying technical concepts, and helped troubleshoot workflow logic.</p>

    <!-- optional image (path is from index.html, e.g. images/projects/...): -->
    <!-- <img class="d-img" src="images/projects/n8n-learning-series-1.png" alt="Screenshot of the project" /> -->

    <!-- optional gallery, several images side by side: -->
    <!--
    <div class="d-gallery">
      <img class="d-img" src="images/projects/n8n-learning-series-1.png" alt="Screenshot 1" />
      <img class="d-img" src="images/projects/n8n-learning-series-2.png" alt="Screenshot 2" />
    </div>
    -->

    <!-- optional link: -->
    <!-- <a class="d-link" href="https://..." target="_blank" rel="noopener">View project</a> -->
  `
});
