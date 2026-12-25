const adminAuth=(req,res,next)=>{
    console.log('Admin auth is checking...')
    let token = "xyzada"
    let isAuthorized=token === "xyz"
    if(!isAuthorized){
        res.status(401).send('UnauthorizedRequest')
    }else{
        next()
    }
}

const userAuth=(req,res,next)=>{
    console.log('User auth is checking...')
    let token = "xyz"
    let isAuthorized=token === "xyz"
    if(!isAuthorized){
        res.status(401).send('UnauthorizedRequest')
    }else{
        next()
    }
}
module.exports  ={adminAuth,userAuth}