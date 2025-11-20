import { employees } from './dataset.js';
function hasEmployeesWithoutProjects(){
    let department = [];
    for (let i=0 ;i<4;i++ ){
        for (let j=0; j<employees.length;j++){
            department[i] = employees[j].department;
        }
    }
    return employees[indice];
}

console.log(hasEmployeesWithoutProjects());