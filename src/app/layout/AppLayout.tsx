import { useEffect, useRef } from 'react';
import { NavigationType, Outlet, useLocation, useNavigationType } from 'react-router';
import { ServerNotice } from '@/features/api-status/ServerNotice';
import { BottomBar } from './BottomBar';
import { Header } from './Header';
import { moveFocus } from './moveFocus';
import { Sidebar } from './Sidebar';

export function AppLayout() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const main = useRef<HTMLElement>(null);
  const shownPath = useRef(pathname);

  // Without scrolling, because on back and forward the browser restores the scroll position.
  const focusTitle = () => moveFocus(main.current?.querySelector('h1'), { preventScroll: true });

  // A new screen starts at the top, with the focus on its title. Not on the first load, where the
  // skip link has to be the first stop.
  useEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    if (navigationType !== NavigationType.Pop) window.scrollTo(0, 0);
    focusTitle();
  }, [pathname, navigationType]);

  return (
    <>
      <a
        href="#main"
        onClick={(event) => {
          // Handled here, so that the address and the history don't change.
          event.preventDefault();
          moveFocus(main.current);
        }}
        className="fixed top-[max(--spacing(2),env(safe-area-inset-top))] left-[max(--spacing(3),env(safe-area-inset-left))] z-20 inline-flex min-h-12 items-center rounded-control bg-primary px-5 font-semibold text-on-primary not-focus:sr-only"
      >
        Skip to content
      </a>
      <div className="flex min-h-dvh flex-col desktop:flex-row">
        <Header />
        <Sidebar />
        <div className="mx-auto w-full max-w-3xl flex-1 pt-5 pr-[max(--spacing(4),env(safe-area-inset-right))] pb-14 pl-[max(--spacing(4),env(safe-area-inset-left))] desktop:px-8 desktop:py-10">
          <ServerNotice onReconnected={focusTitle} />
          <main ref={main} id="main" tabIndex={-1}>
            <Outlet />
          </main>
        </div>
        <BottomBar />
      </div>
    </>
  );
}
