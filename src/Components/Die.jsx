import React from "react";
import { nanoid } from "nanoid";

const Die = () => {
  const generateRandom = () =>
    new Array(10).fill(0).map(() => ({
      value: Math.ceil(Math.random() * 6),
      id: nanoid(),
      clicked: false,
    }));

  const [arr, setArr] = React.useState(generateRandom());

  const Roll = () => {
    setArr((arr) =>
      arr.map((item) =>
        item.clicked ? item : { ...item, value: Math.ceil(Math.random() * 6) },
      ),
    );
  };

  const handleClick = (id) => {
    setArr((arr) =>
      arr.map((item) =>
        item.id === id ? { ...item, clicked: !item.clicked } : item,
      ),
    );
  };

  return (
    <>
      <main className="bg-white w-[90vw] h-[90vh] rounded-xl p-5 flex flex-col justify-between">
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-10">
          {arr.map((item) => (
            <button
              className={`button ${item.clicked ? "bg-red-900" : ""}`}
              key={item.id}
              onClick={() => handleClick(item.id)}
            >
              {item.value}
            </button>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => Roll()}
            className="w-1/4 bg-black text-white p-3 cursor-pointer hover:bg-white hover:text-black hover:border hover:border-black"
          >
            Roll
          </button>
        </div>
      </main>
    </>
  );
};

export default Die;
