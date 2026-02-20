Repository & Datasource en Clean Architecture
Repository
Idea central

Un Repository es una abstracción orientada al dominio que define el contrato de persistencia de una entidad, sin exponer detalles de infraestructura.

No sabe:

qué base de datos se usa

si los datos vienen de una API

si se almacenan en memoria

qué ORM se utiliza

Define qué se puede hacer, no cómo se hace.

Responsabilidad

Exponer operaciones en términos del dominio

Trabajar exclusivamente con entidades o value objects

Desacoplar el dominio de la infraestructura

Actuar como un Outbound Port

Qué NO debe hacer

No debe contener queries SQL

No debe importar librerías técnicas (Prisma, Axios, TypeORM, etc.)

No debe trabajar con DTOs de infraestructura

No debe conocer detalles de persistencia

Ejemplo (Interface en Domain)
// domain/repositories/UserRepository.ts

export interface UserRepository {
  save(user: User): Promise<void>
  findById(id: UserId): Promise<User | null>
  delete(user: User): Promise<void>
}


Observaciones:

Trabaja con User

Trabaja con UserId

No menciona tecnología

Ubicación típica
domain/
 └── repositories/


O en algunos proyectos:

application/
 └── repositories/


(Depende si tu repositorio pertenece estrictamente al dominio o a la capa de aplicación.)