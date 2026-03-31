"use client";

export default function Button() {
  console.log("Button");

  return (
    <button
      onClick={() => {
        console.log("hehe");
      }}
    >
      Click me
    </button>
  );
}
