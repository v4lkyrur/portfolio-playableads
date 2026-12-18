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
    this._syncPresetLabels();
    this.applyDimensions(this.currentBaseW, this.currentBaseH, this.currentLabel);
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
    window.addEventListener('resize', () => this.fitDeviceToViewport());
  }

  _syncPresetLabels() {
    this.elements.presetButtons.forEach((btn, idx) => {
      const preset = this.presets[idx];
      if (!preset) return;
      const subEl = btn.querySelector('.preset-sub');
      if (!subEl) return;
      subEl.textContent = this.isLandscape
        ? `${preset.height} × ${preset.width} px`
        : `${preset.width} × ${preset.height} px`;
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
    const devW = deviceWrapper.offsetWidth;
    const devH = deviceWrapper.offsetHeight;

    if (!availableW || !devW || !devH) return;

    if (devW > availableW) {
      const scale = availableW / devW;
      deviceWrapper.style.transform = `scale(${scale})`;
      deviceScaleBox.style.height = `${Math.ceil(devH * scale)}px`;
    } else {
      deviceWrapper.style.transform = 'none';
      deviceScaleBox.style.height = `${devH}px`;
    }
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
    const { deviceScaleBox, deviceWrapper, deviceStatus } = this.elements;
    deviceScaleBox.classList.remove('no-anim');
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
    this.elements.btnOrientation.textContent = this.isLandscape ? '⇄ Portrait' : '⇄ Landscape';
    this._syncPresetLabels();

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
    this.elements.deviceScaleBox.classList.add('no-anim');
    this._setActivePresetButton(this.elements.btnFreeResize);
    this._handleDeviceResize();
  }

  _handleDeviceResize() {
    const w = this.elements.deviceWrapper.offsetWidth;
    const h = this.elements.deviceWrapper.offsetHeight;
    this.updateNotchVisibility(w, h);
    this.fitDeviceToViewport();

    if (!this.elements.deviceWrapper.classList.contains('free-resize')) return;
    this.elements.deviceStatus.textContent = `Custom Resize • ${w} × ${h}`;
    this.notifyIframeResize(w, h);
  }

  _setActivePresetButton(activeBtn) {
    this.elements.presetButtons.forEach((btn) => btn.classList.remove('active'));
    this.elements.btnFreeResize.classList.remove('active');
    if (activeBtn) activeBtn.classList.add('active');
  }
}
