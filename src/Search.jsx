import { useState, useReducer, useEffect, useRef } from "react"

const initialState = { history: [] }

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_HISTORY":
      return { history: [action.payload, ...state.history] }
    default:
      return state
  }
}

const Search = () => {
  const [search, setSearch] = useState("")
  const [state, dispatch] = useReducer(reducer, initialState)
  const inputRef = useRef(null)

  
  useEffect(() => {
    if (!search) return
    const timer = setTimeout(() => {
      dispatch({ type: "ADD_HISTORY", payload: search })
    }, 1000)

    return () => clearTimeout(timer)
  }, [search])

  return (
    <div className="flex flex-col items-center justify-center bg-gray-100 p-6 gap-4 ">
              <div className="bg-white rounded-lg p-8 w-96">

      <h1 className="text-2xl font-bold">Debounced Search</h1>
      
      <input
        ref={inputRef}
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Type something..."
        className="border p-2 rounded w-80"
      />

      <div className="flex justify-between items-center w-80 mt-2">
        <h2 className="font-bold">History</h2>
             </div>

      <ul className="border rounded p-2 w-80 mt-1">
        {state.history.map((item, index) => (
          <li key={index} className="p-1 bg-gray-200 rounded my-1">
            {item}
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}

export default Search
