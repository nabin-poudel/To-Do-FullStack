import React from 'react'
import { connection } from 'next/server'
import DeleteBtn from './DeleteBtn';
import Link from 'next/link'
import { MdEdit } from "react-icons/md";
import connectDb from '@/lib/db'
import taskModel from '@/models/taskModel'

const Tasks = async () => {

    await connection();

    await connectDb();
    const tasks = await taskModel.find().lean();

    const formattedTasks = tasks.map(task => ({
        ...task,
        _id: task._id.toString()
    }));

    return (
        <>
            <section className='p-4 border border-slate-300 my-3 flex flex-col justify-between w-full gap-5'>

                {formattedTasks.length === 0 ? (
                    <h2 className="text-center font-semibold text-2xl">No Task Yet. Make One to Get Started</h2>
                ) : (
                    formattedTasks.map(task => (
                        <div key={task._id} className='flex justify-between p-2 border-b'>
                            <div>
                                <h2 className='text-2xl font-semibold'>{task.title}</h2>
                                <p>{task.description}</p>
                            </div>

                            <div className='flex items-start gap-3 text-xl sm:text-2xl'>
                                <DeleteBtn id={task._id} />
                                <Link href={`/editTask/${task._id}`}>
                                    <MdEdit />
                                </Link>
                            </div>
                        </div>
                    ))
                )}

            </section>
        </>
    )
}

export default Tasks