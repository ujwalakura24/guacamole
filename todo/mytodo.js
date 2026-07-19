

// const todos = [];
// const add = document.getElementById("add-btn");
// const newtodo = document.getElementById("newtodo-modal");
// const clearnewtodo = document.getElementById("clear-btn");
// const task = document.getElementById('task');
// const category = document.getElementById('category');
// // const radio = document.getElementById("task-list");
// add.addEventListener("click", () => {
//     newtodo.showModal()
// })
// clearnewtodo.addEventListener("click", () => {
//     newtodo.close()
// })
// const submitlists = document.getElementById("submit-btn");
// const taskdisplay = document.getElementById("task-display");
// submitlists.addEventListener("click", (event) => {
//     event.preventDefault();
//     const checkedRadio = document.querySelector('input[name="completed"]:checked');

//     if (checkedRadio && checkedRadio.value === "yes" || checkedRadio.value === "no") {
//         todos.push({
//             task: task.value,
//             category: category.value,
//             selectedRadio: checkedRadio.value,
//         });
//         displayMyTodos();
//     } else {
//         alert("Please select 'Yes' 'No' to add this task!");
//     }
//     newtodo.close()
//     task.value = "";
//     category.value = "";
//     checkedRadio.checked = false;
// });
// function displayMyTodos() {
//     taskdisplay.innerHTML = "";
//     todos.forEach((todo, index) => {
//         const li = document.createElement("p");
//         li.textContent = `${todo.task}  ${todo.category} (Completed: ${todo.selectedRadio})`;

//         const deleteBtn = document.createElement("button");
//         deleteBtn.textContent = "Delete";
//         console.log("deleted")
//         deleteBtn.addEventListener("click", () => deleteTask(index)); // Pass the index to the function

//         // --- EDIT BUTTON ---
//         const editBtn = document.createElement("button");
//         editBtn.textContent = "Edit";
//         editBtn.addEventListener("click", () => editTask(index))

//         li.appendChild(editBtn);
//         li.appendChild(deleteBtn);
//         taskdisplay.appendChild(li);

//     });
// }

// function deleteTask(index) {

//     todos.splice(index, 1)
//     displayMyTodos()
// }
// function editTask(index) {
//     const todo = todos[index];

//     task.value = todo.task;
//     category.value = todo.category;

//     newtodo.showModal();


//     todos.splice(index, 1);
//     displayMyTodos();
// }