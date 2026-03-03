import mongoose from 'mongoose'
import express from 'express'
import { Employe } from './models/employee.js'

await mongoose.connect("mongodb://localhost:27017/company")

const app = express()
const port = 3000
app.use(express.static('public'))

app.post('/generate', async (req, res)=>{
    await Employe.deleteMany({})
    await Employe.insertMany([
    { name: "Alice", salary: 45000, language: "english", city: "New York", isManager: true },
    { name: "Bob", salary: 32000, language: "english", city: "Los Angeles", isManager: false },
    { name: "Charlie", salary: 55000, language: "english", city: "Chicago", isManager: true },
    { name: "Diana", salary: 41000, language: "english", city: "Houston", isManager: false },
    { name: "Eve", salary: 60000, language: "english", city: "Phoenix", isManager: true },
    { name: "Frank", salary: 37000, language: "english", city: "Dallas", isManager: false },
    { name: "Grace", salary: 48000, language: "english", city: "Seattle", isManager: true },
    { name: "Henry", salary: 29000, language: "english", city: "Boston", isManager: false },
    { name: "Isla", salary: 52000, language: "english", city: "Miami", isManager: true },
    { name: "Jack", salary: 34000, language: "english", city: "Denver", isManager: false },
])
    res.send('Data generated!')
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
