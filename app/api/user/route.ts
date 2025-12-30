import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/logToMangment";

// GET request - Fetch all users or a specific user
export async function GET(req: NextRequest) {
  try {
    // Parse the full URL
    const url = new URL(req.url);
    const userId = url.searchParams.get("id"); // safely get ?id=

    console.log("User ID:", userId);

    let response;
    if (userId) {
      // Fetch specific user
      response = await apiClient.GET("/api/users/{userId}", {
        params: { path: { userId } },
      });
    } else {
      // Fetch all users
      response = await apiClient.GET("/api/users", {});
    }

    return NextResponse.json(response.data, { status: 200 });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || "Unexpected error" }, { status: 500 });
  }
}
