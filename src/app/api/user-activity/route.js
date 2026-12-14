import { NextResponse } from "next/server";
import { getSessionToken, errorResponse, unauthorizedResponse } from "@/lib/auth-server";
import { getActivitySessions } from "@/lib/server-api";

// pour récupérer les sessions d’activité de l’utilisateur entre deux dates
export async function GET(request) {
  const token = await getSessionToken();
  if (!token) {
    return unauthorizedResponse();
  }

  const { searchParams } = new URL(request.url);
  const startWeek = searchParams.get("startWeek");
  const endWeek = searchParams.get("endWeek");
  if (!startWeek || !endWeek) {
    return NextResponse.json(
      { error: "Les dates de début et de fin sont requises." },
      { status: 400 },
    );
  }

  try {
    const sessions = await getActivitySessions(startWeek, endWeek, token);
    return NextResponse.json(sessions);
  } catch (error) {
    return errorResponse(error);
  }
}
