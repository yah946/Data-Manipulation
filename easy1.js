import { employees } from './dataset.js';
function getFirstEmployeeFirstName(){
    return employees[0].firstName;
}

console.log(getFirstEmployeeFirstName());