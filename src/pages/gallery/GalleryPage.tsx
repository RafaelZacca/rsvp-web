import { type ReactNode, useEffect, useId, useState } from 'react';
import { Avatar } from '@/shared/ui/Avatar';
import { Button, ButtonLink } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { EmptyState } from '@/shared/ui/EmptyState';
import { LoadingState } from '@/shared/ui/LoadingState';
import { StatusBadge } from '@/shared/ui/StatusBadge';
import { Tabs } from '@/shared/ui/Tabs';
import { TextInput } from '@/shared/ui/TextInput';

const NAMES = ['maya.lindqvist', 'ines_moreau', 'Ana Silva', 'jo-lee-park', 'tobias', ''];

function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="mt-12">
      <h2 id={id} className="mb-4 text-heading">
        {title}
      </h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] items-start gap-6">
        {children}
      </div>
    </section>
  );
}

function Example({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <p className="mb-2 text-small text-text-muted">{caption}</p>
      {children}
    </div>
  );
}

function ButtonDemo() {
  const [saving, setSaving] = useState(false);
  const [runs, setRuns] = useState(0);

  useEffect(() => {
    if (!saving) return;
    const timer = setTimeout(() => setSaving(false), 3000);
    return () => clearTimeout(timer);
  }, [saving]);

  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button
        loading={saving}
        onClick={() => {
          setSaving(true);
          setRuns(runs + 1);
        }}
      >
        {saving ? 'Saving example…' : 'Save example'}
      </Button>
      <p>Times run: {runs}</p>
    </div>
  );
}

function LoadingDemo() {
  const [shown, setShown] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button variant="secondary" onClick={() => setShown(!shown)}>
        {shown ? 'Hide loading state' : 'Show loading state'}
      </Button>
      {shown && <LoadingState />}
    </div>
  );
}

/** Every shared component in every state, in development only. Hover and Tab show the rest. */
export function GalleryPage() {
  return (
    <>
      <title>Component gallery · RSVP</title>
      <h1 tabIndex={-1} className="mb-5 text-title wrap-anywhere desktop:mb-6">
        Component gallery
      </h1>
      <p className="text-text-muted">
        The shared components, with example content. Hover over them and use Tab to see the other
        states.
      </p>

      <Section title="Button">
        {(['primary', 'secondary', 'danger'] as const).map((variant) => (
          <Example key={variant} caption={`${variant}: default, loading, disabled`}>
            <div className="flex flex-wrap gap-2">
              <Button variant={variant}>Example</Button>
              <Button variant={variant} loading>
                Working…
              </Button>
              <Button variant={variant} disabled>
                Disabled
              </Button>
            </div>
          </Example>
        ))}
        <Example caption="With an icon">
          <Button icon="plus">Add example</Button>
        </Example>
        <Example caption="Long label">
          <Button variant="secondary">
            Example label long enough to need a second line on a phone
          </Button>
        </Example>
        <Example caption="Link">
          <ButtonLink to="#button-link">Example link</ButtonLink>
        </Example>
        <Example caption="Press it, then press again while it loads">
          <ButtonDemo />
        </Example>
      </Section>

      <Section title="Empty state">
        <Example caption="Title and text">
          <EmptyState
            icon="users"
            headingLevel={3}
            title="Example title"
            text="Example text that says what will show up here."
          />
        </Example>
        <Example caption="With an action">
          <EmptyState
            icon="compass"
            headingLevel={3}
            title="Example title"
            text="Example text that says what to do next."
            action={<Button>Example action</Button>}
          />
        </Example>
      </Section>

      <Section title="Card">
        <Example caption="Link. It changes the end of the address">
          <Card title="Example event" headingLevel={3} to="#card-link">
            <p>Example content</p>
            <StatusBadge status="accepted" />
          </Card>
        </Example>
        <Example caption="Link, an event you host">
          <Card title="Example event you host" headingLevel={3} tone="accent" to="#host-card-link">
            <p>Example content</p>
            <StatusBadge status="host" />
          </Card>
        </Example>
        <Example caption="Static, with actions and a long title">
          <Card
            title="Example event with a title long enough to need a second line"
            headingLevel={3}
            actions={
              <>
                <Button>Accept</Button>
                <Button variant="secondary">Maybe</Button>
                <Button variant="secondary">Decline</Button>
              </>
            }
          >
            <p>Example content</p>
            <StatusBadge status="pending" />
          </Card>
        </Example>
        <Example caption="Static, an unbroken title">
          <Card title={'Example'.repeat(9)} headingLevel={3} tone="accent">
            <p>Example content</p>
            <StatusBadge status="host" />
          </Card>
        </Example>
      </Section>

      <Section title="Status badge">
        <div className="col-span-full flex flex-wrap gap-2">
          {(['pending', 'accepted', 'declined', 'maybe', 'host'] as const).map((status) => (
            <StatusBadge key={status} status={status} />
          ))}
        </div>
      </Section>

      <Section title="Tabs">
        <Example caption="Two tabs. The arrow keys, Home and End work">
          <Tabs
            label="Example tabs"
            tabs={[
              { label: 'First', panel: <p>First panel</p> },
              { label: 'Second', panel: <p>Second panel</p> },
            ]}
          />
        </Example>
        <Example caption="More tabs than fit in a row, and a long label">
          <Tabs
            label="Example tabs that wrap"
            tabs={[
              'All',
              'Accepted',
              'Maybe',
              'Pending',
              'Example label that is wider than the screen of a small phone',
            ].map((label) => ({ label, panel: <p>Panel of “{label}”</p> }))}
          />
        </Example>
      </Section>

      <Section title="Text input">
        <Example caption="Empty">
          <TextInput label="Example label" />
        </Example>
        <Example caption="Optional, with a hint">
          <TextInput label="Example label" hint="A short hint about what to enter." optional />
        </Example>
        <Example caption="Filled">
          <TextInput label="Example label" defaultValue="Example value" />
        </Example>
        <Example caption="Error, with a hint">
          <TextInput
            label="Example label"
            hint="A short hint about what to enter."
            error="Say what is wrong and how to fix it."
            defaultValue="Example value"
          />
        </Example>
        <Example caption="Disabled">
          <TextInput label="Example label" defaultValue="Example value" disabled />
        </Example>
      </Section>

      <Section title="Avatar">
        {(['small', 'large'] as const).map((size) => (
          <Example key={size} caption={size === 'small' ? '40 px' : '80 px'}>
            <div className="flex flex-wrap gap-2">
              {NAMES.map((name) => (
                <Avatar key={name} name={name} size={size} />
              ))}
            </div>
          </Example>
        ))}
        <Example caption="Next to the name">
          <div className="flex items-center gap-2">
            <Avatar name="ines_moreau" decorative />
            ines_moreau
          </div>
        </Example>
      </Section>

      <Section title="Loading state">
        <Example caption="Inline">
          <LoadingState />
        </Example>
        <Example caption="Page, with its own text">
          <LoadingState size="page" text="Loading the example…" />
        </Example>
        <Example caption="Press the button to make it appear">
          <LoadingDemo />
        </Example>
      </Section>
    </>
  );
}
