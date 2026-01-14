'use strict';

const {recordRequest,recordWebhook} =require('../utils/metrics.js');

module.exports=(req,res,next)=>{
    const start =process.hrtime.bigint();

    res.on('finish',()=>{
        const end =process.hrtime.bigint();
        const latencyMs=Number(end-start)/1e6;
        recordRequest(latencyMs);
        if(req.path.startsWith('/webhook')){
            recordWebhook();
        }
    });
    next();
}