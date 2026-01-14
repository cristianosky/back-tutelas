import { Module } from '@nestjs/common';
import { TutelasController } from './tutelas.controller';
import { TutelasService } from './tutelas.service';
import { RulesEngineService } from './rules/rules-engine.service';
import { DocumentsModule } from 'src/documents/documents.module';
import { TutelasRepository } from './repository/tutelas.repository';
import { DbModule } from 'src/db/db.module';

@Module({
  imports: [
    DocumentsModule,
    DbModule
  ],
  controllers: [TutelasController],
  providers: [TutelasService, RulesEngineService, TutelasRepository]
})
export class TutelasModule {}
