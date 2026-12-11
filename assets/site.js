const menu = document.querySelector('#site-menu');
const menuToggle = document.querySelector('[data-open-menu]');

menuToggle?.addEventListener('click', () => menu.showModal());

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;

    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
}

const locationLinks = document.querySelectorAll('a[data-location]');
const locationDialogs = new Map(
  Array.from(locationLinks, (link) => [
    link.dataset.location,
    document.getElementById('place-' + link.dataset.location),
  ]),
);

function syncLocationDialog() {
  const place = new URL(location.href).searchParams.get('popup');
  for (const [id, dialog] of locationDialogs) {
    if (id === place && !dialog.open) dialog.showModal();
    if (id !== place && dialog.open) dialog.close();
  }
}

for (const link of locationLinks) {
  const id = link.dataset.location;
  const dialog = locationDialogs.get(id);

  link.addEventListener('click', (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    history.pushState({ festivalLocation: id }, '', link.href);
    syncLocationDialog();
  });

  dialog.addEventListener('close', () => {
    const url = new URL(location.href);
    if (url.searchParams.get('popup') !== id) return;

    if (history.state?.festivalLocation === id) {
      history.back();
      return;
    }

    url.searchParams.delete('popup');
    history.replaceState(history.state, '', url);
    link.focus({ preventScroll: true });
  });
}

if (locationLinks.length > 0) {
  addEventListener('popstate', syncLocationDialog);
  syncLocationDialog();
}
