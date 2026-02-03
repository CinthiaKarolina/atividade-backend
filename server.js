import express from 'express'

const app = express()
const PORT = 3333


app.use(express.json())


app.get('/', (request, response) => {
  return response.json({
    message: "Hello World. Estou utilizando IA"
  })
})


app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})