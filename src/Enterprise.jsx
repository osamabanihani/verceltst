
import { useLocation,useNavigate } from "react-router-dom"

const Enterprise = () => {
      const location = useLocation()
 const myname = location.state.username

 const navigate = useNavigate()

 function back(){
    navigate(-1)
 }
  return (
    <div>
        <h2>{myname}</h2>
      <h1>Enterprise</h1>
      <button onClick={back}>go back</button>

    </div>
  )
}

export default Enterprise