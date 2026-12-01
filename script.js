(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reducedMotion) {
    document.documentElement.classList.add('js-ready');
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
  }

  const transformation = document.getElementById('hero-transformation');
  const comparisonSlider = document.getElementById('hero-comparison-slider');
  if (transformation && comparisonSlider) {
    function renderSplit() {
      const value = Math.max(0, Math.min(100, Number(comparisonSlider.value)));
      transformation.style.setProperty('--split', `${value}%`);
      transformation.style.setProperty('--flat-label-opacity', value > 15 ? '1' : '0');
      transformation.style.setProperty('--embroidery-label-opacity', value < 85 ? '1' : '0');
      comparisonSlider.setAttribute('aria-valuetext', `${value}% flat design, ${100 - value}% embroidery`);
    }
    function setSplitFromPointer(event) {
      const bounds = transformation.getBoundingClientRect();
      if (!bounds.width) return;
      comparisonSlider.value = String(Math.round(Math.max(0, Math.min(100, (event.clientX - bounds.left) / bounds.width * 100))));
      renderSplit();
    }
    let activePointer = null;
    comparisonSlider.addEventListener('input', renderSplit);
    comparisonSlider.addEventListener('pointerdown', event => {
      if (!event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) return;
      event.preventDefault();
      activePointer = event.pointerId;
      comparisonSlider.focus({ preventScroll: true });
      comparisonSlider.setPointerCapture(event.pointerId);
      setSplitFromPointer(event);
    });
    comparisonSlider.addEventListener('pointermove', event => {
      if (event.pointerId === activePointer) setSplitFromPointer(event);
    });
    function finishDrag(event) {
      if (event.pointerId !== activePointer) return;
      activePointer = null;
      if (comparisonSlider.hasPointerCapture(event.pointerId)) comparisonSlider.releasePointerCapture(event.pointerId);
    }
    comparisonSlider.addEventListener('pointerup', finishDrag);
    comparisonSlider.addEventListener('pointercancel', finishDrag);
    comparisonSlider.addEventListener('lostpointercapture', () => { activePointer = null; });
    comparisonSlider.addEventListener('keydown', event => {
      if (event.key !== 'Home' && event.key !== 'End') return;
      event.preventDefault();
      comparisonSlider.value = event.key === 'Home' ? '0' : '100';
      renderSplit();
    });
    renderSplit();
  }

  const citationCode = document.getElementById('citation-code');
  const copyCitation = document.getElementById('copy-citation');
  const citationStatus = document.getElementById('citation-status');
  if (citationCode && copyCitation && citationStatus) {
    let copyResetTimer;
    function selectCitation() {
      const selection = window.getSelection();
      if (!selection) return false;
      const range = document.createRange();
      range.selectNodeContents(citationCode);
      selection.removeAllRanges();
      selection.addRange(range);
      return true;
    }
    function legacyCopy(text) {
      const field = document.createElement('textarea');
      field.value = text;
      field.setAttribute('readonly', '');
      field.setAttribute('aria-hidden', 'true');
      field.tabIndex = -1;
      field.style.cssText = 'position:fixed;left:-9999px;top:0;font-size:16px;';
      document.body.appendChild(field);
      let copied = false;
      try {
        field.focus({ preventScroll: true });
        field.select();
        field.setSelectionRange(0, field.value.length);
        copied = document.execCommand('copy') === true;
      } catch (_) {
        copied = false;
      } finally {
        field.remove();
        copyCitation.focus({ preventScroll: true });
      }
      return copied;
    }
    copyCitation.addEventListener('click', async () => {
      window.clearTimeout(copyResetTimer);
      const text = citationCode.textContent;
      if (!text.trim()) {
        citationStatus.textContent = 'The citation is currently unavailable.';
        citationStatus.classList.add('copy-status-visible');
        return;
      }
      copyCitation.disabled = true;
      let copied = false;
      if (window.isSecureContext && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        try {
          await navigator.clipboard.writeText(text);
          copied = true;
        } catch (_) {
          copied = false;
        }
      }
      if (!copied) copied = legacyCopy(text);
      copyCitation.disabled = false;
      copyCitation.focus({ preventScroll: true });
      if (copied) {
        copyCitation.textContent = 'Copied';
        citationStatus.textContent = 'Citation copied to clipboard.';
        citationStatus.classList.remove('copy-status-visible');
        copyResetTimer = window.setTimeout(() => { copyCitation.textContent = 'Copy citation'; }, 2500);
      } else {
        const selected = selectCitation();
        copyCitation.textContent = 'Copy citation';
        citationStatus.textContent = selected
          ? 'Automatic copying is unavailable. The citation is selected; press Ctrl+C (Cmd+C on Mac), or use your device’s Copy action.'
          : 'Automatic copying is unavailable. Select the citation text, then use your device’s Copy action.';
        citationStatus.classList.add('copy-status-visible');
      }
    });
  }

  let selectedStudy = 'g15';
  let selectedTitle = 'Flower & birds';
  let selectedMode = 'decorative';
  const modeNames = { input: 'Flat design', decorative: 'Decorative', realistic: 'Realistic', edited: 'Edited' };
  const descriptions = {
    input: 'The original flat-color design used as input.',
    decorative: 'A result generated with decorative-style planning.',
    realistic: 'A result generated with realistic-style planning.',
    edited: 'A result generated after region-level stitch assignment edits.'
  };
  const resultImage = document.getElementById('result-image');
  const resultZoom = document.getElementById('result-zoom');
  function updateResult() {
    const mode = modeNames[selectedMode];
    resultImage.src = `assets/results/${selectedStudy}-${selectedMode}.webp`;
    resultImage.alt = `${selectedTitle}, ${mode.toLowerCase()}.`;
    resultZoom.dataset.title = `${selectedTitle} · ${mode}`;
    resultZoom.setAttribute('aria-label', `Enlarge ${selectedTitle}, ${mode.toLowerCase()}`);
    document.getElementById('study-title').textContent = selectedTitle;
    document.getElementById('result-label').textContent = selectedTitle.toUpperCase();
    document.getElementById('result-mode-label').textContent = mode;
    document.getElementById('mode-description').textContent = descriptions[selectedMode];
    document.getElementById('result-announcement').textContent = `${selectedTitle}, ${mode.toLowerCase()}.`;
    document.getElementById('study-archive').value = selectedStudy;
    document.querySelectorAll('[data-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mode === selectedMode)));
    document.querySelectorAll('[data-study]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.study === selectedStudy)));
  }
  document.querySelectorAll('[data-mode]').forEach(button => button.addEventListener('click', () => {
    selectedMode = button.dataset.mode;
    updateResult();
  }));
  document.querySelectorAll('[data-study]').forEach(button => button.addEventListener('click', () => {
    selectedStudy = button.dataset.study;
    selectedTitle = button.dataset.title;
    updateResult();
  }));
  document.getElementById('study-archive').addEventListener('change', event => {
    selectedStudy = event.target.value;
    selectedTitle = event.target.selectedOptions[0].textContent;
    updateResult();
  });

  const dialog = document.getElementById('lightbox');
  const canvas = document.getElementById('lightbox-canvas');
  const lightboxImage = document.getElementById('lightbox-image');
  const zoomToggle = document.getElementById('zoom-toggle');
  let previousFocus = null;
  function setOriginalSize(original) {
    canvas.classList.toggle('original', original);
    zoomToggle.setAttribute('aria-pressed', String(original));
    zoomToggle.textContent = original ? 'Fit to screen' : 'Original size';
  }
  function closeLightbox() { dialog.close(); }
  document.querySelectorAll('[data-zoom]').forEach(button => button.addEventListener('click', () => {
    const source = button.querySelector('img');
    if (!source) return;
    previousFocus = button;
    lightboxImage.src = source.currentSrc || source.src;
    lightboxImage.alt = source.alt;
    document.getElementById('lightbox-title').textContent = button.dataset.title || 'Image detail';
    setOriginalSize(false);
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    document.getElementById('close-lightbox').focus();
  }));
  zoomToggle.addEventListener('click', () => setOriginalSize(!canvas.classList.contains('original')));
  document.getElementById('close-lightbox').addEventListener('click', closeLightbox);
  dialog.addEventListener('click', event => { if (event.target === dialog) closeLightbox(); });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    if (previousFocus) previousFocus.focus({ preventScroll: true });
  });
})();
