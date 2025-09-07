import { useState } from "react";
import Todolist from "./Todolist";
import { v4 as uuidv4 } from 'uuid';
export default function MainTodo(){

    // State to hold the list of todo items
    // Using uuidv4 to generate unique IDs for each todo item
    let[todos, setTodos]= useState([
        {id:uuidv4(),name:"practice React", status:false},
        {id:uuidv4(),name:"practice javascript", status:true},
        {id:uuidv4(),name:"Go to the gym", status:false}
    ])

    // Function to add a new todo item
    function addTodo(event){
        if(event.target.value=== ""){ 
            // Do nothing if input is empty
        }else{
            if(event.key === "Enter"){
                let newTodo = {id: uuidv4(), name: event.target.value, status: false};
                setTodos([...todos, newTodo]);
                event.target.value = ""; 
            }
        }
    }
    
    function statusHandler(todoId){
        const updateTodo = todos.map((item)=>{
            if (item.id === todoId){
                return { ...item, status: !item.status };
            }
            return item;
        });
        setTodos(updateTodo);
    }
    
    function removeTodoHandler(todoId){
        let updateTodo2= todos.filter((item) => {
            return item.id !== todoId;
        })
     setTodos(updateTodo2)
    }

   
    function changeHandler(todoId, newName){
        let updatedTodos3 = todos.map(
            (item)=>{
            if(item.id == todoId){
                item.name = newName;
                return item;
            }
            return item;
        }) 
        setTodos(updatedTodos3);
    }

 return(
    <div className="bg-gray-100"> 
        <div className="flex items-center justify-center h-screen">
            <div className="w-full px-4 py-8 mx-auto shadow lg:w-2/4  bg-white">
                <div className="flex items-center mb-6">
                    <h1 className="mr-6 text-4xl font-bold text-blue-600"> To-Do Project | DesignbyMahtab</h1>
                </div>
                <div className="relative">
                    <input type="text" placeholder="What needs to be done today?" onKeyDown={addTodo}
                    className="w-full px-2 py-3 border rounded outline-none border-grey-600" />
                </div>
                  <Todolist todos={todos} statusHandler={statusHandler}  removeTodoHandler={removeTodoHandler} changeHandler={changeHandler} />
            </div>
        </div>
      </div> 
    )
}
