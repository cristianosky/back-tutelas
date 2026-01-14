import { Injectable } from '@nestjs/common';
import { Tutela, EstadoTutela } from './tutela.entity';
import { CreateTutelaDto } from './dto/create-tutela.dto';
import { randomUUID } from 'crypto';
import { RulesEngineService } from './rules/rules-engine.service';
import { DocumentsService } from 'src/documents/documents.service';
import { TutelasRepository } from './repository/tutelas.repository';

@Injectable()
export class TutelasService {
    private tutelas: Tutela[] = [];

    constructor(
        private readonly rulesEngine: RulesEngineService, 
        private readonly documentsService: DocumentsService,
        private readonly tutelasRepo: TutelasRepository
    ) {}
        

    create(dto: CreateTutelaDto, userId = 'anonimo'): Tutela {
        const tutela: Tutela = {
            id: randomUUID(),
            userId,
            derechoFundamental: dto.derechoFundamental,
            entidadAccionada: dto.entidadAccionada,
            hechos: dto.hechos,
            pretensiones: dto.pretensiones,
            argumentosJuridicos: [],
            jurisprudencia: [],
            estado: EstadoTutela.BORRADOR,
            createdAt: new Date(),
        };

        this.rulesEngine.applyRules(tutela);
        void this.save(tutela);
        return tutela;
    }

    findAll(): Tutela[] {
        return this.tutelas;
    }

    async generatePdf(id: string): Promise<Buffer> {
        const tutela = this.tutelas.find(t => t.id === id);
        if (!tutela) {
            throw new Error('Tutela no encontrada');
        }

        return this.documentsService.generateTutelaPdf(tutela);
    }

    async save(dto: CreateTutelaDto) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call
        return this.tutelasRepo.create(dto);
    }

    async findOne(id: string) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return
        return this.tutelasRepo.findById(id);
    }

}
