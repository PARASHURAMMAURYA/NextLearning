import React from 'react'
import getUsers from '../../../../services/getUsers'
 

async function page(props) {
   
    
  const getUserList = getUsers();
  const users = await getUserList;
   console.log(props.params.userId);
//   const CurrentId = props.params.userId;
//   const userData = users[CurrentId-1];
  console.log(users);
  
  return (
    <>
     <div>User List</div>
     {/* <h4>Id: {userData.id}</h4>
     <h4>Name:{userData.name}</h4>
     <h4>Website:{userData.website}</h4> */}
      
    </>
   
  )
}

export default page;

export async function generateStaticParams(){
     const getuserList = getUsers();
  const users = await getuserList;
  return users.map((user)=>({
      userId:user.id.toString()
  }))
}