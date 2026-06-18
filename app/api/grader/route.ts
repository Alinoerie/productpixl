import { NextRequest, NextResponse } from "next/server";
import { gradeListing } from "@/lib/listing-grader";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { primaryListingCopy, listingCopyWhere } from "@/lib/listing-copy";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      title?: string;
      bullets?: string[];
      description?: string;
      backendKeywords?: string;
      productId?: string;
    };

    if (!body.title?.trim()) {
      return NextResponse.json({ error: { code: "BAD_REQUEST", message: "Title is required" } }, { status: 400 });
    }

    const result = gradeListing({
      title: body.title,
      bullets: body.bullets ?? [],
      description: body.description,
      backendKeywords: body.backendKeywords,
    });

    if (body.productId) {
      const session = await auth();
      if (session?.user?.id) {
        const product = await prisma.product.findFirst({
          where: { id: body.productId, userId: session.user.id },
          include: { listingCopies: true },
        });
        const listingCopy = primaryListingCopy(product?.listingCopies, product?.marketplace);
        if (product && listingCopy) {
          await prisma.listingCopy.update({
            where: listingCopyWhere(product.id, product.marketplace),
            data: {
              grade: result.grade,
              gradeScore: result.score,
              gradedAt: new Date(),
            },
          });
        }
      }
    }

    return NextResponse.json(result);
  } catch (err) {
    console.error("[grader]", err);
    return NextResponse.json({ error: { code: "INTERNAL_ERROR", message: "Grading failed" } }, { status: 500 });
  }
}
