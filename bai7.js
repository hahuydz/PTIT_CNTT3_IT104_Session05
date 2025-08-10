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
    getId() { return this.id; }
    updateInfo(title, author) {
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
}
class Library {
    books = [];
    addBook(book) { this.books.push(book); }
    updateBookById(id, title, author) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(title, author);
            console.log(` Đã cập nhật sách ID ${id}`);
        }
        else {
            console.log(` Không tìm thấy sách ID ${id}`);
        }
    }
    showBooks() { this.books.forEach(b => console.log(b.getInfo())); }
}
// Tạo thư viện và thêm sách
let library = new Library();
library.addBook(new Book(1, "Book A", "Author A"));
library.addBook(new Book(2, "Book B", "Author B"));
library.addBook(new Book(3, "Book C", "Author C"));
// Sửa thông tin sách ID 2
library.updateBookById(2, "Updated Book B", "Updated Author B");
// In danh sách sách
library.showBooks();
//# sourceMappingURL=bai7.js.map