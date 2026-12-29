import { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Dialog } from '@base-ui/react/dialog';
import { DirectionProvider } from '@base-ui/react/direction-provider';
import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import './gallery.css';

const FILTERS = [
  ['all', 'הכול'],
  ['ring', 'טבעות'],
  ['earrings', 'עגילים'],
  ['necklace', 'שרשראות'],
  ['bracelet', 'צמידים'],
];

// The static HTML is the single source of the pieces: it serves search engines and visitors without JavaScript
function readPieces(grid) {
  return [...grid.querySelectorAll('.portfolio-item')].map(el => {
    const img = el.querySelector('img');
    return {
      type: el.dataset.type,
      src: img.getAttribute('src'),
      srcSet: img.getAttribute('srcset') ?? undefined,
      sizes: img.getAttribute('sizes') ?? undefined,
      alt: img.alt,
      name: el.querySelector('.portfolio-overlay-name').textContent.trim(),
      spec: el.querySelector('.portfolio-overlay-cat').textContent.trim(),
    };
  });
}

const whatsappLink = piece =>
  'https://wa.me/972542985027?text=' + encodeURIComponent(`היי, ראיתי באתר את "${piece.name}" ואשמח למשהו דומה`);

function fillContactForm(piece) {
  const type = document.getElementById('cf-type');
  const message = document.getElementById('cf-msg');
  if (type) type.value = piece.type;
  if (message && !message.value.trim()) message.value = `אשמח למשהו בסגנון "${piece.name}" (${piece.spec}).`;
}

function Chevron({ points }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points={points} />
    </svg>
  );
}

function Gallery({ pieces }) {
  const [filter, setFilter] = useState('all');
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const goingToForm = useRef(false);
  const touch = useRef(null);

  const shown = filter === 'all' ? pieces : pieces.filter(p => p.type === filter);
  const piece = shown[index] ?? shown[0];
  const move = step => setIndex(i => (i + step + shown.length) % shown.length);

  // The phone's Back button closes the piece instead of leaving the site (openLayer and dropLayer live in index.html)
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.openLayer?.(close);
    return () => window.dropLayer?.(close);
  }, [open]);

  function onTouchEnd(e) {
    const start = touch.current;
    touch.current = null;
    if (!start || shown.length < 2) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    const dy = e.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) move(dx > 0 ? 1 : -1);
  }

  function show(i) {
    goingToForm.current = false;
    setIndex(i);
    setOpen(true);
  }

  function onKeyDown(e) {
    if (shown.length < 2) return;
    // Right to left: the next piece is on the left
    if (e.key === 'ArrowLeft') move(1);
    if (e.key === 'ArrowRight') move(-1);
  }

  function askInForm() {
    fillContactForm(piece);
    goingToForm.current = true;
    setOpen(false);
  }

  function finalFocus() {
    if (!goingToForm.current) return true;
    const first = document.getElementById('cf-first');
    window.showContactForm?.();
    document.getElementById('contact-form')?.classList.remove('sent');
    document.getElementById('contact-form')?.scrollIntoView({ block: 'start' });
    return first ?? true;
  }

  return (
    <>
      <ToggleGroup
        className="gallery-filters"
        aria-label="סינון לפי סוג תכשיט"
        value={[filter]}
        onValueChange={([next]) => { if (next) { setFilter(next); setIndex(0); } }}
      >
        {FILTERS.map(([value, label]) => (
          <Toggle key={value} value={value} className="gallery-filter">{label}</Toggle>
        ))}
      </ToggleGroup>
      <p className="sr-only" role="status">
        {shown.length === 1 ? 'מוצג תכשיט אחד' : `מוצגים ${shown.length} תכשיטים`}
      </p>

      <ul className="portfolio-grid">
        {shown.map((p, i) => (
          <li key={p.src}>
            <button type="button" className="portfolio-item" aria-haspopup="dialog" onClick={() => show(i)}>
              <img src={p.src} srcSet={p.srcSet} sizes={p.sizes} alt={p.alt} width="900" height="1200" loading="lazy" decoding="async" />
              <span className="portfolio-overlay">
                <span className="portfolio-overlay-name">{p.name}</span>
                <span className="portfolio-overlay-cat">{p.spec}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="piece-backdrop" />
          <Dialog.Popup className="piece" dir="rtl" onKeyDown={onKeyDown} finalFocus={finalFocus}>
            <div
              className="piece-photo"
              onTouchStart={e => { touch.current = e.touches.length === 1 ? e.touches[0] : null; }}
              onTouchEnd={onTouchEnd}
            >
              <img key={piece.src} src={piece.src} srcSet={piece.srcSet} sizes="(max-width: 700px) 100vw, 580px" alt={piece.alt} width="900" height="1200" />
              {shown.length > 1 && (
                <>
                  <button type="button" className="piece-nav piece-prev" onClick={() => move(-1)} aria-label="התכשיט הקודם">
                    <Chevron points="9 18 15 12 9 6" />
                  </button>
                  <button type="button" className="piece-nav piece-next" onClick={() => move(1)} aria-label="התכשיט הבא">
                    <Chevron points="15 18 9 12 15 6" />
                  </button>
                  <span className="piece-count">{index + 1} מתוך {shown.length}</span>
                </>
              )}
            </div>
            <div className="piece-info">
              <div aria-live="polite">
                <Dialog.Title className="piece-name">{piece.name}</Dialog.Title>
                <Dialog.Description className="piece-spec">{piece.spec}</Dialog.Description>
              </div>
              <p className="piece-note">כל תכשיט נעשה בהזמנה אישית. אפשר לשנות מתכת, אבן, מידה וחריטה.</p>
              <a className="piece-whatsapp" href={whatsappLink(piece)} target="_blank" rel="noopener noreferrer">
                רוצה משהו דומה בוואטסאפ
              </a>
              <button type="button" className="piece-form" onClick={askInForm}>להשאיר פרטים בטופס</button>
            </div>
            <Dialog.Close className="piece-close" aria-label="סגירה">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </Dialog.Close>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}

const host = document.getElementById('gallery');
if (host) {
  const pieces = readPieces(host);
  if (pieces.length) {
    createRoot(host).render(
      <DirectionProvider direction="rtl"><Gallery pieces={pieces} /></DirectionProvider>
    );
  }
}
