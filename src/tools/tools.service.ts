import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"

@Injectable()
export class ToolsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.tools.findMany({
      include: { categories: { select: { name: true } } },
    })
  }

  async findById(id: number) {
    return this.prisma.tools.findUniqueOrThrow({
      where: { id },
      include: {
        categories: {
          select: { name: true },
        },
        usage_logs: {
          select: {
            usage_minutes: true,
            session_date: true,
          },
        },
      },
    })
  }
}
