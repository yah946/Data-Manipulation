import { employees } from './dataset.js';
function getHighestPaidEmployee(){
    let max = employees[0].salary;
    let indice = 0;
    for (let i=0 ;i<employees.length;i++ ){
        if(employees[i].salary>max){
            max=employees[i].salary;
            indice = i;
        }
    }
    return employees[indice];
}

console.log(getHighestPaidEmployee());