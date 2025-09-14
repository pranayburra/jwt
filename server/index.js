
const express=require("express");
const cors=require("cors");
const jwt=require("jsonwebtoken");
const app=express();
app.use(cors());
const secretkey="secret"
app.get('/login',(req,res)=>{
    const claims={
        userId:1234,
        email:"pranay@gmail.com",
        role:"EMPLOYEE"
    }
    const token=jwt.sign(claims,secretkey,{
        expiresIn:"15s",
        notBefore:"5s"
    })
    res.status(200).json({
        token,
        msg:"sent the token"
    })


})
app.get('/profile',(req,res)=>{
    const token=req.headers["authorization"].split(" ")[1];
    try{
          const claims=jwt.verify(token,secretkey);
   
    res.status(200).json({
        claims
    })

}
catch(error){
    if(error instanceof jwt.NotBeforeError){
        return res.status(401).json({message:"Token is still not valid"});
    }else if(error instanceof jwt.TokenExpiredError){
        return res.status(401).json({message:"Token expired"})
    }
    res.status(401).json({
        "message":"invalid token"
    })
}
  

})

app.listen(3000,()=>{
    console.log(`server is running http://localhost:3000`)
})