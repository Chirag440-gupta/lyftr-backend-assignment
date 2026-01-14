const express =require('express');
const router =express.Router();
const controller =require('../controllers/health.controller.js');

router.get('/live',controller.live);
router.get('/ready',controller.ready);

module.exports =router;