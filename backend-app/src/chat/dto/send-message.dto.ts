import { IsNumber, IsOptional, IsString } from 'class-validator'

export class SendMessageDto {
  @IsString()
  message!: string

  @IsOptional()
  @IsNumber()
  userId?: number
}