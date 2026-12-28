class Observer{
    data = [];
    subscribers = [];

    subscribe(user){
        this.subscribers.push(user);
    }
    publish(message){
        this.data.push(message);
        this.broadcast();
    }
    broadcast(){
        this.subscribers.forEach(user=>{
            user.notify(this.data);
        })
    }
}

class User{
    id=""
    callbackFunc= null
    data = []
    constructor (id,cbf){
        this.id = id
        this.callbackFunc = cbf
    }
    notify(incoming){
        this.data = incoming
        this.callbackFunc(this.data)
    }
}

function updateDiv(data){
    const div = document.getElementById("myDiv");
    let list = "<ul>"
    data.forEach((item)=>{
        list = list + `<li>${item}</li>`
    })
    list = list + "</ul>";
    div.innerHTML = list;
}

function updateDivCount(data){
    const div = document.getElementById("myDivCount");
    div.innerHTML = data.length;
}

const obs = new Observer;
const user1 = new User("myDiv",updateDiv)
const user2 = new User("myDivCount",updateDivCount)
obs.subscribe(user1);
obs.subscribe(user2);

function publish(){
    const myinput = document.getElementById("myinput");
    obs.publish(myinput.value);
    myinput.value = "";
}
