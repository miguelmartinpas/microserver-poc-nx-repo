import { Module } from '@nestjs/common';
import { UsersModule } from '../v1/users/users.module';
import { PermissionsModule } from '../v1/permissions/permissions.module';

@Module({
  imports: [UsersModule, PermissionsModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
