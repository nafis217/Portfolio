import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import { ConsentBanner } from './ConsentBanner';
import { Welcome } from './Welcome';
import { LOADER_MS, SHOW_LOADER } from '../lib/intro';
import {
  hasSeenNotice,
  hasSeenWelcome,
  logVisit,
  markNoticeSeen,
  markWelcomeSeen,
  onOpenPrivacySettings,
} from '../lib/visitor';

const WELCOME_DELAY = (SHOW_LOADER ? LOADER_MS : 0) + 1200;

/**
 * First-visit flow: welcome popup (once per browser), then the privacy notice.
 * They never show at the same time, so the modal's focus trap doesn't hide the notice.
 */
export function VisitorExperience() {
  const [welcomeOpen, setWelcomeOpen] = useState(false);
  const [welcomeDone, setWelcomeDone] = useState(hasSeenWelcome);
  const [bannerOpen, setBannerOpen] = useState(() => !hasSeenNotice());

  useEffect(() => {
    logVisit();
    if (hasSeenWelcome()) return;
    const timer = window.setTimeout(() => setWelcomeOpen(true), WELCOME_DELAY);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => onOpenPrivacySettings(() => setBannerOpen(true)), []);

  const closeWelcome = useCallback(() => {
    markWelcomeSeen();
    setWelcomeOpen(false);
    setWelcomeDone(true);
  }, []);

  const dismiss = () => {
    markNoticeSeen();
    setBannerOpen(false);
  };

  return (
    <AnimatePresence>
      {welcomeOpen && <Welcome key="welcome" onClose={closeWelcome} />}
      {welcomeDone && !welcomeOpen && bannerOpen && <ConsentBanner key="notice" onDismiss={dismiss} />}
    </AnimatePresence>
  );
}
