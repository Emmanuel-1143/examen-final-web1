const intentLabels = { course:'Course details', consult:'Consultation details', dev:'Development project', research:'Research collaboration', translation:'Translation project', other:'Your request' };

document.querySelectorAll('.intent-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.intent-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const intent = tab.dataset.intent;
    document.getElementById('intentSectionTitle').textContent = intentLabels[intent] || 'Details';
    document.querySelectorAll('.field-conditional').forEach(f => {
      f.classList.toggle('visible', f.dataset.show === intent);
    });
  });
});

document.getElementById('fileInput').addEventListener('change', function() {
  const el = document.getElementById('fileName');
  if (this.files.length > 0) { el.textContent = '✓ ' + this.files[0].name; el.style.display = 'block'; }
});

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('contactForm').style.display = 'none';
  document.getElementById('successScreen').classList.add('show');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('backBtn').addEventListener('click', function(e) {
  e.preventDefault();
  document.getElementById('contactForm').style.display = 'block';
  document.getElementById('successScreen').classList.remove('show');
  document.getElementById('contactForm').reset();
  document.getElementById('fileName').style.display = 'none';
});