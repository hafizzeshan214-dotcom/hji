document.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
  document.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('[data-c]').forEach(c => c.hidden = b.dataset.f !== 'All' && c.dataset.c !== b.dataset.f);
});
const form = document.getElementById('order');
if (form) form.onsubmit = e => {
  e.preventDefault();
  const d = new FormData(form);
  const text = `Name: ${d.get('n')}\nPlant: ${d.get('p')}\n${d.get('m')}`;
  location.href = 'https://wa.me/923086213660?text=' + encodeURIComponent(text);
};

// 3D tilt that follows the mouse
if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  document.querySelectorAll('.grid article, .frame').forEach(el => {
    el.onpointermove = e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    };
    el.onpointerleave = () => el.style.transform = '';
  });
}
