import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

const cekString = (nama_user, password) =>{
    try{
        console.log("nama", nama_user, password);
        
        if ( typeof nama_user !== 'string' || typeof password !== 'string') {
            return {
                valid :false,
                message :'nama_user dan password harus berupa string'
            }           
        } else {
            return {
                valid : true,
                data : {
                    nama_user : nama_user.trim(),
                    password
                }
            }
        }

    }catch(err){
        console.log(err);
        
    }
}

const JWT_genToken = (uuid, role)=>{
    const payload = {
        uuid: uuid,
        role: role
    };
    
    const secret = process.env.JWT_SECRET;
    
    const options = {
        expiresIn: '1h'
    };
    
    const token = jwt.sign(
        payload,
        secret,
        options
    );
    return token;
}


export default {cekString, JWT_genToken}