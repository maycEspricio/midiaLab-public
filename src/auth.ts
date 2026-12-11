import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import Credentials from 'next-auth/providers/credentials'
import { PrismaAdapter } from '@auth/prisma-adapter'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import type { AvatarConfig } from '@/types'

function isConfiguredAdminEmail(email?: string | null): boolean {
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  if (!adminEmail || !email) return false
  return email.trim().toLowerCase() === adminEmail
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  adapter: PrismaAdapter(prisma),
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
      allowDangerousEmailAccountLinking: true,
    }),
    Credentials({
      name: 'E-mail e Senha (2FA)',
      credentials: {
        email: { label: 'E-mail', type: 'email' },
        password: { label: 'Senha', type: 'password' },
        code: { label: 'Código de verificação', type: 'text' },
      },
      async authorize(credentials) {
        const email =
          typeof credentials?.email === 'string'
            ? credentials.email.trim().toLowerCase()
            : ''
        const password =
          typeof credentials?.password === 'string' ? credentials.password : ''
        const code =
          typeof credentials?.code === 'string' ? credentials.code.trim() : ''

        if (!email || !password || !code) {
          return null
        }

        const user = await prisma.user.findUnique({ where: { email } })
        if (!user || !user.passwordHash || !user.active) {
          return null
        }

        const passwordOk = await bcrypt.compare(password, user.passwordHash)
        if (!passwordOk) {
          return null
        }

        const token = await prisma.twoFactorToken.findFirst({
          where: {
            userId: user.id,
            usedAt: null,
            expiresAt: { gt: new Date() },
          },
          orderBy: { createdAt: 'desc' },
        })

        if (!token || token.attempts >= 5) {
          return null
        }

        const codeOk = await bcrypt.compare(code, token.codeHash)
        if (!codeOk) {
          await prisma.twoFactorToken.update({
            where: { id: token.id },
            data: { attempts: { increment: 1 } },
          })
          return null
        }

        await prisma.twoFactorToken.update({
          where: { id: token.id },
          data: { usedAt: new Date() },
        })

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user }) {
      if (user?.email) {
        try {
          const existing = await prisma.user.findUnique({
            where: { email: user.email.toLowerCase() },
            select: { active: true },
          })
          if (existing && !existing.active) {
            return false
          }
        } catch {
          // allow fallback if DB query fails
        }
      }
      return true
    },
    async jwt({ token, user, trigger }) {
      const userId = user?.id ?? token.sub
      const lastSynced =
        typeof token.dbSyncedAt === 'number' ? token.dbSyncedAt : 0
      const shouldSyncDb =
        Boolean(user) ||
        trigger === 'update' ||
        Date.now() - lastSynced > 15_000

      if (userId && shouldSyncDb) {
        try {
          let dbUser = await prisma.user.findUnique({
            where: { id: userId },
            include: { classGroup: { select: { name: true } } },
          })

          // Immediately invalidate JWT if the user was deleted or deactivated by an admin
          if (!dbUser || !dbUser.active) {
            return null
          }

          // Promote to ADMIN automatically if email matches ADMIN_EMAIL env var
          if (
            dbUser &&
            dbUser.role !== 'ADMIN' &&
            isConfiguredAdminEmail(dbUser.email)
          ) {
            dbUser = await prisma.user.update({
              where: { id: dbUser.id },
              data: { role: 'ADMIN' },
              include: { classGroup: { select: { name: true } } },
            })
          }

          if (dbUser) {
            token.sub = dbUser.id
            token.role = dbUser.role
            token.coins = dbUser.coins
            token.nickname = dbUser.nickname
            token.classGroupId = dbUser.classGroupId
            token.classGroupName = dbUser.classGroup?.name ?? null
            token.avatarConfig = (dbUser.avatarConfig as AvatarConfig | null) ?? null
            token.dbSyncedAt = Date.now()
            if (dbUser.name) token.name = dbUser.name
          }
        } catch {
          // Keep existing token claims if DB is momentarily unavailable
        }
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.sub ?? ''
        session.user.role =
          typeof token.role === 'string' ? token.role : 'USER'
        session.user.coins =
          typeof token.coins === 'number' ? token.coins : 0
        session.user.nickname =
          typeof token.nickname === 'string' ? token.nickname : null
        session.user.classGroupId =
          typeof token.classGroupId === 'string' ? token.classGroupId : null
        session.user.classGroupName =
          typeof token.classGroupName === 'string' ? token.classGroupName : null
        session.user.avatarConfig =
          (token.avatarConfig as AvatarConfig | null) ?? null
      }
      return session
    },
  },
})
