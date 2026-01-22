import { Module } from "@nestjs/common"
import { ToolsController } from "./tools.controller"
import { ToolsService } from "./tools.service"

@Module({
  exports: [ToolsService],
  controllers: [ToolsController],
  providers: [ToolsService],
})
export class ToolsModule {}
