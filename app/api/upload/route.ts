import { NextRequest, NextResponse } from "next/server";
import { uploadImageToCloudinary } from "@/lib/cloudinary";
import { UPLOAD_MAX_SIZE_BYTES, UPLOAD_ACCEPTED_TYPES } from "@/lib/constants";

export const runtime = "nodejs";
export const maxDuration = 30;

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { success: false, error: "No image file provided.", code: "UPLOAD_FAILED" },
        { status: 400 }
      );
    }

    const fileObj = file as File;

    if (!UPLOAD_ACCEPTED_TYPES.includes(fileObj.type)) {
      return NextResponse.json(
        {
          success: false,
          error: "Please upload a JPEG, PNG, or WebP image.",
          code: "INVALID_FORMAT",
        },
        { status: 400 }
      );
    }

    if (fileObj.size > UPLOAD_MAX_SIZE_BYTES) {
      return NextResponse.json(
        {
          success: false,
          error: "Image exceeds the 10 MB size limit. Please compress and retry.",
          code: "FILE_TOO_LARGE",
        },
        { status: 413 }
      );
    }

    const bytes = await fileObj.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const result = await uploadImageToCloudinary(buffer, {
      folder: "blendsense/uploads",
      tags: ["blendsense", "pending-analysis"],
    });

    return NextResponse.json({
      success: true,
      imageUrl: result.secureUrl,
      publicId: result.publicId,
      width: result.width,
      height: result.height,
    });
  } catch (err) {
    console.error("[upload/route] Error:", err);
    return NextResponse.json(
      {
        success: false,
        error: "Upload failed. Please try again.",
        code: "UPLOAD_FAILED",
      },
      { status: 500 }
    );
  }
}
