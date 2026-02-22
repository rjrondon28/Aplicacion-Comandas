import { Controller, Get, Post, Body, Param, Patch, Delete, Query, UseGuards } from '@nestjs/common';
import { ItemsService } from './items.service';
import { CreateItemDto, UpdateItemDto, UpdateStoreItemDto } from './dto/item.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiQuery } from '@nestjs/swagger';

@ApiTags('Items')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('items')
export class ItemsController {
    constructor(private service: ItemsService) { }

    @Post() create(@Body() dto: CreateItemDto) { return this.service.create(dto); }

    @Get()
    @ApiQuery({ name: 'categoryId', required: false })
    findAll(@Query('categoryId') categoryId?: string) { return this.service.findAll(categoryId); }

    @Get(':id') findOne(@Param('id') id: string) { return this.service.findOne(id); }
    @Patch(':id') update(@Param('id') id: string, @Body() dto: UpdateItemDto) { return this.service.update(id, dto); }
    @Delete(':id') remove(@Param('id') id: string) { return this.service.remove(id); }

    @Get('store/:storeId') getStoreItems(@Param('storeId') storeId: string) { return this.service.getStoreItems(storeId); }

    @Patch('store/:storeId/item/:itemId')
    updateStoreItem(
        @Param('storeId') storeId: string,
        @Param('itemId') itemId: string,
        @Query('variantId') variantId: string,
        @Body() dto: UpdateStoreItemDto,
    ) {
        return this.service.updateStoreItem(storeId, itemId, variantId, dto);
    }
}
