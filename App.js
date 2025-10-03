import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import UsersTable from "./UsersTable";
import CreateUsers from "./CreateUsers";
import EditUsers from "./EditUsers";
import ViewDetails from "./ViewDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersTable />}></Route>
        <Route path="/users/create" element={<CreateUsers />}></Route>
        <Route path="/users/edit/:userid" element={<EditUsers />}></Route>
        <Route path="/users/view/:userid" element={<ViewDetails />}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
