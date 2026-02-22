import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateCategoryDto, UpdateCategoryDto } from './dto/category.dto';

@Injectable()
export class CategoriesService {
    constructor(private prisma: PrismaService) { }

    create(dto: CreateCategoryDto) {
        return this.prisma.category.create({ data: dto });
    }

    findAll() {
        return this.prisma.category.findMany({
            where: { isActive: true, deletedAt: null },
            include: { _count: { select: { items: true } } },
            orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
        });
    }

    async findOne(id: string) {
        const cat = await this.prisma.category.findFirst({ where: { id, deletedAt: null } });
        if (!cat) throw new NotFoundException('Category not found');
        return cat;
    }

    async update(id: string, dto: UpdateCategoryDto) {
        await this.findOne(id);
        return this.prisma.category.update({ where: { id }, data: dto });
    }

    async remove(id: string) {
        await this.findOne(id);
        return this.prisma.category.update({ where: { id }, data: { deletedAt: new Date() } });
    }
}
