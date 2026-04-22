import { createClient, type Session, type User } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const DUMMY_PHONE = '7306100556'
export const DUMMY_OTP = '1111'
export const isMockSupabase = !supabaseUrl || !supabaseKey

type QueryFilter = { field: string; value: unknown }

function normalizePhone(phone?: string) {
  if (!phone) return ''
  return phone.replace(/\D/g, '')
}

function phonesMatch(a?: string, b?: string) {
  const left = normalizePhone(a)
  const right = normalizePhone(b)
  if (!left || !right) return false

  const left10 = left.length > 10 ? left.slice(-10) : left
  const right10 = right.length > 10 ? right.slice(-10) : right
  return left10 === right10
}

class MockQueryBuilder implements PromiseLike<{ data: any; error: any }> {
  private filters: QueryFilter[] = []

  constructor(private readonly tableName: string, private readonly tables: Record<string, any[]>) {}

  select(_columns?: string) {
    return this
  }

  eq(field: string, value: unknown) {
    this.filters.push({ field, value })
    return this
  }

  async single() {
    const rows = this.getRows()
    return { data: rows[0] ?? null, error: null }
  }

  private getRows() {
    const source = this.tables[this.tableName] ?? []
    return source.filter((row) =>
      this.filters.every(({ field, value }) => {
        if (field === 'phone') {
          return phonesMatch(String(row?.[field] ?? ''), String(value ?? ''))
        }
        return row?.[field] === value
      })
    )
  }

  async resolve() {
    return { data: this.getRows(), error: null }
  }

  then<TResult1 = { data: any; error: any }, TResult2 = never>(
    onfulfilled?: ((value: { data: any; error: any }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return this.resolve().then(onfulfilled ?? undefined, onrejected ?? undefined)
  }
}

function createMockSupabase() {
  const dummyUser: User = {
    id: 'dummy-user-7306100556',
    app_metadata: {},
    user_metadata: { full_name: 'Demo User' },
    aud: 'authenticated',
    created_at: new Date().toISOString(),
    phone: `+91${DUMMY_PHONE}`,
    email: 'demo@local.vgo',
    role: 'authenticated',
    updated_at: new Date().toISOString(),
  } as User

  let currentUser: User | null = null
  const listeners = new Set<(event: string, session: Session | null) => void>()

  const tables: Record<string, any[]> = {
    users: [
      {
        id: 'demo-profile-1',
        user_id: dummyUser.id,
        name: 'Demo User',
        phone: `+91${DUMMY_PHONE}`,
        age: '25',
        gender: 'Male',
        role: 'Racer',
        city: 'Mangaluru',
      },
    ],
    profiles: [
      {
        id: dummyUser.id,
        email: dummyUser.email,
        phone: `+91${DUMMY_PHONE}`,
        full_name: 'Demo User',
      },
    ],
    rides: [
      {
        ride_id: 'ride-1',
        ride_name: 'Starter Track Session',
        description: 'Intro race package for local testing',
        price: 499,
        duration_minutes: 10,
        available: true,
      },
      {
        ride_id: 'ride-2',
        ride_name: 'Weekend Sprint',
        description: 'Popular sprint pack for development data',
        price: 999,
        duration_minutes: 20,
        available: true,
      },
    ],
    bookings: [],
    payments: [],
  }

  const emitAuthChange = (event: string) => {
    const session = currentUser ? ({ user: currentUser } as Session) : null
    listeners.forEach((listener) => listener(event, session))
  }

  return {
    auth: {
      async getUser() {
        return { data: { user: currentUser }, error: null }
      },
      async getSession() {
        const session = currentUser ? ({ user: currentUser } as Session) : null
        return { data: { session }, error: null }
      },
      async signInWithOtp({ phone }: { phone: string }) {
        if (!phonesMatch(phone, DUMMY_PHONE)) {
          return { data: null, error: { message: `Use test number +91${DUMMY_PHONE} in local mode.` } }
        }
        return { data: { messageId: 'mock-otp-message' }, error: null }
      },
      async verifyOtp({ phone, token }: { phone: string; token: string; type: string }) {
        if (!phonesMatch(phone, DUMMY_PHONE) || token !== DUMMY_OTP) {
          return { data: null, error: { message: `Invalid OTP. Use ${DUMMY_OTP} in local mode.` } }
        }

        currentUser = dummyUser
        emitAuthChange('SIGNED_IN')
        return { data: { user: dummyUser, session: { user: dummyUser } }, error: null }
      },
      async signOut() {
        currentUser = null
        emitAuthChange('SIGNED_OUT')
        return { error: null }
      },
      async signInWithOAuth(_args: { provider: string; options?: Record<string, unknown> }) {
        currentUser = dummyUser
        emitAuthChange('SIGNED_IN')
        return { data: { provider: 'google' }, error: null }
      },
      onAuthStateChange(callback: (event: string, session: Session | null) => void) {
        listeners.add(callback)
        return {
          data: {
            subscription: {
              unsubscribe: () => listeners.delete(callback),
            },
          },
        }
      },
    },
    from(tableName: string) {
      return {
        select(columns?: string) {
          return new MockQueryBuilder(tableName, tables).select(columns)
        },
        async insert(values: any[] | Record<string, any>) {
          const rows = Array.isArray(values) ? values : [values]
          if (!tables[tableName]) tables[tableName] = []
          tables[tableName].push(...rows)
          return { data: rows, error: null }
        },
      }
    },
  }
}

const supabase = isMockSupabase
  ? createMockSupabase()
  : createClient(supabaseUrl as string, supabaseKey as string)

export default supabase as any
