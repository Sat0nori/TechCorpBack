import { Type } from "class-transformer"
import { IsNumber, IsOptional, IsString, IsUrl, MaxLength, Min } from "class-validator"

export class updateDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  name?: string

  @IsString()
  @IsOptional()
  description?: string

  @IsString()
  @IsOptional()
  @MaxLength(100)
  vendor?: string

  @IsUrl()
  @IsOptional()
  website_url?: string

  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  category_id?: number

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsOptional()
  @Min(0)
  monthly_cost?: number

  @IsString()
  @IsOptional()
  owner_department?: "Engineering" | "Sales" | "Marketing" | "HR" | "Finance" | "Operations" | "Design"

  @IsString()
  @IsOptional()
  status?: "active" | "deprecated" | "trial"
}
