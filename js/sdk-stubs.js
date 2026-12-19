export function installAdNetworkStubs(previewFrame, onCtaClick) {
  previewFrame.addEventListener('load', () => {
    try {
      const win = previewFrame.contentWindow;
      if (!win) return;

      win.open = () => {
        onCtaClick('Browser');
        return null;
      };

      win.mraid = win.mraid || {
        getState: () => 'default',
        addEventListener: (eventName, callback) => {
          if (eventName === 'ready' && typeof callback === 'function') callback();
        },
        removeEventListener: () => {},
        open: () => onCtaClick('MRAID'),
        useCustomClose: () => {},
        expand: () => {}
      };

      win.FbPlayableAd = win.FbPlayableAd || {
        onCTAClick: () => onCtaClick('Meta')
      };

      win.ExitApi = win.ExitApi || {
        exit: () => onCtaClick('Google Ads')
      };

      win.dapi = win.dapi || {
        isReady: () => true,
        addEventListener: () => {},
        openStoreUrl: () => onCtaClick('ironSource'),
        getScreenSize: () => ({ width: win.innerWidth, height: win.innerHeight })
      };
    } catch (_) {}
  });
}
