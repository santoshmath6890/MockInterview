
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const email = 'test_connection@example.com'
  const password = 'password123'
  const salt = await bcrypt.genSalt(12)
  const hashedPassword = await bcrypt.hash(password, salt)

  console.log('Testing Database Connection...')
  try {
    // 1. Create a dummy user
    const user = await prisma.user.upsert({
      where: { email },
      update: { password: hashedPassword },
      create: {
        email,
        password: hashedPassword,
        firstName: 'Test',
        lastName: 'Connection',
        name: 'Test Connection'
      }
    })
    console.log('✅ Created/Updated user:', user.email)

    // 2. Find the user
    const foundUser = await prisma.user.findUnique({
      where: { email }
    })
    console.log('✅ Found user:', foundUser?.email)

    // 3. Compare password
    const isMatch = await bcrypt.compare(password, foundUser?.password || '')
    console.log('✅ Password match:', isMatch)

    if (isMatch) {
      console.log('🚀 DATABASE CONNECTION AND AUTH LOGIC IS WORKING CORRECTLY')
    } else {
      console.log('❌ Auth logic failure: Password does not match')
    }

  } catch (error) {
    console.error('❌ DATABASE CONNECTION ERROR:', error)
  } finally {
    await prisma.$disconnect()
  }
}

main()
