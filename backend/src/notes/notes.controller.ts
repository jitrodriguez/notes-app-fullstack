import {
  Body, Controller, Delete, Get, Param, ParseIntPipe,
  Patch, Post, Query
} from '@nestjs/common';
import { NotesService } from './notes.service';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { ListNotesDto } from './dto/list-notes.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('notes')
@Controller('notes')
export class NotesController {
  constructor(private readonly service: NotesService) { }


  @Get('/categories')
  @ApiOperation({ summary: 'List all categories' })
  @ApiResponse({ status: 200, description: 'List of categories retrieved successfully.' })
  listCategories() {
    return this.service.listCategories();
  }

  @Post('/categories')
  @ApiOperation({ summary: 'Create a new category' })
  @ApiResponse({ status: 201, description: 'Category created successfully.' })
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.service.createCategory(dto.name);
  }

  @Delete(':id/categories/:categoryId')
  @ApiOperation({ summary: 'Remove a category from a note' })
  @ApiResponse({ status: 200, description: 'Category removed from note successfully.' })
  removeCategory(
    @Param('id', ParseIntPipe) id: number,
    @Param('categoryId', ParseIntPipe) categoryId: number,
  ) {
    return this.service.removeCategory(id, categoryId);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new note' })
  @ApiResponse({ status: 201, description: 'Note created successfully.' })
  create(@Body() dto: CreateNoteDto) {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List notes with optional filters' })
  @ApiResponse({ status: 200, description: 'List of notes retrieved successfully.' })
  list(@Query() query: ListNotesDto) {
    return this.service.list(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a note by ID' })
  @ApiResponse({ status: 200, description: 'Note retrieved successfully.' })
  get(@Param('id', ParseIntPipe) id: number) {
    return this.service.get(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a note by ID' })
  @ApiResponse({ status: 200, description: 'Note updated successfully.' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateNoteDto) {
    return this.service.update(id, dto);
  }

  @Post(':id/categories')
  @ApiOperation({ summary: 'Add categories to a note' })
  @ApiResponse({ status: 200, description: 'Categories added to note successfully.' })
  addCategories(
    @Param('id', ParseIntPipe) id: number,
    @Body('categoryIds') categoryIds: number[],
  ) {
    return this.service.addCategories(id, categoryIds);
  }

  @Patch(':id/archive')
  @ApiOperation({ summary: 'Archive a note by ID' })
  @ApiResponse({ status: 200, description: 'Note archived successfully.' })
  archive(@Param('id', ParseIntPipe) id: number) {
    return this.service.archive(id);
  }

  @Patch(':id/unarchive')
  @ApiOperation({ summary: 'Unarchive a note by ID' })
  @ApiResponse({ status: 200, description: 'Note unarchived successfully.' })
  unarchive(@Param('id', ParseIntPipe) id: number) {
    return this.service.unarchive(id);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a note by ID' })
  @ApiResponse({ status: 200, description: 'Note deleted successfully.' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
