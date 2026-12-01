(() => {
  'use strict';
  const data = window.EmbroComparisonData;
  const explorer = document.querySelector('.comparison-explorer');
  if (!data || !explorer) return;

  const caseButtons = [...explorer.querySelectorAll('[data-comparison-case]')];
  const regionButtons = [...explorer.querySelectorAll('[data-comparison-region]')];
  const baselineSelect = document.getElementById('comparison-baseline');
  const detailGrid = explorer.querySelector('.comparison-details');
  const status = document.getElementById('comparison-status');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const narrowView = window.matchMedia('(max-width: 700px)');
  let currentCase = data.cases[0];
  let currentRegion = 0;
  let baseline = 'gpt';
  let revision = 0;
  const loaded = new Map();

  const methodLabel = method => method.id === 'ours' ? method.name : `${method.name} ${method.subtitle}`;

  function loadImage(src) {
    if (!loaded.has(src)) {
      const promise = new Promise(resolve => {
        const image = new Image();
        image.onload = () => resolve(true);
        image.onerror = () => { loaded.delete(src); resolve(false); };
        image.src = src;
      });
      loaded.set(src, promise);
    }
    return loaded.get(src);
  }

  function setImage(button, asset, alt, title) {
    const image = button.querySelector('img');
    if (image.getAttribute('src') !== asset.src) image.src = asset.src;
    image.width = asset.width;
    image.height = asset.height;
    image.alt = alt;
    button.dataset.title = title;
    button.setAttribute('aria-label', `Enlarge ${title}`);
  }

  function appendRegions(parent, text, marked) {
    if (!marked.length) { parent.append(document.createTextNode(text)); return; }
    const matches = marked.map(word => ({ word, index: text.indexOf(word) })).filter(match => match.index >= 0).sort((a, b) => a.index - b.index);
    let offset = 0;
    for (const match of matches) {
      parent.append(document.createTextNode(text.slice(offset, match.index)));
      const underline = document.createElement('u');
      underline.textContent = match.word;
      parent.append(underline);
      offset = match.index + match.word.length;
    }
    parent.append(document.createTextNode(text.slice(offset)));
  }

  function renderPlan(list, plan) {
    list.replaceChildren(...plan.map(entry => {
      const item = document.createElement('li');
      const line = document.createElement(entry.marked ? 'u' : 'span');
      const stitch = document.createElement('strong');
      stitch.textContent = `${entry.stitch}: `;
      const regions = document.createElement('span');
      appendRegions(regions, entry.regions, entry.marked ? [] : entry.markedRegions);
      line.append(stitch, regions);
      item.append(line);
      return item;
    }));
  }

  function applyBaseline() {
    explorer.querySelectorAll('[data-comparison-method]').forEach(element => {
      element.classList.toggle('is-selected-baseline', element.dataset.comparisonMethod === baseline);
    });
  }

  function announce(item, region, failed = false) {
    const method = data.methods.find(method => method.id === baseline);
    const scope = narrowView.matches ? `EmbroMaster and ${methodLabel(method)}` : 'all four methods';
    status.textContent = `${item.name}. ${item.style} style, stitch budget ${item.budget}. ${region.name} detail for ${scope}.${failed ? ' Some images could not be loaded.' : ''}`;
  }

  function render(item, regionIndex) {
    const region = item.regions[regionIndex];
    caseButtons.forEach(button => {
      const selected = button.dataset.comparisonCase === item.id;
      button.setAttribute('aria-pressed', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    regionButtons.forEach((button, index) => {
      const selected = index === regionIndex;
      button.textContent = item.regions[index].name;
      button.setAttribute('aria-pressed', String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    document.getElementById('comparison-case-title').textContent = item.name;
    document.getElementById('comparison-style').textContent = item.style;
    document.getElementById('comparison-budget').textContent = item.budget;
    setImage(document.getElementById('comparison-input'), item.input, `${item.name}: flat design.`, `${item.name} · Flat design`);
    for (const method of data.methods) {
      const label = methodLabel(method);
      const result = explorer.querySelector(`.comparison-result[data-comparison-method="${method.id}"]`);
      setImage(result.querySelector('[data-zoom]'), item.outputs[method.id], `${item.name}: ${label} embroidery result.`, `${label} · ${item.name}`);
      const detail = explorer.querySelector(`.comparison-detail[data-comparison-method="${method.id}"]`);
      setImage(detail.querySelector('[data-zoom]'), region.images[method.id], `${item.name}: ${label}, ${region.name.toLowerCase()} detail.`, `${label} · ${item.name} · ${region.name}`);
      const labelElement = detail.querySelector('.comparison-assignment strong');
      const stitch = document.createElement(region.marked[method.id] ? 'u' : 'span');
      stitch.textContent = region.stitches[method.id];
      labelElement.replaceChildren(stitch);
      renderPlan(explorer.querySelector(`.comparison-plan-grid [data-comparison-method="${method.id}"] ul`), item.plans[method.id]);
    }
    applyBaseline();
  }

  async function updateComparison(caseChanged) {
    const request = ++revision;
    const item = currentCase;
    const regionIndex = currentRegion;
    const region = item.regions[regionIndex];
    const target = caseChanged ? explorer : detailGrid;
    explorer.classList.remove('comparison-updating');
    detailGrid.classList.remove('comparison-updating');
    target.classList.add('comparison-updating');
    explorer.setAttribute('aria-busy', 'true');
    const assets = [item.input, ...Object.values(item.outputs), ...Object.values(region.images)];
    const [results] = await Promise.all([
      Promise.all(assets.map(asset => loadImage(asset.src))),
      new Promise(resolve => window.setTimeout(resolve, reducedMotion.matches ? 0 : 120))
    ]);
    if (request !== revision) return;
    render(item, regionIndex);
    explorer.classList.remove('comparison-updating');
    detailGrid.classList.remove('comparison-updating');
    explorer.setAttribute('aria-busy', 'false');
    announce(item, region, results.includes(false));
  }

  caseButtons.forEach(button => button.addEventListener('click', () => {
    const next = data.cases.find(item => item.id === button.dataset.comparisonCase);
    if (!next || next.id === currentCase.id) return;
    currentCase = next;
    currentRegion = 0;
    updateComparison(true);
  }));
  regionButtons.forEach((button, index) => button.addEventListener('click', () => {
    if (index === currentRegion) return;
    currentRegion = index;
    updateComparison(false);
  }));
  baselineSelect.addEventListener('change', () => {
    baseline = baselineSelect.value;
    applyBaseline();
    announce(currentCase, currentCase.regions[currentRegion]);
  });

  function keyboardSelection(container, buttons) {
    container.addEventListener('keydown', event => {
      const index = buttons.indexOf(event.target);
      if (index < 0) return;
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % buttons.length;
      if (event.key === 'ArrowLeft') next = (index + buttons.length - 1) % buttons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = buttons.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      buttons[next].focus();
      buttons[next].click();
    });
  }
  keyboardSelection(explorer.querySelector('.comparison-cases'), caseButtons);
  keyboardSelection(explorer.querySelector('.comparison-regions'), regionButtons);
  render(currentCase, currentRegion);
})();
