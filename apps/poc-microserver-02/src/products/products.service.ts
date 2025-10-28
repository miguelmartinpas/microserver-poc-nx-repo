import { Injectable } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  create(createProductDto: CreateProductDto) {
    return { msg: 'This action adds a new product' };
  }

  findAll() {
    return { msg: `This action returns all products`};
  }

  findOne(id: number) {
    return { msg: `This action returns a #${id} product`};
  }

  update(id: number, updateProductDto: UpdateProductDto) {
    return { msg: `This action updates a #${id} product`};
  }

  remove(id: number) {
    return { msg: `This action removes a #${id} product`};
  }
}
