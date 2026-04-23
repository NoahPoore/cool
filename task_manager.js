// TASK MANAGER


// Menu displayed to the user (template literal for line breaks)
const menu = `TASK MANAGER


What would you like to do (Please enter one of the options below):
"TASKS" - Display All Tasks
"NEW" - Add A New Task
"REMOVE" - Remove A Task
"CLOSE" - Close The Task Manager
`;


// Array for storing tasks
const tasks = [
  `Charge MacBook`,
  `Master JavaScript`
];


// For displaying tasks to the user
let showTasks = ``;


// For storing the value of a new task
let newTask;


// For storing the number of the task to be removed
let num;


// For storing the value of the removed task
let removed;


// Displays the menu and captures user input
let userInput = prompt(menu);


// Loop: keeps showing the menu until the user types "CLOSE"
while (userInput !== `CLOSE`) {
// ====== TASKS ====
if (userInput === 'TASKS') {
  showTasks = "YOUR TASKS: \n";
for (let i = 0; i < tasks.length; i++) {
  showTasks += (i + 1) + "." + tasks[i] + "\n";
}
alert(showTasks);
}
// ==== NEW ====
else if (userInput === 'NEW') {
  newTask = prompt("Enter a new task:");
  tasks.push(newTask);

  alert(`Task ${newTask} added.`);
} else if (userInput === 'REMOVE') {

  //Show numbered list first
  showTasks = "Select a task number to remove:\n\n";

  for (let i = 0; i < tasks.length; i++){
    showTasks += (i+1) + "." + tasks[i] + "\n";
  }

  num = parseInt(prompt(showTasks));

  // Convert to 0 based index
  removed = tasks.splice(num -1,1);

  alert(`Task"${removed}" removed.`);
}
else {
  alert("invalid option. Please try agin.");
}
userInput=prompt(menu);
}
// User has exited the program
alert(`Thank you for using the Task Manager`);
