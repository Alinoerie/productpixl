import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Unauthorized" } }, { status: 401 });
  }

  const { id } = await params;
  const product = await prisma.product.findFirst({
    where: { id, userId: session.user.id },
    select: { id: true },
  });

  if (!product) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Product not found" } }, { status: 404 });
  }

  await prisma.$transaction([
    prisma.asset.deleteMany({ where: { productId: id } }),
    prisma.listingCopy.deleteMany({ where: { productId: id } }),
    prisma.product.update({
      where: { id },
      data: {
        status: "PENDING",
        pipelineStatus: {
          phase: "RECEIVING",
          steps: [],
          currentStepIndex: 0,
        },
      },
    }),
  ]);

  return NextResponse.json({ ok: true });
}
