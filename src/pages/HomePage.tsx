import { ApiStatus } from '@/features/api-status/ApiStatus';

export function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-slate-50 p-6 text-center text-slate-900">
      <h1 className="text-4xl font-bold text-teal-700">RSVP</h1>
      <p className="max-w-prose">Create events, invite people and answer invitations.</p>
      <ApiStatus />
    </main>
  );
}
