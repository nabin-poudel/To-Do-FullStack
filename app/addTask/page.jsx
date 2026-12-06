"use client"

import React, { useState } from 'react'

const Page = () => {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    // Reload Prevention
    const submitHandler = (e) => {
        e.preventDefault();
        setTitle("");
        setDescription("");
    }

    return (
        <>
            <h3 className="font-bold text-2xl">Add Task</h3>
            <form
                className="flex flex-col gap-3"
                onSubmit={submitHandler}
            >
                <input
                    type="text"
                    placeholder="Task Title"
                    className="border border-slate-800 px-5 py-2 rounded-md"
                    value={title}
                    onChange={(e) => {
                        setTitle(e.target.value)
                    }}
                />
                <input
                    type="text"
                    placeholder="Task Description"
                    className="border border-slate-800 px-5 py-2 rounded-md"
                    value={description}
                    onChange={(e) => {
                        setDescription(e.target.value)
                    }}
                />
                <button className="bg-cyan-500 text-white rounded-lg p-2 active:scale-95 duration-150 ease-in-out">Create Task</button>
            </form>
        </>
    )
}

export default Page