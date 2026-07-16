import ToDoItem from "./ToDoItem.jsx";

const ToDoList = (props) => {
	const {
			tasks = [],
			onDeleteThatTask,
			ontastCompleted,
	} = props;

	const OneList = false;

	if (OneList === true) {
		return (

		<div className="todo__empty-message"></div>
	)}
	return (
			<ul className = "todo__list" >
				{tasks.map((task) => (
					<ToDoItem
						className = "todo__item"
						onDeleteThatTask={onDeleteThatTask}
						ontastCompleted={ontastCompleted}
						key={task.id}

					{...task}
					/>
				))}
			</ul>
		)

}
export default ToDoList
