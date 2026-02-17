 

async function getUsers() {
  const userdata =await fetch("https://jsonplaceholder.typicode.com/users");
  return userdata.json();
}

export default getUsers