import { inngest, APLUS_PIPELINE_EVENT } from "../client";
import { runAplusPipelineCore, markAplusPipelineFailed, type AplusPipelineInput } from "@/pipelines/aplus-pipeline-core";
import { prisma } from "@/lib/prisma";
import { PIPELINE_ERROR, sellerErrorFromUnknown } from "@/lib/pipeline-errors";

type AplusPipelineEventData = AplusPipelineInput & {
  chargedCredits?: number;
};

export const aplusPipeline = inngest.createFunction(
  {
    id: "aplus-pipeline-run",
    retries: 3,
    timeouts: { finish: "5m" },
  },
  { event: APLUS_PIPELINE_EVENT },
  async ({ event, step }) => {
    const input = event.data as AplusPipelineEventData;

    try {
      await step.run("run-aplus-pipeline", () => runAplusPipelineCore(input));
    } catch (err) {
      await step.run("handle-failure", async () => {
        const sellerError = sellerErrorFromUnknown(err, PIPELINE_ERROR.generationFailed);
        await markAplusPipelineFailed(input.productId, sellerError);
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
