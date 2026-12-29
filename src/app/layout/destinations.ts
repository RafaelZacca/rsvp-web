import { matchPath, useLocation } from 'react-router';
import type { IconName } from '@/shared/ui/Icon';

export interface Destination {
  path: string;
  label: string;
  icon: IconName;
  /** The destination this one is a level below of, on phones. */
  parent?: Destination;
}

export const HOME: Destination = { path: '/', label: 'Home', icon: 'house' };
export const AGENDA: Destination = {
  path: '/agenda',
  label: 'Agenda',
  icon: 'calendar-days',
  parent: HOME,
};
export const FRIENDS: Destination = { path: '/friends', label: 'Friends', icon: 'users' };
export const NOTIFICATIONS: Destination = {
  path: '/notifications',
  label: 'Notifications',
  icon: 'bell',
};
export const PROFILE: Destination = {
  path: '/profile',
  label: 'Profile',
  icon: 'circle-user-round',
};
export const CREATE_EVENT: Destination = {
  path: '/events/new',
  label: 'Create event',
  icon: 'plus',
  parent: HOME,
};

export const DESTINATIONS = [HOME, AGENDA, FRIENDS, NOTIFICATIONS, PROFILE, CREATE_EVENT];

/** The destination on screen, or undefined on "page not found". */
export function useCurrentDestination() {
  const { pathname } = useLocation();
  return DESTINATIONS.find(({ path }) => matchPath(path, pathname));
}
