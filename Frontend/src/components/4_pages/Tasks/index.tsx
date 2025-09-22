import Panel from "../../1_elements/Panel";
import AddTaskForm from "../../2_blocks/AddTaskForm";
import TaskList from "../../2_blocks/TaskList";

const TasksPage = () => {
	return (
		<>
			<div className="col-span-12">
				<h1>Tasks</h1>
				<p>Add a task. Do a task.</p>
			</div>
			<div className="col-span-6">
				<TaskList />
			</div>
			<Panel
				className="col-span-6 self-start sticky top-4"
				heading="Add task"
			>
				<AddTaskForm />
			</Panel>
		</>
	);
};

export default TasksPage;
