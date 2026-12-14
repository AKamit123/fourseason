import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PackagesService } from './packages.service';
import { PackagesController } from './packages.controller';
import { CartController } from './cart.controller';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'fourseasons_luxury_jwt_secret_key_2026_atelier',
    }),
  ],
  providers: [PackagesService],
  controllers: [PackagesController, CartController],
  exports: [PackagesService],
})
export class PackagesModule {}
