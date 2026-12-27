import { getActivity } from "@/lib/live";
export async function GET() {
  return Response.json(await getActivity(), { headers: { "Cache-Control": "public, max-age=60" } });
}
