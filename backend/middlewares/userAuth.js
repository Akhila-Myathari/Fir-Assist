import jwt from 'jsonwebtoken'

export const userAuth = async(req,res,next)=>{
    const {token} = req.cookies;
    if(!token){
        return res.json({success:false,message:"not authorized"});
    }
    try{
        const tokenDecode = jwt.verify(token,process.env.JWT_SECRET);
        if(tokenDecode.id){
            req.body = req.body || {};
            req.user={id : tokenDecode.id};
        }
        else{
            return res.json({success:false,message:"user not authorized"});
        }
        next();
    }catch(err){
        return res.json({success:false,message:err.message});
    }
}