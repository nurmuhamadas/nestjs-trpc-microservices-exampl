import { Module } from "@nestjs/common";

import { TRPCModule } from "nestjs-trpc";

import { PaymentsModule } from "./payments/payments.module";

@Module({
  imports: [
    PaymentsModule,
    TRPCModule.forRoot({
      autoSchemaFile: "../../packages/trpc/src/routers/payments",
    }),
  ],
})
export class AppModule {}
