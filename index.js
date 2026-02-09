require('dotenv').config()
const express = require('express')
// import express from 'express'
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get("/about", (req, res) => {
  res.send("This is the about page")
})
app.get("/Html", (req, res) => {
  res.send("<h1>HEADING</h1>")
})
app.listen(process.env.Port , () => {
  console.log(`Example app listening on port ${process.env.Port}`)
})
