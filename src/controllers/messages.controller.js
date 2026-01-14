'use strict';

const db = require('../db');
const {getPagination} = require('../utils/pagination.js');

exports.getMessages = (req,res)=>{
    const {from, since,q} =req.query;
    const {limit,offset} = getPagination(req.query);

    const whereClauses = [];
    const param =[];

    if(from) {
        whereClauses.push('sender=?');
        param.push(from);
    }

    if(since){
        whereClauses.push('ts >=?');
        params.push(since);
    }

    if(q){
        whereClauses('text LIKE ?');
        param.push(`%${q}%`);
    }

    const whereSQL = 
    whereClauses.length >0 ?`WHERE ${whereClauses.join('AND')}`:'';

    const countQuery =`
    SELEXT COUNT(*) as total FROM messages ${whereSQL}`;

    db.get(countQuery,param,(err,countRow)=>{
        if(err){
            console.error('Count query failed', err);
            return res.status(500).json({error:'internal error'});
        }

        const dataQuery =`
        SELECT 
        message_id,
        sender AS "from",
        receiver AS "to",
        ts,
        text
        FROM messages
        ${whereSQL}
        ORDER BY ts ASC,message_id ASC
        LIMIT ?
        OFFSET ?
        `;

        db.all(dataQuery,
            [...params,limit,offset],
            (err,row)=>{
                if(err){
                    console.error('Data query failed',err);
                    return res.status(500).json({error:'internal error'});
                }

                return res.status(200).json({
                    total:countRow.total,
                    limit,
                    offset,
                    data:row,
                });
            }
        );
    });
}