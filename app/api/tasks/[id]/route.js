import connectDb from "@/lib/db";
import taskModel from '@/models/taskModel'
import { NextResponse } from 'next/server'

// Edit Task
export const PUT = async (req, { params }) => {
    await connectDb();
    const { title, description } = await req.json();
    const { id } = await params;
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

// Find Task by id
export const GET = async (req, { params }) => {
    await connectDb();
    const { id } = await params;
    const task = await taskModel.findOne({ _id: id });

    if(!task) {
        return NextResponse.json({
            message: "No Such Task Found"
        })
    }

    return NextResponse.json({
        message: "Task Found",
        task
    })
}