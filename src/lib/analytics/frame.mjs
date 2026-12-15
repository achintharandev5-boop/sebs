export const frameScript = String.raw`
(() => {
  let send;
  const load = (url) => {
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = url;
    document.head.append(script);
  };
  const google = ({id, tagManager, consent}) => {
    window.dataLayer = [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('consent', 'default', {
      analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
    });
    gtag('consent', 'update', consent);
    if (tagManager) {
      window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
      load('https://www.googletagmanager.com/gtm.js?id=' + tagManager);
      return (name, data) => window.dataLayer.push({event: 'sebs_' + name, ...data});
    }
    gtag('js', new Date());
    gtag('config', id, {
      send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
      client_storage: 'none', page_location: 'https://www.sebslabs.com/', page_referrer: ''
    });
    load('https://www.googletagmanager.com/gtag/js?id=' + id);
    return (name, data) => gtag('event', name, data);
  };
  const clarity = ({id, consent}) => {
    function command() { (command.q ||= []).push(arguments); }
    window.clarity = command;
    command('consentv2', { analytics_Storage: consent.analytics_storage, ad_Storage: 'denied' });
    load('https://www.clarity.ms/tag/' + id);
    return name => window.clarity('event', name);
  };
  const meta = ({id}) => {
    function fbq() { if (fbq.callMethod) fbq.callMethod.apply(fbq, arguments); else fbq.queue.push(arguments); }
    Object.assign(fbq, {push: fbq, loaded: true, version: '2.0', queue: []});
    window.fbq = window._fbq = fbq;
    fbq('set', 'autoConfig', false, id);
    fbq('consent', 'grant');
    fbq('init', id);
    load('https://connect.facebook.net/en_US/fbevents.js');
    return name => { if (name === 'generate_lead') fbq('trackSingle', id, 'Lead'); };
  };
  const linkedin = ({id, conversion}) => {
    window._linkedin_partner_id = id;
    window._linkedin_data_partner_ids = [id];
    function lintrk(a,b) { lintrk.q.push([a,b]); }
    lintrk.q = [];
    window.lintrk = lintrk;
    load('https://snap.licdn.com/li.lms-analytics/insight.min.js');
    return name => {
      if (name === 'generate_lead' && conversion) window.lintrk('track', { conversion_id: Number(conversion) });
    };
  };
  const adapters = { google, clarity, meta, linkedin };
  window.addEventListener('message', ({source, data}) => {
    if (source !== window.parent || !data || typeof data !== 'object') return;
    if (data.kind === 'init' && !send && Object.hasOwn(adapters, data.provider)) send = adapters[data.provider](data);
    if (data.kind === 'event' && send) send(data.name, data.parameters);
  });
})();
`;
