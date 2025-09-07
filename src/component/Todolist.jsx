import Todoitem from "./Todoitem";

export default function Todolist({todos,statusHandler, removeTodoHandler, changeHandler, }){
return(
    <ul className="list-reset">
      {
        todos.map(
         (todo, index) => <Todoitem key={index} todo={todo} statusHandler={statusHandler}  removeTodoHandler={removeTodoHandler} changeHandler={changeHandler} />
        )
      }
    </ul>
 )
}  