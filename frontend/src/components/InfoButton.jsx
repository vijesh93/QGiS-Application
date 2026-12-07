// frontend/src/components/InfoButton.jsx
// Small "i" button that opens a closable popover with explanatory text next
// to a scenario/reference-period/variable name in the sidebar (content from
// translations/Page_Info_DE_261201.docx — see constants/infoContent.js).
//
// Rendered through a portal into document.body (position: fixed) because
// the sidebar's own scroll container clips anything positioned relative to
// it — the portal lets the box float above everything. Its position is
// re-measured from the button's own getBoundingClientRect() on every scroll
// of the sidebar's scroll container (and on window resize), which is what
// makes it "follow" the name it's attached to while the list scrolls,
// rather than drifting away or getting clipped.
//
// Only one box is ever open at a time (see InfoBoxContext) — opening
// another closes whichever was open, so boxes never pile up over the map.
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { Info, X } from 'lucide-react';
import { useInfoBox } from '../context/InfoBoxContext';

const BOX_WIDTH = 280;
const BOX_HEIGHT_ESTIMATE = 220; // clamped further by maxHeight + overflow below, so a wrong estimate never clips content

// Finds the nearest scrollable ancestor (the sidebar's own
// `overflow-y-auto` content div) so we listen to the right element's scroll
// events instead of assuming the window scrolls.
function findScrollParent(el) {
  let node = el?.parentElement;
  while (node) {
    const { overflowY } = window.getComputedStyle(node);
    if (overflowY === 'auto' || overflowY === 'scroll') return node;
    node = node.parentElement;
  }
  return window;
}

function computePosition(anchorEl) {
  const rect = anchorEl.getBoundingClientRect();
  const anchorVisible = rect.bottom > 0 && rect.top < window.innerHeight;

  // Prefers opening to the right of the button; flips to the left when
  // there isn't room (narrow viewports), and clamps vertically so it never
  // runs off the top/bottom of the screen.
  let left = rect.right + 10;
  if (left + BOX_WIDTH > window.innerWidth - 8) {
    left = Math.max(8, rect.left - BOX_WIDTH - 10);
  }
  let top = rect.top;
  if (top + BOX_HEIGHT_ESTIMATE > window.innerHeight - 8) {
    top = Math.max(8, window.innerHeight - BOX_HEIGHT_ESTIMATE - 8);
  }

  return { top, left, anchorVisible };
}

export default function InfoButton({ id, title, body }) {
  const { openId, toggle, close } = useInfoBox();
  const isOpen = openId === id;
  const buttonRef = useRef(null);
  const boxRef = useRef(null);
  const [position, setPosition] = useState(null);

  const updatePosition = useCallback(() => {
    if (!buttonRef.current) return;
    setPosition(computePosition(buttonRef.current));
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    updatePosition();
    const scrollParent = findScrollParent(buttonRef.current);
    scrollParent.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition);
    return () => {
      scrollParent.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, updatePosition]);

  // Click-outside and Escape both close. A click on this button itself is
  // ignored here (its own onClick already calls toggle()), so it isn't
  // closed-then-reopened within the same click.
  useEffect(() => {
    if (!isOpen) return;
    const handlePointerDown = (e) => {
      if (boxRef.current?.contains(e.target)) return;
      if (buttonRef.current?.contains(e.target)) return;
      close();
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, close]);

  return (
    <>
      <button
        ref={buttonRef}
        onClick={(e) => { e.stopPropagation(); toggle(id); }}
        title={title}
        aria-label={`Mehr Informationen: ${title}`}
        aria-expanded={isOpen}
        className="inline-flex items-center justify-center w-4 h-4 rounded-full text-bawu-grau-4 hover:text-bawu-gelb hover:bg-bawu-grau-5 transition-colors flex-shrink-0"
      >
        <Info size={12} />
      </button>
      {isOpen && position && position.anchorVisible && createPortal(
        <div
          ref={boxRef}
          role="dialog"
          aria-label={title}
          style={{
            position:       'fixed',
            top:            `${position.top}px`,
            left:           `${position.left}px`,
            zIndex:         400,
            width:          `${BOX_WIDTH}px`,
            maxHeight:      '70vh',
            background:     'rgba(42, 38, 35, 0.98)',
            border:         '1px solid #47403C',
            borderRadius:   '10px',
            boxShadow:      '0 8px 32px rgba(0,0,0,0.6)',
            backdropFilter: 'blur(12px)',
            fontFamily:     "'BaWueSansWeb', system-ui, sans-serif",
            display:        'flex',
            flexDirection:  'column',
            overflow:       'hidden',
          }}
        >
          <div style={{
            display:      'flex',
            alignItems:   'flex-start',
            gap:          '8px',
            padding:      '9px 10px',
            borderBottom: '1px solid #47403C',
            background:   'rgba(71, 64, 60, 0.9)',
            flexShrink:   0,
          }}>
            <div style={{ flex: 1, fontSize: '12px', fontWeight: 700, color: '#E4E0E0', lineHeight: 1.3 }}>
              {title}
            </div>
            <button
              onClick={close}
              title="Schließen"
              aria-label="Schließen"
              style={{
                background: 'none', border: 'none', color: '#918C8C',
                cursor: 'pointer', padding: '2px', flexShrink: 0, lineHeight: 1,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#FD4D4D'; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = '#918C8C'; }}
            >
              <X size={14} />
            </button>
          </div>
          <div style={{
            padding: '10px 12px', fontSize: '12px', lineHeight: 1.5,
            color: '#BBB6B5', overflowY: 'auto',
          }}>
            {body}
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
