  export interface PetsFilter {
    name?: string | undefined
    description?: string | undefined
    age?: string | undefined
    size?: string | undefined
    energy_level?: string | undefined
    idepence_level?: string | undefined
    enviroment?: string | undefined
    created_at?: Date | undefined
    city: string
    orgs: string[]
  }