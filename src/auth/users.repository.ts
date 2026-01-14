// auth/users.repository.ts
import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/db/database.service';

@Injectable()
export class UsersRepository {
  constructor(private readonly db: DatabaseService) {}

  findByEmail(email: string) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    return this.db.sql`
      SELECT * FROM users WHERE email = ${email} LIMIT 1;
    `;
  }

  create(email: string, password: string) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    return this.db.sql`
      INSERT INTO users (email, password)
      VALUES (${email}, ${password})
      RETURNING id, email;
    `;
  }
}
