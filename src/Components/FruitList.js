export const FruitList=()=>{
    const fruits=["Apple,Banana,Mango"];
    return(
        <>
        <ul>
            {fruits.map((fruit)=>(
                <li>{fruit}</li>
            ))}
        </ul>
        </>
    )
}
export const UserList=()=>{
    const users=[
        {id:1,name:"Jyoti",address:"pune"},
        {id:2,name:"abc",address:"goa"},
        {id:3,name:"xyz",address:"mumbai"},
    ]
    return(
        <>
        {users.map((user)=>(
            <ul key={user.id}>
                <li>{user.id}</li>
                <li>{user.name}</li>
                <li>{user.address}</li>
            </ul>
        ))}
        </>
    )
}