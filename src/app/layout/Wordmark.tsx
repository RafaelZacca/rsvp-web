import { Link } from 'react-router';
import { HOME } from './destinations';

export function Wordmark() {
  return (
    <Link
      to={HOME.path}
      aria-label="RSVP, go to Home"
      className="inline-flex min-h-11 items-center gap-2 rounded-control px-2 py-1 text-heading font-extrabold tracking-wide text-primary"
    >
      <svg aria-hidden="true" viewBox="96 96 320 320" className="size-8">
        <g transform="translate(256 256) scale(1.05) translate(-256 -256)">
          <rect
            x="126"
            y="150"
            width="244"
            height="176"
            rx="26"
            transform="rotate(-13 248 238)"
            className="fill-accent"
          />
          <rect x="140" y="190" width="244" height="176" rx="26" className="fill-primary" />
          <path
            d="M206 280l40 40 78-82"
            fill="none"
            strokeWidth="32"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-on-primary"
          />
        </g>
      </svg>
      RSVP
    </Link>
  );
}
