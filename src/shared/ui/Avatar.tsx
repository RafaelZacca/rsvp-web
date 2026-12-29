import { Icon } from './Icon';

interface AvatarProps {
  /** The username, or an empty string when there is none. */
  name: string;
  size?: 'small' | 'large';
  /** Set it when the name is written next to the avatar, so it isn't read twice. */
  decorative?: boolean;
}

// In rem, unlike other sizes: the circle grows with its letters.
const SIZES = {
  small: 'size-[2.5rem] text-small',
  large: 'size-[5rem] text-title',
};

/** The first letter of the first two parts of a username: "maya.lindqvist" is ML. */
function initials(name: string) {
  return name
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => [...part][0]!.toUpperCase())
    .join('');
}

export function Avatar({ name, size = 'small', decorative = false }: AvatarProps) {
  const label = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': name.trim() || 'Unknown user' };
  return (
    <span
      {...label}
      className={`inline-grid shrink-0 place-items-center rounded-full bg-primary-soft leading-none font-bold text-primary-hover select-none ${SIZES[size]}`}
    >
      {initials(name) || <Icon name="user-round" className="size-[55%]" />}
    </span>
  );
}
