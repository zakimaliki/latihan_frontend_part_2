import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "../../pages/home"
import About from "../../pages/about"
import Dashboard from "../../pages/dashboard"
import Detail from "../../pages/detail"
import PageNotFound from "../../pages/404"
import { AuthProvider } from "../../context/AuthContext"
import Login from "../../pages/Login"
import Register from "../../pages/Register"
import { PrivateRoute } from "../../components/PrivateRoute"

const Router = () => {
  return (
    <BrowserRouter>
        <AuthProvider>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/about" element={<About/>}/>
                <Route path="/dashboard" element={
                    <PrivateRoute>
                        <Dashboard/>
                    </PrivateRoute>
                    }/>
                <Route path="/login" element={<Login/>}/>
                <Route path="/register" element={<Register/>}/>
                <Route path="/dashboard/:id" element={<Detail/>}/>
                <Route path="*" element={<PageNotFound/>}/>
            </Routes>
        </AuthProvider>
    </BrowserRouter>
  )
}

export default Router