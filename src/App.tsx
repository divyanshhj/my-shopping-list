import { useState } from "react";

const INITIAL_DATA = [
  { id: 1, name: "Mango", checked: false },
  { id: 2, name: "Apple", checked: true },
  { id: 3, name: "Orange", checked: false },
  { id: 4, name: "Banana", checked: true },
  { id: 5, name: "Cherry", checked: false },
];

const App = () => {
  const [items, setItems] = useState<typeof INITIAL_DATA>(
    [...INITIAL_DATA].sort((a, b) => {
      if (a.checked !== b.checked) return a.checked ? -1 : 1;
      return a.name.localeCompare(b.name);
    }),
  );

  const handleToggle = (id: any) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      ),
    );
  };

  return (
    <div className="p-10 font-sans flex flex-col items-center gap-6">
      <h1 className="text-xl font-bold">Smart List</h1>

      <ul className="border rounded w-64">
        {items.map((item) => (
          <li
            key={item.id}
            className="p-3 border-b last:border-0 flex items-center"
          >
            <input
              type="checkbox"
              id={`item-${item.id}`}
              checked={item.checked}
              onChange={() => handleToggle(item.id)}
              className="cursor-pointer"
            />
            <label
              htmlFor={`item-${item.id}`}
              className="ml-3 cursor-pointer select-none"
            >
              {item.name}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
