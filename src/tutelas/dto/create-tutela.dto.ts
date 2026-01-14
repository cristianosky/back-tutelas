import { IsArray, IsNotEmpty, IsString, ArrayMinSize } from 'class-validator';

export class CreateTutelaDto {
  @IsString()
  @IsNotEmpty()
  derechoFundamental: string;

  @IsString()
  @IsNotEmpty()
  entidadAccionada: string;

  @IsArray()
  @ArrayMinSize(1)
  hechos: string[];

  @IsArray()
  @ArrayMinSize(1)
  pretensiones: string[];
}
