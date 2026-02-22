import { Controller, Get, Post, Body, Param, Patch, Delete, UseGuards } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Categories')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('categories')
export class CategoriesController {
    constructor(private service: CategoriesService) { }

    @Post() create(@Body() dto: CreateCategoryDto) { return this.service.create(dto); }
    @Get() findAll() { return this.service.findAll(); }
    @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
    @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateCategoryDto) { return this.service.update(id, dto); }
    @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }
}
