import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { PackagesService } from './packages.service';

@Controller('packages')
export class PackagesController {
  constructor(private packagesService: PackagesService) {}

  @Get()
  findAllPublic() {
    return this.packagesService.findAllPublic();
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('Administrator', 'Inventory Manager')
  @Get('all')
  findAllAdmin() {
    return this.packagesService.findAllAdmin();
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('Administrator', 'Inventory Manager')
  @Post()
  create(@Body() dto: any) {
    return this.packagesService.create(dto);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('Administrator', 'Inventory Manager')
  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.packagesService.update(id, dto);
  }

  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('Administrator', 'Inventory Manager')
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.packagesService.remove(id);
  }
}
