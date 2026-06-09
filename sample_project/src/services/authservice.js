import api from "./Api"

const authservice ={
    login:async(name,pass)=>{
        try{
            const response = await api.post('/login',{name,pass})
            return response.data

        }
        catch(err){
            console.log(err);
            return err
            
            
        }
    },

    signup: async(name, dob, phone, email, username, password) => {
    try {
        const response = await api.post('/signup', {name,dob,phone,email,username,password});
        return response.data;
    }
    catch(err){
        console.log(err);
        return err;
    }
}
}
export default authservice;