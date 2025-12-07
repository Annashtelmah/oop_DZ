import { Person } from "./person.js";

export class Worker extends Person {
  #rate = 1000;
  #days = 0;

  constructor(firstName, lastName, birthday, position) {
    super(firstName, lastName, birthday);
    this.position = position;
  }

  set ratePerson(num) {
    if (typeof num === "number") {
      if (num >= this.#rate) {
        this.#rate = num;
      } else {
        console.log("Cтавка не поменялась для работника "+this.getFullName());
      }
    } else {
      console.log("Не число!");
    }
  }

  get ratePerson() {
    return this.#rate;
  }

  addDays(numDays) {
    if (typeof numDays === "number" && numDays > 0) {
      const currentDate = new Date();
      const daysInCurrentMonth = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        0
      ).getDate();
      let sumDays = this.#days + numDays;
      if (sumDays > daysInCurrentMonth) {
        console.log("Для работника "+this.getFullName()+" количество дней привышает " + daysInCurrentMonth+ ".Дни не добавлены");
      } else {
        this.#days = sumDays;
      }
    } else {
      console.log("Некорректное количество вводимых дней для работника "+this.getFullName());
    }
  }
  get workedDays() {
    return this.#days;
  }
  getSalary() {
    let zp = this.#rate * this.#days;
    const currentDate = new Date();
    const month = currentDate.getMonth();
    const birthDate = new Date(this.birthday);
    if (currentDate.getMonth() === birthDate.getMonth()) {
      zp = parseFloat((zp * 1.1).toFixed(2));
    }
    return zp;
  }

  static whoWorkedMore(...workers) {
    let err = false;
    if (workers.length === 0) {
      console.log("Не введено ни одного работника");
      return false;
    }
    const maxDays = Math.max(
      ...workers.map((obj) => {
        if (obj instanceof Worker) {
          return obj.workedDays;
        } else {
          err = true;
          return 0;
        }
      })
    );
    if (!err) {
      if (maxDays === 0) {
        console.log("В этом месяце никто не работал");
      } else {
        let result = workers.filter((obj) => obj.workedDays === maxDays);
        result.forEach((item) => {
          console.log(
            `Больше всех отработал ${item.getFullName()}. Количество рабочих дней - ${
              item.workedDays
            }`
          );
        });
      }
    }else{
        console.log("Некорректные данные");
    }
  }


static whoIsYounger(...workers){
    let err = false;
    if (workers.length === 0) {
      console.log("Не введено ни одного работника");
      return false;
    }
    const minAge = Math.min(
      ...workers.map((obj) => {
        if (obj instanceof Worker) {
          let age= parseInt(obj.getAge().match(/\d+/)[0], 10);
          return age;
        } else {
          err = true;
          return 1000;
        }
      })
    );
    if (!err) {
        let result = workers.filter((obj) => parseInt(obj.getAge().match(/\d+/)[0], 10) === minAge);
        result.forEach((item) => {
          console.log(`${item.getFullName()} ${item.getAge()}`);
        });
    }else{
        console.log("Некорректные данные");
    }
}

}
