import React,{useState} from "react";
import "./Counter.css"

function Counter (){
    const [count,setCount] = useState(0);
    const[step,setStep]=useState(1);

    return(
        <div className="box">
    <div style={{textAllign:"center",marginTop:"50px"}}>
        <h1>Counter App</h1>
        <h2>{count}</h2>
    <div style={{marginBottom:"20px"}}>
        <label>Step:</label>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
          style={{ width: "60px", textAlign: "center" }}
        />
      </div>

        <button onClick={() => setCount(count+step)}>increment</button>
        <button onClick={() => setCount(count-step)}style={{marginLeft:"10px"}}>Decrement</button>
        <button onClick={() => setCount(0)} style={{marginLeft:"10px"}}>Reset</button>
    </div>
    </div>
    );
}
export default Counter;