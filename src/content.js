export const sections=[
 {id:'about',label:'About me',subtitle:'Developer tools, data and web apps.'},
 {id:'projects',label:'Projects',subtitle:'Try my projects in your browser.'},
 {id:'resume',label:'My Resume',subtitle:'English and Turkish PDFs.'},
 {id:'linkedin',label:'My LinkedIn',subtitle:"Let's connect professionally."},
 {id:'github',label:'My GitHub',subtitle:'Code, experiments and open repositories.'},
 {id:'contact',label:'Contact',subtitle:'Have a project in mind? Say hello.'}
];
export const links={linkedin:{name:'LinkedIn',url:'https://www.linkedin.com/in/emreedonmez/',display:'linkedin.com/in/emreedonmez'},github:{name:'GitHub',url:'https://github.com/emreedonmez',display:'github.com/emreedonmez'}};
export const projects = [
  {
    name: 'QueryLens',
    summary: 'Does a SQLite index pay for itself? Compare query plans and matching results across 50,000 sample orders.',
    label: 'Run the example',
    url: 'https://emreedonmez.github.io/querylens/?example=customer-workload',
  },
  {
    name: 'HydroScope',
    summary: 'Which sensor should you check next? Replay a recorded case and follow each step of a fault diagnosis.',
    label: 'Replay a case',
    url: 'https://emreedonmez.github.io/hydroscope/#replay',
  },
  {
    name: 'Pikopy',
    summary: 'Learn Python in Turkish. Edit a program, run it in your browser and see the output immediately.',
    label: 'Open the editor',
    url: 'https://pikopy.app/#editor',
  },
  {
    name: 'İpucum',
    summary: 'Play with friends in a shared room. I built the React interface and synchronized rooms with WebSockets and Cloudflare Durable Objects.',
    label: 'Visit İpucum',
    url: 'https://ipucum.com/',
  },
  {
    name: 'TaskFlow',
    summary: 'Plan a project on a keyboard-friendly board. Tasks and backups stay in your browser unless you export them.',
    label: 'Try the workspace',
    url: 'https://emreedonmez.github.io/taskflow-workspace/',
  },
];

// Only static, author-supplied text is interpolated into the portfolio.
const projectList = projects.map(({name, summary, label, url}) => `
  <section class="project-entry">
    <h2>${name}</h2>
    <p>${summary}</p>
    <a class="screen-link" href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>
  </section>`).join('');

export const content={
 about:`<h1>I'm Emre Dönmez.</h1>
   <p>I study software engineering at Muş Alparslan University. I build developer tools, backend services and apps that help people learn.</p>
   <p>My recent work explores two questions. When does a database index save time? Which sensor should a diagnostic system read next?</p>
   <p>Open <strong>Projects</strong> to try QueryLens and HydroScope.</p>
   <ul class="skill-list" aria-label="Skills"><li>TypeScript</li><li>Python</li><li>SQL</li><li>React</li></ul>
   <a href="mailto:mail@emreedonmez.com">mail@emreedonmez.com</a>`,
 projects:`<h1>Projects</h1>${projectList}
   <p><a href="${links.github.url}" target="_blank" rel="noopener noreferrer">More projects on GitHub ↗</a></p>`,
 resume:`<h1>My Resume</h1>
  <div class="resume-links">
   <a class="screen-link" href="/resume.pdf" target="_blank" rel="noopener" hreflang="en">English PDF ↗</a>
   <a class="screen-link" href="/ozgecmis.pdf" target="_blank" rel="noopener" lang="tr" hreflang="tr">Türkçe PDF ↗</a>
  </div>
  <p><a href="/resume/" target="_blank" rel="noopener">Download options ↗</a></p>
  <h2>Experience</h2><p>Software Development Intern (Volunteer) · Software Persona<br>October – December 2026</p>
  <h2>Education</h2><p>Software Engineering · Muş Alparslan University<br>2024 – present</p>
  <h2>Selected work</h2><p>QueryLens · SQLite performance experiments<br>HydroScope · Industrial diagnostics</p>
  <h2>Languages & tools</h2><p>Python, C#, C, Java, TypeScript, Dart, Kotlin, SQL, React, Next.js, Node.js, FastAPI, Flutter, scikit-learn and TensorFlow.</p>
  <h2>Certifications · 2026</h2><p>CS50x, CS50 AI, Foundational C#, Oracle Cloud Infrastructure Architect Associate, GitHub Foundations, Oracle OCI AI Foundations Associate, AMD ROCm Certified Associate and MongoDB Certified Associate Developer.</p>`,
 contact:`<h1>Let's talk.</h1><p>For projects, opportunities or a simple hello:</p><p><a class="screen-link" href="mailto:mail@emreedonmez.com">mail@emreedonmez.com ↗</a></p><h2>Elsewhere</h2><p><a href="https://www.linkedin.com/in/emreedonmez/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></p><p><a href="https://github.com/emreedonmez" target="_blank" rel="noopener noreferrer">GitHub ↗</a></p>`
};
export const moveIndex=(index,delta,count=sections.length)=>(index+delta+count)%count;
