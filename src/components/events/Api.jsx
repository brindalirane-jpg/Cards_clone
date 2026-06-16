import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const Api = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/users");
        setData(response.data);
      } catch (error) {
        console.log("something went wrong", error);
      }
    };
    getUsers();
  }, []);

  return (
    <div className="p-6 ">
      <h1 className="text-black text-4xl font-bold mb-8 text-center">GET USERS DATA!!</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {data.map((item) => (
          <div key={item.id} className="border-3 border-black-400 p-9 bg-cyan-300 text-center">
          
          <p className="text-3xl">👤Profile Icon</p><br/>

            <div className="text-center w-full space-y-4 text-lg">
              <p className=" text-amber-950" >Username:{item.username}</p>
              <p className=" text-amber-950"> Email: {item.email}</p>
              <p className=" text-blue-950">Website:{item.website}</p>
              <p className=" text-indigo-900">Address: {item.address.city}</p>
              <p className=" text-fuchsia-950">Zipcode: {item.address.zipcode}</p>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Api;