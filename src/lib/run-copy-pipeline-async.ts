import { markCopyPipelineFailed, runCopyPipelineCore, type CopyPipelineInput } from "@/pipelines/copy-pipeline-core";
import { prisma } from "@/lib/prisma";

/** Fire-and-forget copy pipeline for local dev (no Inngest dev server required). */
export function scheduleInlineCopyPipeline(input: CopyPipelineInput, userId: string, chargedCredits: number) {
  void (async () => {
    try {
      await runCopyPipelineCore(input);
    } catch (err) {
      console.error("[inline-copy-pipeline] failed:", err);
      const sellerMsg = err instanceof Error ? err.message : "Pipeline failed";
      try {
        await prisma.$transaction(async (tx) => {
          await markCopyPipelineFailed(input.productId, input.marketplace, sellerMsg);
          await tx.user.update({
            where: { id: userId },
            data: { credits: { increment: chargedCredits } },
          });
        });
      } catch (refundErr) {
        console.error("[inline-copy-pipeline] refund failed — CRITICAL:", refundErr);
        console.error("[inline-copy-pipeline] ORPHANED CREDITS:", { userId, chargedCredits, productId: input.productId });
      }
    }
  })();
}
