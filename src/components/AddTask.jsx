import Field from "./Field.jsx";
import Button from "./Button.jsx";

const AddTask = (props) => {
	const {onAddTask} = props;
	const onSubmit = (event) => {
		event.preventDefault();
		onAddTask();
	}
	return (
		<form className="todo__form" onSubmit={onSubmit}>
			<Field
				className="todo__field"
				label={`Add a task`}
				id="new-task"

			/>
			<Button type="submit">Add</Button>
		</form>
	)
}
export default AddTask;