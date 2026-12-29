const {signal, effect, computed }  = require('./signals')

const count = signal(1);
const mycount = signal(1);

const doubled = computed(() => count.value * 2);

function display(){
    console.log(`Display Function => Count: ${mycount.value}`);
}

effect(() => {
  display();
});

// Runs immediately, then re-runs automatically whenever count changes
effect(() => {
  console.log(`Count: ${count.value}, Doubled: ${doubled.value}`);
  // document.querySelector('#counter').textContent = doubled.value;
});
// Logs: "Count: 1, Doubled: 2"

mycount.value = 5;
// count.value = 6;
// Logs: "Count: 5, Doubled: 10"
