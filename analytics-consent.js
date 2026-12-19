const GA_MEASUREMENT_ID = "G-PC2BD74DD2";
const CONSENT_KEY = "actyweb-cookie-consent";

function loadGoogleAnalytics() {
  if (window.actywebAnalyticsLoaded) {
    return;
  }

  window.actywebAnalyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { anonymize_ip: true });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
}

function injectConsentStyles() {
  if (document.querySelector("#actyweb-consent-style")) {
    return;
  }

  const style = document.createElement("style");
  style.id = "actyweb-consent-style";
  style.textContent = `
    .actyweb-consent {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px 24px;
      padding: 10px 4%;
      color: #163d2b;
      background: #eaf0dd;
      font: 500 .9rem/1.4 DM, system-ui, sans-serif;
      text-align: center;
    }
    .actyweb-consent p { margin: 0; color: inherit; max-width: none; font: inherit; }
    .actyweb-consent a { color: inherit; font-weight: 700; text-decoration: underline; }
    .actyweb-consent__actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
    .actyweb-consent button {
      font: inherit;
      font-weight: 700;
      color: inherit;
      border: 1px solid #50715e;
      background: transparent;
      min-height: 40px;
      min-width: 7em;
      border-radius: 6px;
      cursor: pointer;
    }
    .actyweb-consent button:hover { color: #fff; background: #16432d; }
    .actyweb-consent :focus-visible { outline: 3px solid #1455a1; outline-offset: 2px; }
  `;
  document.head.appendChild(style);
}

function getPrivacyPath() {
  if (window.location.pathname.includes("/demos/")) {
    return window.location.pathname.includes("/demos/index.html") || window.location.pathname.endsWith("/demos/")
      ? "../privacy.html"
      : "../../privacy.html";
  }

  return "privacy.html";
}

function showConsentBanner() {
  injectConsentStyles();

  const banner = document.createElement("div");
  banner.className = "actyweb-consent";
  banner.setAttribute("role", "region");
  banner.setAttribute("aria-label", "Samtycke till analyscookies");
  banner.innerHTML = `
    <p>Får ActyWeb använda analyscookies för besöksstatistik i Google Analytics? <a href="${getPrivacyPath()}">Integritetspolicy</a></p>
    <div class="actyweb-consent__actions">
      <button type="button" data-consent="accepted">Godkänn</button>
      <button type="button" data-consent="declined">Avvisa</button>
    </div>
  `;

  banner.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-consent]");
    if (!button) {
      return;
    }

    const choice = button.dataset.consent;
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Valet gäller bara den här sidan om webbläsaren blockerar lagring.
    }
    banner.remove();

    if (choice === "accepted") {
      loadGoogleAnalytics();
    }
  });

  const hero = document.querySelector("main#top > .hero");
  if (hero) hero.after(banner);
  else document.body.prepend(banner);
}

let consent;
try {
  consent = localStorage.getItem(CONSENT_KEY);
} catch {
  // Utgå aldrig från samtycke när lagringen inte kan läsas.
}

if (consent === "accepted") {
  loadGoogleAnalytics();
} else if (consent !== "declined") {
  showConsentBanner();
}
