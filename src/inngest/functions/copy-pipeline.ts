import { inngest, COPY_PIPELINE_EVENT } from "../client";
import {
  runCopyPipelineCore,
  runCopyPipelineMulti,
  markCopyPipelineFailed,
  type CopyPipelineInput,
} from "@/pipelines/copy-pipeline-core";
import { prisma } from "@/lib/prisma";
import { PIPELINE_ERROR, sellerErrorFromUnknown } from "@/lib/pipeline-errors";

type CopyPipelineEvent = CopyPipelineInput & {
  marketplaces?: string[];
  chargedCredits?: number;
};

export const copyPipeline = inngest.createFunction(
  { id: "copy-pipeline-run", retries: 3, timeouts: { finish: "5m" } },
  { event: COPY_PIPELINE_EVENT },
  async ({ event, step }) => {
    const input = event.data as CopyPipelineEvent;

    const runPipeline = () =>
      input.marketplaces?.length
        ? runCopyPipelineMulti({
            productId: input.productId,
            marketplaces: input.marketplaces!,
            intake: input.intake,
            playbooksContext: input.playbooksContext,
          })
        : runCopyPipelineCore(input);

    try {
      await step.run("run-pipeline", runPipeline);
    } catch (err) {
      await step.run("handle-failure", async () => {
        const sellerError = sellerErrorFromUnknown(err, PIPELINE_ERROR.generationFailed);
        if (input.marketplaces?.length) {
          for (const marketplace of input.marketplaces) {
            await markCopyPipelineFailed(input.productId, marketplace, sellerError);
          }
        } else {
          await markCopyPipelineFailed(input.productId, input.marketplace, sellerError);
        }
        if (input.chargedCredits != null) {
          const product = await prisma.product.findUnique({
            where: { id: input.productId },
            select: { userId: true },
          });
          if (product?.userId) {
            await prisma.user.update({
              where: { id: product.userId },
              data: { credits: { increment: input.chargedCredits } },
            });
          }
        }
      });
      throw err;
    }

    return { productId: input.productId };
  }
);
