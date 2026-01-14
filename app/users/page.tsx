import React from 'react'
interface User {
    id: number;
    name: string;
}
const Userspage = async() => {
    const res =await fetch('http://jsonplaceholder.typicode.com/users')
    const users: User[] = await res.json()
  return (
    <div>
        {users.map(user => (
            <div key={user.id}>{user.name}</div>
        ))}
    </div>
  )
}

export default Userspage