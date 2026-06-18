import { inngest, VIDEO_PIPELINE_EVENT } from "../client";
import { runVideoPipelineCore, markVideoPipelineFailed, type VideoPipelineInput } from "@/pipelines/video-pipeline-core";
import { prisma } from "@/lib/prisma";
import { PIPELINE_ERROR, sellerErrorFromUnknown } from "@/lib/pipeline-errors";

type VideoPipelineEventData = VideoPipelineInput & {
  chargedCredits?: number;
};

export const videoPipeline = inngest.createFunction(
  { id: "video-pipeline-run", retries: 3, timeouts: { finish: "5m" } },
  { event: VIDEO_PIPELINE_EVENT },
  async ({ event, step }) => {
    const input = event.data as VideoPipelineEventData;

    try {
      await step.run("run-video-pipeline", () => runVideoPipelineCore(input));
    } catch (err) {
      await step.run("handle-failure", async () => {
        const sellerError = sellerErrorFromUnknown(err, PIPELINE_ERROR.generationFailed);
        await markVideoPipelineFailed(input.productId, sellerError);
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
