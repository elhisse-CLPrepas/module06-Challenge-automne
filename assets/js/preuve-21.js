const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');

async function readJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function renderNotions() {
  const target = document.querySelector('#notions-list');
  try {
    const notions = await readJson('assets/data/notions-preuve-21.json');
    target.innerHTML = notions.map((item) => `
      <article class="proof-card">
        <h3>${escapeHtml(item.terme)}</h3>
        <p>${escapeHtml(item.definition)}</p>
        <small>Preuve attendue</small>
        <p>${escapeHtml(item.preuve_attendue)}</p>
      </article>`).join('');
  } catch {
    target.innerHTML = '<p class="load-state">Notions indisponibles. Ouvrez cette page avec le serveur HTTP local décrit dans le README.</p>';
  }
}

async function renderPrompts() {
  const target = document.querySelector('#prompts-list');
  try {
    const prompts = await readJson('assets/data/prompts-seance-21.json');
    target.innerHTML = prompts.map((item) => `
      <article class="prompt-card">
        <div class="prompt-head">
          <div><span class="prompt-id">${escapeHtml(item.id)}</span><h3>${escapeHtml(item.titre)}</h3><small>${escapeHtml(item.niveau)}</small></div>
          <button class="copy-proof" type="button" data-prompt="${escapeHtml(item.id)}">Copier</button>
        </div>
        <pre><code>${escapeHtml(item.prompt)}</code></pre>
      </article>`).join('');
    target.addEventListener('click', async (event) => {
      const button = event.target.closest('[data-prompt]');
      if (!button) return;
      const prompt = prompts.find((item) => item.id === button.dataset.prompt);
      await navigator.clipboard.writeText(prompt.prompt);
      button.textContent = 'Copié';
      button.classList.add('copied');
      setTimeout(() => { button.textContent = 'Copier'; button.classList.remove('copied'); }, 1600);
    });
  } catch {
    target.innerHTML = '<p class="load-state">Prompts indisponibles. Vérifiez le serveur local et le fichier JSON.</p>';
  }
}

renderNotions();
renderPrompts();
