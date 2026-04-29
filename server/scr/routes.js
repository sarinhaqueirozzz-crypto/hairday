const { Router } = require('express')

const routes = Router()

routes.get('/appointments', (req, res) => {
  return res.json([
    { id: 1, client: "Maria", date: "10/05", hour: "14:00" },
    { id: 2, client: "João", date: "11/05", hour: "16:00" }
  ])
})

module.exports = routes