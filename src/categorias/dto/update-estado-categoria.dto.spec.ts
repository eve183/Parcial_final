import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateEstadoCategoriaDto } from './update-estado-categoria.dto';

describe('UpdateEstadoCategoriaDto', () => {
  it.each([true, false])('accepts the boolean value %s', async (activo) => {
    const dto = plainToInstance(
      UpdateEstadoCategoriaDto,
      { activo },
      { enableImplicitConversion: true },
    );

    await expect(validate(dto)).resolves.toHaveLength(0);
  });

  it.each(['false', 'true', 0, 1, null])(
    'rejects the non-boolean value %s',
    async (activo) => {
      const dto = plainToInstance(
        UpdateEstadoCategoriaDto,
        { activo },
        { enableImplicitConversion: true },
      );

      await expect(validate(dto)).resolves.toEqual(
        expect.arrayContaining([
          expect.objectContaining({ property: 'activo' }),
        ]),
      );
    },
  );

  it.each(['nombre', 'descripcion'])(
    'rejects attempts to include %s in the request',
    async (property) => {
      const pipe = new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        transformOptions: { enableImplicitConversion: true },
      });

      await expect(
        pipe.transform(
          { activo: false, [property]: 'No debe actualizarse' },
          { type: 'body', metatype: UpdateEstadoCategoriaDto },
        ),
      ).rejects.toBeInstanceOf(BadRequestException);
    },
  );
});
