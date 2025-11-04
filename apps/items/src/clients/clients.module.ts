import { Module } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

import { CLIENTS } from "./clients.interface";
import { createPayementsClient } from "./payment.client";

@Module({
  providers: [
    {
      provide: CLIENTS,
      useFactory: (configService: ConfigService) => ({
        paymentsClient: createPayementsClient(
          configService.getOrThrow("PAYMENTS_URL"),
        ),
      }),
      inject: [ConfigService],
    },
  ],
  exports: [CLIENTS],
})
export class ClientsModule {}
