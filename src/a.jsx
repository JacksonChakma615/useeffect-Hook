 import { useEffect, useState } from "react";
import "./App.css";
import Singgeluserdata from "./Singgeluserdata";

function App() {
  const [allData, setAlldeta] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setAlldeta(data));
  }, []);

  return (
    <div>
      <h1>data :{allData.length} </h1>
      {allData.map((singleData) => (
        <Singgeluserdata data={singleData}></Singgeluserdata>
      ))}
    </div>
  );
}

export default App;
