'use strict';



module.exports = (req,res,buf)=>{
    req.rawBody=buf;
};