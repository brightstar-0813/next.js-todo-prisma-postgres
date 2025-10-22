import { NextResponse } from "next/server";
import { todos } from "../data";
import prisma from "@/app/lib/prisma";

export async function GET(
  _: Request,
  { params }: { params: { id: string } }
) {
  const id = params.id;
  const todo = await prisma.todo.findUnique({
    where: {
      id: id,
    },
  });

  if (!todo) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(todo);
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const { id } = await params;
  const title = await request.json();
  
  const todo = await prisma.todo.update({
    where: {id},
    data: title
  })

  return NextResponse.json({ status: 201 });
}

export async function DELETE(
  _: Request,
  { params }: { params: { id: string } }
) {
  const id = params.id;
  await prisma.todo.delete({
    where: {id}
  })

  const totalCount = await prisma.todo.count();
  const lastPage =  Math.ceil(totalCount/5);

  return NextResponse.json(lastPage, { status: 201 });
}