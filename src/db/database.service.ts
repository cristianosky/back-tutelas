// database.service.ts
import { neon } from '@neondatabase/serverless';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class DatabaseService implements OnModuleInit {
    readonly sql;

    constructor(private configService: ConfigService) {
        const databaseUrl = process.env.DATABASE_URL || this.configService.get<string>('DATABASE_URL');
        if(!databaseUrl) {
            throw new Error('DATABASE_URL is not defined');
        }
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
        this.sql = neon(databaseUrl);
        console.log('Database connected');
    }

    async onModuleInit() {
        try {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
            const result = await this.sql`SELECT 1 as ok`;
            console.log('✅ Neon DB OK:', result);
            // this.createTutelasTable();
        } catch (error) {
            console.error('❌ Neon DB ERROR:', error);
        }
    }

    async createTutelasTable() {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call
        await this.sql`
            CREATE TABLE IF NOT EXISTS tutelas (
            id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
            accionante TEXT NOT NULL,
            accionado TEXT NOT NULL,
            derecho_vulnerado TEXT NOT NULL,
            pdf_path TEXT,
            created_at TIMESTAMP DEFAULT now()
            );
        `;
        }

}