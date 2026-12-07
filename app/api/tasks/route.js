import connectDb from "@/lib/db";
import taskModel from '@/models/taskModel'
import { NextResponse } from 'next/server'

// Adding Tasks
export const POST = async (request) => {
    const { title, description } = await request.json();
    await connectDb();
    await taskModel.create({
        title,
        description
    })
    return NextResponse.json({
        message: "Task Created"
    })
}

// Get All tasks
export const GET = async (req) => {
    await connectDb();
    const tasks = await taskModel.find();
    if(tasks === null) {
        return NextResponse.json({
            message: "No Tasks Yet. Make one to continue."
        })
    }
    return NextResponse.json({
        message: "Tasks fetched Successfully",
        tasks
    })
}

// Delete Task
export const DELETE = async (req) => {
    await connectDb();
    const id = req.nextUrl.searchParams.get('id');
    const deletedTask = await taskModel.findByIdAndDelete(id);
    return NextResponse.json({
        message: "Task Deleted Successfully",
        deletedTask
    })
}

// Edit Task
export const PATCH = async (req) => {
    const { title, description } = await req.json();
    const id = await req.nextUrl.searchParams.get('id');
    const updatedTask = await taskModel.findByIdAndUpdate(
        id,
        {title, description},
        { new: true }
    )
    return NextResponse.json({
        message: "Task Updated Successfully",
        updatedTask
    })
}