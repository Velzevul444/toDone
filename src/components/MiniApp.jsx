import AddTask from "./AddTask.jsx";
import SearchTask from "./SearchTask.jsx";
import ToDoInfo from "./ToDoInfo.jsx";
import ToDoList from "./ToDoList.jsx";

const MiniApp = () => {
	const tasks = [
		{id: "task-1", title :"tas", isDone: true, },
		{ id: "task-2", title :"sat", isDone: false},

	]
	const deletAlltasks = ()=>{console.log("kill")} ;
	const deleteThatTask = (taskId) => {console.log(`deleteThatTask: ${taskId} `);};
	const taskCopleted = (taskId, isDone) => {console.log(`task: ${taskId} ${isDone ? "completed" : "uncomleded"};`)};
	const onSearch = (query) => {console.log(query);};
	const addTask = (taskId, isDone) => {console.log(`addTask: ${taskId} `);};

	return (
		<div className="todo">
			<h1 className="todo__title">To Do List</h1>
			<AddTask
				onAddTask={addTask}/>
			<SearchTask
			onTaskSearch={onSearch}/>
			<ToDoInfo
			total = {tasks.length}
			done = {tasks.filter(({isDone})=>isDone).length}
			ondeletAlltasks={deletAlltasks}/>
			<ToDoList tasks ={tasks}
			onDeleteThatTask={deleteThatTask}
			ontastCompleted={taskCopleted}/>
		</div>
	)
}
export default MiniApp
