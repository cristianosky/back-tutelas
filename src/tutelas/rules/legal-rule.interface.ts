import { Tutela } from '../tutela.entity';

export interface LegalRule {
  applies(tutela: Tutela): boolean;
  apply(tutela: Tutela): void;
}
