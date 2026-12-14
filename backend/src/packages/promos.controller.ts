import { Controller, Get, Post, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { PackagesService } from './packages.service';

@Controller('promos')
export class PromosController {
  constructor(private packagesService: PackagesService) {}

  @Post('validate')
  validate(@Body() body: { code: string; amount: number }) {
    return this.packagesService.validatePromo(body?.code, body?.amount);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('Administrator', 'Inventory Manager')
  @Get()
  getAll() {
    return this.packagesService.getAllPromos();
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('Administrator', 'Inventory Manager')
  @Post()
  create(@Body() dto: any) {
    return this.packagesService.createPromo(dto);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('Administrator', 'Inventory Manager')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.packagesService.deletePromo(id);
  }
}
