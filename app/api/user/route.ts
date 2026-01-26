import { NextRequest, NextResponse } from "next/server";
import { apiClient } from "@/lib/logToMangment";

// GET request - Fetch all users or a specific user
export async function GET(req: NextRequest) {
  try {
    // Parse the full URL
    const url = new URL(req.url);
    const userId = url.searchParams.get("id"); // safely get ?id=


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

// PATCH request - Update a user
export async function PATCH(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const userId = url.searchParams.get("id");

    if (!userId) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    const body = await req.json();

    const updatePayload: any = {};

    // Map fields to Logto API format
    if (body.username !== undefined) updatePayload.username = body.username;
    if (body.email !== undefined) updatePayload.primaryEmail = body.email;
    if (body.fullName !== undefined) updatePayload.name = body.fullName;
    if (body.phone !== undefined) updatePayload.primaryPhone = body.phone;
    if (body.avatar !== undefined) updatePayload.avatar = body.avatar;

    // Handle customData separately
    const customData: any = {};
    if (body.firstName !== undefined) customData.firstName = body.firstName;
    if (body.lastName !== undefined) customData.lastName = body.lastName;
    if (body.address !== undefined) customData.address = body.address;
    if (body.subscription !== undefined) customData.subscription = body.subscription;
    if (body.groupRole !== undefined) customData.groupRole = body.groupRole;

    if (Object.keys(customData).length > 0) {
      updatePayload.customData = customData;
    }

    const response = await apiClient.PATCH("/api/users/{userId}", {
      params: { path: { userId } },
      body: updatePayload,
    });

    return NextResponse.json(response.data, { status: 200 });
  } catch (err: any) {
    console.error("Error updating user:", err);
    return NextResponse.json({ error: err.message || "Unexpected error" }, { status: 500 });
  }
}
