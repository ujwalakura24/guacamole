let testtodo = [];
let add = document.getElementById("add-btn");
let newtodo = document.getElementById("newtodo-modal");
let cancel = document.getElementById("cancel");
let task = document.getElementById("task");
let category = document.getElementById("category");
let submit = document.getElementById("submit-btn");
let taskdisplay = document.getElementById("task-display");
const radio1 = document.querySelector('input[name="completed"]:checked');

add.addEventListener("click", () => {
	newtodo.showModal();
});
cancel.addEventListener("click", () => {
	newtodo.close();
});

submit.addEventListener("click", (event) => {
	event.preventDefault();
	const radio = document.querySelector('input[name="completed"]:checked');
	console.log(category.value);
	console.log(task.value);
	// console.log(radio.value);
	if (radio?.value === "yes" || radio?.value === "no") {
		testtodo.push({
			task: task.value,
			category: category.value,
			completedRadio: radio.value,
		});
		displayTask();
	} else if (radio === null) {
		alert("please choose yes or no");
	} else {
		newtodo.close();
		task.value = "";
		category.value = "";
		radio.checked = false;
	}
});
console.log(testtodo);

function displayTask() {
	taskdisplay.innerHTML = "";
	testtodo.forEach((item, index) => {
		const li = document.createElement("p");

		li.textContent = `${item.task} ${item.category} ${item.completedRadio}`;

		const dd = document.createElement("button");
		dd.textContent = "Delete";
		dd.addEventListener("click", deleteOne.bind(this, index));

		const ed = document.createElement("button");
		ed.textContent = "Edit";
		ed.addEventListener("click", () => {
			editOne(index);
		});

		li.appendChild(dd);
		li.appendChild(ed);

		taskdisplay.appendChild(li);
	});
}
function deleteOne(index) {
	testtodo.splice(index, 1);
	displayTask();
}
function editOne(index) {
	task.value = testtodo[index].task;
	category.value = testtodo[index].category;
	document.querySelector(
		`input[name="completed"][value="${testtodo[index].completedRadio}"]`,
	).checked = true;

	newtodo.showModal();
	testtodo.splice(index, 1);
	displayTask();
}
