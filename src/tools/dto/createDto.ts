import { ApiProperty } from "@nestjs/swagger"
import { IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl, MaxLength, Min } from "class-validator"

export class createDto {
  @ApiProperty({
    description: "Tool name",
    maxLength: 100,
    example: "Slack",
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string

  @ApiProperty({
    description: "Tool description",
    example: "Team messaging platform",
  })
  @IsString()
  @IsNotEmpty()
  description: string

  @ApiProperty({
    description: "Vendor name",
    maxLength: 100,
    example: "Slack Technologies",
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  vendor: string

  @ApiProperty({
    description: "Official website URL",
    example: "https://slack.com",
  })
  @IsUrl()
  @IsOptional()
  website_url: string

  @ApiProperty({
    description: "Category ID",
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  category_id: number

  @ApiProperty({
    description: "Monthly cost",
    minimum: 0,
    example: 8.5,
  })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsNotEmpty()
  @Min(0)
  monthly_cost: number

  @ApiProperty({
    description: "Owner department",
    example: "Engineering",
  })
  @IsString()
  @IsNotEmpty()
  owner_department: "Engineering" | "Sales" | "Marketing" | "HR" | "Finance" | "Operations" | "Design"
}
