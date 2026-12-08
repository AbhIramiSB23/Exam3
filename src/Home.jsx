
import React, { useEffect, useState } from "react";
import {
  addUser,
  getUser,
  updateUser,
  deleteUser,
} from "./services/Allapi";

const Home = () => {
  const [data, setData] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  const [formData, setFormData] = useState({
    id: "",
    email: "",
    firstName: "",
    lastName: "",
  });

  const getData = async () => {
    try {
      let response = await getUser();
      setData(response.data.users || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (selectedId !== null) {
        let response = await updateUser(selectedId, formData);

        setData(
          data.map((user) =>
            user.id === selectedId
              ? { ...user, ...formData }
              : user
          )
        );

      } else {
        let response = await addUser(formData);

        setData([...data, response.data]);
      }

      setFormData({
        id: "",
        email: "",
        firstName: "",
        lastName: "",
      });

      setSelectedId(null);

    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (user) => {
    setFormData({
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
    });

    setSelectedId(user.id);
  };

  const handleDelete = async (id) => {
    try {
      await deleteUser(id);

      setData(data.filter((user) => user.id !== id));

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5">

      <div className="flex justify-center">

        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-md">

          <h2 className="text-2xl font-bold text-center mb-2">
            User Management
          </h2>

          <p className="text-gray-500 text-center mb-8">
            Enter your details
          </p>

          <form onSubmit={handleSubmit}>

            <div className="flex flex-col gap-5">

              <input
                name="id"
                onChange={handleChange}
                value={formData.id}
                type="text"
                placeholder="Enter your ID"
                className="border border-gray-300 rounded-lg p-3"
                required
              />

              <input
                name="email"
                onChange={handleChange}
                value={formData.email}
                type="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg p-3"
                required
              />

              <input
                name="firstName"
                onChange={handleChange}
                value={formData.firstName}
                type="text"
                placeholder="Enter your first name"
                className="border border-gray-300 rounded-lg p-3"
                required
              />

              <input
                name="lastName"
                onChange={handleChange}
                value={formData.lastName}
                type="text"
                placeholder="Enter your last name"
                className="border border-gray-300 rounded-lg p-3"
                required
              />

              <button
                type="submit"
                className="bg-purple-600 text-white font-semibold p-3 rounded-lg"
              >
                {selectedId !== null ? "Update User" : "Add User"}
              </button>

            </div>

          </form>

        </div>

      </div>

      <div className="max-w-5xl mx-auto mt-10">

        <h2 className="text-2xl font-bold text-center mb-5">
          User Details
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          {data.map((user) => (

            <div
              key={user.id}
              className="bg-white p-5 rounded-xl shadow-md"
            >

              <h3 className="text-xl font-bold">
                {user.firstName} {user.lastName}
              </h3>

              <p className="text-gray-600 mt-2">
                ID: {user.id}
              </p>

              <p className="text-gray-600">
                Email: {user.email}
              </p>

              <div className="flex gap-3 mt-5">

                <button
                  type="button"
                  onClick={() => handleEdit(user)}
                  className="bg-green-600 text-white px-5 py-2 rounded-lg"
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(user.id)}
                  className="bg-red-500 text-white px-5 py-2 rounded-lg"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
};

export default Home;
