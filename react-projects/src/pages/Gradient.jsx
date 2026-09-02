import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

const generateRandomColor = () => {
  let hexVals = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
  ];
  let color = "#";
  for (let i = 0; i < 6; i++) {
    let index = Math.floor(Math.random() * hexVals.length);
    color += hexVals[index];
  }
  return color;
};

const Gradient = () => {
  const countRef = useRef();
  const typeRef = useRef();
  const [gradientList, setGradientList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(countRef.current.value, typeRef.current.value);
    // alert(`count: ${countRef.current.value}, type: ${typeRef.current.value}`)
    generateGradients();
  };

  const generateGradients = () => {
    const count = Number(countRef.current.value);
    const type = typeRef.current.value;
    let gradientArr = [];
    for (let i = 0; i < count; i++) {
      const color1 = generateRandomColor();
      const color2 = generateRandomColor();
      if (type === "linear") {
        const degree = Math.floor(Math.random() * 360);
        gradientArr.push({
          gradient: `linear-gradient(${degree}deg,${color1},${color2})`,
          css: `background: linear-gradient(${degree}deg,${color1},${color2})`,
          tailwindCss: `bg-[linear-gradient(${degree}deg,${color1},${color2})]`,
        });
      } else {
        gradientArr.push({
          gradient: `radial-gradient(circle,${color1},${color2})`,
          css: `background: radial-gradient(circle,${color1},${color2})`,
          tailwindCss: `bg-[radial-gradient(circle,${color1},${color2})]`,
        });
      }
    }
    setGradientList(gradientArr);
  };

  const copyCSS = (css, message) => {
    navigator.clipboard.writeText(css);
    toast.success(message, { position: "top-center", autoClose: 2000 });
  };

  useEffect(() => {
    generateGradients();
  }, []);

  return (
    <div className="w-full min-h-screen bg-amber-50 py-10">
      {/* header */}
      <div
        className="mx-auto w-11/12 px-10 py-8 flex items-center justify-between rounded"
        style={{ background: `${generateRandomColor()}` }}
      >
        <div className="bg-black/50 px-8 py-3 rounded">
          <h1 className="text-white text-2xl tracking-wider font-semibold">
            🌈 Gradient Generator
          </h1>
        </div>
        <div>
          <form action="" onSubmit={handleSubmit}>
            <input
              type="number"
              name="count"
              id="count"
              min={8}
              max={100}
              ref={countRef}
              className="pl-8 w-[120px] bg-white border border-pink-100 rounded-lg mr-2 text-slate-800 focus:outline-pink-50"
            />
            <select
              className="px-4 py-2 border border-pink-50 text-white bg-black/60 rounded-2xl"
              name="gradient"
              id="gradient"
              ref={typeRef}
            >
              <option value="linear">linear</option>
              <option value="radial">radial</option>
            </select>
            <input
              type="submit"
              className="ml-2 px-4 py-1.5 bg-black text-white tracking-wide rounded shadow-lg active:shadow-none active:scale-95"
              value="Generate"
            />
          </form>
        </div>
      </div>

      {/* gradients */}
      <div className="px-15 grid grid-cols-4 gap-4 mt-8">
        {gradientList.map((item, index) => (
          <div
            key={index}
            className="relative w-full h-[180px] bg-slate-500 rounded"
            style={{ background: `${item.gradient}` }}
          >
            <div className="absolute right-2 bottom-2">
              <button
                className="rounded mr-2 px-2 bg-black/60 text-white hover:bg-black active:scale-95"
                onClick={() => copyCSS(item.css, "css copied!")}
              >
                css
              </button>
              <button
                className="px-2 rounded bg-black/60 text-white hover:bg-black active:scale-95"
                onClick={() => copyCSS(item.tailwindCss, "tailwindcss copied!")}
              >
                tailwindcss
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gradient;
