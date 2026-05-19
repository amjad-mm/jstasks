let usernames = prompt("enter your user name")
let ages = Number(prompt("enter your age"))
let roles = prompt(" enter your role")


let obj ={
    username: usernames,
    role:     roles,
    age:     ages,
}

function welcome(obj){
    console.log("welcome"+obj.username+" ,Role:"+obj.role)
}
welcome()