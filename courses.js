
const COURSES = [
  { id:1, title:"Javascript for beginners", price:120000, lang:["EN"], tech:"javascript", level:"beginner",
    desc:"Javascript made easy as your first language. This video walks you through the basic mechanism of algorithms, loops, conditions, functions, JS modules…",
    img:"https://picsum.photos/seed/js1/400/280" },
  { id:2, title:"Java for beginners", price:220000, lang:["EN"], tech:"java", level:"beginner",
    desc:"A simple course for true beginners in Java. Learn OOP fundamentals: classes, objects, encapsulation, inheritance, polymorphism, abstraction to…",
    img:"https://picsum.photos/seed/java2/400/280" },
  { id:3, title:"Relational Databases for…", price:180000, lang:["FR"], tech:"sql", level:"beginner",
    desc:"Understand how relational databases really work. This course introduces tables, primary keys, foreign keys, constraints, normalization, ER diagrams, and…",
    img:"https://picsum.photos/seed/sql3/400/280" },
  { id:4, title:"Git & Version Control…", price:95000, lang:["EN"], tech:"git", level:"beginner",
    desc:"Master Git from scratch. Learn repositories, commits, branches, merging, rebasing, resolving conflicts, and collaborating with remote…",
    img:"https://picsum.photos/seed/git4/400/280" },
  { id:5, title:"Operating Systems…", price:200000, lang:["FR"], tech:"os", level:"beginner",
    desc:"Discover how operating systems manage processes, memory, files, threads, and scheduling. Understand the difference between user space and…",
    img:"https://picsum.photos/seed/os5/400/280" },
  { id:6, title:"Technical English for…", price:85000, lang:["MG"], tech:"translation", level:"beginner",
    desc:"Improve your English for the tech world. Learn essential vocabulary for programming, documentation, meetings, presentations, and job interviews…",
    img:"https://picsum.photos/seed/en6/400/280" },
  { id:7, title:"Professional French…", price:80000, lang:["MG"], tech:"translation", level:"beginner",
    desc:"Strengthen your French for academic and professional environments. Focus on formal writing, presentations, technical explanations, and clear…",
    img:"https://picsum.photos/seed/fr7/400/280" },
  { id:8, title:"SEO Fundamentals for We…", price:150000, lang:["EN"], tech:"javascript", level:"intermediate",
    desc:"Learn how search engines work and how to optimize websites for visibility. Cover keywords, technical SEO, performance optimization, metadata…",
    img:"https://picsum.photos/seed/seo8/400/280" },
  { id:9, title:"Advanced Java…", price:260000, lang:["FR"], tech:"java", level:"advanced",
    desc:"Deep dive into Java advanced features: streams, lambdas, concurrency, design patterns, and architecture for scalable enterprise applications…",
    img:"https://picsum.photos/seed/jav9/400/280" }
];

let activeLangs = new Set(["MG","FR","EN"]);
let priceMin = 0, priceMax = 300000;

function filteredCourses() {
  const tech = document.getElementById('techFilter').value;
  const level = document.getElementById('levelFilter').value;
  const kw = document.getElementById('keywordFilter').value.toLowerCase().trim();
  return COURSES.filter(c => {
    if (activeLangs.size > 0 && !c.lang.some(l => activeLangs.has(l))) return false;
    if (tech && c.tech !== tech) return false;
    if (level && c.level !== level) return false;
    if (c.price < priceMin || c.price > priceMax) return false;
    if (kw && !c.title.toLowerCase().includes(kw) && !c.desc.toLowerCase().includes(kw)) return false;
    return true;
  });
}

function renderCourses() {
  const grid = document.getElementById('coursesGrid');
  const courses = filteredCourses();
  document.getElementById('foundCount').textContent = courses.length + ' COURSE' + (courses.length !== 1 ? 'S' : '') + ' FOUND';
  if (!courses.length) { grid.innerHTML = '<div class="no-results">No courses match your filters.</div>'; return; }
  grid.innerHTML = courses.map(c => {
    const inCart = Cart.has(c.id);
    const langBadges = c.lang.map(l => `<span class="badge">${l}</span>`).join('');
    const techBadge = (c.tech !== 'os' && c.tech !== 'translation') ? `<span class="badge">${c.tech}</span>` : '';
    return `<div class="course-card">
      <div class="card-img">
        <img src="${c.img}" alt="${c.title}" loading="lazy">
        <div class="card-badges">${langBadges}${techBadge}</div>
        <span class="level-badge level-${c.level}">${c.level}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${c.title}</div>
        <div class="card-price">MGA ${c.price.toLocaleString()}</div>
        <div class="card-desc">${c.desc}</div>
        <div class="card-actions">
          <button class="btn-learn">Learn more</button>
          <button class="btn-add ${inCart ? 'in-cart' : ''}" onclick="Cart.toggle({id:${c.id},title:'${c.title.replace(/'/g,"\\'")}',price:${c.price}})">${inCart ? 'Remove' : 'Add to cart'}</button>
        </div>
      </div>
    </div>`;
  }).join('');
}

document.querySelectorAll('.flag-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const lang = btn.dataset.lang;
    if (activeLangs.has(lang)) { if (activeLangs.size === 1) return; activeLangs.delete(lang); btn.classList.add('inactive'); }
    else { activeLangs.add(lang); btn.classList.remove('inactive'); }
    renderCourses();
  });
});
['techFilter','levelFilter','keywordFilter'].forEach(id => document.getElementById(id).addEventListener('input', renderCourses));

const rangeMin = document.getElementById('rangeMin');
const rangeMax = document.getElementById('rangeMax');
function updateRange() {
  let lo = +rangeMin.value, hi = +rangeMax.value;
  if (lo > hi) { const t = lo; lo = hi; hi = t; }
  priceMin = lo; priceMax = hi;
  const p1 = (lo/300000)*100, p2 = (hi/300000)*100;
  document.getElementById('rangeFill').style.left = p1 + '%';
  document.getElementById('rangeFill').style.width = (p2-p1) + '%';
  document.getElementById('priceLabel').textContent = lo.toLocaleString() + ' Ar – ' + hi.toLocaleString() + ' Ar';
  renderCourses();
}
rangeMin.addEventListener('input', updateRange);
rangeMax.addEventListener('input', updateRange);
updateRange();

document.getElementById('clearAll').addEventListener('click', () => {
  activeLangs = new Set(["MG","FR","EN"]);
  document.querySelectorAll('.flag-btn').forEach(b => b.classList.remove('inactive'));
  document.getElementById('techFilter').value = '';
  document.getElementById('levelFilter').value = '';
  document.getElementById('keywordFilter').value = '';
  rangeMin.value = 0; rangeMax.value = 300000; updateRange();
  renderCourses();
});

renderCourses();
