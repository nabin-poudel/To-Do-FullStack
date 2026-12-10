"use client"

import React from 'react'
import { MdDelete } from "react-icons/md";
import { useRouter } from 'next/navigation'
import { router } from 'next/client';

const DeleteBtn = ({ id }) => {

    const router = useRouter();

    const deleteTask = async () => {
        const comfirmed = confirm("Are Your sure?");

        if(comfirmed) {
            const res = await fetch(`http://localhost:3000/api/tasks/${id}`,{
                method: 'DELETE'
            })
            if(res.ok) {
                router.refresh();
            }
        }
    }

    return (
        <button onClick={ deleteTask }>
            <MdDelete className='text-red-400' />
        </button>
    )
}

export default DeleteBtn