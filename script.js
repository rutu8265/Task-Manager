// Function to add a task
function addTask() {
    // Get the value from input box
    let taskInput = document.getElementById("taskInput");
    let taskText = taskInput.value;

    // If input is empty, stop the function
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item (li)
    let li = document.createElement("li");

    // Add the task text inside li
    li.innerHTML = taskText;

    // When user clicks the task, mark it as completed
    li.onclick = function () {
        li.classList.toggle("completed");
    };

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";

    // Delete the task when delete button is clicked
    deleteBtn.onclick = function () {
        li.remove();
    };

    // Add delete button inside li
    li.appendChild(deleteBtn);

    // Add li to the list
    document.getElementById("taskList").appendChild(li);

    // Clear input box
    taskInput.value = "";
}