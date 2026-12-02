import { useId, useLayoutEffect, useRef, useState } from 'react';

type OwnerEvent = { id: string; title: string; startsAt: string; endsAt: string; location: string; capacity: number; remainingSeats: number; activeRegistrationCount?: number; effectiveRegistrationCutoff?: string };
const date = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });

function Schedule({ event }: { event: OwnerEvent }) {
  return <div className="event-schedule"><time dateTime={event.startsAt}>{date.format(new Date(event.startsAt))}</time><span className="text-neutral-500">to</span><time dateTime={event.endsAt}>{date.format(new Date(event.endsAt))}</time></div>;
}
function Status({ event }: { event: OwnerEvent }) {
  const state = event.remainingSeats < 0 ? 'Unavailable' : Date.now() >= Date.parse(event.effectiveRegistrationCutoff ?? event.startsAt) ? 'Closed' : event.remainingSeats === 0 ? 'Full' : 'Seats available';
  return <span className="event-status">{state}</span>;
}

export function EventActions({ event }: { event: Pick<OwnerEvent, 'id' | 'title'> }) {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null), panel = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  // Native popover provides top-layer rendering, light dismissal and Escape focus restoration.
  // Position against the trigger, flipping upwards when the last row is near the viewport edge.
  useLayoutEffect(() => {
    if (!open || !panel.current || !trigger.current) return;
    const position = () => {
      const anchor = trigger.current!.getBoundingClientRect(), menu = panel.current!;
      const height = menu.getBoundingClientRect().height, width = menu.getBoundingClientRect().width;
      menu.style.left = `${Math.max(16, Math.min(anchor.right - width, window.innerWidth - width - 16))}px`;
      menu.style.top = `${Math.max(16, anchor.bottom + height + 8 < window.innerHeight - 16 ? anchor.bottom + 8 : anchor.top - height - 8)}px`;
    };
    position();
    panel.current.querySelector<HTMLAnchorElement>('a')?.focus();
    const dismiss = (event: Event) => { if (!panel.current?.contains(event.target as Node)) panel.current?.hidePopover(); };
    window.addEventListener('resize', position);
    window.addEventListener('scroll', dismiss, true);
    return () => { window.removeEventListener('resize', position); window.removeEventListener('scroll', dismiss, true); };
  }, [open]);
  const actions = [['registrations', 'View registrations'], ['check-ins', 'Check-in'], ['report', 'Attendance report'], ['edit', 'Edit event'], ['instructor', 'Manage Instructor']];
  return <>
    <button ref={trigger} popoverTarget={id} aria-expanded={open} aria-controls={id} aria-label={`Manage ${event.title}`} className="event-manage-button">Manage <svg aria-hidden="true" viewBox="0 0 20 20" width="16" height="16"><path d="m5 7 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg></button>
    <nav ref={panel} id={id} popover="auto" aria-label={`Actions for ${event.title}`} className="event-action-panel" onToggle={event => setOpen((event.nativeEvent as ToggleEvent).newState === 'open')} onKeyDown={event => {
      const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>('a'));
      const index = links.indexOf(document.activeElement as HTMLAnchorElement);
      const next = event.key === 'ArrowDown' ? (index + 1) % links.length : event.key === 'ArrowUp' ? (index - 1 + links.length) % links.length : event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 : -1;
      if (next >= 0) { event.preventDefault(); links[next].focus(); }
    }}>
      <p className="truncate px-3 pb-2 pt-1 text-xs font-semibold text-neutral-500">Manage event</p>
      {actions.map(([path, label], index) => <a key={path} className={index === 3 ? 'event-action-link event-action-divider' : 'event-action-link'} href={`/organizer/events/${event.id}/${path}`}>{label}</a>)}
    </nav>
  </>;
}

export function OwnerEventList({ events }: { events: OwnerEvent[] }) {
  return <section className="mt-6" aria-label="Your events">
    <p className="mb-3 text-sm">Thailand time (UTC+7)</p>
    <div className="owner-event-table overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
      <table className="w-full table-fixed text-left text-sm">
        <colgroup><col style={{ width: '20%' }} /><col style={{ width: '21%' }} /><col style={{ width: '14%' }} /><col style={{ width: '10%' }} /><col style={{ width: '8%' }} /><col style={{ width: '15%' }} /><col style={{ width: '12%' }} /></colgroup>
        <thead className="bg-ink text-xs text-white"><tr>{['Event', 'Date and time', 'Location', 'Registered', 'Seats left', 'Status', 'Action'].map(label => <th key={label} scope="col" className="px-3 py-4 font-semibold">{label}</th>)}</tr></thead>
        <tbody>{events.map(event => <tr key={event.id} className="border-t border-neutral-200 align-top">
          <td className="px-3 py-5"><a className="event-title-link" href={`/events/${event.id}`}>{event.title}</a></td>
          <td className="px-3 py-5"><Schedule event={event} /></td><td className="px-3 py-5">{event.location}</td>
          <td className="px-3 py-5 tabular-nums">{event.activeRegistrationCount} / {event.capacity}</td><td className="px-3 py-5 tabular-nums">{event.remainingSeats < 0 ? 'Unavailable' : event.remainingSeats}</td>
          <td className="px-3 py-5"><Status event={event} /></td><td className="px-3 py-5"><EventActions event={event} /></td>
        </tr>)}</tbody>
      </table>
    </div>
    <div className="owner-event-cards grid gap-4">{events.map(event => <article key={event.id} className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm"><div className="flex flex-wrap items-start justify-between gap-3"><h2 className="min-w-0 flex-1 text-xl font-bold"><a className="event-title-link" href={`/events/${event.id}`}>{event.title}</a></h2><Status event={event} /></div>
      <dl className="mt-4 grid gap-3 text-sm"><div><dt className="font-semibold text-neutral-600">Date and time</dt><dd><Schedule event={event} /></dd></div><div><dt className="font-semibold text-neutral-600">Location</dt><dd>{event.location}</dd></div></dl>
      <div className="mt-4 border-t border-neutral-200 pt-3"><p className="text-sm">Registered: {event.activeRegistrationCount} / {event.capacity}<br />Seats left: {event.remainingSeats < 0 ? 'Unavailable' : event.remainingSeats}</p><div className="mt-3 flex flex-wrap items-center justify-between gap-3"><a className="font-semibold text-orange-800 underline" href={`/events/${event.id}`}>View details</a><EventActions event={event} /></div></div>
    </article>)}</div>
  </section>;
}
