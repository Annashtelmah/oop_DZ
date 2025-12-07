import { Worker } from "./modules/worker.js"

const worker1=new Worker("Анна","Штельмах","12-20-1988","Программист");
const worker2=new Worker("Иван","Иванов","10-05-2001","Учитель");
const worker3=new Worker("Петр","Петров","04-24-2001","Дизайнер");
const worker4=new Worker("Игнат","Игнатов","12-01-2000","Учитель");
const worker5=new Worker("Александр","Сидоров","10-20-1997","Шеф-повар");

worker1.ratePerson=2000;
worker2.ratePerson=3000;
worker3.ratePerson=4000;
worker4.ratePerson=500;

worker1.addDays(2);
worker1.addDays(5);
worker1.addDays(15);

worker2.addDays(10);
worker2.addDays(50);

worker3.addDays(20);
worker3.addDays(11);

worker4.addDays(0);
worker4.addDays(5);

worker5.addDays(20);
worker5.addDays(20);

console.log('Зарплата работников:');
console.log(`${worker1.getFullName()} - ${worker1.getSalary()} рублей`);
console.log(`${worker2.getFullName()} - ${worker2.getSalary()} рублей`);
console.log(`${worker3.getFullName()} - ${worker3.getSalary()} рублей`);
console.log(`${worker4.getFullName()} - ${worker4.getSalary()} рублей`);
console.log(`${worker5.getFullName()} - ${worker5.getSalary()} рублей`);


Worker.whoWorkedMore(worker1,worker2,worker3,worker4,worker5);
console.log('Самые младшие:');
Worker.whoIsYounger(worker1,worker2,worker3,worker4,worker5);



