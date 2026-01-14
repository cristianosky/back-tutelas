import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TutelasModule } from './tutelas/tutelas.module';
import { DocumentsModule } from './documents/documents.module';
import { AuthModule } from './auth/auth.module';
import { DbModule } from './db/db.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }), 
    TutelasModule, 
    DocumentsModule, AuthModule, DbModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
