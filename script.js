function AddTask(){

    // / Add
    let input = document.getElementById("taskInput").value

    if(input === ""){
        alert("Write something")
        return
    }
    let li = document.createElement("li")
    li.innerText = input
    document.getElementById("taskList").appendChild(li)
    // delete
    let btn = document.createElement("button")
    btn.innerText = "delete"
    btn.onclick = function(){
        li.remove()
    }
    
    document.getElementById("taskList").appendChild(btn)
   

}