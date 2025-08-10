"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    showBooks() {
        this.books.forEach(b => console.log(b.getInfo()));
    }
}
// Tạo 5 quyển sách
let book1 = new Book(1, "Book A", "Author A");
let book2 = new Book(2, "Book B", "Author B");
let book3 = new Book(3, "Book C", "Author C");
let book4 = new Book(4, "Book D", "Author D");
let book5 = new Book(5, "Book E", "Author E");
// Tạo thư viện và thêm sách
let library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
// Xem danh sách sách trong thư viện
library.showBooks();
//# sourceMappingURL=bai6.js.map