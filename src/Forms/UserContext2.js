import { useContext } from "react";
import { AddressContext, UserContext } from "../App"

export const UserContext2=()=>{
    const user=useContext(UserContext);
    const add=useContext(AddressContext);
    return(
        <>
        
        <h1> UserContext2 {user} & {add}</h1>
        </>
    )

}