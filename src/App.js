import './App.css';
import React, {useState, useEffect} from 'react';

function Welcome(props){
  return <h1> Testing react by {props.name} </h1>
}
function ClickOnButton(){
  const [count, setCount] = useState(0);
  useEffect(()=>{document.title = `${count}`;})
  return(
    <div>
      <p>{count}</p>
      <button onClick={()=>{setCount(count + 1)}}>
        +
      </button>
      <button onClick={()=>{setCount(count - 1)}}>
        -
      </button>
      <button onClick={()=>{setCount(0)}}>
        Reset
      </button>
    </div>
  )
}


function App() {
  return (
    <div className="App">
      <header className="App-header">
        <Welcome name ='ikram'/>
        <ClickOnButton/>
      </header>
    </div>
  );
}

export default App;
