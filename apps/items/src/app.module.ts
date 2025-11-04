import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";

import { ItemsModule } from "./items/items.module";

@Module({
  imports: [ItemsModule, ConfigModule.forRoot({ isGlobal: true })],
})
export class AppModule {}
