
'use strict';

const { Queue } = require('bullmq');

// Redis connection configuration
const connection = {
  host: process.env.REDIS_HOST || 'localhost',
  port: Number(process.env.REDIS_PORT) || 6379
};

// Create a queue named email
const emailQueue = new Queue('email', {
  connection,
  defaultJobOptions: {
    attempts: 3,
    backoff: {
      type: 'exponential',
      delay: 1000
    }
  }
});
//addedd

// Export queue and connection
module.exports = {
  emailQueue,
  connection
};
