
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model User
 * 
 */
export type User = $Result.DefaultSelection<Prisma.$UserPayload>
/**
 * Model SheetDefinition
 * *
 *  * SheetDefinition: a named "module" in the system.
 *  * Examples: "Diesel Report", "Inventory", "Maintenance Log"
 *  *
 *  * moduleKey: a machine-readable identifier that the frontend uses
 *  * to route to the correct page/component.
 *  * e.g. "diesel_report", "inventory", "maintenance"
 */
export type SheetDefinition = $Result.DefaultSelection<Prisma.$SheetDefinitionPayload>
/**
 * Model SheetPermission
 * *
 *  * SheetPermission: one row = one capability.
 *  * "User X can perform action Y on sheet Z"
 *  *
 *  * The compound unique index @@unique([userId, sheetId, action]) ensures:
 *  * - No duplicate permissions
 *  * - Efficient lookup: "does user X have READ on sheet Y?"
 *  *
 *  * WHY NOT A BITMASK?
 *  * Some systems store permissions as an integer (READ=1, WRITE=2, EDIT=4, DELETE=8)
 *  * and use bitwise operations. Simpler storage, but harder to query with SQL,
 *  * harder to read, and harder to extend with new action types.
 *  * Row-per-action is the cleaner, more maintainable approach.
 */
export type SheetPermission = $Result.DefaultSelection<Prisma.$SheetPermissionPayload>
/**
 * Model Asset
 * 
 */
export type Asset = $Result.DefaultSelection<Prisma.$AssetPayload>
/**
 * Model InventoryItem
 * 
 */
export type InventoryItem = $Result.DefaultSelection<Prisma.$InventoryItemPayload>
/**
 * Model Rate
 * 
 */
export type Rate = $Result.DefaultSelection<Prisma.$RatePayload>
/**
 * Model FuelIntakeLog
 * 
 */
export type FuelIntakeLog = $Result.DefaultSelection<Prisma.$FuelIntakeLogPayload>
/**
 * Model FuelDispenseLog
 * 
 */
export type FuelDispenseLog = $Result.DefaultSelection<Prisma.$FuelDispenseLogPayload>
/**
 * Model RawMaterialRecord
 * 
 */
export type RawMaterialRecord = $Result.DefaultSelection<Prisma.$RawMaterialRecordPayload>
/**
 * Model Order
 * 
 */
export type Order = $Result.DefaultSelection<Prisma.$OrderPayload>
/**
 * Model MaintenanceReport
 * 
 */
export type MaintenanceReport = $Result.DefaultSelection<Prisma.$MaintenanceReportPayload>
/**
 * Model PlantReport
 * 
 */
export type PlantReport = $Result.DefaultSelection<Prisma.$PlantReportPayload>
/**
 * Model AuditLog
 * 
 */
export type AuditLog = $Result.DefaultSelection<Prisma.$AuditLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const Role: {
  ADMIN: 'ADMIN',
  SUPERVISOR: 'SUPERVISOR',
  EMPLOYEE: 'EMPLOYEE'
};

export type Role = (typeof Role)[keyof typeof Role]


export const SheetAction: {
  READ: 'READ',
  INPUT: 'INPUT',
  EDIT: 'EDIT',
  DELETE: 'DELETE'
};

export type SheetAction = (typeof SheetAction)[keyof typeof SheetAction]


export const ReportStatus: {
  DRAFT: 'DRAFT',
  SUBMITTED: 'SUBMITTED',
  APPROVED: 'APPROVED',
  LOCKED: 'LOCKED'
};

export type ReportStatus = (typeof ReportStatus)[keyof typeof ReportStatus]


export const VerificationStatus: {
  VERIFIED: 'VERIFIED',
  NA: 'NA',
  PENDING: 'PENDING'
};

export type VerificationStatus = (typeof VerificationStatus)[keyof typeof VerificationStatus]


export const AssetType: {
  TRUCK: 'TRUCK',
  MACHINE: 'MACHINE',
  VEHICLE: 'VEHICLE'
};

export type AssetType = (typeof AssetType)[keyof typeof AssetType]

}

export type Role = $Enums.Role

export const Role: typeof $Enums.Role

export type SheetAction = $Enums.SheetAction

export const SheetAction: typeof $Enums.SheetAction

export type ReportStatus = $Enums.ReportStatus

export const ReportStatus: typeof $Enums.ReportStatus

export type VerificationStatus = $Enums.VerificationStatus

export const VerificationStatus: typeof $Enums.VerificationStatus

export type AssetType = $Enums.AssetType

export const AssetType: typeof $Enums.AssetType

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more Users
   * const users = await prisma.user.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.user`: Exposes CRUD operations for the **User** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Users
    * const users = await prisma.user.findMany()
    * ```
    */
  get user(): Prisma.UserDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sheetDefinition`: Exposes CRUD operations for the **SheetDefinition** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SheetDefinitions
    * const sheetDefinitions = await prisma.sheetDefinition.findMany()
    * ```
    */
  get sheetDefinition(): Prisma.SheetDefinitionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sheetPermission`: Exposes CRUD operations for the **SheetPermission** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SheetPermissions
    * const sheetPermissions = await prisma.sheetPermission.findMany()
    * ```
    */
  get sheetPermission(): Prisma.SheetPermissionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.asset`: Exposes CRUD operations for the **Asset** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Assets
    * const assets = await prisma.asset.findMany()
    * ```
    */
  get asset(): Prisma.AssetDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.inventoryItem`: Exposes CRUD operations for the **InventoryItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InventoryItems
    * const inventoryItems = await prisma.inventoryItem.findMany()
    * ```
    */
  get inventoryItem(): Prisma.InventoryItemDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rate`: Exposes CRUD operations for the **Rate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Rates
    * const rates = await prisma.rate.findMany()
    * ```
    */
  get rate(): Prisma.RateDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fuelIntakeLog`: Exposes CRUD operations for the **FuelIntakeLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FuelIntakeLogs
    * const fuelIntakeLogs = await prisma.fuelIntakeLog.findMany()
    * ```
    */
  get fuelIntakeLog(): Prisma.FuelIntakeLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.fuelDispenseLog`: Exposes CRUD operations for the **FuelDispenseLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FuelDispenseLogs
    * const fuelDispenseLogs = await prisma.fuelDispenseLog.findMany()
    * ```
    */
  get fuelDispenseLog(): Prisma.FuelDispenseLogDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.rawMaterialRecord`: Exposes CRUD operations for the **RawMaterialRecord** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RawMaterialRecords
    * const rawMaterialRecords = await prisma.rawMaterialRecord.findMany()
    * ```
    */
  get rawMaterialRecord(): Prisma.RawMaterialRecordDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.order`: Exposes CRUD operations for the **Order** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Orders
    * const orders = await prisma.order.findMany()
    * ```
    */
  get order(): Prisma.OrderDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.maintenanceReport`: Exposes CRUD operations for the **MaintenanceReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MaintenanceReports
    * const maintenanceReports = await prisma.maintenanceReport.findMany()
    * ```
    */
  get maintenanceReport(): Prisma.MaintenanceReportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.plantReport`: Exposes CRUD operations for the **PlantReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PlantReports
    * const plantReports = await prisma.plantReport.findMany()
    * ```
    */
  get plantReport(): Prisma.PlantReportDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.auditLog`: Exposes CRUD operations for the **AuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuditLogs
    * const auditLogs = await prisma.auditLog.findMany()
    * ```
    */
  get auditLog(): Prisma.AuditLogDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.8.0
   * Query Engine version: 3c6e192761c0362d496ed980de936e2f3cebcd3a
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    User: 'User',
    SheetDefinition: 'SheetDefinition',
    SheetPermission: 'SheetPermission',
    Asset: 'Asset',
    InventoryItem: 'InventoryItem',
    Rate: 'Rate',
    FuelIntakeLog: 'FuelIntakeLog',
    FuelDispenseLog: 'FuelDispenseLog',
    RawMaterialRecord: 'RawMaterialRecord',
    Order: 'Order',
    MaintenanceReport: 'MaintenanceReport',
    PlantReport: 'PlantReport',
    AuditLog: 'AuditLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "user" | "sheetDefinition" | "sheetPermission" | "asset" | "inventoryItem" | "rate" | "fuelIntakeLog" | "fuelDispenseLog" | "rawMaterialRecord" | "order" | "maintenanceReport" | "plantReport" | "auditLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      User: {
        payload: Prisma.$UserPayload<ExtArgs>
        fields: Prisma.UserFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findFirst: {
            args: Prisma.UserFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          findMany: {
            args: Prisma.UserFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          create: {
            args: Prisma.UserCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          createMany: {
            args: Prisma.UserCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          delete: {
            args: Prisma.UserDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          update: {
            args: Prisma.UserUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          deleteMany: {
            args: Prisma.UserDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>[]
          }
          upsert: {
            args: Prisma.UserUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserPayload>
          }
          aggregate: {
            args: Prisma.UserAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUser>
          }
          groupBy: {
            args: Prisma.UserGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserCountArgs<ExtArgs>
            result: $Utils.Optional<UserCountAggregateOutputType> | number
          }
        }
      }
      SheetDefinition: {
        payload: Prisma.$SheetDefinitionPayload<ExtArgs>
        fields: Prisma.SheetDefinitionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SheetDefinitionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SheetDefinitionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>
          }
          findFirst: {
            args: Prisma.SheetDefinitionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SheetDefinitionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>
          }
          findMany: {
            args: Prisma.SheetDefinitionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>[]
          }
          create: {
            args: Prisma.SheetDefinitionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>
          }
          createMany: {
            args: Prisma.SheetDefinitionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SheetDefinitionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>[]
          }
          delete: {
            args: Prisma.SheetDefinitionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>
          }
          update: {
            args: Prisma.SheetDefinitionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>
          }
          deleteMany: {
            args: Prisma.SheetDefinitionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SheetDefinitionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SheetDefinitionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>[]
          }
          upsert: {
            args: Prisma.SheetDefinitionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetDefinitionPayload>
          }
          aggregate: {
            args: Prisma.SheetDefinitionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSheetDefinition>
          }
          groupBy: {
            args: Prisma.SheetDefinitionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SheetDefinitionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SheetDefinitionCountArgs<ExtArgs>
            result: $Utils.Optional<SheetDefinitionCountAggregateOutputType> | number
          }
        }
      }
      SheetPermission: {
        payload: Prisma.$SheetPermissionPayload<ExtArgs>
        fields: Prisma.SheetPermissionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SheetPermissionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SheetPermissionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>
          }
          findFirst: {
            args: Prisma.SheetPermissionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SheetPermissionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>
          }
          findMany: {
            args: Prisma.SheetPermissionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>[]
          }
          create: {
            args: Prisma.SheetPermissionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>
          }
          createMany: {
            args: Prisma.SheetPermissionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SheetPermissionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>[]
          }
          delete: {
            args: Prisma.SheetPermissionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>
          }
          update: {
            args: Prisma.SheetPermissionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>
          }
          deleteMany: {
            args: Prisma.SheetPermissionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SheetPermissionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SheetPermissionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>[]
          }
          upsert: {
            args: Prisma.SheetPermissionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SheetPermissionPayload>
          }
          aggregate: {
            args: Prisma.SheetPermissionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSheetPermission>
          }
          groupBy: {
            args: Prisma.SheetPermissionGroupByArgs<ExtArgs>
            result: $Utils.Optional<SheetPermissionGroupByOutputType>[]
          }
          count: {
            args: Prisma.SheetPermissionCountArgs<ExtArgs>
            result: $Utils.Optional<SheetPermissionCountAggregateOutputType> | number
          }
        }
      }
      Asset: {
        payload: Prisma.$AssetPayload<ExtArgs>
        fields: Prisma.AssetFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AssetFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AssetFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>
          }
          findFirst: {
            args: Prisma.AssetFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AssetFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>
          }
          findMany: {
            args: Prisma.AssetFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>[]
          }
          create: {
            args: Prisma.AssetCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>
          }
          createMany: {
            args: Prisma.AssetCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AssetCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>[]
          }
          delete: {
            args: Prisma.AssetDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>
          }
          update: {
            args: Prisma.AssetUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>
          }
          deleteMany: {
            args: Prisma.AssetDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AssetUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AssetUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>[]
          }
          upsert: {
            args: Prisma.AssetUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AssetPayload>
          }
          aggregate: {
            args: Prisma.AssetAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAsset>
          }
          groupBy: {
            args: Prisma.AssetGroupByArgs<ExtArgs>
            result: $Utils.Optional<AssetGroupByOutputType>[]
          }
          count: {
            args: Prisma.AssetCountArgs<ExtArgs>
            result: $Utils.Optional<AssetCountAggregateOutputType> | number
          }
        }
      }
      InventoryItem: {
        payload: Prisma.$InventoryItemPayload<ExtArgs>
        fields: Prisma.InventoryItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InventoryItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InventoryItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>
          }
          findFirst: {
            args: Prisma.InventoryItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InventoryItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>
          }
          findMany: {
            args: Prisma.InventoryItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>[]
          }
          create: {
            args: Prisma.InventoryItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>
          }
          createMany: {
            args: Prisma.InventoryItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InventoryItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>[]
          }
          delete: {
            args: Prisma.InventoryItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>
          }
          update: {
            args: Prisma.InventoryItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>
          }
          deleteMany: {
            args: Prisma.InventoryItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InventoryItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InventoryItemUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>[]
          }
          upsert: {
            args: Prisma.InventoryItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InventoryItemPayload>
          }
          aggregate: {
            args: Prisma.InventoryItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInventoryItem>
          }
          groupBy: {
            args: Prisma.InventoryItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<InventoryItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.InventoryItemCountArgs<ExtArgs>
            result: $Utils.Optional<InventoryItemCountAggregateOutputType> | number
          }
        }
      }
      Rate: {
        payload: Prisma.$RatePayload<ExtArgs>
        fields: Prisma.RateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>
          }
          findFirst: {
            args: Prisma.RateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>
          }
          findMany: {
            args: Prisma.RateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>[]
          }
          create: {
            args: Prisma.RateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>
          }
          createMany: {
            args: Prisma.RateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>[]
          }
          delete: {
            args: Prisma.RateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>
          }
          update: {
            args: Prisma.RateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>
          }
          deleteMany: {
            args: Prisma.RateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RateUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>[]
          }
          upsert: {
            args: Prisma.RateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RatePayload>
          }
          aggregate: {
            args: Prisma.RateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRate>
          }
          groupBy: {
            args: Prisma.RateGroupByArgs<ExtArgs>
            result: $Utils.Optional<RateGroupByOutputType>[]
          }
          count: {
            args: Prisma.RateCountArgs<ExtArgs>
            result: $Utils.Optional<RateCountAggregateOutputType> | number
          }
        }
      }
      FuelIntakeLog: {
        payload: Prisma.$FuelIntakeLogPayload<ExtArgs>
        fields: Prisma.FuelIntakeLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FuelIntakeLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FuelIntakeLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>
          }
          findFirst: {
            args: Prisma.FuelIntakeLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FuelIntakeLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>
          }
          findMany: {
            args: Prisma.FuelIntakeLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>[]
          }
          create: {
            args: Prisma.FuelIntakeLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>
          }
          createMany: {
            args: Prisma.FuelIntakeLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FuelIntakeLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>[]
          }
          delete: {
            args: Prisma.FuelIntakeLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>
          }
          update: {
            args: Prisma.FuelIntakeLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>
          }
          deleteMany: {
            args: Prisma.FuelIntakeLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FuelIntakeLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FuelIntakeLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>[]
          }
          upsert: {
            args: Prisma.FuelIntakeLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelIntakeLogPayload>
          }
          aggregate: {
            args: Prisma.FuelIntakeLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFuelIntakeLog>
          }
          groupBy: {
            args: Prisma.FuelIntakeLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<FuelIntakeLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.FuelIntakeLogCountArgs<ExtArgs>
            result: $Utils.Optional<FuelIntakeLogCountAggregateOutputType> | number
          }
        }
      }
      FuelDispenseLog: {
        payload: Prisma.$FuelDispenseLogPayload<ExtArgs>
        fields: Prisma.FuelDispenseLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FuelDispenseLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FuelDispenseLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>
          }
          findFirst: {
            args: Prisma.FuelDispenseLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FuelDispenseLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>
          }
          findMany: {
            args: Prisma.FuelDispenseLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>[]
          }
          create: {
            args: Prisma.FuelDispenseLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>
          }
          createMany: {
            args: Prisma.FuelDispenseLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.FuelDispenseLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>[]
          }
          delete: {
            args: Prisma.FuelDispenseLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>
          }
          update: {
            args: Prisma.FuelDispenseLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>
          }
          deleteMany: {
            args: Prisma.FuelDispenseLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FuelDispenseLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.FuelDispenseLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>[]
          }
          upsert: {
            args: Prisma.FuelDispenseLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FuelDispenseLogPayload>
          }
          aggregate: {
            args: Prisma.FuelDispenseLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFuelDispenseLog>
          }
          groupBy: {
            args: Prisma.FuelDispenseLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<FuelDispenseLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.FuelDispenseLogCountArgs<ExtArgs>
            result: $Utils.Optional<FuelDispenseLogCountAggregateOutputType> | number
          }
        }
      }
      RawMaterialRecord: {
        payload: Prisma.$RawMaterialRecordPayload<ExtArgs>
        fields: Prisma.RawMaterialRecordFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RawMaterialRecordFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RawMaterialRecordFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>
          }
          findFirst: {
            args: Prisma.RawMaterialRecordFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RawMaterialRecordFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>
          }
          findMany: {
            args: Prisma.RawMaterialRecordFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>[]
          }
          create: {
            args: Prisma.RawMaterialRecordCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>
          }
          createMany: {
            args: Prisma.RawMaterialRecordCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RawMaterialRecordCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>[]
          }
          delete: {
            args: Prisma.RawMaterialRecordDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>
          }
          update: {
            args: Prisma.RawMaterialRecordUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>
          }
          deleteMany: {
            args: Prisma.RawMaterialRecordDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RawMaterialRecordUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RawMaterialRecordUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>[]
          }
          upsert: {
            args: Prisma.RawMaterialRecordUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RawMaterialRecordPayload>
          }
          aggregate: {
            args: Prisma.RawMaterialRecordAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRawMaterialRecord>
          }
          groupBy: {
            args: Prisma.RawMaterialRecordGroupByArgs<ExtArgs>
            result: $Utils.Optional<RawMaterialRecordGroupByOutputType>[]
          }
          count: {
            args: Prisma.RawMaterialRecordCountArgs<ExtArgs>
            result: $Utils.Optional<RawMaterialRecordCountAggregateOutputType> | number
          }
        }
      }
      Order: {
        payload: Prisma.$OrderPayload<ExtArgs>
        fields: Prisma.OrderFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OrderFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OrderFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findFirst: {
            args: Prisma.OrderFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OrderFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          findMany: {
            args: Prisma.OrderFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          create: {
            args: Prisma.OrderCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          createMany: {
            args: Prisma.OrderCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OrderCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          delete: {
            args: Prisma.OrderDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          update: {
            args: Prisma.OrderUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          deleteMany: {
            args: Prisma.OrderDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OrderUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.OrderUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>[]
          }
          upsert: {
            args: Prisma.OrderUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OrderPayload>
          }
          aggregate: {
            args: Prisma.OrderAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOrder>
          }
          groupBy: {
            args: Prisma.OrderGroupByArgs<ExtArgs>
            result: $Utils.Optional<OrderGroupByOutputType>[]
          }
          count: {
            args: Prisma.OrderCountArgs<ExtArgs>
            result: $Utils.Optional<OrderCountAggregateOutputType> | number
          }
        }
      }
      MaintenanceReport: {
        payload: Prisma.$MaintenanceReportPayload<ExtArgs>
        fields: Prisma.MaintenanceReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MaintenanceReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MaintenanceReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>
          }
          findFirst: {
            args: Prisma.MaintenanceReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MaintenanceReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>
          }
          findMany: {
            args: Prisma.MaintenanceReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>[]
          }
          create: {
            args: Prisma.MaintenanceReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>
          }
          createMany: {
            args: Prisma.MaintenanceReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MaintenanceReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>[]
          }
          delete: {
            args: Prisma.MaintenanceReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>
          }
          update: {
            args: Prisma.MaintenanceReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>
          }
          deleteMany: {
            args: Prisma.MaintenanceReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MaintenanceReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.MaintenanceReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>[]
          }
          upsert: {
            args: Prisma.MaintenanceReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MaintenanceReportPayload>
          }
          aggregate: {
            args: Prisma.MaintenanceReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMaintenanceReport>
          }
          groupBy: {
            args: Prisma.MaintenanceReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<MaintenanceReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.MaintenanceReportCountArgs<ExtArgs>
            result: $Utils.Optional<MaintenanceReportCountAggregateOutputType> | number
          }
        }
      }
      PlantReport: {
        payload: Prisma.$PlantReportPayload<ExtArgs>
        fields: Prisma.PlantReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PlantReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PlantReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>
          }
          findFirst: {
            args: Prisma.PlantReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PlantReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>
          }
          findMany: {
            args: Prisma.PlantReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>[]
          }
          create: {
            args: Prisma.PlantReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>
          }
          createMany: {
            args: Prisma.PlantReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PlantReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>[]
          }
          delete: {
            args: Prisma.PlantReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>
          }
          update: {
            args: Prisma.PlantReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>
          }
          deleteMany: {
            args: Prisma.PlantReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PlantReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.PlantReportUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>[]
          }
          upsert: {
            args: Prisma.PlantReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PlantReportPayload>
          }
          aggregate: {
            args: Prisma.PlantReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePlantReport>
          }
          groupBy: {
            args: Prisma.PlantReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<PlantReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.PlantReportCountArgs<ExtArgs>
            result: $Utils.Optional<PlantReportCountAggregateOutputType> | number
          }
        }
      }
      AuditLog: {
        payload: Prisma.$AuditLogPayload<ExtArgs>
        fields: Prisma.AuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          findMany: {
            args: Prisma.AuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          create: {
            args: Prisma.AuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          createMany: {
            args: Prisma.AuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          update: {
            args: Prisma.AuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AuditLogUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>[]
          }
          upsert: {
            args: Prisma.AuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuditLog>
          }
          groupBy: {
            args: Prisma.AuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuditLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    user?: UserOmit
    sheetDefinition?: SheetDefinitionOmit
    sheetPermission?: SheetPermissionOmit
    asset?: AssetOmit
    inventoryItem?: InventoryItemOmit
    rate?: RateOmit
    fuelIntakeLog?: FuelIntakeLogOmit
    fuelDispenseLog?: FuelDispenseLogOmit
    rawMaterialRecord?: RawMaterialRecordOmit
    order?: OrderOmit
    maintenanceReport?: MaintenanceReportOmit
    plantReport?: PlantReportOmit
    auditLog?: AuditLogOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type UserCountOutputType
   */

  export type UserCountOutputType = {
    sheetPermissions: number
    auditLogs: number
  }

  export type UserCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheetPermissions?: boolean | UserCountOutputTypeCountSheetPermissionsArgs
    auditLogs?: boolean | UserCountOutputTypeCountAuditLogsArgs
  }

  // Custom InputTypes
  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: UserCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountSheetPermissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SheetPermissionWhereInput
  }

  /**
   * UserCountOutputType without action
   */
  export type UserCountOutputTypeCountAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
  }


  /**
   * Count Type SheetDefinitionCountOutputType
   */

  export type SheetDefinitionCountOutputType = {
    rates: number
    permissions: number
  }

  export type SheetDefinitionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rates?: boolean | SheetDefinitionCountOutputTypeCountRatesArgs
    permissions?: boolean | SheetDefinitionCountOutputTypeCountPermissionsArgs
  }

  // Custom InputTypes
  /**
   * SheetDefinitionCountOutputType without action
   */
  export type SheetDefinitionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinitionCountOutputType
     */
    select?: SheetDefinitionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SheetDefinitionCountOutputType without action
   */
  export type SheetDefinitionCountOutputTypeCountRatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RateWhereInput
  }

  /**
   * SheetDefinitionCountOutputType without action
   */
  export type SheetDefinitionCountOutputTypeCountPermissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SheetPermissionWhereInput
  }


  /**
   * Count Type AssetCountOutputType
   */

  export type AssetCountOutputType = {
    fuelLogs: number
    maintenance: number
  }

  export type AssetCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fuelLogs?: boolean | AssetCountOutputTypeCountFuelLogsArgs
    maintenance?: boolean | AssetCountOutputTypeCountMaintenanceArgs
  }

  // Custom InputTypes
  /**
   * AssetCountOutputType without action
   */
  export type AssetCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AssetCountOutputType
     */
    select?: AssetCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AssetCountOutputType without action
   */
  export type AssetCountOutputTypeCountFuelLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FuelDispenseLogWhereInput
  }

  /**
   * AssetCountOutputType without action
   */
  export type AssetCountOutputTypeCountMaintenanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaintenanceReportWhereInput
  }


  /**
   * Models
   */

  /**
   * Model User
   */

  export type AggregateUser = {
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  export type UserMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    passwordHash: string | null
    role: $Enums.Role | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    passwordHash: string | null
    role: $Enums.Role | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type UserCountAggregateOutputType = {
    id: number
    name: number
    email: number
    passwordHash: number
    role: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type UserMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    passwordHash?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    passwordHash?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type UserCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    passwordHash?: true
    role?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type UserAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType
  }

  export type GetUserAggregateType<T extends UserAggregateArgs> = {
        [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUser[P]>
      : GetScalarType<T[P], AggregateUser[P]>
  }




  export type UserGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserWhereInput
    orderBy?: UserOrderByWithAggregationInput | UserOrderByWithAggregationInput[]
    by: UserScalarFieldEnum[] | UserScalarFieldEnum
    having?: UserScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserCountAggregateInputType | true
    _min?: UserMinAggregateInputType
    _max?: UserMaxAggregateInputType
  }

  export type UserGroupByOutputType = {
    id: string
    name: string
    email: string
    passwordHash: string
    role: $Enums.Role
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: UserCountAggregateOutputType | null
    _min: UserMinAggregateOutputType | null
    _max: UserMaxAggregateOutputType | null
  }

  type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserGroupByOutputType[P]>
            : GetScalarType<T[P], UserGroupByOutputType[P]>
        }
      >
    >


  export type UserSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    sheetPermissions?: boolean | User$sheetPermissionsArgs<ExtArgs>
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["user"]>

  export type UserSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["user"]>

  export type UserSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    passwordHash?: boolean
    role?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type UserOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "email" | "passwordHash" | "role" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["user"]>
  export type UserInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheetPermissions?: boolean | User$sheetPermissionsArgs<ExtArgs>
    auditLogs?: boolean | User$auditLogsArgs<ExtArgs>
    _count?: boolean | UserCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type UserIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $UserPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "User"
    objects: {
      sheetPermissions: Prisma.$SheetPermissionPayload<ExtArgs>[]
      auditLogs: Prisma.$AuditLogPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      passwordHash: string
      role: $Enums.Role
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["user"]>
    composites: {}
  }

  type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = $Result.GetResult<Prisma.$UserPayload, S>

  type UserCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: UserCountAggregateInputType | true
    }

  export interface UserDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['User'], meta: { name: 'User' } }
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     * 
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserFindManyArgs>(args?: SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     * 
     */
    create<T extends UserCreateArgs>(args: SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserCreateManyArgs>(args?: SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     * 
     */
    delete<T extends UserDeleteArgs>(args: SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserUpdateArgs>(args: SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserUpdateManyArgs>(args: SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(
      args?: Subset<T, UserCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>

    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserGroupByArgs['orderBy'] }
        : { orderBy?: UserGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the User model
   */
  readonly fields: UserFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for User.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sheetPermissions<T extends User$sheetPermissionsArgs<ExtArgs> = {}>(args?: Subset<T, User$sheetPermissionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    auditLogs<T extends User$auditLogsArgs<ExtArgs> = {}>(args?: Subset<T, User$auditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the User model
   */
  interface UserFieldRefs {
    readonly id: FieldRef<"User", 'String'>
    readonly name: FieldRef<"User", 'String'>
    readonly email: FieldRef<"User", 'String'>
    readonly passwordHash: FieldRef<"User", 'String'>
    readonly role: FieldRef<"User", 'Role'>
    readonly isActive: FieldRef<"User", 'Boolean'>
    readonly createdAt: FieldRef<"User", 'DateTime'>
    readonly updatedAt: FieldRef<"User", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * User findUnique
   */
  export type UserFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findUniqueOrThrow
   */
  export type UserFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User findFirst
   */
  export type UserFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findFirstOrThrow
   */
  export type UserFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which User to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User findMany
   */
  export type UserFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter, which Users to fetch.
     */
    where?: UserWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Users to fetch.
     */
    orderBy?: UserOrderByWithRelationInput | UserOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Users.
     */
    cursor?: UserWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Users from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Users.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Users.
     */
    distinct?: UserScalarFieldEnum | UserScalarFieldEnum[]
  }

  /**
   * User create
   */
  export type UserCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to create a User.
     */
    data: XOR<UserCreateInput, UserUncheckedCreateInput>
  }

  /**
   * User createMany
   */
  export type UserCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User createManyAndReturn
   */
  export type UserCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to create many Users.
     */
    data: UserCreateManyInput | UserCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * User update
   */
  export type UserUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The data needed to update a User.
     */
    data: XOR<UserUpdateInput, UserUncheckedUpdateInput>
    /**
     * Choose, which User to update.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User updateMany
   */
  export type UserUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User updateManyAndReturn
   */
  export type UserUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * The data used to update Users.
     */
    data: XOR<UserUpdateManyMutationInput, UserUncheckedUpdateManyInput>
    /**
     * Filter which Users to update
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to update.
     */
    limit?: number
  }

  /**
   * User upsert
   */
  export type UserUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: UserWhereUniqueInput
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: XOR<UserCreateInput, UserUncheckedCreateInput>
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserUpdateInput, UserUncheckedUpdateInput>
  }

  /**
   * User delete
   */
  export type UserDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
    /**
     * Filter which User to delete.
     */
    where: UserWhereUniqueInput
  }

  /**
   * User deleteMany
   */
  export type UserDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: UserWhereInput
    /**
     * Limit how many Users to delete.
     */
    limit?: number
  }

  /**
   * User.sheetPermissions
   */
  export type User$sheetPermissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    where?: SheetPermissionWhereInput
    orderBy?: SheetPermissionOrderByWithRelationInput | SheetPermissionOrderByWithRelationInput[]
    cursor?: SheetPermissionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SheetPermissionScalarFieldEnum | SheetPermissionScalarFieldEnum[]
  }

  /**
   * User.auditLogs
   */
  export type User$auditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    cursor?: AuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * User without action
   */
  export type UserDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: UserSelect<ExtArgs> | null
    /**
     * Omit specific fields from the User
     */
    omit?: UserOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserInclude<ExtArgs> | null
  }


  /**
   * Model SheetDefinition
   */

  export type AggregateSheetDefinition = {
    _count: SheetDefinitionCountAggregateOutputType | null
    _min: SheetDefinitionMinAggregateOutputType | null
    _max: SheetDefinitionMaxAggregateOutputType | null
  }

  export type SheetDefinitionMinAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    moduleKey: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SheetDefinitionMaxAggregateOutputType = {
    id: string | null
    name: string | null
    description: string | null
    moduleKey: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SheetDefinitionCountAggregateOutputType = {
    id: number
    name: number
    description: number
    moduleKey: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SheetDefinitionMinAggregateInputType = {
    id?: true
    name?: true
    description?: true
    moduleKey?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SheetDefinitionMaxAggregateInputType = {
    id?: true
    name?: true
    description?: true
    moduleKey?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SheetDefinitionCountAggregateInputType = {
    id?: true
    name?: true
    description?: true
    moduleKey?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SheetDefinitionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SheetDefinition to aggregate.
     */
    where?: SheetDefinitionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetDefinitions to fetch.
     */
    orderBy?: SheetDefinitionOrderByWithRelationInput | SheetDefinitionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SheetDefinitionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetDefinitions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetDefinitions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SheetDefinitions
    **/
    _count?: true | SheetDefinitionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SheetDefinitionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SheetDefinitionMaxAggregateInputType
  }

  export type GetSheetDefinitionAggregateType<T extends SheetDefinitionAggregateArgs> = {
        [P in keyof T & keyof AggregateSheetDefinition]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSheetDefinition[P]>
      : GetScalarType<T[P], AggregateSheetDefinition[P]>
  }




  export type SheetDefinitionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SheetDefinitionWhereInput
    orderBy?: SheetDefinitionOrderByWithAggregationInput | SheetDefinitionOrderByWithAggregationInput[]
    by: SheetDefinitionScalarFieldEnum[] | SheetDefinitionScalarFieldEnum
    having?: SheetDefinitionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SheetDefinitionCountAggregateInputType | true
    _min?: SheetDefinitionMinAggregateInputType
    _max?: SheetDefinitionMaxAggregateInputType
  }

  export type SheetDefinitionGroupByOutputType = {
    id: string
    name: string
    description: string | null
    moduleKey: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: SheetDefinitionCountAggregateOutputType | null
    _min: SheetDefinitionMinAggregateOutputType | null
    _max: SheetDefinitionMaxAggregateOutputType | null
  }

  type GetSheetDefinitionGroupByPayload<T extends SheetDefinitionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SheetDefinitionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SheetDefinitionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SheetDefinitionGroupByOutputType[P]>
            : GetScalarType<T[P], SheetDefinitionGroupByOutputType[P]>
        }
      >
    >


  export type SheetDefinitionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    moduleKey?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    rates?: boolean | SheetDefinition$ratesArgs<ExtArgs>
    permissions?: boolean | SheetDefinition$permissionsArgs<ExtArgs>
    _count?: boolean | SheetDefinitionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sheetDefinition"]>

  export type SheetDefinitionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    moduleKey?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["sheetDefinition"]>

  export type SheetDefinitionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    description?: boolean
    moduleKey?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["sheetDefinition"]>

  export type SheetDefinitionSelectScalar = {
    id?: boolean
    name?: boolean
    description?: boolean
    moduleKey?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type SheetDefinitionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "description" | "moduleKey" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["sheetDefinition"]>
  export type SheetDefinitionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    rates?: boolean | SheetDefinition$ratesArgs<ExtArgs>
    permissions?: boolean | SheetDefinition$permissionsArgs<ExtArgs>
    _count?: boolean | SheetDefinitionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SheetDefinitionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type SheetDefinitionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $SheetDefinitionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SheetDefinition"
    objects: {
      rates: Prisma.$RatePayload<ExtArgs>[]
      permissions: Prisma.$SheetPermissionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      description: string | null
      moduleKey: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["sheetDefinition"]>
    composites: {}
  }

  type SheetDefinitionGetPayload<S extends boolean | null | undefined | SheetDefinitionDefaultArgs> = $Result.GetResult<Prisma.$SheetDefinitionPayload, S>

  type SheetDefinitionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SheetDefinitionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SheetDefinitionCountAggregateInputType | true
    }

  export interface SheetDefinitionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SheetDefinition'], meta: { name: 'SheetDefinition' } }
    /**
     * Find zero or one SheetDefinition that matches the filter.
     * @param {SheetDefinitionFindUniqueArgs} args - Arguments to find a SheetDefinition
     * @example
     * // Get one SheetDefinition
     * const sheetDefinition = await prisma.sheetDefinition.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SheetDefinitionFindUniqueArgs>(args: SelectSubset<T, SheetDefinitionFindUniqueArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SheetDefinition that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SheetDefinitionFindUniqueOrThrowArgs} args - Arguments to find a SheetDefinition
     * @example
     * // Get one SheetDefinition
     * const sheetDefinition = await prisma.sheetDefinition.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SheetDefinitionFindUniqueOrThrowArgs>(args: SelectSubset<T, SheetDefinitionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SheetDefinition that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetDefinitionFindFirstArgs} args - Arguments to find a SheetDefinition
     * @example
     * // Get one SheetDefinition
     * const sheetDefinition = await prisma.sheetDefinition.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SheetDefinitionFindFirstArgs>(args?: SelectSubset<T, SheetDefinitionFindFirstArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SheetDefinition that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetDefinitionFindFirstOrThrowArgs} args - Arguments to find a SheetDefinition
     * @example
     * // Get one SheetDefinition
     * const sheetDefinition = await prisma.sheetDefinition.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SheetDefinitionFindFirstOrThrowArgs>(args?: SelectSubset<T, SheetDefinitionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SheetDefinitions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetDefinitionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SheetDefinitions
     * const sheetDefinitions = await prisma.sheetDefinition.findMany()
     * 
     * // Get first 10 SheetDefinitions
     * const sheetDefinitions = await prisma.sheetDefinition.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sheetDefinitionWithIdOnly = await prisma.sheetDefinition.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SheetDefinitionFindManyArgs>(args?: SelectSubset<T, SheetDefinitionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SheetDefinition.
     * @param {SheetDefinitionCreateArgs} args - Arguments to create a SheetDefinition.
     * @example
     * // Create one SheetDefinition
     * const SheetDefinition = await prisma.sheetDefinition.create({
     *   data: {
     *     // ... data to create a SheetDefinition
     *   }
     * })
     * 
     */
    create<T extends SheetDefinitionCreateArgs>(args: SelectSubset<T, SheetDefinitionCreateArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SheetDefinitions.
     * @param {SheetDefinitionCreateManyArgs} args - Arguments to create many SheetDefinitions.
     * @example
     * // Create many SheetDefinitions
     * const sheetDefinition = await prisma.sheetDefinition.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SheetDefinitionCreateManyArgs>(args?: SelectSubset<T, SheetDefinitionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SheetDefinitions and returns the data saved in the database.
     * @param {SheetDefinitionCreateManyAndReturnArgs} args - Arguments to create many SheetDefinitions.
     * @example
     * // Create many SheetDefinitions
     * const sheetDefinition = await prisma.sheetDefinition.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SheetDefinitions and only return the `id`
     * const sheetDefinitionWithIdOnly = await prisma.sheetDefinition.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SheetDefinitionCreateManyAndReturnArgs>(args?: SelectSubset<T, SheetDefinitionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SheetDefinition.
     * @param {SheetDefinitionDeleteArgs} args - Arguments to delete one SheetDefinition.
     * @example
     * // Delete one SheetDefinition
     * const SheetDefinition = await prisma.sheetDefinition.delete({
     *   where: {
     *     // ... filter to delete one SheetDefinition
     *   }
     * })
     * 
     */
    delete<T extends SheetDefinitionDeleteArgs>(args: SelectSubset<T, SheetDefinitionDeleteArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SheetDefinition.
     * @param {SheetDefinitionUpdateArgs} args - Arguments to update one SheetDefinition.
     * @example
     * // Update one SheetDefinition
     * const sheetDefinition = await prisma.sheetDefinition.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SheetDefinitionUpdateArgs>(args: SelectSubset<T, SheetDefinitionUpdateArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SheetDefinitions.
     * @param {SheetDefinitionDeleteManyArgs} args - Arguments to filter SheetDefinitions to delete.
     * @example
     * // Delete a few SheetDefinitions
     * const { count } = await prisma.sheetDefinition.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SheetDefinitionDeleteManyArgs>(args?: SelectSubset<T, SheetDefinitionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SheetDefinitions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetDefinitionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SheetDefinitions
     * const sheetDefinition = await prisma.sheetDefinition.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SheetDefinitionUpdateManyArgs>(args: SelectSubset<T, SheetDefinitionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SheetDefinitions and returns the data updated in the database.
     * @param {SheetDefinitionUpdateManyAndReturnArgs} args - Arguments to update many SheetDefinitions.
     * @example
     * // Update many SheetDefinitions
     * const sheetDefinition = await prisma.sheetDefinition.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SheetDefinitions and only return the `id`
     * const sheetDefinitionWithIdOnly = await prisma.sheetDefinition.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SheetDefinitionUpdateManyAndReturnArgs>(args: SelectSubset<T, SheetDefinitionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SheetDefinition.
     * @param {SheetDefinitionUpsertArgs} args - Arguments to update or create a SheetDefinition.
     * @example
     * // Update or create a SheetDefinition
     * const sheetDefinition = await prisma.sheetDefinition.upsert({
     *   create: {
     *     // ... data to create a SheetDefinition
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SheetDefinition we want to update
     *   }
     * })
     */
    upsert<T extends SheetDefinitionUpsertArgs>(args: SelectSubset<T, SheetDefinitionUpsertArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SheetDefinitions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetDefinitionCountArgs} args - Arguments to filter SheetDefinitions to count.
     * @example
     * // Count the number of SheetDefinitions
     * const count = await prisma.sheetDefinition.count({
     *   where: {
     *     // ... the filter for the SheetDefinitions we want to count
     *   }
     * })
    **/
    count<T extends SheetDefinitionCountArgs>(
      args?: Subset<T, SheetDefinitionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SheetDefinitionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SheetDefinition.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetDefinitionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SheetDefinitionAggregateArgs>(args: Subset<T, SheetDefinitionAggregateArgs>): Prisma.PrismaPromise<GetSheetDefinitionAggregateType<T>>

    /**
     * Group by SheetDefinition.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetDefinitionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SheetDefinitionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SheetDefinitionGroupByArgs['orderBy'] }
        : { orderBy?: SheetDefinitionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SheetDefinitionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSheetDefinitionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SheetDefinition model
   */
  readonly fields: SheetDefinitionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SheetDefinition.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SheetDefinitionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    rates<T extends SheetDefinition$ratesArgs<ExtArgs> = {}>(args?: Subset<T, SheetDefinition$ratesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    permissions<T extends SheetDefinition$permissionsArgs<ExtArgs> = {}>(args?: Subset<T, SheetDefinition$permissionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SheetDefinition model
   */
  interface SheetDefinitionFieldRefs {
    readonly id: FieldRef<"SheetDefinition", 'String'>
    readonly name: FieldRef<"SheetDefinition", 'String'>
    readonly description: FieldRef<"SheetDefinition", 'String'>
    readonly moduleKey: FieldRef<"SheetDefinition", 'String'>
    readonly isActive: FieldRef<"SheetDefinition", 'Boolean'>
    readonly createdAt: FieldRef<"SheetDefinition", 'DateTime'>
    readonly updatedAt: FieldRef<"SheetDefinition", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SheetDefinition findUnique
   */
  export type SheetDefinitionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which SheetDefinition to fetch.
     */
    where: SheetDefinitionWhereUniqueInput
  }

  /**
   * SheetDefinition findUniqueOrThrow
   */
  export type SheetDefinitionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which SheetDefinition to fetch.
     */
    where: SheetDefinitionWhereUniqueInput
  }

  /**
   * SheetDefinition findFirst
   */
  export type SheetDefinitionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which SheetDefinition to fetch.
     */
    where?: SheetDefinitionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetDefinitions to fetch.
     */
    orderBy?: SheetDefinitionOrderByWithRelationInput | SheetDefinitionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SheetDefinitions.
     */
    cursor?: SheetDefinitionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetDefinitions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetDefinitions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SheetDefinitions.
     */
    distinct?: SheetDefinitionScalarFieldEnum | SheetDefinitionScalarFieldEnum[]
  }

  /**
   * SheetDefinition findFirstOrThrow
   */
  export type SheetDefinitionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which SheetDefinition to fetch.
     */
    where?: SheetDefinitionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetDefinitions to fetch.
     */
    orderBy?: SheetDefinitionOrderByWithRelationInput | SheetDefinitionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SheetDefinitions.
     */
    cursor?: SheetDefinitionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetDefinitions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetDefinitions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SheetDefinitions.
     */
    distinct?: SheetDefinitionScalarFieldEnum | SheetDefinitionScalarFieldEnum[]
  }

  /**
   * SheetDefinition findMany
   */
  export type SheetDefinitionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * Filter, which SheetDefinitions to fetch.
     */
    where?: SheetDefinitionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetDefinitions to fetch.
     */
    orderBy?: SheetDefinitionOrderByWithRelationInput | SheetDefinitionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SheetDefinitions.
     */
    cursor?: SheetDefinitionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetDefinitions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetDefinitions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SheetDefinitions.
     */
    distinct?: SheetDefinitionScalarFieldEnum | SheetDefinitionScalarFieldEnum[]
  }

  /**
   * SheetDefinition create
   */
  export type SheetDefinitionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * The data needed to create a SheetDefinition.
     */
    data: XOR<SheetDefinitionCreateInput, SheetDefinitionUncheckedCreateInput>
  }

  /**
   * SheetDefinition createMany
   */
  export type SheetDefinitionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SheetDefinitions.
     */
    data: SheetDefinitionCreateManyInput | SheetDefinitionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SheetDefinition createManyAndReturn
   */
  export type SheetDefinitionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * The data used to create many SheetDefinitions.
     */
    data: SheetDefinitionCreateManyInput | SheetDefinitionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SheetDefinition update
   */
  export type SheetDefinitionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * The data needed to update a SheetDefinition.
     */
    data: XOR<SheetDefinitionUpdateInput, SheetDefinitionUncheckedUpdateInput>
    /**
     * Choose, which SheetDefinition to update.
     */
    where: SheetDefinitionWhereUniqueInput
  }

  /**
   * SheetDefinition updateMany
   */
  export type SheetDefinitionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SheetDefinitions.
     */
    data: XOR<SheetDefinitionUpdateManyMutationInput, SheetDefinitionUncheckedUpdateManyInput>
    /**
     * Filter which SheetDefinitions to update
     */
    where?: SheetDefinitionWhereInput
    /**
     * Limit how many SheetDefinitions to update.
     */
    limit?: number
  }

  /**
   * SheetDefinition updateManyAndReturn
   */
  export type SheetDefinitionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * The data used to update SheetDefinitions.
     */
    data: XOR<SheetDefinitionUpdateManyMutationInput, SheetDefinitionUncheckedUpdateManyInput>
    /**
     * Filter which SheetDefinitions to update
     */
    where?: SheetDefinitionWhereInput
    /**
     * Limit how many SheetDefinitions to update.
     */
    limit?: number
  }

  /**
   * SheetDefinition upsert
   */
  export type SheetDefinitionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * The filter to search for the SheetDefinition to update in case it exists.
     */
    where: SheetDefinitionWhereUniqueInput
    /**
     * In case the SheetDefinition found by the `where` argument doesn't exist, create a new SheetDefinition with this data.
     */
    create: XOR<SheetDefinitionCreateInput, SheetDefinitionUncheckedCreateInput>
    /**
     * In case the SheetDefinition was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SheetDefinitionUpdateInput, SheetDefinitionUncheckedUpdateInput>
  }

  /**
   * SheetDefinition delete
   */
  export type SheetDefinitionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
    /**
     * Filter which SheetDefinition to delete.
     */
    where: SheetDefinitionWhereUniqueInput
  }

  /**
   * SheetDefinition deleteMany
   */
  export type SheetDefinitionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SheetDefinitions to delete
     */
    where?: SheetDefinitionWhereInput
    /**
     * Limit how many SheetDefinitions to delete.
     */
    limit?: number
  }

  /**
   * SheetDefinition.rates
   */
  export type SheetDefinition$ratesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    where?: RateWhereInput
    orderBy?: RateOrderByWithRelationInput | RateOrderByWithRelationInput[]
    cursor?: RateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RateScalarFieldEnum | RateScalarFieldEnum[]
  }

  /**
   * SheetDefinition.permissions
   */
  export type SheetDefinition$permissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    where?: SheetPermissionWhereInput
    orderBy?: SheetPermissionOrderByWithRelationInput | SheetPermissionOrderByWithRelationInput[]
    cursor?: SheetPermissionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SheetPermissionScalarFieldEnum | SheetPermissionScalarFieldEnum[]
  }

  /**
   * SheetDefinition without action
   */
  export type SheetDefinitionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetDefinition
     */
    select?: SheetDefinitionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetDefinition
     */
    omit?: SheetDefinitionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetDefinitionInclude<ExtArgs> | null
  }


  /**
   * Model SheetPermission
   */

  export type AggregateSheetPermission = {
    _count: SheetPermissionCountAggregateOutputType | null
    _min: SheetPermissionMinAggregateOutputType | null
    _max: SheetPermissionMaxAggregateOutputType | null
  }

  export type SheetPermissionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    sheetId: string | null
    action: $Enums.SheetAction | null
    createdAt: Date | null
  }

  export type SheetPermissionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    sheetId: string | null
    action: $Enums.SheetAction | null
    createdAt: Date | null
  }

  export type SheetPermissionCountAggregateOutputType = {
    id: number
    userId: number
    sheetId: number
    action: number
    createdAt: number
    _all: number
  }


  export type SheetPermissionMinAggregateInputType = {
    id?: true
    userId?: true
    sheetId?: true
    action?: true
    createdAt?: true
  }

  export type SheetPermissionMaxAggregateInputType = {
    id?: true
    userId?: true
    sheetId?: true
    action?: true
    createdAt?: true
  }

  export type SheetPermissionCountAggregateInputType = {
    id?: true
    userId?: true
    sheetId?: true
    action?: true
    createdAt?: true
    _all?: true
  }

  export type SheetPermissionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SheetPermission to aggregate.
     */
    where?: SheetPermissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetPermissions to fetch.
     */
    orderBy?: SheetPermissionOrderByWithRelationInput | SheetPermissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SheetPermissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetPermissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetPermissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SheetPermissions
    **/
    _count?: true | SheetPermissionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SheetPermissionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SheetPermissionMaxAggregateInputType
  }

  export type GetSheetPermissionAggregateType<T extends SheetPermissionAggregateArgs> = {
        [P in keyof T & keyof AggregateSheetPermission]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSheetPermission[P]>
      : GetScalarType<T[P], AggregateSheetPermission[P]>
  }




  export type SheetPermissionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SheetPermissionWhereInput
    orderBy?: SheetPermissionOrderByWithAggregationInput | SheetPermissionOrderByWithAggregationInput[]
    by: SheetPermissionScalarFieldEnum[] | SheetPermissionScalarFieldEnum
    having?: SheetPermissionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SheetPermissionCountAggregateInputType | true
    _min?: SheetPermissionMinAggregateInputType
    _max?: SheetPermissionMaxAggregateInputType
  }

  export type SheetPermissionGroupByOutputType = {
    id: string
    userId: string
    sheetId: string
    action: $Enums.SheetAction
    createdAt: Date
    _count: SheetPermissionCountAggregateOutputType | null
    _min: SheetPermissionMinAggregateOutputType | null
    _max: SheetPermissionMaxAggregateOutputType | null
  }

  type GetSheetPermissionGroupByPayload<T extends SheetPermissionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SheetPermissionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SheetPermissionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SheetPermissionGroupByOutputType[P]>
            : GetScalarType<T[P], SheetPermissionGroupByOutputType[P]>
        }
      >
    >


  export type SheetPermissionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sheetId?: boolean
    action?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sheetPermission"]>

  export type SheetPermissionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sheetId?: boolean
    action?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sheetPermission"]>

  export type SheetPermissionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    sheetId?: boolean
    action?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sheetPermission"]>

  export type SheetPermissionSelectScalar = {
    id?: boolean
    userId?: boolean
    sheetId?: boolean
    action?: boolean
    createdAt?: boolean
  }

  export type SheetPermissionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "sheetId" | "action" | "createdAt", ExtArgs["result"]["sheetPermission"]>
  export type SheetPermissionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }
  export type SheetPermissionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }
  export type SheetPermissionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }

  export type $SheetPermissionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SheetPermission"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
      sheet: Prisma.$SheetDefinitionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      sheetId: string
      action: $Enums.SheetAction
      createdAt: Date
    }, ExtArgs["result"]["sheetPermission"]>
    composites: {}
  }

  type SheetPermissionGetPayload<S extends boolean | null | undefined | SheetPermissionDefaultArgs> = $Result.GetResult<Prisma.$SheetPermissionPayload, S>

  type SheetPermissionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SheetPermissionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SheetPermissionCountAggregateInputType | true
    }

  export interface SheetPermissionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SheetPermission'], meta: { name: 'SheetPermission' } }
    /**
     * Find zero or one SheetPermission that matches the filter.
     * @param {SheetPermissionFindUniqueArgs} args - Arguments to find a SheetPermission
     * @example
     * // Get one SheetPermission
     * const sheetPermission = await prisma.sheetPermission.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SheetPermissionFindUniqueArgs>(args: SelectSubset<T, SheetPermissionFindUniqueArgs<ExtArgs>>): Prisma__SheetPermissionClient<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SheetPermission that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SheetPermissionFindUniqueOrThrowArgs} args - Arguments to find a SheetPermission
     * @example
     * // Get one SheetPermission
     * const sheetPermission = await prisma.sheetPermission.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SheetPermissionFindUniqueOrThrowArgs>(args: SelectSubset<T, SheetPermissionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SheetPermissionClient<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SheetPermission that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetPermissionFindFirstArgs} args - Arguments to find a SheetPermission
     * @example
     * // Get one SheetPermission
     * const sheetPermission = await prisma.sheetPermission.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SheetPermissionFindFirstArgs>(args?: SelectSubset<T, SheetPermissionFindFirstArgs<ExtArgs>>): Prisma__SheetPermissionClient<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SheetPermission that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetPermissionFindFirstOrThrowArgs} args - Arguments to find a SheetPermission
     * @example
     * // Get one SheetPermission
     * const sheetPermission = await prisma.sheetPermission.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SheetPermissionFindFirstOrThrowArgs>(args?: SelectSubset<T, SheetPermissionFindFirstOrThrowArgs<ExtArgs>>): Prisma__SheetPermissionClient<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SheetPermissions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetPermissionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SheetPermissions
     * const sheetPermissions = await prisma.sheetPermission.findMany()
     * 
     * // Get first 10 SheetPermissions
     * const sheetPermissions = await prisma.sheetPermission.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sheetPermissionWithIdOnly = await prisma.sheetPermission.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SheetPermissionFindManyArgs>(args?: SelectSubset<T, SheetPermissionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SheetPermission.
     * @param {SheetPermissionCreateArgs} args - Arguments to create a SheetPermission.
     * @example
     * // Create one SheetPermission
     * const SheetPermission = await prisma.sheetPermission.create({
     *   data: {
     *     // ... data to create a SheetPermission
     *   }
     * })
     * 
     */
    create<T extends SheetPermissionCreateArgs>(args: SelectSubset<T, SheetPermissionCreateArgs<ExtArgs>>): Prisma__SheetPermissionClient<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SheetPermissions.
     * @param {SheetPermissionCreateManyArgs} args - Arguments to create many SheetPermissions.
     * @example
     * // Create many SheetPermissions
     * const sheetPermission = await prisma.sheetPermission.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SheetPermissionCreateManyArgs>(args?: SelectSubset<T, SheetPermissionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SheetPermissions and returns the data saved in the database.
     * @param {SheetPermissionCreateManyAndReturnArgs} args - Arguments to create many SheetPermissions.
     * @example
     * // Create many SheetPermissions
     * const sheetPermission = await prisma.sheetPermission.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SheetPermissions and only return the `id`
     * const sheetPermissionWithIdOnly = await prisma.sheetPermission.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SheetPermissionCreateManyAndReturnArgs>(args?: SelectSubset<T, SheetPermissionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SheetPermission.
     * @param {SheetPermissionDeleteArgs} args - Arguments to delete one SheetPermission.
     * @example
     * // Delete one SheetPermission
     * const SheetPermission = await prisma.sheetPermission.delete({
     *   where: {
     *     // ... filter to delete one SheetPermission
     *   }
     * })
     * 
     */
    delete<T extends SheetPermissionDeleteArgs>(args: SelectSubset<T, SheetPermissionDeleteArgs<ExtArgs>>): Prisma__SheetPermissionClient<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SheetPermission.
     * @param {SheetPermissionUpdateArgs} args - Arguments to update one SheetPermission.
     * @example
     * // Update one SheetPermission
     * const sheetPermission = await prisma.sheetPermission.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SheetPermissionUpdateArgs>(args: SelectSubset<T, SheetPermissionUpdateArgs<ExtArgs>>): Prisma__SheetPermissionClient<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SheetPermissions.
     * @param {SheetPermissionDeleteManyArgs} args - Arguments to filter SheetPermissions to delete.
     * @example
     * // Delete a few SheetPermissions
     * const { count } = await prisma.sheetPermission.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SheetPermissionDeleteManyArgs>(args?: SelectSubset<T, SheetPermissionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SheetPermissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetPermissionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SheetPermissions
     * const sheetPermission = await prisma.sheetPermission.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SheetPermissionUpdateManyArgs>(args: SelectSubset<T, SheetPermissionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SheetPermissions and returns the data updated in the database.
     * @param {SheetPermissionUpdateManyAndReturnArgs} args - Arguments to update many SheetPermissions.
     * @example
     * // Update many SheetPermissions
     * const sheetPermission = await prisma.sheetPermission.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SheetPermissions and only return the `id`
     * const sheetPermissionWithIdOnly = await prisma.sheetPermission.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SheetPermissionUpdateManyAndReturnArgs>(args: SelectSubset<T, SheetPermissionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SheetPermission.
     * @param {SheetPermissionUpsertArgs} args - Arguments to update or create a SheetPermission.
     * @example
     * // Update or create a SheetPermission
     * const sheetPermission = await prisma.sheetPermission.upsert({
     *   create: {
     *     // ... data to create a SheetPermission
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SheetPermission we want to update
     *   }
     * })
     */
    upsert<T extends SheetPermissionUpsertArgs>(args: SelectSubset<T, SheetPermissionUpsertArgs<ExtArgs>>): Prisma__SheetPermissionClient<$Result.GetResult<Prisma.$SheetPermissionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SheetPermissions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetPermissionCountArgs} args - Arguments to filter SheetPermissions to count.
     * @example
     * // Count the number of SheetPermissions
     * const count = await prisma.sheetPermission.count({
     *   where: {
     *     // ... the filter for the SheetPermissions we want to count
     *   }
     * })
    **/
    count<T extends SheetPermissionCountArgs>(
      args?: Subset<T, SheetPermissionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SheetPermissionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SheetPermission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetPermissionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SheetPermissionAggregateArgs>(args: Subset<T, SheetPermissionAggregateArgs>): Prisma.PrismaPromise<GetSheetPermissionAggregateType<T>>

    /**
     * Group by SheetPermission.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SheetPermissionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SheetPermissionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SheetPermissionGroupByArgs['orderBy'] }
        : { orderBy?: SheetPermissionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SheetPermissionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSheetPermissionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SheetPermission model
   */
  readonly fields: SheetPermissionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SheetPermission.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SheetPermissionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    sheet<T extends SheetDefinitionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SheetDefinitionDefaultArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SheetPermission model
   */
  interface SheetPermissionFieldRefs {
    readonly id: FieldRef<"SheetPermission", 'String'>
    readonly userId: FieldRef<"SheetPermission", 'String'>
    readonly sheetId: FieldRef<"SheetPermission", 'String'>
    readonly action: FieldRef<"SheetPermission", 'SheetAction'>
    readonly createdAt: FieldRef<"SheetPermission", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SheetPermission findUnique
   */
  export type SheetPermissionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * Filter, which SheetPermission to fetch.
     */
    where: SheetPermissionWhereUniqueInput
  }

  /**
   * SheetPermission findUniqueOrThrow
   */
  export type SheetPermissionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * Filter, which SheetPermission to fetch.
     */
    where: SheetPermissionWhereUniqueInput
  }

  /**
   * SheetPermission findFirst
   */
  export type SheetPermissionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * Filter, which SheetPermission to fetch.
     */
    where?: SheetPermissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetPermissions to fetch.
     */
    orderBy?: SheetPermissionOrderByWithRelationInput | SheetPermissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SheetPermissions.
     */
    cursor?: SheetPermissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetPermissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetPermissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SheetPermissions.
     */
    distinct?: SheetPermissionScalarFieldEnum | SheetPermissionScalarFieldEnum[]
  }

  /**
   * SheetPermission findFirstOrThrow
   */
  export type SheetPermissionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * Filter, which SheetPermission to fetch.
     */
    where?: SheetPermissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetPermissions to fetch.
     */
    orderBy?: SheetPermissionOrderByWithRelationInput | SheetPermissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SheetPermissions.
     */
    cursor?: SheetPermissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetPermissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetPermissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SheetPermissions.
     */
    distinct?: SheetPermissionScalarFieldEnum | SheetPermissionScalarFieldEnum[]
  }

  /**
   * SheetPermission findMany
   */
  export type SheetPermissionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * Filter, which SheetPermissions to fetch.
     */
    where?: SheetPermissionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SheetPermissions to fetch.
     */
    orderBy?: SheetPermissionOrderByWithRelationInput | SheetPermissionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SheetPermissions.
     */
    cursor?: SheetPermissionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SheetPermissions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SheetPermissions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SheetPermissions.
     */
    distinct?: SheetPermissionScalarFieldEnum | SheetPermissionScalarFieldEnum[]
  }

  /**
   * SheetPermission create
   */
  export type SheetPermissionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * The data needed to create a SheetPermission.
     */
    data: XOR<SheetPermissionCreateInput, SheetPermissionUncheckedCreateInput>
  }

  /**
   * SheetPermission createMany
   */
  export type SheetPermissionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SheetPermissions.
     */
    data: SheetPermissionCreateManyInput | SheetPermissionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SheetPermission createManyAndReturn
   */
  export type SheetPermissionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * The data used to create many SheetPermissions.
     */
    data: SheetPermissionCreateManyInput | SheetPermissionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SheetPermission update
   */
  export type SheetPermissionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * The data needed to update a SheetPermission.
     */
    data: XOR<SheetPermissionUpdateInput, SheetPermissionUncheckedUpdateInput>
    /**
     * Choose, which SheetPermission to update.
     */
    where: SheetPermissionWhereUniqueInput
  }

  /**
   * SheetPermission updateMany
   */
  export type SheetPermissionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SheetPermissions.
     */
    data: XOR<SheetPermissionUpdateManyMutationInput, SheetPermissionUncheckedUpdateManyInput>
    /**
     * Filter which SheetPermissions to update
     */
    where?: SheetPermissionWhereInput
    /**
     * Limit how many SheetPermissions to update.
     */
    limit?: number
  }

  /**
   * SheetPermission updateManyAndReturn
   */
  export type SheetPermissionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * The data used to update SheetPermissions.
     */
    data: XOR<SheetPermissionUpdateManyMutationInput, SheetPermissionUncheckedUpdateManyInput>
    /**
     * Filter which SheetPermissions to update
     */
    where?: SheetPermissionWhereInput
    /**
     * Limit how many SheetPermissions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SheetPermission upsert
   */
  export type SheetPermissionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * The filter to search for the SheetPermission to update in case it exists.
     */
    where: SheetPermissionWhereUniqueInput
    /**
     * In case the SheetPermission found by the `where` argument doesn't exist, create a new SheetPermission with this data.
     */
    create: XOR<SheetPermissionCreateInput, SheetPermissionUncheckedCreateInput>
    /**
     * In case the SheetPermission was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SheetPermissionUpdateInput, SheetPermissionUncheckedUpdateInput>
  }

  /**
   * SheetPermission delete
   */
  export type SheetPermissionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
    /**
     * Filter which SheetPermission to delete.
     */
    where: SheetPermissionWhereUniqueInput
  }

  /**
   * SheetPermission deleteMany
   */
  export type SheetPermissionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SheetPermissions to delete
     */
    where?: SheetPermissionWhereInput
    /**
     * Limit how many SheetPermissions to delete.
     */
    limit?: number
  }

  /**
   * SheetPermission without action
   */
  export type SheetPermissionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SheetPermission
     */
    select?: SheetPermissionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SheetPermission
     */
    omit?: SheetPermissionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SheetPermissionInclude<ExtArgs> | null
  }


  /**
   * Model Asset
   */

  export type AggregateAsset = {
    _count: AssetCountAggregateOutputType | null
    _min: AssetMinAggregateOutputType | null
    _max: AssetMaxAggregateOutputType | null
  }

  export type AssetMinAggregateOutputType = {
    id: string | null
    name: string | null
    serialNo: string | null
    registrationNo: string | null
    type: $Enums.AssetType | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AssetMaxAggregateOutputType = {
    id: string | null
    name: string | null
    serialNo: string | null
    registrationNo: string | null
    type: $Enums.AssetType | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type AssetCountAggregateOutputType = {
    id: number
    name: number
    serialNo: number
    registrationNo: number
    type: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type AssetMinAggregateInputType = {
    id?: true
    name?: true
    serialNo?: true
    registrationNo?: true
    type?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AssetMaxAggregateInputType = {
    id?: true
    name?: true
    serialNo?: true
    registrationNo?: true
    type?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type AssetCountAggregateInputType = {
    id?: true
    name?: true
    serialNo?: true
    registrationNo?: true
    type?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type AssetAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Asset to aggregate.
     */
    where?: AssetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assets to fetch.
     */
    orderBy?: AssetOrderByWithRelationInput | AssetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AssetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Assets
    **/
    _count?: true | AssetCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AssetMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AssetMaxAggregateInputType
  }

  export type GetAssetAggregateType<T extends AssetAggregateArgs> = {
        [P in keyof T & keyof AggregateAsset]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAsset[P]>
      : GetScalarType<T[P], AggregateAsset[P]>
  }




  export type AssetGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AssetWhereInput
    orderBy?: AssetOrderByWithAggregationInput | AssetOrderByWithAggregationInput[]
    by: AssetScalarFieldEnum[] | AssetScalarFieldEnum
    having?: AssetScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AssetCountAggregateInputType | true
    _min?: AssetMinAggregateInputType
    _max?: AssetMaxAggregateInputType
  }

  export type AssetGroupByOutputType = {
    id: string
    name: string
    serialNo: string | null
    registrationNo: string | null
    type: $Enums.AssetType
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: AssetCountAggregateOutputType | null
    _min: AssetMinAggregateOutputType | null
    _max: AssetMaxAggregateOutputType | null
  }

  type GetAssetGroupByPayload<T extends AssetGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AssetGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AssetGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AssetGroupByOutputType[P]>
            : GetScalarType<T[P], AssetGroupByOutputType[P]>
        }
      >
    >


  export type AssetSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    serialNo?: boolean
    registrationNo?: boolean
    type?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    fuelLogs?: boolean | Asset$fuelLogsArgs<ExtArgs>
    maintenance?: boolean | Asset$maintenanceArgs<ExtArgs>
    _count?: boolean | AssetCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["asset"]>

  export type AssetSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    serialNo?: boolean
    registrationNo?: boolean
    type?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["asset"]>

  export type AssetSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    serialNo?: boolean
    registrationNo?: boolean
    type?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["asset"]>

  export type AssetSelectScalar = {
    id?: boolean
    name?: boolean
    serialNo?: boolean
    registrationNo?: boolean
    type?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type AssetOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "serialNo" | "registrationNo" | "type" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["asset"]>
  export type AssetInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    fuelLogs?: boolean | Asset$fuelLogsArgs<ExtArgs>
    maintenance?: boolean | Asset$maintenanceArgs<ExtArgs>
    _count?: boolean | AssetCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type AssetIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type AssetIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $AssetPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Asset"
    objects: {
      fuelLogs: Prisma.$FuelDispenseLogPayload<ExtArgs>[]
      maintenance: Prisma.$MaintenanceReportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      serialNo: string | null
      registrationNo: string | null
      type: $Enums.AssetType
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["asset"]>
    composites: {}
  }

  type AssetGetPayload<S extends boolean | null | undefined | AssetDefaultArgs> = $Result.GetResult<Prisma.$AssetPayload, S>

  type AssetCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AssetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AssetCountAggregateInputType | true
    }

  export interface AssetDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Asset'], meta: { name: 'Asset' } }
    /**
     * Find zero or one Asset that matches the filter.
     * @param {AssetFindUniqueArgs} args - Arguments to find a Asset
     * @example
     * // Get one Asset
     * const asset = await prisma.asset.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AssetFindUniqueArgs>(args: SelectSubset<T, AssetFindUniqueArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Asset that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AssetFindUniqueOrThrowArgs} args - Arguments to find a Asset
     * @example
     * // Get one Asset
     * const asset = await prisma.asset.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AssetFindUniqueOrThrowArgs>(args: SelectSubset<T, AssetFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Asset that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssetFindFirstArgs} args - Arguments to find a Asset
     * @example
     * // Get one Asset
     * const asset = await prisma.asset.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AssetFindFirstArgs>(args?: SelectSubset<T, AssetFindFirstArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Asset that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssetFindFirstOrThrowArgs} args - Arguments to find a Asset
     * @example
     * // Get one Asset
     * const asset = await prisma.asset.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AssetFindFirstOrThrowArgs>(args?: SelectSubset<T, AssetFindFirstOrThrowArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Assets that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssetFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Assets
     * const assets = await prisma.asset.findMany()
     * 
     * // Get first 10 Assets
     * const assets = await prisma.asset.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const assetWithIdOnly = await prisma.asset.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AssetFindManyArgs>(args?: SelectSubset<T, AssetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Asset.
     * @param {AssetCreateArgs} args - Arguments to create a Asset.
     * @example
     * // Create one Asset
     * const Asset = await prisma.asset.create({
     *   data: {
     *     // ... data to create a Asset
     *   }
     * })
     * 
     */
    create<T extends AssetCreateArgs>(args: SelectSubset<T, AssetCreateArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Assets.
     * @param {AssetCreateManyArgs} args - Arguments to create many Assets.
     * @example
     * // Create many Assets
     * const asset = await prisma.asset.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AssetCreateManyArgs>(args?: SelectSubset<T, AssetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Assets and returns the data saved in the database.
     * @param {AssetCreateManyAndReturnArgs} args - Arguments to create many Assets.
     * @example
     * // Create many Assets
     * const asset = await prisma.asset.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Assets and only return the `id`
     * const assetWithIdOnly = await prisma.asset.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AssetCreateManyAndReturnArgs>(args?: SelectSubset<T, AssetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Asset.
     * @param {AssetDeleteArgs} args - Arguments to delete one Asset.
     * @example
     * // Delete one Asset
     * const Asset = await prisma.asset.delete({
     *   where: {
     *     // ... filter to delete one Asset
     *   }
     * })
     * 
     */
    delete<T extends AssetDeleteArgs>(args: SelectSubset<T, AssetDeleteArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Asset.
     * @param {AssetUpdateArgs} args - Arguments to update one Asset.
     * @example
     * // Update one Asset
     * const asset = await prisma.asset.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AssetUpdateArgs>(args: SelectSubset<T, AssetUpdateArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Assets.
     * @param {AssetDeleteManyArgs} args - Arguments to filter Assets to delete.
     * @example
     * // Delete a few Assets
     * const { count } = await prisma.asset.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AssetDeleteManyArgs>(args?: SelectSubset<T, AssetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Assets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssetUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Assets
     * const asset = await prisma.asset.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AssetUpdateManyArgs>(args: SelectSubset<T, AssetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Assets and returns the data updated in the database.
     * @param {AssetUpdateManyAndReturnArgs} args - Arguments to update many Assets.
     * @example
     * // Update many Assets
     * const asset = await prisma.asset.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Assets and only return the `id`
     * const assetWithIdOnly = await prisma.asset.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AssetUpdateManyAndReturnArgs>(args: SelectSubset<T, AssetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Asset.
     * @param {AssetUpsertArgs} args - Arguments to update or create a Asset.
     * @example
     * // Update or create a Asset
     * const asset = await prisma.asset.upsert({
     *   create: {
     *     // ... data to create a Asset
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Asset we want to update
     *   }
     * })
     */
    upsert<T extends AssetUpsertArgs>(args: SelectSubset<T, AssetUpsertArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Assets.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssetCountArgs} args - Arguments to filter Assets to count.
     * @example
     * // Count the number of Assets
     * const count = await prisma.asset.count({
     *   where: {
     *     // ... the filter for the Assets we want to count
     *   }
     * })
    **/
    count<T extends AssetCountArgs>(
      args?: Subset<T, AssetCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AssetCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Asset.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssetAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AssetAggregateArgs>(args: Subset<T, AssetAggregateArgs>): Prisma.PrismaPromise<GetAssetAggregateType<T>>

    /**
     * Group by Asset.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AssetGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AssetGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AssetGroupByArgs['orderBy'] }
        : { orderBy?: AssetGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AssetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAssetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Asset model
   */
  readonly fields: AssetFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Asset.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AssetClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    fuelLogs<T extends Asset$fuelLogsArgs<ExtArgs> = {}>(args?: Subset<T, Asset$fuelLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    maintenance<T extends Asset$maintenanceArgs<ExtArgs> = {}>(args?: Subset<T, Asset$maintenanceArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Asset model
   */
  interface AssetFieldRefs {
    readonly id: FieldRef<"Asset", 'String'>
    readonly name: FieldRef<"Asset", 'String'>
    readonly serialNo: FieldRef<"Asset", 'String'>
    readonly registrationNo: FieldRef<"Asset", 'String'>
    readonly type: FieldRef<"Asset", 'AssetType'>
    readonly isActive: FieldRef<"Asset", 'Boolean'>
    readonly createdAt: FieldRef<"Asset", 'DateTime'>
    readonly updatedAt: FieldRef<"Asset", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Asset findUnique
   */
  export type AssetFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * Filter, which Asset to fetch.
     */
    where: AssetWhereUniqueInput
  }

  /**
   * Asset findUniqueOrThrow
   */
  export type AssetFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * Filter, which Asset to fetch.
     */
    where: AssetWhereUniqueInput
  }

  /**
   * Asset findFirst
   */
  export type AssetFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * Filter, which Asset to fetch.
     */
    where?: AssetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assets to fetch.
     */
    orderBy?: AssetOrderByWithRelationInput | AssetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Assets.
     */
    cursor?: AssetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Assets.
     */
    distinct?: AssetScalarFieldEnum | AssetScalarFieldEnum[]
  }

  /**
   * Asset findFirstOrThrow
   */
  export type AssetFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * Filter, which Asset to fetch.
     */
    where?: AssetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assets to fetch.
     */
    orderBy?: AssetOrderByWithRelationInput | AssetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Assets.
     */
    cursor?: AssetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Assets.
     */
    distinct?: AssetScalarFieldEnum | AssetScalarFieldEnum[]
  }

  /**
   * Asset findMany
   */
  export type AssetFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * Filter, which Assets to fetch.
     */
    where?: AssetWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Assets to fetch.
     */
    orderBy?: AssetOrderByWithRelationInput | AssetOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Assets.
     */
    cursor?: AssetWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Assets from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Assets.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Assets.
     */
    distinct?: AssetScalarFieldEnum | AssetScalarFieldEnum[]
  }

  /**
   * Asset create
   */
  export type AssetCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * The data needed to create a Asset.
     */
    data: XOR<AssetCreateInput, AssetUncheckedCreateInput>
  }

  /**
   * Asset createMany
   */
  export type AssetCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Assets.
     */
    data: AssetCreateManyInput | AssetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Asset createManyAndReturn
   */
  export type AssetCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * The data used to create many Assets.
     */
    data: AssetCreateManyInput | AssetCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Asset update
   */
  export type AssetUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * The data needed to update a Asset.
     */
    data: XOR<AssetUpdateInput, AssetUncheckedUpdateInput>
    /**
     * Choose, which Asset to update.
     */
    where: AssetWhereUniqueInput
  }

  /**
   * Asset updateMany
   */
  export type AssetUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Assets.
     */
    data: XOR<AssetUpdateManyMutationInput, AssetUncheckedUpdateManyInput>
    /**
     * Filter which Assets to update
     */
    where?: AssetWhereInput
    /**
     * Limit how many Assets to update.
     */
    limit?: number
  }

  /**
   * Asset updateManyAndReturn
   */
  export type AssetUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * The data used to update Assets.
     */
    data: XOR<AssetUpdateManyMutationInput, AssetUncheckedUpdateManyInput>
    /**
     * Filter which Assets to update
     */
    where?: AssetWhereInput
    /**
     * Limit how many Assets to update.
     */
    limit?: number
  }

  /**
   * Asset upsert
   */
  export type AssetUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * The filter to search for the Asset to update in case it exists.
     */
    where: AssetWhereUniqueInput
    /**
     * In case the Asset found by the `where` argument doesn't exist, create a new Asset with this data.
     */
    create: XOR<AssetCreateInput, AssetUncheckedCreateInput>
    /**
     * In case the Asset was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AssetUpdateInput, AssetUncheckedUpdateInput>
  }

  /**
   * Asset delete
   */
  export type AssetDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
    /**
     * Filter which Asset to delete.
     */
    where: AssetWhereUniqueInput
  }

  /**
   * Asset deleteMany
   */
  export type AssetDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Assets to delete
     */
    where?: AssetWhereInput
    /**
     * Limit how many Assets to delete.
     */
    limit?: number
  }

  /**
   * Asset.fuelLogs
   */
  export type Asset$fuelLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    where?: FuelDispenseLogWhereInput
    orderBy?: FuelDispenseLogOrderByWithRelationInput | FuelDispenseLogOrderByWithRelationInput[]
    cursor?: FuelDispenseLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FuelDispenseLogScalarFieldEnum | FuelDispenseLogScalarFieldEnum[]
  }

  /**
   * Asset.maintenance
   */
  export type Asset$maintenanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    where?: MaintenanceReportWhereInput
    orderBy?: MaintenanceReportOrderByWithRelationInput | MaintenanceReportOrderByWithRelationInput[]
    cursor?: MaintenanceReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MaintenanceReportScalarFieldEnum | MaintenanceReportScalarFieldEnum[]
  }

  /**
   * Asset without action
   */
  export type AssetDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Asset
     */
    select?: AssetSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Asset
     */
    omit?: AssetOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AssetInclude<ExtArgs> | null
  }


  /**
   * Model InventoryItem
   */

  export type AggregateInventoryItem = {
    _count: InventoryItemCountAggregateOutputType | null
    _avg: InventoryItemAvgAggregateOutputType | null
    _sum: InventoryItemSumAggregateOutputType | null
    _min: InventoryItemMinAggregateOutputType | null
    _max: InventoryItemMaxAggregateOutputType | null
  }

  export type InventoryItemAvgAggregateOutputType = {
    stock: Decimal | null
    reorderLevel: Decimal | null
    buyingRate: Decimal | null
    sellingRate: Decimal | null
  }

  export type InventoryItemSumAggregateOutputType = {
    stock: Decimal | null
    reorderLevel: Decimal | null
    buyingRate: Decimal | null
    sellingRate: Decimal | null
  }

  export type InventoryItemMinAggregateOutputType = {
    id: string | null
    name: string | null
    category: string | null
    stock: Decimal | null
    reorderLevel: Decimal | null
    location: string | null
    serialNo: string | null
    supplier: string | null
    buyingRate: Decimal | null
    sellingRate: Decimal | null
    remarks: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InventoryItemMaxAggregateOutputType = {
    id: string | null
    name: string | null
    category: string | null
    stock: Decimal | null
    reorderLevel: Decimal | null
    location: string | null
    serialNo: string | null
    supplier: string | null
    buyingRate: Decimal | null
    sellingRate: Decimal | null
    remarks: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type InventoryItemCountAggregateOutputType = {
    id: number
    name: number
    category: number
    stock: number
    reorderLevel: number
    location: number
    serialNo: number
    supplier: number
    buyingRate: number
    sellingRate: number
    remarks: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type InventoryItemAvgAggregateInputType = {
    stock?: true
    reorderLevel?: true
    buyingRate?: true
    sellingRate?: true
  }

  export type InventoryItemSumAggregateInputType = {
    stock?: true
    reorderLevel?: true
    buyingRate?: true
    sellingRate?: true
  }

  export type InventoryItemMinAggregateInputType = {
    id?: true
    name?: true
    category?: true
    stock?: true
    reorderLevel?: true
    location?: true
    serialNo?: true
    supplier?: true
    buyingRate?: true
    sellingRate?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InventoryItemMaxAggregateInputType = {
    id?: true
    name?: true
    category?: true
    stock?: true
    reorderLevel?: true
    location?: true
    serialNo?: true
    supplier?: true
    buyingRate?: true
    sellingRate?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
  }

  export type InventoryItemCountAggregateInputType = {
    id?: true
    name?: true
    category?: true
    stock?: true
    reorderLevel?: true
    location?: true
    serialNo?: true
    supplier?: true
    buyingRate?: true
    sellingRate?: true
    remarks?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type InventoryItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryItem to aggregate.
     */
    where?: InventoryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryItems to fetch.
     */
    orderBy?: InventoryItemOrderByWithRelationInput | InventoryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InventoryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InventoryItems
    **/
    _count?: true | InventoryItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InventoryItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InventoryItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InventoryItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InventoryItemMaxAggregateInputType
  }

  export type GetInventoryItemAggregateType<T extends InventoryItemAggregateArgs> = {
        [P in keyof T & keyof AggregateInventoryItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInventoryItem[P]>
      : GetScalarType<T[P], AggregateInventoryItem[P]>
  }




  export type InventoryItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InventoryItemWhereInput
    orderBy?: InventoryItemOrderByWithAggregationInput | InventoryItemOrderByWithAggregationInput[]
    by: InventoryItemScalarFieldEnum[] | InventoryItemScalarFieldEnum
    having?: InventoryItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InventoryItemCountAggregateInputType | true
    _avg?: InventoryItemAvgAggregateInputType
    _sum?: InventoryItemSumAggregateInputType
    _min?: InventoryItemMinAggregateInputType
    _max?: InventoryItemMaxAggregateInputType
  }

  export type InventoryItemGroupByOutputType = {
    id: string
    name: string
    category: string | null
    stock: Decimal
    reorderLevel: Decimal | null
    location: string | null
    serialNo: string | null
    supplier: string | null
    buyingRate: Decimal | null
    sellingRate: Decimal | null
    remarks: string | null
    createdAt: Date
    updatedAt: Date
    _count: InventoryItemCountAggregateOutputType | null
    _avg: InventoryItemAvgAggregateOutputType | null
    _sum: InventoryItemSumAggregateOutputType | null
    _min: InventoryItemMinAggregateOutputType | null
    _max: InventoryItemMaxAggregateOutputType | null
  }

  type GetInventoryItemGroupByPayload<T extends InventoryItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InventoryItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InventoryItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InventoryItemGroupByOutputType[P]>
            : GetScalarType<T[P], InventoryItemGroupByOutputType[P]>
        }
      >
    >


  export type InventoryItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    stock?: boolean
    reorderLevel?: boolean
    location?: boolean
    serialNo?: boolean
    supplier?: boolean
    buyingRate?: boolean
    sellingRate?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["inventoryItem"]>

  export type InventoryItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    stock?: boolean
    reorderLevel?: boolean
    location?: boolean
    serialNo?: boolean
    supplier?: boolean
    buyingRate?: boolean
    sellingRate?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["inventoryItem"]>

  export type InventoryItemSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    category?: boolean
    stock?: boolean
    reorderLevel?: boolean
    location?: boolean
    serialNo?: boolean
    supplier?: boolean
    buyingRate?: boolean
    sellingRate?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["inventoryItem"]>

  export type InventoryItemSelectScalar = {
    id?: boolean
    name?: boolean
    category?: boolean
    stock?: boolean
    reorderLevel?: boolean
    location?: boolean
    serialNo?: boolean
    supplier?: boolean
    buyingRate?: boolean
    sellingRate?: boolean
    remarks?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type InventoryItemOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "category" | "stock" | "reorderLevel" | "location" | "serialNo" | "supplier" | "buyingRate" | "sellingRate" | "remarks" | "createdAt" | "updatedAt", ExtArgs["result"]["inventoryItem"]>

  export type $InventoryItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InventoryItem"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      category: string | null
      stock: Prisma.Decimal
      reorderLevel: Prisma.Decimal | null
      location: string | null
      serialNo: string | null
      supplier: string | null
      buyingRate: Prisma.Decimal | null
      sellingRate: Prisma.Decimal | null
      remarks: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["inventoryItem"]>
    composites: {}
  }

  type InventoryItemGetPayload<S extends boolean | null | undefined | InventoryItemDefaultArgs> = $Result.GetResult<Prisma.$InventoryItemPayload, S>

  type InventoryItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InventoryItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InventoryItemCountAggregateInputType | true
    }

  export interface InventoryItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InventoryItem'], meta: { name: 'InventoryItem' } }
    /**
     * Find zero or one InventoryItem that matches the filter.
     * @param {InventoryItemFindUniqueArgs} args - Arguments to find a InventoryItem
     * @example
     * // Get one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InventoryItemFindUniqueArgs>(args: SelectSubset<T, InventoryItemFindUniqueArgs<ExtArgs>>): Prisma__InventoryItemClient<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InventoryItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InventoryItemFindUniqueOrThrowArgs} args - Arguments to find a InventoryItem
     * @example
     * // Get one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InventoryItemFindUniqueOrThrowArgs>(args: SelectSubset<T, InventoryItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InventoryItemClient<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InventoryItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemFindFirstArgs} args - Arguments to find a InventoryItem
     * @example
     * // Get one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InventoryItemFindFirstArgs>(args?: SelectSubset<T, InventoryItemFindFirstArgs<ExtArgs>>): Prisma__InventoryItemClient<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InventoryItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemFindFirstOrThrowArgs} args - Arguments to find a InventoryItem
     * @example
     * // Get one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InventoryItemFindFirstOrThrowArgs>(args?: SelectSubset<T, InventoryItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__InventoryItemClient<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InventoryItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InventoryItems
     * const inventoryItems = await prisma.inventoryItem.findMany()
     * 
     * // Get first 10 InventoryItems
     * const inventoryItems = await prisma.inventoryItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const inventoryItemWithIdOnly = await prisma.inventoryItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InventoryItemFindManyArgs>(args?: SelectSubset<T, InventoryItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InventoryItem.
     * @param {InventoryItemCreateArgs} args - Arguments to create a InventoryItem.
     * @example
     * // Create one InventoryItem
     * const InventoryItem = await prisma.inventoryItem.create({
     *   data: {
     *     // ... data to create a InventoryItem
     *   }
     * })
     * 
     */
    create<T extends InventoryItemCreateArgs>(args: SelectSubset<T, InventoryItemCreateArgs<ExtArgs>>): Prisma__InventoryItemClient<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InventoryItems.
     * @param {InventoryItemCreateManyArgs} args - Arguments to create many InventoryItems.
     * @example
     * // Create many InventoryItems
     * const inventoryItem = await prisma.inventoryItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InventoryItemCreateManyArgs>(args?: SelectSubset<T, InventoryItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InventoryItems and returns the data saved in the database.
     * @param {InventoryItemCreateManyAndReturnArgs} args - Arguments to create many InventoryItems.
     * @example
     * // Create many InventoryItems
     * const inventoryItem = await prisma.inventoryItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InventoryItems and only return the `id`
     * const inventoryItemWithIdOnly = await prisma.inventoryItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InventoryItemCreateManyAndReturnArgs>(args?: SelectSubset<T, InventoryItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InventoryItem.
     * @param {InventoryItemDeleteArgs} args - Arguments to delete one InventoryItem.
     * @example
     * // Delete one InventoryItem
     * const InventoryItem = await prisma.inventoryItem.delete({
     *   where: {
     *     // ... filter to delete one InventoryItem
     *   }
     * })
     * 
     */
    delete<T extends InventoryItemDeleteArgs>(args: SelectSubset<T, InventoryItemDeleteArgs<ExtArgs>>): Prisma__InventoryItemClient<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InventoryItem.
     * @param {InventoryItemUpdateArgs} args - Arguments to update one InventoryItem.
     * @example
     * // Update one InventoryItem
     * const inventoryItem = await prisma.inventoryItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InventoryItemUpdateArgs>(args: SelectSubset<T, InventoryItemUpdateArgs<ExtArgs>>): Prisma__InventoryItemClient<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InventoryItems.
     * @param {InventoryItemDeleteManyArgs} args - Arguments to filter InventoryItems to delete.
     * @example
     * // Delete a few InventoryItems
     * const { count } = await prisma.inventoryItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InventoryItemDeleteManyArgs>(args?: SelectSubset<T, InventoryItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InventoryItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InventoryItems
     * const inventoryItem = await prisma.inventoryItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InventoryItemUpdateManyArgs>(args: SelectSubset<T, InventoryItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InventoryItems and returns the data updated in the database.
     * @param {InventoryItemUpdateManyAndReturnArgs} args - Arguments to update many InventoryItems.
     * @example
     * // Update many InventoryItems
     * const inventoryItem = await prisma.inventoryItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InventoryItems and only return the `id`
     * const inventoryItemWithIdOnly = await prisma.inventoryItem.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InventoryItemUpdateManyAndReturnArgs>(args: SelectSubset<T, InventoryItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InventoryItem.
     * @param {InventoryItemUpsertArgs} args - Arguments to update or create a InventoryItem.
     * @example
     * // Update or create a InventoryItem
     * const inventoryItem = await prisma.inventoryItem.upsert({
     *   create: {
     *     // ... data to create a InventoryItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InventoryItem we want to update
     *   }
     * })
     */
    upsert<T extends InventoryItemUpsertArgs>(args: SelectSubset<T, InventoryItemUpsertArgs<ExtArgs>>): Prisma__InventoryItemClient<$Result.GetResult<Prisma.$InventoryItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InventoryItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemCountArgs} args - Arguments to filter InventoryItems to count.
     * @example
     * // Count the number of InventoryItems
     * const count = await prisma.inventoryItem.count({
     *   where: {
     *     // ... the filter for the InventoryItems we want to count
     *   }
     * })
    **/
    count<T extends InventoryItemCountArgs>(
      args?: Subset<T, InventoryItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InventoryItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InventoryItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InventoryItemAggregateArgs>(args: Subset<T, InventoryItemAggregateArgs>): Prisma.PrismaPromise<GetInventoryItemAggregateType<T>>

    /**
     * Group by InventoryItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InventoryItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InventoryItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InventoryItemGroupByArgs['orderBy'] }
        : { orderBy?: InventoryItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InventoryItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInventoryItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InventoryItem model
   */
  readonly fields: InventoryItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InventoryItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InventoryItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InventoryItem model
   */
  interface InventoryItemFieldRefs {
    readonly id: FieldRef<"InventoryItem", 'String'>
    readonly name: FieldRef<"InventoryItem", 'String'>
    readonly category: FieldRef<"InventoryItem", 'String'>
    readonly stock: FieldRef<"InventoryItem", 'Decimal'>
    readonly reorderLevel: FieldRef<"InventoryItem", 'Decimal'>
    readonly location: FieldRef<"InventoryItem", 'String'>
    readonly serialNo: FieldRef<"InventoryItem", 'String'>
    readonly supplier: FieldRef<"InventoryItem", 'String'>
    readonly buyingRate: FieldRef<"InventoryItem", 'Decimal'>
    readonly sellingRate: FieldRef<"InventoryItem", 'Decimal'>
    readonly remarks: FieldRef<"InventoryItem", 'String'>
    readonly createdAt: FieldRef<"InventoryItem", 'DateTime'>
    readonly updatedAt: FieldRef<"InventoryItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InventoryItem findUnique
   */
  export type InventoryItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * Filter, which InventoryItem to fetch.
     */
    where: InventoryItemWhereUniqueInput
  }

  /**
   * InventoryItem findUniqueOrThrow
   */
  export type InventoryItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * Filter, which InventoryItem to fetch.
     */
    where: InventoryItemWhereUniqueInput
  }

  /**
   * InventoryItem findFirst
   */
  export type InventoryItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * Filter, which InventoryItem to fetch.
     */
    where?: InventoryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryItems to fetch.
     */
    orderBy?: InventoryItemOrderByWithRelationInput | InventoryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InventoryItems.
     */
    cursor?: InventoryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryItems.
     */
    distinct?: InventoryItemScalarFieldEnum | InventoryItemScalarFieldEnum[]
  }

  /**
   * InventoryItem findFirstOrThrow
   */
  export type InventoryItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * Filter, which InventoryItem to fetch.
     */
    where?: InventoryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryItems to fetch.
     */
    orderBy?: InventoryItemOrderByWithRelationInput | InventoryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InventoryItems.
     */
    cursor?: InventoryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryItems.
     */
    distinct?: InventoryItemScalarFieldEnum | InventoryItemScalarFieldEnum[]
  }

  /**
   * InventoryItem findMany
   */
  export type InventoryItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * Filter, which InventoryItems to fetch.
     */
    where?: InventoryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InventoryItems to fetch.
     */
    orderBy?: InventoryItemOrderByWithRelationInput | InventoryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InventoryItems.
     */
    cursor?: InventoryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InventoryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InventoryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InventoryItems.
     */
    distinct?: InventoryItemScalarFieldEnum | InventoryItemScalarFieldEnum[]
  }

  /**
   * InventoryItem create
   */
  export type InventoryItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * The data needed to create a InventoryItem.
     */
    data: XOR<InventoryItemCreateInput, InventoryItemUncheckedCreateInput>
  }

  /**
   * InventoryItem createMany
   */
  export type InventoryItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InventoryItems.
     */
    data: InventoryItemCreateManyInput | InventoryItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InventoryItem createManyAndReturn
   */
  export type InventoryItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * The data used to create many InventoryItems.
     */
    data: InventoryItemCreateManyInput | InventoryItemCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InventoryItem update
   */
  export type InventoryItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * The data needed to update a InventoryItem.
     */
    data: XOR<InventoryItemUpdateInput, InventoryItemUncheckedUpdateInput>
    /**
     * Choose, which InventoryItem to update.
     */
    where: InventoryItemWhereUniqueInput
  }

  /**
   * InventoryItem updateMany
   */
  export type InventoryItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InventoryItems.
     */
    data: XOR<InventoryItemUpdateManyMutationInput, InventoryItemUncheckedUpdateManyInput>
    /**
     * Filter which InventoryItems to update
     */
    where?: InventoryItemWhereInput
    /**
     * Limit how many InventoryItems to update.
     */
    limit?: number
  }

  /**
   * InventoryItem updateManyAndReturn
   */
  export type InventoryItemUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * The data used to update InventoryItems.
     */
    data: XOR<InventoryItemUpdateManyMutationInput, InventoryItemUncheckedUpdateManyInput>
    /**
     * Filter which InventoryItems to update
     */
    where?: InventoryItemWhereInput
    /**
     * Limit how many InventoryItems to update.
     */
    limit?: number
  }

  /**
   * InventoryItem upsert
   */
  export type InventoryItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * The filter to search for the InventoryItem to update in case it exists.
     */
    where: InventoryItemWhereUniqueInput
    /**
     * In case the InventoryItem found by the `where` argument doesn't exist, create a new InventoryItem with this data.
     */
    create: XOR<InventoryItemCreateInput, InventoryItemUncheckedCreateInput>
    /**
     * In case the InventoryItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InventoryItemUpdateInput, InventoryItemUncheckedUpdateInput>
  }

  /**
   * InventoryItem delete
   */
  export type InventoryItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
    /**
     * Filter which InventoryItem to delete.
     */
    where: InventoryItemWhereUniqueInput
  }

  /**
   * InventoryItem deleteMany
   */
  export type InventoryItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InventoryItems to delete
     */
    where?: InventoryItemWhereInput
    /**
     * Limit how many InventoryItems to delete.
     */
    limit?: number
  }

  /**
   * InventoryItem without action
   */
  export type InventoryItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InventoryItem
     */
    select?: InventoryItemSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InventoryItem
     */
    omit?: InventoryItemOmit<ExtArgs> | null
  }


  /**
   * Model Rate
   */

  export type AggregateRate = {
    _count: RateCountAggregateOutputType | null
    _avg: RateAvgAggregateOutputType | null
    _sum: RateSumAggregateOutputType | null
    _min: RateMinAggregateOutputType | null
    _max: RateMaxAggregateOutputType | null
  }

  export type RateAvgAggregateOutputType = {
    enteredRate: Decimal | null
    taxableAmount: Decimal | null
    vatAmount: Decimal | null
  }

  export type RateSumAggregateOutputType = {
    enteredRate: Decimal | null
    taxableAmount: Decimal | null
    vatAmount: Decimal | null
  }

  export type RateMinAggregateOutputType = {
    id: string | null
    sheetId: string | null
    name: string | null
    enteredRate: Decimal | null
    taxableAmount: Decimal | null
    vatAmount: Decimal | null
    isInternal: boolean | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RateMaxAggregateOutputType = {
    id: string | null
    sheetId: string | null
    name: string | null
    enteredRate: Decimal | null
    taxableAmount: Decimal | null
    vatAmount: Decimal | null
    isInternal: boolean | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type RateCountAggregateOutputType = {
    id: number
    sheetId: number
    name: number
    enteredRate: number
    taxableAmount: number
    vatAmount: number
    isInternal: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type RateAvgAggregateInputType = {
    enteredRate?: true
    taxableAmount?: true
    vatAmount?: true
  }

  export type RateSumAggregateInputType = {
    enteredRate?: true
    taxableAmount?: true
    vatAmount?: true
  }

  export type RateMinAggregateInputType = {
    id?: true
    sheetId?: true
    name?: true
    enteredRate?: true
    taxableAmount?: true
    vatAmount?: true
    isInternal?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RateMaxAggregateInputType = {
    id?: true
    sheetId?: true
    name?: true
    enteredRate?: true
    taxableAmount?: true
    vatAmount?: true
    isInternal?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type RateCountAggregateInputType = {
    id?: true
    sheetId?: true
    name?: true
    enteredRate?: true
    taxableAmount?: true
    vatAmount?: true
    isInternal?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type RateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rate to aggregate.
     */
    where?: RateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rates to fetch.
     */
    orderBy?: RateOrderByWithRelationInput | RateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Rates
    **/
    _count?: true | RateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RateMaxAggregateInputType
  }

  export type GetRateAggregateType<T extends RateAggregateArgs> = {
        [P in keyof T & keyof AggregateRate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRate[P]>
      : GetScalarType<T[P], AggregateRate[P]>
  }




  export type RateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RateWhereInput
    orderBy?: RateOrderByWithAggregationInput | RateOrderByWithAggregationInput[]
    by: RateScalarFieldEnum[] | RateScalarFieldEnum
    having?: RateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RateCountAggregateInputType | true
    _avg?: RateAvgAggregateInputType
    _sum?: RateSumAggregateInputType
    _min?: RateMinAggregateInputType
    _max?: RateMaxAggregateInputType
  }

  export type RateGroupByOutputType = {
    id: string
    sheetId: string
    name: string
    enteredRate: Decimal
    taxableAmount: Decimal
    vatAmount: Decimal
    isInternal: boolean
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: RateCountAggregateOutputType | null
    _avg: RateAvgAggregateOutputType | null
    _sum: RateSumAggregateOutputType | null
    _min: RateMinAggregateOutputType | null
    _max: RateMaxAggregateOutputType | null
  }

  type GetRateGroupByPayload<T extends RateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RateGroupByOutputType[P]>
            : GetScalarType<T[P], RateGroupByOutputType[P]>
        }
      >
    >


  export type RateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    name?: boolean
    enteredRate?: boolean
    taxableAmount?: boolean
    vatAmount?: boolean
    isInternal?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rate"]>

  export type RateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    name?: boolean
    enteredRate?: boolean
    taxableAmount?: boolean
    vatAmount?: boolean
    isInternal?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rate"]>

  export type RateSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sheetId?: boolean
    name?: boolean
    enteredRate?: boolean
    taxableAmount?: boolean
    vatAmount?: boolean
    isInternal?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["rate"]>

  export type RateSelectScalar = {
    id?: boolean
    sheetId?: boolean
    name?: boolean
    enteredRate?: boolean
    taxableAmount?: boolean
    vatAmount?: boolean
    isInternal?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type RateOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sheetId" | "name" | "enteredRate" | "taxableAmount" | "vatAmount" | "isInternal" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["rate"]>
  export type RateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }
  export type RateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }
  export type RateIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sheet?: boolean | SheetDefinitionDefaultArgs<ExtArgs>
  }

  export type $RatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Rate"
    objects: {
      sheet: Prisma.$SheetDefinitionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sheetId: string
      name: string
      enteredRate: Prisma.Decimal
      taxableAmount: Prisma.Decimal
      vatAmount: Prisma.Decimal
      isInternal: boolean
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["rate"]>
    composites: {}
  }

  type RateGetPayload<S extends boolean | null | undefined | RateDefaultArgs> = $Result.GetResult<Prisma.$RatePayload, S>

  type RateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RateCountAggregateInputType | true
    }

  export interface RateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Rate'], meta: { name: 'Rate' } }
    /**
     * Find zero or one Rate that matches the filter.
     * @param {RateFindUniqueArgs} args - Arguments to find a Rate
     * @example
     * // Get one Rate
     * const rate = await prisma.rate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RateFindUniqueArgs>(args: SelectSubset<T, RateFindUniqueArgs<ExtArgs>>): Prisma__RateClient<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Rate that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RateFindUniqueOrThrowArgs} args - Arguments to find a Rate
     * @example
     * // Get one Rate
     * const rate = await prisma.rate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RateFindUniqueOrThrowArgs>(args: SelectSubset<T, RateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RateClient<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateFindFirstArgs} args - Arguments to find a Rate
     * @example
     * // Get one Rate
     * const rate = await prisma.rate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RateFindFirstArgs>(args?: SelectSubset<T, RateFindFirstArgs<ExtArgs>>): Prisma__RateClient<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Rate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateFindFirstOrThrowArgs} args - Arguments to find a Rate
     * @example
     * // Get one Rate
     * const rate = await prisma.rate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RateFindFirstOrThrowArgs>(args?: SelectSubset<T, RateFindFirstOrThrowArgs<ExtArgs>>): Prisma__RateClient<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Rates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rates
     * const rates = await prisma.rate.findMany()
     * 
     * // Get first 10 Rates
     * const rates = await prisma.rate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rateWithIdOnly = await prisma.rate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RateFindManyArgs>(args?: SelectSubset<T, RateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Rate.
     * @param {RateCreateArgs} args - Arguments to create a Rate.
     * @example
     * // Create one Rate
     * const Rate = await prisma.rate.create({
     *   data: {
     *     // ... data to create a Rate
     *   }
     * })
     * 
     */
    create<T extends RateCreateArgs>(args: SelectSubset<T, RateCreateArgs<ExtArgs>>): Prisma__RateClient<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Rates.
     * @param {RateCreateManyArgs} args - Arguments to create many Rates.
     * @example
     * // Create many Rates
     * const rate = await prisma.rate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RateCreateManyArgs>(args?: SelectSubset<T, RateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Rates and returns the data saved in the database.
     * @param {RateCreateManyAndReturnArgs} args - Arguments to create many Rates.
     * @example
     * // Create many Rates
     * const rate = await prisma.rate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Rates and only return the `id`
     * const rateWithIdOnly = await prisma.rate.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RateCreateManyAndReturnArgs>(args?: SelectSubset<T, RateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Rate.
     * @param {RateDeleteArgs} args - Arguments to delete one Rate.
     * @example
     * // Delete one Rate
     * const Rate = await prisma.rate.delete({
     *   where: {
     *     // ... filter to delete one Rate
     *   }
     * })
     * 
     */
    delete<T extends RateDeleteArgs>(args: SelectSubset<T, RateDeleteArgs<ExtArgs>>): Prisma__RateClient<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Rate.
     * @param {RateUpdateArgs} args - Arguments to update one Rate.
     * @example
     * // Update one Rate
     * const rate = await prisma.rate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RateUpdateArgs>(args: SelectSubset<T, RateUpdateArgs<ExtArgs>>): Prisma__RateClient<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Rates.
     * @param {RateDeleteManyArgs} args - Arguments to filter Rates to delete.
     * @example
     * // Delete a few Rates
     * const { count } = await prisma.rate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RateDeleteManyArgs>(args?: SelectSubset<T, RateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rates
     * const rate = await prisma.rate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RateUpdateManyArgs>(args: SelectSubset<T, RateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Rates and returns the data updated in the database.
     * @param {RateUpdateManyAndReturnArgs} args - Arguments to update many Rates.
     * @example
     * // Update many Rates
     * const rate = await prisma.rate.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Rates and only return the `id`
     * const rateWithIdOnly = await prisma.rate.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RateUpdateManyAndReturnArgs>(args: SelectSubset<T, RateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Rate.
     * @param {RateUpsertArgs} args - Arguments to update or create a Rate.
     * @example
     * // Update or create a Rate
     * const rate = await prisma.rate.upsert({
     *   create: {
     *     // ... data to create a Rate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rate we want to update
     *   }
     * })
     */
    upsert<T extends RateUpsertArgs>(args: SelectSubset<T, RateUpsertArgs<ExtArgs>>): Prisma__RateClient<$Result.GetResult<Prisma.$RatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Rates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateCountArgs} args - Arguments to filter Rates to count.
     * @example
     * // Count the number of Rates
     * const count = await prisma.rate.count({
     *   where: {
     *     // ... the filter for the Rates we want to count
     *   }
     * })
    **/
    count<T extends RateCountArgs>(
      args?: Subset<T, RateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Rate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RateAggregateArgs>(args: Subset<T, RateAggregateArgs>): Prisma.PrismaPromise<GetRateAggregateType<T>>

    /**
     * Group by Rate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RateGroupByArgs['orderBy'] }
        : { orderBy?: RateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Rate model
   */
  readonly fields: RateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Rate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sheet<T extends SheetDefinitionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, SheetDefinitionDefaultArgs<ExtArgs>>): Prisma__SheetDefinitionClient<$Result.GetResult<Prisma.$SheetDefinitionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Rate model
   */
  interface RateFieldRefs {
    readonly id: FieldRef<"Rate", 'String'>
    readonly sheetId: FieldRef<"Rate", 'String'>
    readonly name: FieldRef<"Rate", 'String'>
    readonly enteredRate: FieldRef<"Rate", 'Decimal'>
    readonly taxableAmount: FieldRef<"Rate", 'Decimal'>
    readonly vatAmount: FieldRef<"Rate", 'Decimal'>
    readonly isInternal: FieldRef<"Rate", 'Boolean'>
    readonly isActive: FieldRef<"Rate", 'Boolean'>
    readonly createdAt: FieldRef<"Rate", 'DateTime'>
    readonly updatedAt: FieldRef<"Rate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Rate findUnique
   */
  export type RateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * Filter, which Rate to fetch.
     */
    where: RateWhereUniqueInput
  }

  /**
   * Rate findUniqueOrThrow
   */
  export type RateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * Filter, which Rate to fetch.
     */
    where: RateWhereUniqueInput
  }

  /**
   * Rate findFirst
   */
  export type RateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * Filter, which Rate to fetch.
     */
    where?: RateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rates to fetch.
     */
    orderBy?: RateOrderByWithRelationInput | RateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rates.
     */
    cursor?: RateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rates.
     */
    distinct?: RateScalarFieldEnum | RateScalarFieldEnum[]
  }

  /**
   * Rate findFirstOrThrow
   */
  export type RateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * Filter, which Rate to fetch.
     */
    where?: RateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rates to fetch.
     */
    orderBy?: RateOrderByWithRelationInput | RateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Rates.
     */
    cursor?: RateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rates.
     */
    distinct?: RateScalarFieldEnum | RateScalarFieldEnum[]
  }

  /**
   * Rate findMany
   */
  export type RateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * Filter, which Rates to fetch.
     */
    where?: RateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Rates to fetch.
     */
    orderBy?: RateOrderByWithRelationInput | RateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Rates.
     */
    cursor?: RateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Rates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Rates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Rates.
     */
    distinct?: RateScalarFieldEnum | RateScalarFieldEnum[]
  }

  /**
   * Rate create
   */
  export type RateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * The data needed to create a Rate.
     */
    data: XOR<RateCreateInput, RateUncheckedCreateInput>
  }

  /**
   * Rate createMany
   */
  export type RateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Rates.
     */
    data: RateCreateManyInput | RateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Rate createManyAndReturn
   */
  export type RateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * The data used to create many Rates.
     */
    data: RateCreateManyInput | RateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Rate update
   */
  export type RateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * The data needed to update a Rate.
     */
    data: XOR<RateUpdateInput, RateUncheckedUpdateInput>
    /**
     * Choose, which Rate to update.
     */
    where: RateWhereUniqueInput
  }

  /**
   * Rate updateMany
   */
  export type RateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Rates.
     */
    data: XOR<RateUpdateManyMutationInput, RateUncheckedUpdateManyInput>
    /**
     * Filter which Rates to update
     */
    where?: RateWhereInput
    /**
     * Limit how many Rates to update.
     */
    limit?: number
  }

  /**
   * Rate updateManyAndReturn
   */
  export type RateUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * The data used to update Rates.
     */
    data: XOR<RateUpdateManyMutationInput, RateUncheckedUpdateManyInput>
    /**
     * Filter which Rates to update
     */
    where?: RateWhereInput
    /**
     * Limit how many Rates to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Rate upsert
   */
  export type RateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * The filter to search for the Rate to update in case it exists.
     */
    where: RateWhereUniqueInput
    /**
     * In case the Rate found by the `where` argument doesn't exist, create a new Rate with this data.
     */
    create: XOR<RateCreateInput, RateUncheckedCreateInput>
    /**
     * In case the Rate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RateUpdateInput, RateUncheckedUpdateInput>
  }

  /**
   * Rate delete
   */
  export type RateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
    /**
     * Filter which Rate to delete.
     */
    where: RateWhereUniqueInput
  }

  /**
   * Rate deleteMany
   */
  export type RateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Rates to delete
     */
    where?: RateWhereInput
    /**
     * Limit how many Rates to delete.
     */
    limit?: number
  }

  /**
   * Rate without action
   */
  export type RateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rate
     */
    select?: RateSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Rate
     */
    omit?: RateOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RateInclude<ExtArgs> | null
  }


  /**
   * Model FuelIntakeLog
   */

  export type AggregateFuelIntakeLog = {
    _count: FuelIntakeLogCountAggregateOutputType | null
    _avg: FuelIntakeLogAvgAggregateOutputType | null
    _sum: FuelIntakeLogSumAggregateOutputType | null
    _min: FuelIntakeLogMinAggregateOutputType | null
    _max: FuelIntakeLogMaxAggregateOutputType | null
  }

  export type FuelIntakeLogAvgAggregateOutputType = {
    bsYear: number | null
    bsMonth: number | null
    bsDay: number | null
    quantity: Decimal | null
  }

  export type FuelIntakeLogSumAggregateOutputType = {
    bsYear: number | null
    bsMonth: number | null
    bsDay: number | null
    quantity: Decimal | null
  }

  export type FuelIntakeLogMinAggregateOutputType = {
    id: string | null
    reportId: string | null
    bsYear: number | null
    bsMonth: number | null
    bsDay: number | null
    adDate: Date | null
    quantity: Decimal | null
    receiptNo: string | null
    pumpReading: string | null
    driverName: string | null
    createdAt: Date | null
  }

  export type FuelIntakeLogMaxAggregateOutputType = {
    id: string | null
    reportId: string | null
    bsYear: number | null
    bsMonth: number | null
    bsDay: number | null
    adDate: Date | null
    quantity: Decimal | null
    receiptNo: string | null
    pumpReading: string | null
    driverName: string | null
    createdAt: Date | null
  }

  export type FuelIntakeLogCountAggregateOutputType = {
    id: number
    reportId: number
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: number
    quantity: number
    receiptNo: number
    pumpReading: number
    driverName: number
    createdAt: number
    _all: number
  }


  export type FuelIntakeLogAvgAggregateInputType = {
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    quantity?: true
  }

  export type FuelIntakeLogSumAggregateInputType = {
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    quantity?: true
  }

  export type FuelIntakeLogMinAggregateInputType = {
    id?: true
    reportId?: true
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    adDate?: true
    quantity?: true
    receiptNo?: true
    pumpReading?: true
    driverName?: true
    createdAt?: true
  }

  export type FuelIntakeLogMaxAggregateInputType = {
    id?: true
    reportId?: true
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    adDate?: true
    quantity?: true
    receiptNo?: true
    pumpReading?: true
    driverName?: true
    createdAt?: true
  }

  export type FuelIntakeLogCountAggregateInputType = {
    id?: true
    reportId?: true
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    adDate?: true
    quantity?: true
    receiptNo?: true
    pumpReading?: true
    driverName?: true
    createdAt?: true
    _all?: true
  }

  export type FuelIntakeLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FuelIntakeLog to aggregate.
     */
    where?: FuelIntakeLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelIntakeLogs to fetch.
     */
    orderBy?: FuelIntakeLogOrderByWithRelationInput | FuelIntakeLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FuelIntakeLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelIntakeLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelIntakeLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FuelIntakeLogs
    **/
    _count?: true | FuelIntakeLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FuelIntakeLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FuelIntakeLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FuelIntakeLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FuelIntakeLogMaxAggregateInputType
  }

  export type GetFuelIntakeLogAggregateType<T extends FuelIntakeLogAggregateArgs> = {
        [P in keyof T & keyof AggregateFuelIntakeLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFuelIntakeLog[P]>
      : GetScalarType<T[P], AggregateFuelIntakeLog[P]>
  }




  export type FuelIntakeLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FuelIntakeLogWhereInput
    orderBy?: FuelIntakeLogOrderByWithAggregationInput | FuelIntakeLogOrderByWithAggregationInput[]
    by: FuelIntakeLogScalarFieldEnum[] | FuelIntakeLogScalarFieldEnum
    having?: FuelIntakeLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FuelIntakeLogCountAggregateInputType | true
    _avg?: FuelIntakeLogAvgAggregateInputType
    _sum?: FuelIntakeLogSumAggregateInputType
    _min?: FuelIntakeLogMinAggregateInputType
    _max?: FuelIntakeLogMaxAggregateInputType
  }

  export type FuelIntakeLogGroupByOutputType = {
    id: string
    reportId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date
    quantity: Decimal
    receiptNo: string | null
    pumpReading: string | null
    driverName: string | null
    createdAt: Date
    _count: FuelIntakeLogCountAggregateOutputType | null
    _avg: FuelIntakeLogAvgAggregateOutputType | null
    _sum: FuelIntakeLogSumAggregateOutputType | null
    _min: FuelIntakeLogMinAggregateOutputType | null
    _max: FuelIntakeLogMaxAggregateOutputType | null
  }

  type GetFuelIntakeLogGroupByPayload<T extends FuelIntakeLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FuelIntakeLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FuelIntakeLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FuelIntakeLogGroupByOutputType[P]>
            : GetScalarType<T[P], FuelIntakeLogGroupByOutputType[P]>
        }
      >
    >


  export type FuelIntakeLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reportId?: boolean
    bsYear?: boolean
    bsMonth?: boolean
    bsDay?: boolean
    adDate?: boolean
    quantity?: boolean
    receiptNo?: boolean
    pumpReading?: boolean
    driverName?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["fuelIntakeLog"]>

  export type FuelIntakeLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reportId?: boolean
    bsYear?: boolean
    bsMonth?: boolean
    bsDay?: boolean
    adDate?: boolean
    quantity?: boolean
    receiptNo?: boolean
    pumpReading?: boolean
    driverName?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["fuelIntakeLog"]>

  export type FuelIntakeLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reportId?: boolean
    bsYear?: boolean
    bsMonth?: boolean
    bsDay?: boolean
    adDate?: boolean
    quantity?: boolean
    receiptNo?: boolean
    pumpReading?: boolean
    driverName?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["fuelIntakeLog"]>

  export type FuelIntakeLogSelectScalar = {
    id?: boolean
    reportId?: boolean
    bsYear?: boolean
    bsMonth?: boolean
    bsDay?: boolean
    adDate?: boolean
    quantity?: boolean
    receiptNo?: boolean
    pumpReading?: boolean
    driverName?: boolean
    createdAt?: boolean
  }

  export type FuelIntakeLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "reportId" | "bsYear" | "bsMonth" | "bsDay" | "adDate" | "quantity" | "receiptNo" | "pumpReading" | "driverName" | "createdAt", ExtArgs["result"]["fuelIntakeLog"]>

  export type $FuelIntakeLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FuelIntakeLog"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      reportId: string
      bsYear: number
      bsMonth: number
      bsDay: number
      adDate: Date
      quantity: Prisma.Decimal
      receiptNo: string | null
      pumpReading: string | null
      driverName: string | null
      createdAt: Date
    }, ExtArgs["result"]["fuelIntakeLog"]>
    composites: {}
  }

  type FuelIntakeLogGetPayload<S extends boolean | null | undefined | FuelIntakeLogDefaultArgs> = $Result.GetResult<Prisma.$FuelIntakeLogPayload, S>

  type FuelIntakeLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FuelIntakeLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FuelIntakeLogCountAggregateInputType | true
    }

  export interface FuelIntakeLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FuelIntakeLog'], meta: { name: 'FuelIntakeLog' } }
    /**
     * Find zero or one FuelIntakeLog that matches the filter.
     * @param {FuelIntakeLogFindUniqueArgs} args - Arguments to find a FuelIntakeLog
     * @example
     * // Get one FuelIntakeLog
     * const fuelIntakeLog = await prisma.fuelIntakeLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FuelIntakeLogFindUniqueArgs>(args: SelectSubset<T, FuelIntakeLogFindUniqueArgs<ExtArgs>>): Prisma__FuelIntakeLogClient<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FuelIntakeLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FuelIntakeLogFindUniqueOrThrowArgs} args - Arguments to find a FuelIntakeLog
     * @example
     * // Get one FuelIntakeLog
     * const fuelIntakeLog = await prisma.fuelIntakeLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FuelIntakeLogFindUniqueOrThrowArgs>(args: SelectSubset<T, FuelIntakeLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FuelIntakeLogClient<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FuelIntakeLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelIntakeLogFindFirstArgs} args - Arguments to find a FuelIntakeLog
     * @example
     * // Get one FuelIntakeLog
     * const fuelIntakeLog = await prisma.fuelIntakeLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FuelIntakeLogFindFirstArgs>(args?: SelectSubset<T, FuelIntakeLogFindFirstArgs<ExtArgs>>): Prisma__FuelIntakeLogClient<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FuelIntakeLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelIntakeLogFindFirstOrThrowArgs} args - Arguments to find a FuelIntakeLog
     * @example
     * // Get one FuelIntakeLog
     * const fuelIntakeLog = await prisma.fuelIntakeLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FuelIntakeLogFindFirstOrThrowArgs>(args?: SelectSubset<T, FuelIntakeLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__FuelIntakeLogClient<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FuelIntakeLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelIntakeLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FuelIntakeLogs
     * const fuelIntakeLogs = await prisma.fuelIntakeLog.findMany()
     * 
     * // Get first 10 FuelIntakeLogs
     * const fuelIntakeLogs = await prisma.fuelIntakeLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fuelIntakeLogWithIdOnly = await prisma.fuelIntakeLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FuelIntakeLogFindManyArgs>(args?: SelectSubset<T, FuelIntakeLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FuelIntakeLog.
     * @param {FuelIntakeLogCreateArgs} args - Arguments to create a FuelIntakeLog.
     * @example
     * // Create one FuelIntakeLog
     * const FuelIntakeLog = await prisma.fuelIntakeLog.create({
     *   data: {
     *     // ... data to create a FuelIntakeLog
     *   }
     * })
     * 
     */
    create<T extends FuelIntakeLogCreateArgs>(args: SelectSubset<T, FuelIntakeLogCreateArgs<ExtArgs>>): Prisma__FuelIntakeLogClient<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FuelIntakeLogs.
     * @param {FuelIntakeLogCreateManyArgs} args - Arguments to create many FuelIntakeLogs.
     * @example
     * // Create many FuelIntakeLogs
     * const fuelIntakeLog = await prisma.fuelIntakeLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FuelIntakeLogCreateManyArgs>(args?: SelectSubset<T, FuelIntakeLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FuelIntakeLogs and returns the data saved in the database.
     * @param {FuelIntakeLogCreateManyAndReturnArgs} args - Arguments to create many FuelIntakeLogs.
     * @example
     * // Create many FuelIntakeLogs
     * const fuelIntakeLog = await prisma.fuelIntakeLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FuelIntakeLogs and only return the `id`
     * const fuelIntakeLogWithIdOnly = await prisma.fuelIntakeLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FuelIntakeLogCreateManyAndReturnArgs>(args?: SelectSubset<T, FuelIntakeLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FuelIntakeLog.
     * @param {FuelIntakeLogDeleteArgs} args - Arguments to delete one FuelIntakeLog.
     * @example
     * // Delete one FuelIntakeLog
     * const FuelIntakeLog = await prisma.fuelIntakeLog.delete({
     *   where: {
     *     // ... filter to delete one FuelIntakeLog
     *   }
     * })
     * 
     */
    delete<T extends FuelIntakeLogDeleteArgs>(args: SelectSubset<T, FuelIntakeLogDeleteArgs<ExtArgs>>): Prisma__FuelIntakeLogClient<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FuelIntakeLog.
     * @param {FuelIntakeLogUpdateArgs} args - Arguments to update one FuelIntakeLog.
     * @example
     * // Update one FuelIntakeLog
     * const fuelIntakeLog = await prisma.fuelIntakeLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FuelIntakeLogUpdateArgs>(args: SelectSubset<T, FuelIntakeLogUpdateArgs<ExtArgs>>): Prisma__FuelIntakeLogClient<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FuelIntakeLogs.
     * @param {FuelIntakeLogDeleteManyArgs} args - Arguments to filter FuelIntakeLogs to delete.
     * @example
     * // Delete a few FuelIntakeLogs
     * const { count } = await prisma.fuelIntakeLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FuelIntakeLogDeleteManyArgs>(args?: SelectSubset<T, FuelIntakeLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FuelIntakeLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelIntakeLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FuelIntakeLogs
     * const fuelIntakeLog = await prisma.fuelIntakeLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FuelIntakeLogUpdateManyArgs>(args: SelectSubset<T, FuelIntakeLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FuelIntakeLogs and returns the data updated in the database.
     * @param {FuelIntakeLogUpdateManyAndReturnArgs} args - Arguments to update many FuelIntakeLogs.
     * @example
     * // Update many FuelIntakeLogs
     * const fuelIntakeLog = await prisma.fuelIntakeLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FuelIntakeLogs and only return the `id`
     * const fuelIntakeLogWithIdOnly = await prisma.fuelIntakeLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FuelIntakeLogUpdateManyAndReturnArgs>(args: SelectSubset<T, FuelIntakeLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FuelIntakeLog.
     * @param {FuelIntakeLogUpsertArgs} args - Arguments to update or create a FuelIntakeLog.
     * @example
     * // Update or create a FuelIntakeLog
     * const fuelIntakeLog = await prisma.fuelIntakeLog.upsert({
     *   create: {
     *     // ... data to create a FuelIntakeLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FuelIntakeLog we want to update
     *   }
     * })
     */
    upsert<T extends FuelIntakeLogUpsertArgs>(args: SelectSubset<T, FuelIntakeLogUpsertArgs<ExtArgs>>): Prisma__FuelIntakeLogClient<$Result.GetResult<Prisma.$FuelIntakeLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FuelIntakeLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelIntakeLogCountArgs} args - Arguments to filter FuelIntakeLogs to count.
     * @example
     * // Count the number of FuelIntakeLogs
     * const count = await prisma.fuelIntakeLog.count({
     *   where: {
     *     // ... the filter for the FuelIntakeLogs we want to count
     *   }
     * })
    **/
    count<T extends FuelIntakeLogCountArgs>(
      args?: Subset<T, FuelIntakeLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FuelIntakeLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FuelIntakeLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelIntakeLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FuelIntakeLogAggregateArgs>(args: Subset<T, FuelIntakeLogAggregateArgs>): Prisma.PrismaPromise<GetFuelIntakeLogAggregateType<T>>

    /**
     * Group by FuelIntakeLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelIntakeLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FuelIntakeLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FuelIntakeLogGroupByArgs['orderBy'] }
        : { orderBy?: FuelIntakeLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FuelIntakeLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFuelIntakeLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FuelIntakeLog model
   */
  readonly fields: FuelIntakeLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FuelIntakeLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FuelIntakeLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FuelIntakeLog model
   */
  interface FuelIntakeLogFieldRefs {
    readonly id: FieldRef<"FuelIntakeLog", 'String'>
    readonly reportId: FieldRef<"FuelIntakeLog", 'String'>
    readonly bsYear: FieldRef<"FuelIntakeLog", 'Int'>
    readonly bsMonth: FieldRef<"FuelIntakeLog", 'Int'>
    readonly bsDay: FieldRef<"FuelIntakeLog", 'Int'>
    readonly adDate: FieldRef<"FuelIntakeLog", 'DateTime'>
    readonly quantity: FieldRef<"FuelIntakeLog", 'Decimal'>
    readonly receiptNo: FieldRef<"FuelIntakeLog", 'String'>
    readonly pumpReading: FieldRef<"FuelIntakeLog", 'String'>
    readonly driverName: FieldRef<"FuelIntakeLog", 'String'>
    readonly createdAt: FieldRef<"FuelIntakeLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FuelIntakeLog findUnique
   */
  export type FuelIntakeLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * Filter, which FuelIntakeLog to fetch.
     */
    where: FuelIntakeLogWhereUniqueInput
  }

  /**
   * FuelIntakeLog findUniqueOrThrow
   */
  export type FuelIntakeLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * Filter, which FuelIntakeLog to fetch.
     */
    where: FuelIntakeLogWhereUniqueInput
  }

  /**
   * FuelIntakeLog findFirst
   */
  export type FuelIntakeLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * Filter, which FuelIntakeLog to fetch.
     */
    where?: FuelIntakeLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelIntakeLogs to fetch.
     */
    orderBy?: FuelIntakeLogOrderByWithRelationInput | FuelIntakeLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FuelIntakeLogs.
     */
    cursor?: FuelIntakeLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelIntakeLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelIntakeLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelIntakeLogs.
     */
    distinct?: FuelIntakeLogScalarFieldEnum | FuelIntakeLogScalarFieldEnum[]
  }

  /**
   * FuelIntakeLog findFirstOrThrow
   */
  export type FuelIntakeLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * Filter, which FuelIntakeLog to fetch.
     */
    where?: FuelIntakeLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelIntakeLogs to fetch.
     */
    orderBy?: FuelIntakeLogOrderByWithRelationInput | FuelIntakeLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FuelIntakeLogs.
     */
    cursor?: FuelIntakeLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelIntakeLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelIntakeLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelIntakeLogs.
     */
    distinct?: FuelIntakeLogScalarFieldEnum | FuelIntakeLogScalarFieldEnum[]
  }

  /**
   * FuelIntakeLog findMany
   */
  export type FuelIntakeLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * Filter, which FuelIntakeLogs to fetch.
     */
    where?: FuelIntakeLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelIntakeLogs to fetch.
     */
    orderBy?: FuelIntakeLogOrderByWithRelationInput | FuelIntakeLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FuelIntakeLogs.
     */
    cursor?: FuelIntakeLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelIntakeLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelIntakeLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelIntakeLogs.
     */
    distinct?: FuelIntakeLogScalarFieldEnum | FuelIntakeLogScalarFieldEnum[]
  }

  /**
   * FuelIntakeLog create
   */
  export type FuelIntakeLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * The data needed to create a FuelIntakeLog.
     */
    data: XOR<FuelIntakeLogCreateInput, FuelIntakeLogUncheckedCreateInput>
  }

  /**
   * FuelIntakeLog createMany
   */
  export type FuelIntakeLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FuelIntakeLogs.
     */
    data: FuelIntakeLogCreateManyInput | FuelIntakeLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FuelIntakeLog createManyAndReturn
   */
  export type FuelIntakeLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * The data used to create many FuelIntakeLogs.
     */
    data: FuelIntakeLogCreateManyInput | FuelIntakeLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FuelIntakeLog update
   */
  export type FuelIntakeLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * The data needed to update a FuelIntakeLog.
     */
    data: XOR<FuelIntakeLogUpdateInput, FuelIntakeLogUncheckedUpdateInput>
    /**
     * Choose, which FuelIntakeLog to update.
     */
    where: FuelIntakeLogWhereUniqueInput
  }

  /**
   * FuelIntakeLog updateMany
   */
  export type FuelIntakeLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FuelIntakeLogs.
     */
    data: XOR<FuelIntakeLogUpdateManyMutationInput, FuelIntakeLogUncheckedUpdateManyInput>
    /**
     * Filter which FuelIntakeLogs to update
     */
    where?: FuelIntakeLogWhereInput
    /**
     * Limit how many FuelIntakeLogs to update.
     */
    limit?: number
  }

  /**
   * FuelIntakeLog updateManyAndReturn
   */
  export type FuelIntakeLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * The data used to update FuelIntakeLogs.
     */
    data: XOR<FuelIntakeLogUpdateManyMutationInput, FuelIntakeLogUncheckedUpdateManyInput>
    /**
     * Filter which FuelIntakeLogs to update
     */
    where?: FuelIntakeLogWhereInput
    /**
     * Limit how many FuelIntakeLogs to update.
     */
    limit?: number
  }

  /**
   * FuelIntakeLog upsert
   */
  export type FuelIntakeLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * The filter to search for the FuelIntakeLog to update in case it exists.
     */
    where: FuelIntakeLogWhereUniqueInput
    /**
     * In case the FuelIntakeLog found by the `where` argument doesn't exist, create a new FuelIntakeLog with this data.
     */
    create: XOR<FuelIntakeLogCreateInput, FuelIntakeLogUncheckedCreateInput>
    /**
     * In case the FuelIntakeLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FuelIntakeLogUpdateInput, FuelIntakeLogUncheckedUpdateInput>
  }

  /**
   * FuelIntakeLog delete
   */
  export type FuelIntakeLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
    /**
     * Filter which FuelIntakeLog to delete.
     */
    where: FuelIntakeLogWhereUniqueInput
  }

  /**
   * FuelIntakeLog deleteMany
   */
  export type FuelIntakeLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FuelIntakeLogs to delete
     */
    where?: FuelIntakeLogWhereInput
    /**
     * Limit how many FuelIntakeLogs to delete.
     */
    limit?: number
  }

  /**
   * FuelIntakeLog without action
   */
  export type FuelIntakeLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelIntakeLog
     */
    select?: FuelIntakeLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelIntakeLog
     */
    omit?: FuelIntakeLogOmit<ExtArgs> | null
  }


  /**
   * Model FuelDispenseLog
   */

  export type AggregateFuelDispenseLog = {
    _count: FuelDispenseLogCountAggregateOutputType | null
    _avg: FuelDispenseLogAvgAggregateOutputType | null
    _sum: FuelDispenseLogSumAggregateOutputType | null
    _min: FuelDispenseLogMinAggregateOutputType | null
    _max: FuelDispenseLogMaxAggregateOutputType | null
  }

  export type FuelDispenseLogAvgAggregateOutputType = {
    bsYear: number | null
    bsMonth: number | null
    bsDay: number | null
    litres: Decimal | null
  }

  export type FuelDispenseLogSumAggregateOutputType = {
    bsYear: number | null
    bsMonth: number | null
    bsDay: number | null
    litres: Decimal | null
  }

  export type FuelDispenseLogMinAggregateOutputType = {
    id: string | null
    reportId: string | null
    assetId: string | null
    bsYear: number | null
    bsMonth: number | null
    bsDay: number | null
    adDate: Date | null
    litres: Decimal | null
    driverName: string | null
  }

  export type FuelDispenseLogMaxAggregateOutputType = {
    id: string | null
    reportId: string | null
    assetId: string | null
    bsYear: number | null
    bsMonth: number | null
    bsDay: number | null
    adDate: Date | null
    litres: Decimal | null
    driverName: string | null
  }

  export type FuelDispenseLogCountAggregateOutputType = {
    id: number
    reportId: number
    assetId: number
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: number
    litres: number
    driverName: number
    _all: number
  }


  export type FuelDispenseLogAvgAggregateInputType = {
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    litres?: true
  }

  export type FuelDispenseLogSumAggregateInputType = {
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    litres?: true
  }

  export type FuelDispenseLogMinAggregateInputType = {
    id?: true
    reportId?: true
    assetId?: true
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    adDate?: true
    litres?: true
    driverName?: true
  }

  export type FuelDispenseLogMaxAggregateInputType = {
    id?: true
    reportId?: true
    assetId?: true
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    adDate?: true
    litres?: true
    driverName?: true
  }

  export type FuelDispenseLogCountAggregateInputType = {
    id?: true
    reportId?: true
    assetId?: true
    bsYear?: true
    bsMonth?: true
    bsDay?: true
    adDate?: true
    litres?: true
    driverName?: true
    _all?: true
  }

  export type FuelDispenseLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FuelDispenseLog to aggregate.
     */
    where?: FuelDispenseLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelDispenseLogs to fetch.
     */
    orderBy?: FuelDispenseLogOrderByWithRelationInput | FuelDispenseLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FuelDispenseLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelDispenseLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelDispenseLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FuelDispenseLogs
    **/
    _count?: true | FuelDispenseLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FuelDispenseLogAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FuelDispenseLogSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FuelDispenseLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FuelDispenseLogMaxAggregateInputType
  }

  export type GetFuelDispenseLogAggregateType<T extends FuelDispenseLogAggregateArgs> = {
        [P in keyof T & keyof AggregateFuelDispenseLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFuelDispenseLog[P]>
      : GetScalarType<T[P], AggregateFuelDispenseLog[P]>
  }




  export type FuelDispenseLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FuelDispenseLogWhereInput
    orderBy?: FuelDispenseLogOrderByWithAggregationInput | FuelDispenseLogOrderByWithAggregationInput[]
    by: FuelDispenseLogScalarFieldEnum[] | FuelDispenseLogScalarFieldEnum
    having?: FuelDispenseLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FuelDispenseLogCountAggregateInputType | true
    _avg?: FuelDispenseLogAvgAggregateInputType
    _sum?: FuelDispenseLogSumAggregateInputType
    _min?: FuelDispenseLogMinAggregateInputType
    _max?: FuelDispenseLogMaxAggregateInputType
  }

  export type FuelDispenseLogGroupByOutputType = {
    id: string
    reportId: string
    assetId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date
    litres: Decimal
    driverName: string | null
    _count: FuelDispenseLogCountAggregateOutputType | null
    _avg: FuelDispenseLogAvgAggregateOutputType | null
    _sum: FuelDispenseLogSumAggregateOutputType | null
    _min: FuelDispenseLogMinAggregateOutputType | null
    _max: FuelDispenseLogMaxAggregateOutputType | null
  }

  type GetFuelDispenseLogGroupByPayload<T extends FuelDispenseLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FuelDispenseLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FuelDispenseLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FuelDispenseLogGroupByOutputType[P]>
            : GetScalarType<T[P], FuelDispenseLogGroupByOutputType[P]>
        }
      >
    >


  export type FuelDispenseLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reportId?: boolean
    assetId?: boolean
    bsYear?: boolean
    bsMonth?: boolean
    bsDay?: boolean
    adDate?: boolean
    litres?: boolean
    driverName?: boolean
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fuelDispenseLog"]>

  export type FuelDispenseLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reportId?: boolean
    assetId?: boolean
    bsYear?: boolean
    bsMonth?: boolean
    bsDay?: boolean
    adDate?: boolean
    litres?: boolean
    driverName?: boolean
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fuelDispenseLog"]>

  export type FuelDispenseLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    reportId?: boolean
    assetId?: boolean
    bsYear?: boolean
    bsMonth?: boolean
    bsDay?: boolean
    adDate?: boolean
    litres?: boolean
    driverName?: boolean
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["fuelDispenseLog"]>

  export type FuelDispenseLogSelectScalar = {
    id?: boolean
    reportId?: boolean
    assetId?: boolean
    bsYear?: boolean
    bsMonth?: boolean
    bsDay?: boolean
    adDate?: boolean
    litres?: boolean
    driverName?: boolean
  }

  export type FuelDispenseLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "reportId" | "assetId" | "bsYear" | "bsMonth" | "bsDay" | "adDate" | "litres" | "driverName", ExtArgs["result"]["fuelDispenseLog"]>
  export type FuelDispenseLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }
  export type FuelDispenseLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }
  export type FuelDispenseLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }

  export type $FuelDispenseLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FuelDispenseLog"
    objects: {
      asset: Prisma.$AssetPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      reportId: string
      assetId: string
      bsYear: number
      bsMonth: number
      bsDay: number
      adDate: Date
      litres: Prisma.Decimal
      driverName: string | null
    }, ExtArgs["result"]["fuelDispenseLog"]>
    composites: {}
  }

  type FuelDispenseLogGetPayload<S extends boolean | null | undefined | FuelDispenseLogDefaultArgs> = $Result.GetResult<Prisma.$FuelDispenseLogPayload, S>

  type FuelDispenseLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FuelDispenseLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FuelDispenseLogCountAggregateInputType | true
    }

  export interface FuelDispenseLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FuelDispenseLog'], meta: { name: 'FuelDispenseLog' } }
    /**
     * Find zero or one FuelDispenseLog that matches the filter.
     * @param {FuelDispenseLogFindUniqueArgs} args - Arguments to find a FuelDispenseLog
     * @example
     * // Get one FuelDispenseLog
     * const fuelDispenseLog = await prisma.fuelDispenseLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FuelDispenseLogFindUniqueArgs>(args: SelectSubset<T, FuelDispenseLogFindUniqueArgs<ExtArgs>>): Prisma__FuelDispenseLogClient<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FuelDispenseLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FuelDispenseLogFindUniqueOrThrowArgs} args - Arguments to find a FuelDispenseLog
     * @example
     * // Get one FuelDispenseLog
     * const fuelDispenseLog = await prisma.fuelDispenseLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FuelDispenseLogFindUniqueOrThrowArgs>(args: SelectSubset<T, FuelDispenseLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FuelDispenseLogClient<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FuelDispenseLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelDispenseLogFindFirstArgs} args - Arguments to find a FuelDispenseLog
     * @example
     * // Get one FuelDispenseLog
     * const fuelDispenseLog = await prisma.fuelDispenseLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FuelDispenseLogFindFirstArgs>(args?: SelectSubset<T, FuelDispenseLogFindFirstArgs<ExtArgs>>): Prisma__FuelDispenseLogClient<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FuelDispenseLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelDispenseLogFindFirstOrThrowArgs} args - Arguments to find a FuelDispenseLog
     * @example
     * // Get one FuelDispenseLog
     * const fuelDispenseLog = await prisma.fuelDispenseLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FuelDispenseLogFindFirstOrThrowArgs>(args?: SelectSubset<T, FuelDispenseLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__FuelDispenseLogClient<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FuelDispenseLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelDispenseLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FuelDispenseLogs
     * const fuelDispenseLogs = await prisma.fuelDispenseLog.findMany()
     * 
     * // Get first 10 FuelDispenseLogs
     * const fuelDispenseLogs = await prisma.fuelDispenseLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const fuelDispenseLogWithIdOnly = await prisma.fuelDispenseLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FuelDispenseLogFindManyArgs>(args?: SelectSubset<T, FuelDispenseLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FuelDispenseLog.
     * @param {FuelDispenseLogCreateArgs} args - Arguments to create a FuelDispenseLog.
     * @example
     * // Create one FuelDispenseLog
     * const FuelDispenseLog = await prisma.fuelDispenseLog.create({
     *   data: {
     *     // ... data to create a FuelDispenseLog
     *   }
     * })
     * 
     */
    create<T extends FuelDispenseLogCreateArgs>(args: SelectSubset<T, FuelDispenseLogCreateArgs<ExtArgs>>): Prisma__FuelDispenseLogClient<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FuelDispenseLogs.
     * @param {FuelDispenseLogCreateManyArgs} args - Arguments to create many FuelDispenseLogs.
     * @example
     * // Create many FuelDispenseLogs
     * const fuelDispenseLog = await prisma.fuelDispenseLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FuelDispenseLogCreateManyArgs>(args?: SelectSubset<T, FuelDispenseLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many FuelDispenseLogs and returns the data saved in the database.
     * @param {FuelDispenseLogCreateManyAndReturnArgs} args - Arguments to create many FuelDispenseLogs.
     * @example
     * // Create many FuelDispenseLogs
     * const fuelDispenseLog = await prisma.fuelDispenseLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many FuelDispenseLogs and only return the `id`
     * const fuelDispenseLogWithIdOnly = await prisma.fuelDispenseLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends FuelDispenseLogCreateManyAndReturnArgs>(args?: SelectSubset<T, FuelDispenseLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a FuelDispenseLog.
     * @param {FuelDispenseLogDeleteArgs} args - Arguments to delete one FuelDispenseLog.
     * @example
     * // Delete one FuelDispenseLog
     * const FuelDispenseLog = await prisma.fuelDispenseLog.delete({
     *   where: {
     *     // ... filter to delete one FuelDispenseLog
     *   }
     * })
     * 
     */
    delete<T extends FuelDispenseLogDeleteArgs>(args: SelectSubset<T, FuelDispenseLogDeleteArgs<ExtArgs>>): Prisma__FuelDispenseLogClient<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FuelDispenseLog.
     * @param {FuelDispenseLogUpdateArgs} args - Arguments to update one FuelDispenseLog.
     * @example
     * // Update one FuelDispenseLog
     * const fuelDispenseLog = await prisma.fuelDispenseLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FuelDispenseLogUpdateArgs>(args: SelectSubset<T, FuelDispenseLogUpdateArgs<ExtArgs>>): Prisma__FuelDispenseLogClient<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FuelDispenseLogs.
     * @param {FuelDispenseLogDeleteManyArgs} args - Arguments to filter FuelDispenseLogs to delete.
     * @example
     * // Delete a few FuelDispenseLogs
     * const { count } = await prisma.fuelDispenseLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FuelDispenseLogDeleteManyArgs>(args?: SelectSubset<T, FuelDispenseLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FuelDispenseLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelDispenseLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FuelDispenseLogs
     * const fuelDispenseLog = await prisma.fuelDispenseLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FuelDispenseLogUpdateManyArgs>(args: SelectSubset<T, FuelDispenseLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FuelDispenseLogs and returns the data updated in the database.
     * @param {FuelDispenseLogUpdateManyAndReturnArgs} args - Arguments to update many FuelDispenseLogs.
     * @example
     * // Update many FuelDispenseLogs
     * const fuelDispenseLog = await prisma.fuelDispenseLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more FuelDispenseLogs and only return the `id`
     * const fuelDispenseLogWithIdOnly = await prisma.fuelDispenseLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends FuelDispenseLogUpdateManyAndReturnArgs>(args: SelectSubset<T, FuelDispenseLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one FuelDispenseLog.
     * @param {FuelDispenseLogUpsertArgs} args - Arguments to update or create a FuelDispenseLog.
     * @example
     * // Update or create a FuelDispenseLog
     * const fuelDispenseLog = await prisma.fuelDispenseLog.upsert({
     *   create: {
     *     // ... data to create a FuelDispenseLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FuelDispenseLog we want to update
     *   }
     * })
     */
    upsert<T extends FuelDispenseLogUpsertArgs>(args: SelectSubset<T, FuelDispenseLogUpsertArgs<ExtArgs>>): Prisma__FuelDispenseLogClient<$Result.GetResult<Prisma.$FuelDispenseLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FuelDispenseLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelDispenseLogCountArgs} args - Arguments to filter FuelDispenseLogs to count.
     * @example
     * // Count the number of FuelDispenseLogs
     * const count = await prisma.fuelDispenseLog.count({
     *   where: {
     *     // ... the filter for the FuelDispenseLogs we want to count
     *   }
     * })
    **/
    count<T extends FuelDispenseLogCountArgs>(
      args?: Subset<T, FuelDispenseLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FuelDispenseLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FuelDispenseLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelDispenseLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FuelDispenseLogAggregateArgs>(args: Subset<T, FuelDispenseLogAggregateArgs>): Prisma.PrismaPromise<GetFuelDispenseLogAggregateType<T>>

    /**
     * Group by FuelDispenseLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FuelDispenseLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FuelDispenseLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FuelDispenseLogGroupByArgs['orderBy'] }
        : { orderBy?: FuelDispenseLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FuelDispenseLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFuelDispenseLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FuelDispenseLog model
   */
  readonly fields: FuelDispenseLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FuelDispenseLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FuelDispenseLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    asset<T extends AssetDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AssetDefaultArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FuelDispenseLog model
   */
  interface FuelDispenseLogFieldRefs {
    readonly id: FieldRef<"FuelDispenseLog", 'String'>
    readonly reportId: FieldRef<"FuelDispenseLog", 'String'>
    readonly assetId: FieldRef<"FuelDispenseLog", 'String'>
    readonly bsYear: FieldRef<"FuelDispenseLog", 'Int'>
    readonly bsMonth: FieldRef<"FuelDispenseLog", 'Int'>
    readonly bsDay: FieldRef<"FuelDispenseLog", 'Int'>
    readonly adDate: FieldRef<"FuelDispenseLog", 'DateTime'>
    readonly litres: FieldRef<"FuelDispenseLog", 'Decimal'>
    readonly driverName: FieldRef<"FuelDispenseLog", 'String'>
  }
    

  // Custom InputTypes
  /**
   * FuelDispenseLog findUnique
   */
  export type FuelDispenseLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * Filter, which FuelDispenseLog to fetch.
     */
    where: FuelDispenseLogWhereUniqueInput
  }

  /**
   * FuelDispenseLog findUniqueOrThrow
   */
  export type FuelDispenseLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * Filter, which FuelDispenseLog to fetch.
     */
    where: FuelDispenseLogWhereUniqueInput
  }

  /**
   * FuelDispenseLog findFirst
   */
  export type FuelDispenseLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * Filter, which FuelDispenseLog to fetch.
     */
    where?: FuelDispenseLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelDispenseLogs to fetch.
     */
    orderBy?: FuelDispenseLogOrderByWithRelationInput | FuelDispenseLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FuelDispenseLogs.
     */
    cursor?: FuelDispenseLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelDispenseLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelDispenseLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelDispenseLogs.
     */
    distinct?: FuelDispenseLogScalarFieldEnum | FuelDispenseLogScalarFieldEnum[]
  }

  /**
   * FuelDispenseLog findFirstOrThrow
   */
  export type FuelDispenseLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * Filter, which FuelDispenseLog to fetch.
     */
    where?: FuelDispenseLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelDispenseLogs to fetch.
     */
    orderBy?: FuelDispenseLogOrderByWithRelationInput | FuelDispenseLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FuelDispenseLogs.
     */
    cursor?: FuelDispenseLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelDispenseLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelDispenseLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelDispenseLogs.
     */
    distinct?: FuelDispenseLogScalarFieldEnum | FuelDispenseLogScalarFieldEnum[]
  }

  /**
   * FuelDispenseLog findMany
   */
  export type FuelDispenseLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * Filter, which FuelDispenseLogs to fetch.
     */
    where?: FuelDispenseLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FuelDispenseLogs to fetch.
     */
    orderBy?: FuelDispenseLogOrderByWithRelationInput | FuelDispenseLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FuelDispenseLogs.
     */
    cursor?: FuelDispenseLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FuelDispenseLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FuelDispenseLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FuelDispenseLogs.
     */
    distinct?: FuelDispenseLogScalarFieldEnum | FuelDispenseLogScalarFieldEnum[]
  }

  /**
   * FuelDispenseLog create
   */
  export type FuelDispenseLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * The data needed to create a FuelDispenseLog.
     */
    data: XOR<FuelDispenseLogCreateInput, FuelDispenseLogUncheckedCreateInput>
  }

  /**
   * FuelDispenseLog createMany
   */
  export type FuelDispenseLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FuelDispenseLogs.
     */
    data: FuelDispenseLogCreateManyInput | FuelDispenseLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FuelDispenseLog createManyAndReturn
   */
  export type FuelDispenseLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * The data used to create many FuelDispenseLogs.
     */
    data: FuelDispenseLogCreateManyInput | FuelDispenseLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * FuelDispenseLog update
   */
  export type FuelDispenseLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * The data needed to update a FuelDispenseLog.
     */
    data: XOR<FuelDispenseLogUpdateInput, FuelDispenseLogUncheckedUpdateInput>
    /**
     * Choose, which FuelDispenseLog to update.
     */
    where: FuelDispenseLogWhereUniqueInput
  }

  /**
   * FuelDispenseLog updateMany
   */
  export type FuelDispenseLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FuelDispenseLogs.
     */
    data: XOR<FuelDispenseLogUpdateManyMutationInput, FuelDispenseLogUncheckedUpdateManyInput>
    /**
     * Filter which FuelDispenseLogs to update
     */
    where?: FuelDispenseLogWhereInput
    /**
     * Limit how many FuelDispenseLogs to update.
     */
    limit?: number
  }

  /**
   * FuelDispenseLog updateManyAndReturn
   */
  export type FuelDispenseLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * The data used to update FuelDispenseLogs.
     */
    data: XOR<FuelDispenseLogUpdateManyMutationInput, FuelDispenseLogUncheckedUpdateManyInput>
    /**
     * Filter which FuelDispenseLogs to update
     */
    where?: FuelDispenseLogWhereInput
    /**
     * Limit how many FuelDispenseLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * FuelDispenseLog upsert
   */
  export type FuelDispenseLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * The filter to search for the FuelDispenseLog to update in case it exists.
     */
    where: FuelDispenseLogWhereUniqueInput
    /**
     * In case the FuelDispenseLog found by the `where` argument doesn't exist, create a new FuelDispenseLog with this data.
     */
    create: XOR<FuelDispenseLogCreateInput, FuelDispenseLogUncheckedCreateInput>
    /**
     * In case the FuelDispenseLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FuelDispenseLogUpdateInput, FuelDispenseLogUncheckedUpdateInput>
  }

  /**
   * FuelDispenseLog delete
   */
  export type FuelDispenseLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
    /**
     * Filter which FuelDispenseLog to delete.
     */
    where: FuelDispenseLogWhereUniqueInput
  }

  /**
   * FuelDispenseLog deleteMany
   */
  export type FuelDispenseLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FuelDispenseLogs to delete
     */
    where?: FuelDispenseLogWhereInput
    /**
     * Limit how many FuelDispenseLogs to delete.
     */
    limit?: number
  }

  /**
   * FuelDispenseLog without action
   */
  export type FuelDispenseLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FuelDispenseLog
     */
    select?: FuelDispenseLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FuelDispenseLog
     */
    omit?: FuelDispenseLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FuelDispenseLogInclude<ExtArgs> | null
  }


  /**
   * Model RawMaterialRecord
   */

  export type AggregateRawMaterialRecord = {
    _count: RawMaterialRecordCountAggregateOutputType | null
    _avg: RawMaterialRecordAvgAggregateOutputType | null
    _sum: RawMaterialRecordSumAggregateOutputType | null
    _min: RawMaterialRecordMinAggregateOutputType | null
    _max: RawMaterialRecordMaxAggregateOutputType | null
  }

  export type RawMaterialRecordAvgAggregateOutputType = {
    quantity: Decimal | null
  }

  export type RawMaterialRecordSumAggregateOutputType = {
    quantity: Decimal | null
  }

  export type RawMaterialRecordMinAggregateOutputType = {
    id: string | null
    materialName: string | null
    quantity: Decimal | null
    vehicleNo: string | null
    remarks: string | null
    recordedAt: Date | null
  }

  export type RawMaterialRecordMaxAggregateOutputType = {
    id: string | null
    materialName: string | null
    quantity: Decimal | null
    vehicleNo: string | null
    remarks: string | null
    recordedAt: Date | null
  }

  export type RawMaterialRecordCountAggregateOutputType = {
    id: number
    materialName: number
    quantity: number
    vehicleNo: number
    remarks: number
    recordedAt: number
    _all: number
  }


  export type RawMaterialRecordAvgAggregateInputType = {
    quantity?: true
  }

  export type RawMaterialRecordSumAggregateInputType = {
    quantity?: true
  }

  export type RawMaterialRecordMinAggregateInputType = {
    id?: true
    materialName?: true
    quantity?: true
    vehicleNo?: true
    remarks?: true
    recordedAt?: true
  }

  export type RawMaterialRecordMaxAggregateInputType = {
    id?: true
    materialName?: true
    quantity?: true
    vehicleNo?: true
    remarks?: true
    recordedAt?: true
  }

  export type RawMaterialRecordCountAggregateInputType = {
    id?: true
    materialName?: true
    quantity?: true
    vehicleNo?: true
    remarks?: true
    recordedAt?: true
    _all?: true
  }

  export type RawMaterialRecordAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RawMaterialRecord to aggregate.
     */
    where?: RawMaterialRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RawMaterialRecords to fetch.
     */
    orderBy?: RawMaterialRecordOrderByWithRelationInput | RawMaterialRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RawMaterialRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RawMaterialRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RawMaterialRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RawMaterialRecords
    **/
    _count?: true | RawMaterialRecordCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RawMaterialRecordAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RawMaterialRecordSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RawMaterialRecordMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RawMaterialRecordMaxAggregateInputType
  }

  export type GetRawMaterialRecordAggregateType<T extends RawMaterialRecordAggregateArgs> = {
        [P in keyof T & keyof AggregateRawMaterialRecord]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRawMaterialRecord[P]>
      : GetScalarType<T[P], AggregateRawMaterialRecord[P]>
  }




  export type RawMaterialRecordGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RawMaterialRecordWhereInput
    orderBy?: RawMaterialRecordOrderByWithAggregationInput | RawMaterialRecordOrderByWithAggregationInput[]
    by: RawMaterialRecordScalarFieldEnum[] | RawMaterialRecordScalarFieldEnum
    having?: RawMaterialRecordScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RawMaterialRecordCountAggregateInputType | true
    _avg?: RawMaterialRecordAvgAggregateInputType
    _sum?: RawMaterialRecordSumAggregateInputType
    _min?: RawMaterialRecordMinAggregateInputType
    _max?: RawMaterialRecordMaxAggregateInputType
  }

  export type RawMaterialRecordGroupByOutputType = {
    id: string
    materialName: string
    quantity: Decimal
    vehicleNo: string | null
    remarks: string | null
    recordedAt: Date
    _count: RawMaterialRecordCountAggregateOutputType | null
    _avg: RawMaterialRecordAvgAggregateOutputType | null
    _sum: RawMaterialRecordSumAggregateOutputType | null
    _min: RawMaterialRecordMinAggregateOutputType | null
    _max: RawMaterialRecordMaxAggregateOutputType | null
  }

  type GetRawMaterialRecordGroupByPayload<T extends RawMaterialRecordGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RawMaterialRecordGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RawMaterialRecordGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RawMaterialRecordGroupByOutputType[P]>
            : GetScalarType<T[P], RawMaterialRecordGroupByOutputType[P]>
        }
      >
    >


  export type RawMaterialRecordSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materialName?: boolean
    quantity?: boolean
    vehicleNo?: boolean
    remarks?: boolean
    recordedAt?: boolean
  }, ExtArgs["result"]["rawMaterialRecord"]>

  export type RawMaterialRecordSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materialName?: boolean
    quantity?: boolean
    vehicleNo?: boolean
    remarks?: boolean
    recordedAt?: boolean
  }, ExtArgs["result"]["rawMaterialRecord"]>

  export type RawMaterialRecordSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    materialName?: boolean
    quantity?: boolean
    vehicleNo?: boolean
    remarks?: boolean
    recordedAt?: boolean
  }, ExtArgs["result"]["rawMaterialRecord"]>

  export type RawMaterialRecordSelectScalar = {
    id?: boolean
    materialName?: boolean
    quantity?: boolean
    vehicleNo?: boolean
    remarks?: boolean
    recordedAt?: boolean
  }

  export type RawMaterialRecordOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "materialName" | "quantity" | "vehicleNo" | "remarks" | "recordedAt", ExtArgs["result"]["rawMaterialRecord"]>

  export type $RawMaterialRecordPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RawMaterialRecord"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      materialName: string
      quantity: Prisma.Decimal
      vehicleNo: string | null
      remarks: string | null
      recordedAt: Date
    }, ExtArgs["result"]["rawMaterialRecord"]>
    composites: {}
  }

  type RawMaterialRecordGetPayload<S extends boolean | null | undefined | RawMaterialRecordDefaultArgs> = $Result.GetResult<Prisma.$RawMaterialRecordPayload, S>

  type RawMaterialRecordCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RawMaterialRecordFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RawMaterialRecordCountAggregateInputType | true
    }

  export interface RawMaterialRecordDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RawMaterialRecord'], meta: { name: 'RawMaterialRecord' } }
    /**
     * Find zero or one RawMaterialRecord that matches the filter.
     * @param {RawMaterialRecordFindUniqueArgs} args - Arguments to find a RawMaterialRecord
     * @example
     * // Get one RawMaterialRecord
     * const rawMaterialRecord = await prisma.rawMaterialRecord.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RawMaterialRecordFindUniqueArgs>(args: SelectSubset<T, RawMaterialRecordFindUniqueArgs<ExtArgs>>): Prisma__RawMaterialRecordClient<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one RawMaterialRecord that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RawMaterialRecordFindUniqueOrThrowArgs} args - Arguments to find a RawMaterialRecord
     * @example
     * // Get one RawMaterialRecord
     * const rawMaterialRecord = await prisma.rawMaterialRecord.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RawMaterialRecordFindUniqueOrThrowArgs>(args: SelectSubset<T, RawMaterialRecordFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RawMaterialRecordClient<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RawMaterialRecord that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialRecordFindFirstArgs} args - Arguments to find a RawMaterialRecord
     * @example
     * // Get one RawMaterialRecord
     * const rawMaterialRecord = await prisma.rawMaterialRecord.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RawMaterialRecordFindFirstArgs>(args?: SelectSubset<T, RawMaterialRecordFindFirstArgs<ExtArgs>>): Prisma__RawMaterialRecordClient<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first RawMaterialRecord that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialRecordFindFirstOrThrowArgs} args - Arguments to find a RawMaterialRecord
     * @example
     * // Get one RawMaterialRecord
     * const rawMaterialRecord = await prisma.rawMaterialRecord.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RawMaterialRecordFindFirstOrThrowArgs>(args?: SelectSubset<T, RawMaterialRecordFindFirstOrThrowArgs<ExtArgs>>): Prisma__RawMaterialRecordClient<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more RawMaterialRecords that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialRecordFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RawMaterialRecords
     * const rawMaterialRecords = await prisma.rawMaterialRecord.findMany()
     * 
     * // Get first 10 RawMaterialRecords
     * const rawMaterialRecords = await prisma.rawMaterialRecord.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const rawMaterialRecordWithIdOnly = await prisma.rawMaterialRecord.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RawMaterialRecordFindManyArgs>(args?: SelectSubset<T, RawMaterialRecordFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a RawMaterialRecord.
     * @param {RawMaterialRecordCreateArgs} args - Arguments to create a RawMaterialRecord.
     * @example
     * // Create one RawMaterialRecord
     * const RawMaterialRecord = await prisma.rawMaterialRecord.create({
     *   data: {
     *     // ... data to create a RawMaterialRecord
     *   }
     * })
     * 
     */
    create<T extends RawMaterialRecordCreateArgs>(args: SelectSubset<T, RawMaterialRecordCreateArgs<ExtArgs>>): Prisma__RawMaterialRecordClient<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many RawMaterialRecords.
     * @param {RawMaterialRecordCreateManyArgs} args - Arguments to create many RawMaterialRecords.
     * @example
     * // Create many RawMaterialRecords
     * const rawMaterialRecord = await prisma.rawMaterialRecord.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RawMaterialRecordCreateManyArgs>(args?: SelectSubset<T, RawMaterialRecordCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RawMaterialRecords and returns the data saved in the database.
     * @param {RawMaterialRecordCreateManyAndReturnArgs} args - Arguments to create many RawMaterialRecords.
     * @example
     * // Create many RawMaterialRecords
     * const rawMaterialRecord = await prisma.rawMaterialRecord.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RawMaterialRecords and only return the `id`
     * const rawMaterialRecordWithIdOnly = await prisma.rawMaterialRecord.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RawMaterialRecordCreateManyAndReturnArgs>(args?: SelectSubset<T, RawMaterialRecordCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a RawMaterialRecord.
     * @param {RawMaterialRecordDeleteArgs} args - Arguments to delete one RawMaterialRecord.
     * @example
     * // Delete one RawMaterialRecord
     * const RawMaterialRecord = await prisma.rawMaterialRecord.delete({
     *   where: {
     *     // ... filter to delete one RawMaterialRecord
     *   }
     * })
     * 
     */
    delete<T extends RawMaterialRecordDeleteArgs>(args: SelectSubset<T, RawMaterialRecordDeleteArgs<ExtArgs>>): Prisma__RawMaterialRecordClient<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one RawMaterialRecord.
     * @param {RawMaterialRecordUpdateArgs} args - Arguments to update one RawMaterialRecord.
     * @example
     * // Update one RawMaterialRecord
     * const rawMaterialRecord = await prisma.rawMaterialRecord.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RawMaterialRecordUpdateArgs>(args: SelectSubset<T, RawMaterialRecordUpdateArgs<ExtArgs>>): Prisma__RawMaterialRecordClient<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more RawMaterialRecords.
     * @param {RawMaterialRecordDeleteManyArgs} args - Arguments to filter RawMaterialRecords to delete.
     * @example
     * // Delete a few RawMaterialRecords
     * const { count } = await prisma.rawMaterialRecord.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RawMaterialRecordDeleteManyArgs>(args?: SelectSubset<T, RawMaterialRecordDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RawMaterialRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialRecordUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RawMaterialRecords
     * const rawMaterialRecord = await prisma.rawMaterialRecord.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RawMaterialRecordUpdateManyArgs>(args: SelectSubset<T, RawMaterialRecordUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RawMaterialRecords and returns the data updated in the database.
     * @param {RawMaterialRecordUpdateManyAndReturnArgs} args - Arguments to update many RawMaterialRecords.
     * @example
     * // Update many RawMaterialRecords
     * const rawMaterialRecord = await prisma.rawMaterialRecord.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more RawMaterialRecords and only return the `id`
     * const rawMaterialRecordWithIdOnly = await prisma.rawMaterialRecord.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RawMaterialRecordUpdateManyAndReturnArgs>(args: SelectSubset<T, RawMaterialRecordUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one RawMaterialRecord.
     * @param {RawMaterialRecordUpsertArgs} args - Arguments to update or create a RawMaterialRecord.
     * @example
     * // Update or create a RawMaterialRecord
     * const rawMaterialRecord = await prisma.rawMaterialRecord.upsert({
     *   create: {
     *     // ... data to create a RawMaterialRecord
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RawMaterialRecord we want to update
     *   }
     * })
     */
    upsert<T extends RawMaterialRecordUpsertArgs>(args: SelectSubset<T, RawMaterialRecordUpsertArgs<ExtArgs>>): Prisma__RawMaterialRecordClient<$Result.GetResult<Prisma.$RawMaterialRecordPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of RawMaterialRecords.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialRecordCountArgs} args - Arguments to filter RawMaterialRecords to count.
     * @example
     * // Count the number of RawMaterialRecords
     * const count = await prisma.rawMaterialRecord.count({
     *   where: {
     *     // ... the filter for the RawMaterialRecords we want to count
     *   }
     * })
    **/
    count<T extends RawMaterialRecordCountArgs>(
      args?: Subset<T, RawMaterialRecordCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RawMaterialRecordCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RawMaterialRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialRecordAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RawMaterialRecordAggregateArgs>(args: Subset<T, RawMaterialRecordAggregateArgs>): Prisma.PrismaPromise<GetRawMaterialRecordAggregateType<T>>

    /**
     * Group by RawMaterialRecord.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RawMaterialRecordGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RawMaterialRecordGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RawMaterialRecordGroupByArgs['orderBy'] }
        : { orderBy?: RawMaterialRecordGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RawMaterialRecordGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRawMaterialRecordGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RawMaterialRecord model
   */
  readonly fields: RawMaterialRecordFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RawMaterialRecord.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RawMaterialRecordClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RawMaterialRecord model
   */
  interface RawMaterialRecordFieldRefs {
    readonly id: FieldRef<"RawMaterialRecord", 'String'>
    readonly materialName: FieldRef<"RawMaterialRecord", 'String'>
    readonly quantity: FieldRef<"RawMaterialRecord", 'Decimal'>
    readonly vehicleNo: FieldRef<"RawMaterialRecord", 'String'>
    readonly remarks: FieldRef<"RawMaterialRecord", 'String'>
    readonly recordedAt: FieldRef<"RawMaterialRecord", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RawMaterialRecord findUnique
   */
  export type RawMaterialRecordFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * Filter, which RawMaterialRecord to fetch.
     */
    where: RawMaterialRecordWhereUniqueInput
  }

  /**
   * RawMaterialRecord findUniqueOrThrow
   */
  export type RawMaterialRecordFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * Filter, which RawMaterialRecord to fetch.
     */
    where: RawMaterialRecordWhereUniqueInput
  }

  /**
   * RawMaterialRecord findFirst
   */
  export type RawMaterialRecordFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * Filter, which RawMaterialRecord to fetch.
     */
    where?: RawMaterialRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RawMaterialRecords to fetch.
     */
    orderBy?: RawMaterialRecordOrderByWithRelationInput | RawMaterialRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RawMaterialRecords.
     */
    cursor?: RawMaterialRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RawMaterialRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RawMaterialRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RawMaterialRecords.
     */
    distinct?: RawMaterialRecordScalarFieldEnum | RawMaterialRecordScalarFieldEnum[]
  }

  /**
   * RawMaterialRecord findFirstOrThrow
   */
  export type RawMaterialRecordFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * Filter, which RawMaterialRecord to fetch.
     */
    where?: RawMaterialRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RawMaterialRecords to fetch.
     */
    orderBy?: RawMaterialRecordOrderByWithRelationInput | RawMaterialRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RawMaterialRecords.
     */
    cursor?: RawMaterialRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RawMaterialRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RawMaterialRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RawMaterialRecords.
     */
    distinct?: RawMaterialRecordScalarFieldEnum | RawMaterialRecordScalarFieldEnum[]
  }

  /**
   * RawMaterialRecord findMany
   */
  export type RawMaterialRecordFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * Filter, which RawMaterialRecords to fetch.
     */
    where?: RawMaterialRecordWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RawMaterialRecords to fetch.
     */
    orderBy?: RawMaterialRecordOrderByWithRelationInput | RawMaterialRecordOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RawMaterialRecords.
     */
    cursor?: RawMaterialRecordWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RawMaterialRecords from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RawMaterialRecords.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RawMaterialRecords.
     */
    distinct?: RawMaterialRecordScalarFieldEnum | RawMaterialRecordScalarFieldEnum[]
  }

  /**
   * RawMaterialRecord create
   */
  export type RawMaterialRecordCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * The data needed to create a RawMaterialRecord.
     */
    data: XOR<RawMaterialRecordCreateInput, RawMaterialRecordUncheckedCreateInput>
  }

  /**
   * RawMaterialRecord createMany
   */
  export type RawMaterialRecordCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RawMaterialRecords.
     */
    data: RawMaterialRecordCreateManyInput | RawMaterialRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RawMaterialRecord createManyAndReturn
   */
  export type RawMaterialRecordCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * The data used to create many RawMaterialRecords.
     */
    data: RawMaterialRecordCreateManyInput | RawMaterialRecordCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RawMaterialRecord update
   */
  export type RawMaterialRecordUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * The data needed to update a RawMaterialRecord.
     */
    data: XOR<RawMaterialRecordUpdateInput, RawMaterialRecordUncheckedUpdateInput>
    /**
     * Choose, which RawMaterialRecord to update.
     */
    where: RawMaterialRecordWhereUniqueInput
  }

  /**
   * RawMaterialRecord updateMany
   */
  export type RawMaterialRecordUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RawMaterialRecords.
     */
    data: XOR<RawMaterialRecordUpdateManyMutationInput, RawMaterialRecordUncheckedUpdateManyInput>
    /**
     * Filter which RawMaterialRecords to update
     */
    where?: RawMaterialRecordWhereInput
    /**
     * Limit how many RawMaterialRecords to update.
     */
    limit?: number
  }

  /**
   * RawMaterialRecord updateManyAndReturn
   */
  export type RawMaterialRecordUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * The data used to update RawMaterialRecords.
     */
    data: XOR<RawMaterialRecordUpdateManyMutationInput, RawMaterialRecordUncheckedUpdateManyInput>
    /**
     * Filter which RawMaterialRecords to update
     */
    where?: RawMaterialRecordWhereInput
    /**
     * Limit how many RawMaterialRecords to update.
     */
    limit?: number
  }

  /**
   * RawMaterialRecord upsert
   */
  export type RawMaterialRecordUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * The filter to search for the RawMaterialRecord to update in case it exists.
     */
    where: RawMaterialRecordWhereUniqueInput
    /**
     * In case the RawMaterialRecord found by the `where` argument doesn't exist, create a new RawMaterialRecord with this data.
     */
    create: XOR<RawMaterialRecordCreateInput, RawMaterialRecordUncheckedCreateInput>
    /**
     * In case the RawMaterialRecord was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RawMaterialRecordUpdateInput, RawMaterialRecordUncheckedUpdateInput>
  }

  /**
   * RawMaterialRecord delete
   */
  export type RawMaterialRecordDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
    /**
     * Filter which RawMaterialRecord to delete.
     */
    where: RawMaterialRecordWhereUniqueInput
  }

  /**
   * RawMaterialRecord deleteMany
   */
  export type RawMaterialRecordDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RawMaterialRecords to delete
     */
    where?: RawMaterialRecordWhereInput
    /**
     * Limit how many RawMaterialRecords to delete.
     */
    limit?: number
  }

  /**
   * RawMaterialRecord without action
   */
  export type RawMaterialRecordDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RawMaterialRecord
     */
    select?: RawMaterialRecordSelect<ExtArgs> | null
    /**
     * Omit specific fields from the RawMaterialRecord
     */
    omit?: RawMaterialRecordOmit<ExtArgs> | null
  }


  /**
   * Model Order
   */

  export type AggregateOrder = {
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  export type OrderAvgAggregateOutputType = {
    quantity: Decimal | null
  }

  export type OrderSumAggregateOutputType = {
    quantity: Decimal | null
  }

  export type OrderMinAggregateOutputType = {
    id: string | null
    productName: string | null
    productCode: string | null
    size: string | null
    quantity: Decimal | null
    details: string | null
    usedFor: string | null
    orderedBy: string | null
    orderPlacedAt: Date | null
    receivedAt: Date | null
    remarks: string | null
    comments: string | null
    createdAt: Date | null
  }

  export type OrderMaxAggregateOutputType = {
    id: string | null
    productName: string | null
    productCode: string | null
    size: string | null
    quantity: Decimal | null
    details: string | null
    usedFor: string | null
    orderedBy: string | null
    orderPlacedAt: Date | null
    receivedAt: Date | null
    remarks: string | null
    comments: string | null
    createdAt: Date | null
  }

  export type OrderCountAggregateOutputType = {
    id: number
    productName: number
    productCode: number
    size: number
    quantity: number
    details: number
    usedFor: number
    orderedBy: number
    orderPlacedAt: number
    receivedAt: number
    remarks: number
    comments: number
    createdAt: number
    _all: number
  }


  export type OrderAvgAggregateInputType = {
    quantity?: true
  }

  export type OrderSumAggregateInputType = {
    quantity?: true
  }

  export type OrderMinAggregateInputType = {
    id?: true
    productName?: true
    productCode?: true
    size?: true
    quantity?: true
    details?: true
    usedFor?: true
    orderedBy?: true
    orderPlacedAt?: true
    receivedAt?: true
    remarks?: true
    comments?: true
    createdAt?: true
  }

  export type OrderMaxAggregateInputType = {
    id?: true
    productName?: true
    productCode?: true
    size?: true
    quantity?: true
    details?: true
    usedFor?: true
    orderedBy?: true
    orderPlacedAt?: true
    receivedAt?: true
    remarks?: true
    comments?: true
    createdAt?: true
  }

  export type OrderCountAggregateInputType = {
    id?: true
    productName?: true
    productCode?: true
    size?: true
    quantity?: true
    details?: true
    usedFor?: true
    orderedBy?: true
    orderPlacedAt?: true
    receivedAt?: true
    remarks?: true
    comments?: true
    createdAt?: true
    _all?: true
  }

  export type OrderAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Order to aggregate.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Orders
    **/
    _count?: true | OrderCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OrderAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OrderSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OrderMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OrderMaxAggregateInputType
  }

  export type GetOrderAggregateType<T extends OrderAggregateArgs> = {
        [P in keyof T & keyof AggregateOrder]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOrder[P]>
      : GetScalarType<T[P], AggregateOrder[P]>
  }




  export type OrderGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OrderWhereInput
    orderBy?: OrderOrderByWithAggregationInput | OrderOrderByWithAggregationInput[]
    by: OrderScalarFieldEnum[] | OrderScalarFieldEnum
    having?: OrderScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OrderCountAggregateInputType | true
    _avg?: OrderAvgAggregateInputType
    _sum?: OrderSumAggregateInputType
    _min?: OrderMinAggregateInputType
    _max?: OrderMaxAggregateInputType
  }

  export type OrderGroupByOutputType = {
    id: string
    productName: string
    productCode: string | null
    size: string | null
    quantity: Decimal
    details: string | null
    usedFor: string | null
    orderedBy: string
    orderPlacedAt: Date
    receivedAt: Date | null
    remarks: string | null
    comments: string | null
    createdAt: Date
    _count: OrderCountAggregateOutputType | null
    _avg: OrderAvgAggregateOutputType | null
    _sum: OrderSumAggregateOutputType | null
    _min: OrderMinAggregateOutputType | null
    _max: OrderMaxAggregateOutputType | null
  }

  type GetOrderGroupByPayload<T extends OrderGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OrderGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OrderGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OrderGroupByOutputType[P]>
            : GetScalarType<T[P], OrderGroupByOutputType[P]>
        }
      >
    >


  export type OrderSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productName?: boolean
    productCode?: boolean
    size?: boolean
    quantity?: boolean
    details?: boolean
    usedFor?: boolean
    orderedBy?: boolean
    orderPlacedAt?: boolean
    receivedAt?: boolean
    remarks?: boolean
    comments?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["order"]>

  export type OrderSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productName?: boolean
    productCode?: boolean
    size?: boolean
    quantity?: boolean
    details?: boolean
    usedFor?: boolean
    orderedBy?: boolean
    orderPlacedAt?: boolean
    receivedAt?: boolean
    remarks?: boolean
    comments?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["order"]>

  export type OrderSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    productName?: boolean
    productCode?: boolean
    size?: boolean
    quantity?: boolean
    details?: boolean
    usedFor?: boolean
    orderedBy?: boolean
    orderPlacedAt?: boolean
    receivedAt?: boolean
    remarks?: boolean
    comments?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["order"]>

  export type OrderSelectScalar = {
    id?: boolean
    productName?: boolean
    productCode?: boolean
    size?: boolean
    quantity?: boolean
    details?: boolean
    usedFor?: boolean
    orderedBy?: boolean
    orderPlacedAt?: boolean
    receivedAt?: boolean
    remarks?: boolean
    comments?: boolean
    createdAt?: boolean
  }

  export type OrderOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "productName" | "productCode" | "size" | "quantity" | "details" | "usedFor" | "orderedBy" | "orderPlacedAt" | "receivedAt" | "remarks" | "comments" | "createdAt", ExtArgs["result"]["order"]>

  export type $OrderPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Order"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      productName: string
      productCode: string | null
      size: string | null
      quantity: Prisma.Decimal
      details: string | null
      usedFor: string | null
      orderedBy: string
      orderPlacedAt: Date
      receivedAt: Date | null
      remarks: string | null
      comments: string | null
      createdAt: Date
    }, ExtArgs["result"]["order"]>
    composites: {}
  }

  type OrderGetPayload<S extends boolean | null | undefined | OrderDefaultArgs> = $Result.GetResult<Prisma.$OrderPayload, S>

  type OrderCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<OrderFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: OrderCountAggregateInputType | true
    }

  export interface OrderDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Order'], meta: { name: 'Order' } }
    /**
     * Find zero or one Order that matches the filter.
     * @param {OrderFindUniqueArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OrderFindUniqueArgs>(args: SelectSubset<T, OrderFindUniqueArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Order that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {OrderFindUniqueOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OrderFindUniqueOrThrowArgs>(args: SelectSubset<T, OrderFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OrderFindFirstArgs>(args?: SelectSubset<T, OrderFindFirstArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Order that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindFirstOrThrowArgs} args - Arguments to find a Order
     * @example
     * // Get one Order
     * const order = await prisma.order.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OrderFindFirstOrThrowArgs>(args?: SelectSubset<T, OrderFindFirstOrThrowArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Orders that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Orders
     * const orders = await prisma.order.findMany()
     * 
     * // Get first 10 Orders
     * const orders = await prisma.order.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const orderWithIdOnly = await prisma.order.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OrderFindManyArgs>(args?: SelectSubset<T, OrderFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Order.
     * @param {OrderCreateArgs} args - Arguments to create a Order.
     * @example
     * // Create one Order
     * const Order = await prisma.order.create({
     *   data: {
     *     // ... data to create a Order
     *   }
     * })
     * 
     */
    create<T extends OrderCreateArgs>(args: SelectSubset<T, OrderCreateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Orders.
     * @param {OrderCreateManyArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OrderCreateManyArgs>(args?: SelectSubset<T, OrderCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Orders and returns the data saved in the database.
     * @param {OrderCreateManyAndReturnArgs} args - Arguments to create many Orders.
     * @example
     * // Create many Orders
     * const order = await prisma.order.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OrderCreateManyAndReturnArgs>(args?: SelectSubset<T, OrderCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Order.
     * @param {OrderDeleteArgs} args - Arguments to delete one Order.
     * @example
     * // Delete one Order
     * const Order = await prisma.order.delete({
     *   where: {
     *     // ... filter to delete one Order
     *   }
     * })
     * 
     */
    delete<T extends OrderDeleteArgs>(args: SelectSubset<T, OrderDeleteArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Order.
     * @param {OrderUpdateArgs} args - Arguments to update one Order.
     * @example
     * // Update one Order
     * const order = await prisma.order.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OrderUpdateArgs>(args: SelectSubset<T, OrderUpdateArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Orders.
     * @param {OrderDeleteManyArgs} args - Arguments to filter Orders to delete.
     * @example
     * // Delete a few Orders
     * const { count } = await prisma.order.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OrderDeleteManyArgs>(args?: SelectSubset<T, OrderDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OrderUpdateManyArgs>(args: SelectSubset<T, OrderUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Orders and returns the data updated in the database.
     * @param {OrderUpdateManyAndReturnArgs} args - Arguments to update many Orders.
     * @example
     * // Update many Orders
     * const order = await prisma.order.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Orders and only return the `id`
     * const orderWithIdOnly = await prisma.order.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends OrderUpdateManyAndReturnArgs>(args: SelectSubset<T, OrderUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Order.
     * @param {OrderUpsertArgs} args - Arguments to update or create a Order.
     * @example
     * // Update or create a Order
     * const order = await prisma.order.upsert({
     *   create: {
     *     // ... data to create a Order
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Order we want to update
     *   }
     * })
     */
    upsert<T extends OrderUpsertArgs>(args: SelectSubset<T, OrderUpsertArgs<ExtArgs>>): Prisma__OrderClient<$Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Orders.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderCountArgs} args - Arguments to filter Orders to count.
     * @example
     * // Count the number of Orders
     * const count = await prisma.order.count({
     *   where: {
     *     // ... the filter for the Orders we want to count
     *   }
     * })
    **/
    count<T extends OrderCountArgs>(
      args?: Subset<T, OrderCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OrderCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OrderAggregateArgs>(args: Subset<T, OrderAggregateArgs>): Prisma.PrismaPromise<GetOrderAggregateType<T>>

    /**
     * Group by Order.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OrderGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OrderGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OrderGroupByArgs['orderBy'] }
        : { orderBy?: OrderGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OrderGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOrderGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Order model
   */
  readonly fields: OrderFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Order.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OrderClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Order model
   */
  interface OrderFieldRefs {
    readonly id: FieldRef<"Order", 'String'>
    readonly productName: FieldRef<"Order", 'String'>
    readonly productCode: FieldRef<"Order", 'String'>
    readonly size: FieldRef<"Order", 'String'>
    readonly quantity: FieldRef<"Order", 'Decimal'>
    readonly details: FieldRef<"Order", 'String'>
    readonly usedFor: FieldRef<"Order", 'String'>
    readonly orderedBy: FieldRef<"Order", 'String'>
    readonly orderPlacedAt: FieldRef<"Order", 'DateTime'>
    readonly receivedAt: FieldRef<"Order", 'DateTime'>
    readonly remarks: FieldRef<"Order", 'String'>
    readonly comments: FieldRef<"Order", 'String'>
    readonly createdAt: FieldRef<"Order", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Order findUnique
   */
  export type OrderFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findUniqueOrThrow
   */
  export type OrderFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order findFirst
   */
  export type OrderFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findFirstOrThrow
   */
  export type OrderFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Filter, which Order to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order findMany
   */
  export type OrderFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Filter, which Orders to fetch.
     */
    where?: OrderWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Orders to fetch.
     */
    orderBy?: OrderOrderByWithRelationInput | OrderOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Orders.
     */
    cursor?: OrderWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Orders from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Orders.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Orders.
     */
    distinct?: OrderScalarFieldEnum | OrderScalarFieldEnum[]
  }

  /**
   * Order create
   */
  export type OrderCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data needed to create a Order.
     */
    data: XOR<OrderCreateInput, OrderUncheckedCreateInput>
  }

  /**
   * Order createMany
   */
  export type OrderCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order createManyAndReturn
   */
  export type OrderCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to create many Orders.
     */
    data: OrderCreateManyInput | OrderCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Order update
   */
  export type OrderUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data needed to update a Order.
     */
    data: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
    /**
     * Choose, which Order to update.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order updateMany
   */
  export type OrderUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order updateManyAndReturn
   */
  export type OrderUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The data used to update Orders.
     */
    data: XOR<OrderUpdateManyMutationInput, OrderUncheckedUpdateManyInput>
    /**
     * Filter which Orders to update
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to update.
     */
    limit?: number
  }

  /**
   * Order upsert
   */
  export type OrderUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * The filter to search for the Order to update in case it exists.
     */
    where: OrderWhereUniqueInput
    /**
     * In case the Order found by the `where` argument doesn't exist, create a new Order with this data.
     */
    create: XOR<OrderCreateInput, OrderUncheckedCreateInput>
    /**
     * In case the Order was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OrderUpdateInput, OrderUncheckedUpdateInput>
  }

  /**
   * Order delete
   */
  export type OrderDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
    /**
     * Filter which Order to delete.
     */
    where: OrderWhereUniqueInput
  }

  /**
   * Order deleteMany
   */
  export type OrderDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Orders to delete
     */
    where?: OrderWhereInput
    /**
     * Limit how many Orders to delete.
     */
    limit?: number
  }

  /**
   * Order without action
   */
  export type OrderDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Order
     */
    select?: OrderSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Order
     */
    omit?: OrderOmit<ExtArgs> | null
  }


  /**
   * Model MaintenanceReport
   */

  export type AggregateMaintenanceReport = {
    _count: MaintenanceReportCountAggregateOutputType | null
    _avg: MaintenanceReportAvgAggregateOutputType | null
    _sum: MaintenanceReportSumAggregateOutputType | null
    _min: MaintenanceReportMinAggregateOutputType | null
    _max: MaintenanceReportMaxAggregateOutputType | null
  }

  export type MaintenanceReportAvgAggregateOutputType = {
    cost: Decimal | null
  }

  export type MaintenanceReportSumAggregateOutputType = {
    cost: Decimal | null
  }

  export type MaintenanceReportMinAggregateOutputType = {
    id: string | null
    assetId: string | null
    driverName: string | null
    partSerialNo: string | null
    cost: Decimal | null
    remarks: string | null
    verified: boolean | null
    createdAt: Date | null
  }

  export type MaintenanceReportMaxAggregateOutputType = {
    id: string | null
    assetId: string | null
    driverName: string | null
    partSerialNo: string | null
    cost: Decimal | null
    remarks: string | null
    verified: boolean | null
    createdAt: Date | null
  }

  export type MaintenanceReportCountAggregateOutputType = {
    id: number
    assetId: number
    driverName: number
    partSerialNo: number
    cost: number
    remarks: number
    verified: number
    createdAt: number
    _all: number
  }


  export type MaintenanceReportAvgAggregateInputType = {
    cost?: true
  }

  export type MaintenanceReportSumAggregateInputType = {
    cost?: true
  }

  export type MaintenanceReportMinAggregateInputType = {
    id?: true
    assetId?: true
    driverName?: true
    partSerialNo?: true
    cost?: true
    remarks?: true
    verified?: true
    createdAt?: true
  }

  export type MaintenanceReportMaxAggregateInputType = {
    id?: true
    assetId?: true
    driverName?: true
    partSerialNo?: true
    cost?: true
    remarks?: true
    verified?: true
    createdAt?: true
  }

  export type MaintenanceReportCountAggregateInputType = {
    id?: true
    assetId?: true
    driverName?: true
    partSerialNo?: true
    cost?: true
    remarks?: true
    verified?: true
    createdAt?: true
    _all?: true
  }

  export type MaintenanceReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaintenanceReport to aggregate.
     */
    where?: MaintenanceReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaintenanceReports to fetch.
     */
    orderBy?: MaintenanceReportOrderByWithRelationInput | MaintenanceReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MaintenanceReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaintenanceReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaintenanceReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MaintenanceReports
    **/
    _count?: true | MaintenanceReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MaintenanceReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MaintenanceReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MaintenanceReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MaintenanceReportMaxAggregateInputType
  }

  export type GetMaintenanceReportAggregateType<T extends MaintenanceReportAggregateArgs> = {
        [P in keyof T & keyof AggregateMaintenanceReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMaintenanceReport[P]>
      : GetScalarType<T[P], AggregateMaintenanceReport[P]>
  }




  export type MaintenanceReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MaintenanceReportWhereInput
    orderBy?: MaintenanceReportOrderByWithAggregationInput | MaintenanceReportOrderByWithAggregationInput[]
    by: MaintenanceReportScalarFieldEnum[] | MaintenanceReportScalarFieldEnum
    having?: MaintenanceReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MaintenanceReportCountAggregateInputType | true
    _avg?: MaintenanceReportAvgAggregateInputType
    _sum?: MaintenanceReportSumAggregateInputType
    _min?: MaintenanceReportMinAggregateInputType
    _max?: MaintenanceReportMaxAggregateInputType
  }

  export type MaintenanceReportGroupByOutputType = {
    id: string
    assetId: string
    driverName: string | null
    partSerialNo: string | null
    cost: Decimal
    remarks: string | null
    verified: boolean
    createdAt: Date
    _count: MaintenanceReportCountAggregateOutputType | null
    _avg: MaintenanceReportAvgAggregateOutputType | null
    _sum: MaintenanceReportSumAggregateOutputType | null
    _min: MaintenanceReportMinAggregateOutputType | null
    _max: MaintenanceReportMaxAggregateOutputType | null
  }

  type GetMaintenanceReportGroupByPayload<T extends MaintenanceReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MaintenanceReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MaintenanceReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MaintenanceReportGroupByOutputType[P]>
            : GetScalarType<T[P], MaintenanceReportGroupByOutputType[P]>
        }
      >
    >


  export type MaintenanceReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assetId?: boolean
    driverName?: boolean
    partSerialNo?: boolean
    cost?: boolean
    remarks?: boolean
    verified?: boolean
    createdAt?: boolean
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["maintenanceReport"]>

  export type MaintenanceReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assetId?: boolean
    driverName?: boolean
    partSerialNo?: boolean
    cost?: boolean
    remarks?: boolean
    verified?: boolean
    createdAt?: boolean
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["maintenanceReport"]>

  export type MaintenanceReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    assetId?: boolean
    driverName?: boolean
    partSerialNo?: boolean
    cost?: boolean
    remarks?: boolean
    verified?: boolean
    createdAt?: boolean
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["maintenanceReport"]>

  export type MaintenanceReportSelectScalar = {
    id?: boolean
    assetId?: boolean
    driverName?: boolean
    partSerialNo?: boolean
    cost?: boolean
    remarks?: boolean
    verified?: boolean
    createdAt?: boolean
  }

  export type MaintenanceReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "assetId" | "driverName" | "partSerialNo" | "cost" | "remarks" | "verified" | "createdAt", ExtArgs["result"]["maintenanceReport"]>
  export type MaintenanceReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }
  export type MaintenanceReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }
  export type MaintenanceReportIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    asset?: boolean | AssetDefaultArgs<ExtArgs>
  }

  export type $MaintenanceReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MaintenanceReport"
    objects: {
      asset: Prisma.$AssetPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      assetId: string
      driverName: string | null
      partSerialNo: string | null
      cost: Prisma.Decimal
      remarks: string | null
      verified: boolean
      createdAt: Date
    }, ExtArgs["result"]["maintenanceReport"]>
    composites: {}
  }

  type MaintenanceReportGetPayload<S extends boolean | null | undefined | MaintenanceReportDefaultArgs> = $Result.GetResult<Prisma.$MaintenanceReportPayload, S>

  type MaintenanceReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<MaintenanceReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MaintenanceReportCountAggregateInputType | true
    }

  export interface MaintenanceReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MaintenanceReport'], meta: { name: 'MaintenanceReport' } }
    /**
     * Find zero or one MaintenanceReport that matches the filter.
     * @param {MaintenanceReportFindUniqueArgs} args - Arguments to find a MaintenanceReport
     * @example
     * // Get one MaintenanceReport
     * const maintenanceReport = await prisma.maintenanceReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MaintenanceReportFindUniqueArgs>(args: SelectSubset<T, MaintenanceReportFindUniqueArgs<ExtArgs>>): Prisma__MaintenanceReportClient<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one MaintenanceReport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {MaintenanceReportFindUniqueOrThrowArgs} args - Arguments to find a MaintenanceReport
     * @example
     * // Get one MaintenanceReport
     * const maintenanceReport = await prisma.maintenanceReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MaintenanceReportFindUniqueOrThrowArgs>(args: SelectSubset<T, MaintenanceReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MaintenanceReportClient<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaintenanceReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceReportFindFirstArgs} args - Arguments to find a MaintenanceReport
     * @example
     * // Get one MaintenanceReport
     * const maintenanceReport = await prisma.maintenanceReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MaintenanceReportFindFirstArgs>(args?: SelectSubset<T, MaintenanceReportFindFirstArgs<ExtArgs>>): Prisma__MaintenanceReportClient<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first MaintenanceReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceReportFindFirstOrThrowArgs} args - Arguments to find a MaintenanceReport
     * @example
     * // Get one MaintenanceReport
     * const maintenanceReport = await prisma.maintenanceReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MaintenanceReportFindFirstOrThrowArgs>(args?: SelectSubset<T, MaintenanceReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__MaintenanceReportClient<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more MaintenanceReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MaintenanceReports
     * const maintenanceReports = await prisma.maintenanceReport.findMany()
     * 
     * // Get first 10 MaintenanceReports
     * const maintenanceReports = await prisma.maintenanceReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const maintenanceReportWithIdOnly = await prisma.maintenanceReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MaintenanceReportFindManyArgs>(args?: SelectSubset<T, MaintenanceReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a MaintenanceReport.
     * @param {MaintenanceReportCreateArgs} args - Arguments to create a MaintenanceReport.
     * @example
     * // Create one MaintenanceReport
     * const MaintenanceReport = await prisma.maintenanceReport.create({
     *   data: {
     *     // ... data to create a MaintenanceReport
     *   }
     * })
     * 
     */
    create<T extends MaintenanceReportCreateArgs>(args: SelectSubset<T, MaintenanceReportCreateArgs<ExtArgs>>): Prisma__MaintenanceReportClient<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many MaintenanceReports.
     * @param {MaintenanceReportCreateManyArgs} args - Arguments to create many MaintenanceReports.
     * @example
     * // Create many MaintenanceReports
     * const maintenanceReport = await prisma.maintenanceReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MaintenanceReportCreateManyArgs>(args?: SelectSubset<T, MaintenanceReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MaintenanceReports and returns the data saved in the database.
     * @param {MaintenanceReportCreateManyAndReturnArgs} args - Arguments to create many MaintenanceReports.
     * @example
     * // Create many MaintenanceReports
     * const maintenanceReport = await prisma.maintenanceReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MaintenanceReports and only return the `id`
     * const maintenanceReportWithIdOnly = await prisma.maintenanceReport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MaintenanceReportCreateManyAndReturnArgs>(args?: SelectSubset<T, MaintenanceReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a MaintenanceReport.
     * @param {MaintenanceReportDeleteArgs} args - Arguments to delete one MaintenanceReport.
     * @example
     * // Delete one MaintenanceReport
     * const MaintenanceReport = await prisma.maintenanceReport.delete({
     *   where: {
     *     // ... filter to delete one MaintenanceReport
     *   }
     * })
     * 
     */
    delete<T extends MaintenanceReportDeleteArgs>(args: SelectSubset<T, MaintenanceReportDeleteArgs<ExtArgs>>): Prisma__MaintenanceReportClient<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one MaintenanceReport.
     * @param {MaintenanceReportUpdateArgs} args - Arguments to update one MaintenanceReport.
     * @example
     * // Update one MaintenanceReport
     * const maintenanceReport = await prisma.maintenanceReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MaintenanceReportUpdateArgs>(args: SelectSubset<T, MaintenanceReportUpdateArgs<ExtArgs>>): Prisma__MaintenanceReportClient<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more MaintenanceReports.
     * @param {MaintenanceReportDeleteManyArgs} args - Arguments to filter MaintenanceReports to delete.
     * @example
     * // Delete a few MaintenanceReports
     * const { count } = await prisma.maintenanceReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MaintenanceReportDeleteManyArgs>(args?: SelectSubset<T, MaintenanceReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaintenanceReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MaintenanceReports
     * const maintenanceReport = await prisma.maintenanceReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MaintenanceReportUpdateManyArgs>(args: SelectSubset<T, MaintenanceReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MaintenanceReports and returns the data updated in the database.
     * @param {MaintenanceReportUpdateManyAndReturnArgs} args - Arguments to update many MaintenanceReports.
     * @example
     * // Update many MaintenanceReports
     * const maintenanceReport = await prisma.maintenanceReport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more MaintenanceReports and only return the `id`
     * const maintenanceReportWithIdOnly = await prisma.maintenanceReport.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends MaintenanceReportUpdateManyAndReturnArgs>(args: SelectSubset<T, MaintenanceReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one MaintenanceReport.
     * @param {MaintenanceReportUpsertArgs} args - Arguments to update or create a MaintenanceReport.
     * @example
     * // Update or create a MaintenanceReport
     * const maintenanceReport = await prisma.maintenanceReport.upsert({
     *   create: {
     *     // ... data to create a MaintenanceReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MaintenanceReport we want to update
     *   }
     * })
     */
    upsert<T extends MaintenanceReportUpsertArgs>(args: SelectSubset<T, MaintenanceReportUpsertArgs<ExtArgs>>): Prisma__MaintenanceReportClient<$Result.GetResult<Prisma.$MaintenanceReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of MaintenanceReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceReportCountArgs} args - Arguments to filter MaintenanceReports to count.
     * @example
     * // Count the number of MaintenanceReports
     * const count = await prisma.maintenanceReport.count({
     *   where: {
     *     // ... the filter for the MaintenanceReports we want to count
     *   }
     * })
    **/
    count<T extends MaintenanceReportCountArgs>(
      args?: Subset<T, MaintenanceReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MaintenanceReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MaintenanceReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MaintenanceReportAggregateArgs>(args: Subset<T, MaintenanceReportAggregateArgs>): Prisma.PrismaPromise<GetMaintenanceReportAggregateType<T>>

    /**
     * Group by MaintenanceReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MaintenanceReportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MaintenanceReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MaintenanceReportGroupByArgs['orderBy'] }
        : { orderBy?: MaintenanceReportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MaintenanceReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMaintenanceReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MaintenanceReport model
   */
  readonly fields: MaintenanceReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MaintenanceReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MaintenanceReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    asset<T extends AssetDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AssetDefaultArgs<ExtArgs>>): Prisma__AssetClient<$Result.GetResult<Prisma.$AssetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MaintenanceReport model
   */
  interface MaintenanceReportFieldRefs {
    readonly id: FieldRef<"MaintenanceReport", 'String'>
    readonly assetId: FieldRef<"MaintenanceReport", 'String'>
    readonly driverName: FieldRef<"MaintenanceReport", 'String'>
    readonly partSerialNo: FieldRef<"MaintenanceReport", 'String'>
    readonly cost: FieldRef<"MaintenanceReport", 'Decimal'>
    readonly remarks: FieldRef<"MaintenanceReport", 'String'>
    readonly verified: FieldRef<"MaintenanceReport", 'Boolean'>
    readonly createdAt: FieldRef<"MaintenanceReport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MaintenanceReport findUnique
   */
  export type MaintenanceReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceReport to fetch.
     */
    where: MaintenanceReportWhereUniqueInput
  }

  /**
   * MaintenanceReport findUniqueOrThrow
   */
  export type MaintenanceReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceReport to fetch.
     */
    where: MaintenanceReportWhereUniqueInput
  }

  /**
   * MaintenanceReport findFirst
   */
  export type MaintenanceReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceReport to fetch.
     */
    where?: MaintenanceReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaintenanceReports to fetch.
     */
    orderBy?: MaintenanceReportOrderByWithRelationInput | MaintenanceReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaintenanceReports.
     */
    cursor?: MaintenanceReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaintenanceReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaintenanceReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaintenanceReports.
     */
    distinct?: MaintenanceReportScalarFieldEnum | MaintenanceReportScalarFieldEnum[]
  }

  /**
   * MaintenanceReport findFirstOrThrow
   */
  export type MaintenanceReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceReport to fetch.
     */
    where?: MaintenanceReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaintenanceReports to fetch.
     */
    orderBy?: MaintenanceReportOrderByWithRelationInput | MaintenanceReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MaintenanceReports.
     */
    cursor?: MaintenanceReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaintenanceReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaintenanceReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaintenanceReports.
     */
    distinct?: MaintenanceReportScalarFieldEnum | MaintenanceReportScalarFieldEnum[]
  }

  /**
   * MaintenanceReport findMany
   */
  export type MaintenanceReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * Filter, which MaintenanceReports to fetch.
     */
    where?: MaintenanceReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MaintenanceReports to fetch.
     */
    orderBy?: MaintenanceReportOrderByWithRelationInput | MaintenanceReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MaintenanceReports.
     */
    cursor?: MaintenanceReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MaintenanceReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MaintenanceReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MaintenanceReports.
     */
    distinct?: MaintenanceReportScalarFieldEnum | MaintenanceReportScalarFieldEnum[]
  }

  /**
   * MaintenanceReport create
   */
  export type MaintenanceReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * The data needed to create a MaintenanceReport.
     */
    data: XOR<MaintenanceReportCreateInput, MaintenanceReportUncheckedCreateInput>
  }

  /**
   * MaintenanceReport createMany
   */
  export type MaintenanceReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MaintenanceReports.
     */
    data: MaintenanceReportCreateManyInput | MaintenanceReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * MaintenanceReport createManyAndReturn
   */
  export type MaintenanceReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * The data used to create many MaintenanceReports.
     */
    data: MaintenanceReportCreateManyInput | MaintenanceReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MaintenanceReport update
   */
  export type MaintenanceReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * The data needed to update a MaintenanceReport.
     */
    data: XOR<MaintenanceReportUpdateInput, MaintenanceReportUncheckedUpdateInput>
    /**
     * Choose, which MaintenanceReport to update.
     */
    where: MaintenanceReportWhereUniqueInput
  }

  /**
   * MaintenanceReport updateMany
   */
  export type MaintenanceReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MaintenanceReports.
     */
    data: XOR<MaintenanceReportUpdateManyMutationInput, MaintenanceReportUncheckedUpdateManyInput>
    /**
     * Filter which MaintenanceReports to update
     */
    where?: MaintenanceReportWhereInput
    /**
     * Limit how many MaintenanceReports to update.
     */
    limit?: number
  }

  /**
   * MaintenanceReport updateManyAndReturn
   */
  export type MaintenanceReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * The data used to update MaintenanceReports.
     */
    data: XOR<MaintenanceReportUpdateManyMutationInput, MaintenanceReportUncheckedUpdateManyInput>
    /**
     * Filter which MaintenanceReports to update
     */
    where?: MaintenanceReportWhereInput
    /**
     * Limit how many MaintenanceReports to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * MaintenanceReport upsert
   */
  export type MaintenanceReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * The filter to search for the MaintenanceReport to update in case it exists.
     */
    where: MaintenanceReportWhereUniqueInput
    /**
     * In case the MaintenanceReport found by the `where` argument doesn't exist, create a new MaintenanceReport with this data.
     */
    create: XOR<MaintenanceReportCreateInput, MaintenanceReportUncheckedCreateInput>
    /**
     * In case the MaintenanceReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MaintenanceReportUpdateInput, MaintenanceReportUncheckedUpdateInput>
  }

  /**
   * MaintenanceReport delete
   */
  export type MaintenanceReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
    /**
     * Filter which MaintenanceReport to delete.
     */
    where: MaintenanceReportWhereUniqueInput
  }

  /**
   * MaintenanceReport deleteMany
   */
  export type MaintenanceReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MaintenanceReports to delete
     */
    where?: MaintenanceReportWhereInput
    /**
     * Limit how many MaintenanceReports to delete.
     */
    limit?: number
  }

  /**
   * MaintenanceReport without action
   */
  export type MaintenanceReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MaintenanceReport
     */
    select?: MaintenanceReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the MaintenanceReport
     */
    omit?: MaintenanceReportOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MaintenanceReportInclude<ExtArgs> | null
  }


  /**
   * Model PlantReport
   */

  export type AggregatePlantReport = {
    _count: PlantReportCountAggregateOutputType | null
    _min: PlantReportMinAggregateOutputType | null
    _max: PlantReportMaxAggregateOutputType | null
  }

  export type PlantReportMinAggregateOutputType = {
    id: string | null
    date: Date | null
    description: string | null
    remarks: string | null
    componentName: string | null
    componentDetails: string | null
    componentSerialNo: string | null
    maintenanceStart: Date | null
    maintenanceEnd: Date | null
    plantStartTime: Date | null
    plantStopTime: Date | null
    checkedByAdmin: boolean | null
    createdAt: Date | null
  }

  export type PlantReportMaxAggregateOutputType = {
    id: string | null
    date: Date | null
    description: string | null
    remarks: string | null
    componentName: string | null
    componentDetails: string | null
    componentSerialNo: string | null
    maintenanceStart: Date | null
    maintenanceEnd: Date | null
    plantStartTime: Date | null
    plantStopTime: Date | null
    checkedByAdmin: boolean | null
    createdAt: Date | null
  }

  export type PlantReportCountAggregateOutputType = {
    id: number
    date: number
    description: number
    remarks: number
    componentName: number
    componentDetails: number
    componentSerialNo: number
    maintenanceStart: number
    maintenanceEnd: number
    plantStartTime: number
    plantStopTime: number
    checkedByAdmin: number
    createdAt: number
    _all: number
  }


  export type PlantReportMinAggregateInputType = {
    id?: true
    date?: true
    description?: true
    remarks?: true
    componentName?: true
    componentDetails?: true
    componentSerialNo?: true
    maintenanceStart?: true
    maintenanceEnd?: true
    plantStartTime?: true
    plantStopTime?: true
    checkedByAdmin?: true
    createdAt?: true
  }

  export type PlantReportMaxAggregateInputType = {
    id?: true
    date?: true
    description?: true
    remarks?: true
    componentName?: true
    componentDetails?: true
    componentSerialNo?: true
    maintenanceStart?: true
    maintenanceEnd?: true
    plantStartTime?: true
    plantStopTime?: true
    checkedByAdmin?: true
    createdAt?: true
  }

  export type PlantReportCountAggregateInputType = {
    id?: true
    date?: true
    description?: true
    remarks?: true
    componentName?: true
    componentDetails?: true
    componentSerialNo?: true
    maintenanceStart?: true
    maintenanceEnd?: true
    plantStartTime?: true
    plantStopTime?: true
    checkedByAdmin?: true
    createdAt?: true
    _all?: true
  }

  export type PlantReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlantReport to aggregate.
     */
    where?: PlantReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlantReports to fetch.
     */
    orderBy?: PlantReportOrderByWithRelationInput | PlantReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PlantReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlantReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlantReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PlantReports
    **/
    _count?: true | PlantReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PlantReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PlantReportMaxAggregateInputType
  }

  export type GetPlantReportAggregateType<T extends PlantReportAggregateArgs> = {
        [P in keyof T & keyof AggregatePlantReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePlantReport[P]>
      : GetScalarType<T[P], AggregatePlantReport[P]>
  }




  export type PlantReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PlantReportWhereInput
    orderBy?: PlantReportOrderByWithAggregationInput | PlantReportOrderByWithAggregationInput[]
    by: PlantReportScalarFieldEnum[] | PlantReportScalarFieldEnum
    having?: PlantReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PlantReportCountAggregateInputType | true
    _min?: PlantReportMinAggregateInputType
    _max?: PlantReportMaxAggregateInputType
  }

  export type PlantReportGroupByOutputType = {
    id: string
    date: Date
    description: string | null
    remarks: string | null
    componentName: string
    componentDetails: string | null
    componentSerialNo: string | null
    maintenanceStart: Date | null
    maintenanceEnd: Date | null
    plantStartTime: Date | null
    plantStopTime: Date | null
    checkedByAdmin: boolean
    createdAt: Date
    _count: PlantReportCountAggregateOutputType | null
    _min: PlantReportMinAggregateOutputType | null
    _max: PlantReportMaxAggregateOutputType | null
  }

  type GetPlantReportGroupByPayload<T extends PlantReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PlantReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PlantReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PlantReportGroupByOutputType[P]>
            : GetScalarType<T[P], PlantReportGroupByOutputType[P]>
        }
      >
    >


  export type PlantReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    description?: boolean
    remarks?: boolean
    componentName?: boolean
    componentDetails?: boolean
    componentSerialNo?: boolean
    maintenanceStart?: boolean
    maintenanceEnd?: boolean
    plantStartTime?: boolean
    plantStopTime?: boolean
    checkedByAdmin?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["plantReport"]>

  export type PlantReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    description?: boolean
    remarks?: boolean
    componentName?: boolean
    componentDetails?: boolean
    componentSerialNo?: boolean
    maintenanceStart?: boolean
    maintenanceEnd?: boolean
    plantStartTime?: boolean
    plantStopTime?: boolean
    checkedByAdmin?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["plantReport"]>

  export type PlantReportSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    description?: boolean
    remarks?: boolean
    componentName?: boolean
    componentDetails?: boolean
    componentSerialNo?: boolean
    maintenanceStart?: boolean
    maintenanceEnd?: boolean
    plantStartTime?: boolean
    plantStopTime?: boolean
    checkedByAdmin?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["plantReport"]>

  export type PlantReportSelectScalar = {
    id?: boolean
    date?: boolean
    description?: boolean
    remarks?: boolean
    componentName?: boolean
    componentDetails?: boolean
    componentSerialNo?: boolean
    maintenanceStart?: boolean
    maintenanceEnd?: boolean
    plantStartTime?: boolean
    plantStopTime?: boolean
    checkedByAdmin?: boolean
    createdAt?: boolean
  }

  export type PlantReportOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "date" | "description" | "remarks" | "componentName" | "componentDetails" | "componentSerialNo" | "maintenanceStart" | "maintenanceEnd" | "plantStartTime" | "plantStopTime" | "checkedByAdmin" | "createdAt", ExtArgs["result"]["plantReport"]>

  export type $PlantReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PlantReport"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: string
      date: Date
      description: string | null
      remarks: string | null
      componentName: string
      componentDetails: string | null
      componentSerialNo: string | null
      maintenanceStart: Date | null
      maintenanceEnd: Date | null
      plantStartTime: Date | null
      plantStopTime: Date | null
      checkedByAdmin: boolean
      createdAt: Date
    }, ExtArgs["result"]["plantReport"]>
    composites: {}
  }

  type PlantReportGetPayload<S extends boolean | null | undefined | PlantReportDefaultArgs> = $Result.GetResult<Prisma.$PlantReportPayload, S>

  type PlantReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<PlantReportFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: PlantReportCountAggregateInputType | true
    }

  export interface PlantReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PlantReport'], meta: { name: 'PlantReport' } }
    /**
     * Find zero or one PlantReport that matches the filter.
     * @param {PlantReportFindUniqueArgs} args - Arguments to find a PlantReport
     * @example
     * // Get one PlantReport
     * const plantReport = await prisma.plantReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PlantReportFindUniqueArgs>(args: SelectSubset<T, PlantReportFindUniqueArgs<ExtArgs>>): Prisma__PlantReportClient<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one PlantReport that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {PlantReportFindUniqueOrThrowArgs} args - Arguments to find a PlantReport
     * @example
     * // Get one PlantReport
     * const plantReport = await prisma.plantReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PlantReportFindUniqueOrThrowArgs>(args: SelectSubset<T, PlantReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PlantReportClient<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PlantReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlantReportFindFirstArgs} args - Arguments to find a PlantReport
     * @example
     * // Get one PlantReport
     * const plantReport = await prisma.plantReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PlantReportFindFirstArgs>(args?: SelectSubset<T, PlantReportFindFirstArgs<ExtArgs>>): Prisma__PlantReportClient<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first PlantReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlantReportFindFirstOrThrowArgs} args - Arguments to find a PlantReport
     * @example
     * // Get one PlantReport
     * const plantReport = await prisma.plantReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PlantReportFindFirstOrThrowArgs>(args?: SelectSubset<T, PlantReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__PlantReportClient<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more PlantReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlantReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PlantReports
     * const plantReports = await prisma.plantReport.findMany()
     * 
     * // Get first 10 PlantReports
     * const plantReports = await prisma.plantReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const plantReportWithIdOnly = await prisma.plantReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PlantReportFindManyArgs>(args?: SelectSubset<T, PlantReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a PlantReport.
     * @param {PlantReportCreateArgs} args - Arguments to create a PlantReport.
     * @example
     * // Create one PlantReport
     * const PlantReport = await prisma.plantReport.create({
     *   data: {
     *     // ... data to create a PlantReport
     *   }
     * })
     * 
     */
    create<T extends PlantReportCreateArgs>(args: SelectSubset<T, PlantReportCreateArgs<ExtArgs>>): Prisma__PlantReportClient<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many PlantReports.
     * @param {PlantReportCreateManyArgs} args - Arguments to create many PlantReports.
     * @example
     * // Create many PlantReports
     * const plantReport = await prisma.plantReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PlantReportCreateManyArgs>(args?: SelectSubset<T, PlantReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PlantReports and returns the data saved in the database.
     * @param {PlantReportCreateManyAndReturnArgs} args - Arguments to create many PlantReports.
     * @example
     * // Create many PlantReports
     * const plantReport = await prisma.plantReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PlantReports and only return the `id`
     * const plantReportWithIdOnly = await prisma.plantReport.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PlantReportCreateManyAndReturnArgs>(args?: SelectSubset<T, PlantReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a PlantReport.
     * @param {PlantReportDeleteArgs} args - Arguments to delete one PlantReport.
     * @example
     * // Delete one PlantReport
     * const PlantReport = await prisma.plantReport.delete({
     *   where: {
     *     // ... filter to delete one PlantReport
     *   }
     * })
     * 
     */
    delete<T extends PlantReportDeleteArgs>(args: SelectSubset<T, PlantReportDeleteArgs<ExtArgs>>): Prisma__PlantReportClient<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one PlantReport.
     * @param {PlantReportUpdateArgs} args - Arguments to update one PlantReport.
     * @example
     * // Update one PlantReport
     * const plantReport = await prisma.plantReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PlantReportUpdateArgs>(args: SelectSubset<T, PlantReportUpdateArgs<ExtArgs>>): Prisma__PlantReportClient<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more PlantReports.
     * @param {PlantReportDeleteManyArgs} args - Arguments to filter PlantReports to delete.
     * @example
     * // Delete a few PlantReports
     * const { count } = await prisma.plantReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PlantReportDeleteManyArgs>(args?: SelectSubset<T, PlantReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlantReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlantReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PlantReports
     * const plantReport = await prisma.plantReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PlantReportUpdateManyArgs>(args: SelectSubset<T, PlantReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PlantReports and returns the data updated in the database.
     * @param {PlantReportUpdateManyAndReturnArgs} args - Arguments to update many PlantReports.
     * @example
     * // Update many PlantReports
     * const plantReport = await prisma.plantReport.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more PlantReports and only return the `id`
     * const plantReportWithIdOnly = await prisma.plantReport.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends PlantReportUpdateManyAndReturnArgs>(args: SelectSubset<T, PlantReportUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one PlantReport.
     * @param {PlantReportUpsertArgs} args - Arguments to update or create a PlantReport.
     * @example
     * // Update or create a PlantReport
     * const plantReport = await prisma.plantReport.upsert({
     *   create: {
     *     // ... data to create a PlantReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PlantReport we want to update
     *   }
     * })
     */
    upsert<T extends PlantReportUpsertArgs>(args: SelectSubset<T, PlantReportUpsertArgs<ExtArgs>>): Prisma__PlantReportClient<$Result.GetResult<Prisma.$PlantReportPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of PlantReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlantReportCountArgs} args - Arguments to filter PlantReports to count.
     * @example
     * // Count the number of PlantReports
     * const count = await prisma.plantReport.count({
     *   where: {
     *     // ... the filter for the PlantReports we want to count
     *   }
     * })
    **/
    count<T extends PlantReportCountArgs>(
      args?: Subset<T, PlantReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PlantReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PlantReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlantReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PlantReportAggregateArgs>(args: Subset<T, PlantReportAggregateArgs>): Prisma.PrismaPromise<GetPlantReportAggregateType<T>>

    /**
     * Group by PlantReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PlantReportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PlantReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PlantReportGroupByArgs['orderBy'] }
        : { orderBy?: PlantReportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PlantReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPlantReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PlantReport model
   */
  readonly fields: PlantReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PlantReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PlantReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PlantReport model
   */
  interface PlantReportFieldRefs {
    readonly id: FieldRef<"PlantReport", 'String'>
    readonly date: FieldRef<"PlantReport", 'DateTime'>
    readonly description: FieldRef<"PlantReport", 'String'>
    readonly remarks: FieldRef<"PlantReport", 'String'>
    readonly componentName: FieldRef<"PlantReport", 'String'>
    readonly componentDetails: FieldRef<"PlantReport", 'String'>
    readonly componentSerialNo: FieldRef<"PlantReport", 'String'>
    readonly maintenanceStart: FieldRef<"PlantReport", 'DateTime'>
    readonly maintenanceEnd: FieldRef<"PlantReport", 'DateTime'>
    readonly plantStartTime: FieldRef<"PlantReport", 'DateTime'>
    readonly plantStopTime: FieldRef<"PlantReport", 'DateTime'>
    readonly checkedByAdmin: FieldRef<"PlantReport", 'Boolean'>
    readonly createdAt: FieldRef<"PlantReport", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PlantReport findUnique
   */
  export type PlantReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * Filter, which PlantReport to fetch.
     */
    where: PlantReportWhereUniqueInput
  }

  /**
   * PlantReport findUniqueOrThrow
   */
  export type PlantReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * Filter, which PlantReport to fetch.
     */
    where: PlantReportWhereUniqueInput
  }

  /**
   * PlantReport findFirst
   */
  export type PlantReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * Filter, which PlantReport to fetch.
     */
    where?: PlantReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlantReports to fetch.
     */
    orderBy?: PlantReportOrderByWithRelationInput | PlantReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlantReports.
     */
    cursor?: PlantReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlantReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlantReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlantReports.
     */
    distinct?: PlantReportScalarFieldEnum | PlantReportScalarFieldEnum[]
  }

  /**
   * PlantReport findFirstOrThrow
   */
  export type PlantReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * Filter, which PlantReport to fetch.
     */
    where?: PlantReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlantReports to fetch.
     */
    orderBy?: PlantReportOrderByWithRelationInput | PlantReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PlantReports.
     */
    cursor?: PlantReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlantReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlantReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlantReports.
     */
    distinct?: PlantReportScalarFieldEnum | PlantReportScalarFieldEnum[]
  }

  /**
   * PlantReport findMany
   */
  export type PlantReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * Filter, which PlantReports to fetch.
     */
    where?: PlantReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PlantReports to fetch.
     */
    orderBy?: PlantReportOrderByWithRelationInput | PlantReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PlantReports.
     */
    cursor?: PlantReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PlantReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PlantReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PlantReports.
     */
    distinct?: PlantReportScalarFieldEnum | PlantReportScalarFieldEnum[]
  }

  /**
   * PlantReport create
   */
  export type PlantReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * The data needed to create a PlantReport.
     */
    data: XOR<PlantReportCreateInput, PlantReportUncheckedCreateInput>
  }

  /**
   * PlantReport createMany
   */
  export type PlantReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PlantReports.
     */
    data: PlantReportCreateManyInput | PlantReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PlantReport createManyAndReturn
   */
  export type PlantReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * The data used to create many PlantReports.
     */
    data: PlantReportCreateManyInput | PlantReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PlantReport update
   */
  export type PlantReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * The data needed to update a PlantReport.
     */
    data: XOR<PlantReportUpdateInput, PlantReportUncheckedUpdateInput>
    /**
     * Choose, which PlantReport to update.
     */
    where: PlantReportWhereUniqueInput
  }

  /**
   * PlantReport updateMany
   */
  export type PlantReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PlantReports.
     */
    data: XOR<PlantReportUpdateManyMutationInput, PlantReportUncheckedUpdateManyInput>
    /**
     * Filter which PlantReports to update
     */
    where?: PlantReportWhereInput
    /**
     * Limit how many PlantReports to update.
     */
    limit?: number
  }

  /**
   * PlantReport updateManyAndReturn
   */
  export type PlantReportUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * The data used to update PlantReports.
     */
    data: XOR<PlantReportUpdateManyMutationInput, PlantReportUncheckedUpdateManyInput>
    /**
     * Filter which PlantReports to update
     */
    where?: PlantReportWhereInput
    /**
     * Limit how many PlantReports to update.
     */
    limit?: number
  }

  /**
   * PlantReport upsert
   */
  export type PlantReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * The filter to search for the PlantReport to update in case it exists.
     */
    where: PlantReportWhereUniqueInput
    /**
     * In case the PlantReport found by the `where` argument doesn't exist, create a new PlantReport with this data.
     */
    create: XOR<PlantReportCreateInput, PlantReportUncheckedCreateInput>
    /**
     * In case the PlantReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PlantReportUpdateInput, PlantReportUncheckedUpdateInput>
  }

  /**
   * PlantReport delete
   */
  export type PlantReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
    /**
     * Filter which PlantReport to delete.
     */
    where: PlantReportWhereUniqueInput
  }

  /**
   * PlantReport deleteMany
   */
  export type PlantReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PlantReports to delete
     */
    where?: PlantReportWhereInput
    /**
     * Limit how many PlantReports to delete.
     */
    limit?: number
  }

  /**
   * PlantReport without action
   */
  export type PlantReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PlantReport
     */
    select?: PlantReportSelect<ExtArgs> | null
    /**
     * Omit specific fields from the PlantReport
     */
    omit?: PlantReportOmit<ExtArgs> | null
  }


  /**
   * Model AuditLog
   */

  export type AggregateAuditLog = {
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  export type AuditLogMinAggregateOutputType = {
    id: string | null
    userId: string | null
    entityType: string | null
    entityId: string | null
    action: string | null
    createdAt: Date | null
  }

  export type AuditLogMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    entityType: string | null
    entityId: string | null
    action: string | null
    createdAt: Date | null
  }

  export type AuditLogCountAggregateOutputType = {
    id: number
    userId: number
    entityType: number
    entityId: number
    action: number
    oldData: number
    newData: number
    createdAt: number
    _all: number
  }


  export type AuditLogMinAggregateInputType = {
    id?: true
    userId?: true
    entityType?: true
    entityId?: true
    action?: true
    createdAt?: true
  }

  export type AuditLogMaxAggregateInputType = {
    id?: true
    userId?: true
    entityType?: true
    entityId?: true
    action?: true
    createdAt?: true
  }

  export type AuditLogCountAggregateInputType = {
    id?: true
    userId?: true
    entityType?: true
    entityId?: true
    action?: true
    oldData?: true
    newData?: true
    createdAt?: true
    _all?: true
  }

  export type AuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLog to aggregate.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuditLogs
    **/
    _count?: true | AuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuditLogMaxAggregateInputType
  }

  export type GetAuditLogAggregateType<T extends AuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuditLog[P]>
      : GetScalarType<T[P], AggregateAuditLog[P]>
  }




  export type AuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuditLogWhereInput
    orderBy?: AuditLogOrderByWithAggregationInput | AuditLogOrderByWithAggregationInput[]
    by: AuditLogScalarFieldEnum[] | AuditLogScalarFieldEnum
    having?: AuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuditLogCountAggregateInputType | true
    _min?: AuditLogMinAggregateInputType
    _max?: AuditLogMaxAggregateInputType
  }

  export type AuditLogGroupByOutputType = {
    id: string
    userId: string
    entityType: string
    entityId: string
    action: string
    oldData: JsonValue | null
    newData: JsonValue | null
    createdAt: Date
    _count: AuditLogCountAggregateOutputType | null
    _min: AuditLogMinAggregateOutputType | null
    _max: AuditLogMaxAggregateOutputType | null
  }

  type GetAuditLogGroupByPayload<T extends AuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    entityType?: boolean
    entityId?: boolean
    action?: boolean
    oldData?: boolean
    newData?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    entityType?: boolean
    entityId?: boolean
    action?: boolean
    oldData?: boolean
    newData?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    entityType?: boolean
    entityId?: boolean
    action?: boolean
    oldData?: boolean
    newData?: boolean
    createdAt?: boolean
    user?: boolean | UserDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["auditLog"]>

  export type AuditLogSelectScalar = {
    id?: boolean
    userId?: boolean
    entityType?: boolean
    entityId?: boolean
    action?: boolean
    oldData?: boolean
    newData?: boolean
    createdAt?: boolean
  }

  export type AuditLogOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "userId" | "entityType" | "entityId" | "action" | "oldData" | "newData" | "createdAt", ExtArgs["result"]["auditLog"]>
  export type AuditLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AuditLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }
  export type AuditLogIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | UserDefaultArgs<ExtArgs>
  }

  export type $AuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuditLog"
    objects: {
      user: Prisma.$UserPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      entityType: string
      entityId: string
      action: string
      oldData: Prisma.JsonValue | null
      newData: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["auditLog"]>
    composites: {}
  }

  type AuditLogGetPayload<S extends boolean | null | undefined | AuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuditLogPayload, S>

  type AuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AuditLogFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AuditLogCountAggregateInputType | true
    }

  export interface AuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuditLog'], meta: { name: 'AuditLog' } }
    /**
     * Find zero or one AuditLog that matches the filter.
     * @param {AuditLogFindUniqueArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuditLogFindUniqueArgs>(args: SelectSubset<T, AuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AuditLog that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuditLogFindFirstArgs>(args?: SelectSubset<T, AuditLogFindFirstArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindFirstOrThrowArgs} args - Arguments to find a AuditLog
     * @example
     * // Get one AuditLog
     * const auditLog = await prisma.auditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuditLogs
     * const auditLogs = await prisma.auditLog.findMany()
     * 
     * // Get first 10 AuditLogs
     * const auditLogs = await prisma.auditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuditLogFindManyArgs>(args?: SelectSubset<T, AuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AuditLog.
     * @param {AuditLogCreateArgs} args - Arguments to create a AuditLog.
     * @example
     * // Create one AuditLog
     * const AuditLog = await prisma.auditLog.create({
     *   data: {
     *     // ... data to create a AuditLog
     *   }
     * })
     * 
     */
    create<T extends AuditLogCreateArgs>(args: SelectSubset<T, AuditLogCreateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AuditLogs.
     * @param {AuditLogCreateManyArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuditLogCreateManyArgs>(args?: SelectSubset<T, AuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuditLogs and returns the data saved in the database.
     * @param {AuditLogCreateManyAndReturnArgs} args - Arguments to create many AuditLogs.
     * @example
     * // Create many AuditLogs
     * const auditLog = await prisma.auditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AuditLog.
     * @param {AuditLogDeleteArgs} args - Arguments to delete one AuditLog.
     * @example
     * // Delete one AuditLog
     * const AuditLog = await prisma.auditLog.delete({
     *   where: {
     *     // ... filter to delete one AuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuditLogDeleteArgs>(args: SelectSubset<T, AuditLogDeleteArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AuditLog.
     * @param {AuditLogUpdateArgs} args - Arguments to update one AuditLog.
     * @example
     * // Update one AuditLog
     * const auditLog = await prisma.auditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuditLogUpdateArgs>(args: SelectSubset<T, AuditLogUpdateArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AuditLogs.
     * @param {AuditLogDeleteManyArgs} args - Arguments to filter AuditLogs to delete.
     * @example
     * // Delete a few AuditLogs
     * const { count } = await prisma.auditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuditLogDeleteManyArgs>(args?: SelectSubset<T, AuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuditLogUpdateManyArgs>(args: SelectSubset<T, AuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuditLogs and returns the data updated in the database.
     * @param {AuditLogUpdateManyAndReturnArgs} args - Arguments to update many AuditLogs.
     * @example
     * // Update many AuditLogs
     * const auditLog = await prisma.auditLog.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AuditLogs and only return the `id`
     * const auditLogWithIdOnly = await prisma.auditLog.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AuditLogUpdateManyAndReturnArgs>(args: SelectSubset<T, AuditLogUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AuditLog.
     * @param {AuditLogUpsertArgs} args - Arguments to update or create a AuditLog.
     * @example
     * // Update or create a AuditLog
     * const auditLog = await prisma.auditLog.upsert({
     *   create: {
     *     // ... data to create a AuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuditLogUpsertArgs>(args: SelectSubset<T, AuditLogUpsertArgs<ExtArgs>>): Prisma__AuditLogClient<$Result.GetResult<Prisma.$AuditLogPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogCountArgs} args - Arguments to filter AuditLogs to count.
     * @example
     * // Count the number of AuditLogs
     * const count = await prisma.auditLog.count({
     *   where: {
     *     // ... the filter for the AuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuditLogCountArgs>(
      args?: Subset<T, AuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuditLogAggregateArgs>(args: Subset<T, AuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuditLogAggregateType<T>>

    /**
     * Group by AuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuditLog model
   */
  readonly fields: AuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends UserDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserDefaultArgs<ExtArgs>>): Prisma__UserClient<$Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AuditLog model
   */
  interface AuditLogFieldRefs {
    readonly id: FieldRef<"AuditLog", 'String'>
    readonly userId: FieldRef<"AuditLog", 'String'>
    readonly entityType: FieldRef<"AuditLog", 'String'>
    readonly entityId: FieldRef<"AuditLog", 'String'>
    readonly action: FieldRef<"AuditLog", 'String'>
    readonly oldData: FieldRef<"AuditLog", 'Json'>
    readonly newData: FieldRef<"AuditLog", 'Json'>
    readonly createdAt: FieldRef<"AuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuditLog findUnique
   */
  export type AuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findUniqueOrThrow
   */
  export type AuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog findFirst
   */
  export type AuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findFirstOrThrow
   */
  export type AuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLog to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog findMany
   */
  export type AuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuditLogs to fetch.
     */
    where?: AuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuditLogs to fetch.
     */
    orderBy?: AuditLogOrderByWithRelationInput | AuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuditLogs.
     */
    cursor?: AuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuditLogs.
     */
    distinct?: AuditLogScalarFieldEnum | AuditLogScalarFieldEnum[]
  }

  /**
   * AuditLog create
   */
  export type AuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to create a AuditLog.
     */
    data: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
  }

  /**
   * AuditLog createMany
   */
  export type AuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuditLog createManyAndReturn
   */
  export type AuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to create many AuditLogs.
     */
    data: AuditLogCreateManyInput | AuditLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditLog update
   */
  export type AuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The data needed to update a AuditLog.
     */
    data: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuditLog to update.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog updateMany
   */
  export type AuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
  }

  /**
   * AuditLog updateManyAndReturn
   */
  export type AuditLogUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * The data used to update AuditLogs.
     */
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuditLogs to update
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuditLog upsert
   */
  export type AuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * The filter to search for the AuditLog to update in case it exists.
     */
    where: AuditLogWhereUniqueInput
    /**
     * In case the AuditLog found by the `where` argument doesn't exist, create a new AuditLog with this data.
     */
    create: XOR<AuditLogCreateInput, AuditLogUncheckedCreateInput>
    /**
     * In case the AuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuditLogUpdateInput, AuditLogUncheckedUpdateInput>
  }

  /**
   * AuditLog delete
   */
  export type AuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
    /**
     * Filter which AuditLog to delete.
     */
    where: AuditLogWhereUniqueInput
  }

  /**
   * AuditLog deleteMany
   */
  export type AuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuditLogs to delete
     */
    where?: AuditLogWhereInput
    /**
     * Limit how many AuditLogs to delete.
     */
    limit?: number
  }

  /**
   * AuditLog without action
   */
  export type AuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuditLog
     */
    select?: AuditLogSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AuditLog
     */
    omit?: AuditLogOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuditLogInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const UserScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    passwordHash: 'passwordHash',
    role: 'role',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum]


  export const SheetDefinitionScalarFieldEnum: {
    id: 'id',
    name: 'name',
    description: 'description',
    moduleKey: 'moduleKey',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SheetDefinitionScalarFieldEnum = (typeof SheetDefinitionScalarFieldEnum)[keyof typeof SheetDefinitionScalarFieldEnum]


  export const SheetPermissionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    sheetId: 'sheetId',
    action: 'action',
    createdAt: 'createdAt'
  };

  export type SheetPermissionScalarFieldEnum = (typeof SheetPermissionScalarFieldEnum)[keyof typeof SheetPermissionScalarFieldEnum]


  export const AssetScalarFieldEnum: {
    id: 'id',
    name: 'name',
    serialNo: 'serialNo',
    registrationNo: 'registrationNo',
    type: 'type',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type AssetScalarFieldEnum = (typeof AssetScalarFieldEnum)[keyof typeof AssetScalarFieldEnum]


  export const InventoryItemScalarFieldEnum: {
    id: 'id',
    name: 'name',
    category: 'category',
    stock: 'stock',
    reorderLevel: 'reorderLevel',
    location: 'location',
    serialNo: 'serialNo',
    supplier: 'supplier',
    buyingRate: 'buyingRate',
    sellingRate: 'sellingRate',
    remarks: 'remarks',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type InventoryItemScalarFieldEnum = (typeof InventoryItemScalarFieldEnum)[keyof typeof InventoryItemScalarFieldEnum]


  export const RateScalarFieldEnum: {
    id: 'id',
    sheetId: 'sheetId',
    name: 'name',
    enteredRate: 'enteredRate',
    taxableAmount: 'taxableAmount',
    vatAmount: 'vatAmount',
    isInternal: 'isInternal',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type RateScalarFieldEnum = (typeof RateScalarFieldEnum)[keyof typeof RateScalarFieldEnum]


  export const FuelIntakeLogScalarFieldEnum: {
    id: 'id',
    reportId: 'reportId',
    bsYear: 'bsYear',
    bsMonth: 'bsMonth',
    bsDay: 'bsDay',
    adDate: 'adDate',
    quantity: 'quantity',
    receiptNo: 'receiptNo',
    pumpReading: 'pumpReading',
    driverName: 'driverName',
    createdAt: 'createdAt'
  };

  export type FuelIntakeLogScalarFieldEnum = (typeof FuelIntakeLogScalarFieldEnum)[keyof typeof FuelIntakeLogScalarFieldEnum]


  export const FuelDispenseLogScalarFieldEnum: {
    id: 'id',
    reportId: 'reportId',
    assetId: 'assetId',
    bsYear: 'bsYear',
    bsMonth: 'bsMonth',
    bsDay: 'bsDay',
    adDate: 'adDate',
    litres: 'litres',
    driverName: 'driverName'
  };

  export type FuelDispenseLogScalarFieldEnum = (typeof FuelDispenseLogScalarFieldEnum)[keyof typeof FuelDispenseLogScalarFieldEnum]


  export const RawMaterialRecordScalarFieldEnum: {
    id: 'id',
    materialName: 'materialName',
    quantity: 'quantity',
    vehicleNo: 'vehicleNo',
    remarks: 'remarks',
    recordedAt: 'recordedAt'
  };

  export type RawMaterialRecordScalarFieldEnum = (typeof RawMaterialRecordScalarFieldEnum)[keyof typeof RawMaterialRecordScalarFieldEnum]


  export const OrderScalarFieldEnum: {
    id: 'id',
    productName: 'productName',
    productCode: 'productCode',
    size: 'size',
    quantity: 'quantity',
    details: 'details',
    usedFor: 'usedFor',
    orderedBy: 'orderedBy',
    orderPlacedAt: 'orderPlacedAt',
    receivedAt: 'receivedAt',
    remarks: 'remarks',
    comments: 'comments',
    createdAt: 'createdAt'
  };

  export type OrderScalarFieldEnum = (typeof OrderScalarFieldEnum)[keyof typeof OrderScalarFieldEnum]


  export const MaintenanceReportScalarFieldEnum: {
    id: 'id',
    assetId: 'assetId',
    driverName: 'driverName',
    partSerialNo: 'partSerialNo',
    cost: 'cost',
    remarks: 'remarks',
    verified: 'verified',
    createdAt: 'createdAt'
  };

  export type MaintenanceReportScalarFieldEnum = (typeof MaintenanceReportScalarFieldEnum)[keyof typeof MaintenanceReportScalarFieldEnum]


  export const PlantReportScalarFieldEnum: {
    id: 'id',
    date: 'date',
    description: 'description',
    remarks: 'remarks',
    componentName: 'componentName',
    componentDetails: 'componentDetails',
    componentSerialNo: 'componentSerialNo',
    maintenanceStart: 'maintenanceStart',
    maintenanceEnd: 'maintenanceEnd',
    plantStartTime: 'plantStartTime',
    plantStopTime: 'plantStopTime',
    checkedByAdmin: 'checkedByAdmin',
    createdAt: 'createdAt'
  };

  export type PlantReportScalarFieldEnum = (typeof PlantReportScalarFieldEnum)[keyof typeof PlantReportScalarFieldEnum]


  export const AuditLogScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    entityType: 'entityType',
    entityId: 'entityId',
    action: 'action',
    oldData: 'oldData',
    newData: 'newData',
    createdAt: 'createdAt'
  };

  export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Role'
   */
  export type EnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role'>
    


  /**
   * Reference to a field of type 'Role[]'
   */
  export type ListEnumRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Role[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'SheetAction'
   */
  export type EnumSheetActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SheetAction'>
    


  /**
   * Reference to a field of type 'SheetAction[]'
   */
  export type ListEnumSheetActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SheetAction[]'>
    


  /**
   * Reference to a field of type 'AssetType'
   */
  export type EnumAssetTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetType'>
    


  /**
   * Reference to a field of type 'AssetType[]'
   */
  export type ListEnumAssetTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetType[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type UserWhereInput = {
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    id?: StringFilter<"User"> | string
    name?: StringFilter<"User"> | string
    email?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    isActive?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    sheetPermissions?: SheetPermissionListRelationFilter
    auditLogs?: AuditLogListRelationFilter
  }

  export type UserOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    sheetPermissions?: SheetPermissionOrderByRelationAggregateInput
    auditLogs?: AuditLogOrderByRelationAggregateInput
  }

  export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: UserWhereInput | UserWhereInput[]
    OR?: UserWhereInput[]
    NOT?: UserWhereInput | UserWhereInput[]
    name?: StringFilter<"User"> | string
    passwordHash?: StringFilter<"User"> | string
    role?: EnumRoleFilter<"User"> | $Enums.Role
    isActive?: BoolFilter<"User"> | boolean
    createdAt?: DateTimeFilter<"User"> | Date | string
    updatedAt?: DateTimeFilter<"User"> | Date | string
    sheetPermissions?: SheetPermissionListRelationFilter
    auditLogs?: AuditLogListRelationFilter
  }, "id" | "email">

  export type UserOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: UserCountOrderByAggregateInput
    _max?: UserMaxOrderByAggregateInput
    _min?: UserMinOrderByAggregateInput
  }

  export type UserScalarWhereWithAggregatesInput = {
    AND?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    OR?: UserScalarWhereWithAggregatesInput[]
    NOT?: UserScalarWhereWithAggregatesInput | UserScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"User"> | string
    name?: StringWithAggregatesFilter<"User"> | string
    email?: StringWithAggregatesFilter<"User"> | string
    passwordHash?: StringWithAggregatesFilter<"User"> | string
    role?: EnumRoleWithAggregatesFilter<"User"> | $Enums.Role
    isActive?: BoolWithAggregatesFilter<"User"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"User"> | Date | string
  }

  export type SheetDefinitionWhereInput = {
    AND?: SheetDefinitionWhereInput | SheetDefinitionWhereInput[]
    OR?: SheetDefinitionWhereInput[]
    NOT?: SheetDefinitionWhereInput | SheetDefinitionWhereInput[]
    id?: StringFilter<"SheetDefinition"> | string
    name?: StringFilter<"SheetDefinition"> | string
    description?: StringNullableFilter<"SheetDefinition"> | string | null
    moduleKey?: StringFilter<"SheetDefinition"> | string
    isActive?: BoolFilter<"SheetDefinition"> | boolean
    createdAt?: DateTimeFilter<"SheetDefinition"> | Date | string
    updatedAt?: DateTimeFilter<"SheetDefinition"> | Date | string
    rates?: RateListRelationFilter
    permissions?: SheetPermissionListRelationFilter
  }

  export type SheetDefinitionOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    moduleKey?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    rates?: RateOrderByRelationAggregateInput
    permissions?: SheetPermissionOrderByRelationAggregateInput
  }

  export type SheetDefinitionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    moduleKey?: string
    AND?: SheetDefinitionWhereInput | SheetDefinitionWhereInput[]
    OR?: SheetDefinitionWhereInput[]
    NOT?: SheetDefinitionWhereInput | SheetDefinitionWhereInput[]
    name?: StringFilter<"SheetDefinition"> | string
    description?: StringNullableFilter<"SheetDefinition"> | string | null
    isActive?: BoolFilter<"SheetDefinition"> | boolean
    createdAt?: DateTimeFilter<"SheetDefinition"> | Date | string
    updatedAt?: DateTimeFilter<"SheetDefinition"> | Date | string
    rates?: RateListRelationFilter
    permissions?: SheetPermissionListRelationFilter
  }, "id" | "moduleKey">

  export type SheetDefinitionOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrderInput | SortOrder
    moduleKey?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SheetDefinitionCountOrderByAggregateInput
    _max?: SheetDefinitionMaxOrderByAggregateInput
    _min?: SheetDefinitionMinOrderByAggregateInput
  }

  export type SheetDefinitionScalarWhereWithAggregatesInput = {
    AND?: SheetDefinitionScalarWhereWithAggregatesInput | SheetDefinitionScalarWhereWithAggregatesInput[]
    OR?: SheetDefinitionScalarWhereWithAggregatesInput[]
    NOT?: SheetDefinitionScalarWhereWithAggregatesInput | SheetDefinitionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SheetDefinition"> | string
    name?: StringWithAggregatesFilter<"SheetDefinition"> | string
    description?: StringNullableWithAggregatesFilter<"SheetDefinition"> | string | null
    moduleKey?: StringWithAggregatesFilter<"SheetDefinition"> | string
    isActive?: BoolWithAggregatesFilter<"SheetDefinition"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"SheetDefinition"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SheetDefinition"> | Date | string
  }

  export type SheetPermissionWhereInput = {
    AND?: SheetPermissionWhereInput | SheetPermissionWhereInput[]
    OR?: SheetPermissionWhereInput[]
    NOT?: SheetPermissionWhereInput | SheetPermissionWhereInput[]
    id?: StringFilter<"SheetPermission"> | string
    userId?: StringFilter<"SheetPermission"> | string
    sheetId?: StringFilter<"SheetPermission"> | string
    action?: EnumSheetActionFilter<"SheetPermission"> | $Enums.SheetAction
    createdAt?: DateTimeFilter<"SheetPermission"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    sheet?: XOR<SheetDefinitionScalarRelationFilter, SheetDefinitionWhereInput>
  }

  export type SheetPermissionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    sheetId?: SortOrder
    action?: SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
    sheet?: SheetDefinitionOrderByWithRelationInput
  }

  export type SheetPermissionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_sheetId_action?: SheetPermissionUserIdSheetIdActionCompoundUniqueInput
    AND?: SheetPermissionWhereInput | SheetPermissionWhereInput[]
    OR?: SheetPermissionWhereInput[]
    NOT?: SheetPermissionWhereInput | SheetPermissionWhereInput[]
    userId?: StringFilter<"SheetPermission"> | string
    sheetId?: StringFilter<"SheetPermission"> | string
    action?: EnumSheetActionFilter<"SheetPermission"> | $Enums.SheetAction
    createdAt?: DateTimeFilter<"SheetPermission"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
    sheet?: XOR<SheetDefinitionScalarRelationFilter, SheetDefinitionWhereInput>
  }, "id" | "userId_sheetId_action">

  export type SheetPermissionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    sheetId?: SortOrder
    action?: SortOrder
    createdAt?: SortOrder
    _count?: SheetPermissionCountOrderByAggregateInput
    _max?: SheetPermissionMaxOrderByAggregateInput
    _min?: SheetPermissionMinOrderByAggregateInput
  }

  export type SheetPermissionScalarWhereWithAggregatesInput = {
    AND?: SheetPermissionScalarWhereWithAggregatesInput | SheetPermissionScalarWhereWithAggregatesInput[]
    OR?: SheetPermissionScalarWhereWithAggregatesInput[]
    NOT?: SheetPermissionScalarWhereWithAggregatesInput | SheetPermissionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"SheetPermission"> | string
    userId?: StringWithAggregatesFilter<"SheetPermission"> | string
    sheetId?: StringWithAggregatesFilter<"SheetPermission"> | string
    action?: EnumSheetActionWithAggregatesFilter<"SheetPermission"> | $Enums.SheetAction
    createdAt?: DateTimeWithAggregatesFilter<"SheetPermission"> | Date | string
  }

  export type AssetWhereInput = {
    AND?: AssetWhereInput | AssetWhereInput[]
    OR?: AssetWhereInput[]
    NOT?: AssetWhereInput | AssetWhereInput[]
    id?: StringFilter<"Asset"> | string
    name?: StringFilter<"Asset"> | string
    serialNo?: StringNullableFilter<"Asset"> | string | null
    registrationNo?: StringNullableFilter<"Asset"> | string | null
    type?: EnumAssetTypeFilter<"Asset"> | $Enums.AssetType
    isActive?: BoolFilter<"Asset"> | boolean
    createdAt?: DateTimeFilter<"Asset"> | Date | string
    updatedAt?: DateTimeFilter<"Asset"> | Date | string
    fuelLogs?: FuelDispenseLogListRelationFilter
    maintenance?: MaintenanceReportListRelationFilter
  }

  export type AssetOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    serialNo?: SortOrderInput | SortOrder
    registrationNo?: SortOrderInput | SortOrder
    type?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    fuelLogs?: FuelDispenseLogOrderByRelationAggregateInput
    maintenance?: MaintenanceReportOrderByRelationAggregateInput
  }

  export type AssetWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    serialNo?: string
    AND?: AssetWhereInput | AssetWhereInput[]
    OR?: AssetWhereInput[]
    NOT?: AssetWhereInput | AssetWhereInput[]
    name?: StringFilter<"Asset"> | string
    registrationNo?: StringNullableFilter<"Asset"> | string | null
    type?: EnumAssetTypeFilter<"Asset"> | $Enums.AssetType
    isActive?: BoolFilter<"Asset"> | boolean
    createdAt?: DateTimeFilter<"Asset"> | Date | string
    updatedAt?: DateTimeFilter<"Asset"> | Date | string
    fuelLogs?: FuelDispenseLogListRelationFilter
    maintenance?: MaintenanceReportListRelationFilter
  }, "id" | "serialNo">

  export type AssetOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    serialNo?: SortOrderInput | SortOrder
    registrationNo?: SortOrderInput | SortOrder
    type?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: AssetCountOrderByAggregateInput
    _max?: AssetMaxOrderByAggregateInput
    _min?: AssetMinOrderByAggregateInput
  }

  export type AssetScalarWhereWithAggregatesInput = {
    AND?: AssetScalarWhereWithAggregatesInput | AssetScalarWhereWithAggregatesInput[]
    OR?: AssetScalarWhereWithAggregatesInput[]
    NOT?: AssetScalarWhereWithAggregatesInput | AssetScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Asset"> | string
    name?: StringWithAggregatesFilter<"Asset"> | string
    serialNo?: StringNullableWithAggregatesFilter<"Asset"> | string | null
    registrationNo?: StringNullableWithAggregatesFilter<"Asset"> | string | null
    type?: EnumAssetTypeWithAggregatesFilter<"Asset"> | $Enums.AssetType
    isActive?: BoolWithAggregatesFilter<"Asset"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Asset"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Asset"> | Date | string
  }

  export type InventoryItemWhereInput = {
    AND?: InventoryItemWhereInput | InventoryItemWhereInput[]
    OR?: InventoryItemWhereInput[]
    NOT?: InventoryItemWhereInput | InventoryItemWhereInput[]
    id?: StringFilter<"InventoryItem"> | string
    name?: StringFilter<"InventoryItem"> | string
    category?: StringNullableFilter<"InventoryItem"> | string | null
    stock?: DecimalFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string
    reorderLevel?: DecimalNullableFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    location?: StringNullableFilter<"InventoryItem"> | string | null
    serialNo?: StringNullableFilter<"InventoryItem"> | string | null
    supplier?: StringNullableFilter<"InventoryItem"> | string | null
    buyingRate?: DecimalNullableFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    sellingRate?: DecimalNullableFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    remarks?: StringNullableFilter<"InventoryItem"> | string | null
    createdAt?: DateTimeFilter<"InventoryItem"> | Date | string
    updatedAt?: DateTimeFilter<"InventoryItem"> | Date | string
  }

  export type InventoryItemOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrderInput | SortOrder
    stock?: SortOrder
    reorderLevel?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    serialNo?: SortOrderInput | SortOrder
    supplier?: SortOrderInput | SortOrder
    buyingRate?: SortOrderInput | SortOrder
    sellingRate?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InventoryItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: InventoryItemWhereInput | InventoryItemWhereInput[]
    OR?: InventoryItemWhereInput[]
    NOT?: InventoryItemWhereInput | InventoryItemWhereInput[]
    name?: StringFilter<"InventoryItem"> | string
    category?: StringNullableFilter<"InventoryItem"> | string | null
    stock?: DecimalFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string
    reorderLevel?: DecimalNullableFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    location?: StringNullableFilter<"InventoryItem"> | string | null
    serialNo?: StringNullableFilter<"InventoryItem"> | string | null
    supplier?: StringNullableFilter<"InventoryItem"> | string | null
    buyingRate?: DecimalNullableFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    sellingRate?: DecimalNullableFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    remarks?: StringNullableFilter<"InventoryItem"> | string | null
    createdAt?: DateTimeFilter<"InventoryItem"> | Date | string
    updatedAt?: DateTimeFilter<"InventoryItem"> | Date | string
  }, "id">

  export type InventoryItemOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrderInput | SortOrder
    stock?: SortOrder
    reorderLevel?: SortOrderInput | SortOrder
    location?: SortOrderInput | SortOrder
    serialNo?: SortOrderInput | SortOrder
    supplier?: SortOrderInput | SortOrder
    buyingRate?: SortOrderInput | SortOrder
    sellingRate?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: InventoryItemCountOrderByAggregateInput
    _avg?: InventoryItemAvgOrderByAggregateInput
    _max?: InventoryItemMaxOrderByAggregateInput
    _min?: InventoryItemMinOrderByAggregateInput
    _sum?: InventoryItemSumOrderByAggregateInput
  }

  export type InventoryItemScalarWhereWithAggregatesInput = {
    AND?: InventoryItemScalarWhereWithAggregatesInput | InventoryItemScalarWhereWithAggregatesInput[]
    OR?: InventoryItemScalarWhereWithAggregatesInput[]
    NOT?: InventoryItemScalarWhereWithAggregatesInput | InventoryItemScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"InventoryItem"> | string
    name?: StringWithAggregatesFilter<"InventoryItem"> | string
    category?: StringNullableWithAggregatesFilter<"InventoryItem"> | string | null
    stock?: DecimalWithAggregatesFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string
    reorderLevel?: DecimalNullableWithAggregatesFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    location?: StringNullableWithAggregatesFilter<"InventoryItem"> | string | null
    serialNo?: StringNullableWithAggregatesFilter<"InventoryItem"> | string | null
    supplier?: StringNullableWithAggregatesFilter<"InventoryItem"> | string | null
    buyingRate?: DecimalNullableWithAggregatesFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    sellingRate?: DecimalNullableWithAggregatesFilter<"InventoryItem"> | Decimal | DecimalJsLike | number | string | null
    remarks?: StringNullableWithAggregatesFilter<"InventoryItem"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InventoryItem"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"InventoryItem"> | Date | string
  }

  export type RateWhereInput = {
    AND?: RateWhereInput | RateWhereInput[]
    OR?: RateWhereInput[]
    NOT?: RateWhereInput | RateWhereInput[]
    id?: StringFilter<"Rate"> | string
    sheetId?: StringFilter<"Rate"> | string
    name?: StringFilter<"Rate"> | string
    enteredRate?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFilter<"Rate"> | boolean
    isActive?: BoolFilter<"Rate"> | boolean
    createdAt?: DateTimeFilter<"Rate"> | Date | string
    updatedAt?: DateTimeFilter<"Rate"> | Date | string
    sheet?: XOR<SheetDefinitionScalarRelationFilter, SheetDefinitionWhereInput>
  }

  export type RateOrderByWithRelationInput = {
    id?: SortOrder
    sheetId?: SortOrder
    name?: SortOrder
    enteredRate?: SortOrder
    taxableAmount?: SortOrder
    vatAmount?: SortOrder
    isInternal?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    sheet?: SheetDefinitionOrderByWithRelationInput
  }

  export type RateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RateWhereInput | RateWhereInput[]
    OR?: RateWhereInput[]
    NOT?: RateWhereInput | RateWhereInput[]
    sheetId?: StringFilter<"Rate"> | string
    name?: StringFilter<"Rate"> | string
    enteredRate?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFilter<"Rate"> | boolean
    isActive?: BoolFilter<"Rate"> | boolean
    createdAt?: DateTimeFilter<"Rate"> | Date | string
    updatedAt?: DateTimeFilter<"Rate"> | Date | string
    sheet?: XOR<SheetDefinitionScalarRelationFilter, SheetDefinitionWhereInput>
  }, "id">

  export type RateOrderByWithAggregationInput = {
    id?: SortOrder
    sheetId?: SortOrder
    name?: SortOrder
    enteredRate?: SortOrder
    taxableAmount?: SortOrder
    vatAmount?: SortOrder
    isInternal?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: RateCountOrderByAggregateInput
    _avg?: RateAvgOrderByAggregateInput
    _max?: RateMaxOrderByAggregateInput
    _min?: RateMinOrderByAggregateInput
    _sum?: RateSumOrderByAggregateInput
  }

  export type RateScalarWhereWithAggregatesInput = {
    AND?: RateScalarWhereWithAggregatesInput | RateScalarWhereWithAggregatesInput[]
    OR?: RateScalarWhereWithAggregatesInput[]
    NOT?: RateScalarWhereWithAggregatesInput | RateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Rate"> | string
    sheetId?: StringWithAggregatesFilter<"Rate"> | string
    name?: StringWithAggregatesFilter<"Rate"> | string
    enteredRate?: DecimalWithAggregatesFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalWithAggregatesFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalWithAggregatesFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    isInternal?: BoolWithAggregatesFilter<"Rate"> | boolean
    isActive?: BoolWithAggregatesFilter<"Rate"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Rate"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Rate"> | Date | string
  }

  export type FuelIntakeLogWhereInput = {
    AND?: FuelIntakeLogWhereInput | FuelIntakeLogWhereInput[]
    OR?: FuelIntakeLogWhereInput[]
    NOT?: FuelIntakeLogWhereInput | FuelIntakeLogWhereInput[]
    id?: StringFilter<"FuelIntakeLog"> | string
    reportId?: StringFilter<"FuelIntakeLog"> | string
    bsYear?: IntFilter<"FuelIntakeLog"> | number
    bsMonth?: IntFilter<"FuelIntakeLog"> | number
    bsDay?: IntFilter<"FuelIntakeLog"> | number
    adDate?: DateTimeFilter<"FuelIntakeLog"> | Date | string
    quantity?: DecimalFilter<"FuelIntakeLog"> | Decimal | DecimalJsLike | number | string
    receiptNo?: StringNullableFilter<"FuelIntakeLog"> | string | null
    pumpReading?: StringNullableFilter<"FuelIntakeLog"> | string | null
    driverName?: StringNullableFilter<"FuelIntakeLog"> | string | null
    createdAt?: DateTimeFilter<"FuelIntakeLog"> | Date | string
  }

  export type FuelIntakeLogOrderByWithRelationInput = {
    id?: SortOrder
    reportId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    quantity?: SortOrder
    receiptNo?: SortOrderInput | SortOrder
    pumpReading?: SortOrderInput | SortOrder
    driverName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type FuelIntakeLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: FuelIntakeLogWhereInput | FuelIntakeLogWhereInput[]
    OR?: FuelIntakeLogWhereInput[]
    NOT?: FuelIntakeLogWhereInput | FuelIntakeLogWhereInput[]
    reportId?: StringFilter<"FuelIntakeLog"> | string
    bsYear?: IntFilter<"FuelIntakeLog"> | number
    bsMonth?: IntFilter<"FuelIntakeLog"> | number
    bsDay?: IntFilter<"FuelIntakeLog"> | number
    adDate?: DateTimeFilter<"FuelIntakeLog"> | Date | string
    quantity?: DecimalFilter<"FuelIntakeLog"> | Decimal | DecimalJsLike | number | string
    receiptNo?: StringNullableFilter<"FuelIntakeLog"> | string | null
    pumpReading?: StringNullableFilter<"FuelIntakeLog"> | string | null
    driverName?: StringNullableFilter<"FuelIntakeLog"> | string | null
    createdAt?: DateTimeFilter<"FuelIntakeLog"> | Date | string
  }, "id">

  export type FuelIntakeLogOrderByWithAggregationInput = {
    id?: SortOrder
    reportId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    quantity?: SortOrder
    receiptNo?: SortOrderInput | SortOrder
    pumpReading?: SortOrderInput | SortOrder
    driverName?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: FuelIntakeLogCountOrderByAggregateInput
    _avg?: FuelIntakeLogAvgOrderByAggregateInput
    _max?: FuelIntakeLogMaxOrderByAggregateInput
    _min?: FuelIntakeLogMinOrderByAggregateInput
    _sum?: FuelIntakeLogSumOrderByAggregateInput
  }

  export type FuelIntakeLogScalarWhereWithAggregatesInput = {
    AND?: FuelIntakeLogScalarWhereWithAggregatesInput | FuelIntakeLogScalarWhereWithAggregatesInput[]
    OR?: FuelIntakeLogScalarWhereWithAggregatesInput[]
    NOT?: FuelIntakeLogScalarWhereWithAggregatesInput | FuelIntakeLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FuelIntakeLog"> | string
    reportId?: StringWithAggregatesFilter<"FuelIntakeLog"> | string
    bsYear?: IntWithAggregatesFilter<"FuelIntakeLog"> | number
    bsMonth?: IntWithAggregatesFilter<"FuelIntakeLog"> | number
    bsDay?: IntWithAggregatesFilter<"FuelIntakeLog"> | number
    adDate?: DateTimeWithAggregatesFilter<"FuelIntakeLog"> | Date | string
    quantity?: DecimalWithAggregatesFilter<"FuelIntakeLog"> | Decimal | DecimalJsLike | number | string
    receiptNo?: StringNullableWithAggregatesFilter<"FuelIntakeLog"> | string | null
    pumpReading?: StringNullableWithAggregatesFilter<"FuelIntakeLog"> | string | null
    driverName?: StringNullableWithAggregatesFilter<"FuelIntakeLog"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"FuelIntakeLog"> | Date | string
  }

  export type FuelDispenseLogWhereInput = {
    AND?: FuelDispenseLogWhereInput | FuelDispenseLogWhereInput[]
    OR?: FuelDispenseLogWhereInput[]
    NOT?: FuelDispenseLogWhereInput | FuelDispenseLogWhereInput[]
    id?: StringFilter<"FuelDispenseLog"> | string
    reportId?: StringFilter<"FuelDispenseLog"> | string
    assetId?: StringFilter<"FuelDispenseLog"> | string
    bsYear?: IntFilter<"FuelDispenseLog"> | number
    bsMonth?: IntFilter<"FuelDispenseLog"> | number
    bsDay?: IntFilter<"FuelDispenseLog"> | number
    adDate?: DateTimeFilter<"FuelDispenseLog"> | Date | string
    litres?: DecimalFilter<"FuelDispenseLog"> | Decimal | DecimalJsLike | number | string
    driverName?: StringNullableFilter<"FuelDispenseLog"> | string | null
    asset?: XOR<AssetScalarRelationFilter, AssetWhereInput>
  }

  export type FuelDispenseLogOrderByWithRelationInput = {
    id?: SortOrder
    reportId?: SortOrder
    assetId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    litres?: SortOrder
    driverName?: SortOrderInput | SortOrder
    asset?: AssetOrderByWithRelationInput
  }

  export type FuelDispenseLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    reportId_assetId_bsYear_bsMonth_bsDay?: FuelDispenseLogReportIdAssetIdBsYearBsMonthBsDayCompoundUniqueInput
    AND?: FuelDispenseLogWhereInput | FuelDispenseLogWhereInput[]
    OR?: FuelDispenseLogWhereInput[]
    NOT?: FuelDispenseLogWhereInput | FuelDispenseLogWhereInput[]
    reportId?: StringFilter<"FuelDispenseLog"> | string
    assetId?: StringFilter<"FuelDispenseLog"> | string
    bsYear?: IntFilter<"FuelDispenseLog"> | number
    bsMonth?: IntFilter<"FuelDispenseLog"> | number
    bsDay?: IntFilter<"FuelDispenseLog"> | number
    adDate?: DateTimeFilter<"FuelDispenseLog"> | Date | string
    litres?: DecimalFilter<"FuelDispenseLog"> | Decimal | DecimalJsLike | number | string
    driverName?: StringNullableFilter<"FuelDispenseLog"> | string | null
    asset?: XOR<AssetScalarRelationFilter, AssetWhereInput>
  }, "id" | "reportId_assetId_bsYear_bsMonth_bsDay">

  export type FuelDispenseLogOrderByWithAggregationInput = {
    id?: SortOrder
    reportId?: SortOrder
    assetId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    litres?: SortOrder
    driverName?: SortOrderInput | SortOrder
    _count?: FuelDispenseLogCountOrderByAggregateInput
    _avg?: FuelDispenseLogAvgOrderByAggregateInput
    _max?: FuelDispenseLogMaxOrderByAggregateInput
    _min?: FuelDispenseLogMinOrderByAggregateInput
    _sum?: FuelDispenseLogSumOrderByAggregateInput
  }

  export type FuelDispenseLogScalarWhereWithAggregatesInput = {
    AND?: FuelDispenseLogScalarWhereWithAggregatesInput | FuelDispenseLogScalarWhereWithAggregatesInput[]
    OR?: FuelDispenseLogScalarWhereWithAggregatesInput[]
    NOT?: FuelDispenseLogScalarWhereWithAggregatesInput | FuelDispenseLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"FuelDispenseLog"> | string
    reportId?: StringWithAggregatesFilter<"FuelDispenseLog"> | string
    assetId?: StringWithAggregatesFilter<"FuelDispenseLog"> | string
    bsYear?: IntWithAggregatesFilter<"FuelDispenseLog"> | number
    bsMonth?: IntWithAggregatesFilter<"FuelDispenseLog"> | number
    bsDay?: IntWithAggregatesFilter<"FuelDispenseLog"> | number
    adDate?: DateTimeWithAggregatesFilter<"FuelDispenseLog"> | Date | string
    litres?: DecimalWithAggregatesFilter<"FuelDispenseLog"> | Decimal | DecimalJsLike | number | string
    driverName?: StringNullableWithAggregatesFilter<"FuelDispenseLog"> | string | null
  }

  export type RawMaterialRecordWhereInput = {
    AND?: RawMaterialRecordWhereInput | RawMaterialRecordWhereInput[]
    OR?: RawMaterialRecordWhereInput[]
    NOT?: RawMaterialRecordWhereInput | RawMaterialRecordWhereInput[]
    id?: StringFilter<"RawMaterialRecord"> | string
    materialName?: StringFilter<"RawMaterialRecord"> | string
    quantity?: DecimalFilter<"RawMaterialRecord"> | Decimal | DecimalJsLike | number | string
    vehicleNo?: StringNullableFilter<"RawMaterialRecord"> | string | null
    remarks?: StringNullableFilter<"RawMaterialRecord"> | string | null
    recordedAt?: DateTimeFilter<"RawMaterialRecord"> | Date | string
  }

  export type RawMaterialRecordOrderByWithRelationInput = {
    id?: SortOrder
    materialName?: SortOrder
    quantity?: SortOrder
    vehicleNo?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    recordedAt?: SortOrder
  }

  export type RawMaterialRecordWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: RawMaterialRecordWhereInput | RawMaterialRecordWhereInput[]
    OR?: RawMaterialRecordWhereInput[]
    NOT?: RawMaterialRecordWhereInput | RawMaterialRecordWhereInput[]
    materialName?: StringFilter<"RawMaterialRecord"> | string
    quantity?: DecimalFilter<"RawMaterialRecord"> | Decimal | DecimalJsLike | number | string
    vehicleNo?: StringNullableFilter<"RawMaterialRecord"> | string | null
    remarks?: StringNullableFilter<"RawMaterialRecord"> | string | null
    recordedAt?: DateTimeFilter<"RawMaterialRecord"> | Date | string
  }, "id">

  export type RawMaterialRecordOrderByWithAggregationInput = {
    id?: SortOrder
    materialName?: SortOrder
    quantity?: SortOrder
    vehicleNo?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    recordedAt?: SortOrder
    _count?: RawMaterialRecordCountOrderByAggregateInput
    _avg?: RawMaterialRecordAvgOrderByAggregateInput
    _max?: RawMaterialRecordMaxOrderByAggregateInput
    _min?: RawMaterialRecordMinOrderByAggregateInput
    _sum?: RawMaterialRecordSumOrderByAggregateInput
  }

  export type RawMaterialRecordScalarWhereWithAggregatesInput = {
    AND?: RawMaterialRecordScalarWhereWithAggregatesInput | RawMaterialRecordScalarWhereWithAggregatesInput[]
    OR?: RawMaterialRecordScalarWhereWithAggregatesInput[]
    NOT?: RawMaterialRecordScalarWhereWithAggregatesInput | RawMaterialRecordScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"RawMaterialRecord"> | string
    materialName?: StringWithAggregatesFilter<"RawMaterialRecord"> | string
    quantity?: DecimalWithAggregatesFilter<"RawMaterialRecord"> | Decimal | DecimalJsLike | number | string
    vehicleNo?: StringNullableWithAggregatesFilter<"RawMaterialRecord"> | string | null
    remarks?: StringNullableWithAggregatesFilter<"RawMaterialRecord"> | string | null
    recordedAt?: DateTimeWithAggregatesFilter<"RawMaterialRecord"> | Date | string
  }

  export type OrderWhereInput = {
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    id?: StringFilter<"Order"> | string
    productName?: StringFilter<"Order"> | string
    productCode?: StringNullableFilter<"Order"> | string | null
    size?: StringNullableFilter<"Order"> | string | null
    quantity?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    details?: StringNullableFilter<"Order"> | string | null
    usedFor?: StringNullableFilter<"Order"> | string | null
    orderedBy?: StringFilter<"Order"> | string
    orderPlacedAt?: DateTimeFilter<"Order"> | Date | string
    receivedAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    remarks?: StringNullableFilter<"Order"> | string | null
    comments?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
  }

  export type OrderOrderByWithRelationInput = {
    id?: SortOrder
    productName?: SortOrder
    productCode?: SortOrderInput | SortOrder
    size?: SortOrderInput | SortOrder
    quantity?: SortOrder
    details?: SortOrderInput | SortOrder
    usedFor?: SortOrderInput | SortOrder
    orderedBy?: SortOrder
    orderPlacedAt?: SortOrder
    receivedAt?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    comments?: SortOrderInput | SortOrder
    createdAt?: SortOrder
  }

  export type OrderWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OrderWhereInput | OrderWhereInput[]
    OR?: OrderWhereInput[]
    NOT?: OrderWhereInput | OrderWhereInput[]
    productName?: StringFilter<"Order"> | string
    productCode?: StringNullableFilter<"Order"> | string | null
    size?: StringNullableFilter<"Order"> | string | null
    quantity?: DecimalFilter<"Order"> | Decimal | DecimalJsLike | number | string
    details?: StringNullableFilter<"Order"> | string | null
    usedFor?: StringNullableFilter<"Order"> | string | null
    orderedBy?: StringFilter<"Order"> | string
    orderPlacedAt?: DateTimeFilter<"Order"> | Date | string
    receivedAt?: DateTimeNullableFilter<"Order"> | Date | string | null
    remarks?: StringNullableFilter<"Order"> | string | null
    comments?: StringNullableFilter<"Order"> | string | null
    createdAt?: DateTimeFilter<"Order"> | Date | string
  }, "id">

  export type OrderOrderByWithAggregationInput = {
    id?: SortOrder
    productName?: SortOrder
    productCode?: SortOrderInput | SortOrder
    size?: SortOrderInput | SortOrder
    quantity?: SortOrder
    details?: SortOrderInput | SortOrder
    usedFor?: SortOrderInput | SortOrder
    orderedBy?: SortOrder
    orderPlacedAt?: SortOrder
    receivedAt?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    comments?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: OrderCountOrderByAggregateInput
    _avg?: OrderAvgOrderByAggregateInput
    _max?: OrderMaxOrderByAggregateInput
    _min?: OrderMinOrderByAggregateInput
    _sum?: OrderSumOrderByAggregateInput
  }

  export type OrderScalarWhereWithAggregatesInput = {
    AND?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    OR?: OrderScalarWhereWithAggregatesInput[]
    NOT?: OrderScalarWhereWithAggregatesInput | OrderScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Order"> | string
    productName?: StringWithAggregatesFilter<"Order"> | string
    productCode?: StringNullableWithAggregatesFilter<"Order"> | string | null
    size?: StringNullableWithAggregatesFilter<"Order"> | string | null
    quantity?: DecimalWithAggregatesFilter<"Order"> | Decimal | DecimalJsLike | number | string
    details?: StringNullableWithAggregatesFilter<"Order"> | string | null
    usedFor?: StringNullableWithAggregatesFilter<"Order"> | string | null
    orderedBy?: StringWithAggregatesFilter<"Order"> | string
    orderPlacedAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
    receivedAt?: DateTimeNullableWithAggregatesFilter<"Order"> | Date | string | null
    remarks?: StringNullableWithAggregatesFilter<"Order"> | string | null
    comments?: StringNullableWithAggregatesFilter<"Order"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Order"> | Date | string
  }

  export type MaintenanceReportWhereInput = {
    AND?: MaintenanceReportWhereInput | MaintenanceReportWhereInput[]
    OR?: MaintenanceReportWhereInput[]
    NOT?: MaintenanceReportWhereInput | MaintenanceReportWhereInput[]
    id?: StringFilter<"MaintenanceReport"> | string
    assetId?: StringFilter<"MaintenanceReport"> | string
    driverName?: StringNullableFilter<"MaintenanceReport"> | string | null
    partSerialNo?: StringNullableFilter<"MaintenanceReport"> | string | null
    cost?: DecimalFilter<"MaintenanceReport"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"MaintenanceReport"> | string | null
    verified?: BoolFilter<"MaintenanceReport"> | boolean
    createdAt?: DateTimeFilter<"MaintenanceReport"> | Date | string
    asset?: XOR<AssetScalarRelationFilter, AssetWhereInput>
  }

  export type MaintenanceReportOrderByWithRelationInput = {
    id?: SortOrder
    assetId?: SortOrder
    driverName?: SortOrderInput | SortOrder
    partSerialNo?: SortOrderInput | SortOrder
    cost?: SortOrder
    remarks?: SortOrderInput | SortOrder
    verified?: SortOrder
    createdAt?: SortOrder
    asset?: AssetOrderByWithRelationInput
  }

  export type MaintenanceReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: MaintenanceReportWhereInput | MaintenanceReportWhereInput[]
    OR?: MaintenanceReportWhereInput[]
    NOT?: MaintenanceReportWhereInput | MaintenanceReportWhereInput[]
    assetId?: StringFilter<"MaintenanceReport"> | string
    driverName?: StringNullableFilter<"MaintenanceReport"> | string | null
    partSerialNo?: StringNullableFilter<"MaintenanceReport"> | string | null
    cost?: DecimalFilter<"MaintenanceReport"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"MaintenanceReport"> | string | null
    verified?: BoolFilter<"MaintenanceReport"> | boolean
    createdAt?: DateTimeFilter<"MaintenanceReport"> | Date | string
    asset?: XOR<AssetScalarRelationFilter, AssetWhereInput>
  }, "id">

  export type MaintenanceReportOrderByWithAggregationInput = {
    id?: SortOrder
    assetId?: SortOrder
    driverName?: SortOrderInput | SortOrder
    partSerialNo?: SortOrderInput | SortOrder
    cost?: SortOrder
    remarks?: SortOrderInput | SortOrder
    verified?: SortOrder
    createdAt?: SortOrder
    _count?: MaintenanceReportCountOrderByAggregateInput
    _avg?: MaintenanceReportAvgOrderByAggregateInput
    _max?: MaintenanceReportMaxOrderByAggregateInput
    _min?: MaintenanceReportMinOrderByAggregateInput
    _sum?: MaintenanceReportSumOrderByAggregateInput
  }

  export type MaintenanceReportScalarWhereWithAggregatesInput = {
    AND?: MaintenanceReportScalarWhereWithAggregatesInput | MaintenanceReportScalarWhereWithAggregatesInput[]
    OR?: MaintenanceReportScalarWhereWithAggregatesInput[]
    NOT?: MaintenanceReportScalarWhereWithAggregatesInput | MaintenanceReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"MaintenanceReport"> | string
    assetId?: StringWithAggregatesFilter<"MaintenanceReport"> | string
    driverName?: StringNullableWithAggregatesFilter<"MaintenanceReport"> | string | null
    partSerialNo?: StringNullableWithAggregatesFilter<"MaintenanceReport"> | string | null
    cost?: DecimalWithAggregatesFilter<"MaintenanceReport"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableWithAggregatesFilter<"MaintenanceReport"> | string | null
    verified?: BoolWithAggregatesFilter<"MaintenanceReport"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"MaintenanceReport"> | Date | string
  }

  export type PlantReportWhereInput = {
    AND?: PlantReportWhereInput | PlantReportWhereInput[]
    OR?: PlantReportWhereInput[]
    NOT?: PlantReportWhereInput | PlantReportWhereInput[]
    id?: StringFilter<"PlantReport"> | string
    date?: DateTimeFilter<"PlantReport"> | Date | string
    description?: StringNullableFilter<"PlantReport"> | string | null
    remarks?: StringNullableFilter<"PlantReport"> | string | null
    componentName?: StringFilter<"PlantReport"> | string
    componentDetails?: StringNullableFilter<"PlantReport"> | string | null
    componentSerialNo?: StringNullableFilter<"PlantReport"> | string | null
    maintenanceStart?: DateTimeNullableFilter<"PlantReport"> | Date | string | null
    maintenanceEnd?: DateTimeNullableFilter<"PlantReport"> | Date | string | null
    plantStartTime?: DateTimeNullableFilter<"PlantReport"> | Date | string | null
    plantStopTime?: DateTimeNullableFilter<"PlantReport"> | Date | string | null
    checkedByAdmin?: BoolFilter<"PlantReport"> | boolean
    createdAt?: DateTimeFilter<"PlantReport"> | Date | string
  }

  export type PlantReportOrderByWithRelationInput = {
    id?: SortOrder
    date?: SortOrder
    description?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    componentName?: SortOrder
    componentDetails?: SortOrderInput | SortOrder
    componentSerialNo?: SortOrderInput | SortOrder
    maintenanceStart?: SortOrderInput | SortOrder
    maintenanceEnd?: SortOrderInput | SortOrder
    plantStartTime?: SortOrderInput | SortOrder
    plantStopTime?: SortOrderInput | SortOrder
    checkedByAdmin?: SortOrder
    createdAt?: SortOrder
  }

  export type PlantReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: PlantReportWhereInput | PlantReportWhereInput[]
    OR?: PlantReportWhereInput[]
    NOT?: PlantReportWhereInput | PlantReportWhereInput[]
    date?: DateTimeFilter<"PlantReport"> | Date | string
    description?: StringNullableFilter<"PlantReport"> | string | null
    remarks?: StringNullableFilter<"PlantReport"> | string | null
    componentName?: StringFilter<"PlantReport"> | string
    componentDetails?: StringNullableFilter<"PlantReport"> | string | null
    componentSerialNo?: StringNullableFilter<"PlantReport"> | string | null
    maintenanceStart?: DateTimeNullableFilter<"PlantReport"> | Date | string | null
    maintenanceEnd?: DateTimeNullableFilter<"PlantReport"> | Date | string | null
    plantStartTime?: DateTimeNullableFilter<"PlantReport"> | Date | string | null
    plantStopTime?: DateTimeNullableFilter<"PlantReport"> | Date | string | null
    checkedByAdmin?: BoolFilter<"PlantReport"> | boolean
    createdAt?: DateTimeFilter<"PlantReport"> | Date | string
  }, "id">

  export type PlantReportOrderByWithAggregationInput = {
    id?: SortOrder
    date?: SortOrder
    description?: SortOrderInput | SortOrder
    remarks?: SortOrderInput | SortOrder
    componentName?: SortOrder
    componentDetails?: SortOrderInput | SortOrder
    componentSerialNo?: SortOrderInput | SortOrder
    maintenanceStart?: SortOrderInput | SortOrder
    maintenanceEnd?: SortOrderInput | SortOrder
    plantStartTime?: SortOrderInput | SortOrder
    plantStopTime?: SortOrderInput | SortOrder
    checkedByAdmin?: SortOrder
    createdAt?: SortOrder
    _count?: PlantReportCountOrderByAggregateInput
    _max?: PlantReportMaxOrderByAggregateInput
    _min?: PlantReportMinOrderByAggregateInput
  }

  export type PlantReportScalarWhereWithAggregatesInput = {
    AND?: PlantReportScalarWhereWithAggregatesInput | PlantReportScalarWhereWithAggregatesInput[]
    OR?: PlantReportScalarWhereWithAggregatesInput[]
    NOT?: PlantReportScalarWhereWithAggregatesInput | PlantReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"PlantReport"> | string
    date?: DateTimeWithAggregatesFilter<"PlantReport"> | Date | string
    description?: StringNullableWithAggregatesFilter<"PlantReport"> | string | null
    remarks?: StringNullableWithAggregatesFilter<"PlantReport"> | string | null
    componentName?: StringWithAggregatesFilter<"PlantReport"> | string
    componentDetails?: StringNullableWithAggregatesFilter<"PlantReport"> | string | null
    componentSerialNo?: StringNullableWithAggregatesFilter<"PlantReport"> | string | null
    maintenanceStart?: DateTimeNullableWithAggregatesFilter<"PlantReport"> | Date | string | null
    maintenanceEnd?: DateTimeNullableWithAggregatesFilter<"PlantReport"> | Date | string | null
    plantStartTime?: DateTimeNullableWithAggregatesFilter<"PlantReport"> | Date | string | null
    plantStopTime?: DateTimeNullableWithAggregatesFilter<"PlantReport"> | Date | string | null
    checkedByAdmin?: BoolWithAggregatesFilter<"PlantReport"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"PlantReport"> | Date | string
  }

  export type AuditLogWhereInput = {
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    userId?: StringFilter<"AuditLog"> | string
    entityType?: StringFilter<"AuditLog"> | string
    entityId?: StringFilter<"AuditLog"> | string
    action?: StringFilter<"AuditLog"> | string
    oldData?: JsonNullableFilter<"AuditLog">
    newData?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }

  export type AuditLogOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    action?: SortOrder
    oldData?: SortOrderInput | SortOrder
    newData?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: UserOrderByWithRelationInput
  }

  export type AuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuditLogWhereInput | AuditLogWhereInput[]
    OR?: AuditLogWhereInput[]
    NOT?: AuditLogWhereInput | AuditLogWhereInput[]
    userId?: StringFilter<"AuditLog"> | string
    entityType?: StringFilter<"AuditLog"> | string
    entityId?: StringFilter<"AuditLog"> | string
    action?: StringFilter<"AuditLog"> | string
    oldData?: JsonNullableFilter<"AuditLog">
    newData?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
    user?: XOR<UserScalarRelationFilter, UserWhereInput>
  }, "id">

  export type AuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    action?: SortOrder
    oldData?: SortOrderInput | SortOrder
    newData?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuditLogCountOrderByAggregateInput
    _max?: AuditLogMaxOrderByAggregateInput
    _min?: AuditLogMinOrderByAggregateInput
  }

  export type AuditLogScalarWhereWithAggregatesInput = {
    AND?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    OR?: AuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuditLogScalarWhereWithAggregatesInput | AuditLogScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"AuditLog"> | string
    userId?: StringWithAggregatesFilter<"AuditLog"> | string
    entityType?: StringWithAggregatesFilter<"AuditLog"> | string
    entityId?: StringWithAggregatesFilter<"AuditLog"> | string
    action?: StringWithAggregatesFilter<"AuditLog"> | string
    oldData?: JsonNullableWithAggregatesFilter<"AuditLog">
    newData?: JsonNullableWithAggregatesFilter<"AuditLog">
    createdAt?: DateTimeWithAggregatesFilter<"AuditLog"> | Date | string
  }

  export type UserCreateInput = {
    id?: string
    name: string
    email: string
    passwordHash: string
    role?: $Enums.Role
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sheetPermissions?: SheetPermissionCreateNestedManyWithoutUserInput
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateInput = {
    id?: string
    name: string
    email: string
    passwordHash: string
    role?: $Enums.Role
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sheetPermissions?: SheetPermissionUncheckedCreateNestedManyWithoutUserInput
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheetPermissions?: SheetPermissionUpdateManyWithoutUserNestedInput
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheetPermissions?: SheetPermissionUncheckedUpdateManyWithoutUserNestedInput
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserCreateManyInput = {
    id?: string
    name: string
    email: string
    passwordHash: string
    role?: $Enums.Role
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type UserUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetDefinitionCreateInput = {
    id?: string
    name: string
    description?: string | null
    moduleKey: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    rates?: RateCreateNestedManyWithoutSheetInput
    permissions?: SheetPermissionCreateNestedManyWithoutSheetInput
  }

  export type SheetDefinitionUncheckedCreateInput = {
    id?: string
    name: string
    description?: string | null
    moduleKey: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    rates?: RateUncheckedCreateNestedManyWithoutSheetInput
    permissions?: SheetPermissionUncheckedCreateNestedManyWithoutSheetInput
  }

  export type SheetDefinitionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    moduleKey?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rates?: RateUpdateManyWithoutSheetNestedInput
    permissions?: SheetPermissionUpdateManyWithoutSheetNestedInput
  }

  export type SheetDefinitionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    moduleKey?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rates?: RateUncheckedUpdateManyWithoutSheetNestedInput
    permissions?: SheetPermissionUncheckedUpdateManyWithoutSheetNestedInput
  }

  export type SheetDefinitionCreateManyInput = {
    id?: string
    name: string
    description?: string | null
    moduleKey: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SheetDefinitionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    moduleKey?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetDefinitionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    moduleKey?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetPermissionCreateInput = {
    id?: string
    action: $Enums.SheetAction
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSheetPermissionsInput
    sheet: SheetDefinitionCreateNestedOneWithoutPermissionsInput
  }

  export type SheetPermissionUncheckedCreateInput = {
    id?: string
    userId: string
    sheetId: string
    action: $Enums.SheetAction
    createdAt?: Date | string
  }

  export type SheetPermissionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSheetPermissionsNestedInput
    sheet?: SheetDefinitionUpdateOneRequiredWithoutPermissionsNestedInput
  }

  export type SheetPermissionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetPermissionCreateManyInput = {
    id?: string
    userId: string
    sheetId: string
    action: $Enums.SheetAction
    createdAt?: Date | string
  }

  export type SheetPermissionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetPermissionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssetCreateInput = {
    id?: string
    name: string
    serialNo?: string | null
    registrationNo?: string | null
    type: $Enums.AssetType
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    fuelLogs?: FuelDispenseLogCreateNestedManyWithoutAssetInput
    maintenance?: MaintenanceReportCreateNestedManyWithoutAssetInput
  }

  export type AssetUncheckedCreateInput = {
    id?: string
    name: string
    serialNo?: string | null
    registrationNo?: string | null
    type: $Enums.AssetType
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    fuelLogs?: FuelDispenseLogUncheckedCreateNestedManyWithoutAssetInput
    maintenance?: MaintenanceReportUncheckedCreateNestedManyWithoutAssetInput
  }

  export type AssetUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    registrationNo?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumAssetTypeFieldUpdateOperationsInput | $Enums.AssetType
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fuelLogs?: FuelDispenseLogUpdateManyWithoutAssetNestedInput
    maintenance?: MaintenanceReportUpdateManyWithoutAssetNestedInput
  }

  export type AssetUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    registrationNo?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumAssetTypeFieldUpdateOperationsInput | $Enums.AssetType
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fuelLogs?: FuelDispenseLogUncheckedUpdateManyWithoutAssetNestedInput
    maintenance?: MaintenanceReportUncheckedUpdateManyWithoutAssetNestedInput
  }

  export type AssetCreateManyInput = {
    id?: string
    name: string
    serialNo?: string | null
    registrationNo?: string | null
    type: $Enums.AssetType
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AssetUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    registrationNo?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumAssetTypeFieldUpdateOperationsInput | $Enums.AssetType
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AssetUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    registrationNo?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumAssetTypeFieldUpdateOperationsInput | $Enums.AssetType
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryItemCreateInput = {
    id?: string
    name: string
    category?: string | null
    stock: Decimal | DecimalJsLike | number | string
    reorderLevel?: Decimal | DecimalJsLike | number | string | null
    location?: string | null
    serialNo?: string | null
    supplier?: string | null
    buyingRate?: Decimal | DecimalJsLike | number | string | null
    sellingRate?: Decimal | DecimalJsLike | number | string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InventoryItemUncheckedCreateInput = {
    id?: string
    name: string
    category?: string | null
    stock: Decimal | DecimalJsLike | number | string
    reorderLevel?: Decimal | DecimalJsLike | number | string | null
    location?: string | null
    serialNo?: string | null
    supplier?: string | null
    buyingRate?: Decimal | DecimalJsLike | number | string | null
    sellingRate?: Decimal | DecimalJsLike | number | string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InventoryItemUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    stock?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reorderLevel?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    supplier?: NullableStringFieldUpdateOperationsInput | string | null
    buyingRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    sellingRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryItemUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    stock?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reorderLevel?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    supplier?: NullableStringFieldUpdateOperationsInput | string | null
    buyingRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    sellingRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryItemCreateManyInput = {
    id?: string
    name: string
    category?: string | null
    stock: Decimal | DecimalJsLike | number | string
    reorderLevel?: Decimal | DecimalJsLike | number | string | null
    location?: string | null
    serialNo?: string | null
    supplier?: string | null
    buyingRate?: Decimal | DecimalJsLike | number | string | null
    sellingRate?: Decimal | DecimalJsLike | number | string | null
    remarks?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type InventoryItemUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    stock?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reorderLevel?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    supplier?: NullableStringFieldUpdateOperationsInput | string | null
    buyingRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    sellingRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InventoryItemUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    category?: NullableStringFieldUpdateOperationsInput | string | null
    stock?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    reorderLevel?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    location?: NullableStringFieldUpdateOperationsInput | string | null
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    supplier?: NullableStringFieldUpdateOperationsInput | string | null
    buyingRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    sellingRate?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateCreateInput = {
    id?: string
    name: string
    enteredRate: Decimal | DecimalJsLike | number | string
    taxableAmount: Decimal | DecimalJsLike | number | string
    vatAmount: Decimal | DecimalJsLike | number | string
    isInternal: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sheet: SheetDefinitionCreateNestedOneWithoutRatesInput
  }

  export type RateUncheckedCreateInput = {
    id?: string
    sheetId: string
    name: string
    enteredRate: Decimal | DecimalJsLike | number | string
    taxableAmount: Decimal | DecimalJsLike | number | string
    vatAmount: Decimal | DecimalJsLike | number | string
    isInternal: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    enteredRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheet?: SheetDefinitionUpdateOneRequiredWithoutRatesNestedInput
  }

  export type RateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    enteredRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateCreateManyInput = {
    id?: string
    sheetId: string
    name: string
    enteredRate: Decimal | DecimalJsLike | number | string
    taxableAmount: Decimal | DecimalJsLike | number | string
    vatAmount: Decimal | DecimalJsLike | number | string
    isInternal: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    enteredRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    enteredRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelIntakeLogCreateInput = {
    id?: string
    reportId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    quantity: Decimal | DecimalJsLike | number | string
    receiptNo?: string | null
    pumpReading?: string | null
    driverName?: string | null
    createdAt?: Date | string
  }

  export type FuelIntakeLogUncheckedCreateInput = {
    id?: string
    reportId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    quantity: Decimal | DecimalJsLike | number | string
    receiptNo?: string | null
    pumpReading?: string | null
    driverName?: string | null
    createdAt?: Date | string
  }

  export type FuelIntakeLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    receiptNo?: NullableStringFieldUpdateOperationsInput | string | null
    pumpReading?: NullableStringFieldUpdateOperationsInput | string | null
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelIntakeLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    receiptNo?: NullableStringFieldUpdateOperationsInput | string | null
    pumpReading?: NullableStringFieldUpdateOperationsInput | string | null
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelIntakeLogCreateManyInput = {
    id?: string
    reportId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    quantity: Decimal | DecimalJsLike | number | string
    receiptNo?: string | null
    pumpReading?: string | null
    driverName?: string | null
    createdAt?: Date | string
  }

  export type FuelIntakeLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    receiptNo?: NullableStringFieldUpdateOperationsInput | string | null
    pumpReading?: NullableStringFieldUpdateOperationsInput | string | null
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelIntakeLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    receiptNo?: NullableStringFieldUpdateOperationsInput | string | null
    pumpReading?: NullableStringFieldUpdateOperationsInput | string | null
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelDispenseLogCreateInput = {
    id?: string
    reportId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    litres: Decimal | DecimalJsLike | number | string
    driverName?: string | null
    asset: AssetCreateNestedOneWithoutFuelLogsInput
  }

  export type FuelDispenseLogUncheckedCreateInput = {
    id?: string
    reportId: string
    assetId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    litres: Decimal | DecimalJsLike | number | string
    driverName?: string | null
  }

  export type FuelDispenseLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    litres?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    asset?: AssetUpdateOneRequiredWithoutFuelLogsNestedInput
  }

  export type FuelDispenseLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    assetId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    litres?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FuelDispenseLogCreateManyInput = {
    id?: string
    reportId: string
    assetId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    litres: Decimal | DecimalJsLike | number | string
    driverName?: string | null
  }

  export type FuelDispenseLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    litres?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FuelDispenseLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    assetId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    litres?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type RawMaterialRecordCreateInput = {
    id?: string
    materialName: string
    quantity: Decimal | DecimalJsLike | number | string
    vehicleNo?: string | null
    remarks?: string | null
    recordedAt?: Date | string
  }

  export type RawMaterialRecordUncheckedCreateInput = {
    id?: string
    materialName: string
    quantity: Decimal | DecimalJsLike | number | string
    vehicleNo?: string | null
    remarks?: string | null
    recordedAt?: Date | string
  }

  export type RawMaterialRecordUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialName?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vehicleNo?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RawMaterialRecordUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialName?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vehicleNo?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RawMaterialRecordCreateManyInput = {
    id?: string
    materialName: string
    quantity: Decimal | DecimalJsLike | number | string
    vehicleNo?: string | null
    remarks?: string | null
    recordedAt?: Date | string
  }

  export type RawMaterialRecordUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialName?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vehicleNo?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RawMaterialRecordUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    materialName?: StringFieldUpdateOperationsInput | string
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vehicleNo?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    recordedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateInput = {
    id?: string
    productName: string
    productCode?: string | null
    size?: string | null
    quantity: Decimal | DecimalJsLike | number | string
    details?: string | null
    usedFor?: string | null
    orderedBy: string
    orderPlacedAt: Date | string
    receivedAt?: Date | string | null
    remarks?: string | null
    comments?: string | null
    createdAt?: Date | string
  }

  export type OrderUncheckedCreateInput = {
    id?: string
    productName: string
    productCode?: string | null
    size?: string | null
    quantity: Decimal | DecimalJsLike | number | string
    details?: string | null
    usedFor?: string | null
    orderedBy: string
    orderPlacedAt: Date | string
    receivedAt?: Date | string | null
    remarks?: string | null
    comments?: string | null
    createdAt?: Date | string
  }

  export type OrderUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    productCode?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    usedFor?: NullableStringFieldUpdateOperationsInput | string | null
    orderedBy?: StringFieldUpdateOperationsInput | string
    orderPlacedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    receivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    productCode?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    usedFor?: NullableStringFieldUpdateOperationsInput | string | null
    orderedBy?: StringFieldUpdateOperationsInput | string
    orderPlacedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    receivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderCreateManyInput = {
    id?: string
    productName: string
    productCode?: string | null
    size?: string | null
    quantity: Decimal | DecimalJsLike | number | string
    details?: string | null
    usedFor?: string | null
    orderedBy: string
    orderPlacedAt: Date | string
    receivedAt?: Date | string | null
    remarks?: string | null
    comments?: string | null
    createdAt?: Date | string
  }

  export type OrderUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    productCode?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    usedFor?: NullableStringFieldUpdateOperationsInput | string | null
    orderedBy?: StringFieldUpdateOperationsInput | string
    orderPlacedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    receivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OrderUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    productName?: StringFieldUpdateOperationsInput | string
    productCode?: NullableStringFieldUpdateOperationsInput | string | null
    size?: NullableStringFieldUpdateOperationsInput | string | null
    quantity?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    details?: NullableStringFieldUpdateOperationsInput | string | null
    usedFor?: NullableStringFieldUpdateOperationsInput | string | null
    orderedBy?: StringFieldUpdateOperationsInput | string
    orderPlacedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    receivedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    comments?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceReportCreateInput = {
    id?: string
    driverName?: string | null
    partSerialNo?: string | null
    cost: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    verified?: boolean
    createdAt?: Date | string
    asset: AssetCreateNestedOneWithoutMaintenanceInput
  }

  export type MaintenanceReportUncheckedCreateInput = {
    id?: string
    assetId: string
    driverName?: string | null
    partSerialNo?: string | null
    cost: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    verified?: boolean
    createdAt?: Date | string
  }

  export type MaintenanceReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    partSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    verified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    asset?: AssetUpdateOneRequiredWithoutMaintenanceNestedInput
  }

  export type MaintenanceReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    assetId?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    partSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    verified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceReportCreateManyInput = {
    id?: string
    assetId: string
    driverName?: string | null
    partSerialNo?: string | null
    cost: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    verified?: boolean
    createdAt?: Date | string
  }

  export type MaintenanceReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    partSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    verified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    assetId?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    partSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    verified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlantReportCreateInput = {
    id?: string
    date: Date | string
    description?: string | null
    remarks?: string | null
    componentName: string
    componentDetails?: string | null
    componentSerialNo?: string | null
    maintenanceStart?: Date | string | null
    maintenanceEnd?: Date | string | null
    plantStartTime?: Date | string | null
    plantStopTime?: Date | string | null
    checkedByAdmin?: boolean
    createdAt?: Date | string
  }

  export type PlantReportUncheckedCreateInput = {
    id?: string
    date: Date | string
    description?: string | null
    remarks?: string | null
    componentName: string
    componentDetails?: string | null
    componentSerialNo?: string | null
    maintenanceStart?: Date | string | null
    maintenanceEnd?: Date | string | null
    plantStartTime?: Date | string | null
    plantStopTime?: Date | string | null
    checkedByAdmin?: boolean
    createdAt?: Date | string
  }

  export type PlantReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    componentName?: StringFieldUpdateOperationsInput | string
    componentDetails?: NullableStringFieldUpdateOperationsInput | string | null
    componentSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    maintenanceStart?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    maintenanceEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    plantStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    plantStopTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    checkedByAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlantReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    componentName?: StringFieldUpdateOperationsInput | string
    componentDetails?: NullableStringFieldUpdateOperationsInput | string | null
    componentSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    maintenanceStart?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    maintenanceEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    plantStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    plantStopTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    checkedByAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlantReportCreateManyInput = {
    id?: string
    date: Date | string
    description?: string | null
    remarks?: string | null
    componentName: string
    componentDetails?: string | null
    componentSerialNo?: string | null
    maintenanceStart?: Date | string | null
    maintenanceEnd?: Date | string | null
    plantStartTime?: Date | string | null
    plantStopTime?: Date | string | null
    checkedByAdmin?: boolean
    createdAt?: Date | string
  }

  export type PlantReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    componentName?: StringFieldUpdateOperationsInput | string
    componentDetails?: NullableStringFieldUpdateOperationsInput | string | null
    componentSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    maintenanceStart?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    maintenanceEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    plantStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    plantStopTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    checkedByAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PlantReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    componentName?: StringFieldUpdateOperationsInput | string
    componentDetails?: NullableStringFieldUpdateOperationsInput | string | null
    componentSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    maintenanceStart?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    maintenanceEnd?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    plantStartTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    plantStopTime?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    checkedByAdmin?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateInput = {
    id?: string
    entityType: string
    entityId: string
    action: string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutAuditLogsInput
  }

  export type AuditLogUncheckedCreateInput = {
    id?: string
    userId: string
    entityType: string
    entityId: string
    action: string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutAuditLogsNestedInput
  }

  export type AuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogCreateManyInput = {
    id?: string
    userId: string
    entityType: string
    entityId: string
    action: string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SheetPermissionListRelationFilter = {
    every?: SheetPermissionWhereInput
    some?: SheetPermissionWhereInput
    none?: SheetPermissionWhereInput
  }

  export type AuditLogListRelationFilter = {
    every?: AuditLogWhereInput
    some?: AuditLogWhereInput
    none?: AuditLogWhereInput
  }

  export type SheetPermissionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuditLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type UserMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    passwordHash?: SortOrder
    role?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type RateListRelationFilter = {
    every?: RateWhereInput
    some?: RateWhereInput
    none?: RateWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type RateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SheetDefinitionCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    moduleKey?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SheetDefinitionMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    moduleKey?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SheetDefinitionMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    description?: SortOrder
    moduleKey?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumSheetActionFilter<$PrismaModel = never> = {
    equals?: $Enums.SheetAction | EnumSheetActionFieldRefInput<$PrismaModel>
    in?: $Enums.SheetAction[] | ListEnumSheetActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.SheetAction[] | ListEnumSheetActionFieldRefInput<$PrismaModel>
    not?: NestedEnumSheetActionFilter<$PrismaModel> | $Enums.SheetAction
  }

  export type UserScalarRelationFilter = {
    is?: UserWhereInput
    isNot?: UserWhereInput
  }

  export type SheetDefinitionScalarRelationFilter = {
    is?: SheetDefinitionWhereInput
    isNot?: SheetDefinitionWhereInput
  }

  export type SheetPermissionUserIdSheetIdActionCompoundUniqueInput = {
    userId: string
    sheetId: string
    action: $Enums.SheetAction
  }

  export type SheetPermissionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sheetId?: SortOrder
    action?: SortOrder
    createdAt?: SortOrder
  }

  export type SheetPermissionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sheetId?: SortOrder
    action?: SortOrder
    createdAt?: SortOrder
  }

  export type SheetPermissionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    sheetId?: SortOrder
    action?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumSheetActionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SheetAction | EnumSheetActionFieldRefInput<$PrismaModel>
    in?: $Enums.SheetAction[] | ListEnumSheetActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.SheetAction[] | ListEnumSheetActionFieldRefInput<$PrismaModel>
    not?: NestedEnumSheetActionWithAggregatesFilter<$PrismaModel> | $Enums.SheetAction
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSheetActionFilter<$PrismaModel>
    _max?: NestedEnumSheetActionFilter<$PrismaModel>
  }

  export type EnumAssetTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetType | EnumAssetTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AssetType[] | ListEnumAssetTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssetType[] | ListEnumAssetTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAssetTypeFilter<$PrismaModel> | $Enums.AssetType
  }

  export type FuelDispenseLogListRelationFilter = {
    every?: FuelDispenseLogWhereInput
    some?: FuelDispenseLogWhereInput
    none?: FuelDispenseLogWhereInput
  }

  export type MaintenanceReportListRelationFilter = {
    every?: MaintenanceReportWhereInput
    some?: MaintenanceReportWhereInput
    none?: MaintenanceReportWhereInput
  }

  export type FuelDispenseLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MaintenanceReportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AssetCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    serialNo?: SortOrder
    registrationNo?: SortOrder
    type?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssetMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    serialNo?: SortOrder
    registrationNo?: SortOrder
    type?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type AssetMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    serialNo?: SortOrder
    registrationNo?: SortOrder
    type?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumAssetTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetType | EnumAssetTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AssetType[] | ListEnumAssetTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssetType[] | ListEnumAssetTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAssetTypeWithAggregatesFilter<$PrismaModel> | $Enums.AssetType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAssetTypeFilter<$PrismaModel>
    _max?: NestedEnumAssetTypeFilter<$PrismaModel>
  }

  export type DecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type InventoryItemCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    stock?: SortOrder
    reorderLevel?: SortOrder
    location?: SortOrder
    serialNo?: SortOrder
    supplier?: SortOrder
    buyingRate?: SortOrder
    sellingRate?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InventoryItemAvgOrderByAggregateInput = {
    stock?: SortOrder
    reorderLevel?: SortOrder
    buyingRate?: SortOrder
    sellingRate?: SortOrder
  }

  export type InventoryItemMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    stock?: SortOrder
    reorderLevel?: SortOrder
    location?: SortOrder
    serialNo?: SortOrder
    supplier?: SortOrder
    buyingRate?: SortOrder
    sellingRate?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InventoryItemMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    category?: SortOrder
    stock?: SortOrder
    reorderLevel?: SortOrder
    location?: SortOrder
    serialNo?: SortOrder
    supplier?: SortOrder
    buyingRate?: SortOrder
    sellingRate?: SortOrder
    remarks?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type InventoryItemSumOrderByAggregateInput = {
    stock?: SortOrder
    reorderLevel?: SortOrder
    buyingRate?: SortOrder
    sellingRate?: SortOrder
  }

  export type DecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type RateCountOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    name?: SortOrder
    enteredRate?: SortOrder
    taxableAmount?: SortOrder
    vatAmount?: SortOrder
    isInternal?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RateAvgOrderByAggregateInput = {
    enteredRate?: SortOrder
    taxableAmount?: SortOrder
    vatAmount?: SortOrder
  }

  export type RateMaxOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    name?: SortOrder
    enteredRate?: SortOrder
    taxableAmount?: SortOrder
    vatAmount?: SortOrder
    isInternal?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RateMinOrderByAggregateInput = {
    id?: SortOrder
    sheetId?: SortOrder
    name?: SortOrder
    enteredRate?: SortOrder
    taxableAmount?: SortOrder
    vatAmount?: SortOrder
    isInternal?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type RateSumOrderByAggregateInput = {
    enteredRate?: SortOrder
    taxableAmount?: SortOrder
    vatAmount?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type FuelIntakeLogCountOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    quantity?: SortOrder
    receiptNo?: SortOrder
    pumpReading?: SortOrder
    driverName?: SortOrder
    createdAt?: SortOrder
  }

  export type FuelIntakeLogAvgOrderByAggregateInput = {
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    quantity?: SortOrder
  }

  export type FuelIntakeLogMaxOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    quantity?: SortOrder
    receiptNo?: SortOrder
    pumpReading?: SortOrder
    driverName?: SortOrder
    createdAt?: SortOrder
  }

  export type FuelIntakeLogMinOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    quantity?: SortOrder
    receiptNo?: SortOrder
    pumpReading?: SortOrder
    driverName?: SortOrder
    createdAt?: SortOrder
  }

  export type FuelIntakeLogSumOrderByAggregateInput = {
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    quantity?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type AssetScalarRelationFilter = {
    is?: AssetWhereInput
    isNot?: AssetWhereInput
  }

  export type FuelDispenseLogReportIdAssetIdBsYearBsMonthBsDayCompoundUniqueInput = {
    reportId: string
    assetId: string
    bsYear: number
    bsMonth: number
    bsDay: number
  }

  export type FuelDispenseLogCountOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    assetId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    litres?: SortOrder
    driverName?: SortOrder
  }

  export type FuelDispenseLogAvgOrderByAggregateInput = {
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    litres?: SortOrder
  }

  export type FuelDispenseLogMaxOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    assetId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    litres?: SortOrder
    driverName?: SortOrder
  }

  export type FuelDispenseLogMinOrderByAggregateInput = {
    id?: SortOrder
    reportId?: SortOrder
    assetId?: SortOrder
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    adDate?: SortOrder
    litres?: SortOrder
    driverName?: SortOrder
  }

  export type FuelDispenseLogSumOrderByAggregateInput = {
    bsYear?: SortOrder
    bsMonth?: SortOrder
    bsDay?: SortOrder
    litres?: SortOrder
  }

  export type RawMaterialRecordCountOrderByAggregateInput = {
    id?: SortOrder
    materialName?: SortOrder
    quantity?: SortOrder
    vehicleNo?: SortOrder
    remarks?: SortOrder
    recordedAt?: SortOrder
  }

  export type RawMaterialRecordAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type RawMaterialRecordMaxOrderByAggregateInput = {
    id?: SortOrder
    materialName?: SortOrder
    quantity?: SortOrder
    vehicleNo?: SortOrder
    remarks?: SortOrder
    recordedAt?: SortOrder
  }

  export type RawMaterialRecordMinOrderByAggregateInput = {
    id?: SortOrder
    materialName?: SortOrder
    quantity?: SortOrder
    vehicleNo?: SortOrder
    remarks?: SortOrder
    recordedAt?: SortOrder
  }

  export type RawMaterialRecordSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type OrderCountOrderByAggregateInput = {
    id?: SortOrder
    productName?: SortOrder
    productCode?: SortOrder
    size?: SortOrder
    quantity?: SortOrder
    details?: SortOrder
    usedFor?: SortOrder
    orderedBy?: SortOrder
    orderPlacedAt?: SortOrder
    receivedAt?: SortOrder
    remarks?: SortOrder
    comments?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderAvgOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type OrderMaxOrderByAggregateInput = {
    id?: SortOrder
    productName?: SortOrder
    productCode?: SortOrder
    size?: SortOrder
    quantity?: SortOrder
    details?: SortOrder
    usedFor?: SortOrder
    orderedBy?: SortOrder
    orderPlacedAt?: SortOrder
    receivedAt?: SortOrder
    remarks?: SortOrder
    comments?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderMinOrderByAggregateInput = {
    id?: SortOrder
    productName?: SortOrder
    productCode?: SortOrder
    size?: SortOrder
    quantity?: SortOrder
    details?: SortOrder
    usedFor?: SortOrder
    orderedBy?: SortOrder
    orderPlacedAt?: SortOrder
    receivedAt?: SortOrder
    remarks?: SortOrder
    comments?: SortOrder
    createdAt?: SortOrder
  }

  export type OrderSumOrderByAggregateInput = {
    quantity?: SortOrder
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type MaintenanceReportCountOrderByAggregateInput = {
    id?: SortOrder
    assetId?: SortOrder
    driverName?: SortOrder
    partSerialNo?: SortOrder
    cost?: SortOrder
    remarks?: SortOrder
    verified?: SortOrder
    createdAt?: SortOrder
  }

  export type MaintenanceReportAvgOrderByAggregateInput = {
    cost?: SortOrder
  }

  export type MaintenanceReportMaxOrderByAggregateInput = {
    id?: SortOrder
    assetId?: SortOrder
    driverName?: SortOrder
    partSerialNo?: SortOrder
    cost?: SortOrder
    remarks?: SortOrder
    verified?: SortOrder
    createdAt?: SortOrder
  }

  export type MaintenanceReportMinOrderByAggregateInput = {
    id?: SortOrder
    assetId?: SortOrder
    driverName?: SortOrder
    partSerialNo?: SortOrder
    cost?: SortOrder
    remarks?: SortOrder
    verified?: SortOrder
    createdAt?: SortOrder
  }

  export type MaintenanceReportSumOrderByAggregateInput = {
    cost?: SortOrder
  }

  export type PlantReportCountOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    description?: SortOrder
    remarks?: SortOrder
    componentName?: SortOrder
    componentDetails?: SortOrder
    componentSerialNo?: SortOrder
    maintenanceStart?: SortOrder
    maintenanceEnd?: SortOrder
    plantStartTime?: SortOrder
    plantStopTime?: SortOrder
    checkedByAdmin?: SortOrder
    createdAt?: SortOrder
  }

  export type PlantReportMaxOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    description?: SortOrder
    remarks?: SortOrder
    componentName?: SortOrder
    componentDetails?: SortOrder
    componentSerialNo?: SortOrder
    maintenanceStart?: SortOrder
    maintenanceEnd?: SortOrder
    plantStartTime?: SortOrder
    plantStopTime?: SortOrder
    checkedByAdmin?: SortOrder
    createdAt?: SortOrder
  }

  export type PlantReportMinOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    description?: SortOrder
    remarks?: SortOrder
    componentName?: SortOrder
    componentDetails?: SortOrder
    componentSerialNo?: SortOrder
    maintenanceStart?: SortOrder
    maintenanceEnd?: SortOrder
    plantStartTime?: SortOrder
    plantStopTime?: SortOrder
    checkedByAdmin?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    action?: SortOrder
    oldData?: SortOrder
    newData?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    action?: SortOrder
    createdAt?: SortOrder
  }

  export type AuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    entityType?: SortOrder
    entityId?: SortOrder
    action?: SortOrder
    createdAt?: SortOrder
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type SheetPermissionCreateNestedManyWithoutUserInput = {
    create?: XOR<SheetPermissionCreateWithoutUserInput, SheetPermissionUncheckedCreateWithoutUserInput> | SheetPermissionCreateWithoutUserInput[] | SheetPermissionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SheetPermissionCreateOrConnectWithoutUserInput | SheetPermissionCreateOrConnectWithoutUserInput[]
    createMany?: SheetPermissionCreateManyUserInputEnvelope
    connect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
  }

  export type AuditLogCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type SheetPermissionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SheetPermissionCreateWithoutUserInput, SheetPermissionUncheckedCreateWithoutUserInput> | SheetPermissionCreateWithoutUserInput[] | SheetPermissionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SheetPermissionCreateOrConnectWithoutUserInput | SheetPermissionCreateOrConnectWithoutUserInput[]
    createMany?: SheetPermissionCreateManyUserInputEnvelope
    connect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
  }

  export type AuditLogUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumRoleFieldUpdateOperationsInput = {
    set?: $Enums.Role
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SheetPermissionUpdateManyWithoutUserNestedInput = {
    create?: XOR<SheetPermissionCreateWithoutUserInput, SheetPermissionUncheckedCreateWithoutUserInput> | SheetPermissionCreateWithoutUserInput[] | SheetPermissionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SheetPermissionCreateOrConnectWithoutUserInput | SheetPermissionCreateOrConnectWithoutUserInput[]
    upsert?: SheetPermissionUpsertWithWhereUniqueWithoutUserInput | SheetPermissionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SheetPermissionCreateManyUserInputEnvelope
    set?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    disconnect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    delete?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    connect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    update?: SheetPermissionUpdateWithWhereUniqueWithoutUserInput | SheetPermissionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SheetPermissionUpdateManyWithWhereWithoutUserInput | SheetPermissionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SheetPermissionScalarWhereInput | SheetPermissionScalarWhereInput[]
  }

  export type AuditLogUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutUserInput | AuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutUserInput | AuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutUserInput | AuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type SheetPermissionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SheetPermissionCreateWithoutUserInput, SheetPermissionUncheckedCreateWithoutUserInput> | SheetPermissionCreateWithoutUserInput[] | SheetPermissionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SheetPermissionCreateOrConnectWithoutUserInput | SheetPermissionCreateOrConnectWithoutUserInput[]
    upsert?: SheetPermissionUpsertWithWhereUniqueWithoutUserInput | SheetPermissionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SheetPermissionCreateManyUserInputEnvelope
    set?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    disconnect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    delete?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    connect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    update?: SheetPermissionUpdateWithWhereUniqueWithoutUserInput | SheetPermissionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SheetPermissionUpdateManyWithWhereWithoutUserInput | SheetPermissionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SheetPermissionScalarWhereInput | SheetPermissionScalarWhereInput[]
  }

  export type AuditLogUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput> | AuditLogCreateWithoutUserInput[] | AuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuditLogCreateOrConnectWithoutUserInput | AuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuditLogUpsertWithWhereUniqueWithoutUserInput | AuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuditLogCreateManyUserInputEnvelope
    set?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    disconnect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    delete?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    connect?: AuditLogWhereUniqueInput | AuditLogWhereUniqueInput[]
    update?: AuditLogUpdateWithWhereUniqueWithoutUserInput | AuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuditLogUpdateManyWithWhereWithoutUserInput | AuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
  }

  export type RateCreateNestedManyWithoutSheetInput = {
    create?: XOR<RateCreateWithoutSheetInput, RateUncheckedCreateWithoutSheetInput> | RateCreateWithoutSheetInput[] | RateUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: RateCreateOrConnectWithoutSheetInput | RateCreateOrConnectWithoutSheetInput[]
    createMany?: RateCreateManySheetInputEnvelope
    connect?: RateWhereUniqueInput | RateWhereUniqueInput[]
  }

  export type SheetPermissionCreateNestedManyWithoutSheetInput = {
    create?: XOR<SheetPermissionCreateWithoutSheetInput, SheetPermissionUncheckedCreateWithoutSheetInput> | SheetPermissionCreateWithoutSheetInput[] | SheetPermissionUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: SheetPermissionCreateOrConnectWithoutSheetInput | SheetPermissionCreateOrConnectWithoutSheetInput[]
    createMany?: SheetPermissionCreateManySheetInputEnvelope
    connect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
  }

  export type RateUncheckedCreateNestedManyWithoutSheetInput = {
    create?: XOR<RateCreateWithoutSheetInput, RateUncheckedCreateWithoutSheetInput> | RateCreateWithoutSheetInput[] | RateUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: RateCreateOrConnectWithoutSheetInput | RateCreateOrConnectWithoutSheetInput[]
    createMany?: RateCreateManySheetInputEnvelope
    connect?: RateWhereUniqueInput | RateWhereUniqueInput[]
  }

  export type SheetPermissionUncheckedCreateNestedManyWithoutSheetInput = {
    create?: XOR<SheetPermissionCreateWithoutSheetInput, SheetPermissionUncheckedCreateWithoutSheetInput> | SheetPermissionCreateWithoutSheetInput[] | SheetPermissionUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: SheetPermissionCreateOrConnectWithoutSheetInput | SheetPermissionCreateOrConnectWithoutSheetInput[]
    createMany?: SheetPermissionCreateManySheetInputEnvelope
    connect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type RateUpdateManyWithoutSheetNestedInput = {
    create?: XOR<RateCreateWithoutSheetInput, RateUncheckedCreateWithoutSheetInput> | RateCreateWithoutSheetInput[] | RateUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: RateCreateOrConnectWithoutSheetInput | RateCreateOrConnectWithoutSheetInput[]
    upsert?: RateUpsertWithWhereUniqueWithoutSheetInput | RateUpsertWithWhereUniqueWithoutSheetInput[]
    createMany?: RateCreateManySheetInputEnvelope
    set?: RateWhereUniqueInput | RateWhereUniqueInput[]
    disconnect?: RateWhereUniqueInput | RateWhereUniqueInput[]
    delete?: RateWhereUniqueInput | RateWhereUniqueInput[]
    connect?: RateWhereUniqueInput | RateWhereUniqueInput[]
    update?: RateUpdateWithWhereUniqueWithoutSheetInput | RateUpdateWithWhereUniqueWithoutSheetInput[]
    updateMany?: RateUpdateManyWithWhereWithoutSheetInput | RateUpdateManyWithWhereWithoutSheetInput[]
    deleteMany?: RateScalarWhereInput | RateScalarWhereInput[]
  }

  export type SheetPermissionUpdateManyWithoutSheetNestedInput = {
    create?: XOR<SheetPermissionCreateWithoutSheetInput, SheetPermissionUncheckedCreateWithoutSheetInput> | SheetPermissionCreateWithoutSheetInput[] | SheetPermissionUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: SheetPermissionCreateOrConnectWithoutSheetInput | SheetPermissionCreateOrConnectWithoutSheetInput[]
    upsert?: SheetPermissionUpsertWithWhereUniqueWithoutSheetInput | SheetPermissionUpsertWithWhereUniqueWithoutSheetInput[]
    createMany?: SheetPermissionCreateManySheetInputEnvelope
    set?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    disconnect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    delete?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    connect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    update?: SheetPermissionUpdateWithWhereUniqueWithoutSheetInput | SheetPermissionUpdateWithWhereUniqueWithoutSheetInput[]
    updateMany?: SheetPermissionUpdateManyWithWhereWithoutSheetInput | SheetPermissionUpdateManyWithWhereWithoutSheetInput[]
    deleteMany?: SheetPermissionScalarWhereInput | SheetPermissionScalarWhereInput[]
  }

  export type RateUncheckedUpdateManyWithoutSheetNestedInput = {
    create?: XOR<RateCreateWithoutSheetInput, RateUncheckedCreateWithoutSheetInput> | RateCreateWithoutSheetInput[] | RateUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: RateCreateOrConnectWithoutSheetInput | RateCreateOrConnectWithoutSheetInput[]
    upsert?: RateUpsertWithWhereUniqueWithoutSheetInput | RateUpsertWithWhereUniqueWithoutSheetInput[]
    createMany?: RateCreateManySheetInputEnvelope
    set?: RateWhereUniqueInput | RateWhereUniqueInput[]
    disconnect?: RateWhereUniqueInput | RateWhereUniqueInput[]
    delete?: RateWhereUniqueInput | RateWhereUniqueInput[]
    connect?: RateWhereUniqueInput | RateWhereUniqueInput[]
    update?: RateUpdateWithWhereUniqueWithoutSheetInput | RateUpdateWithWhereUniqueWithoutSheetInput[]
    updateMany?: RateUpdateManyWithWhereWithoutSheetInput | RateUpdateManyWithWhereWithoutSheetInput[]
    deleteMany?: RateScalarWhereInput | RateScalarWhereInput[]
  }

  export type SheetPermissionUncheckedUpdateManyWithoutSheetNestedInput = {
    create?: XOR<SheetPermissionCreateWithoutSheetInput, SheetPermissionUncheckedCreateWithoutSheetInput> | SheetPermissionCreateWithoutSheetInput[] | SheetPermissionUncheckedCreateWithoutSheetInput[]
    connectOrCreate?: SheetPermissionCreateOrConnectWithoutSheetInput | SheetPermissionCreateOrConnectWithoutSheetInput[]
    upsert?: SheetPermissionUpsertWithWhereUniqueWithoutSheetInput | SheetPermissionUpsertWithWhereUniqueWithoutSheetInput[]
    createMany?: SheetPermissionCreateManySheetInputEnvelope
    set?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    disconnect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    delete?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    connect?: SheetPermissionWhereUniqueInput | SheetPermissionWhereUniqueInput[]
    update?: SheetPermissionUpdateWithWhereUniqueWithoutSheetInput | SheetPermissionUpdateWithWhereUniqueWithoutSheetInput[]
    updateMany?: SheetPermissionUpdateManyWithWhereWithoutSheetInput | SheetPermissionUpdateManyWithWhereWithoutSheetInput[]
    deleteMany?: SheetPermissionScalarWhereInput | SheetPermissionScalarWhereInput[]
  }

  export type UserCreateNestedOneWithoutSheetPermissionsInput = {
    create?: XOR<UserCreateWithoutSheetPermissionsInput, UserUncheckedCreateWithoutSheetPermissionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSheetPermissionsInput
    connect?: UserWhereUniqueInput
  }

  export type SheetDefinitionCreateNestedOneWithoutPermissionsInput = {
    create?: XOR<SheetDefinitionCreateWithoutPermissionsInput, SheetDefinitionUncheckedCreateWithoutPermissionsInput>
    connectOrCreate?: SheetDefinitionCreateOrConnectWithoutPermissionsInput
    connect?: SheetDefinitionWhereUniqueInput
  }

  export type EnumSheetActionFieldUpdateOperationsInput = {
    set?: $Enums.SheetAction
  }

  export type UserUpdateOneRequiredWithoutSheetPermissionsNestedInput = {
    create?: XOR<UserCreateWithoutSheetPermissionsInput, UserUncheckedCreateWithoutSheetPermissionsInput>
    connectOrCreate?: UserCreateOrConnectWithoutSheetPermissionsInput
    upsert?: UserUpsertWithoutSheetPermissionsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutSheetPermissionsInput, UserUpdateWithoutSheetPermissionsInput>, UserUncheckedUpdateWithoutSheetPermissionsInput>
  }

  export type SheetDefinitionUpdateOneRequiredWithoutPermissionsNestedInput = {
    create?: XOR<SheetDefinitionCreateWithoutPermissionsInput, SheetDefinitionUncheckedCreateWithoutPermissionsInput>
    connectOrCreate?: SheetDefinitionCreateOrConnectWithoutPermissionsInput
    upsert?: SheetDefinitionUpsertWithoutPermissionsInput
    connect?: SheetDefinitionWhereUniqueInput
    update?: XOR<XOR<SheetDefinitionUpdateToOneWithWhereWithoutPermissionsInput, SheetDefinitionUpdateWithoutPermissionsInput>, SheetDefinitionUncheckedUpdateWithoutPermissionsInput>
  }

  export type FuelDispenseLogCreateNestedManyWithoutAssetInput = {
    create?: XOR<FuelDispenseLogCreateWithoutAssetInput, FuelDispenseLogUncheckedCreateWithoutAssetInput> | FuelDispenseLogCreateWithoutAssetInput[] | FuelDispenseLogUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: FuelDispenseLogCreateOrConnectWithoutAssetInput | FuelDispenseLogCreateOrConnectWithoutAssetInput[]
    createMany?: FuelDispenseLogCreateManyAssetInputEnvelope
    connect?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
  }

  export type MaintenanceReportCreateNestedManyWithoutAssetInput = {
    create?: XOR<MaintenanceReportCreateWithoutAssetInput, MaintenanceReportUncheckedCreateWithoutAssetInput> | MaintenanceReportCreateWithoutAssetInput[] | MaintenanceReportUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: MaintenanceReportCreateOrConnectWithoutAssetInput | MaintenanceReportCreateOrConnectWithoutAssetInput[]
    createMany?: MaintenanceReportCreateManyAssetInputEnvelope
    connect?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
  }

  export type FuelDispenseLogUncheckedCreateNestedManyWithoutAssetInput = {
    create?: XOR<FuelDispenseLogCreateWithoutAssetInput, FuelDispenseLogUncheckedCreateWithoutAssetInput> | FuelDispenseLogCreateWithoutAssetInput[] | FuelDispenseLogUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: FuelDispenseLogCreateOrConnectWithoutAssetInput | FuelDispenseLogCreateOrConnectWithoutAssetInput[]
    createMany?: FuelDispenseLogCreateManyAssetInputEnvelope
    connect?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
  }

  export type MaintenanceReportUncheckedCreateNestedManyWithoutAssetInput = {
    create?: XOR<MaintenanceReportCreateWithoutAssetInput, MaintenanceReportUncheckedCreateWithoutAssetInput> | MaintenanceReportCreateWithoutAssetInput[] | MaintenanceReportUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: MaintenanceReportCreateOrConnectWithoutAssetInput | MaintenanceReportCreateOrConnectWithoutAssetInput[]
    createMany?: MaintenanceReportCreateManyAssetInputEnvelope
    connect?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
  }

  export type EnumAssetTypeFieldUpdateOperationsInput = {
    set?: $Enums.AssetType
  }

  export type FuelDispenseLogUpdateManyWithoutAssetNestedInput = {
    create?: XOR<FuelDispenseLogCreateWithoutAssetInput, FuelDispenseLogUncheckedCreateWithoutAssetInput> | FuelDispenseLogCreateWithoutAssetInput[] | FuelDispenseLogUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: FuelDispenseLogCreateOrConnectWithoutAssetInput | FuelDispenseLogCreateOrConnectWithoutAssetInput[]
    upsert?: FuelDispenseLogUpsertWithWhereUniqueWithoutAssetInput | FuelDispenseLogUpsertWithWhereUniqueWithoutAssetInput[]
    createMany?: FuelDispenseLogCreateManyAssetInputEnvelope
    set?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
    disconnect?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
    delete?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
    connect?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
    update?: FuelDispenseLogUpdateWithWhereUniqueWithoutAssetInput | FuelDispenseLogUpdateWithWhereUniqueWithoutAssetInput[]
    updateMany?: FuelDispenseLogUpdateManyWithWhereWithoutAssetInput | FuelDispenseLogUpdateManyWithWhereWithoutAssetInput[]
    deleteMany?: FuelDispenseLogScalarWhereInput | FuelDispenseLogScalarWhereInput[]
  }

  export type MaintenanceReportUpdateManyWithoutAssetNestedInput = {
    create?: XOR<MaintenanceReportCreateWithoutAssetInput, MaintenanceReportUncheckedCreateWithoutAssetInput> | MaintenanceReportCreateWithoutAssetInput[] | MaintenanceReportUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: MaintenanceReportCreateOrConnectWithoutAssetInput | MaintenanceReportCreateOrConnectWithoutAssetInput[]
    upsert?: MaintenanceReportUpsertWithWhereUniqueWithoutAssetInput | MaintenanceReportUpsertWithWhereUniqueWithoutAssetInput[]
    createMany?: MaintenanceReportCreateManyAssetInputEnvelope
    set?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
    disconnect?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
    delete?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
    connect?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
    update?: MaintenanceReportUpdateWithWhereUniqueWithoutAssetInput | MaintenanceReportUpdateWithWhereUniqueWithoutAssetInput[]
    updateMany?: MaintenanceReportUpdateManyWithWhereWithoutAssetInput | MaintenanceReportUpdateManyWithWhereWithoutAssetInput[]
    deleteMany?: MaintenanceReportScalarWhereInput | MaintenanceReportScalarWhereInput[]
  }

  export type FuelDispenseLogUncheckedUpdateManyWithoutAssetNestedInput = {
    create?: XOR<FuelDispenseLogCreateWithoutAssetInput, FuelDispenseLogUncheckedCreateWithoutAssetInput> | FuelDispenseLogCreateWithoutAssetInput[] | FuelDispenseLogUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: FuelDispenseLogCreateOrConnectWithoutAssetInput | FuelDispenseLogCreateOrConnectWithoutAssetInput[]
    upsert?: FuelDispenseLogUpsertWithWhereUniqueWithoutAssetInput | FuelDispenseLogUpsertWithWhereUniqueWithoutAssetInput[]
    createMany?: FuelDispenseLogCreateManyAssetInputEnvelope
    set?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
    disconnect?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
    delete?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
    connect?: FuelDispenseLogWhereUniqueInput | FuelDispenseLogWhereUniqueInput[]
    update?: FuelDispenseLogUpdateWithWhereUniqueWithoutAssetInput | FuelDispenseLogUpdateWithWhereUniqueWithoutAssetInput[]
    updateMany?: FuelDispenseLogUpdateManyWithWhereWithoutAssetInput | FuelDispenseLogUpdateManyWithWhereWithoutAssetInput[]
    deleteMany?: FuelDispenseLogScalarWhereInput | FuelDispenseLogScalarWhereInput[]
  }

  export type MaintenanceReportUncheckedUpdateManyWithoutAssetNestedInput = {
    create?: XOR<MaintenanceReportCreateWithoutAssetInput, MaintenanceReportUncheckedCreateWithoutAssetInput> | MaintenanceReportCreateWithoutAssetInput[] | MaintenanceReportUncheckedCreateWithoutAssetInput[]
    connectOrCreate?: MaintenanceReportCreateOrConnectWithoutAssetInput | MaintenanceReportCreateOrConnectWithoutAssetInput[]
    upsert?: MaintenanceReportUpsertWithWhereUniqueWithoutAssetInput | MaintenanceReportUpsertWithWhereUniqueWithoutAssetInput[]
    createMany?: MaintenanceReportCreateManyAssetInputEnvelope
    set?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
    disconnect?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
    delete?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
    connect?: MaintenanceReportWhereUniqueInput | MaintenanceReportWhereUniqueInput[]
    update?: MaintenanceReportUpdateWithWhereUniqueWithoutAssetInput | MaintenanceReportUpdateWithWhereUniqueWithoutAssetInput[]
    updateMany?: MaintenanceReportUpdateManyWithWhereWithoutAssetInput | MaintenanceReportUpdateManyWithWhereWithoutAssetInput[]
    deleteMany?: MaintenanceReportScalarWhereInput | MaintenanceReportScalarWhereInput[]
  }

  export type DecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type SheetDefinitionCreateNestedOneWithoutRatesInput = {
    create?: XOR<SheetDefinitionCreateWithoutRatesInput, SheetDefinitionUncheckedCreateWithoutRatesInput>
    connectOrCreate?: SheetDefinitionCreateOrConnectWithoutRatesInput
    connect?: SheetDefinitionWhereUniqueInput
  }

  export type SheetDefinitionUpdateOneRequiredWithoutRatesNestedInput = {
    create?: XOR<SheetDefinitionCreateWithoutRatesInput, SheetDefinitionUncheckedCreateWithoutRatesInput>
    connectOrCreate?: SheetDefinitionCreateOrConnectWithoutRatesInput
    upsert?: SheetDefinitionUpsertWithoutRatesInput
    connect?: SheetDefinitionWhereUniqueInput
    update?: XOR<XOR<SheetDefinitionUpdateToOneWithWhereWithoutRatesInput, SheetDefinitionUpdateWithoutRatesInput>, SheetDefinitionUncheckedUpdateWithoutRatesInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type AssetCreateNestedOneWithoutFuelLogsInput = {
    create?: XOR<AssetCreateWithoutFuelLogsInput, AssetUncheckedCreateWithoutFuelLogsInput>
    connectOrCreate?: AssetCreateOrConnectWithoutFuelLogsInput
    connect?: AssetWhereUniqueInput
  }

  export type AssetUpdateOneRequiredWithoutFuelLogsNestedInput = {
    create?: XOR<AssetCreateWithoutFuelLogsInput, AssetUncheckedCreateWithoutFuelLogsInput>
    connectOrCreate?: AssetCreateOrConnectWithoutFuelLogsInput
    upsert?: AssetUpsertWithoutFuelLogsInput
    connect?: AssetWhereUniqueInput
    update?: XOR<XOR<AssetUpdateToOneWithWhereWithoutFuelLogsInput, AssetUpdateWithoutFuelLogsInput>, AssetUncheckedUpdateWithoutFuelLogsInput>
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type AssetCreateNestedOneWithoutMaintenanceInput = {
    create?: XOR<AssetCreateWithoutMaintenanceInput, AssetUncheckedCreateWithoutMaintenanceInput>
    connectOrCreate?: AssetCreateOrConnectWithoutMaintenanceInput
    connect?: AssetWhereUniqueInput
  }

  export type AssetUpdateOneRequiredWithoutMaintenanceNestedInput = {
    create?: XOR<AssetCreateWithoutMaintenanceInput, AssetUncheckedCreateWithoutMaintenanceInput>
    connectOrCreate?: AssetCreateOrConnectWithoutMaintenanceInput
    upsert?: AssetUpsertWithoutMaintenanceInput
    connect?: AssetWhereUniqueInput
    update?: XOR<XOR<AssetUpdateToOneWithWhereWithoutMaintenanceInput, AssetUpdateWithoutMaintenanceInput>, AssetUncheckedUpdateWithoutMaintenanceInput>
  }

  export type UserCreateNestedOneWithoutAuditLogsInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    connect?: UserWhereUniqueInput
  }

  export type UserUpdateOneRequiredWithoutAuditLogsNestedInput = {
    create?: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    connectOrCreate?: UserCreateOrConnectWithoutAuditLogsInput
    upsert?: UserUpsertWithoutAuditLogsInput
    connect?: UserWhereUniqueInput
    update?: XOR<XOR<UserUpdateToOneWithWhereWithoutAuditLogsInput, UserUpdateWithoutAuditLogsInput>, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleFilter<$PrismaModel> | $Enums.Role
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedEnumRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Role | EnumRoleFieldRefInput<$PrismaModel>
    in?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.Role[] | ListEnumRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumRoleWithAggregatesFilter<$PrismaModel> | $Enums.Role
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRoleFilter<$PrismaModel>
    _max?: NestedEnumRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumSheetActionFilter<$PrismaModel = never> = {
    equals?: $Enums.SheetAction | EnumSheetActionFieldRefInput<$PrismaModel>
    in?: $Enums.SheetAction[] | ListEnumSheetActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.SheetAction[] | ListEnumSheetActionFieldRefInput<$PrismaModel>
    not?: NestedEnumSheetActionFilter<$PrismaModel> | $Enums.SheetAction
  }

  export type NestedEnumSheetActionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SheetAction | EnumSheetActionFieldRefInput<$PrismaModel>
    in?: $Enums.SheetAction[] | ListEnumSheetActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.SheetAction[] | ListEnumSheetActionFieldRefInput<$PrismaModel>
    not?: NestedEnumSheetActionWithAggregatesFilter<$PrismaModel> | $Enums.SheetAction
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSheetActionFilter<$PrismaModel>
    _max?: NestedEnumSheetActionFilter<$PrismaModel>
  }

  export type NestedEnumAssetTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetType | EnumAssetTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AssetType[] | ListEnumAssetTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssetType[] | ListEnumAssetTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAssetTypeFilter<$PrismaModel> | $Enums.AssetType
  }

  export type NestedEnumAssetTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AssetType | EnumAssetTypeFieldRefInput<$PrismaModel>
    in?: $Enums.AssetType[] | ListEnumAssetTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.AssetType[] | ListEnumAssetTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumAssetTypeWithAggregatesFilter<$PrismaModel> | $Enums.AssetType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAssetTypeFilter<$PrismaModel>
    _max?: NestedEnumAssetTypeFilter<$PrismaModel>
  }

  export type NestedDecimalFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDecimalWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel>
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedDecimalFilter<$PrismaModel>
    _sum?: NestedDecimalFilter<$PrismaModel>
    _min?: NestedDecimalFilter<$PrismaModel>
    _max?: NestedDecimalFilter<$PrismaModel>
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type SheetPermissionCreateWithoutUserInput = {
    id?: string
    action: $Enums.SheetAction
    createdAt?: Date | string
    sheet: SheetDefinitionCreateNestedOneWithoutPermissionsInput
  }

  export type SheetPermissionUncheckedCreateWithoutUserInput = {
    id?: string
    sheetId: string
    action: $Enums.SheetAction
    createdAt?: Date | string
  }

  export type SheetPermissionCreateOrConnectWithoutUserInput = {
    where: SheetPermissionWhereUniqueInput
    create: XOR<SheetPermissionCreateWithoutUserInput, SheetPermissionUncheckedCreateWithoutUserInput>
  }

  export type SheetPermissionCreateManyUserInputEnvelope = {
    data: SheetPermissionCreateManyUserInput | SheetPermissionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AuditLogCreateWithoutUserInput = {
    id?: string
    entityType: string
    entityId: string
    action: string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogUncheckedCreateWithoutUserInput = {
    id?: string
    entityType: string
    entityId: string
    action: string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuditLogCreateOrConnectWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    create: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuditLogCreateManyUserInputEnvelope = {
    data: AuditLogCreateManyUserInput | AuditLogCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SheetPermissionUpsertWithWhereUniqueWithoutUserInput = {
    where: SheetPermissionWhereUniqueInput
    update: XOR<SheetPermissionUpdateWithoutUserInput, SheetPermissionUncheckedUpdateWithoutUserInput>
    create: XOR<SheetPermissionCreateWithoutUserInput, SheetPermissionUncheckedCreateWithoutUserInput>
  }

  export type SheetPermissionUpdateWithWhereUniqueWithoutUserInput = {
    where: SheetPermissionWhereUniqueInput
    data: XOR<SheetPermissionUpdateWithoutUserInput, SheetPermissionUncheckedUpdateWithoutUserInput>
  }

  export type SheetPermissionUpdateManyWithWhereWithoutUserInput = {
    where: SheetPermissionScalarWhereInput
    data: XOR<SheetPermissionUpdateManyMutationInput, SheetPermissionUncheckedUpdateManyWithoutUserInput>
  }

  export type SheetPermissionScalarWhereInput = {
    AND?: SheetPermissionScalarWhereInput | SheetPermissionScalarWhereInput[]
    OR?: SheetPermissionScalarWhereInput[]
    NOT?: SheetPermissionScalarWhereInput | SheetPermissionScalarWhereInput[]
    id?: StringFilter<"SheetPermission"> | string
    userId?: StringFilter<"SheetPermission"> | string
    sheetId?: StringFilter<"SheetPermission"> | string
    action?: EnumSheetActionFilter<"SheetPermission"> | $Enums.SheetAction
    createdAt?: DateTimeFilter<"SheetPermission"> | Date | string
  }

  export type AuditLogUpsertWithWhereUniqueWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    update: XOR<AuditLogUpdateWithoutUserInput, AuditLogUncheckedUpdateWithoutUserInput>
    create: XOR<AuditLogCreateWithoutUserInput, AuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuditLogUpdateWithWhereUniqueWithoutUserInput = {
    where: AuditLogWhereUniqueInput
    data: XOR<AuditLogUpdateWithoutUserInput, AuditLogUncheckedUpdateWithoutUserInput>
  }

  export type AuditLogUpdateManyWithWhereWithoutUserInput = {
    where: AuditLogScalarWhereInput
    data: XOR<AuditLogUpdateManyMutationInput, AuditLogUncheckedUpdateManyWithoutUserInput>
  }

  export type AuditLogScalarWhereInput = {
    AND?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    OR?: AuditLogScalarWhereInput[]
    NOT?: AuditLogScalarWhereInput | AuditLogScalarWhereInput[]
    id?: StringFilter<"AuditLog"> | string
    userId?: StringFilter<"AuditLog"> | string
    entityType?: StringFilter<"AuditLog"> | string
    entityId?: StringFilter<"AuditLog"> | string
    action?: StringFilter<"AuditLog"> | string
    oldData?: JsonNullableFilter<"AuditLog">
    newData?: JsonNullableFilter<"AuditLog">
    createdAt?: DateTimeFilter<"AuditLog"> | Date | string
  }

  export type RateCreateWithoutSheetInput = {
    id?: string
    name: string
    enteredRate: Decimal | DecimalJsLike | number | string
    taxableAmount: Decimal | DecimalJsLike | number | string
    vatAmount: Decimal | DecimalJsLike | number | string
    isInternal: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RateUncheckedCreateWithoutSheetInput = {
    id?: string
    name: string
    enteredRate: Decimal | DecimalJsLike | number | string
    taxableAmount: Decimal | DecimalJsLike | number | string
    vatAmount: Decimal | DecimalJsLike | number | string
    isInternal: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type RateCreateOrConnectWithoutSheetInput = {
    where: RateWhereUniqueInput
    create: XOR<RateCreateWithoutSheetInput, RateUncheckedCreateWithoutSheetInput>
  }

  export type RateCreateManySheetInputEnvelope = {
    data: RateCreateManySheetInput | RateCreateManySheetInput[]
    skipDuplicates?: boolean
  }

  export type SheetPermissionCreateWithoutSheetInput = {
    id?: string
    action: $Enums.SheetAction
    createdAt?: Date | string
    user: UserCreateNestedOneWithoutSheetPermissionsInput
  }

  export type SheetPermissionUncheckedCreateWithoutSheetInput = {
    id?: string
    userId: string
    action: $Enums.SheetAction
    createdAt?: Date | string
  }

  export type SheetPermissionCreateOrConnectWithoutSheetInput = {
    where: SheetPermissionWhereUniqueInput
    create: XOR<SheetPermissionCreateWithoutSheetInput, SheetPermissionUncheckedCreateWithoutSheetInput>
  }

  export type SheetPermissionCreateManySheetInputEnvelope = {
    data: SheetPermissionCreateManySheetInput | SheetPermissionCreateManySheetInput[]
    skipDuplicates?: boolean
  }

  export type RateUpsertWithWhereUniqueWithoutSheetInput = {
    where: RateWhereUniqueInput
    update: XOR<RateUpdateWithoutSheetInput, RateUncheckedUpdateWithoutSheetInput>
    create: XOR<RateCreateWithoutSheetInput, RateUncheckedCreateWithoutSheetInput>
  }

  export type RateUpdateWithWhereUniqueWithoutSheetInput = {
    where: RateWhereUniqueInput
    data: XOR<RateUpdateWithoutSheetInput, RateUncheckedUpdateWithoutSheetInput>
  }

  export type RateUpdateManyWithWhereWithoutSheetInput = {
    where: RateScalarWhereInput
    data: XOR<RateUpdateManyMutationInput, RateUncheckedUpdateManyWithoutSheetInput>
  }

  export type RateScalarWhereInput = {
    AND?: RateScalarWhereInput | RateScalarWhereInput[]
    OR?: RateScalarWhereInput[]
    NOT?: RateScalarWhereInput | RateScalarWhereInput[]
    id?: StringFilter<"Rate"> | string
    sheetId?: StringFilter<"Rate"> | string
    name?: StringFilter<"Rate"> | string
    enteredRate?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFilter<"Rate"> | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFilter<"Rate"> | boolean
    isActive?: BoolFilter<"Rate"> | boolean
    createdAt?: DateTimeFilter<"Rate"> | Date | string
    updatedAt?: DateTimeFilter<"Rate"> | Date | string
  }

  export type SheetPermissionUpsertWithWhereUniqueWithoutSheetInput = {
    where: SheetPermissionWhereUniqueInput
    update: XOR<SheetPermissionUpdateWithoutSheetInput, SheetPermissionUncheckedUpdateWithoutSheetInput>
    create: XOR<SheetPermissionCreateWithoutSheetInput, SheetPermissionUncheckedCreateWithoutSheetInput>
  }

  export type SheetPermissionUpdateWithWhereUniqueWithoutSheetInput = {
    where: SheetPermissionWhereUniqueInput
    data: XOR<SheetPermissionUpdateWithoutSheetInput, SheetPermissionUncheckedUpdateWithoutSheetInput>
  }

  export type SheetPermissionUpdateManyWithWhereWithoutSheetInput = {
    where: SheetPermissionScalarWhereInput
    data: XOR<SheetPermissionUpdateManyMutationInput, SheetPermissionUncheckedUpdateManyWithoutSheetInput>
  }

  export type UserCreateWithoutSheetPermissionsInput = {
    id?: string
    name: string
    email: string
    passwordHash: string
    role?: $Enums.Role
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    auditLogs?: AuditLogCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutSheetPermissionsInput = {
    id?: string
    name: string
    email: string
    passwordHash: string
    role?: $Enums.Role
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    auditLogs?: AuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutSheetPermissionsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutSheetPermissionsInput, UserUncheckedCreateWithoutSheetPermissionsInput>
  }

  export type SheetDefinitionCreateWithoutPermissionsInput = {
    id?: string
    name: string
    description?: string | null
    moduleKey: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    rates?: RateCreateNestedManyWithoutSheetInput
  }

  export type SheetDefinitionUncheckedCreateWithoutPermissionsInput = {
    id?: string
    name: string
    description?: string | null
    moduleKey: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    rates?: RateUncheckedCreateNestedManyWithoutSheetInput
  }

  export type SheetDefinitionCreateOrConnectWithoutPermissionsInput = {
    where: SheetDefinitionWhereUniqueInput
    create: XOR<SheetDefinitionCreateWithoutPermissionsInput, SheetDefinitionUncheckedCreateWithoutPermissionsInput>
  }

  export type UserUpsertWithoutSheetPermissionsInput = {
    update: XOR<UserUpdateWithoutSheetPermissionsInput, UserUncheckedUpdateWithoutSheetPermissionsInput>
    create: XOR<UserCreateWithoutSheetPermissionsInput, UserUncheckedCreateWithoutSheetPermissionsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutSheetPermissionsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutSheetPermissionsInput, UserUncheckedUpdateWithoutSheetPermissionsInput>
  }

  export type UserUpdateWithoutSheetPermissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auditLogs?: AuditLogUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutSheetPermissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    auditLogs?: AuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SheetDefinitionUpsertWithoutPermissionsInput = {
    update: XOR<SheetDefinitionUpdateWithoutPermissionsInput, SheetDefinitionUncheckedUpdateWithoutPermissionsInput>
    create: XOR<SheetDefinitionCreateWithoutPermissionsInput, SheetDefinitionUncheckedCreateWithoutPermissionsInput>
    where?: SheetDefinitionWhereInput
  }

  export type SheetDefinitionUpdateToOneWithWhereWithoutPermissionsInput = {
    where?: SheetDefinitionWhereInput
    data: XOR<SheetDefinitionUpdateWithoutPermissionsInput, SheetDefinitionUncheckedUpdateWithoutPermissionsInput>
  }

  export type SheetDefinitionUpdateWithoutPermissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    moduleKey?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rates?: RateUpdateManyWithoutSheetNestedInput
  }

  export type SheetDefinitionUncheckedUpdateWithoutPermissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    moduleKey?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    rates?: RateUncheckedUpdateManyWithoutSheetNestedInput
  }

  export type FuelDispenseLogCreateWithoutAssetInput = {
    id?: string
    reportId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    litres: Decimal | DecimalJsLike | number | string
    driverName?: string | null
  }

  export type FuelDispenseLogUncheckedCreateWithoutAssetInput = {
    id?: string
    reportId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    litres: Decimal | DecimalJsLike | number | string
    driverName?: string | null
  }

  export type FuelDispenseLogCreateOrConnectWithoutAssetInput = {
    where: FuelDispenseLogWhereUniqueInput
    create: XOR<FuelDispenseLogCreateWithoutAssetInput, FuelDispenseLogUncheckedCreateWithoutAssetInput>
  }

  export type FuelDispenseLogCreateManyAssetInputEnvelope = {
    data: FuelDispenseLogCreateManyAssetInput | FuelDispenseLogCreateManyAssetInput[]
    skipDuplicates?: boolean
  }

  export type MaintenanceReportCreateWithoutAssetInput = {
    id?: string
    driverName?: string | null
    partSerialNo?: string | null
    cost: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    verified?: boolean
    createdAt?: Date | string
  }

  export type MaintenanceReportUncheckedCreateWithoutAssetInput = {
    id?: string
    driverName?: string | null
    partSerialNo?: string | null
    cost: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    verified?: boolean
    createdAt?: Date | string
  }

  export type MaintenanceReportCreateOrConnectWithoutAssetInput = {
    where: MaintenanceReportWhereUniqueInput
    create: XOR<MaintenanceReportCreateWithoutAssetInput, MaintenanceReportUncheckedCreateWithoutAssetInput>
  }

  export type MaintenanceReportCreateManyAssetInputEnvelope = {
    data: MaintenanceReportCreateManyAssetInput | MaintenanceReportCreateManyAssetInput[]
    skipDuplicates?: boolean
  }

  export type FuelDispenseLogUpsertWithWhereUniqueWithoutAssetInput = {
    where: FuelDispenseLogWhereUniqueInput
    update: XOR<FuelDispenseLogUpdateWithoutAssetInput, FuelDispenseLogUncheckedUpdateWithoutAssetInput>
    create: XOR<FuelDispenseLogCreateWithoutAssetInput, FuelDispenseLogUncheckedCreateWithoutAssetInput>
  }

  export type FuelDispenseLogUpdateWithWhereUniqueWithoutAssetInput = {
    where: FuelDispenseLogWhereUniqueInput
    data: XOR<FuelDispenseLogUpdateWithoutAssetInput, FuelDispenseLogUncheckedUpdateWithoutAssetInput>
  }

  export type FuelDispenseLogUpdateManyWithWhereWithoutAssetInput = {
    where: FuelDispenseLogScalarWhereInput
    data: XOR<FuelDispenseLogUpdateManyMutationInput, FuelDispenseLogUncheckedUpdateManyWithoutAssetInput>
  }

  export type FuelDispenseLogScalarWhereInput = {
    AND?: FuelDispenseLogScalarWhereInput | FuelDispenseLogScalarWhereInput[]
    OR?: FuelDispenseLogScalarWhereInput[]
    NOT?: FuelDispenseLogScalarWhereInput | FuelDispenseLogScalarWhereInput[]
    id?: StringFilter<"FuelDispenseLog"> | string
    reportId?: StringFilter<"FuelDispenseLog"> | string
    assetId?: StringFilter<"FuelDispenseLog"> | string
    bsYear?: IntFilter<"FuelDispenseLog"> | number
    bsMonth?: IntFilter<"FuelDispenseLog"> | number
    bsDay?: IntFilter<"FuelDispenseLog"> | number
    adDate?: DateTimeFilter<"FuelDispenseLog"> | Date | string
    litres?: DecimalFilter<"FuelDispenseLog"> | Decimal | DecimalJsLike | number | string
    driverName?: StringNullableFilter<"FuelDispenseLog"> | string | null
  }

  export type MaintenanceReportUpsertWithWhereUniqueWithoutAssetInput = {
    where: MaintenanceReportWhereUniqueInput
    update: XOR<MaintenanceReportUpdateWithoutAssetInput, MaintenanceReportUncheckedUpdateWithoutAssetInput>
    create: XOR<MaintenanceReportCreateWithoutAssetInput, MaintenanceReportUncheckedCreateWithoutAssetInput>
  }

  export type MaintenanceReportUpdateWithWhereUniqueWithoutAssetInput = {
    where: MaintenanceReportWhereUniqueInput
    data: XOR<MaintenanceReportUpdateWithoutAssetInput, MaintenanceReportUncheckedUpdateWithoutAssetInput>
  }

  export type MaintenanceReportUpdateManyWithWhereWithoutAssetInput = {
    where: MaintenanceReportScalarWhereInput
    data: XOR<MaintenanceReportUpdateManyMutationInput, MaintenanceReportUncheckedUpdateManyWithoutAssetInput>
  }

  export type MaintenanceReportScalarWhereInput = {
    AND?: MaintenanceReportScalarWhereInput | MaintenanceReportScalarWhereInput[]
    OR?: MaintenanceReportScalarWhereInput[]
    NOT?: MaintenanceReportScalarWhereInput | MaintenanceReportScalarWhereInput[]
    id?: StringFilter<"MaintenanceReport"> | string
    assetId?: StringFilter<"MaintenanceReport"> | string
    driverName?: StringNullableFilter<"MaintenanceReport"> | string | null
    partSerialNo?: StringNullableFilter<"MaintenanceReport"> | string | null
    cost?: DecimalFilter<"MaintenanceReport"> | Decimal | DecimalJsLike | number | string
    remarks?: StringNullableFilter<"MaintenanceReport"> | string | null
    verified?: BoolFilter<"MaintenanceReport"> | boolean
    createdAt?: DateTimeFilter<"MaintenanceReport"> | Date | string
  }

  export type SheetDefinitionCreateWithoutRatesInput = {
    id?: string
    name: string
    description?: string | null
    moduleKey: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    permissions?: SheetPermissionCreateNestedManyWithoutSheetInput
  }

  export type SheetDefinitionUncheckedCreateWithoutRatesInput = {
    id?: string
    name: string
    description?: string | null
    moduleKey: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    permissions?: SheetPermissionUncheckedCreateNestedManyWithoutSheetInput
  }

  export type SheetDefinitionCreateOrConnectWithoutRatesInput = {
    where: SheetDefinitionWhereUniqueInput
    create: XOR<SheetDefinitionCreateWithoutRatesInput, SheetDefinitionUncheckedCreateWithoutRatesInput>
  }

  export type SheetDefinitionUpsertWithoutRatesInput = {
    update: XOR<SheetDefinitionUpdateWithoutRatesInput, SheetDefinitionUncheckedUpdateWithoutRatesInput>
    create: XOR<SheetDefinitionCreateWithoutRatesInput, SheetDefinitionUncheckedCreateWithoutRatesInput>
    where?: SheetDefinitionWhereInput
  }

  export type SheetDefinitionUpdateToOneWithWhereWithoutRatesInput = {
    where?: SheetDefinitionWhereInput
    data: XOR<SheetDefinitionUpdateWithoutRatesInput, SheetDefinitionUncheckedUpdateWithoutRatesInput>
  }

  export type SheetDefinitionUpdateWithoutRatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    moduleKey?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    permissions?: SheetPermissionUpdateManyWithoutSheetNestedInput
  }

  export type SheetDefinitionUncheckedUpdateWithoutRatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    moduleKey?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    permissions?: SheetPermissionUncheckedUpdateManyWithoutSheetNestedInput
  }

  export type AssetCreateWithoutFuelLogsInput = {
    id?: string
    name: string
    serialNo?: string | null
    registrationNo?: string | null
    type: $Enums.AssetType
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    maintenance?: MaintenanceReportCreateNestedManyWithoutAssetInput
  }

  export type AssetUncheckedCreateWithoutFuelLogsInput = {
    id?: string
    name: string
    serialNo?: string | null
    registrationNo?: string | null
    type: $Enums.AssetType
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    maintenance?: MaintenanceReportUncheckedCreateNestedManyWithoutAssetInput
  }

  export type AssetCreateOrConnectWithoutFuelLogsInput = {
    where: AssetWhereUniqueInput
    create: XOR<AssetCreateWithoutFuelLogsInput, AssetUncheckedCreateWithoutFuelLogsInput>
  }

  export type AssetUpsertWithoutFuelLogsInput = {
    update: XOR<AssetUpdateWithoutFuelLogsInput, AssetUncheckedUpdateWithoutFuelLogsInput>
    create: XOR<AssetCreateWithoutFuelLogsInput, AssetUncheckedCreateWithoutFuelLogsInput>
    where?: AssetWhereInput
  }

  export type AssetUpdateToOneWithWhereWithoutFuelLogsInput = {
    where?: AssetWhereInput
    data: XOR<AssetUpdateWithoutFuelLogsInput, AssetUncheckedUpdateWithoutFuelLogsInput>
  }

  export type AssetUpdateWithoutFuelLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    registrationNo?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumAssetTypeFieldUpdateOperationsInput | $Enums.AssetType
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    maintenance?: MaintenanceReportUpdateManyWithoutAssetNestedInput
  }

  export type AssetUncheckedUpdateWithoutFuelLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    registrationNo?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumAssetTypeFieldUpdateOperationsInput | $Enums.AssetType
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    maintenance?: MaintenanceReportUncheckedUpdateManyWithoutAssetNestedInput
  }

  export type AssetCreateWithoutMaintenanceInput = {
    id?: string
    name: string
    serialNo?: string | null
    registrationNo?: string | null
    type: $Enums.AssetType
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    fuelLogs?: FuelDispenseLogCreateNestedManyWithoutAssetInput
  }

  export type AssetUncheckedCreateWithoutMaintenanceInput = {
    id?: string
    name: string
    serialNo?: string | null
    registrationNo?: string | null
    type: $Enums.AssetType
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    fuelLogs?: FuelDispenseLogUncheckedCreateNestedManyWithoutAssetInput
  }

  export type AssetCreateOrConnectWithoutMaintenanceInput = {
    where: AssetWhereUniqueInput
    create: XOR<AssetCreateWithoutMaintenanceInput, AssetUncheckedCreateWithoutMaintenanceInput>
  }

  export type AssetUpsertWithoutMaintenanceInput = {
    update: XOR<AssetUpdateWithoutMaintenanceInput, AssetUncheckedUpdateWithoutMaintenanceInput>
    create: XOR<AssetCreateWithoutMaintenanceInput, AssetUncheckedCreateWithoutMaintenanceInput>
    where?: AssetWhereInput
  }

  export type AssetUpdateToOneWithWhereWithoutMaintenanceInput = {
    where?: AssetWhereInput
    data: XOR<AssetUpdateWithoutMaintenanceInput, AssetUncheckedUpdateWithoutMaintenanceInput>
  }

  export type AssetUpdateWithoutMaintenanceInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    registrationNo?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumAssetTypeFieldUpdateOperationsInput | $Enums.AssetType
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fuelLogs?: FuelDispenseLogUpdateManyWithoutAssetNestedInput
  }

  export type AssetUncheckedUpdateWithoutMaintenanceInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    serialNo?: NullableStringFieldUpdateOperationsInput | string | null
    registrationNo?: NullableStringFieldUpdateOperationsInput | string | null
    type?: EnumAssetTypeFieldUpdateOperationsInput | $Enums.AssetType
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    fuelLogs?: FuelDispenseLogUncheckedUpdateManyWithoutAssetNestedInput
  }

  export type UserCreateWithoutAuditLogsInput = {
    id?: string
    name: string
    email: string
    passwordHash: string
    role?: $Enums.Role
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sheetPermissions?: SheetPermissionCreateNestedManyWithoutUserInput
  }

  export type UserUncheckedCreateWithoutAuditLogsInput = {
    id?: string
    name: string
    email: string
    passwordHash: string
    role?: $Enums.Role
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    sheetPermissions?: SheetPermissionUncheckedCreateNestedManyWithoutUserInput
  }

  export type UserCreateOrConnectWithoutAuditLogsInput = {
    where: UserWhereUniqueInput
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
  }

  export type UserUpsertWithoutAuditLogsInput = {
    update: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
    create: XOR<UserCreateWithoutAuditLogsInput, UserUncheckedCreateWithoutAuditLogsInput>
    where?: UserWhereInput
  }

  export type UserUpdateToOneWithWhereWithoutAuditLogsInput = {
    where?: UserWhereInput
    data: XOR<UserUpdateWithoutAuditLogsInput, UserUncheckedUpdateWithoutAuditLogsInput>
  }

  export type UserUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheetPermissions?: SheetPermissionUpdateManyWithoutUserNestedInput
  }

  export type UserUncheckedUpdateWithoutAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    passwordHash?: StringFieldUpdateOperationsInput | string
    role?: EnumRoleFieldUpdateOperationsInput | $Enums.Role
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheetPermissions?: SheetPermissionUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SheetPermissionCreateManyUserInput = {
    id?: string
    sheetId: string
    action: $Enums.SheetAction
    createdAt?: Date | string
  }

  export type AuditLogCreateManyUserInput = {
    id?: string
    entityType: string
    entityId: string
    action: string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type SheetPermissionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sheet?: SheetDefinitionUpdateOneRequiredWithoutPermissionsNestedInput
  }

  export type SheetPermissionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetPermissionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sheetId?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuditLogUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    entityType?: StringFieldUpdateOperationsInput | string
    entityId?: StringFieldUpdateOperationsInput | string
    action?: StringFieldUpdateOperationsInput | string
    oldData?: NullableJsonNullValueInput | InputJsonValue
    newData?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateCreateManySheetInput = {
    id?: string
    name: string
    enteredRate: Decimal | DecimalJsLike | number | string
    taxableAmount: Decimal | DecimalJsLike | number | string
    vatAmount: Decimal | DecimalJsLike | number | string
    isInternal: boolean
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SheetPermissionCreateManySheetInput = {
    id?: string
    userId: string
    action: $Enums.SheetAction
    createdAt?: Date | string
  }

  export type RateUpdateWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    enteredRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateUncheckedUpdateWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    enteredRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RateUncheckedUpdateManyWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    enteredRate?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    taxableAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    vatAmount?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    isInternal?: BoolFieldUpdateOperationsInput | boolean
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetPermissionUpdateWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: UserUpdateOneRequiredWithoutSheetPermissionsNestedInput
  }

  export type SheetPermissionUncheckedUpdateWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SheetPermissionUncheckedUpdateManyWithoutSheetInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    action?: EnumSheetActionFieldUpdateOperationsInput | $Enums.SheetAction
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FuelDispenseLogCreateManyAssetInput = {
    id?: string
    reportId: string
    bsYear: number
    bsMonth: number
    bsDay: number
    adDate: Date | string
    litres: Decimal | DecimalJsLike | number | string
    driverName?: string | null
  }

  export type MaintenanceReportCreateManyAssetInput = {
    id?: string
    driverName?: string | null
    partSerialNo?: string | null
    cost: Decimal | DecimalJsLike | number | string
    remarks?: string | null
    verified?: boolean
    createdAt?: Date | string
  }

  export type FuelDispenseLogUpdateWithoutAssetInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    litres?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FuelDispenseLogUncheckedUpdateWithoutAssetInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    litres?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type FuelDispenseLogUncheckedUpdateManyWithoutAssetInput = {
    id?: StringFieldUpdateOperationsInput | string
    reportId?: StringFieldUpdateOperationsInput | string
    bsYear?: IntFieldUpdateOperationsInput | number
    bsMonth?: IntFieldUpdateOperationsInput | number
    bsDay?: IntFieldUpdateOperationsInput | number
    adDate?: DateTimeFieldUpdateOperationsInput | Date | string
    litres?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MaintenanceReportUpdateWithoutAssetInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    partSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    verified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceReportUncheckedUpdateWithoutAssetInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    partSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    verified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MaintenanceReportUncheckedUpdateManyWithoutAssetInput = {
    id?: StringFieldUpdateOperationsInput | string
    driverName?: NullableStringFieldUpdateOperationsInput | string | null
    partSerialNo?: NullableStringFieldUpdateOperationsInput | string | null
    cost?: DecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string
    remarks?: NullableStringFieldUpdateOperationsInput | string | null
    verified?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}