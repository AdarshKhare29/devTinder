const express = require('express')

const app = express()
const {adminAuth,userAuth} = require('./middlewares/auth')
app.use('/admin',adminAuth)



app.get('/user',userAuth,(req,res)=>{
    res.send('Send user data')
})
app.post('/user/login',(req,res)=>{
    res.send('User Logged in ')
})
app.get('/admin/getAllUser',(req,res)=>{
    res.send('All User Data sent')
})

app.get('/admin/deleteUser',(req,res)=>{
    res.send('User Deleted Successfully')
})

app.use('/test',(req,res)=>{
    res.end('Test Page')
})

app.use('/hello',(req,res)=>{
    res.end('Hello Page')
})




app.listen('3000',()=>{
    console.log('Server is running on port 3000...')
})