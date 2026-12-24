const express = require('express')

const app = express()

app.use('/test',(req,res)=>{
    res.end('Test Page')
})

app.use('/hello',(req,res)=>{
    res.end('Hello Page')
})

app.use("/",(req,res)=>{
    res.end('Hello from express')
})



app.listen('3000',()=>{
    console.log('Server is running on port 3000...')
})