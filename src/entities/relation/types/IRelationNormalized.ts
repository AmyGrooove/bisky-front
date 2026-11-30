import type { IRelation } from './IRelation'

interface IRelationNormalized extends Pick<IRelation, 'key' | 'group'> {
  roleId: string
  name: string | null
  description: string | null
}

export type { IRelationNormalized }
