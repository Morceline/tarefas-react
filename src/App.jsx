import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { v4 } from "uuid";
import Title from "./components/Title";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("tasks")) || [];
    } catch (e) {
      console.error("Failed to parse tasks from localStorage", e);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
      console.log("Saved tasks to localStorage:", tasks);
    } catch (e) {
      console.error("Failed to save tasks to localStorage", e);
    }
  }, [tasks]);

  //quando chama um useEffect vazio, ele roda apenas uma vez quando o componente é montado, que é quando o usuário acaba de acessar a aplicação
  useEffect(() => {
    const fetchTasks = async () => {
      //Chamar a API
      //A seguir estamos pegando a resposta da API, o json
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
        {
          method: "GET",
        }
      ); //Trazendo apenas 10 tarefas
      //Convertendo a resposta para JSON
      const data = await response.json();
      console.log(data);
      //Pegar os dados que ela retorna

      //Armazenar/Persistir esses dados no State
      setTasks(data);
    };
    //É possível chamar uma API para pegar as tarefas que já existem no backend, e assim que o usuário entrar na aplicação, ele já vê as tarefas que ele tinha antes, caso ele já tenha usado a aplicação antes
    //fetchTasks();
  }, []);

  function onTaskClick(taskID) {
    const newTasks = tasks.map((task) => {
      // Lógica para atualizar a tarefa com base no taskID
      if (task.id === taskID) {
        return { ...task, isCompleted: !task.isCompleted };
      }
      // Retorna a tarefa inalterada se o ID não corresponder
      return task;
    });
    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskID) {
    const newTasks = tasks.filter((task) => task.id !== taskID);
    setTasks(newTasks);
  }

  function onAddTaskSubmit(title, description) {
    const newTask = {
      id: v4(),
      title,
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4">
        <Title>Gerenciador de Tarefas</Title>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>
    </div>
  );
}

export default App;
