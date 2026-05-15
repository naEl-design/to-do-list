function AddTask(){

    //add
     let taskText = document.getElementById("taskInput").value
     
     if( taskText === ""){
        alert("Add something")
        return
     }
     let li = document.createElement("li")
     li.innerText = taskText
     document.getElementById("taskList").appendChild(li)

     //delete
     let btn = document.createElement("button")
     btn.innerText = "Delete"
     btn.onclick = function(){
        li.remove()
     }
      li.appendChild(btn)
}




























