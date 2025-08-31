import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { NotesRepository } from './notes.repository';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { ListNotesDto } from './dto/list-notes.dto';

@Injectable()
export class NotesService {
    constructor(private readonly repo: NotesRepository) { }

    async create(dto: CreateNoteDto) {
        return this.repo.create({
            title: dto.title.trim(),
            content: dto.content.trim(),
        });
    }

    async list(query: ListNotesDto) {
        return this.repo.findMany({
            archived: query.archived
        });
    }

    async get(id: number) {
        const note = await this.repo.findById(id);
        if (!note) throw new NotFoundException('Note not found');
        return note;
    }

    async update(id: number, dto: UpdateNoteDto) {
        await this.ensureExists(id);
        const data: any = {};
        if (dto.title !== undefined) data.title = dto.title.trim();
        if (dto.content !== undefined) data.content = dto.content.trim();
        if (!Object.keys(data).length) throw new BadRequestException('No fields to update');
        return this.repo.update(id, data);
    }

    async archive(id: number) {
        await this.ensureExists(id);
        return this.repo.archive(id);
    }

    async unarchive(id: number) {
        await this.ensureExists(id);
        return this.repo.unarchive(id);
    }

    async remove(id: number) {
        await this.ensureExists(id);
        return this.repo.delete(id);
    }

    private async ensureExists(id: number) {
        const note = await this.repo.findById(id);
        if (!note) throw new NotFoundException('Note not found');
    }
}
