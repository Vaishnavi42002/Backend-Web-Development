
'use strict';

const crypto = require('crypto');

// Store OTP information in memory
const store = new Map();

// Generate a random 6-digit OTP
function generateOTP() {
  return crypto.randomInt(100000, 1000000).toString();
}

// Store OTP with expiry and attempts
function storeOTP(email, otp) {
  store.set(email, {
    otp,
    expiresAt: Date.now() + 10 * 60 * 1000,
    attempts: 0
  });
}

// Verify the OTP
function verifyOTP(email, code) {

  // 1. Check whether OTP exists
  const entry = store.get(email);

  if (!entry) {
    return {
      ok: false,
      reason: 'not_found'
    };
  }

  // 2. Check whether OTP expired
  if (Date.now() > entry.expiresAt) {
    store.delete(email);

    return {
      ok: false,
      reason: 'expired'
    };
  }

  // 3. Check maximum attempts
  if (entry.attempts >= 3) {
    return {
      ok: false,
      reason: 'too_many_attempts'
    };
  }

  // 4. Check whether entered OTP is incorrect
  if (entry.otp !== String(code)) {
    entry.attempts++;

    return {
      ok: false,
      reason: 'wrong_code'
    };
  }

  // 5. Correct OTP: delete it to prevent reuse
  store.delete(email);

  return {
    ok: true
  };
}

// Mark email as verified
function markVerified(email) {
  console.log(`Email verified successfully: ${email}`);
}

// Export everything
module.exports = {
  generateOTP,
  storeOTP,
  verifyOTP,
  markVerified,
  _store: store
};

