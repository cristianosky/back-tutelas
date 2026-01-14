export enum EstadoTutela {
  BORRADOR = 'BORRADOR',
  GENERADA = 'GENERADA',
}

export class Tutela {
  id: string;
  userId: string;

  derechoFundamental: string;
  entidadAccionada: string;

  hechos: string[];
  pretensiones: string[];

  argumentosJuridicos: string[];
  jurisprudencia: string[];

  estado: EstadoTutela;

  createdAt: Date;
}
