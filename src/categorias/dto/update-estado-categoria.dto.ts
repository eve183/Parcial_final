import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class UpdateEstadoCategoriaDto {
  @ApiProperty({
    description: 'Estado de activación de la categoría',
    example: false,
  })
  // The global ValidationPipe enables implicit conversion, so inspect the raw input type.
  @Transform(({ value, obj, key }) =>
    typeof obj[key] === 'boolean' ? value : null,
  )
  @IsBoolean()
  activo: boolean;
}
