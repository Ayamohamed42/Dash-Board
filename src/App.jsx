import React, { useEffect, useState } from "react";
import "./APP.css";
import axios from "axios";
import UserCard from "./assets/components/UserCard";
import Header from "./assets/components/Header";
import Footer from "./assets/components/footer";

function APP() {
  const [Users, setUsers] = useState([]);
  const [Search, setSearch] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      // .catch((error) => console.error(error));
  } , []);

const handelDelate = (id) =>{
  setUsers(Users.filter(prev => prev.id !==id))
}

  const filterUsers = Users.filter((user) =>
    user.name.toLowerCase().includes(Search.toLowerCase())
  );

  return (
    <>
      <div className="div1">
        <Header />

        {/* Search Input */}
        <div className="flex justify-center mt-[3%]">
          <input
            className="focus:scale-[1.02] bg-white text-[#6F4E37] border border-[#6F4E37] rounded-full px-6 py-3 w-full max-w-[500px] text-base shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-300 transition-all duration-300 placeholder:text-[#6F4E37]/60"
            type="text"
            placeholder="Search..."
            value={Search}
            onInput={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* User Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
          {filterUsers.length > 0 ? (
            filterUsers.map((post) => (
              <UserCard
               id={post.id}
                key={post.id}
                name={post.name}
                email={post.email}
                avatar={`https://i.pravatar.cc/150?img=${post.id}`}
                onDelete={handelDelate}
              />
            ))
          ) : (
            <p className="text-center mt-6 text-gray-500">No Results</p>
          )}
        </div>
      </div>
          <Footer/>
    </>

  );
};

export default APP;
