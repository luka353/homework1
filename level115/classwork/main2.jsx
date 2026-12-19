import React from "react";

export default function Example() {
  const showList = true;
  const isLoggedIn = false;
  const items = ["apple", "banana", "kiwi"];

  return (
    <div>
      <h1>{isLoggedIn ? "welcome back" : "log in"}</h1>

      {showList && (
        <ul>
          {items.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}