"use client"

import React, { useState } from 'react'
import { useParams, useRouter } from 'next/navigation';

const Page = () => {

    const { id } = useParams();
    const router = useRouter();

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const submitHandler = async (e) => {
        e.preventDefault();

        if(!title || !description) {
            alert("Title and description are required")
            return;
        }

        try {
            const res = await fetch(`http://localhost:3000/api/tasks/${id}`, {
                method: 'PUT',
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify({ title, description })
            });

            if(res.ok) {
                router.push('/');
            } else {
                throw new Error("Failed to Update Task")
            }

            setTitle("");
            setDescription("");

        } catch (err) {
            console.log(`Adding Topic Error: ${err}`)
        }

    }

    return (
        <>
            <h3 className="font-bold text-2xl">Edit Task</h3>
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
                <button className="bg-cyan-500 text-white rounded-lg p-2 active:scale-95 duration-150 ease-in-out">Edit Task</button>
            </form>
        </>
    )
}

export default Page