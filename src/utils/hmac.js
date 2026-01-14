'use strict';

const crypto =require('crypto');
const config = require('../config/env.js');

/**
 * Verifies HMAC-SHA256 signature using raw request body.
 *
 * @param {Buffer} rawBody - raw request body buffer
 * @param {string} signature - signature from request header
 * @returns {boolean}
 */

function verifySignature(rawBody,signature){
    if(!rawBody || !signature){
        return false;
    }

    const expected =crypto
    .createHmac('sha256', config.webhook.secret)
    .update(rawBody)
    .digest('hex');

    try {
        return crypto.timingSafeEqual(
            Buffer.from(expected),
            Buffer.from(signature)
        );
    } catch (err) {
        //Covers mismatch error
        return false;
    }
}

module.exports={
    verifySignature,
};