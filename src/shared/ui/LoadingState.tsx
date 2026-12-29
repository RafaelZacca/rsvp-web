import { useEffect, useState } from 'react';
import { Icon } from './Icon';

interface LoadingStateProps {
  text?: string;
  /** "page" fills the place of a screen's content. */
  size?: 'inline' | 'page';
}

const SIZES = {
  inline: { box: '', icon: 'size-6' },
  page: { box: 'flex-col px-4 py-16', icon: 'size-10' },
};

// Long enough for screen readers to notice the empty region, and for the title of a new screen,
// which takes the focus, to come first.
const ANNOUNCE_AFTER_MS = 500;

/** Show it while something loads. Screen readers are told politely. */
export function LoadingState({ text = 'Loading…', size = 'inline' }: LoadingStateProps) {
  const [announcement, setAnnouncement] = useState('');
  const { box, icon } = SIZES[size];

  // A live region added together with its text may not be announced, so the text comes later.
  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(text), ANNOUNCE_AFTER_MS);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <div
      className={`flex items-center justify-center gap-2.5 text-center font-medium text-text-muted ${box}`}
    >
      <Icon name="loader-circle" className={`animate-spin text-primary ${icon}`} />
      <span aria-hidden="true">{text}</span>
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </div>
  );
}
