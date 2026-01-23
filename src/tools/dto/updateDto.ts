import { ApiPropertyOptional } from "@nestjs/swagger"
import { Type } from "class-transformer"
import { IsNumber, IsOptional, IsString, IsUrl, MaxLength, Min } from "class-validator"

export class updateDto {
  @ApiPropertyOptional({
    description: "Tool name",
    maxLength: 100,
    example: "Slack",
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  name?: string

  @ApiPropertyOptional({
    description: "Tool description",
    example: "Team collaboration and messaging tool",
  })
  @IsString()
  @IsOptional()
  description?: string

  @ApiPropertyOptional({
    description: "Vendor name",
    maxLength: 100,
    example: "Slack Technologies",
  })
  @IsString()
  @IsOptional()
  @MaxLength(100)
  vendor?: string

  @ApiPropertyOptional({
    description: "Official website URL",
    example: "https://slack.com",
  })
  @IsUrl()
  @IsOptional()
  website_url?: string

  @ApiPropertyOptional({
    description: "Category ID (must exist)",
    example: 2,
  })
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  category_id?: number

  @ApiPropertyOptional({
    description: "Monthly cost (>= 0, max 2 decimals)",
    minimum: 0,
    example: 12.5,
  })
  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsOptional()
  @Min(0)
  monthly_cost?: number

  @ApiPropertyOptional({
    description: "Owner department",
    example: "Engineering",
  })
  @IsString()
  @IsOptional()
  owner_department?: "Engineering" | "Sales" | "Marketing" | "HR" | "Finance" | "Operations" | "Design"

  @ApiPropertyOptional({
    description: "Tool status",
    example: "active",
  })
  @IsString()
  @IsOptional()
  status?: "active" | "deprecated" | "trial"
}
