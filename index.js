const express = require('express')
const app = express()
const port = 3000
require('dotenv').config()

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res) =>{
    res.send('Opening twitter....')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})