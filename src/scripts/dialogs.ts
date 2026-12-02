// Contact form + "why" popups. Popup contents are server-rendered <template id="popup-N"> elements.
const lately = () => document.getElementById('lately') as HTMLDialogElement | null;
const contact = () => document.getElementById('contact') as HTMLDialogElement | null;

function closeAll() {
  document.querySelectorAll<HTMLDialogElement>('dialog[open]').forEach((d) => d.close());
}

function openPopup(id: string) {
  const tpl = document.getElementById(`popup-${id}`) as HTMLTemplateElement | null;
  const d = lately();
  if (!tpl || !d) return;
  const body = d.querySelector('.dlg')!;
  body.replaceChildren(tpl.content.cloneNode(true));
  closeAll();
  d.showModal();
}

export function initDialogs() {
  document.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const pop = t.closest<HTMLElement>('[data-popup]');
    if (pop) { e.stopPropagation(); return openPopup(pop.dataset.popup!); }
    if (t.closest('[data-open="contact"]')) { e.preventDefault(); closeAll(); contact()?.showModal(); return; }
    if (t.closest('[data-close]')) t.closest('dialog')?.close();
    if (t.tagName === 'DIALOG') (t as HTMLDialogElement).close(); // backdrop click
  }, true);

  document.addEventListener('keydown', (e) => {
    const pop = (e.target as HTMLElement).closest?.<HTMLElement>('[data-popup]');
    if (pop && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openPopup(pop.dataset.popup!); }
  });

  const form = document.getElementById('contact-form') as HTMLFormElement | null;
  form?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector<HTMLButtonElement>('.btn')!;
    form.querySelector('.err')?.remove();
    btn.disabled = true;
    btn.textContent = 'enviando…';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      form.outerHTML = '<p class="ok">sent! thanks for saying hi 🌱</p>';
    } catch {
      btn.disabled = false;
      btn.textContent = 'enviar ✉️';
      form.insertAdjacentHTML('beforeend', '<p class="err">hmm, that didn’t send. try again in a bit?</p>');
    }
  });
}
