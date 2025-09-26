import express, { NextFunction, Request, Response } from 'express'
import helmet from 'helmet'
import cors from 'cors'
import swaggerUi from 'swagger-ui-express'
import { routes } from './routes/main.js'
import { getSwaggerSpec } from './swagger/swagger.config.js'

const server = express()

server.use(helmet())
server.use(cors())
server.use(express.static('public'))
server.use(express.json())

if (process.env.NODE_ENV === 'development') {
  server.use('/api-docs', swaggerUi.serve, swaggerUi.setup(getSwaggerSpec()))

  server.get('/', (req, res) => {
    res.redirect('/api-docs')
  })
}

server.use(routes)

// eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unused-vars
server.use((err: any, req: Request, res: Response, _next: NextFunction) => {
  console.error(err)
  res.status(500).json({ error: 'Ocorreu algum erro' })
})

// 1. Exporte o servidor para que os testes possam usá-lo
export { server }

// 2. Só inicie o servidor se não estivermos em um ambiente de teste
if (process.env.NODE_ENV !== 'test') {
  const port = process.env.PORT || 4000
  server.listen(port, () => {
    console.log(`B7Store is running on http://localhost:${port}`)
    if (process.env.NODE_ENV === 'development') {
      console.log(`Swagger UI disponível em http://localhost:${port}/api-docs`)
    }
  })
}

export default server
