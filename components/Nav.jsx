import React from 'react'
import Link from 'next/link'

const Nav = () => {
    return (
        <nav>
            <Link href={"/"}>To Do List</Link>
            <Link href={"/addTask"}>Add Task</Link>
        </nav>
    )
}

export default Nav