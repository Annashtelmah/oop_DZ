export class Person {
  #birthday;
  constructor(firstName, lastName, birthday) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.#birthday = birthday;
  }
  get birthday() {
    return this.#birthday;
  }
  getFullName() {
    return this.firstName + " " + this.lastName;
  }
  getAge() {
    const currentDate = new Date();
    const birthDate = new Date(this.birthday);
    let age = currentDate.getFullYear() - birthDate.getFullYear();

    if (
      currentDate.getMonth() < birthDate.getMonth() ||
      (currentDate.getMonth() === birthDate.getMonth() &&
        currentDate.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    switch (age % 10) {
      case 1:
        return `${age} год`;
      case 2:
      case 3:
      case 4:
        return `${age} года`;
      default:
        return `${age} лет`;
    }
  }
}


