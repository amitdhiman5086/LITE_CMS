import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import SiteContent, { IGalleryItem } from "@/models/SiteContent";
import { verifyToken } from "@/lib/auth";
import { cookies } from "next/headers";
import cloudinary from "@/lib/cloudinary";

// GET: Fetch gallery items
export async function GET() {
  try {
    await connectDB();
    const content = await SiteContent.findOne();
    return NextResponse.json({ success: true, gallery: content?.gallery || [] });
  } catch (error) {
    console.error("Error fetching gallery:", error);
    return NextResponse.json({ error: "Failed to fetch gallery" }, { status: 500 });
  }
}

// POST: Add image to gallery
export async function POST(request: NextRequest) {
  try {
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
    const { imageUrl, publicId, caption } = body;

    if (!imageUrl) {
      return NextResponse.json({ error: "Image URL is required" }, { status: 400 });
    }

    let content = await SiteContent.findOne();
    if (!content) {
      content = await SiteContent.create({});
    }

    content.gallery.push({ imageUrl, publicId: publicId || "", caption: caption || "" });
    await content.save();

    return NextResponse.json({ success: true, gallery: content.gallery });
  } catch (error) {
    console.error("Error adding gallery image:", error);
    return NextResponse.json(
      { error: "Failed to add gallery image" },
      { status: 500 }
    );
  }
}

// DELETE: Remove image from gallery
export async function DELETE(request: NextRequest) {
  try {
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

    const { searchParams } = new URL(request.url);
    const imageId = searchParams.get("id");
    const publicId = searchParams.get("publicId");

    if (!imageId) {
      return NextResponse.json({ error: "Image ID is required" }, { status: 400 });
    }

    const content = await SiteContent.findOne();
    if (!content) {
      return NextResponse.json({ error: "No content found" }, { status: 404 });
    }

    // Delete from Cloudinary if publicId exists
    if (publicId) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (err) {
        console.error("Failed to delete from Cloudinary:", err);
        // We continue deleting from DB even if Cloudinary fails
      }
    }

    content.gallery = content.gallery.filter(
      (item: IGalleryItem) => item._id?.toString() !== imageId
    );
    await content.save();

    return NextResponse.json({ success: true, gallery: content.gallery });
  } catch (error) {
    console.error("Error deleting gallery image:", error);
    return NextResponse.json(
      { error: "Failed to delete gallery image" },
      { status: 500 }
    );
  }
}
