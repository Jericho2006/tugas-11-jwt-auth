import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { DatasetsService } from './datasets.service.js';

@Controller('datasets')
@UseGuards(JwtAuthGuard)
export class DatasetsController {
  constructor(private datasetsService: DatasetsService) {}

  @Post()
  create(@Body('title') title: string, @Req() req: any) {
    return this.datasetsService.create(title, req.user.userId);
  }

  @UseGuards(RolesGuard)
  @Roles('admin')
  @Get('admin/all')
  findAllAdmin() {
    return this.datasetsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Req() req: any) {
    return this.datasetsService.findOneByOwner(id, req.user.userId);
  }
}