
'use strict';

const Redis = require('ioredis');

// Create Redis connection
const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  lazyConnect: true
});

// Get cached data
async function cacheGet(key) {
  try {
    const data = await redis.get(key);

    if (data === null) {
      return null;
    }

    return JSON.parse(data);

  } catch (err) {
    console.error('[Redis] cacheGet error:', err.message);
    return null;
  }
}

// Store data in Redis with TTL
async function cacheSet(key, data, ttlSeconds) {
  try {
    await redis.set(
      key,
      JSON.stringify(data),
      'EX',
      ttlSeconds
    );

  } catch (err) {
    console.error('[Redis] cacheSet error:', err.message);
  }
}

// Delete cached data
async function cacheDel(key) {
  try {
    await redis.del(key);

  } catch (err) {
    console.error('[Redis] cacheDel error:', err.message);
  }
}

module.exports = {
  cacheGet,
  cacheSet,
  cacheDel
};
// done 