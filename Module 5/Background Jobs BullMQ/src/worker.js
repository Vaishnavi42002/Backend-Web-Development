
'use strict';

const { Worker } = require('bullmq');
const { connection } = require('./queue');
const emailModule = require('./email');

// Support either named or direct transporter exports
const transporter = emailModule.transporter || emailModule;

const worker = new Worker(
  'email',
  async (job) => {

    if (job.name === 'otp') {

      const { email, otp } = job.data;

      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: email,
        subject: 'Email Verification OTP',
        text: `Your OTP is ${otp}. It is valid for 10 minutes.`
      });

      console.log(`Email sent successfully to ${email}`);

    } else {
      throw new Error(`Unknown job type: ${job.name}`);
    }
  },
  {
    connection
  }
);

// Successful job event
worker.on('completed', (job) => {
  console.log(`Job ${job.id} completed`);
});

// Failed job event
worker.on('failed', (job, error) => {
  console.log(`Job ${job?.id} failed: ${error.message}`);
});

module.exports = worker;
