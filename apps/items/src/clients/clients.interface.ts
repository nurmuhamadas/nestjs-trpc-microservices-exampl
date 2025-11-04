import { AppRouter as PaymentRouter } from "@repo/trpc/payment-router";
import { createTRPCProxyClient } from "@trpc/client";

export const CLIENTS = "CLIENTS";

export interface Client {
  paymentsClient: ReturnType<typeof createTRPCProxyClient<PaymentRouter>>;
}
