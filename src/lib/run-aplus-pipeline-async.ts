import { PIPELINE_ERROR, sellerErrorFromUnknown } from "@/lib/pipeline-errors";
import {
  runAplusPipelineCore,
  markAplusPipelineFailed,
  type AplusPipelineInput,
} from "@/pipelines/aplus-pipeline-core";
import { prisma } from "@/lib/prisma";

/** Fire-and-forget A+ pipeline for local dev (no Inngest dev server required). */
export function scheduleInlineAplusPipeline(input: AplusPipelineInput, userId: string, chargedCredits: number) {
  void (async () => {
    try {
      await runAplusPipelineCore(input);
    } catch (err) {
      console.error("[inline-aplus-pipeline] failed:", err);
      const sellerMsg = sellerErrorFromUnknown(err, PIPELINE_ERROR.generationFailed);
      try {
        await prisma.$transaction(async (tx) => {
          await markAplusPipelineFailed(input.productId, sellerMsg);
          await tx.user.update({
            where: { id: userId },
            data: { credits: { increment: chargedCredits } },
          });
        });
      } catch (refundErr) {
        console.error("[inline-aplus-pipeline] refund failed — CRITICAL:", refundErr);
        console.error("[inline-aplus-pipeline] ORPHANED CREDITS:", { userId, chargedCredits, productId: input.productId });
      }
    }
  })();
}
