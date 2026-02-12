const AddTodo1 = [{
    name: 'make dinner',
    dueDate: '2022-12-22'
},
{
    name: 'wash dishes',
    dueDate: '2022-09-22'
}];
renderTodolist();

function renderTodolist() {

    let AddTodo1HTML = '';
    AddTodo1.forEach(function (todoObject, index) {

        const { name, dueDate } = todoObject;
        const html = ` 
        <div>${name} </div>
        <div> ${dueDate}</div>
        <button class="delete-btn  js-delete-btn">Delete</button>
        `;
        AddTodo1HTML += html;
    })

  document.querySelector('.adddtopage')
    .innerHTML = AddTodo1HTML;

    document.querySelectorAll('.js-delete-btn')
        .forEach((deleteButton, index) => {
            deleteButton.addEventListener('click', () => {
                AddTodo1.splice( index , 1);
                renderTodolist();
            });
        });
}
// document.querySelector('.js-add-btn')
//     .addEventListener('click', () => {
//         AddTodo();
//     });
 
    document.querySelector('.js-add-btn')
  .addEventListener('click', () => {
    AddTodo();
  });


function AddTodo() {
    const input = document.querySelector('.todoinput');
    const name = input.value;

    const dateinputelement = document.querySelector('.js-duedate');
    const dueDate = dateinputelement.value;

    AddTodo1.push({
        name,
        dueDate
    });
    console.log(AddTodo1);

    input.value = '';
    renderTodolist();
}