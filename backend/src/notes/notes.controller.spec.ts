import { Test, TestingModule } from '@nestjs/testing';
import { NotesController } from './notes.controller';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { ListNotesDto } from './dto/list-notes.dto';

describe('NotesController (unit)', () => {
  let controller: NotesController;
  let service: jest.Mocked<NotesService>;

  beforeEach(async () => {
    const serviceMock: Partial<jest.Mocked<NotesService>> = {
      create: jest.fn(),
      list: jest.fn(),
      get: jest.fn(),
      update: jest.fn(),
      archive: jest.fn(),
      unarchive: jest.fn(),
      remove: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotesController],
      providers: [{ provide: NotesService, useValue: serviceMock }],
    }).compile();

    controller = module.get<NotesController>(NotesController);
    service = module.get(NotesService) as jest.Mocked<NotesService>;
  });

  it('should call service.create with dto', async () => {
    const dto: CreateNoteDto = { title: 'Hello', content: 'World' } as any;
    service.create.mockResolvedValue({ id: 1, ...dto } as any);

    const result = await controller.create(dto);

    expect(service.create).toHaveBeenCalledWith(dto);
    expect(result).toEqual({ id: 1, ...dto });
  });

  it('should call service.list with parsed query', async () => {
    const query: ListNotesDto = { archived: true } as any;
    service.list.mockResolvedValue([]);

    const result = await controller.list(query);

    expect(service.list).toHaveBeenCalledWith({ archived: true });
    expect(result).toEqual([]);
  });

  it('should call service.get with id', async () => {
    service.get.mockResolvedValue({ id: 5 } as any);

    const result = await controller.get(5);

    expect(service.get).toHaveBeenCalledWith(5);
    expect(result).toEqual({ id: 5 });
  });

  it('should call service.update with id and dto', async () => {
    const dto: UpdateNoteDto = { title: 'New' } as any;
    service.update.mockResolvedValue({ id: 2, title: 'New' } as any);

    const result = await controller.update(2, dto);

    expect(service.update).toHaveBeenCalledWith(2, dto);
    expect(result).toEqual({ id: 2, title: 'New' });
  });

  it('should call service.archive with id', async () => {
    service.archive.mockResolvedValue({ id: 3, archived: true } as any);

    const result = await controller.archive(3);

    expect(service.archive).toHaveBeenCalledWith(3);
    expect(result).toEqual({ id: 3, archived: true });
  });

  it('should call service.unarchive with id', async () => {
    service.unarchive.mockResolvedValue({ id: 3, archived: false } as any);

    const result = await controller.unarchive(3);

    expect(service.unarchive).toHaveBeenCalledWith(3);
    expect(result).toEqual({ id: 3, archived: false });
  });

  it('should call service.remove with id', async () => {
    service.remove.mockResolvedValue({ id: 9 } as any);

    const result = await controller.remove(9);

    expect(service.remove).toHaveBeenCalledWith(9);
    expect(result).toEqual({ id: 9 });
  });
});
