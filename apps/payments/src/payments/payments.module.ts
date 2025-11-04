import { Module } from "@nestjs/common";

import { PaymentsController } from "./payments.controller";
import { PaymentsRouter } from "./payments.router";
import { PaymentsService } from "./payments.service";

@Module({
  controllers: [PaymentsController],
  providers: [PaymentsService, PaymentsRouter],
})
export class PaymentsModule {}
