import React, { useEffect, useState } from 'react'
import "../src/App.css"

const App = () => {
  const [users, setUsers] = useState([])
  useEffect(() => {
    fetch("http://localhost:4000/users")
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])
  return (
    <div className='app'>
      <h1>Welcome to new Data</h1>
      <h3>{users.length}</h3>
      {
        users.map(user => (
          <h4 key={users.id}>{user.name}</h4>
          
        ))
      },
      {
        users.map(user => (
          <h4 key={users.id}>{user.phon}</h4>
        ))
      },
      {
        users.map(user => (
          <h4 key={users.id}>{user.gmail}</h4>
        ))
      }
    </div>
  )
}

export default App


// mongodb pass 
// coderhero
// Dezjzajv2ZdK79vo