import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { todos, Todo } from "./data";
import prisma from "@/app/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1');

  const skip = (page - 1) * 5;
  
    const todos = await prisma.todo.findMany({
      skip: skip,
      take: 5,
      orderBy: {
        createdAt: 'asc', //desc
      }

    });

    return NextResponse.json (
      {todos:todos,
      currentPage: page,
      totalPages: Math.ceil(await prisma.todo.count() / 5)}, { status: 200 }
      );

}

export async function POST(request: Request) {
  const { title } = await request.json();
  const newTodo = await prisma.todo.create({
    data: {
      title,
      completed: false
    }
  });

  const totalCount = await prisma.todo.count();
  const lastPage = Math.ceil(totalCount/5);
  return NextResponse.json(lastPage, { status: 201 });
}