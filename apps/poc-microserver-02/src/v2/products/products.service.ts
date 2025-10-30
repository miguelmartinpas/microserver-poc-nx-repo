import { Injectable, Logger, NotFoundException, OnModuleInit } from '@nestjs/common';
import { CreateProductV2Dto } from './dto/create-product.dto';
import { UpdateProductV2Dto } from './dto/update-product.dto';
import { PrismaClient } from '@prisma/client';
import { PaginationDto } from '../../common/dto/pagination.dto';

@Injectable()
export class ProductsV2Service extends PrismaClient implements OnModuleInit {
  
  private readonly logger = new Logger('ProductsService');

  onModuleInit() {
    this.$connect();
    this.logger.log('Database connected');
  }

  create(createProductDto: CreateProductV2Dto) {
    return this.product.create({ data: createProductDto})
  }

  async findAll(paginationDto: PaginationDto) {
    const { page = 0, itemsPerPage = 10 } = paginationDto || {};

    const totalItems = await this.product.count() ;
    const lastPage = Math.ceil(totalItems/itemsPerPage);

    return {
      data: await this.product.findMany({
        skip: (page-1) * itemsPerPage,
        take: itemsPerPage
      }),
      metadata: {
        page: page,
        itemsPerPage,
        totalItems,
        firstPage: 1,
        lastPage
      }
    }
  }

  findOne(id: number) {
    const product = this.product.findFirst({ where: { id } });

    if (!product) {
      throw new NotFoundException(`Product with id ${id} not found`);
    }

    return product;
  }

  update(id: number, updateProductDto: UpdateProductV2Dto) {
    return { msg: `This action updates a #${id} product`};
  }

  remove(id: number) {
    const product = this.findOne(id);

    return product;
  }
}
