import Field from "./Field.jsx";

const SearchTask = (props) => {
	const {onTaskSearch} = props;
	return (
		<form className="todo__form"
		onSubmit={(event) => event.preventDefault() }>
			<Field
			className="todo__field"
			label = "search"
			id = "search-task"
			type="search"
			onInput={(event) => {onTaskSearch(event.target.value)}}
			/>
		</form>
	)
}
export default SearchTask;
