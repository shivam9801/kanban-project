const {verfiyAccess} = require('../utils/jwt')
module.exports = async (req, res, next) =>{
    const h = req.headers.authorization;
    if(!h || !h.startsWith("Bearer ")) return res.status(401).json({error: "unautorized"})
        const token = h.split(" ")[1];
    try{
        const payload = verfiyAccess(token);
        req.user = {id: payload.uid, role: payload.role};
        next()
    }catch(err){
        return res.status(401).json({error: "invalid_token"})
    }
}