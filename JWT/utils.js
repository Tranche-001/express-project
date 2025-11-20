import { crypto } from "crypto"

const NUM_INTERATIONS = 10000;
const HASH_LENGTH = 64;
// password - The plain text password
// hash - The hash stored in the database
// salt - The salt stored in the database

// The function takes the user-provided 
// plaintext password, the stored salt, 
// and re-runs the hashing algorithm 
// (in this case, crypto.pbkdf2Sync 
// with 10,000 iterations and "sha512").
// This generates a new hash. If the password
// is correct, then both the hash and the new hash 
// must be the same
function validPassword(password, hash, salt) {
  let hashVerify = crypto
    .pbkdf2Sync(password, salt,
      NUM_INTERATIONS, HASH_LENGTH, "sha512")
    .toString("hex");
  return hash === hashVerify;
}

//Creates a random salt 
//and then use it for the password hash
function genPassword(password) {
  let salt = crypto.randomBytes(32).toString("hex");
  let genHash = crypto
    .pbkdf2Sync(password, salt,
      NUM_INTERATIONS, HASH_LENGTH, "sha512")
    .toString("hex");

  return {
    salt: salt,
    hash: genHash,
  };
}

export {validPassword, genPassword}