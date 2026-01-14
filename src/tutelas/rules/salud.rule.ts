import { LegalRule } from './legal-rule.interface';
import { Tutela } from '../tutela.entity';

export class SaludRule implements LegalRule {
  applies(tutela: Tutela): boolean {
    return tutela.derechoFundamental === 'SALUD';
  }

  apply(tutela: Tutela): void {
    tutela.argumentosJuridicos.push(
      'Se configura la vulneración del derecho fundamental a la salud, ' +
      'consagrado en el artículo 49 de la Constitución Política.'
    );

    tutela.jurisprudencia.push(
      'Sentencia T-760 de 2008 – Corte Constitucional'
    );
  }
}
