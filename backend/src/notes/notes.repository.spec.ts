import { NotesRepository } from './notes.repository';

describe('NotesRepository (unit)', () => {
  let prisma: any;
  let repo: NotesRepository;

  beforeEach(() => {
    prisma = {
      note: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };
    repo = new NotesRepository(prisma);
  });

  describe('create', () => {
    it('should call prisma.note.create with provided data', async () => {
      const data = { title: 'Hello', content: 'World' };
      prisma.note.create.mockResolvedValue({ id: 1, ...data });

      const result = await repo.create(data as any);

      expect(prisma.note.create).toHaveBeenCalledWith({
        data,
        include: { categories: { include: { category: true } } }
      });
      expect(result).toEqual({ id: 1, ...data });
    });
  });

  describe('findMany', () => {
    it('should query with empty where when archived is undefined', async () => {
      prisma.note.findMany.mockResolvedValue([]);

      await repo.findMany({});

      expect(prisma.note.findMany).toHaveBeenCalledWith({
        where: {},
        orderBy: { updatedAt: 'desc' },
        include: { categories: { include: { category: true } } }
      });
    });

    it('should filter archived=true', async () => {
      prisma.note.findMany.mockResolvedValue([]);

      await repo.findMany({ archived: true });

      expect(prisma.note.findMany).toHaveBeenCalledWith({
        where: { archived: true },
        orderBy: { updatedAt: 'desc' },
        include: { categories: { include: { category: true } } }
      });
    });

    it('should filter archived=false', async () => {
      prisma.note.findMany.mockResolvedValue([]);

      await repo.findMany({ archived: false });

      expect(prisma.note.findMany).toHaveBeenCalledWith({
        where: { archived: false },
        orderBy: { updatedAt: 'desc' },
        include: { categories: { include: { category: true } } }
      });
    });
  });

  describe('findById', () => {
    it('should call prisma.note.findUnique with id', async () => {
      prisma.note.findUnique.mockResolvedValue({ id: 1 });

      const result = await repo.findById(1);

      expect(prisma.note.findUnique).toHaveBeenCalledWith({
        where: { id: 1 },
        include: { categories: { include: { category: true } } }
      });
      expect(result).toEqual({ id: 1 });
    });
  });

  describe('update', () => {
    it('should call prisma.note.update with id and data', async () => {
      prisma.note.update.mockResolvedValue({ id: 1, title: 'New' });

      const result = await repo.update(1, { title: 'New' });

      expect(prisma.note.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { title: 'New' },
        include: { categories: { include: { category: true } } }
      });
      expect(result).toEqual({ id: 1, title: 'New' });
    });
  });

  describe('delete', () => {
    it('should call prisma.note.delete with id', async () => {
      prisma.note.delete.mockResolvedValue({ id: 1 });

      const result = await repo.delete(1);

      expect(prisma.note.delete).toHaveBeenCalledWith({ where: { id: 1 } });
      expect(result).toEqual({ id: 1 });
    });
  });

  describe('archive', () => {
    it('should set archived=true via update', async () => {
      prisma.note.update.mockResolvedValue({ id: 1, archived: true });

      const result = await repo.archive(1);

      expect(prisma.note.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { archived: true },
        include: { categories: { include: { category: true } } }
      });
      expect(result).toEqual({ id: 1, archived: true });
    });
  });

  describe('unarchive', () => {
    it('should set archived=false via update', async () => {
      prisma.note.update.mockResolvedValue({ id: 1, archived: false });

      const result = await repo.unarchive(1);

      expect(prisma.note.update).toHaveBeenCalledWith({
        where: { id: 1 },
        data: { archived: false },
        include: { categories: { include: { category: true } } }
      });
      expect(result).toMatchObject({ id: 1, archived: false });
    });
  });
});
