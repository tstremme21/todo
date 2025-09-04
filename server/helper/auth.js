import jwt from 'jsonwebtoken'
import { pool } from './db.js'

const { verify } = jwt

const auth = (req, res, next) => {
  const token = req.headers['authorization']
  if(!token) {
    return res.status(401).json({ message: 'No token provided' })
  }
  verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if(err) {
      return res.status(401).json({ message: 'Failed to authenticate token'})
    }
    pool.query('SELECT * FROM accounts WHERE email = $1', [decoded.user], (err, result) => {
      if(err) return next(err)

      if(result.rows.length === 0) {
        return res.status(401).json({ message: 'Failed to authenticate token' })
      }
      next()
    })
  })
}

export { auth }