import { Injectable, NotFoundException } from "@nestjs/common"
import { PrismaService } from "prisma/prisma.service"
import { createDto } from "./dto/createDto"
import { updateDto } from "./dto/updateDto"

@Injectable()
export class ToolsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.tools.findMany({
      include: { categories: { select: { name: true } } },
    })
  }

  async findById(id: number) {
    const tool = await this.prisma.tools.findUnique({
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
    if (!tool) throw new NotFoundException(`Tool with ID ${id} not exist`)
    return tool
  }

  async create(body: createDto) {
    const { category_id, website_url, ...new_body } = body
    const exist = await this.prisma.tools.findFirst({ where: { category_id } })
    if (!exist) throw new NotFoundException(`Category with ID ${category_id} not exist`)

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

  async update(toolId: number, body: updateDto) {
    const exist = await this.prisma.tools.findFirst({ where: { id: toolId } })
    if (!exist) throw new NotFoundException(`Tool with ID ${toolId} not exist`)

    const cleanBody = Object.fromEntries(Object.entries(body).filter(([__, value]) => value !== undefined))

    return this.prisma.tools.update({
      where: { id: toolId },
      data: {
        ...cleanBody,
        ...(body.category_id && { categories: { connect: { id: body.category_id } } }),
      },
      include: { categories: { select: { name: true } } },
    })
  }
}
