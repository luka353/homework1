import React from "react";

export default function InterestsList() {
  const interests = [
    "C++",
    "react",
    "game development",
    "music",
    "food"
  ];

  return (
    <ul>
      {interests.map((interest, index) => (
        <li key={index}>{interest}</li>
      ))}
    </ul>
  );
}