(() => {
  const layer = window.dataLayer = window.dataLayer || [];
  window.gtag = function () { layer.push(arguments); };
  window.gtag('js', new Date());
  const surfaces = ['android', 'linux', 'macos', 'windows', 'supporter'];
  const surface = new URLSearchParams(location.search).get('surface');
  const isolated = location.pathname === '/analytics' || location.pathname === '/analytics.html';
  const knownSurface = isolated && surfaces.includes(surface);
  if (knownSurface) layer.push({kindred_surface: surface});
  layer.push({'gtm.start': Date.now(), event: 'gtm.js'});
  if (knownSurface) {
    layer.push({
      event: surface === 'supporter' ? 'kindred_portal_view' : 'kindred_app_launch',
      kindred_surface: surface
    });
  }
  const container = document.createElement('script');
  container.async = true;
  container.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-W48V964R';
  document.head.append(container);
})();
