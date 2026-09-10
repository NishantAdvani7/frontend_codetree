export class UserVerification{
     #token

     constructor(setUserToken=null){
      this.#token=setUserToken;
     }

     setToken(){

        
      document.cookie = `sessionId=${this.#token}; max-age=86400; path=/`;
     }

     async verifyToken(){
        let token = document.cookie;

        token=token.split("=")[1];

        if(!token){
         return false
        }

        try{
               let verify=await fetch("https://backend-codetree.onrender.com/verify-token",{
               method:"post",
               headers:{
                  Authorization: `Bearer ${token}`
               }
            })

            let res=await verify.json();

            if(!verify.ok){
               let err=new Error(res.message);
               err.status=verify.status;
               throw err;

            }

            if(res.valid){
               return true
            }
        }catch(er){
         if(er.status==401){
            alert(er.message)
         }
        }
        
     }
}
