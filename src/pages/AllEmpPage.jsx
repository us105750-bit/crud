import React, { useEffect, useState } from "react";
import { api } from "../axios/axiosinstance";
import Navbar from "../components/Navbar";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";

const AllEmpPage = () => {
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  async function getAllEmployees() {
    try {
      setIsLoading(true);
      const res = await api.get("/employees");
      setEmployees(res.data);
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getAllEmployees();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="max-w-4xl mx-auto p-6">
        <header className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-800">All Employees</h1>
          <p className="text-gray-600">Total Emp : {employees.length}</p>
        </header>

        {isLoading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : (
          <div className="space-y-4">
            {employees.map((emp) => (
              <div
                key={emp.empId}
                className="bg-white border border-gray-200 p-4 rounded-lg shadow-sm"
              >
                <h2 className="text-xl font-medium">Username: {emp.username}</h2>
                <p>Email: {emp.email}</p>
                <p>Designation: {emp.designation}</p>
                <p>Age: {emp.age}</p>
                <p>Date of Joining: {emp.dateOfJoining}</p>

                <div className="mt-3 flex gap-3">
                  <Link to={`/edit-emp/${emp.id}`}>
                  <button  className="px-4 py-1 bg-yellow-500 text-white rounded-md hover:bg-yellow-600">
                    Edit
                  </button>
                  </Link>
                  <button className="px-4 py-1 bg-red-500 text-white rounded-md hover:bg-red-600">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default AllEmpPage;
