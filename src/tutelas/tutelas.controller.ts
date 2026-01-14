import { Body, Controller, Get, Param, Post, Res } from '@nestjs/common';
import { TutelasService } from './tutelas.service';
import { CreateTutelaDto } from './dto/create-tutela.dto';
import type { Response } from 'express';

@Controller('tutelas')
export class TutelasController {
  constructor(private readonly tutelasService: TutelasService) {}

  @Post()
  create(@Body() dto: CreateTutelaDto) {
    return this.tutelasService.create(dto);
  }

  @Get()
  findAll() {
    return this.tutelasService.findAll();
  }

  @Get('pdf/:id')
    async downloadPdf(@Param('id') id: string, @Res() res: Response) {
        const pdf = await this.tutelasService.generatePdf(id);

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename=tutela.pdf',
        });

        res.send(pdf);
    }
}
