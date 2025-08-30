import React from "react";

function UserCard({ user }) {
  return (
    <div className="user-card">
      <img src={user.avatar_url} alt={user.username} />
      <h3>{user.name}</h3>
      <p>@{user.username}</p>
      <p>{user.bio}</p>
      <p>
        Followers: {user.followers} | Following: {user.following}
      </p>

      {user.repos && user.repos.length > 0 && (
        <div className="repos">
          <h4>Repos:</h4>
          <ul>
            {user.repos.map((repo) => (
              <li key={repo.id}>
                <a href={repo.url}>{repo.name}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default UserCard;
