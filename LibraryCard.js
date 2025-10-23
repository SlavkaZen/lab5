export class LibraryCard {

  #readerName;
  #bookCount;
  #isActive;

  constructor(readerName = 'Неизвестно', bookCount = 0, isActive = true) {
    this.#readerName = readerName;
    this.#bookCount = bookCount;
    this.#isActive = isActive;
  }

 
  get readerName() {
    return this.#readerName;
  }

  set readerName(value) {
    if (typeof value === 'string') {
      this.#readerName = value;
    } else {
      console.error('readerName должен быть строкой');
    }
  }

  get bookCount() {
    return this.#bookCount;
  }

  set bookCount(value) {
    if (typeof value === 'number' && value >= 0) {
      this.#bookCount = value;
    } else {
      console.error('bookCount должен быть неотрицательным числом');
    }
  }

  get isActive() {
    return this.#isActive;
  }

  set isActive(value) {
    if (typeof value === 'boolean') {
      this.#isActive = value;
    } else {
      console.error('isActive должен быть булевым значением');
    }
  }

 
  show() {
    console.log(`Имя читателя: ${this.#readerName}`);
    console.log(`Количество книг: ${this.#bookCount}`);
    console.log(`Активен: ${this.#isActive}`);
  }


  delete() {
    this.#readerName = null;
    this.#bookCount = null;
    this.#isActive = null;
  }


  copy() {
    return this;
  }


  #deactivateIfOverdue() {
    if (this.#bookCount > 10) {
      this.#isActive = false;
    }
  }

  static clone(originalCard) {
  if (!(originalCard instanceof LibraryCard)) {
    console.error("Аргумент должен быть экземпляром LibraryCard");
    return null;
  }
  return new LibraryCard(
    originalCard.readerName,
    originalCard.bookCount,
    originalCard.isActive
  );
}}