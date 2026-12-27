const TOKEN_KEY = 'access_token';
export const simpanToken = (token) => localStorage.setItem(TOKEN_KEY, token);
    // document.cookie = `${TOKEN_KEY}=${encodeURIComponent(token)}; Path=/; Max-Age=3600; SameSite=Lax; Secure`;
export const ambilToken = () => localStorage.getItem(TOKEN_KEY)
export const hapusToken = () => localStorage.removeItem(TOKEN_KEY)


export const tampilkanLogin = () => {
    document.getElementById('halamanLogin').hidden = false;
    document.getElementById('halamanApp').hidden = true;
}

export const tampilkanAplikasi = () => {
    document.getElementById('halamanLogin').hidden = true;
    document.getElementById('halamanApp').hidden= false;
}

//======================= pembuatan fetchAuth
export const fetchAuth = async (url, opsi={}) =>{
    
        const token = ambilToken();
        console.log('token', token);
        
        // Gabung konfigurasi fetch
        const config = {
            ...opsi,
            headers : {
                ...opsi.headers,
                ...(token && {
                    Authorization : `Bearer ${token}`
                })
            }
        };
        
        const response = await fetch(url, config)
        // console.log(response);
        
        // Jika token tidak valid atau expired
        if (response.status === 401){
            hapusToken()
            tampilkanLogin()
        }
        return response
}
