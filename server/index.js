import express from 'express'
import cors from 'cors'
import todoRouter from './routers/todoRouter.js'
import userRouter from './routers/userRouter.js'

const port = process.env.port

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.use('/', todoRouter)
app.use('/user', userRouter)

app.listen(port)

app.use((err, req, res, next) => {
  const statusCode = err.status || 500
  const message = err.message
  console.log(statusCode + ": " + message)
  res.status(statusCode).json({
    error: {
      message: message,
      status: statusCode
    }
  })
})