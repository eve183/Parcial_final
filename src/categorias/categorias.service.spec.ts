import { NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Categoria } from './entities/categoria.entity';
import { CategoriasService } from './categorias.service';

jest.mock('@nestjs/typeorm', () => ({
  InjectRepository: () => () => undefined,
}));

describe('CategoriasService.updateEstado', () => {
  let service: CategoriasService;
  let repository: jest.Mocked<Pick<Repository<Categoria>, 'findOne' | 'save'>>;

  beforeEach(() => {
    repository = {
      findOne: jest.fn(),
      save: jest.fn(),
    };
    service = new CategoriasService(repository as Repository<Categoria>);
  });

  it.each([false, true])(
    'updates activo to %s without changing the other fields',
    async (activo) => {
      const categoria = {
        id: 1,
        nombre: 'Bebidas',
        descripcion: 'Bebidas frías',
        activo: true,
      } as Categoria;
      repository.findOne.mockResolvedValue(categoria);
      repository.save.mockImplementation(async (value) => value as Categoria);

      const result = await service.updateEstado(1, { activo });

      expect(repository.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
        relations: { productos: true },
      });
      expect(repository.save).toHaveBeenCalledWith({
        ...categoria,
        activo,
      });
      expect(result).toMatchObject({
        nombre: 'Bebidas',
        descripcion: 'Bebidas frías',
        activo,
      });
    },
  );

  it('preserves the existing 404 behavior when the category does not exist', async () => {
    repository.findOne.mockResolvedValue(null);

    await expect(service.updateEstado(999, { activo: false })).rejects.toThrow(
      NotFoundException,
    );
    expect(repository.save).not.toHaveBeenCalled();
  });
});
