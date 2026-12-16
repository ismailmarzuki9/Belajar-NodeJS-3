import { scryptSync, randomBytes, timingSafeEqual } from "node:crypto";

let Password = "Abcde123"

hashPassword(Password);

function hashPassword(password) {
  // 1. buat salt: randomBytes(16), ubah ke hex
  const salt = randomBytes(16);
  console.log("Salt Buff =>",salt); // Contoh: <Buffer 4a 8f 1c ...>
// console.log(salt.toString('hex')); // Jika ingin melihat dalam bentuk string hex (32 karakter)
  
// 2. hitung hash: scryptSync(password, salt, 64), ubah ke hex
  const Hitung_hash = scryptSync(password, salt, 64);
  const Bentuk_hex = Hitung_hash.toString('hex');
  console.log("Hash dan salt =>",Bentuk_hex);
  
  // 3. Gabung string "salt:hash"
  const Gabung = salt.toString('hex') + ":" +Bentuk_hex
  verifyPassword(password, Gabung) ;
  return Gabung
}

function verifyPassword(password, tersimpan) {
  // 1. pecah tersimpan di ":" jadi salt dan hash
  const [saltDB , passDB] = tersimpan.split(":")
  console.log("Hasil Pecah SaltDB =>", saltDB);
  console.log("Hasil Pecah pass DB=>", passDB);

  // 2. Kembalikan salt menjadi Buffer
  const saltBuffer = Buffer.from(saltDB, "hex");
   console.log("-------");
   console.log("saltBuffer salt => ", saltBuffer);
   
  // 3. hash ulang password yang di input user saat login input scryptSync(password, salt, 64) dengan salt itu
  const hashPassword = scryptSync(password, saltBuffer, 64);
  console.log("hash_ulang_password =>",hashPassword.toString("hex"));
  
  // 4. Kembalikan hash password database menjadi Buffer
  const hashBuffer = Buffer.from(passDB, "hex");
  console.log("password dari db yang di hex => ", hashBuffer);
  
  // 5. bandingkan dengan Buffer.from(hash, 'hex') pakai timingSafeEqual
  const bandingkan = timingSafeEqual(
    hashPassword,
    hashBuffer
  )

  console.log("hasil bandingkan ::", bandingkan);
  
  // 6. kembalikan true / false
  if (bandingkan) {
    console.log("berhasil");
  } else {
    console.log("Gagal ");
    
  }

}