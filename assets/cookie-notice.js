/* Cookie / browser-storage notice, shared by index.html and the articles.
   The site sets no analytics or advertising cookies, so this informs rather than asks for consent.
   Adding a tracking tool (Analytics, Pixel...) requires real opt-in consent and an updated text. */
(function () {
  var KEY = 'cookie-notice-ack';

  function acknowledged() {
    try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; }
  }

  var style = document.createElement('style');
  style.textContent =
    '.ck-notice{position:fixed;left:96px;bottom:24px;z-index:300;width:min(400px,calc(100vw - 32px));' +
    'display:flex;flex-wrap:wrap;align-items:center;gap:0 14px;' +
    'max-height:60vh;overflow-y:auto;box-sizing:border-box;padding:6px 14px;direction:rtl;text-align:right;' +
    'background:#221b18;color:#f3eeea;border-radius:2px;' +
    'box-shadow:0 8px 32px rgba(0,0,0,.35);font-family:Assistant,Heebo,sans-serif;font-size:.9rem;line-height:1.35}' +
    '.ck-notice[hidden]{display:none}' +
    /* Never covers the form or its button while someone is filling it in */
    'body:has(#contact-form:focus-within) .ck-notice{visibility:hidden}' +
    '.ck-notice p{margin:0;color:inherit}' +
    '.ck-notice>p{flex:1 1 0}' +
    '.ck-notice ul{margin:4px 0 8px;padding:0 18px 0 0;list-style:disc}' +
    '.ck-notice li{margin-bottom:6px}' +
    /* resets: the articles style their own FAQ <details> as white cards */
    '.ck-notice details{margin:0;padding:0;border:0;background:none;box-shadow:none}' +
    '.ck-notice details[open]{order:1;flex:1 0 100%;padding-bottom:8px}' +
    '.ck-notice a{color:inherit;text-decoration:underline}' +
    '.ck-notice summary{display:flex;align-items:center;min-height:44px;list-style:none;cursor:pointer;color:inherit;font-size:inherit;margin:0;padding:0;font-weight:400;text-decoration:underline}' +
    '.ck-notice summary::after{content:none}' +
    '.ck-notice summary::-webkit-details-marker{display:none}' +
    '.ck-notice button{min-height:44px;padding:0 4px;border:0;background:none;' +
    'color:#dcc196;font:inherit;font-weight:600;cursor:pointer}' +
    '.ck-notice button:hover{text-decoration:underline}' +
    '.ck-notice :focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    /* on phones it is a thin strip along the bottom; the opening text and the round buttons move up above it */
    '@media(max-width:800px){.ck-notice{left:0;right:0;bottom:0;width:auto;border-radius:0;padding:4px 20px}' +
    'body:has(.ck-notice:not([hidden])) :is(.whatsapp-btn,.aw-trigger){margin-bottom:56px}' +
    'body:has(.ck-notice:not([hidden]) details[open]) :is(.whatsapp-btn,.aw-trigger){visibility:hidden}' +
    'body:has(.ck-notice:not([hidden])) .hero-text{padding-bottom:calc(2.2rem + 56px)}}' +
    '@media print{.ck-notice{display:none}}';
  document.head.appendChild(style);

  var box = document.createElement('section');
  box.className = 'ck-notice';
  box.tabIndex = -1;
  box.setAttribute('aria-label', 'עוגיות ושמירת מידע בדפדפן');
  box.hidden = acknowledged();
  box.innerHTML =
    '<p>נשמר בדפדפן מידע טכני בלבד, בלי פרסום או מעקב.</p>' +
    '<details><summary>פרטים</summary><ul>' +
    '<li><strong>הגדרות נגישות</strong> – גודל טקסט, ניגודיות וכדומה, כדי שיישמרו לביקור הבא.</li>' +
    '<li><strong>אישור ההודעה הזו</strong> – כדי שלא תוצג שוב.</li>' +
    '<li><strong>שירותים חיצוניים</strong> – גופנים נטענים מ-Google Fonts, ' +
    'שמקבל לשם כך את כתובת ה-IP שלכם.</li>' +
    '</ul><p>המידע נשמר במכשיר שלכם (Local Storage), ואפשר למחוק אותו בכל עת דרך הגדרות הדפדפן. ' +
    '<a href="/privacy.html">מדיניות הפרטיות</a></p></details>' +
    '<button type="button">הבנתי</button>';

  box.querySelector('button').addEventListener('click', function () {
    try { localStorage.setItem(KEY, '1'); } catch (e) { /* storage blocked: hide for this page only */ }
    box.hidden = true;
  });

  /* Early in the DOM so keyboard users do not have to cross the whole page to reach it */
  var skip = document.querySelector('.skip-link');
  if (skip) skip.after(box); else document.body.prepend(box);

  document.querySelectorAll('[data-cookie-notice]').forEach(function (b) {
    b.addEventListener('click', function () { box.hidden = false; box.focus(); });
  });
})();
