import { Module } from "@nestjs/common"
import { ToolsModule } from "./tools/tools.module"
import { PrismaModule } from "prisma/prisma.module"

@Module({
  imports: [ToolsModule, PrismaModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
