import connectDb from "@/lib/db";
import taskModel from '@/models/taskModel'
import { NextResponse } from "next/server"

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

export const GET = async (req) => {
    await connectDb();
    const tasks = await taskModel.find();
    return NextResponse.json({
        message: "Tasks fetched Successfully",
        tasks
    })
}

export const DELETE = async (req) => {
    await connectDb();
    const { id } = req.nextUrl.searchParams.get('id')
    const deletedTask = await taskModel.findByIdAndDelete({ id });
    return NextRequest.json({
        message: "Task Deleted Successfully",
        deletedTask
    })
}