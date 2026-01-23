import { Body, Controller, Get, Param, ParseIntPipe, Post, Put, Query } from "@nestjs/common"
import { ToolsService } from "./tools.service"
import { createDto } from "./dto/createDto"
import { updateDto } from "./dto/updateDto"

@Controller("api")
export class ToolsController {
  constructor(private readonly toolsService: ToolsService) {}

  @Get("tools/:id")
  async findById(@Param("id", ParseIntPipe) toolId: number) {
    const tools = await this.toolsService.findById(toolId)

    const total_monthly_cost = tools.active_users_count * Number(tools.monthly_cost)
    const totalMinutes = tools.usage_logs.reduce((sum, { usage_minutes }) => sum + (usage_minutes ?? 0), 0)
    const average = tools.usage_logs.length === 0 ? 0 : Math.round(totalMinutes / tools.usage_logs.length)

    return {
      id: tools.id,
      name: tools.name,
      description: tools.description,
      vendor: tools.vendor,
      website_url: tools.website_url,
      category: tools.categories.name,
      monthly_cost: tools.monthly_cost,
      owner_department: tools.owner_department,
      status: tools.status,
      active_user_count: tools.active_users_count,
      total_monthly_cost: total_monthly_cost,
      created_at: tools.created_at,
      updated_at: tools.updated_at,
      usage_metrics: {
        last_30_days: {
          total_sessions: tools.usage_logs.length,
          avg_session_minutes: average,
        },
      },
    }
  }

  @Get("tools")
  async findByFilter(@Query() filters: Record<string, string>) {
    const tools = await this.toolsService.findAll()
    const filteredTools = tools.filter((element) => {
      return Object.entries(filters).every(([key, value]) => {
        if (key === "category") return element.categories?.name === value
        return element[key]?.toString() === value
      })
    })

    return {
      data: filteredTools.map((element) => ({
        id: element.id,
        name: element.name,
        description: element.description,
        vendor: element.vendor,
        caterogy: element.categories.name,
        monthly_cost: element.monthly_cost,
        owner_department: element.owner_department,
        status: element.status,
        website_url: element.website_url,
        active_users_count: element.active_users_count,
        created_at: element.created_at,
      })),
      total: tools.length,
      filtered: filteredTools.length,
      filters_applied: { filters },
    }
  }

  @Post("tools")
  async create(@Body() body: createDto) {
    const tools = await this.toolsService.create(body)
    const { category_id, categories, ...new_tools } = tools
    const { id, name, description, vendor, website_url, ...format_tools } = new_tools
    return { id, name, description, vendor, website_url, categories: categories.name, ...format_tools }
  }

  @Put("tools/:id")
  async updateTools(@Param("id", ParseIntPipe) toolsId: number, @Body() body: updateDto) {
    console.log(body)
    const tools = await this.toolsService.update(toolsId, body)
    const { category_id, categories, ...new_tools } = tools
    const { id, name, description, vendor, website_url, ...format_tools } = new_tools
    return { id, name, description, vendor, website_url, categories: categories.name, ...format_tools }
  }
}
