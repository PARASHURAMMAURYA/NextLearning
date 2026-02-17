import React from 'react'
import Link from 'next/link';
import getUsers from '../../../services/getUsers';

async function userData() {
   const getUsersData = getUsers();
    const users = await getUsersData;
  return (
    <>
     <div>User List</div>
    {users.map((user)=>(
        <h2 key={user.id}>
            <Link href={`/users/${user.id}`}>{user.name}</Link>
        </h2>
    ))}
    </>
   
  )
}

export default userData