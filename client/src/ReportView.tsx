import { useEffect, useState } from 'react';

type Report = {
  data: { event: { id: string; title: string; startsAt: string; endsAt: string }; summary: { registered: number; cancelled: number; attended: number; unit: 'people' }; participants: { participantId: string; displayName: string; currentStatus: 'ACTIVE' | 'CANCELLED'; attended: boolean; checkedInAt: string | null }[] };
  meta: { page: number; pageSize: number; total: number };
};
const link = 'min-h-11 py-2 font-semibold text-orange-800 underline disabled:opacity-50';
const dateFormat = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Bangkok', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' });

export function ReportView({ eventId, expireSession }: { eventId: string; expireSession: (path: string) => void }) {
  const [report, setReport] = useState<Report | null>(null);
  const [state, setState] = useState<'loading' | 'error' | 'forbidden' | 'missing' | 'invalid' | 'ok'>('loading');
  const [page, setPage] = useState(1), [retry, setRetry] = useState(0);
  const path = `/organizer/events/${eventId}/report`;
  useEffect(() => {
    const controller = new AbortController(); setState('loading'); setReport(null);
    void (async () => {
      try {
        const response = await fetch(`/api/organizer/events/${encodeURIComponent(eventId)}/report?page=${page}`, { cache: 'no-store', signal: controller.signal });
        if (controller.signal.aborted) return;
        if (response.status === 401) { expireSession(path); return; }
        if (response.status === 403) { setState('forbidden'); return; }
        if (response.status === 404) { setState('missing'); return; }
        if (response.status === 422) { setState('invalid'); return; }
        if (!response.ok) throw new Error();
        const result = await response.json() as Report;
        if (controller.signal.aborted) return;
        setReport(result); setState('ok');
      } catch { if (!controller.signal.aborted) setState('error'); }
    })();
    return () => controller.abort();
  }, [eventId, page, retry]);

  return <>
    <a className={link} href="/organizer/events">My Events</a>
    <h1 className="mt-4 text-3xl font-bold">Attendance report</h1>
    {state === 'loading' && <p className="mt-5" role="status">Loading attendance report…</p>}
    {state === 'error' && <div className="mt-5"><p role="alert">Unable to load the attendance report.</p><button className={link} onClick={() => setRetry(value => value + 1)}>Try again</button></div>}
    {state === 'forbidden' && <p className="mt-5" role="alert">You do not have access to this report.</p>}
    {state === 'missing' && <p className="mt-5" role="alert">Event not found.</p>}
    {state === 'invalid' && <p className="mt-5" role="alert">Invalid report request.</p>}
    {state === 'ok' && report && <>
      <section className="mt-5 rounded-2xl bg-white p-5 shadow">
        <h2 className="break-words text-xl font-bold">{report.data.event.title}</h2>
        <p className="mt-2">{dateFormat.format(new Date(report.data.event.startsAt))} – {dateFormat.format(new Date(report.data.event.endsAt))} (Thailand time, UTC+7)</p>
        <dl className="mt-5 grid gap-4 sm:grid-cols-3">
          {([['Registered (current)', report.data.summary.registered], ['Cancelled (no current registration)', report.data.summary.cancelled], ['Attended', report.data.summary.attended]] as const).map(([label, count]) => <div key={label}><dt className="font-semibold">{label}</dt><dd>{count} people</dd></div>)}
        </dl>
        <p className="mt-4">Counts are distinct people. Attended is part of registered under the registration policy. Historical attendance is retained.</p>
        <button className={link} onClick={() => setRetry(value => value + 1)}>Refresh report</button>
      </section>
      <h2 className="mt-6 text-xl font-bold">Participants ({report.meta.total} people)</h2>
      {report.meta.total === 0 ? <p className="mt-4">No registrations yet.</p> : report.data.participants.length === 0 ? <p className="mt-4">No participants on this page.</p> : <ul aria-label="Report participants" className="mt-4 grid gap-4">{report.data.participants.map(person => <li key={person.participantId} className="min-w-0 break-words rounded-2xl bg-white p-5 shadow">
        <h3 className="font-bold">{person.displayName}</h3><p className="mt-2">Status: {person.currentStatus}</p>
        {person.attended && person.checkedInAt ? <p>Checked in: <time dateTime={person.checkedInAt}>{dateFormat.format(new Date(person.checkedInAt))} (Thailand time, UTC+7)</time></p> : <p>Not checked in</p>}
      </li>)}</ul>}
      <nav aria-label="Report pages" className="mt-5 flex flex-wrap items-center gap-4">
        <button className={link} disabled={page <= 1} onClick={() => setPage(value => value - 1)}>Previous</button><span>Page {report.meta.page}</span><button className={link} disabled={page * report.meta.pageSize >= report.meta.total} onClick={() => setPage(value => value + 1)}>Next</button>
      </nav>
    </>}
  </>;
}
