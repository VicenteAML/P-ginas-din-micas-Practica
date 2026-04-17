const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('hola chile!')
})

app.get('/despedida', (req, res) => {
  res.send('adios venecos culiaos!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})