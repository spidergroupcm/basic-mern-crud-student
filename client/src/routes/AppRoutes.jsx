import { Routes, Route } from "react-router-dom";
import UpdateUser from "../pages/UpdateUser";
import CreatNewUser from "../pages/CreatNewUser";
import HomeWithAxiox from "../components/HomeWithAxiox";
import CreateUserWithAxios from "../pages/CreateUserWithAxios";
import UpdateUserWithAxios from "../pages/UpdateUserWithAxios";

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/" element={<HomeWithAxiox/>} />
      <Route path="/create-user" element={<CreateUserWithAxios/>}/> 
      <Route path="/update/:id" element={<UpdateUserWithAxios/>} />
    </Routes>
  );
};

export default AppRoutes;