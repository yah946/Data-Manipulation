import { employees } from './dataset.js';
function calculateAverageAge(){
    let average = 0;
    for (let i=0 ; i<employees.length ; i++){
        average += employees[i].age;
    }
    return average/employees.length;
}

console.log(calculateAverageAge());