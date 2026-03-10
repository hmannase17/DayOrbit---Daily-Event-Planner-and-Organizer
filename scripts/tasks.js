// General Task Class (Actually , prototype under the hood)
const PRIORITYMAX = 5

class Task {
    static counter = 0;

    constructor(title, category, priority, dueDate){
        this.createdAt = new Date();
        this.title = title;
        this.category = category;
        this.priority = priority;
        this.dueDate = dueDate;
        this.completed = false;
        this.delayDays = 0;
        this.revision = 1;

        Task.counter++;
        this.id = this.createID();
    }

    createID(){
        const day = String(this.createdAt.getDate()).padStart(2,'0');
        const month = String(this.createdAt.getMonth()+1).padStart(2,'0');
        const year = this.createdAt.getFullYear();

        const date = `${day}${month}${year}`;
        return `${date}-${this.priority}-${Task.counter}`;
    }

    complete(){
        this.completed = true;
    }

    delay(days){
        this.delayDays += days;
    }
}

// tasks array of objects
let tasks = []

// Now LOGiC 
// let addTaskSubmitBtn = document.getElementById("addTaskSubmitBtn")
let taskForm = document.getElementById("task-form")
let taskDiv = document.getElementById("task-cards-div")

taskForm.addEventListener('submit' , function(event){
    event.preventDefault(); // stops page refresh

    const title = document.getElementById("title").value;
    const category = document.getElementById("category").value;
    const dueDate = document.getElementById("dueDate").value;
    const priority = document.getElementById("priority").value  // change this , it is temporary

    let tempTask = new Task(title, category, priority ,dueDate)
    tasks.push(tempTask)

    // Display in the page
    let tempDiv = createTaskSlide(tempTask)
    taskDiv.appendChild(tempDiv)

    // reset the values
    taskForm.reset();

    // Close the popup-form
    let formOverlay = document.getElementById("form-overlay")
    formOverlay.classList.add("hidden");
});

function createTaskSlide(tempTask){
    let div = document.createElement("div")
    div.classList.add("task-card")  // for CSS

    div.innerHTML = `
    <p>ID: ${tempTask.id}</p>
    <p>Title: ${tempTask.title}</p>
    <p>Category: ${tempTask.category}</p>
    <p>Created: ${tempTask.createdAt.toLocaleDateString()}</p>
    <p>Priority: ${tempTask.priority}</p>`;

    return div
}

// FORM FOR NEW TASK
let addTaskBtn = document.getElementById("add-task")
let formOverlay = document.getElementById("form-overlay")
let closeBtn = document.getElementById("close-form");

addTaskBtn.addEventListener("click" , function(){
    formOverlay.classList.remove("hidden")
});

closeBtn.addEventListener("click", function(){
    formOverlay.classList.add("hidden");
});

// ADD CATEGORY BUTTON
let categoryBtn = document.getElementById("add-category-btn")
let categoryFormOverlay = document.getElementById("category-form-overlay")
let categoryCloseBtn = document.getElementById("category-close-form");

categoryBtn.addEventListener("click" , function(){
    // hide the previous form
    formOverlay.classList.add("hidden");
    
    categoryFormOverlay.classList.remove("hidden")
});

categoryCloseBtn.addEventListener("click", function(){
    categoryFormOverlay.classList.add("hidden");
    
    // show the add task form
    formOverlay.classList.remove("hidden")
});

// LOGiC
let categoryForm = document.getElementById("category-form");

categoryForm.addEventListener("submit", function(e){
    e.preventDefault();   // to prevent refresh

    let title = document.getElementById("category-title").value.trim();
    let categoryDropbox = document.getElementById("category");

    // check if category already exists
    for(let option of categoryDropbox.options){
        if(option.value.toLowerCase() === title.toLowerCase()){
            let span = document.getElementById("cateogory-error-message");
            span.textContent = "Category already exists";
            return;
        }
    }

    let newOption = document.createElement("option");
    newOption.value = title;
    newOption.textContent = title;

    categoryDropbox.appendChild(newOption);

    // hide the popup now
    categoryFormOverlay.classList.add("hidden")
    // show the task form
    formOverlay.classList.remove("hidden")

    // auto-select the new category
    categoryDropbox.value = title;

    // reset input
    document.getElementById("category-title").value = "";
});