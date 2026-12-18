'use strict';

(() => {
  const GA_MEASUREMENT_ID = 'G-4JHRM6WM31';
  const GA_SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID, {
    firebase_project_id: 'lilybellmelody',
    firebase_app_id: '1:623327767355:web:51a508ad6ab9ed8b81a51e',
  });

  if (document.documentElement.dataset.page === '404') {
    gtag('event', 'page_not_found', {
      page_path: window.location.pathname,
    });
  }

  const scriptUrl = window.trustedTypes?.createPolicy
    ? window.trustedTypes.createPolicy('ga-loader', {
        createScriptURL: () => GA_SRC,
      }).createScriptURL(GA_SRC)
    : GA_SRC;

  const s = document.createElement('script');
  s.async = true;
  s.src = scriptUrl;
  (document.head || document.documentElement).appendChild(s);
})();
