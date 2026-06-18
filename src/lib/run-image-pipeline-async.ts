import { PIPELINE_ERROR, sellerErrorFromUnknown } from "@/lib/pipeline-errors";
import {
  runImagePipelineCore,
  markImagePipelineFailed,
  type ImagePipelineInput,
} from "@/pipelines/image-pipeline-core";
import { prisma } from "@/lib/prisma";

/** Fire-and-forget pipeline for local dev (no Inngest dev server required). */
export function scheduleInlineImagePipeline(input: ImagePipelineInput, userId: string, chargedCredits: number) {
  void (async () => {
    try {
      await runImagePipelineCore(input);
    } catch (err) {
      console.error("[inline-image-pipeline] failed:", err);
      const sellerMsg = sellerErrorFromUnknown(err, PIPELINE_ERROR.generationFailed);
      try {
        await prisma.$transaction(async (tx) => {
          await markImagePipelineFailed(input.productId, sellerMsg);
          await tx.user.update({
            where: { id: userId },
            data: { credits: { increment: chargedCredits } },
          });
        });
      } catch (refundErr) {
        console.error("[inline-image-pipeline] refund failed — CRITICAL:", refundErr);
        console.error("[inline-image-pipeline] ORPHANED CREDITS:", { userId, chargedCredits, productId: input.productId });
      }
    }
  })();
}
