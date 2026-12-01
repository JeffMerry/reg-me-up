import type { RequestHandler } from 'express';
import type { PrismaClient } from '../generated/prisma/client.js';
import type { Identity } from './auth.js';
import { validatePagination } from './events-validation.js';
import { validateRegistrationId } from './registrations-validation.js';

type Person = { participantId: string; displayName: string; currentStatus: 'ACTIVE' | 'CANCELLED'; attended: boolean; checkedInAt: string | null };
type Snapshot = { summary: { registered: number; cancelled: number; attended: number; unit: 'people' }; participants: Person[]; total: number };

export function reportHandler(prisma: PrismaClient): RequestHandler {
  return async (req, res, next) => {
    try {
      const id = validateRegistrationId(req.params.eventId), page = validatePagination(req.query);
      if (!id || !page) { res.status(422).json({ error: { code: 'VALIDATION_ERROR', message: 'Invalid input.' } }); return; }
      const identity = res.locals.identity as Identity;
      const result = await prisma.$transaction(async tx => {
        const event = await tx.event.findFirst({ where: { id, organizerId: identity.id }, select: { id: true, title: true, startsAt: true, endsAt: true } });
        if (!event) return null;
        // Aggregate histories before pagination: neither cancelled rows nor
        // historical attendance may multiply a person in the report.
        const [snapshot] = await tx.$queryRaw<Snapshot[]>`
          WITH people AS (
            SELECT r.participant_id, u.display_name,
              bool_or(r.status = 'ACTIVE') AS active,
              min(a.checked_in_at) AS checked_in_at
            FROM registrations r JOIN users u ON u.id = r.participant_id
            LEFT JOIN attendance a ON a.registration_id = r.id
            WHERE r.event_id = ${id}::uuid
            GROUP BY r.participant_id, u.display_name
          ), page_rows AS (
            SELECT * FROM people ORDER BY display_name, participant_id
            LIMIT ${page.pageSize} OFFSET ${page.skip}
          )
          SELECT json_build_object('registered',count(*) FILTER (WHERE active),
            'cancelled',count(*) FILTER (WHERE NOT active),'attended',count(checked_in_at),'unit','people') AS summary,
            count(*)::int AS total,
            (SELECT coalesce(json_agg(json_build_object('participantId',participant_id,'displayName',display_name,
              'currentStatus',CASE WHEN active THEN 'ACTIVE' ELSE 'CANCELLED' END,
              'attended',checked_in_at IS NOT NULL,'checkedInAt',
              CASE WHEN checked_in_at IS NULL THEN NULL ELSE to_char(checked_in_at AT TIME ZONE 'UTC','YYYY-MM-DD"T"HH24:MI:SS.MS"Z"') END)
              ORDER BY display_name,participant_id),'[]'::json) FROM page_rows) AS participants
          FROM people`;
        return { event, snapshot: snapshot! };
      }, { isolationLevel: 'RepeatableRead' });
      if (!result) { res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Not found.' } }); return; }
      res.json({ data: { event: result.event, summary: result.snapshot.summary, participants: result.snapshot.participants }, meta: { page: page.page, pageSize: page.pageSize, total: result.snapshot.total } });
    } catch (error) { next(error); }
  };
}
