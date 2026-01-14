
require('dotenv').config();

const config =require('./config/env.js');

const app= require('./app.js');
const runSchema = require('./db/schema.js');

runSchema();


app.listen(config.server.port,()=>{
    console.log(`Server is running on ${config.server.port}`);
});