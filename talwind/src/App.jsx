import React, { useState } from 'react'
export default App
const colors = [
  "bg-red-500",
  "bg-green-500",
  "bg-blue-500",
  "bg-yellow-500",
  "bg-purple-500",
  "bg-pink-500",
  "bg-gray-700",
  "bg-orange-500",
  "bg-black",
  "bg-lime-600",
  "bg-teal-500"
]

function App() {
  const [bg, setBg] = useState("bg-white")

  return (
    <div className={`min-h-screen flex flex-col items-center justify-center transition-colors duration-500 ${bg}`}>
      <h1 className="text-3xl font-bold mb-8 text-white drop-shadow">Background Changer</h1>
      <div className="flex flex-wrap gap-4">
        {colors.map((color) => (
          <button
            key={color}
            className={`px-6 py-2 rounded text-white font-semibold shadow font-arial ${color} hover:scale-110 transition-transform`}
            onClick={() => setBg(color)}
          >
            {color.replace("bg-", "").replace("-500", "").toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  )
}

