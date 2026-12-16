import argon2  from "argon2"

    const HashPassword = async (password) => {
    // 1. Salt memebuat salt
    // const salt = randomBytes(16);
    // 2. Hash password
    const passHash = await argon2.hash(password,{
        type : argon2.argon2id,
        memoryCost:19456,
        timeCost: 2,
        parallelism : 1
    })
    console.log("hasil Pass :", passHash);
    
    return passHash
}

// const passDB = await HashPassword("123");

const verifyPassword = async  (passDB, passInput) =>{
        const isMatch = await argon2.verify(
            passDB,
            passInput
        )

        if (isMatch) {
            console.log("Password benar");
        }else{
             console.log("Password salah");
        }
        return isMatch
    }    


// verifyPassword(passDB, "123e");

export default {HashPassword, verifyPassword}; 



