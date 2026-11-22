// Project details: n8n Automation & AI Agent Development Bootcamp
// Loaded into the portfolio page when its folder is clicked.
// Edit the text below. Keep the class names and the backticks ` around html.
registerProject('n8n-learning-series', {
  date: '',
  role: 'Trainer',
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
<p class="d-desc">
  The learning materials were structured into four practical modules to guide participants through a progressive learning journey, starting with AI Agent fundamentals and multi-agent orchestration, followed by RAG implementation, and finally building a conversational AI Assistant for real-world business applications.
</p>

<p class="d-desc"><strong>Module 1: Single AI Agent</strong></p>
<ul class="d-list">
  <li>Introduced the fundamentals of AI Agents and their implementation using n8n.</li>
  <li>Processed sales transaction data using JavaScript and n8n Code Nodes.</li>
  <li>Analyzed the top five customers based on purchase value and purchase frequency.</li>
  <li>Built a single AI Agent to generate sales insights and marketing recommendations based on the processed data.</li>
</ul>
<img class="d-preview" src="projects/image/Workflow1.png" alt="Workflow 1" />

<p class="d-desc"><strong>Module 2: Multiple AI Agents </strong></p>
<ul class="d-list">
  <li>Introduced multi-agent orchestration by extending the previous single-agent implementation.</li>
  <li>Built a Marketing Strategy Agent using the sales analysis results as its input.</li>
  <li>Implemented a Critic Agent to review generated strategies, challenge assumptions, and identify overlooked insights.</li>
  <li>Demonstrated how multiple specialized agents can collaborate to produce more structured and refined outputs.</li>
</ul>
<img class="d-preview" src="projects/image/Workflow2.png" alt="Workflow 2" />

<p class="d-desc"><strong>Module 3: Retrieval-Augmented Generation (RAG)</strong></p>
<ul class="d-list">
  <li>Introduced RAG concepts and demonstrated how external knowledge can enhance AI-generated responses.</li>
  <li>Implemented document processing, text chunking, embeddings, and vector database integration.</li>
  <li>Connected relevant internal company information to the Marketing Strategy Agent to provide additional business context.</li>
  <li>Compared RAG and non-RAG outputs through human verification to understand the impact of knowledge retrieval on AI-generated recommendations.</li>
</ul>
<img class="d-preview" src="projects/image/Workflow3.png" alt="Workflow 3" />

<p class="d-desc"><strong>Module 4: AI Assistant </strong></p>
<ul class="d-list">
  <li>Built a conversational AI Assistant designed to support a Sales Manager in accessing and analyzing sales information.</li>
  <li>Integrated n8n with Google Sheets as the primary sales data source.</li>
  <li>Implemented features such as weekly top-five product analysis, sales comparisons, cross-selling recommendations, and sales target calculations.</li>
  <li>Integrated email automation to deliver requested reports and configured scheduled weekly sales reports every Monday morning.</li>
</ul>
<img class="d-preview" src="projects/image/Workflow4.png" alt="Workflow 4" />

<h4 class="d-h">Testing</h4>
<p class="d-desc">
  Conducted hands-on testing with participants to validate the functionality of the completed workflows. One of the key testing scenarios involved integrating Gmail with the AI Assistant to demonstrate how sales reports could be delivered directly to users rather than only being displayed within the workflow.
</p>
<p class="d-desc">
  Gmail integration was particularly important because it demonstrated a practical business use case: Sales Managers could request reports through the AI Assistant and receive the generated results directly in their email inbox. The same integration was also used to support automated weekly reporting, reducing the need for manual report distribution.
</p>
<p class="d-desc">
  Participants tested the email functionality by triggering report requests and checking their Gmail inboxes to confirm successful delivery. This validated the end-to-end integration between n8n, AI Agents, Google Sheets, and Gmail, including the scheduled reporting workflow.
</p>
<!-- <img class="d-img" src="projects/images/success-1.png" alt="Proof of Workflow 1 Success Running" /> -->

<h4 class="d-h">Outcome &amp; Learnings</h4>
<p class="d-desc">
  This bootcamp provided a valuable opportunity for me to deepen my understanding of AI Agent development, from building a single-agent workflow to orchestrating multiple agents for more complex tasks. Through preparing and delivering the sessions, I also gained practical experience in connecting AI Agents with business data, implementing RAG, and developing conversational AI Assistants.
</p>
<p class="d-desc">
  Beyond the technical concepts, the bootcamp emphasized learning through practice. Participants were guided to understand how each component works and apply the concepts directly by building their own automation workflows using n8n.
</p>
<p class="d-desc">
  By the end of the sessions, participants had the opportunity to develop their own workflows and explore how AI-powered automation could be applied to real-world business scenarios.
</p>

<h4 class="d-h">Team</h4>
<p class="d-desc">
  I served as the primary instructor for the practical and technical sessions covered in this bootcamp. Before my sessions, an initial instructor introduced the participants to the foundational AI concepts and provided an overview of the topics.
</p>
<p class="d-desc">
  I then continued the learning process by delivering the hands-on sessions focused on AI Agent development, RAG implementation, and AI Assistant workflows using n8n. My responsibilities included preparing the technical learning materials, demonstrating workflow implementations, designing practical exercises, and guiding participants throughout the development process.
</p>
<p class="d-desc">
  As the sole instructor for these sessions, I also supported participants in troubleshooting workflow logic and understanding how individual components could be integrated into complete, functional automation solutions.
</p>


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
