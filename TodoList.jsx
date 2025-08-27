import { useState } from 'react';
export default function TodoList() {
    let [Todos,setTodos] = useState(["sample value"]);
    let [newTodos,setNewTodos] = useState("");
    function add(){
        setTodos([...Todos, newTodos]);
        setNewTodos("");
    }
    function deleteTodo(index){
        setTodos(Todos.filter((_, i) => i !== index));
    }   
    function updateAll() {
    setTodos(Todos.map((todo) => todo.toUpperCase()));
  }
  
   function updateOne(index) {
      setTodos(Todos.map((todo, i) => (i === index ? todo.toUpperCase() : todo))); 
    }
  return (
    <div>
        <input placeholder="Add a new task" value={newTodos} onChange={(e) => setNewTodos(e.target.value)} />
        <br />
        <br />
        <button onClick={add} style={{ backgroundColor: 'blue', color: 'white' }}>Add Task</button>
        <hr />
      <h1>Todo List</h1>
       <ul>
                {Todos.map((todo, index) => (
                   <span key={index}><li>{todo}
                    &nbsp; &nbsp;
                   <button onClick={() => deleteTodo(index)} style={{ backgroundColor: 'red', color: 'white' }}>Delete</button>
                    &nbsp; &nbsp;
                    <button onClick={() => updateOne(index)} style={{ backgroundColor: 'yellow', color: 'black' }}>Update One</button>
                   </li></span>

                ))}
            </ul>
             <button onClick={updateAll} style={{ backgroundColor: 'green', color: 'white' }}>Update All</button>
    </div>
  );
}
