'use strict';

const express= require("express");
const app= express();
 
const rawBodyMiddleware =require('./middlewares/raw-body.middleware.js');
const requestIdMiddleware = require('./middlewares/request-id.middleware.js');
const loggerMiddleware = require('./middlewares/logger.middleware.js');
const metricsMiddleware =require('./middlewares/metrics.middleware.js');

app.use(requestIdMiddleware);

app.use( express.json({
    verify:rawBodyMiddleware,
})
);

app.use(loggerMiddleware);
app.use(metricsMiddleware);
// Routes
const healthRoutes = require('./routes/health.routes.js');
const webhookRoutes =require('./routes/webhook.routes.js');
const messageRoutes = require('./routes/messages.routes.js');
const statsRoutes =require('./routes/stats.routes.js');
const metricsRoutes =require('./routes/metrics.routes.js');

app.use('/health',healthRoutes);
app.use('/webhook',webhookRoutes);
app.use('/messages',messageRoutes);
app.use('/stats',statsRoutes);
app.use('/metrics',metricsRoutes);

module.exports=app;