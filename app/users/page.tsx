interface User {
  id: number
  name: string
}

const UsersPage = async () => {
  const res = await fetch(
    'https://jsonplaceholder.typicode.com/users',
    {
      cache: 'no-store'
    }
  )

  if (!res.ok) {
    throw new Error('Failed to fetch users')
  }

  const users: User[] = await res.json()

  return (
    <div>
      <h1>Users Page</h1>
      <p>{new Date().toLocaleTimeString()}</p>

      {users.map((user) => (
        <div key={user.id}>{user.name}</div>
      ))}
    </div>
  )
}

export default UsersPage
