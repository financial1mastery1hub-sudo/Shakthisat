import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Rocket, X } from 'lucide-react';

// The boarding pass ticket site, shown inside a pop-up on shakthisat.com.
const TICKET_URL = 'https://tickets.shakthisat.com/';
// How long after the home page opens before the pop-up appears.
const AUTO_OPEN_DELAY_MS = 4000;
const SEEN_KEY = 'shakthisat-ticket-popup-seen';

const alreadySeenThisVisit = () => {
  try {
    return sessionStorage.getItem(SEEN_KEY) === '1';
  } catch {
    return false;
  }
};

const markSeen = () => {
  try {
    sessionStorage.setItem(SEEN_KEY, '1');
  } catch {
    // Storage blocked (private mode etc.): the pop-up may show again, which is fine.
  }
};

const TicketPopup = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Open automatically once per visit, on the home page only.
  useEffect(() => {
    if (location.pathname !== '/' || alreadySeenThisVisit()) return;
    const timer = window.setTimeout(() => {
      markSeen();
      setOpen(true);
    }, AUTO_OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  // Esc closes; stop the page behind from scrolling while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const openPopup = () => {
    markSeen();
    setOpen(true);
  };

  return (
    <>
      {!open && (
        <motion.button
          type="button"
          onClick={openPopup}
          aria-label="Send your name to space"
          className="group fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-[55] w-32 sm:w-56 rounded-xl sm:rounded-2xl overflow-hidden border border-purple-400/40 bg-black/80 text-left shadow-xl shadow-purple-900/60 backdrop-blur-md"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.4 },
            y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{ scale: 1.05 }}
        >
          <div className="relative overflow-hidden">
            <img
              src="/img/boarding-pass.jpg"
              alt="Mission Shakthi boarding pass"
              className="block w-full h-auto transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {/* Light sweep across the ticket on hover */}
            <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
          </div>
          <div className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-purple-600 to-teal-500 px-2 py-1.5 sm:px-3 sm:py-2 text-[10px] leading-tight sm:text-sm font-semibold text-white">
            <Rocket size={14} className="shrink-0" aria-hidden="true" />
            Send your name to space
          </div>
        </motion.button>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Mission ShakthiSAT Boarding Pass"
          >
            <motion.div
              className="relative flex flex-col h-full w-full overflow-hidden bg-black sm:h-[90vh] sm:max-w-5xl sm:rounded-3xl sm:border sm:border-purple-500/30 sm:shadow-2xl sm:shadow-purple-900/50"
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-purple-500/30 bg-gradient-to-r from-purple-950/80 via-black to-teal-950/60 pl-4 pr-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-white/90 truncate">
                  <Rocket size={16} className="text-teal-300 shrink-0" aria-hidden="true" />
                  Send your name to space
                </span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close"
                  className="shrink-0 rounded-full p-2 text-white/80 transition hover:bg-white/10 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              <iframe
                src={TICKET_URL}
                title="Mission ShakthiSAT Boarding Pass"
                className="w-full flex-1 border-0"
                allow="clipboard-write; web-share"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default TicketPopup;
