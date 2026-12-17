// ===== Tag do Google (Google Ads) com Modo de consentimento =====
// Carregado no <head> de todas as páginas, antes do consent.js.
// - Começa com tudo negado; libera ad_storage e ad_user_data só depois do "Aceitar" do banner (consent.js).
// - ad_personalization fica sempre negado: saúde é categoria sensível no Google (sem remarketing).
// - Conversão = abrir o WhatsApp (clique num link wa.me ou abertura automática do pré-agendamento).
// - Origem no fim da mensagem do WhatsApp, para a Ingredy saber de onde a pessoa veio:
//   " (Google)" = anúncio do Google; " (Instagram)" = Instagram ou Facebook;
//   " (IA)" = veio de um assistente de IA (ChatGPT, Perplexity, Gemini, Copilot, Claude);
//   " (Busca)" = busca orgânica, sem anúncio (Google, Bing, DuckDuckGo, Yahoo, Ecosia); sem marca = digitou o site, link direto etc.
//   Vale a última origem vista nos últimos 30 dias. Não guarda nenhum dado da pessoa, só o nome da origem.
(function () {
  var GOOGLE_ADS_ID = 'AW-17978946860';
  var CONVERSAO_WHATSAPP = 'AW-17978946860/ZhXuCMT93ZAcEKzqg_1C';
  var CONSENT_KEY = 'if_cookie_consent';
  var ORIGEM_KEY = 'if_origem';
  var ORIGEM_GOOGLE_ANTIGA_KEY = 'if_origem_google';   // versão anterior (só Google): ainda lida
  var ORIGEM_VALIDADE_MS = 30 * 24 * 60 * 60 * 1000;
  var MARCAS = { google: ' (Google)', instagram: ' (Instagram)', ia: ' (IA)', busca: ' (Busca)' };
  var MARCAS_ANTIGAS = [' (G)'];

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };

  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied'
  });

  function lerArmazenado(chave) {
    try { return localStorage.getItem(chave); } catch (erro) { return null; }
  }

  function gravarArmazenado(chave, valor) {
    try { localStorage.setItem(chave, valor); } catch (erro) { /* navegação privada: vale só nesta página */ }
  }

  if (lerArmazenado(CONSENT_KEY) === 'accepted') {
    window.gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted' });
  }

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GOOGLE_ADS_ID;
  document.head.appendChild(script);

  window.gtag('js', new Date());
  window.gtag('config', GOOGLE_ADS_ID, { allow_ad_personalization_signals: false });

  // Origem: guarda só o nome da origem (google ou instagram) e quando foi vista, por 30 dias.
  function detectarOrigemAgora() {
    var parametros = new URLSearchParams(window.location.search);
    if (parametros.has('gclid') || parametros.has('gbraid') || parametros.has('wbraid')) return 'google';
    var utm = (parametros.get('utm_source') || parametros.get('origem') || '').toLowerCase();
    var referrer = (document.referrer || '').toLowerCase();
    // Assistente de IA: o ChatGPT põe utm_source=chatgpt.com nos links; os outros aparecem no referrer.
    var IA = /(chatgpt|openai|perplexity|gemini\.google|bard\.google|copilot\.microsoft|claude\.ai|meta\.ai)/;
    if (IA.test(utm) || IA.test(referrer)) return 'ia';
    if (utm.indexOf('google') !== -1) return 'google';
    if (utm === 'ig' || utm.indexOf('instagram') !== -1 || utm.indexOf('facebook') !== -1 || utm === 'fb') return 'instagram';
    if (parametros.has('fbclid')) return 'instagram';
    if (/(^|\.|\/)(instagram|facebook)\.com/.test(referrer)) return 'instagram';
    if (/Instagram|FBAN|FBAV/.test(navigator.userAgent || '')) return 'instagram';   // navegador de dentro do app
    // Busca orgânica: veio do buscador sem clique de anúncio (o anúncio do Google sempre traz gclid).
    if (/^https?:\/\/([a-z0-9-]+\.)*(google|bing|duckduckgo|yahoo|ecosia)\.[a-z.]+(\/|$)/.test(referrer)) return 'busca';
    return null;
  }

  function origemGuardada() {
    try {
      var salvo = JSON.parse(lerArmazenado(ORIGEM_KEY) || 'null');
      if (salvo && MARCAS[salvo.origem] && Date.now() - salvo.em < ORIGEM_VALIDADE_MS) return salvo.origem;
    } catch (erro) { /* valor estranho: ignora */ }
    var googleAntigo = Number(lerArmazenado(ORIGEM_GOOGLE_ANTIGA_KEY));
    if (googleAntigo > 0 && Date.now() - googleAntigo < ORIGEM_VALIDADE_MS) return 'google';
    return null;
  }

  var origem = detectarOrigemAgora();
  if (origem) {
    gravarArmazenado(ORIGEM_KEY, JSON.stringify({ origem: origem, em: Date.now() }));
  } else {
    origem = origemGuardada();
  }

  function semMarca(texto) {
    var marcas = MARCAS_ANTIGAS.concat([MARCAS.google, MARCAS.instagram, MARCAS.ia, MARCAS.busca]);
    for (var i = 0; i < marcas.length; i++) {
      if (texto.slice(-marcas[i].length) === marcas[i]) return texto.slice(0, -marcas[i].length);
    }
    return texto;
  }

  function marcarLinkWhatsApp(link) {
    if (!origem) return link;
    try {
      var url = new URL(link);
      var texto = semMarca(url.searchParams.get('text') || '');
      url.searchParams.set('text', texto + MARCAS[origem]);
      return url.toString();
    } catch (erro) {
      return link;
    }
  }

  var conversaoEnviada = false;
  function registrarConversaoWhatsApp() {
    if (conversaoEnviada) return;
    conversaoEnviada = true;
    window.gtag('event', 'conversion', { send_to: CONVERSAO_WHATSAPP, transport_type: 'beacon' });
  }

  // Usado pelo pré-agendamento (agendar.html), que abre o WhatsApp sem clique.
  window.ifWhatsApp = {
    marcar: marcarLinkWhatsApp,
    conversao: registrarConversaoWhatsApp
  };

  // Qualquer link do WhatsApp no site: conta a conversão e marca a origem antes de abrir.
  document.addEventListener('click', function (evento) {
    var link = evento.target.closest && evento.target.closest('a[href*="wa.me/"]');
    if (!link) return;
    link.href = marcarLinkWhatsApp(link.href);
    registrarConversaoWhatsApp();
  }, true);
})();
