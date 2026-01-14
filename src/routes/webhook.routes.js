'use strict';

const express=require('express');

const router = express.Router();
const controller=require('../controllers/webhook.controller.js');

router.post('/',controller.handleWebhook);

module.exports=router;