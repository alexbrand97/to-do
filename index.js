document.getElementById('add-task-button').addEventListener('click', function() {
    const taskInput = document.getElementById('task-input');
    const taskText = taskInput.value;

    if (taskText) {
        const li = document.createElement('li');

        // Creamos un checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.classList.add("check");

        // Creamos una etiqueta
        const label = document.createElement('span');
        label.textContent = taskText;

        // Creamos un botón para eliminar
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'X';
        deleteButton.style.marginLeft = '10px';
        deleteButton.className = 'delete-button';

        // Marcar la tarea como completada
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                label.style.textDecoration = 'line-through';
                label.style.color = 'gray';
            } else {
                label.style.textDecoration = 'none';
                label.style.color = 'black';
            }
        });

        // Eliminar la tarea
        deleteButton.addEventListener('click', function() {
            li.remove();
        });

        li.appendChild(checkbox);
        li.appendChild(label);
        li.appendChild(deleteButton);
        document.getElementById('task-list').appendChild(li);
        taskInput.value = '';
    } else {
        alert('Ingresa una tarea por favor.');
    }
});
