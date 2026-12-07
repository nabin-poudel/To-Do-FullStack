export const dynamic = 'force-dynamic';

import React from 'react'
import DeleteBtn from './DeleteBtn';
import Link from 'next/link'
import { MdEdit } from "react-icons/md";

const Tasks = async () => {

    const getTasks = async () => {
        try {
            const tasks = await fetch('http://localhost:3000/api/tasks', { cache: 'no-store' })
            if (!tasks.ok) {
                throw new Error("Failed To fetch topics");
            }
            return tasks.json();
        } catch (err) {
            console.log(err);
        }
    }

    const { tasks } = await getTasks();

    return (
        <>
            <section className='p-4 border border-slate-300 my-3 flex flex-col justify-between w-full gap-5'>
                {tasks.map(task => {
                    return (
                        <div key={task._id} className='flex justify-between p-2 border-b'>
                            <div>
                                <h2 className='text-2xl font-semibold'>{task.title}</h2>
                                <p>{task.description}</p>
                            </div>

                            <div className='flex items-start gap-3 text-xl sm:text-2xl'>
                                <DeleteBtn />
                                <Link href={`/editTask/${task._id}`}>
                                    <MdEdit />
                                </Link>
                            </div>
                        </div>
                    )
                })}
            </section>
        </>
    )
}

export default Tasks