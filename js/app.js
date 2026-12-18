import { PORTFOLIO_META, ASPECT_PRESETS, BUILDS } from '../config/portfolio-data.js';
import { installAdNetworkStubs } from './sdk-stubs.js';
import { StageController } from './stage-controller.js';
import { initDitherBackground } from './dither-bg.js';

class PortfolioApp {
  constructor({ meta, presets, builds }) {
    this.meta = meta;
    this.presets = presets;
    this.builds = builds;
    this.activeTag = 'All';
    this.currentBuildId = builds[0]?.id || '';
    this.toastTimer = null;

    this.dom = {
      heading: document.getElementById('portfolioHeading'),
      description: document.getElementById('portfolioDescription'),
      contacts: document.getElementById('portfolioContacts'),
      filterBar: document.getElementById('filterBar'),
      buildList: document.getElementById('buildList'),
      btnPlayables: document.getElementById('btnPlayables'),
      previewFrame: document.getElementById('previewFrame'),
      deviceScaleBox: document.getElementById('deviceScaleBox'),
      deviceWrapper: document.getElementById('deviceWrapper'),
      deviceNotch: document.getElementById('deviceNotch'),
      deviceStatus: document.getElementById('deviceStatus'),
      presetList: document.getElementById('presetList'),
      previewStage: document.getElementById('previewStage'),
      btnOrientation: document.getElementById('btnOrientation'),
      btnFreeResize: document.getElementById('btnFreeResize'),
      btnRestart: document.getElementById('btnRestart'),
      toast: document.getElementById('toast')
    };

    this.stage = new StageController(
      {
        previewFrame: this.dom.previewFrame,
        deviceScaleBox: this.dom.deviceScaleBox,
        deviceWrapper: this.dom.deviceWrapper,
        deviceNotch: this.dom.deviceNotch,
        deviceStatus: this.dom.deviceStatus,
        previewStage: this.dom.previewStage,
        btnOrientation: this.dom.btnOrientation,
        btnFreeResize: this.dom.btnFreeResize,
        presetButtons: this._renderPresets()
      },
      this.presets
    );
  }

  init() {
    initDitherBackground(document.getElementById('ditherBg'), {
      scale: 0.33,
      fps: 24,
      gradientAngle: 25
    });

    document.title = this.meta.title;
    this.dom.heading.textContent = this.meta.heading;
    this.dom.description.textContent = this.meta.description;
    this._renderContacts();
    this._bindActions();
    this.renderFilters();
    this.renderBuilds();

    installAdNetworkStubs(this.dom.previewFrame, (network) => {
      this.showToast(`CTA Clicked (${network}) — Store redirect simulated`);
    });

    if (this.currentBuildId) {
      this.selectBuild(this.currentBuildId);
    }
  }

  _renderContacts() {
    this.dom.contacts.innerHTML = this.meta.contacts
      .map((item) => {
        const targetAttrs = item.external ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${item.href}" class="contact-btn"${targetAttrs}>${item.label}</a>`;
      })
      .join('');
  }

  _renderPresets() {
    this.dom.presetList.insertAdjacentHTML(
      'afterbegin',
      this.presets
        .map((preset, index) => `
          <button type="button" class="preset-btn" data-preset-index="${index}">${preset.label}</button>
        `)
        .join('')
    );

    const buttons = Array.from(this.dom.presetList.querySelectorAll('[data-preset-index]'));
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.stage.applyPreset(Number(btn.dataset.presetIndex));
      });
    });
    return buttons;
  }

  _bindActions() {
    this.dom.btnRestart.addEventListener('click', () => this.restartBuild());
    const { btnPlayables } = this.dom;
    btnPlayables.addEventListener('click', () => {
      const isOpen = btnPlayables.getAttribute('aria-expanded') === 'true';
      btnPlayables.setAttribute('aria-expanded', String(!isOpen));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') this.closePlayables();
    });
  }

  closePlayables() {
    const { btnPlayables } = this.dom;
    if (btnPlayables.getAttribute('aria-expanded') !== 'true') return;
    btnPlayables.setAttribute('aria-expanded', 'false');
    if (btnPlayables.offsetWidth) btnPlayables.focus();
  }

  renderFilters() {
    const tags = ['All', ...new Set(this.builds.flatMap((build) => build.tags))];
    this.dom.filterBar.innerHTML = tags
      .map(
        (tag) => `
          <button type="button" class="filter-chip${this.activeTag === tag ? ' active' : ''}" data-tag="${tag}">
            ${tag}
          </button>
        `
      )
      .join('');

    this.dom.filterBar.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => this.setFilter(chip.dataset.tag));
    });
  }

  setFilter(tag) {
    this.activeTag = tag;
    this.renderFilters();
    this.renderBuilds();
  }

  renderBuilds() {
    const visibleBuilds =
      this.activeTag === 'All'
        ? this.builds
        : this.builds.filter((build) => build.tags.includes(this.activeTag));

    this.dom.buildList.innerHTML = visibleBuilds
      .map((build) => {
        const previewPath = `builds/${build.id}/preview.png`;
        const isSelected = build.id === this.currentBuildId;

        return `
          <div class="build-card${isSelected ? ' active' : ''}" data-build-id="${build.id}">
            <div class="thumb-box">
              <img
                src="${previewPath}"
                alt="${build.title}"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='block';"
              />
              <div class="thumb-placeholder" style="display:none;">No preview<br>img</div>
            </div>
            <div class="card-content">
              <div>
                <div class="card-top">
                  <div class="build-title">${build.title}</div>
                  <span class="size-badge">${build.size}</span>
                </div>
                <div class="build-desc">${build.description}</div>
              </div>
              <div class="tags">
                ${build.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    this.dom.buildList.querySelectorAll('.build-card').forEach((card) => {
      card.addEventListener('click', () => this.selectBuild(card.dataset.buildId));
    });
  }

  selectBuild(id) {
    this.currentBuildId = id;
    this.dom.previewFrame.src = `builds/${id}/index.html`;
    this.dom.buildList.querySelectorAll('.build-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.buildId === id);
    });
  }

  restartBuild() {
    if (!this.currentBuildId) return;
    const targetPath = `builds/${this.currentBuildId}/index.html`;
    this.dom.previewFrame.src = 'about:blank';
    setTimeout(() => {
      this.dom.previewFrame.src = targetPath;
    }, 50);
  }

  showToast(message, isWarning = false) {
    this.dom.toast.textContent = message;
    this.dom.toast.classList.toggle('warning', isWarning);
    this.dom.toast.classList.add('show');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.dom.toast.classList.remove('show');
    }, 3200);
  }
}

const app = new PortfolioApp({
  meta: PORTFOLIO_META,
  presets: ASPECT_PRESETS,
  builds: BUILDS
});

app.init();
