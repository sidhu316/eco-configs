const get = selector => document.querySelector(selector);
const dialog = get('dialog');
const preview = get('pre');
const search = get('#search');
const filters = get('#filters');
const cards = get('#cards');
const cardTemplate = get('#card');
const entries = configs.map(config => ({ ...config, group: config.target.split('/')[1] }));
let selectedGroup = 'All';

for (const group of ['All', ...new Set(entries.map(config => config.group))]) {
  const button = document.createElement('button');
  button.textContent = group;
  button.addEventListener('click', () => {
    selectedGroup = group;
    render();
  });
  filters.append(button);
}

function render() {
  const query = search.value.trim().toLowerCase();
  const visible = entries.filter(config =>
    (selectedGroup === 'All' || config.group === selectedGroup) &&
    [config.name, config.id, config.info, config.group].join(' ').toLowerCase().includes(query)
  );

  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === selectedGroup));
  }
  get('#total').textContent = visible.length
    ? visible.length + ' of ' + entries.length + ' configurations'
    : 'No matching configurations. Try another search or category.';

  const items = visible.map(config => {
    const card = cardTemplate.content.firstElementChild.cloneNode(true);
    card.dataset.group = config.group;
    card.querySelector('.category').textContent = config.group;
    card.querySelector('h3').textContent = config.name;
    card.querySelector('p').textContent = config.info;

    const button = card.querySelector('button');
    button.setAttribute('aria-label', 'Preview YAML for ' + config.name);
    button.addEventListener('click', () => openPreview(config));

    const download = card.querySelector('a');
    download.href = config.path;
    download.setAttribute('aria-label', 'Download YAML for ' + config.name);
    return card;
  });
  cards.replaceChildren(...items);
}

function openPreview(config) {
  get('#tools').hidden = !config;
  get('#copy-status').textContent = '';
  get('#preview-title').textContent = config ? config.name : 'Installation guide';
  get('#path').textContent = config
    ? config.target + config.id + '.yml'
    : 'Back up your configurations. Extract the pack at your server root, or copy individual files to the matching folder. Midas and Gaia require a Vault economy.';
  preview.textContent = config ? config.code : [
    'Actions', 'plugins/Actions/actions/', '/actions reload', '',
    'EcoMobs', 'plugins/EcoMobs/mobs/', '/ecomobs reload', '/ecomobs spawn blood_zombie', '/ecomobs spawn dune_warden', '/ecomobs spawn runebound_ravager', '/ecomobs spawn thunder_creeper', '/ecomobs spawn shadow_enderman', '',
    'EcoPets', 'plugins/EcoPets/pets/'
  ].join('\n');
  if (config) get('#save').href = config.path;
  dialog.showModal();
  preview.scrollTop = 0;
}

get('#copy').addEventListener('click', async () => {
  const status = get('#copy-status');
  try {
    await navigator.clipboard.writeText(preview.textContent);
    status.textContent = 'Copied YAML.';
  } catch {
    window.getSelection().selectAllChildren(preview);
    status.textContent = 'YAML selected. Press Ctrl+C or Command+C to copy.';
  }
});
get('#help').addEventListener('click', () => openPreview());
get('#close').addEventListener('click', () => dialog.close());
search.addEventListener('input', render);
render();
