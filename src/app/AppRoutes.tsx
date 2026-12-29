import { lazy, Suspense } from 'react';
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

// Development only. A build replaces DEV with false and drops the imports, so it contains nothing of
// the gallery's code. index.css keeps the gallery's classes out.
const GalleryPage = import.meta.env.DEV
  ? lazy(async () => {
      const [page] = await Promise.all([
        import('@/pages/gallery/GalleryPage'),
        import('./gallery.css'),
      ]);
      return { default: page.GalleryPage };
    })
  : null;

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
        {GalleryPage && (
          <Route
            path="/gallery"
            element={
              <Suspense>
                <GalleryPage />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
