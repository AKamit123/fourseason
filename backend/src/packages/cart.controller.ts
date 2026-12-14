import { Controller, Get, Post, Delete, Body, Param, Query, Headers } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PackagesService } from './packages.service';

@Controller('cart')
export class CartController {
  constructor(
    private packagesService: PackagesService,
    private jwtService: JwtService,
  ) {}

  private extractUserId(authHeader?: string): string | undefined {
    if (!authHeader || !authHeader.startsWith('Bearer ')) return undefined;
    try {
      const token = authHeader.slice(7).trim();
      const decoded: any = this.jwtService.verify(token);
      return decoded?.sub || decoded?.userId || undefined;
    } catch {
      return undefined;
    }
  }

  @Get()
  getCart(@Headers('authorization') auth?: string, @Query('sessionId') sessionId?: string) {
    const userId = this.extractUserId(auth);
    return this.packagesService.getCart(userId, sessionId);
  }

  @Post()
  addToCart(@Headers('authorization') auth: string | undefined, @Body() body: any) {
    const userId = this.extractUserId(auth);
    return this.packagesService.addToCart({ ...body, userId });
  }

  @Delete('clear')
  clearCart(@Headers('authorization') auth?: string, @Query('sessionId') sessionId?: string) {
    const userId = this.extractUserId(auth);
    return this.packagesService.clearCart(userId, sessionId);
  }

  @Delete(':id')
  removeCartItem(@Param('id') id: string) {
    return this.packagesService.removeCartItem(id);
  }
}
