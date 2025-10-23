

export class StudentLibraryCard extends LibraryCard {
  #isScholarshipHolder;

  constructor(readerName, bookCount, isActive, isScholarshipHolder = false) {
    super(readerName, bookCount, isActive);
    this.#isScholarshipHolder = isScholarshipHolder;
  }

 
  get isScholarshipHolder() {
    return this.#isScholarshipHolder;
  }

  set isScholarshipHolder(value) {
    if (typeof value === 'boolean') {
      this.#isScholarshipHolder = value;
    } else {
      console.error('isScholarshipHolder должен быть булевым значением');
    }
  }


  show() {
    super.show();
    console.log(`Стипендиат: ${this.#isScholarshipHolder}`);
  }


  delete() {
    super.delete();
    this.#isScholarshipHolder = null;
  }


  copy() {
    return this;
  }


  static clone(card) {
    if (!(card instanceof StudentLibraryCard)) {
      console.error("Ожидался экземпляр StudentLibraryCard");
      return null;
    }
    return new StudentLibraryCard(
      card.readerName,
      card.bookCount,
      card.isActive,
      card.isScholarshipHolder
    );
  }
}
