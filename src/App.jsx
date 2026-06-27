// import React from 'react'
import Card from "./components/card/Card";
import "./App.css";
import { useEffect, useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsloading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUserData() {
      try {
        setIsloading(true);

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok){
            throw new Error("Failed to fetch");
        }

        const users = await response.json();

        setUsers(users);
      } catch (error) {

        setError("Failed to fetch users.");
        console.log(error);
      } finally {
        setIsloading(false);
      }
    }
    fetchUserData();
  }, []);

  if (error) return <p className="error">{error}</p>

  if (isLoading) return <p className="dataLoader">Loading.......</p>;

  return (
    <>
      <h1>UserList</h1>

      <div className="containerMain">
        {users.map((user) => (
          <Card key={user.id} user={user} />
        ))}
      </div>
    </>
  );
};

export default App;
