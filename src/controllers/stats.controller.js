'use strict';

const db=require('../db');

exports.getStats= (req,res)=>{
    const result={};

    const totalQuery= `SELECT COUNT(*) AS total FROM messages`;
    const sendersCountQuery =`SELECT COUNT(DISTINCT sender) AS count FROM messages`;

    const topSendersQuery =`
    SELECT sender, COUNT(*) AS count 
    FROM messages
    GROUP BY sender
    ORDER BY count DESC
    LIMIT 10
    `;

    const rangeQuery=`
    SELECT MIN(ts) AS first_message_ts,
    MAX(ts) AS last_message_ts
    FROM messages
`;

db.get(totalQuery,(err,totalRow)=>{
    if(err){
        console.error('stats total failed',err);
        return res.status(500).json({error:'internal error'});
    }
    result.total_messages = totalRow.total;


    db.get(sendersCountQuery, (err, sendersRow) => {
      if (err) {
        console.error('Stats senders failed', err);
        return res.status(500).json({ error: 'internal error' });
      }

      result.senders_count = sendersRow.count;

    db.all(topSendersQuery, (err, topRows)=>{
        if(err){
            console.error('stats top senders failed',err);
            return res.status(500).json({error:'internal error'});
        }
        result.top_senders =topRows;

        db.get(rangeQuery,(err,rangeRow)=>{
            if(err){
                console.eroor('stats range failed',err);
                return res.status(500).json({error:'internal error'});
            }

            result.first_message_ts=rangeRow.first_message_ts;
            result.last_message_ts =rangeRow.last_message_ts;

            return res.status(200).json(result);
        });
    });
});
});
};