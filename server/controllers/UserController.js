import { hash, compare } from "bcrypt"
import jwt from 'jsonwebtoken'
import { insertUser, selectUser } from "../models/User.js"
import { ApiError } from "../helper/ApiError.js"

const signUp = async (req, res, next) => {
  const { user } = req.body
  if(!user || !user.email || !user.password) {
    const error = new Error()
    return next(new ApiError('Email and password are required', 400))
  }
  try {
    const hashedPassword = await hash(user.password, 10)
    const result = await insertUser(user.email, hashedPassword)
    return res.status(201).json({ id: result.rows[0].id, email: user.email })
  } catch(error) {
    return next(error)
  }
}

const signIn = async (req, res, next) => {
  const { sign } = jwt
  const { user } = req.body
  if(!user || !user.email || !user.password) {
    return next(new ApiError('Email and password are required', 400))
  }

  try{
    const result = await selectUser(user.email)
    if(result.rows.length === 0) {
      return next(new ApiError('User not found', 404))
    }

    const dbUser = result.rows[0]
    const valid = await compare(user.password, dbUser.password)
    if(!valid) {
      return next(new ApiError('Invalid password', 401))
    }

    const token = sign({ user: dbUser.email }, process.env.JWT_SECRET)

    return res.status(200).json({
      id: dbUser.id,
      email: dbUser.email,
      token: token
    })
  } catch(error) {
    return next(error)
  }
}

export { signUp, signIn }