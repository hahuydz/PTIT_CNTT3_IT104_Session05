class Book {
    constructor(
        private id: number,
        private title: string,
        private author: string
    ) {}

    getInfo(): string {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void {
        this.books.push(book);
    }

    showBooks(): void {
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
