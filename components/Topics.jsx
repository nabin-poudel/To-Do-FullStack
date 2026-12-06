import React from 'react'
import DeleteBtn from './DeleteBtn';
import Link from 'next/link'
import { MdEdit } from "react-icons/md";


const Topics = () => {
    return (
        <>
            <section className='p-4 border border-slate-300 my-3 flex justify-between w-full gap-5'>
                <div>
                    <h2 className='text-2xl font-semibold'>Task Title</h2>
                    <p>Task Description</p>
                </div>

                <div className='flex items-start gap-3 text-xl sm:text-2xl'>
                    <DeleteBtn />
                    <Link href={"/editTask/1"}>
                        <MdEdit />
                    </Link>
                </div>
            </section>
        </>
    )
}

export default Topics