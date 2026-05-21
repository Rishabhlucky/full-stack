
"use client"
import { useRouter } from "next/router";

const Dashboard =()=>{
    const router = useRouter();
let user = localStorage.getItem("user");
if(!user){
  useRouter.push("/auth");
  return false  
}
user =JSON.parse(user)

    return (
        <div>
           <h2>Welcome {user.name}to dashboard </h2>
        </div>
    )
}

export default Dashboard;