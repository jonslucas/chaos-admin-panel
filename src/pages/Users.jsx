import { useState } from 'react'
import DataTable from '../components/DataTable'
import { getUsers, deleteUser } from '../utils/api'

export default function Users() {
  const [users, setUsers] = useState(getUsers())
  
  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
  ]
  
  const handleDelete = (id) => {
    deleteUser(id)
    setUsers(users.filter(u => u.id !== id))
  }
  
  return (
    <div>
      <h1>Users</h1>
      <div className="card">
        <DataTable columns={columns} data={users} />
      </div>
    </div>
  )
}
