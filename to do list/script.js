const myForm = document.getElementById('task-form')


let taskArray = [];


const statsElement = document.getElementById('numbers')

function updateStats() {
    const currentTotal = taskArray.length;
    const currentCompleted = taskArray.filter(t => t.completed).length;

    let percentage = (currentTotal > 0) ? (currentCompleted / currentTotal) * 100 : 0;

    statsElement.textContent = `${currentCompleted} / ${currentTotal}`;


    const progressBar = document.getElementById('progress');
    progressBar.style.width = `${percentage}%`;
}

function createDOMElement(task) {
    const textSpan = document.createElement('span');
    textSpan.textContent = task.text;

    let newLi = document.createElement('li');
    newLi.classList.add('task-item');

    const checkedButton = document.createElement('input');
    checkedButton.type = 'checkbox';
    checkedButton.classList.add('checked-btn');

    checkedButton.checked = task.completed;

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'X';
    deleteButton.classList.add('delete-btn');

    newLi.appendChild(checkedButton);
    newLi.appendChild(textSpan);
    newLi.appendChild(deleteButton);

    newLi.dataset.id = task.id;

    

    deleteButton.addEventListener('click', function() {

        const isCompleted = newLi.querySelector('.checked-btn').checked;
        const taskIdToRemove = Number(newLi.dataset.id);

        taskArray = taskArray.filter(t => t.id !== taskIdToRemove);
        saveToLocal()


        updateStats();

        newLi.remove();
    })

    checkedButton.addEventListener('click', function() {
        
        const listItem = this.parentElement;
        listItem.classList.toggle('completed')


        
        
        const taskId = Number(newLi.dataset.id);
        const taskIndex = taskArray.findIndex(t => t.id === taskId);

        if(taskIndex > -1) {
            taskArray[taskIndex].completed = this.checked;
            saveToLocal()

            updateStats()
        }
    })

    return newLi;
}



myForm.addEventListener('submit', event =>{
    event.preventDefault();
    addTask();
})


function addTask() {
    const inputElement = document.getElementById('task-input');
    const enteredText = inputElement.value.trim();

    const list = document.getElementById('task-list');
    
    if (enteredText === '') {
        console.log("input empty");
        return;
    } 

    const newTaskObject = {
        id: Date.now(),
        text: enteredText,
        completed: false
    }
    
    taskArray.push(newTaskObject);

    const taskElement = createDOMElement(newTaskObject)

    list.appendChild(taskElement);
    
    saveToLocal();

    inputElement.value = '';

    updateStats();
    
    

}

function loadFromLocal() {
    const rawData = localStorage.getItem('task');

    if (rawData) {
        const loadedTasks = JSON.parse(rawData);

        taskArray = loadedTasks;



        taskArray.forEach(task => {
            const taskElement = createDOMElement(task);
            document.getElementById('task-list').appendChild(taskElement);

            if (task.completed) {
                
                taskElement.classList.add('completed');
            }
        });
        updateStats()
    }
}

function saveToLocal() {
    const taskJSON = JSON.stringify(taskArray);

    localStorage.setItem('task', taskJSON);
}

loadFromLocal()






