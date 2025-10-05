import { useRef, useState } from "react";
import "./index.css"
function App() {
  const [todoes, setTodoes] = useState([
    { id: 1, text: `reading`, checked: false },
  ]);
  let [myId, setMyId] = useState(2);
  let inpRef = useRef();

  function addTodo() {
    setTodoes([
      ...todoes,
      { id: myId, text: inpRef.current.value, checked: false },
    ]);
    setMyId(myId + 1);
  }

  function deleteTodo(delId) {
    console.log(delId);
    let newTodoes = todoes.filter((val) => {
      return val.id !== delId;
    });
    setTodoes(newTodoes);
  }

  function checkTodo(checkId) {
    let newTodo = todoes.map((val) => {
      if (val.id === checkId) {
        return { id: val.id, text: val.text, checked: !val.checked };
      } else {
        return val;
      }
    });
    console.log(newTodo);
    setTodoes(newTodo);
  }
function edittodoes(id){
const newtodoes = todoes.map((todo)=>{
  console.log(todo.id);
  
  if(todo.id ===id){
const newtext = prompt(`Transform ex:`, todo.text);
if(newtext && newtext.trim() !==``){
return {...todo, text: newtext.trim()}
}
  }
  return todo
})
setTodoes (newtodoes)
}

  return (
    <div>
      <div className="todoList">
        <input ref={inpRef} type="text" />
        <button onClick={addTodo}>Add</button>

        <div>
          {todoes.map((todo) => {
            return (
              <div key={todo.id}>
                <input onClick={() => checkTodo(todo.id)} type="checkbox" />
                <h2 className={todo.checked ? `nshvac` : `chnshvac`}>
                  {todo.text}
                </h2>
                <button onClick={() => deleteTodo(todo.id)}>X</button>
                <button onClick={()=> edittodoes(todo.id)}>✏️</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default App;