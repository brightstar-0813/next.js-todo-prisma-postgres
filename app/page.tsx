import React from "react";
import Header from './ui/header/page';
import Todo from './ui/todo/page';
import Footer from './ui/footer/page';

export default function Page() {

  return (
    <div>
      <Header />
      <Todo />
      <Footer />
    </div>
  )
}