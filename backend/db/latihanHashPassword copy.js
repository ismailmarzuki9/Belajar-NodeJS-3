import { argon2d } from "argon2";
import { scryptSync, randomBytes, timingSafeEqual } from "node:crypto";
import crypto from "crypto";

let Password = "Abcde123"

hashPassword(Password);

function hashPassword(password) {
  // 1. buat salt: randomBytes(16), ubah ke hex
//   const salt = argon2.hash(password);
//   console.log(salt)
  const salt = crypto.randomBytes(16);
  console.log(salt); // Contoh: <Buffer 4a 8f 1c ...>
  console.log(salt.toString('hex')); // Jika ingin melihat dalam bentuk string hex (32 karakter)
  // 2. hitung hash: scryptSync(password, salt, 64), ubah ke hex
  
  // 3. kembalikan string "salt:hash"
}

function verifyPassword(password, tersimpan) {
  // 1. pecah tersimpan di ":" jadi salt dan hash
  // 2. hitung scryptSync(password, salt, 64) dengan salt itu
  // 3. bandingkan dengan Buffer.from(hash, 'hex') pakai timingSafeEqual
  // 4. kembalikan true / false
}