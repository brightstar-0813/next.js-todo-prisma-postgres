'use client'

import React from "react";
import { useState, useEffect } from "react";

import Button from '@mui/material/Button';
import Input from '@mui/material/Input';
import Table from '@mui/material/Table';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import { TextField } from "@mui/material";

export type Todo = {
  id: string; // Using string for ID for simplicity with API
  title: string;
  completed: boolean;
}

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: '#330088',
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
};

export default function Todo() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoTitle, setNewTodoTitle] = useState("");
  const [editId, setEditId] = useState("");
  const [editTitle, setEditTitle] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [gotoPage, setGotoPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = React.useState(false);
  const handleClose = () => setOpen(false);

  const fetchTodos = async () => {
    setLoading(true);
    const res = await fetch(`/api/todos?page=${currentPage}`);
    const data = await res.json();
    setTodos(data.todos);
    setCurrentPage(data.currentPage);
    setTotalPages(data.totalPages);
    setLoading(false);
  };

  useEffect(() => {
    fetchTodos();
  }, [currentPage]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  if (loading) return <div>Loading todos...</div>;

  // Add a new todo
  const addTodo = async () => {
    if (!newTodoTitle.trim()) return; // Prevent adding empty todos

    const res = await fetch("/api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: newTodoTitle }),
    });
    const lastPage = await res.json();
    setCurrentPage(lastPage);
    setNewTodoTitle("");
    if (currentPage === lastPage) fetchTodos();
  };

  // update todo title
  const updateTodo = async () => {
    if (!editId || !editTitle.trim()) {
      setOpen(false);
      return;
    }
    await fetch(`/api/todos/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: editTitle }),
    });
    setOpen(false);
    setEditTitle("");
    setEditId("");
    fetchTodos();
  };

  // Delete a todo
  const deleteTodo = async (id: string) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: "DELETE",
    });
    const lastPage = await res.json();
    setCurrentPage(lastPage);
    if (currentPage === lastPage) fetchTodos();
  };

  return (
    <div className="todo-wrapper max-w-7xl bg-indigo-100 px-4 py-4 text-md text-indigo-600" style={{ margin: "auto", minHeight: " calc(100vh - 8rem)" }}>
      <div className="flex justify-between px-4">
        <div className='flex justify-between my-2 items-center'>
          <p className="mr-10 text-2xl">Todo Title</p>
          <Input style={{ borderBottom: "1px blue solid", color: "blue" }} type="text"
            value={newTodoTitle}
            onChange={(e) => setNewTodoTitle(e.target.value)}
            placeholder="Add a new todo" />
        </div>
        <Button style={{ border: "1px indigo solid", color: "blue" }} onClick={addTodo}>Add</Button>
      </div>
      <div className="todo-table px-4 py-4">
        <Table>
          {
            todos.map((todo, index) => (
              <tbody key={index}>
                <tr className="hover:bg-indigo-200 border-b border-b-1 border-indigo-200">
                  <td>
                    {todo.id}
                  </td>
                  <td>
                    {todo.title}
                  </td>
                  <td>
                    <div className="btn-wrapper">
                      <Button style={{ border: "1px green solid", color: "blue", margin: "1rem 0.5rem" }} onClick={() => {
                        setEditId(todo.id);
                        setEditTitle(todo.title);
                        setOpen(true);
                      }}>Update</Button>
                      <Button style={{ border: "1px red solid", color: "blue", margin: "1rem 0.5rem" }} onClick={() => deleteTodo(todo.id)}>Delete</Button>
                    </div>
                  </td>
                </tr>
              </tbody>
            ))
          }
        </Table>
      </div>
      <div className="flex justify-between pr-4 pt-2">
        <div>
          <Input value={gotoPage} onChange={(e) => setGotoPage(parseInt(e.target.value))} style={{ borderBottom: "1px gray solid", color: "blue", marginLeft: "1rem", width: "2rem" }} />
          <Button
            style={{ border: "1px gray solid", color: "blue", marginLeft: "1rem" }}
            onClick={() => {
              setCurrentPage(gotoPage);
            }}
          >
            Goto
          </Button>
        </div>
        <div className="flex justify-start">
          <TextField value={currentPage} style={{ width: "3rem" }} disabled />
        </div>
        <div>
          <Button
            style={{ border: "1px blue solid", color: "blue", marginRight: "1rem" }}
            onClick={() => {
              setCurrentPage(1);
            }}
            disabled={currentPage === 1}>
            First
          </Button>
          <Button
            style={{ border: "1px blue solid", color: "blue", marginRight: "1rem" }}
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}>
            Prev
          </Button>
          <Button
            style={{ border: "1px blue solid", color: "blue" }}
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}>
            Next
          </Button>
          <Button
            style={{ border: "1px blue solid", color: "blue", marginLeft: "1rem" }}
            onClick={() => {
              setCurrentPage(totalPages);
            }}
            disabled={currentPage === totalPages}>
            Last
          </Button>
        </div>
      </div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <div className='flex justify-between my-2 items-center'>
            <p className="mr-10">Todo Title</p>
            <Input style={{ borderBottom: "1px white solid", color: "white" }}
              type="text" placeholder="Insert new tilte"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)} />
          </div>
          <div className="flex justify-end pt-4">
            <Button style={{ border: "1px white solid", color: "white", marginRight: "1rem" }} onClick={updateTodo}>Update</Button>
            <Button style={{ border: "1px white solid", color: "white" }} onClick={handleClose}>Cancel</Button>
          </div>
        </Box>
      </Modal>
    </div>
  )
}