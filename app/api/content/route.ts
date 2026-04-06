import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import SiteContent from "@/models/SiteContent";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";

// GET: Fetch website content (public)
export async function GET() {
  try {
    await connectDB();

    let content = await SiteContent.findOne();

    // If no document exists, create one with defaults
    if (!content) {
      content = await SiteContent.create({});
    }

    return NextResponse.json(content);
  } catch (error) {
    console.error("Error fetching content:", error);
    return NextResponse.json(
      { error: "Failed to fetch content" },
      { status: 500 }
    );
  }
}

// PUT: Update website content (protected)
export async function PUT(request: NextRequest) {
  try {
    // Verify auth
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_token")?.value;

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = verifyToken(token);
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 });
    }

    await connectDB();

    const body = await request.json();

    let content = await SiteContent.findOne();

    if (!content) {
      content = await SiteContent.create(body);
    } else {
      // Deep merge the updates
      if (body.brand) content.brand = { ...content.brand, ...body.brand };
      if (body.hero) content.hero = { ...content.hero, ...body.hero };
      if (body.about) content.about = { ...content.about, ...body.about };
      if (body.services !== undefined) content.services = body.services;
      if (body.gallery !== undefined) content.gallery = body.gallery;
      if (body.contact) content.contact = { ...content.contact, ...body.contact };
      if (body.map) content.map = { ...content.map, ...body.map };

      await content.save();
    }

    return NextResponse.json({ success: true, data: content });
  } catch (error) {
    console.error("Error updating content:", error);
    return NextResponse.json(
      { error: "Failed to update content" },
      { status: 500 }
    );
  }
}
