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
    '.ck-notice{position:fixed;right:24px;bottom:24px;z-index:300;width:min(420px,calc(100vw - 32px));' +
    'max-height:70vh;overflow-y:auto;box-sizing:border-box;padding:18px 20px;direction:rtl;text-align:right;' +
    'background:#0F0F0F;color:#F5F0E6;border:1px solid #C9A84C;border-radius:14px;' +
    'box-shadow:0 8px 32px rgba(0,0,0,.45);font-family:Heebo,sans-serif;font-size:.9rem;line-height:1.6}' +
    '.ck-notice[hidden]{display:none}' +
    '.ck-notice h2{margin:0 0 6px;font-size:1.05rem;font-weight:700;color:#E8C96A}' +
    '.ck-notice p{margin:0 0 10px;color:inherit}' +
    '.ck-notice ul{margin:0 0 12px;padding:0 18px 0 0;list-style:disc}' +
    '.ck-notice li{margin-bottom:6px}' +
    /* resets: the articles style their own FAQ <details> as white cards */
    '.ck-notice details{margin:0;padding:0;border:0;background:none;box-shadow:none}' +
    '.ck-notice a{color:#E8C96A;text-decoration:underline}' +
    '.ck-notice summary{cursor:pointer;color:#E8C96A;margin-bottom:10px;padding:0;font-weight:400;text-decoration:underline}' +
    '.ck-notice summary::after{content:none}' +
    '.ck-notice button{min-height:44px;padding:8px 28px;border:0;border-radius:50px;background:#C9A84C;' +
    'color:#0F0F0F;font:inherit;font-weight:700;cursor:pointer}' +
    '.ck-notice button:hover{background:#E8C96A}' +
    '.ck-notice :focus-visible{outline:3px solid #fff;outline-offset:2px}' +
    '@media(max-width:600px){.ck-notice{right:16px;bottom:84px;padding:14px 16px;max-height:60vh}}' +
    '@media print{.ck-notice{display:none}}';
  document.head.appendChild(style);

  var box = document.createElement('section');
  box.className = 'ck-notice';
  box.tabIndex = -1;
  box.setAttribute('aria-labelledby', 'ck-title');
  box.hidden = acknowledged();
  box.innerHTML =
    '<h2 id="ck-title">עוגיות ושמירת מידע בדפדפן</h2>' +
    '<p>האתר שומר בדפדפן שלכם מידע טכני בלבד, כמו הגדרות הנגישות שבחרתם. אין באתר עוגיות פרסום או מעקב.</p>' +
    '<details><summary>מה בדיוק נשמר?</summary><ul>' +
    '<li><strong>הגדרות נגישות</strong> – גודל טקסט, ניגודיות וכדומה, כדי שיישמרו לביקור הבא.</li>' +
    '<li><strong>אישור ההודעה הזו</strong> – כדי שלא תוצג שוב.</li>' +
    '<li><strong>שירותים חיצוניים</strong> – גופנים וקוד תצוגה נטענים מ-Google Fonts ומ-Cloudflare, ' +
    'שמקבלים לשם כך את כתובת ה-IP שלכם.</li>' +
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
