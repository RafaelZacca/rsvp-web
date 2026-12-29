import { Route, Routes } from 'react-router';
import { AgendaPage } from '@/pages/AgendaPage';
import { CreateEventPage } from '@/pages/CreateEventPage';
import { FriendsPage } from '@/pages/FriendsPage';
import { HomePage } from '@/pages/HomePage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { NotificationsPage } from '@/pages/NotificationsPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { AppLayout } from './layout/AppLayout';
import { AGENDA, CREATE_EVENT, FRIENDS, HOME, NOTIFICATIONS, PROFILE } from './layout/destinations';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path={HOME.path} element={<HomePage />} />
        <Route path={AGENDA.path} element={<AgendaPage />} />
        <Route path={FRIENDS.path} element={<FriendsPage />} />
        <Route path={NOTIFICATIONS.path} element={<NotificationsPage />} />
        <Route path={PROFILE.path} element={<ProfilePage />} />
        <Route path={CREATE_EVENT.path} element={<CreateEventPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
