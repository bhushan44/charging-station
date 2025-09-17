import {
  IsEmail,
  IsOptional,
  IsString,
  IsBoolean,
  IsUUID,
  IsDateString,
  IsArray,
  IsNumber,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiPropertyOptional({ description: 'Unique user code' })
  @IsOptional()
  @IsString()
  code?: string;

  @ApiPropertyOptional({ description: 'Auth reference UUID' })
  @IsOptional()
  @IsUUID()
  auth_ref_id?: string;

  @ApiProperty({ description: 'User email address' })
  @IsEmail()
  email!: string;

  @ApiPropertyOptional({ description: 'User name (unique)' })
  @IsOptional()
  @IsString()
  user_name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  first_name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  last_name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  gender?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  mobile_country_code?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  mobile?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  identification_number?: string;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  city_id?: number;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  state_id?: number;

  @ApiPropertyOptional({ type: Number })
  @IsOptional()
  @IsNumber()
  country_id?: number;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  postal_code?: string;

  @ApiPropertyOptional({ type: String, format: 'date-time' })
  @IsOptional()
  @IsDateString()
  date_of_birth?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  identification_type?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsBoolean()
  preferred_to_receive_notifications?: boolean;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  work_phone?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  occupation?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  address?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  full_name?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  profile_photo_last_updated_at?: string;

  @ApiPropertyOptional({ type: [Number] })
  @IsOptional()
  @IsArray()
  @IsNumber({}, { each: true })
  parent_user_ids?: number[];
}
