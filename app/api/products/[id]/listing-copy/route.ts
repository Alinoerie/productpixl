import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { primaryListingCopy, listingCopyWhere } from "@/lib/listing-copy";

const patchSchema = z.object({
  title: z.string().min(1).max(500),
  bullets: z.array(z.string()).min(1).max(10),
  description: z.string().max(10000).optional().nullable(),
  backendKeywords: z.string().max(500).optional().nullable(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: { code: "UNAUTHORIZED", message: "Unauthorized" } }, { status: 401 });
  }

  const { id } = await params;
  const product = await prisma.product.findFirst({
    where: { id, userId: session.user.id },
    include: { listingCopies: true },
  });

  if (!product) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "Not found" } }, { status: 404 });
  }

  const existingCopy = primaryListingCopy(product.listingCopies, product.marketplace);
  if (!existingCopy) {
    return NextResponse.json({ error: { code: "NOT_FOUND", message: "No listing copy on this project" } }, { status: 404 });
  }

  let body: z.infer<typeof patchSchema>;
  try {
    body = patchSchema.parse(await req.json());
  } catch {
    return NextResponse.json({ error: { code: "BAD_REQUEST", message: "Invalid listing copy payload" } }, { status: 400 });
  }

  const listingCopy = await prisma.listingCopy.update({
    where: listingCopyWhere(id, product.marketplace),
    data: {
      title: body.title,
      bullets: body.bullets,
      description: body.description ?? null,
      backendKeywords: body.backendKeywords ?? null,
    },
  });

  return NextResponse.json({ listingCopy });
}
