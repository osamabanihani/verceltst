import { useNavigate } from "react-router-dom"

const Features = () => {
    const navigate = useNavigate()

    function nav() {
        navigate("/enterprise", {
            state: { username: "Osama" }
        })
    }

    return (
        <div>
            <h1>Features</h1>
            <button onClick={nav}>Pricing Page</button>
        </div>
    )
}

export default Features