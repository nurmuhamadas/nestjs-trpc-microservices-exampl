import { Input, Query, Router } from "nestjs-trpc";
import { z } from "zod";

import { paymentSchema } from "./schema/payment.schema";
import { PaymentsService } from "./payments.service";

@Router({ alias: "payments" })
export class PaymentsRouter {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Query({
    input: z.object({ id: z.number() }),
    output: paymentSchema,
  })
  getPayment(@Input("id") id: number) {
    return this.paymentsService.getPaymentById(id);
  }
}
