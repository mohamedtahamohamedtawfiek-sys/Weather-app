let btnAddTask = document.querySelector('#addTask');
let taskInput = document.querySelector('#task-input');
let taskPriority = document.querySelector('#task-priority');
let taskContainer = document.querySelector('#tasks-container');
let remove = document.querySelector(".remove");
let clearAll = document.getElementById('clear-all-btn');
const weatherTemp = document.getElementById('weather-temp');
const weatherDesc = document.getElementById('weather-desc');
class Task {
  constructor(title, priority) {
    this.id = Date.now();
    this.title = title;
    this.priority = priority;
    this.isCompleted = false;
  }
}

class App {
  constructor() {
    const data = localStorage.getItem('tasks');
    const savedTasks = (data && data != 'undefined') ? JSON.parse(data) : [];
    this.tasks = savedTasks;
    this.renderTasks();
    this.fetchWeather();
  }

  addTask(title, priority) {
    const T = new Task(title, priority);
    this.tasks.push(T);
    this.renderTasks();
  }

  renderTasks() {
    taskContainer.innerHTML = "";
    this.tasks.forEach((task) => {
      taskContainer.innerHTML += `
        <div class="bg-danger-subtle shadow rounded-3 d-flex justify-content-between p-3 m-3 align-items-center">
            <h4 class="heading m-0">${task.title}</h4>
            <span class="badge bg-dark">${task.priority}</span>
            <button onclick="window.app.deleteTask(${task.id})" class="btn btn-outline-danger btn-sm">delete</button>
        </div>
      `;
    });
    localStorage.setItem('tasks',JSON.stringify(this.tasks));
  }

  deleteTask(id) {
    this.tasks = this.tasks.filter(task => task.id !== id);
    this.renderTasks();
  }


  async fetchWeather() {
    try {
      const response = await fetch('https://api.open-meteo.com/v1/forecast?latitude=28.0871&longitude=30.7618&current_weather=true');
      const data = await response.json();
      const temp = Math.round(data.current_weather.temperature);
      document.getElementById('weather-city').textContent = "المنيا";
      weatherTemp.textContent = `${temp}°C`;
      weatherDesc.textContent = "الطقس الحالي في المنيا";
    } catch (err) {
      weatherDesc.textContent = " متعذر جلب بيانات الطقس";
    }
  }
}

window.app = new App();

btnAddTask.addEventListener("click", function(e) {
  e.preventDefault();
  if (taskInput.value.trim() === "") {
    remove.classList.remove('d-none');
    remove.innerHTML = `<h4 class="bg-danger p-2 m-2 shadow rounded-3 text-center text-white">Please Enter The Task Name</h4>`;
  } else {
    remove.classList.add('d-none');
    window.app.addTask(taskInput.value, taskPriority.value);
    taskInput.value = "";
  }
});

 clearAll.addEventListener('click',function(){
  app.tasks = [];
  app.renderTasks();
 })
