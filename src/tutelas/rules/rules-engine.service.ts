import { Injectable } from '@nestjs/common';
import { LegalRule } from './legal-rule.interface';
import { SaludRule } from './salud.rule';
import { Tutela } from '../tutela.entity';

@Injectable()
export class RulesEngineService {
  private rules: LegalRule[] = [
    new SaludRule(),
  ];

  applyRules(tutela: Tutela): void {
    for (const rule of this.rules) {
      if (rule.applies(tutela)) {
        rule.apply(tutela);
      }
    }
  }
}
