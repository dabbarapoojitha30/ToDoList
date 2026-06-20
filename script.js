const inputbox=document.getElementById("inputBox");
const listContainer=document.getElementById("list-container");
function AddTask(){
    if(inputbox.value===''){
        alert("Enter task");
    }
    else{
        let li=document.createElement("li");
        li.innerHTML=inputbox.value;
        listContainer.appendChild(li);
        let editBtn=document.createElement("span");
        editBtn.innerHTML="✏️";
        editBtn.className="edit";

        let deleteBtn=document.createElement("span");
        deleteBtn.innerHTML="×";
        deleteBtn.className="delete";

        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
    }
    inputbox.value="";
    saveData();
}
listContainer.addEventListener("click", function(e){
    if(e.target.tagName==="LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.className==="delete"){
        e.target.parentElement.remove();
        saveData();
    }

    else if(e.target.className==="edit"){
        let li = e.target.parentElement;

        let newText = prompt(
            "Edit task:",
            li.firstChild.textContent
        );

        if(newText && newText.trim()!==""){
            li.firstChild.textContent = newText;
            saveData();
        }
    }
},false);

function saveData(){
    localStorage.setItem("data",listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML=localStorage.getItem("data");
}
showTask();