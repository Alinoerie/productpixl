import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { analyzeProductImage, type ProductAnalysis } from "@/lib/ai";
import { prisma } from "@/lib/prisma";
import { isStubMode } from "@/lib/utils";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Unauthorized" } }, { status: 401 });
    }

    let body: { imageUrl?: string };
    try {
      body = (await req.json()) as { imageUrl?: string };
    } catch {
      return NextResponse.json({ error: { code: "BAD_REQUEST", message: "Invalid JSON body" } }, { status: 400 });
    }

    const { imageUrl } = body;
    if (!imageUrl) {
      return NextResponse.json({ error: { code: "BAD_REQUEST", message: "imageUrl required" } }, { status: 400 });
    }

    const analysis = await analyzeProductImage(imageUrl);

    try {
      await prisma.user.update({
        where: { id: session.user.id },
        data: { credits: { decrement: 1 } },
      });
    } catch (err) {
      console.error("[api/analyze] credit decrement failed", err);
    }

    return NextResponse.json({
      analysis,
      stubMode: isStubMode(),
    } satisfies { analysis: ProductAnalysis; stubMode: boolean });
  } catch (err) {
    console.error("[api/analyze]", err);
    const message = err instanceof Error ? err.message : "Analysis failed";
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: message } }, { status: 500 });
  }
}
