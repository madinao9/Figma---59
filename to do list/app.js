
document.addEventListener('DOMContentLoaded', () =>{
    const tascInput = document.getElementById
    ('task-input');
const addTascBtn =document.getElementById
('add-task-btn');
const tasklist =document.getElementById
('task-list');
const toggleEmptyState = () => {
    enptyImage.style.display = tasklist.children,
    length === 0 ? 'block' : 'none';
}
const addTask = (event) =>{
    event.preventDefault();
    const TaskText = taskInput.value.trim();
    if(!taskText){
        return;
    }
    const li = document.createElement('li');
li.innerHTML ='
<input type="checkbox" class="checkbox">
<span>$(taskText)</span>
<div class ="task-buttons" >
<button class="edit-btn"><i
class="fa-solid fa-pen"></i></button>
<button class="delete-btn"><i
class="fa-solid fa-trash"></i></button>
</div>
';





    li.textContent =taskText;
    tasklist.appendChild('li');
    taskInput.value = '';
    toggleEmptyState();
};
addTascBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', (e) =>{
    if(e.key === 'Enter'){
        addTask(e);
    }
});
})