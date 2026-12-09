import axios from 'axios'
import { useNavigate } from 'react-router-dom';
 
const EmployeeCard = ({employee}) => {
    var navigate =useNavigate();
 
    const deleteEmployee = (id)=>{
        console.log(id);
        axios.delete(`http://localhost:3000/employee/delete/${id}`).then(()=>{
            console.log("Employee Deleted Successfully")
            window.location.reload();
        }).catch((e)=>{
            console.log(e);
        })
    }
    const updateEmployee = (val)=>{
        navigate("/add",{state:val});


    }

 
  return (
    <div className="bg-neutral-primary-soft block max-w-sm p-6 border border-default rounded-base shadow-xs hover:bg-neutral-secondary-medium flex:col align-middle m-4 text-center">
    <h5 className="mb-3 text-2xl font-semibold tracking-tight text-heading leading-8">{employee.Name}</h5>
    <p className="text-body">{employee.Age}</p>
    <p>{employee.Address}</p>
    <p>{employee.Salary}</p>
    <button onClick={()=>{deleteEmployee(employee._id)}} className='bg-red-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-4'>Delete</button>
        <button onClick={()=>{updateEmployee(employee)}} className='bg-red-500 text-white px-4 py-2 rounded hover:bg-blue-600 m-4'>Update</button>

</div>
  )
}
 
export default EmployeeCard