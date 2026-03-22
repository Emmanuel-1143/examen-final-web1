const POSTS = [
  { id:1, page:1, title:"Join me at HEI", date:"March 8, 2026",
    excerpt:"Since 2021, I have been a part of HEI – Haute École d'Informatique, from the ground up, and until its evolution, struggles, and first students, I have been there, and it was a lot of fun.",
    tags:["education","HEI"], img:"https://picsum.photos/seed/blog1/300/200" },
  { id:2, page:1, title:"Teaching Databases the Right Way", date:"January 12, 2026",
    excerpt:"Too many students jump directly into ORMs without understanding relational thinking. In my courses, we start with normalization, constraints, and real SQL joins before touching any abstraction layer. Strong foundations create confident engineers.",
    tags:["databases","SQL","education"], img:"https://picsum.photos/seed/blog2/300/200" },
  { id:3, page:1, title:"Why Git Is a Survival Skill", date:"February 3, 2026",
    excerpt:"Version control is not optional. I teach Git before advanced frameworks because collaboration, clean commit history, and conflict resolution are what make or break real-world software projects.",
    tags:["git","software-engineering","education"], img:"https://picsum.photos/seed/blog3/300/200" },
  { id:4, page:1, title:"Building a Secure Exam Platform", date:"March 19, 2026",
    excerpt:"Designing a live exam platform with strict tab-focus control and paste restrictions pushed me to combine pedagogy and engineering. Fair assessment requires both technical precision and educational clarity.",
    tags:["svelte","typescript","assessment"], img:"https://picsum.photos/seed/blog4/300/200" },
  { id:5, page:1, title:"Operating Systems: From Theory to Practice", date:"April 8, 2026",
    excerpt:"Processes, threads, memory management — these concepts only make sense when students experiment with them. I prioritize simulations and real concurrency problems to make operating systems tangible.",
    tags:["operating-systems","computer-science","education"], img:"https://picsum.photos/seed/blog5/300/200" },
  { id:6, page:2, title:"Spring Boot Beyond CRUD", date:"May 27, 2026",
    excerpt:"Teaching Spring Boot is not about generating controllers. It is about architecture: layered design, validation, security, JPA relationships, and writing backend systems that remain maintainable years later.",
    tags:["spring-boot","java","backend"], img:"https://picsum.photos/seed/blog6/300/200" },
  { id:7, page:2, title:"Technical English Is a Career Lever", date:"July 14, 2026",
    excerpt:"Reading documentation, writing clear README files, and communicating ideas internationally are critical skills for developers. Integrating technical English into IT training unlocks global opportunities.",
    tags:["english","career","education"], img:"https://picsum.photos/seed/blog7/300/200" },
  { id:8, page:2, title:"SEO for Engineers", date:"September 2, 2026",
    excerpt:"SEO is not just marketing. It is structured HTML, accessibility, performance optimization, and semantic clarity. Developers who understand search engines build better web applications.",
    tags:["seo","web-development","performance"], img:"https://picsum.photos/seed/blog8/300/200" },
  { id:9, page:2, title:"Narrative–Driven Programming Exercises", date:"November 18, 2026",
    excerpt:"I design algorithm problems with storytelling elements while keeping strict technical constraints. Students engage more deeply, and still practice loops, accumulators, edge cases, and structured thinking.",
    tags:["algorithms","pedagogy","education"], img:"https://picsum.photos/seed/blog9/300/200" }
];

let currentPage = 1;
const totalPages = 2;

function renderPosts() {
  document.getElementById('postList').innerHTML = POSTS.filter(p => p.page === currentPage).map(post => `
    <div class="post-item">
      <div class="post-thumb"><img src="${post.img}" alt="${post.title}" loading="lazy"></div>
      <div class="post-body">
        <a class="post-title" href="#">${post.title}</a>
        <div class="post-date">${post.date}</div>
        <div class="post-excerpt">${post.excerpt}</div>
        <div class="post-tags">${post.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>`).join('');
}

function renderPagination() {
  const pg = document.getElementById('pagination');
  pg.innerHTML = `
    <button class="page-btn ${currentPage===1?'disabled':''}" id="prevBtn">← Prev</button>
    ${[1,2].map(n=>`<button class="page-btn ${n===currentPage?'active':''}" data-page="${n}">${n}</button>`).join('')}
    <button class="page-btn ${currentPage===totalPages?'disabled':''}" id="nextBtn">Next →</button>`;
  pg.querySelectorAll('[data-page]').forEach(btn => {
    btn.addEventListener('click', () => { currentPage = +btn.dataset.page; render(); window.scrollTo({top:0,behavior:'smooth'}); });
  });
  const prev = document.getElementById('prevBtn');
  const next = document.getElementById('nextBtn');
  if (prev && currentPage > 1) prev.addEventListener('click', () => { currentPage--; render(); window.scrollTo({top:0,behavior:'smooth'}); });
  if (next && currentPage < totalPages) next.addEventListener('click', () => { currentPage++; render(); window.scrollTo({top:0,behavior:'smooth'}); });
}

function render() { renderPosts(); renderPagination(); }
render();

document.getElementById('subscribeBtn').addEventListener('click', function() {
  const input = document.getElementById('newsletterInput');
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
  if (valid) {
    document.getElementById('newsletterForm').style.display = 'none';
    document.getElementById('newsletterConfirm').classList.add('show');
  } else {
    input.style.borderColor = '#b91c1c';
    input.focus();
    setTimeout(() => { input.style.borderColor = ''; }, 1800);
  }
});
document.getElementById('newsletterInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('subscribeBtn').click();
});