import { useForm } from "react-hook-form";
import './App.css';
import TableComponent from "./components/tableComponent";
import { useState } from "react";

const App = () => {
 const { register, handleSubmit, reset } = useForm();
 const [users, setUsers] = useState([]);
 const onSubmit = (data) => {
  setUsers((prev)=> [...prev, data]);
  reset();
 };


  return (
    <>
    <form onSubmit={handleSubmit(onSubmit)}>
     <label>firstName :</label>
     <input {...register("firstName")} />
     <label>lastName :</label>
     <input {...register("lastName")} />
     <button type="submit" className="submitbtn">
       submit
     </button>
    </form>

    <TableComponent users={users}/>
    </>
  )


}

export default App
