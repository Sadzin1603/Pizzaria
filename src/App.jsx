import { useEffect, useState } from "react";
import "./App.css";
import Item from "./Item";

function App() {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    async function cardapio() {
      const res = await fetch("http://localhost:3000/pizzaria", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      setPizzas(await res.json());
    }
    cardapio();
  }, []);
  return (
    <div className="w-screen min-h-screen bg-red-950 text-center flex flex-col items-center space-y-20 p-8">
      <h1 className="text-3xl text-yellow-300 ">PIZZARIA ART D'ITALIA</h1>

      <div className="w-3xl p-10 bg-amber-200">
        <h2>MENU</h2>
        <div className="flex justify-end space-x-6 pr-2">
          <h2 className="text-green-700">BROTO</h2>
          <h2 className="text-red-700">GRANDE</h2>
        </div>

        {pizzas.map((pizza) => (
          
          <Item
            key={pizza.codigo_menu}
            value={pizza}
          />
        ))}
      </div>

      <div className="w-3xl  rounded-md p-4">
        <input
          type="button"
          value="FAZER UM PEDIDO"
          className="text-yellow-300 bg-red-500 p-4 rounded-3xl outline-1 outline-amber-200 cursor-pointer"
        />
      </div>
      <div className="flex flex-col">
        <input
          type="button"
          value="PIZZAS"
          className="text-yellow-300 bg-red-500 p-4 rounded-3xl outline-1 outline-amber-200 cursor-pointer"
        />
        <input
          type="button"
          value="BROTOS"
          className="text-yellow-300 bg-red-500 p-4 rounded-3xl outline-1 outline-amber-200 cursor-pointer"
        />
        <input
          type="button"
          value="ESFIHAS"
          className="text-yellow-300 bg-red-500 p-4 rounded-3xl outline-1 outline-amber-200 cursor-pointer"
        />
        <input
          type="button"
          value="BEBIDAS"
          className="text-yellow-300 bg-red-500 p-4 rounded-3xl outline-1 outline-amber-200 cursor-pointer"
        />
      </div>
    </div>
  );
}

export default App;
