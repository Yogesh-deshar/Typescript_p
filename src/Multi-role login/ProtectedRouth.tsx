import type { PropsWithChildren } from "react"
import type { user } from "./auth"
import { useAuth } from "./AuthProviders";

type ProtectedRouthProps = PropsWithChildren &{
    allowroles? : user["role"][];
}

function ProtectedRouth({allowroles, children}: ProtectedRouthProps) {
    const {currentUser} = useAuth();
if (currentUser === undefined){
    return <div>Loading...</div>
}
if(currentUser === null || (allowroles && !allowroles.includes(currentUser.role))){
    return <div>Access Denied</div>
}

  return (
    <div>
        {children}
      
    </div>
  )
}

export default ProtectedRouth
