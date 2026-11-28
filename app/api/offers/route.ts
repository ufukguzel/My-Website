// Temporarily retire both public listing and submission while a private flow is prepared.
export const dynamic = 'force-dynamic';

function offersUnavailable() {
  return Response.json(
    { error: 'Offers are temporarily unavailable.' },
    { status: 410, headers: { 'Cache-Control': 'no-store' } },
  );
}

export function GET() {
  return offersUnavailable();
}

export function POST() {
  return offersUnavailable();
}
