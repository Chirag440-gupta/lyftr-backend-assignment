'use strict';

const DEFAULT_LIMIT=20;
const MAX_LIMIT =100;

function getPagination(query) {
    let limit =Number(query.limit) || DEFAULT_LIMIT;
    let offset =Number(query.offset) || 0;

    if (limit> MAX_LIMIT) limit =MAX_LIMIT;
    if(limit <1) limit =DEFAULT_LIMIT;
    if(offset < 0) offset =0;

    return {limit,offset};
}

module.exports ={
    getPagination,
};