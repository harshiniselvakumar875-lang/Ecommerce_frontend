import {useEffect,React,useState} from 'react'
import axios from 'axios'
import StudentList from './StudentList'
import Paper from '@mui/material/Paper'
import Button from '@mui/material/Button'

function App() {
  const[name,setName]=useState('')
  //     {
  //     id: 101,
  //     name: "Alex Smith",
  //     age: 21,
  //     skills: ["React", "JavaScript", "CSS"],
  //     address: { street: "123 Main St", city: "Tech City" }
  //   }
  // ])
  const[userName,setuserName]=useState('')
  const[email,setEmail]=useState('')
  const[address,setAddress]=useState('')
     useEffect(()=>{
      axios.get('https://jsonplaceholder.typicode.com/users')
      .then((res)=>{
        console.log(res.data);
      }) .catch((err)=>{
        console.log('error',err)
      })
     },[])
     const handleSubmit=(e)=>{
      e.preventDefault();
      const body={
        Name:name,
        UserName:userName,
        Email:email,
        Address:address
      }
      console.log(body);
     }
    
  return (
    <div>
      <center>
      <h1>Task </h1>
       <StudentList/>
       <Paper style={{border:'5px solid black', height:'250px',width:'400px',boxShadow:'10px 10px 10px 10px grey',margin:'20px',padding:'10px',borderRadius:'20px', justifyContent:'center',
          backgroundColor:'lightblue'
       }}>
      <form>
        <label>Name: </label>
        <input required type='text' value={name} onChange={(e)=>setName(e.target.value)}/><br/><br/>
        <label>UserName: </label>
        <input required type='text' value={userName} onChange={(e)=>setuserName(e.target.value)}/><br/><br/>
        <label>Email: </label>
        <input required type='text' value={email} onChange={(e)=>setEmail(e.target.value)}/><br/><br/>
        <label>Address: </label>
        <input  required type='text' value={address} onChange={(e)=>setAddress(e.target.value)}/><br/><br/>
        <Button variant='contained' type='submit' onClick={handleSubmit}>Submit</Button>
        </form>
        </Paper>
        </center>
    </div>
  )
}

export default App

// import { useEffect, useState } from "react";
// import axios from "axios";
// import Dashboard from "./Dashboard";
// import Paper from "@mui/material/Paper";
// import Rating from '@mui/material/Rating';
// import Stack from '@mui/material/Stack';
// import Box from '@mui/material/Box';
// import StarIcon from '@mui/icons-material/Star';

// function App() {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     axios
//       .get("https://fakestoreapi.com/products")
//       .then((response) => {
//         setProducts(response.data);
//       })
//       .catch((error) => {
//         console.log(error);
//       })
//       .finally(() => {
//         setLoading(false);
//       });
//   }, []);
//   console.log(products);


//   return (
//     <>
   
//     <Paper style={{border:'2px solid black',flexDdirection:'column',width:'100%' ,backgroundColor:'lavender',borderRadius:'20px'}}>
//     <center>
//     <Dashboard products={products} />
//     </center>
//     </Paper>
//     </>
//   );
// }

// export default App;






// import UserList from "./UserList";
// import axios from "axios";

// const API_URL = "https://jsonplaceholder.typicode.com/users";

// export async function getUsers() {
//   const response = await axios.get(API_URL);
//   return response.data;
// }

// function App() {
//   return (
//     <center>
//     <div >
//       <h1>User Directory</h1>
//       <UserList />
//     </div>
//     </center>
//   );
// }

// export default App;

// import EmployeePage from "./EmployeePage";
// import Paper from '@mui/material/Paper';
// import IconButton from '@mui/material/IconButton';
// import Badge from '@mui/material/Badge';
// import MailIcon from '@mui/icons-material/Mail';

// function App() {
//   const employee = {
//     name: "Priya",
//     role: "Frontend Developer",
//     salary: 30000,
//     skills: ["React", "JavaScript", "CSS"]
//   }

//   return (
//     <center><br/>
//    <IconButton aria-label="show 4 unread messages">
//   <Badge badgeContent={4} color="primary">
//     <MailIcon />
//   </Badge>
// </IconButton>
// <br/> <br/>
//   <div style={{marginLeft:'10px'}}>
   
//     <Paper style={{border:'2px solid black',width:'400px',height:'360px' ,backgroundColor:'lightblue',borderRadius:'20px', display:'flex',justifyContent:'center',boxShadow:"10px 10px 10px 10px grey"}}>
//   <EmployeePage employee={employee} />
//   </Paper>
 
//   </div>
//   </center>
//   );
// }

// export default App;


// import Parent from "./Parent";
// import Paper from '@mui/material/Paper';

// function App() {
//   const student = {
//     name: "Arun",
//     department: "MERN Stack"
//   };

//   return (
//   <div style={{marginLeft:'500px'}}>
//     <Paper style={{height:150,width:400,border:"2px solid black"}}>
//   <Parent student={student} />
//   </Paper>
//   </div>
//   );
// }

// export default App;

// import React, { useEffect } from 'react'
// import Counter from './Counter.js'
// import GetData from './GetData.js'
// import axios from 'axios'
// import Assessment from './Assessment.js'
// import Form from './Form.js'
// import Button from '@mui/material/Button';
// import Switch from '@mui/material/Switch';
// import TextField from '@mui/material/TextField';
// import Paper from '@mui/material/Paper';
// import LockIcon from '@mui/icons-material/Lock';
// import Typography from '@mui/material/Typography'


// function App() {
//   return (
//     <div style={{marginLeft:'500px'}}>
//       <Paper style={{border:'2px solid black', width:'200px',height:'350px',padding:'20px'}}>
//       <h1>Login Page</h1>
//       <LockIcon sx={{color:'black',fontSize:40}}></LockIcon>
//       <Typography>Welcome Back !!!</Typography>
//       <TextField required  variant="outlined"  label="UserName"  type="Name" onChange={(e)=>console.log(e.target.value)}/><br/><br />
//       <TextField required variant="outlined" label ="Password" type="Password" onChange={(e)=>console.log(e)}/><br/><br/>
//       <Button variant={'contained'}>Sign Up</Button>
// </Paper>
//     </div>
//   )
// }

// export default App

// const label = { slotProps: { input: { 'aria-label': 'Switch demo' } } };
// function App(){
//   return(
// <>
//        <h1>Material UI</h1>
//       <TextField id="outlined-basic" label="Outlined" variant="outlined" /><br/>
//       <TextField id="filled-basic" label="Filled" variant="filled" /><br/>
//       <TextField id="standard-basic" label="Standard" variant="standard" /><br/>
//        <Switch {...label} defaultChecked /><br/>
// <Button variant="contained">Hello world</Button><br/>
// <div style={{ border:'2px solid black',borderRadius:'12px',gap:'30%'}}>
//   <h1>Login Page</h1>
//    <TextField
//           required
//           id="standard-required"
//           label="Name"
//           variant="standard"
//           helperText="Name is required"
//         />
//         <br/>
//   <TextField
//   required
//           id="standard-password-input"
//           label="Password"
//           type="password"
//           autoComplete="current-password"
//           variant="standard"
//           helperText="Password is required"
//         />

// </div>
// </>
//   )
// }
// export default App


// function App() {
//   // useEffect(()=>{
//   //   axios.get("http://localhost:4000/weather")
//   //   .then((res)=>console.log(res.data))
//   // },[])
//   return (
//     <div>
//         {/* <Counter/> */}
// {/* <GetData/> */}
// {/* <Form/> */}
// {/* <Assessment/> */}
//     </div>
//   )
// }

// export default App
// import React from "react";
// import {Routes,Route,Navigate,Link } from "react-router";
// import Login from "./Login.js";
// import Product from './Product.js';
// import Home from './Home.js';
// import Contact from './Contact.js';


// function App() {
//   return (
//     <div>
//       <Link to='/home'>Home</Link><br/>
//       <Link to='/contact'>Contact</Link><br/>
//       <Link to='/accordian'>Accordian</Link><br/>
    
//       <Routes>
//         <Route path='/home' element={<Home/>}/>
//         <Route path="/admission" element={<Login />} />
//         <Route path="/product" element={<Product/>}/>
//        </Routes>
      
//     </div>
//   )
// }

// export default App








// // // import logo from './logo.svg';
// // // // import './App.css';
// // // import axios from 'axios';
// // // import { useState } from "react";
// // // import images from './asset/pres.webp'

// // // import Header from './Header'
// // // import ArrowFunction from './ArrowFunction';
// // // import ObjectExample from './ObjectExample'
// // // import Project from './Project'
// // // import Accordion from './Accordion';
// // // import ModalBox from './ModalBox';
// // // import ObjectDemo from './ObjectDemo';
// // // import ErrorHandling from './ErrorHandling';
// // import { Routes,Route,Link } from 'react-router';
// // import Home from './Home';
// // import Product from './Product';
// // function App() {
// //   const productObj = [{
// //     name: "Adidas",
// //     price: "3000",
// //     strikePrice: "5000",

// //   },
// //   {
// //     name: "Puma",
// //     price: "2500",
// //     strikePrice: "3500",

// //   },
// //   {
// //     name: "Nike",
// //     price: "4000",
// //     strikePrice: "6000",

// //   }]
// //   const productSOCK = [{
// //     name: "Cotton SOCKS",
// //     price: "3000",
// //     strikePrice: "5000",

// //   },
// //   {
// //     name: "LINEN",
// //     price: "2500",
// //     strikePrice: "3500",

// //   },
// //   {
// //     name: "VELVET",
// //     price: "4000",
// //     strikePrice: "6000",

// //   }]
// //   return (
// //     <div className="App">

// //       {/* <Header />x */}
// //       {/* <ArrowFunction /> */}
// //       {/* <ObjectExample /> */}
// //       {/* <Project />  */}
// //       {/* <Accordion /> */}
// //       {/* <ModalBox/> */}
// //       {/* <ObjectDemo /> */}
// //       {/* <ErrorHandling data={obj} /> */}
// //       {/* <Product productObj={productObj} />
// //       <Product productObj={productSOCK} /> */}

// // <Routes>
// //   <Route path='/' element={<Home/>}/>
// //        <Route path='/product' element={<Product productObj={productObj}/>}/>
// //        <Route path='/productsock' element={<Product productObj={productSOCK}/>}/>
       

// // </Routes>
// // <Link to='/'>Home</Link>
// // <Link to='/product'>productObj</Link>
// // <Link to='/product'>productSOCK</Link>
// // <Home/>



// //     </div>
// //   );
// // }

// // export default App;





// // // //import logo from './logo.svg';
// // // import './App.css';
// // // import Header from'./Header'
// // // import ObjectExample from './ObjectExample';
// // // // import Project from './Project'
// // // import Taskmanager from './Taskmanager'
// // // import Task from'./Task';
// // // import Accordion from'./Accordion';
// // // import ModalBox from './ModalBox';
// // // import Object from './Object'
// // // import Student from './Student';
// // // import Product from './Product';


// // // function App() {
  
// // //   return (
// // //     <div className="App">
// // //      <Product/>
      
// // //     </div>
// // //   );
// // // }

// // // export default App;





// //       {/* <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header> */}
      
