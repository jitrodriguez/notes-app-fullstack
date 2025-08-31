import { BadRequestException, NotFoundException } from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';

describe('NotesService', () => {
  let repo: any;
  let svc: NotesService;

  beforeEach(() => {
    repo = {
      create: jest.fn(),
      findMany: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      archive: jest.fn(),
      unarchive: jest.fn(),
      delete: jest.fn(),
    };
    svc = new NotesService(repo);
  });

  describe('create', () => {
    it('should trim title and content before saving', async () => {
      const dto: CreateNoteDto = { title: '  Hello  ', content: '  World  ' };
      repo.create.mockResolvedValue({ id: 1, ...dto });

      await svc.create(dto);

      expect(repo.create).toHaveBeenCalledWith({ title: 'Hello', content: 'World' });
    });
  });

  describe('list', () => {
    it('should call repo.findMany with archived flag', async () => {
      repo.findMany.mockResolvedValue([]);
      await svc.list({ archived: true });
      expect(repo.findMany).toHaveBeenCalledWith({ archived: true });
    });
  });

  describe('get', () => {
    it('should return note if found', async () => {
      repo.findById.mockResolvedValue({ id: 1 });
      const result = await svc.get(1);
      expect(result).toEqual({ id: 1 });
    });

    it('should throw NotFoundException if note does not exist', async () => {
      repo.findById.mockResolvedValue(null);
      await expect(svc.get(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should trim and update title and content', async () => {
      repo.findById.mockResolvedValue({ id: 1 });
      repo.update.mockResolvedValue({ id: 1, title: 'New', content: 'Content' });
      const dto: UpdateNoteDto = { title: '  New ', content: ' Content ' };

      await svc.update(1, dto);

      expect(repo.update).toHaveBeenCalledWith(1, { title: 'New', content: 'Content' });
    });

    it('should throw BadRequestException if no fields to update', async () => {
      repo.findById.mockResolvedValue({ id: 1 });
      const dto: UpdateNoteDto = {};
      await expect(svc.update(1, dto)).rejects.toThrow(BadRequestException);
    });
  });

  describe('archive', () => {
    it('should call repo.archive with same id', async () => {
      repo.findById.mockResolvedValue({ id: 1, archived: false });
      await svc.archive(1);
      expect(repo.archive).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundException if note does not exist', async () => {
      repo.findById.mockResolvedValue(null);
      await expect(svc.archive(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('unarchive', () => {
    it('should call repo.unarchive with same id', async () => {
      repo.findById.mockResolvedValue({ id: 1, archived: true });
      await svc.unarchive(1);
      expect(repo.unarchive).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundException if note does not exist', async () => {
      repo.findById.mockResolvedValue(null);
      await expect(svc.unarchive(1)).rejects.toThrow(NotFoundException);
    });
  });

  describe('remove', () => {
    it('should call repo.delete with same id', async () => {
      repo.findById.mockResolvedValue({ id: 1 });
      await svc.remove(1);
      expect(repo.delete).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundException if note does not exist', async () => {
      repo.findById.mockResolvedValue(null);
      await expect(svc.remove(1)).rejects.toThrow(NotFoundException);
    });
  });
});
