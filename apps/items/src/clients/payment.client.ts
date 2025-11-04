import { AppRouter } from "@repo/trpc/payment-router";
import { createTRPCProxyClient, httpBatchLink } from "@trpc/client";

export const createPayementsClient = (url: string) =>
  createTRPCProxyClient<AppRouter>({
    links: [
      httpBatchLink({
        url,
      }),
    ],
  });
