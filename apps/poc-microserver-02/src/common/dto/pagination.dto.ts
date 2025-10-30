import { Type } from "class-transformer";
import { IsNumber, IsOptional, IsPositive, Min } from "class-validator";

export class PaginationDto {
    @IsNumber()
    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    page?: number = 0;

    @IsNumber()
    @IsPositive()
    @IsOptional()
    @Type(() => Number)
    itemsPerPage?: number = 10;
}
