import { useReducer, useRef, useState } from "react"

const initialState = {
  name: "",
  email: "",
  password: ""
}

const reducer = (state, action) => {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload }
    case "SET_EMAIL":
      return { ...state, email: action.payload }
    case "SET_PASSWORD":
      return { ...state, password: action.payload }
    case "RESET":
      return initialState
    default:
      return state
  }
}

const Form = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [submitCount, setSubmitCount] = useState(0)

  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitCount((c) => c + 1)
    dispatch({ type: "RESET" })
    nameRef.current.focus()
  }

  return (
    <div className="flex items-center justify-center bg-gray-100">
      <div className="bg-white rounded-lg p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">
          Register Form
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            ref={nameRef}
            type="text"
            placeholder="Name"
            value={state.name}
            onChange={(e) =>
              dispatch({ type: "SET_NAME", payload: e.target.value })
            }
            onKeyDown={(e) => e.key === "Enter" && emailRef.current.focus()}
            className="border p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            ref={emailRef}
            type="email"
            placeholder="Email"
            value={state.email}
            onChange={(e) =>
              dispatch({ type: "SET_EMAIL", payload: e.target.value })
            }
            onKeyDown={(e) => e.key === "Enter" && passwordRef.current.focus()}
            className="border p-2 rounded"
          />

          <input
            ref={passwordRef}
            type="password"
            placeholder="Password"
            value={state.password}
            onChange={(e) =>
              dispatch({ type: "SET_PASSWORD", payload: e.target.value })
            }
            className="border p-2 rounded"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2"
          >
            Submit
          </button>
        </form>

        <p className="text-center mt-4 text-gray-700">
          Submitted: <span className="font-bold">{submitCount}</span> times
        </p>
      </div>
    </div>
  )
}

export default Form
