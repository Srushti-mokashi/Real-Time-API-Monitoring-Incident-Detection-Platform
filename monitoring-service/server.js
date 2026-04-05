require('dotenv').config({ path: '../.env' });
const app = require('./app');
const { startScheduler } = require('./services/scheduler');
const { connectProducer } = require('./producers/kafkaProducer');
const logger = require('./utils/logger');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    // 1. Connect Kafka producer
    await connectProducer();

    // 2. Start CRON job
    startScheduler();

    // 3. Start Express server (Optional for adding API dynamically)
    app.listen(PORT, () => {
        logger.info(`Monitoring service running on port ${PORT}`);
    });
};

startServer();
