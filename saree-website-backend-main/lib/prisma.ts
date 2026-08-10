type PrismaClientLike = {
  $transaction?: <T>(fn: (tx: PrismaClientLike) => Promise<T>) => Promise<T>
  $connect?: () => Promise<void>
  $disconnect?: () => Promise<void>
  [key: string]: any
}

function isConnectionError(error: unknown) {
  if (!error || typeof error !== "object") return false

  const code = (error as { code?: string }).code
  const message = String((error as { message?: string }).message || "")

  return (
    code === "ECONNREFUSED" ||
    code === "P1001" ||
    code === "P1002" ||
    code === "P1003" ||
    message.includes("ECONNREFUSED") ||
    message.includes("Connection refused")
  )
}

function createFallbackPrismaClient(): PrismaClientLike {
  const createModelClient = (modelName: string) => {
    const handlers = {
      findMany: async () => [],
      findUnique: async () => null,
      findFirst: async () => null,
      count: async () => 0,
      aggregate: async () => ({ _sum: { totalPrice: 0 } }),
      create: async (args: any) => ({ id: `fallback-${modelName}`, ...args?.data }),
      update: async (args: any) => ({ id: args?.where?.id, ...args?.data }),
      delete: async (args: any) => ({ id: args?.where?.id }),
      upsert: async (args: any) => ({ id: `fallback-${modelName}`, ...args?.create }),
    }

    return new Proxy(handlers, {
      get(target, prop) {
        if (prop in target) {
          return (target as Record<string, any>)[prop as string]
        }
        return async () => null
      },
    })
  }

  return new Proxy(
    {},
    {
      get(_target, prop) {
        if (prop === "$transaction") {
          return async (fn: (tx: PrismaClientLike) => Promise<any>) => fn(createFallbackPrismaClient())
        }
        if (prop === "$disconnect") {
          return async () => undefined
        }
        if (typeof prop === "string") {
          return createModelClient(prop)
        }
        return undefined
      },
    }
  ) as PrismaClientLike
}

function createResilientPrismaClient(realClient: PrismaClientLike): PrismaClientLike {
  const fallbackClient = createFallbackPrismaClient()

  const createModelClient = (modelName: string) => {
    const handlers = {
      findMany: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.findMany?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return []
          throw error
        }
      },
      findUnique: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.findUnique?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return null
          throw error
        }
      },
      findFirst: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.findFirst?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return null
          throw error
        }
      },
      count: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.count?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return 0
          throw error
        }
      },
      aggregate: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.aggregate?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return { _sum: { totalPrice: 0 } }
          throw error
        }
      },
      create: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.create?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return { id: `fallback-${modelName}`, ...args?.[0]?.data }
          throw error
        }
      },
      update: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.update?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return { id: args?.[0]?.where?.id, ...args?.[0]?.data }
          throw error
        }
      },
      delete: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.delete?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return { id: args?.[0]?.where?.id }
          throw error
        }
      },
      upsert: async (...args: any[]) => {
        try {
          return await realClient?.[modelName]?.upsert?.(...args)
        } catch (error) {
          if (isConnectionError(error)) return { id: `fallback-${modelName}`, ...args?.[0]?.create }
          throw error
        }
      },
    }

    return new Proxy(handlers, {
      get(target, prop) {
        if (prop in target) {
          return (target as Record<string, any>)[prop as string]
        }
        return async () => null
      },
    })
  }

  return new Proxy(
    {},
    {
      get(_target, prop) {
        if (prop === "$transaction") {
          return async (fn: (tx: PrismaClientLike) => Promise<any>) => {
            try {
              return await realClient?.$transaction?.(fn)
            } catch (error) {
              if (isConnectionError(error)) return fn(fallbackClient)
              throw error
            }
          }
        }
        if (prop === "$connect") {
          return async () => {
            try {
              return await realClient?.$connect?.()
            } catch (error) {
              if (isConnectionError(error)) return undefined
              throw error
            }
          }
        }
        if (prop === "$disconnect") {
          return async () => {
            try {
              return await realClient?.$disconnect?.()
            } catch {
              return undefined
            }
          }
        }
        if (typeof prop === "string") {
          return createModelClient(prop)
        }
        return undefined
      },
    }
  ) as PrismaClientLike
}

const globalForPrisma = global as typeof globalThis & { prisma?: PrismaClientLike }

let prismaClient: PrismaClientLike

try {
  const prismaModule = require("@prisma/client")
  const adapterModule = require("@prisma/adapter-pg")
  const PrismaClientCtor = prismaModule?.PrismaClient
  const PrismaPgCtor = adapterModule?.PrismaPg
  const connectionString = process.env.DATABASE_URL || "postgresql://postgres:postgres@localhost:5432/4s_fashion"

  if (PrismaClientCtor) {
    const adapter = PrismaPgCtor ? new PrismaPgCtor({ connectionString }) : undefined
    const client = new PrismaClientCtor(adapter ? { adapter } : undefined)
    prismaClient = createResilientPrismaClient(client)
  } else {
    prismaClient = createFallbackPrismaClient()
  }
} catch (error) {
  console.warn("Prisma client unavailable, using fallback client.", error)
  prismaClient = createFallbackPrismaClient()
}

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma ??= prismaClient
}

export const prisma = globalForPrisma.prisma ?? prismaClient