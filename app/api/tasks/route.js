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

// Delete Task
export const DELETE = async (req) => {
    await connectDb();
    const id = req.nextUrl.searchParams.get('id');
    const deletedTask = await taskModel.findByIdAndDelete(id);
    return NextResponse.json({
        message: "Task Deleted Successfully",
    })
}