import React, { useState } from "react";
import UserCard from "./UserCard";
import "./App.css";
import luffy from "./assets/luffyg.jpg";
import zoro from "./assets/zorog.jpeg";
import nami from "./assets/namig.jpeg";
import usopp from "./assets/ussopg.jpeg";
import sanji from "./assets/sanjig.jpeg";
import chopper from "./assets/chopperg.jpeg";
import franky from "./assets/frankyg.jpeg";
import brook from "./assets/brook.jpeg";
import jinbe from "./assets/jinbeg.jpeg";
import robin from "./assets/nicog.jpeg";

function App() {
  const users = [
    {
      id: 1,
      name: "Monkey D. Luffy",
      username: "luffy",
      bio: "Captain of the Straw Hats",
      followers: 100,
      following: 80,
      avatar_url: luffy,
      repos: [{ id: 1, name: "Gomu Gomu Projects", url: "#" }],
    },
    {
      id: 2,
      name: "Roronoa Zoro",
      username: "zoro",
      bio: "Swordsman",
      followers: 90,
      following: 60,
      avatar_url: zoro,
      repos: [{ id: 1, name: "Santoryu Repo", url: "#" }],
    },
    {
      id: 3,
      name: "Nami",
      username: "nami",
      bio: "Navigator",
      followers: 80,
      following: 50,
      avatar_url: nami,
      repos: [{ id: 1, name: "Map Projects", url: "#" }],
    },
    {
      id: 4,
      name: "Usopp",
      username: "usopp",
      bio: "Sniper",
      followers: 70,
      following: 40,
      avatar_url: usopp,
      repos: [{ id: 1, name: "Shooter Repo", url: "#" }],
    },
    {
      id: 5,
      name: "Sanji",
      username: "sanji",
      bio: "Cook",
      followers: 110,
      following: 70,
      avatar_url: sanji,
      repos: [{ id: 1, name: "Kitchen Repo", url: "#" }],
    },
    {
      id: 6,
      name: "Tony Tony Chopper",
      username: "chopper",
      bio: "Doctor",
      followers: 60,
      following: 50,
      avatar_url: chopper,
      repos: [{ id: 1, name: "Medical Repo", url: "#" }],
    },
    {
      id: 7,
      name: "Nico Robin",
      username: "robin",
      bio: "Archaeologist",
      followers: 85,
      following: 65,
      avatar_url: robin,
      repos: [{ id: 1, name: "History Repo", url: "#" }],
    },
    {
      id: 8,
      name: "Franky",
      username: "franky",
      bio: "Shipwright",
      followers: 75,
      following: 55,
      avatar_url: franky,
      repos: [{ id: 1, name: "Ship Repo", url: "#" }],
    },
    {
      id: 9,
      name: "Brook",
      username: "brook",
      bio: "Musician",
      followers: 65,
      following: 45,
      avatar_url: brook,
      repos: [{ id: 1, name: "Music Repo", url: "#" }],
    },
    {
      id: 10,
      name: "Jinbe",
      username: "jinbe",
      bio: "Helmsman",
      followers: 95,
      following: 70,
      avatar_url: jinbe,
      repos: [{ id: 1, name: "Helm Repo", url: "#" }],
    },
  ];

  const [search, setSearch] = useState("");

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(search.toLowerCase()) ||
      user.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      {}
      <div className="header">
        <span className="header-text">GitHub Finder</span>
      </div>

      {}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {}
      <h2 className="users-title">GitHub Users</h2>

      {}
      <div className="user-list">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => <UserCard key={user.id} user={user} />)
        ) : (
          <p>No users found</p>
        )}
      </div>
    </div>
  );
}

export default App;
