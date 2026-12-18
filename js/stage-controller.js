export class StageController {
  constructor(elements, presets) {
    this.elements = elements;
    this.presets = presets;

    const initialPreset = presets[0] || { width: 360, height: 640, statusLabel: '9:16 Standard' };
    this.isLandscape = false;
    this.currentBaseW = initialPreset.width;
    this.currentBaseH = initialPreset.height;
    this.currentLabel = initialPreset.statusLabel;
    this.resizeSyncTimer = null;

    this._bindEvents();
    this._syncOrientation();
    this.applyDimensions(this.currentBaseW, this.currentBaseH, this.currentLabel);
    this._setActivePresetButton(this.elements.presetButtons[0]);
  }

  _bindEvents() {
    this.elements.btnOrientation.addEventListener('click', () => this.toggleOrientation());
    this.elements.btnFreeResize.addEventListener('click', () => this.enableFreeResize());

    this.elements.deviceWrapper.addEventListener('transitionend', (event) => {
      if (event.propertyName === 'width' || event.propertyName === 'height') {
        this.notifyIframeResize(
          this.elements.deviceWrapper.offsetWidth,
          this.elements.deviceWrapper.offsetHeight
        );
      }
    });

    new ResizeObserver(() => this._handleDeviceResize()).observe(this.elements.deviceWrapper);
    new ResizeObserver(() => this.fitDeviceToViewport()).observe(this.elements.deviceScaleBox);
  }

  _syncOrientation() {
    const { previewStage, btnOrientation, presetButtons } = this.elements;
    previewStage.dataset.orientation = this.isLandscape ? 'landscape' : 'portrait';
    const target = this.isLandscape ? 'Portrait' : 'Landscape';
    const action = `Rotate to ${target.toLowerCase()}`;
    btnOrientation.textContent = `⇄ ${target}`;
    btnOrientation.setAttribute('aria-label', action);
    btnOrientation.title = action;

    presetButtons.forEach((btn, index) => {
      const { label, width, height } = this.presets[index];
      btn.textContent = this.isLandscape ? label.split(':').reverse().join(':') : label;
      btn.title = this.isLandscape ? `${height} × ${width} px` : `${width} × ${height} px`;
    });
  }

  updateNotchVisibility(w, h) {
    if (w <= 0 || h <= 0) return;

    const isTallPortrait = h > w && (h / w) >= 2;
    const isWideLandscape = w > h && (w / h) >= 2;
    const { deviceNotch } = this.elements;

    if (isTallPortrait) {
      deviceNotch.classList.remove('notch-left');
      deviceNotch.classList.add('notch-top', 'visible');
    } else if (isWideLandscape) {
      deviceNotch.classList.remove('notch-top');
      deviceNotch.classList.add('notch-left', 'visible');
    } else {
      deviceNotch.classList.remove('visible');
    }
  }

  fitDeviceToViewport() {
    const { deviceScaleBox, deviceWrapper } = this.elements;
    const availableW = deviceScaleBox.clientWidth;
    const availableH = deviceScaleBox.clientHeight;
    const devW = deviceWrapper.offsetWidth;
    const devH = deviceWrapper.offsetHeight;

    if (!availableW || !availableH || !devW || !devH) return;

    const canEnlarge = this.isLandscape && !deviceWrapper.classList.contains('free-resize');
    const scale = Math.min(canEnlarge ? 1.25 : 1, availableW / devW, availableH / devH);
    deviceWrapper.style.transform = scale === 1 ? 'none' : `scale(${scale})`;
  }

  notifyIframeResize(w, h) {
    try {
      const win = this.elements.previewFrame.contentWindow;
      const doc = this.elements.previewFrame.contentDocument || win?.document;
      if (!win || !doc) return;

      if (doc.documentElement) {
        doc.documentElement.style.width = '100%';
        doc.documentElement.style.height = '100%';
      }
      if (doc.body) {
        doc.body.style.width = '100%';
        doc.body.style.height = '100%';
        doc.body.style.margin = '0';
        doc.body.style.overflow = 'hidden';
      }

      win.dispatchEvent(new Event('resize'));
      win.dispatchEvent(new Event('orientationchange'));
    } catch (_) {}
  }

  _scheduleIframeResizeSync(w, h) {
    clearTimeout(this.resizeSyncTimer);
    this.resizeSyncTimer = setTimeout(() => {
      this.notifyIframeResize(w, h);
    }, 320);
  }

  applyDimensions(w, h, label) {
    const { deviceWrapper, deviceStatus } = this.elements;
    deviceWrapper.style.width = `${w}px`;
    deviceWrapper.style.height = `${h}px`;
    deviceStatus.textContent = `${label} • ${w} × ${h}`;

    this.updateNotchVisibility(w, h);
    this.fitDeviceToViewport();
    this._scheduleIframeResizeSync(w, h);
  }

  applyPreset(index) {
    const preset = this.presets[index];
    if (!preset) return;

    this.elements.deviceWrapper.classList.remove('free-resize');
    this.currentBaseW = preset.width;
    this.currentBaseH = preset.height;
    this.currentLabel = preset.statusLabel;

    const w = this.isLandscape ? preset.height : preset.width;
    const h = this.isLandscape ? preset.width : preset.height;
    this.applyDimensions(w, h, preset.statusLabel);

    this._setActivePresetButton(this.elements.presetButtons[index]);
  }

  toggleOrientation() {
    this.isLandscape = !this.isLandscape;
    this._syncOrientation();

    if (this.elements.deviceWrapper.classList.contains('free-resize')) {
      const curW = this.elements.deviceWrapper.offsetWidth;
      const curH = this.elements.deviceWrapper.offsetHeight;
      this.applyDimensions(curH, curW, 'Custom Resize');
    } else {
      const w = this.isLandscape ? this.currentBaseH : this.currentBaseW;
      const h = this.isLandscape ? this.currentBaseW : this.currentBaseH;
      this.applyDimensions(w, h, this.currentLabel);
    }
  }

  enableFreeResize() {
    this.elements.deviceWrapper.classList.add('free-resize');
    this._setActivePresetButton(this.elements.btnFreeResize);
    this._handleDeviceResize();
  }

  _handleDeviceResize() {
    const w = this.elements.deviceWrapper.offsetWidth;
    const h = this.elements.deviceWrapper.offsetHeight;
    this.updateNotchVisibility(w, h);
    const isFreeResize = this.elements.deviceWrapper.classList.contains('free-resize');
    if (isFreeResize && w !== h && this.isLandscape !== (w > h)) {
      this.isLandscape = w > h;
      this._syncOrientation();
    }
    this.fitDeviceToViewport();

    if (!isFreeResize) return;
    this.elements.deviceStatus.textContent = `Custom Resize • ${w} × ${h}`;
    this.notifyIframeResize(w, h);
  }

  _setActivePresetButton(activeBtn) {
    [...this.elements.presetButtons, this.elements.btnFreeResize].forEach((btn) => {
      const isActive = btn === activeBtn;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }
}
