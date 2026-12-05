import { loadActivity } from '@/lib/activity';
export async function GET() {
  return Response.json(await loadActivity(), {headers: {'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=21600'}});
}
