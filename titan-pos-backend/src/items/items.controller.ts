import {
    Controller, Get, Post, Body, Param, Patch, Delete,
    Query, UseGuards, UseInterceptors, UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import {
    ItemsService, CreateItemDto, UpdateItemDto, UpdateStoreItemDto,
} from './items.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiQuery, ApiConsumes } from '@nestjs/swagger';

const imageStorage = diskStorage({
    destination: join(process.cwd(), 'uploads', 'items'),
    filename: (_, file, cb) =>
        cb(null, `${Date.now()}${extname(file.originalname)}`),
});

@ApiTags('Items')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('items')
export class ItemsController {
    constructor(private service: ItemsService) { }

    @Post()
    create(@Body() dto: CreateItemDto) { return this.service.create(dto); }

    @Get()
    @ApiQuery({ name: 'categoryId', required: false })
    @ApiQuery({ name: 'includeInactive', required: false })
    findAll(
        @Query('categoryId') categoryId?: string,
        @Query('includeInactive') includeInactive?: string,
    ) { return this.service.findAll(categoryId, includeInactive === 'true'); }

    @Get(':id')
    findOne(@Param('id') id: string) { return this.service.findOne(id); }

    @Patch(':id')
    update(@Param('id') id: string, @Body() dto: UpdateItemDto) {
        return this.service.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) { return this.service.remove(id); }

    /** Upload / reemplazar imagen del artículo */
    @Patch(':id/image')
    @ApiConsumes('multipart/form-data')
    @UseInterceptors(FileInterceptor('file', { storage: imageStorage }))
    updateImage(@Param('id') id: string, @UploadedFile() file: Express.Multer.File) {
        const imageUrl = `/uploads/items/${file.filename}`;
        return this.service.updateImage(id, imageUrl);
    }

    /** Precio calculado del compuesto */
    @Get(':id/composite-price')
    getCompositePrice(@Param('id') id: string) {
        return this.service.getCompositePrice(id);
    }

    @Get('store/:storeId')
    getStoreItems(@Param('storeId') storeId: string) {
        return this.service.getStoreItems(storeId);
    }

    @Patch('store/:storeId/item/:itemId')
    updateStoreItem(
        @Param('storeId') storeId: string,
        @Param('itemId') itemId: string,
        @Query('variantId') variantId: string,
        @Body() dto: UpdateStoreItemDto,
    ) { return this.service.updateStoreItem(storeId, itemId, variantId, dto); }
}
