import { PIPELINE_ERROR, sellerErrorFromUnknown } from "@/lib/pipeline-errors";
import {
  runVideoPipelineCore,
  markVideoPipelineFailed,
  type VideoPipelineInput,
} from "@/pipelines/video-pipeline-core";
import { prisma } from "@/lib/prisma";

export function scheduleInlineVideoPipeline(input: VideoPipelineInput, userId: string, chargedCredits: number) {
  void (async () => {
    try {
      await runVideoPipelineCore(input);
    } catch (err) {
      console.error("[inline-video-pipeline] failed:", err);
      const sellerMsg = sellerErrorFromUnknown(err, PIPELINE_ERROR.generationFailed);
      try {
        await prisma.$transaction(async (tx) => {
          await markVideoPipelineFailed(input.productId, sellerMsg);
          await tx.user.update({
            where: { id: userId },
            data: { credits: { increment: chargedCredits } },
          });
        });
      } catch (refundErr) {
        console.error("[inline-video-pipeline] refund failed — CRITICAL:", refundErr);
        console.error("[inline-video-pipeline] ORPHANED CREDITS:", { userId, chargedCredits, productId: input.productId });
      }
    }
  })();
}
