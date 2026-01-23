import { Injectable } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { createDto } from "./dto/createDto"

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

  async create(body: createDto) {
    const { category_id, website_url, ...new_body } = body
    await this.prisma.tools.findFirstOrThrow({ where: { category_id } })
    const tools = await this.prisma.tools.create({
      data: {
        ...new_body,
        categories: { connect: { id: category_id } },
        active_users_count: 0,
        status: "active",
      },
      include: { categories: { select: { name: true } } },
    })

    return tools
  }
}
