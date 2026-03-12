
import { useEffect, useState } from "react";
import "./App.css";
import Singgeluserdata from "./Singgeluserdata";

const App = () => {

const [Data ,setData] = useState([])
 
  useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res=>res.json())
    .then(data=>setData(data))
  },[])

  return <div>

    <h1>data :{Data.length}</h1>
     {
      Data.map(singledata=><Singgeluserdata key={singledata.id} singledata={singledata}>

      </Singgeluserdata>)
     }
  </div>;
};

export default App;
