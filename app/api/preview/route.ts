import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

// Force dynamic rendering
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  let slug = searchParams.get("slug") || "/";

  // Ensure slug starts with / (remove leading / if duplicate)
  slug = slug.trim();
  if (!slug.startsWith("/")) {
    slug = `/${slug}`;
  }

  // Enable draft mode
  const draft = await draftMode();
  draft.enable();

  // Redirect to the path from the query string
  redirect(slug);
}
