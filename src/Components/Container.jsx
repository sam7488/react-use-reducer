import AddToDo from "./AddTodo"
import TodoList from "./TodoList"
import style from './Container.module.css'
import { useReducer } from "react"
import EmptyMsg from "./EmptyMsg"
import { ContextTodoItems } from "./store/todo-items-store"

const todoItemsReducer = (todoItems, action) => {
  switch(action.type) {
    case 'ADD_NEW_ITEM' :
      return [...todoItems, {
        name: action.payload.todoName,
        dueDate: action.payload.dueDate,
        id: action.payload.id,
      }]
    case 'DELETE_ITEM' : 
      return todoItems.filter(item => item.id != action.payload.id);
  }
}

const Container = () => {
  let [todoItems, dispathTodoItems] = useReducer(todoItemsReducer, []);

  const addNewItem = (todoName, dueDate, uuid) => {
    return dispathTodoItems({
      type : 'ADD_NEW_ITEM',
      payload : {
        todoName,
        dueDate,
        id: uuid,
      }
    })
  }

  const deleteItem = (id) => {
    return dispathTodoItems({
      type : 'DELETE_ITEM',
      payload : {
        id,
      }
    })
  }

  return (
    <ContextTodoItems.Provider
    value={
      {
        todoItems,
        addNewItem,
        deleteItem
      }
    }>
    <div className={style.container}>
      <AddToDo />
      <EmptyMsg />
      <TodoList />
    </div>
    </ContextTodoItems.Provider>
  )
}

export default Container