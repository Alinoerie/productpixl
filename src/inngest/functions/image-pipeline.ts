import { inngest, IMAGE_PIPELINE_EVENT } from "../client";
import { runImagePipelineCore, markImagePipelineFailed, type ImagePipelineInput } from "@/pipelines/image-pipeline-core";
import { prisma } from "@/lib/prisma";
import { PIPELINE_ERROR, sellerErrorFromUnknown } from "@/lib/pipeline-errors";

type ImagePipelineEventData = ImagePipelineInput & {
  chargedCredits?: number;
};

export const imagePipeline = inngest.createFunction(
  {
    id: "image-pipeline-run",
    retries: 3,
    timeouts: { finish: "5m" },
  },
  { event: IMAGE_PIPELINE_EVENT },
  async ({ event, step }) => {
    const input = event.data as ImagePipelineEventData;

    try {
      await step.run("run-pipeline", () => runImagePipelineCore(input));
    } catch (err) {
      await step.run("handle-failure", async () => {
        const sellerError = sellerErrorFromUnknown(err, PIPELINE_ERROR.generationFailed);
        await markImagePipelineFailed(input.productId, sellerError);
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
