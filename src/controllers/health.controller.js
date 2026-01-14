const db= require('../db');
const config = require('../config/env.js');

exports.live = (req,res)=> {
    return res.status(200).json({status:'live'});
};

exports.ready =(req,res)=>{
    //check WEBHOOK_SECRET
    if(!config.webhook.secret){
        return res.status(503).json({status:'not ready', reason:'missing webhook secret'});
    }

    db.get('SELECT 1', (err)=>{
        if(err){
            return res.status(503).json({status:'not ready', reason:'db unreachable'});
        }
        return res.status(200).json({status:'ready'});
    });
};