import { type KeyboardEvent, type ReactNode, useId, useRef, useState } from 'react';

interface Tab {
  label: string;
  panel: ReactNode;
}

interface TabsProps {
  /** Names the list of tabs for assistive technology. */
  label: string;
  /** Always the same tabs in the same order. */
  tabs: Tab[];
}

// Padding holds the underline's place on the other tabs. A transparent border would show up in
// forced-colours mode (Windows high contrast) and mark every tab as the selected one.
const TAB =
  '-mb-px min-h-12 min-w-fit flex-1 rounded-t-control px-4 pt-2 wrap-anywhere transition-colors hover:bg-primary-soft hover:text-primary-hover focus-visible:-outline-offset-3';
const SELECTED = 'border-b-3 border-primary pb-2 font-bold text-primary';
const UNSELECTED = 'pb-2.75 font-medium text-text-muted';

/** Shows one panel at a time, starting with the first. Hidden panels keep their state. */
export function Tabs({ label, tabs }: TabsProps) {
  const [selected, setSelected] = useState(0);
  const id = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(event: KeyboardEvent) {
    // Alt+Left and Cmd+Left are the browser's "back".
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const last = tabs.length - 1;
    const next = {
      ArrowLeft: selected === 0 ? last : selected - 1,
      ArrowRight: selected === last ? 0 : selected + 1,
      Home: 0,
      End: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    buttons.current[next]?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap border-b border-border">
        {tabs.map((tab, index) => (
          <button
            key={index}
            ref={(button) => {
              buttons.current[index] = button;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => setSelected(index)}
            onKeyDown={onKeyDown}
            className={`${TAB} ${index === selected ? SELECTED : UNSELECTED}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {tabs.map((tab, index) => (
        <div
          key={index}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          tabIndex={0}
          hidden={index !== selected}
          className="mt-5"
        >
          {tab.panel}
        </div>
      ))}
    </div>
  );
}
