import { employees } from './dataset.js';
function getLastEmployeeLastName(){
    return employees[4].department;
}

console.log(getLastEmployeeLastName());