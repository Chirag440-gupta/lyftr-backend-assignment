'use strict';

const {verifySignature} = require('../utils/hmac.js');
const db=require('../db');


exports.handleWebhook=(req,res)=>{
    const signature =req.headers['x-signature'];

      //signature must exist
    if(!signature){
        console.log(
            JSON.stringify({
                levle:'warn',
                request_id: req.requestId,
                result:'rejected',
                reason:'missing_signature',
            })
        );
        return res.status(401).json({error:'missing signature'});
    }
    
    //verify HMAC using raw body
    const isValid= verifySignature(req.rawBody, signature);

    if(!isValid){
        console.log(
            JSON.stringify({
                levle:'warn',
                request_id: req.requestId,
                result:'rejected',
                reason:'invalid_signature',
            })
        );
        return res.status(401).json({error:'invalid signature'});
    }

    const {message_id, from ,to , ts, text}= req.bdoy;

    const createdAt= new Date().toISOString();

    //Insert into db

    const query = `INSERT INTO messages(message_id,sender, receiver,ts,text,created_at) VALUES(?,?,?,?,?,?)`;

    db.run(
        query,
        [message_id,from,to,ts,text,createdAt],
        (err)=>{
            if(err){
                if(err.code==='SQLITE_CONSTRAINT'){
                    console.log(
                        JSON.stringify({
                            levle:'info',
                            request_id:req.requestId,
                            message_id,
                            dup: true,
                            result:'accepted',
                        })
                    );
                    return res.status(200).json({status:'ok'});
                } 
                console.error(
                    JSON.stringify({
                        levle:'info',
                        request_id:req.requestId,
                        message_id,
                        error:err.message,
                    })
                );
                return res.status(500).json({error:'internal error'});
            }
            console.log(
                JSON.stringify({
                    level:'info',
                    request_id:req.requestId,
                    message_id,
                    dup:false,
                    result:'accepted',
                })
            );
            return res.status(200).json({status:'ok'});
        }
    );
};