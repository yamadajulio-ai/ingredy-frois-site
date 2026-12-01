// ===== Tag do Google (Google Ads) com Modo de consentimento =====
// Carregado no <head> de todas as páginas, antes do consent.js.
// - Começa com tudo negado; libera ad_storage e ad_user_data só depois do "Aceitar" do banner (consent.js).
// - ad_personalization fica sempre negado: saúde é categoria sensível no Google (sem remarketing).
// - Conversão = abrir o WhatsApp (clique num link wa.me ou abertura automática do pré-agendamento).
// - Quem chega por anúncio do Google leva " (G)" no fim da mensagem do WhatsApp, para a Ingredy saber a origem.
(function () {
  var GOOGLE_ADS_ID = 'AW-17978946860';
  var CONVERSAO_WHATSAPP = 'AW-17978946860/ZhXuCMT93ZAcEKzqg_1C';
  var CONSENT_KEY = 'if_cookie_consent';
  var ORIGEM_KEY = 'if_origem_google';
  var ORIGEM_VALIDADE_MS = 30 * 24 * 60 * 60 * 1000;
  var MARCA_GOOGLE = ' (G)';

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

  // Origem: guarda só que a pessoa veio do Google (nenhum identificador), por 30 dias.
  var veioDoGoogle = false;
  var parametros = new URLSearchParams(window.location.search);
  if (parametros.has('gclid') || parametros.has('gbraid') || parametros.has('wbraid')) {
    veioDoGoogle = true;
    gravarArmazenado(ORIGEM_KEY, String(Date.now()));
  } else {
    var marcadoEm = Number(lerArmazenado(ORIGEM_KEY));
    veioDoGoogle = marcadoEm > 0 && Date.now() - marcadoEm < ORIGEM_VALIDADE_MS;
  }

  function marcarLinkWhatsApp(link) {
    if (!veioDoGoogle) return link;
    try {
      var url = new URL(link);
      var texto = url.searchParams.get('text') || '';
      if (texto.slice(-MARCA_GOOGLE.length) === MARCA_GOOGLE) return link;
      url.searchParams.set('text', texto + MARCA_GOOGLE);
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
