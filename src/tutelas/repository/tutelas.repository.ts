// tutelas.repository.ts
import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/db/database.service';
import { CreateTutelaDto } from '../dto/create-tutela.dto';

@Injectable()
export class TutelasRepository {
  constructor(private readonly db: DatabaseService) {}

  async create(dto: CreateTutelaDto) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const [tutela] = await this.db.sql`
    INSERT INTO tutelas (
        "derechoFundamental",
        "entidadAccionada",
        hechos,
        pretensiones
    )
    VALUES (
        ${dto.derechoFundamental},
        ${dto.entidadAccionada},
        ${JSON.stringify(dto.hechos)},
        ${JSON.stringify(dto.pretensiones)}
    )
    RETURNING *;
    `;

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return tutela;
  }

  async findById(id: string) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
    const result = await this.db['sql']`
      SELECT * FROM tutelas WHERE id = ${id};
    `;

    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-member-access
    return result[0];
  }
}
