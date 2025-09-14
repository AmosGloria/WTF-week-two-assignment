let task =[];

function toPriority(userInput){
   const n = Number(userInput);
   if (n >= 1 && n <= 5){
      return n;
   } else {
      return 3;
   }
}

const addTask = function (title, category, priorityInput) { 
    const taskTitle = String(title || "".trim() || "Untitled Task");
    const taskCategory = String(category || "".trim() || "General");
    const taskPriority = toPriority(priorityInput);
    const newTask = {
        title: taskTitle,
        category: taskCategory,
        priority: taskPriority
    };
    task.push(newTask);
    console.log(`Added task: "${taskTitle}" with priority ${taskPriority} in category "${taskCategory}".`);
}   
    
addTask("Buy milk", "Shopping", 2);
addTask("Read", "", "10");  
addTask("go to gym", "Health", 1);
addTask("go to court", "Legal", 4);

const removeTask = function (index) {
    if (index >= 0 && index < task.length) {
        const removedTask = task.splice(index, 1)[0];
        console.log(`Removed task: "${removedTask.title}"`);
    } else {
        console.log("Error: Invalid task index.");
    }  
} 

removeTask(0);

const toggleDone = function (index) {
    if (index >= 0 && index < task.length) {
        if (task[index].done === undefined) {   
            task[index].done = true;
        } else {
            task[index].done = !task[index].done;
        }   
        const status = task[index].done ? "completed" : "not completed";
        console.log(`Task "${task[index].title}" is now marked as ${status}.`);
    } else {
        console.log("Error: Invalid task index.");
    }
}

toggleDone(0);

const listTasks = function () {
    if (task.length === 0) {
        console.log("No tasks available.");
        return;
    }
    console.log("Task List:");
    task.forEach((t, index) => {
        const status = t.done ? "task is done" : "task is not done yet";
        console.log(`${index}. ${status} "${t.title}" (Category: ${t.category}, Priority: ${t.priority})`);
    });
}

listTasks();

function filterByCategory(category) {
    const filteredTasks = task.filter(t => t.category.toLowerCase() === category.toLowerCase());    
    if (filteredTasks.length === 0) {
        console.log(`No tasks found in category "${category}".`);
        return;
    }
    console.log(`Tasks in category "${category}":`);
    filteredTasks.forEach((t, index) => {
        const status = t.done ? "task is done" : "task is not done yet";
        console.log(`${index}. ${status} "${t.title}" (Priority: ${t.priority})`);
    }); 
}

filterByCategory("Health");

function summary() {
    const totalTasks = task.length;
    const completedTasks = task.filter(t => t.done).length;
    const pendingTasks = totalTasks - completedTasks;
    console.log(`Task Summary: Total Tasks: ${totalTasks}, Completed: ${completedTasks}, Pending: ${pendingTasks}`);
}

summary();

function promptPriority() {
    const input = prompt("Enter task priority (1-5):");
    const priority = toPriority(input);
    console.log(`Task priority set to ${priority}.`);
    return priority;
}   

promptPriority();

function seedDemo() {
      const demo = [
        { title: 'Study JS',        category: 'Study',  priority: 2 },
        { title: 'Buy groceries',   category: 'Home',   priority: 3 },
        { title: 'Fix small bug',   category: 'Work',   priority: 1 },
        { title: 'Evening jog',     category: 'Health', priority: 4 }
      ];
      for (let i = 0; i < demo.length; i++) {
        addTask(demo[i].title, demo[i].category, demo[i].priority);
      }
      listTasks();
    }

seedDemo();