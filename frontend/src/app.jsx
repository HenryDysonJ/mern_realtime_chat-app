import ChatScreen from "./screens/chatScreen";
import Login from "./screens/login";
import Register from "./screens/register";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

const App = () => {
    return (
        <>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<ChatScreen />} />
                </Routes>
            </Router>
        </>
    )
}

export default App;