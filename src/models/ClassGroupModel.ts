import type { ClassGroupRecord } from '@/types'

export interface ClassGroupProps {
  id: string
  name: string
  code: string
  description?: string | null
  userCount?: number
}

export class ClassGroupModel {
  public readonly id: string
  public readonly name: string
  public readonly code: string
  public readonly description: string | null
  public readonly userCount?: number

  constructor(props: ClassGroupProps) {
    this.id = props.id
    this.name = props.name.trim()
    this.code = props.code.trim().toUpperCase()
    this.description = props.description?.trim() || null
    this.userCount = props.userCount
  }

  public toDTO(): ClassGroupRecord {
    return {
      id: this.id,
      name: this.name,
      code: this.code,
      description: this.description,
      ...(this.userCount !== undefined ? { userCount: this.userCount } : {}),
    }
  }
}
