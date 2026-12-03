// Accessible page-structure inspector. The content remains in the HTML for reading and print.
const tabs = [...document.querySelectorAll('.page-map [role="tab"]')];
function activateTab(tab, moveFocus = false) {
  tabs.forEach(item => {
    const active = item === tab;
    item.setAttribute('aria-selected', String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  });
  if (moveFocus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => activateTab(tab));
  tab.addEventListener('keydown', event => {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    activateTab(tabs[next], true);
  });
});

// Keep earlier document links useful after consolidating the launch brief.
const legacySections = {
  problem:'market', research:'market', people:'overview', needs:'market',
  opportunities:'market', 'experience-plan':'architecture', process:'architecture',
  dls:'visual', showcase:'visual', brand:'visual', evidence:'competitors', sources:'competitors', launch:'validation', metrics:'validation'
};
function resolveLegacySection() {
  const oldId = location.hash.slice(1);
  if (document.getElementById(oldId)) return;
  const targetId = legacySections[oldId] || (/^source-\d+$/.test(oldId) ? 'competitors' : null);
  const target = targetId && document.getElementById(targetId);
  if (!target) return;
  history.replaceState(null, '', '#' + targetId);
  target.scrollIntoView();
}
resolveLegacySection();
window.addEventListener('hashchange', resolveLegacySection);
