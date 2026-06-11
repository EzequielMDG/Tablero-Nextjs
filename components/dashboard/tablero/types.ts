export type Situacion = 'REGULAR' | 'IRREGULAR' | 'INTERVENIDA' | 'EN TRAMITE'

export interface EntidadRow {
  entidad: string
  localidad: string
  situacion: Situacion
}

export interface LocalidadStats {
  loc: string
  r: number
  i: number
  v: number
  t: number
  total: number
}

export const SITUACIONES: Situacion[] = ['IRREGULAR', 'INTERVENIDA', 'EN TRAMITE', 'REGULAR']

export const COLORS: Record<Situacion, string> = {
  REGULAR:      '#2D7A3A',
  IRREGULAR:    '#C0392B',
  INTERVENIDA:  '#5B3FA8',
  'EN TRAMITE': '#1B5FA8',
}

export const LABELS: Record<Situacion, string> = {
  REGULAR:      'Regular',
  IRREGULAR:    'Irregular',
  INTERVENIDA:  'Intervenida',
  'EN TRAMITE': 'En trámite',
}

export function normalize(str: string): string {
  return str
    .trim()
    .toUpperCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace('EN TRAMITE', 'EN TRAMITE')
}

export function isSituacion(s: string): s is Situacion {
  return ['REGULAR', 'IRREGULAR', 'INTERVENIDA', 'EN TRAMITE'].includes(s)
}
