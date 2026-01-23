import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl, MaxLength, Min } from "class-validator"

export class createDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string

  @IsString()
  @IsNotEmpty()
  description: string

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  vendor: string

  @IsUrl()
  @IsOptional()
  website_url: string

  @IsNumber()
  @IsNotEmpty()
  category_id: number

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsNotEmpty()
  @Min(0)
  monthly_cost: number

  @IsString()
  @IsNotEmpty()
  owner_department: "Engineering" | "Sales" | "Marketing" | "HR" | "Finance" | "Operations" | "Design"
}
