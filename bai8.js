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
    getTitle() { return this.title; }
    getInfo() {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
}
class Library {
    books = [];
    addBook(book) { this.books.push(book); }
    // Tìm kiếm sách theo tên
    findBooksByTitle(title) {
        const results = this.books.filter(b => b.getTitle().toLowerCase().includes(title.toLowerCase()));
        if (results.length > 0) {
            console.log(`Tìm thấy ${results.length} quyển sách:`);
            results.forEach(b => console.log(b.getInfo()));
        }
        else {
            console.log(" Không tìm thấy sách nào.");
        }
    }
}
// Tạo thư viện và thêm sách
let library = new Library();
library.addBook(new Book(1, "JavaScript Basics", "Author A"));
library.addBook(new Book(2, "TypeScript Mastery", "Author B"));
library.addBook(new Book(3, "Learn Java", "Author C"));
library.addBook(new Book(4, "Java Design Patterns", "Author D"));
library.addBook(new Book(5, "Python for Beginners", "Author E"));
// Tìm kiếm
library.findBooksByTitle("java");
//# sourceMappingURL=bai8.js.map