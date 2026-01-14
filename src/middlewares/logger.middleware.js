'use strict';

module.exports= (req,res,next)=>{
    const start = process.hrtime.bigint();
    res.on('finish',()=>{
        const end= process.hrtime.bigint();
        const latencyMs = Number(end-start)/1e6;

        const log= {
            levle:'info',
            request_id:req.requestId,
            method: req.method,
            path:req.originalUrl,
            status: res.statusCode,
            latency_ms: Number(latencyMs.toFixed(2)),
        };
        console.log(JSON.stringify(log));
    });
    next();
} 