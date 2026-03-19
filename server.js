const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())
app.use(express.static('.'))

app.get('/contactos', async (req, res) => {
    const respuesta = await fetch('http://www.raydelto.org/agenda.php')
    const datos = await respuesta.json()
    res.json(datos)
})

app.post('/contactos', async (req, res) => {
    const { nombre, apellido, telefono } = req.body

    const respuesta = await fetch('http://www.raydelto.org/agenda.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, apellido, telefono })
    })

    const datos = await respuesta.json()
    res.json(datos)
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})