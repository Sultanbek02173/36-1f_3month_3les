let obj = {
    name: 'Symyk',
    work: {
        userName: 'Geeks'
    }
};

console.log(obj.name);
console.log(obj.work.userName);

let title = document.getElementById('title');
let btn = document.getElementById('btn');
let inp = document.getElementById('inp');

// при нажатии кнопки

// btn.addEventListener('click', () => {
//     alert('Была нажата кнопка!');
//     document.body.style.backgroundColor = 'red';
// });

// при нажатии клавишы

btn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        alert(inp.value) // значение инпута
    }
});

inp.addEventListener('change', (event) => {
    console.log(event.target.value);
});

let formEl = document.getElementById('form');

formEl.addEventListener('submit', (e) => {
    e.preventDefault();

    let form = new FormData(formEl);

    let values = {};
    form.forEach((item, key) => {
        values[key] = item;
    })

    console.log(values);
})

let taskInp = document.getElementById('taskInp');
let taskBtn = document.getElementById('taskBtn');
let listTasks = document.getElementById('listTasks');


taskBtn.onclick = () => {
    let text = taskInp.value.trim();

    if(text){
        let li = document.createElement('li');
        let p = document.createElement('p');
        let deleteBtn = document.createElement('button');

        p.textContent = text;
        deleteBtn.textContent = "Удалить";
        li.appendChild(p);
        li.appendChild(deleteBtn);
        listTasks.appendChild(li);
        taskInp.value = ''
    }
}