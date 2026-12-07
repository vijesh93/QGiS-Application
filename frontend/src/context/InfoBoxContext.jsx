// frontend/src/context/InfoBoxContext.jsx
// Tracks which single InfoButton popover (by id) is open across the whole
// sidebar. Opening one always closes whichever was open before — deliberate
// single-open-at-a-time design so info boxes never pile up over the map.
import React, { createContext, useContext, useState, useCallback } from 'react';

const InfoBoxContext = createContext(null);

export function InfoBoxProvider({ children }) {
  const [openId, setOpenId] = useState(null);
  const toggle = useCallback((id) => {
    setOpenId((prev) => (prev === id ? null : id));
  }, []);
  const close = useCallback(() => setOpenId(null), []);

  return (
    <InfoBoxContext.Provider value={{ openId, toggle, close }}>
      {children}
    </InfoBoxContext.Provider>
  );
}

export function useInfoBox() {
  const ctx = useContext(InfoBoxContext);
  if (!ctx) throw new Error('useInfoBox must be used within an InfoBoxProvider');
  return ctx;
}
