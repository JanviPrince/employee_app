import { useEffect, useState } from "react";
import EmployeeCard from "./EmployeeCard";
import axios from "axios";

const View = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchEmployees = async () => {
      try {
        const response = await axios.get("http://localhost:3000/employee");
        const employeeList = response.data?.data;

        if (!Array.isArray(employeeList)) {
          throw new TypeError("The employee API did not return an array.");
        }

        if (active) {
          setEmployees(employeeList);
        }
      } catch (requestError) {
        console.error("Unable to load employees:", requestError);
        if (active) {
          setError("Unable to load employees. Check the backend API.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchEmployees();

    return () => {
      active = false;
    };
  }, []);

  return (
    <main>
      <h1 className="text-center">Employee Details</h1>
      {loading && <p className="text-center">Loading employees...</p>}
      {error && <p role="alert" className="text-center text-red-600">{error}</p>}
      {!loading && !error && employees.length === 0 && (
        <p className="text-center">No employees found.</p>
      )}
      <div className="m-4 flex flex-wrap items-center justify-center bg-amber-50 p-4">
        {employees.map((employee) => (
          <EmployeeCard key={employee._id} employee={employee} />
        ))}
      </div>
    </main>
  );
};

export default View