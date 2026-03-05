let todos =[
    {id:0, name:"choi game", isDone:true},
     {id:1, name:"da bong", isDone:false},
    {id:2, name:"nghe nhac", isDone:true},
];

//CRUD
// read: do het du lieu ten cong viec ra HTML
const renderData =()=>{
      //Lay the cha chua du lieu
      let listElement =document.getElementsByClassName("item")[0];
      console.log({listElement});
      //xoa du lieu cu
      listElement.innerHTML=``;
       //thuoc tinh tao ra 1 the moi 
       
       todos.forEach((todo)=>{
          let itemElement = document.createElement("li");
         //them noi dung
         itemElement.innerHTML=todo.name;
         //them vao DOM
        listElement.appendChild(itemElement);
      });


};
renderData();

//Creat: them du lieu
const handleAddTodo =()=>{
    let inputElement = document.getElementById("input_todo");
    let newName = inputElement.value;
    let newTodo ={
        id: Date.now(),
        name:newName,
        isDone:false,
    };
    todos.push(newTodo);
    renderData();

    inputElement.value="";
};
handleAddTodo();

//event
let buttonAddElement = document.getElementsByTagName("button")[0];
buttonAddElement.addEvenListener("click", handleAddTodo());