# OOP Assignment (TypeScript)

A simple TypeScript project demonstrating Object-Oriented Programming concepts—classes, encapsulation, inheritance, composition, and generics—through a note-taking system.

## Project Structure

```text
.
├── src/
│   └── main.ts         # OOP classes and sample tests
├── dist/               # Compiled JavaScript output (ignored by Git)
├── tsconfig.json       # TypeScript configuration (ES6, strict mode)
├── UML Diagram.jpeg    # Class diagram
└── .gitignore
```

## Classes Overview

- **`User`** – Stores user details (`id`, `name`, `email`, `password`, `age` validated between 18 and 60, `phone`) and manages a private list of notebooks (`displayInfo`, `addNotebook`, `displayNotebooks`).
- **`Admin`** – Extends `User` and adds `manageNotes()`.
- **`Note`** – Represents a note with `id`, `title`, `content`, and an `author` (`User`), plus a `preview()` method.
- **`NoteBook`** – Manages a private collection of `Note` objects (`addNote`, `removeNote`, `displayNotes`).
- **`StorageM<T>`** – Generic storage class for managing items of any type (`addItem`, `removeItem`, `getAllItems`).

## UML Diagram

![UML Diagram](./UML%20Diagram.jpeg)

## How to Run

### Prerequisites

- [Node.js](https://nodejs.org/)
- TypeScript compiler (`npm install -g typescript`)

### Compile & Execute

```bash
# Compile TypeScript to dist/
tsc

# Run the compiled output
node dist/main.js
```
