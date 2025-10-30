import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductsV2Service } from './products.service';
import { CreateProductV2Dto } from './dto/create-product.dto';
import { UpdateProductV2Dto } from './dto/update-product.dto';
import { ApiTags } from '@nestjs/swagger';
import { PaginationDto } from '../../common/dto/pagination.dto';

@ApiTags('Products v2')
@Controller('v2/products')
export class ProductsV2Controller {
  constructor(private readonly productsService: ProductsV2Service) {}

  @Post()
  create(@Body() createProductDto: CreateProductV2Dto) {
    return this.productsService.create(createProductDto);
  }

  @Get()
  findAll(@Query() paginationDto: PaginationDto) {
    return this.productsService.findAll(paginationDto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.productsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductV2Dto) {
    return this.productsService.update(+id, updateProductDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.productsService.remove(+id);
  }
}
