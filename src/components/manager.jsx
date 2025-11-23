import React, { useState, useRef, useEffect } from 'react'
import eye from "../icons/eye.png"
import eyelock from "../icons/eyelock.png"
import edit from "../icons/edit.png"
import remove from "../icons/delete.png"

const Manager = () => {

  const [form, setform] = useState({ url: "", username: "", password: "" })
  const [password, setpassword] = useState([])

  const handlechange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value, id: Date.now() })
  }

  const savepassword = () => {
    if (form.url.length > 3 && form.username.length > 3 && form.password.length > 3) {
      const updated = [...password, form];
      setpassword(updated)
      setform({ url: "", username: "", password: "" })
      localStorage.setItem('password', JSON.stringify(updated))
    }
  }

  useEffect(() => {
    const saved = localStorage.getItem("password");
    if (saved) setpassword(JSON.parse(saved));
  }, []);

  const ref = useRef()
  const toogleref = useRef()

  const changepng = () => {
    if (ref.current.src.includes("eye.png")) {
      ref.current.src = eyelock;
      toogleref.current.type = "text";
    } else {
      ref.current.src = eye;
      toogleref.current.type = "password";
    }
  };

  const cut = (id) => {
    const newList = password.filter((item) => item.id !== id);
    setpassword(newList);
    localStorage.setItem("password", JSON.stringify(newList));
  }

  const right = (id) => {
    const pass = password.find(item => item.id === id);
    setform({ url: pass.url, username: pass.username, password: pass.password });

    const updated = password.filter((item) => item.id !== id)
    setpassword(updated)
    localStorage.setItem("password", JSON.stringify(updated));
  }

  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-10">

      {/* HEADER */}
      <div className="flex flex-col items-center">
        <div className="text-3xl font-bold">
          <span className="text-green-500">&lt;</span>
          <span>Pass</span>
          <span className="text-green-500">OP/&gt;</span>
        </div>
        <div className="text-gray-700">Your own Password Manager</div>
      </div>

      {/* INPUTS */}
      <div className="mt-8 space-y-4">

        <input
          type="text"
          name="url"
          placeholder="Enter website URL"
          className="border rounded-full w-full px-3 py-2 outline-green-400"
          onChange={handlechange}
          value={form.url}
        />

        {/* USERNAME + PASSWORD */}
        <div className="flex flex-col sm:flex-row gap-4 relative">

          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            className="border rounded-full w-full sm:w-[65%] px-3 py-2 outline-green-400"
            onChange={handlechange}
            value={form.username}
          />

          <div className="relative w-full sm:w-[35%]">
            <input
              type="password"
              name="password"
              placeholder="Enter Password"
              className="border rounded-full w-full px-3 py-2 outline-green-400"
              onChange={handlechange}
              value={form.password}
              ref={toogleref}
            />

            <img
              className="absolute right-4 top-2 w-6 cursor-pointer"
              src={eye}
              alt="eye"
              onClick={changepng}
              ref={ref}
            />
          </div>

        </div>
      </div>

      {/* SAVE BUTTON */}
      <div className="flex justify-center mt-8">
        <button
          onClick={savepassword}
          className="bg-green-500 hover:bg-green-600 text-white px-8 py-2 rounded-full font-semibold"
        >
          Save Password
        </button>
      </div>

      {/* TABLE SECTION */}
      <h2 className="mt-10 text-xl font-bold">Your Passwords</h2>

      {password.length === 0 ? (
        <div className="mt-4 text-gray-500">No Passwords</div>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full border border-gray-400 text-sm">
            <thead className="bg-green-700 text-white">
              <tr>
                <th className="border px-2 py-2 w-1/3">URL</th>
                <th className="border px-2 py-2 w-1/4">Username</th>
                <th className="border px-2 py-2 w-1/4">Password</th>
                <th className="border px-2 py-2 w-1/5">Actions</th>
              </tr>
            </thead>

            <tbody>
              {password.map((item) => (
                <tr key={item.id} className="bg-green-100 text-center">
                  <td className="border px-2 py-2 break-all">{item.url}</td>
                  <td className="border px-2 py-2 break-all">{item.username}</td>
                  <td className="border px-2 py-2 break-all">{item.password}</td>
                  <td className="border px-2 py-2">
                    <div className="flex justify-center gap-3">
                      <img
                        src={edit}
                        alt="edit"
                        className="w-6 cursor-pointer"
                        onClick={() => right(item.id)}
                      />
                      <img
                        src={remove}
                        alt="remove"
                        className="w-6 cursor-pointer"
                        onClick={() => cut(item.id)}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </div>
  )
}

export default Manager
