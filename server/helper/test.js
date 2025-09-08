import fs from 'fs'
import path from 'path'
import jwt from 'jsonwebtoken'
import { hash } from 'bcrypt'
import { pool } from './db.js'

const __dirname = import.meta.dirname

const initializeTestDb = async () => {
  const sql = fs.readFileSync(path.resolve(__dirname, '../db.sql'), 'utf8')
  try {
    await pool.query(sql)
    console.log('Test database initialized successfully')
  } catch(error) {
    console.error('Error initializing test database:', error)
  }
}

const insertTestUser = async (user) => {
  try {
    const hashedPassword = await hash(user.password, 10)
    try {
      await pool.query(
      'INSERT INTO accounts (email, password) VALUES ($1, $2)',
      [user.email, hashedPassword]
      )
      console.log('Test user inserted successfully')
    } catch(error) {
      console.error('Error inserting test user:', error)
    }
  } catch(error) {
    'Error hashing password:', error
  }
}

/*
const initializeTestDb = () => {
  const sql = fs.readFileSync(path.resolve(__dirname, '../db.sql'), 'utf8')

  const result = pool.query(sql, (err) => {
    if(err) {
      console.error('Error initializing test database:', err)
    } else {
      console.log('Test database initialized successfully')
    }
  })
}

const insertTestUser = (user) => {
  hash(user.password, 10, (err, hashedPassword) => {
    if(err) {
      console.error('Error hashing password:', err)
    }
    pool.query('INSERT INTO accounts (email, password) VALUES ($1, $2)',
      [user.email, hashedPassword],
      (err) => {
        if(err) {
          console.error('Error inserting test user:', err)
        } else {
          console.log('Test user inserted successfully')
        }
      }
    )
  })
}
*/

const getToken = (user) => {
  return jwt.sign( { user: user.email }, process.env.JWT_SECRET)
}

export { initializeTestDb, insertTestUser, getToken }