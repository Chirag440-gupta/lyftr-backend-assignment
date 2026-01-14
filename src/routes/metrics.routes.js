'use strict';

const express=require('express');
const router= express.Router();
const {renderMetrics}=require('../utils/metrics.js');

router.get('/',(req,res)=>{
    res.set('content-type','text/plain');
    res.status(200).send(renderMetrics());
});

module.exports=router;