import { createClient } from "@/lib/supabase/server";
import { NextResponse, type NextRequest } from "next/server";

async function handleSignOut(request: NextRequest) {
  const supabase = await createClient();
  await supabase.auth.signOut();

  const requestUrl = new URL(request.url);
  const origin = process.env.NEXT_PUBLIC_APP_URL || requestUrl.origin;

  return NextResponse.redirect(`${origin}/login`, {
    status: 302,
  });
}

export async function POST(request: NextRequest) {
  return await handleSignOut(request);
}

export async function GET(request: NextRequest) {
  return await handleSignOut(request);
}