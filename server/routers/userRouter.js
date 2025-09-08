import { Router } from 'express'
import { signUp, signIn } from '../controllers/UserController.js'

const router = Router()

router.post('/signup', signUp)

router.post('/signin', signIn)

/*
router.post('/signup', (req, res, next) => {
  const { user } = req.body

  if(!user || !user.email || !user.password) {
    const error = new Error('Email and password are required')
    return next(error)
  }

  hash(user.password, 10, (err, hashedPassword) => {
    if(err) return next(err)
  
    pool.query('INSERT INTO accounts (email, password) VALUES ($1, $2) RETURNING *',
    [user.email, hashedPassword],
    (err, result) =>{
      if(err) {
        return next(err)
      }
      res.status(201).json({ id: result.rows[0].id, email: user.email })
    })
  })
})

router.post('/signin', (req, res, next) => {
  const { user } = req.body
  if(!user || !user.email || !user.password) {
    const error = new Error('Email and password are required')
    error.status = 400
    return next(error)
  }
  pool.query('SELECT * FROM accounts WHERE email = $1', [user.email], (err, result) => {
    if(err) return next(err)

    if(result.rows.length === 0) {
      const error = new Error('User not found')
      error.status = 404
      return next(error)
    }

    const dbUser = result.rows[0]

    compare(user.password, dbUser.password, (err, result) => {
      const error = new Error('Invalid password')
      error.status = 401
      if(err) return next(error)
      if(!result) return next(error)
    })

    const token = sign({ user: dbUser.email }, process.env.JWT_SECRET)
    res.status(200).json({
      id: dbUser.id,
      email: dbUser.email,
      token: token
    })
  })
})
*/

export default router