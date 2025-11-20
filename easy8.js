import { employees } from './dataset.js';
function countEmployeesInDepartment(){
    let indice = 0;
    for (let i=0 ;i<employees.length;i++ ){
        if(employees[i].department==="Développement"){
            indice++;
        }
    }
    return indice;
}

console.log(countEmployeesInDepartment());