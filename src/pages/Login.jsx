
import { useNavigate } from "react-router-dom";
export default function Login(){
  const nav = useNavigate();
  return (
    <div style={{padding:20}}>
      <h2>Login</h2>
      <button onClick={()=>{localStorage.setItem("auth","1"); nav("/dashboard")}}>
        Login
      </button>
    </div>
  )
}
