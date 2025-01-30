import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class UpdatedUserDto {
  @IsString()
  @IsNotEmpty()
  username: string;

  @IsString()
  @IsOptional()
  dispalyName?: string;
}
