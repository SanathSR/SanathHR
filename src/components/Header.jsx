import React from "react";

export default function Header({ user, onLogout }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-mark">SHR</div>
          <div className="brand-text">Symphoni HR — Recruitment Portal</div>
        </div>
        <div className="header-right">
          {user ? (
            <>
              <div className="user-chip" title={user.username}>
                <div className="avatar">{user.username?.charAt(0).toUpperCase() || "U"}</div>
                <span>{user.username}</span>
              </div>
              <button className="logout-btn" onClick={onLogout}>
                Logout
              </button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
