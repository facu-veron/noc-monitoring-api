Datasource
Idea central

Un Datasource es una implementación concreta de acceso a datos.

Representa el mecanismo técnico de comunicación con:

Base de datos

API externa

File system

Redis

Servicio externo

Es infraestructura pura.

Responsabilidad

Ejecutar queries

Hacer requests HTTP

Leer/escribir archivos

Traducir datos crudos

No conoce entidades del dominio.

Qué NO debe hacer

No debe contener lógica de negocio

No debe importar entidades del dominio

No debe decidir reglas de aplicación

Ejemplo
// infrastructure/datasources/PostgresUserDatasource.ts

export class PostgresUserDatasource {
  async insert(data: UserPersistenceDTO): Promise<void> {
    // SQL
  }

  async findById(id: string): Promise<UserPersistenceDTO | null> {
    // SQL
  }
}


Observaciones:

Trabaja con DTOs

Puede usar librerías técnicas

Está acoplado a una tecnología

Relación entre Repository y Datasource

Flujo típico:

Use Case
   ↓
Repository (interface)
   ↓
Repository Implementation
   ↓
Datasource
   ↓
Tecnología (DB / API / File)

Implementación del Repository

La implementación concreta del repository vive en infraestructura.

// infrastructure/repositories/PostgresUserRepository.ts

export class PostgresUserRepository implements UserRepository {

  constructor(
    private readonly datasource: PostgresUserDatasource
  ) {}

  async save(user: User): Promise<void> {
    const dto = mapToPersistence(user)
    await this.datasource.insert(dto)
  }

  async findById(id: UserId): Promise<User | null> {
    const record = await this.datasource.findById(id.value)
    if (!record) return null
    return mapToDomain(record)
  }
}


Aquí ocurre:

Traducción Dominio → DTO

Traducción DTO → Dominio

Uso del datasource

Diferencia estructural clave
Concepto	Capa	Orientación	Conoce tecnología
Repository (interface)	Domain / Application	Dominio	No
Repository (impl)	Infrastructure	Adaptador	Sí
Datasource	Infrastructure	Técnica	Sí
Analogía conceptual

Repository = contrato que el dominio espera

Datasource = herramienta técnica que ejecuta la operación

Implementación del repository = puente entre ambos

Estructura típica de carpetas
src/
 ├── domain/
 │    ├── entities/
 │    ├── value-objects/
 │    └── repositories/
 │
 ├── application/
 │    └── use-cases/
 │
 └── infrastructure/
      ├── datasources/
      ├── repositories/
      ├── persistence/
      └── http/

Principio arquitectónico involucrado

Dependency Rule:

Las capas internas nunca dependen de las externas.

Por eso:

El dominio define el Repository.

La infraestructura lo implementa.

La infraestructura depende del dominio.

El dominio no depende de infraestructura.

Resumen final

Repository = contrato orientado al dominio

Datasource = mecanismo técnico de acceso a datos

La implementación del repository conecta ambos

El dominio nunca conoce la tecnología