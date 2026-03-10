
import { useState } from 'react'
import './App.css'
import Nav from './Nav'

function App() {
  
const[val,setVal]=useState("");

  // return (
//     <>
//     <div>
//       <h1>Getting input value</h1>

//       <input type="text" value={val} placeholder='Enter the name' onChange={(event)=>setVal(event.target.value)}/>

//       <h1>{val}</h1>
//     </div>
//     </> 
//   )

const person =[
  {
    name:"anil",
    age:29,
    email:"anil@gmail.com",
    id:1
  },

  {
    name:"chandra",
    age:26,
    email:"chandra@gmail.com",
    id:2
  },

  {
    name:"Raji",
    age:23,
    email:"raji@gmail.com",
    id:3
  }

]

return(
<>
<div>
  <h1>Loop in jsx with map function</h1>

  <table border={2} cellSpacing={10} cellPadding={2}>

    <thread>
      <tr>
      <td>Id</td>
      <td>name</td>
      <td>age</td>
      <td>email</td>
      </tr>
    </thread>

    <body>
      {
        personalbar.map((user)=>(
          <tr>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.age}</td>
            <td>{user.email}</td>
          </tr>
        ))
      }
    </body>
  </table>
</div>
</> 
)
}
export default App
