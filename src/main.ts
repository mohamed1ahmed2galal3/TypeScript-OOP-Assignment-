// point 1
class User {
  // modification in the User class to add a private property for notebooks
  private notebooks: NoteBook[] = [];

  constructor(
    public id: number,
    public name: string,
    public email: string,
    public password: string,
    public age: number,
    public phone: string,
  ) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    if (age < 18 || age > 60) {
      throw new Error("Age must be between 18 and 60");
    }
    this.age = age;
    this.phone = phone;
  }

  displayInfo(): void {
    console.log(`User ID: ${this.id}`);
    console.log(`Name: ${this.name}`);
    console.log(`Email: ${this.email}`);
    console.log(`Age: ${this.age}`);
    console.log(`Phone: ${this.phone}`);
  }

  // add methods to manage notebooks
  addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
    console.log(`Notebook "${notebook.name}" added successfully`);
  }
  // preview of all notebooks
  displayNotebooks(): void {
    console.log(`User ${this.name} has the following notebooks:`);
    this.notebooks.forEach((notebook) => {
      console.log(`- ${notebook.name}`);
    });
  }
}

const user1 = new User(
  1,
  "John Doe",
  "john.doe@example.com",
  "password123",
  25,
  "123-456-7890",
);
user1.displayInfo();
// const user2 = new User(
//   1,
//   "John Doe",
//   "john.doe@example.com",
//   "password123",
//   10,
//   "123-456-7890",
// );
// user2.displayInfo();

// =======================================================
// Point 2
class Admin extends User {
  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    age: number,
    phone: string,
  ) {
    super(id, name, email, password, age, phone);
  }

  manageNotes(): void {
    console.log("Admin is managing notes");
  }
}

const admin1 = new Admin(
  2,
  "Mohamed",
  "Mohamed@example.com",
  "admin123",
  20,
  "01012345678",
);
console.log("=======================================");

admin1.displayInfo();
console.log("=======================================");
admin1.manageNotes();
// =======================================================
// Point 3
class Note {
  constructor(
    public id: number,
    public title: string,
    public content: string,
    public author: User,
  ) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
  }

  preview(): string {
    return `${this.author.name}: ${this.content.substring(0, 20) + "..."}`;
  }
}

console.log("=======================================");

const note1 = new Note(
  1,
  "TypeScript",
  "Learning TypeScript OOP is very important for developers",
  user1,
);

console.log(note1.preview());

// point 4
class NoteBook {
  private notes: Note[] = [];

  constructor(public name: string) {}

  addNote(note: Note): void {
    this.notes.push(note);
    console.log(`Note "${note.title}" added successfully`);
  }

  removeNote(noteId: number): void {
    const index = this.notes.findIndex((note) => note.id === noteId);

    if (index !== -1) {
      this.notes.splice(index, 1);
      console.log("Note removed successfully");
    } else {
      console.log("Note not found");
    }
  }

  displayNotes(): void {
    this.notes.forEach((note) => {
      console.log(note.preview());
    });
  }
}

console.log("\n========== NOTEBOOK TEST ==========");

// 1. Create Notebook
const notebook1 = new NoteBook("Programming Notes");

// 2. Create Notes
const note2 = new Note(
  2,
  "JavaScript",
  "JavaScript is an important programming language",
  user1,
);

const note3 = new Note(
  3,
  "TypeScript",
  "TypeScript adds static typing to JavaScript",
  user1,
);

// 3. Add Notes
notebook1.addNote(note1);
notebook1.addNote(note2);
notebook1.addNote(note3);

// 4. Display Notes
console.log("\n--- All Notes ---");
notebook1.displayNotes();

// 5. Remove Note
console.log("\n--- Remove Note 2 ---");
notebook1.removeNote(2);

// 6. Display Notes Again
console.log("\n--- Notes After Deletion ---");
notebook1.displayNotes();

// 7. Try Removing Non-existing Note
console.log("\n--- Remove Note 10 ---");
notebook1.removeNote(10);

// ===========================================
// point 5
// modification in the User class to add a method for updating user notebooks

// test the new methods
const notebook2 = new NoteBook("University Notes");
const notebook3 = new NoteBook("Personal Notes");

console.log("\n========== USER NOTEBOOKS TEST ==========");
user1.addNotebook(notebook1);
user1.addNotebook(notebook2);
user1.addNotebook(notebook3);

user1.displayNotebooks();

// point 6

// test point 6
const user2 = new User(
  3,
  "Ahmed",
  "ahmed@example.com",
  "password123",
  22,
  "01098765432",
);

const note4 = new Note(
  4,
  "React",
  "React is a JavaScript library for building user interfaces",
  user2,
);

console.log(note4.preview());

// point 7
// Generic class for managing storage of items

class StorageM<T> {
  private items: T[] = [];
  addItem(item: T): void {
    this.items.push(item);
    console.log("Item added successfully");
  }

  removeItem(item: T): void {
    const index = this.items.indexOf(item);
    if (index !== -1) {
      this.items.splice(index, 1);
      console.log("Item removed successfully");
    } else {
      console.log("Item not found");
    }
  }

  getAllItems(): T[] {
    return this.items;
  }
}

console.log("\n========== STORAGE TEST ==========");
const userStorage = new StorageM<User>();

userStorage.addItem(user1);
userStorage.addItem(user2);

console.log(userStorage.getAllItems());

const noteStorage = new StorageM<Note>();

noteStorage.addItem(note1);
noteStorage.addItem(note2);

console.log(noteStorage.getAllItems());
