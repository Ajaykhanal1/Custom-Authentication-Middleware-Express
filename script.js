const express = require('express');
const app = express();

function auth(req,res,next){
    const isLoggedIn = true;

    if(isLoggedIn){
        next();
    } else{
        res.status(401).send('Unauthorized');
    }
}

app.get('/dashboard',auth,(req,res)=>{
    res.send('Welcome to Dashboard');
});

app.listen(3000);