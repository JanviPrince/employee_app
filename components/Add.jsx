import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

function Add() {
  const navigate = useNavigate();
  const location = useLocation();
  console.log(location.state);
  const [data, setData] = useState({
    Name: "",
    Age: "",
    Address: "",
    Salary: "",
  });

  const changeHandler = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3000/employee/", data);
      setData({ Name: "", Age: "", Address: "", Salary: "" });
      navigate("/view");
    } catch (error) {
      console.error("Unable to add employee:", error);
      alert("Unable to add employee. Check that the backend API is running.");
    }
  };

  
      return (
    <div className='text-center'>
        <h1 className="text-inherit">Add Employees</h1>
        <div className="m-4 p-2 flex items-center justify-center bg-cyan-100">
        <form
          onSubmit={submitHandler}
          className="bg-white p-6 rounded-lg shadow-lg w-96"
          >
          <h1 className="text-2xl font-bold mb-6 text-center">
            Employee Form
          </h1>
 
          <input
          type="text"
          name="Name"
          placeholder="Enter Name"
          value={data.Name}
          onChange={changeHandler}
          className="w-full border p-2 rounded mb-4"
          />
 
          <input
          type="number"
          name="Age"
          placeholder="Enter Age"
          value={data.Age}
          onChange={changeHandler}
          className="w-full border p-2 rounded mb-4"
          />
 
          <input
          type="text"
          name="Address"
          placeholder="Enter Address"
          value={data.Address}
          onChange={changeHandler}
          className="w-full border p-2 rounded mb-4"
          />
 
          <input
          type="number"
          name="Salary"
          placeholder="Enter Salary"
          value={data.Salary}
          onChange={changeHandler}
          className="w-full border p-2 rounded mb-4"
          />
            <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
          >
          Add Employee
          </button>
        </form>
      </div>
    </div>
  )
}
 
  

export default Add;