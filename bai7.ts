class Book {
    constructor(
        private id: number,
        private title: string,
        private author: string
    ) {}

    getId(): number { return this.id; }
    updateInfo(title: string, author: string): void {
        this.title = title;
        this.author = author;
    }
    getInfo(): string {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void { this.books.push(book); }

    updateBookById(id: number, title: string, author: string): void {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.updateInfo(title, author);
            console.log(` Đã cập nhật sách ID ${id}`);
        } else {
            console.log(` Không tìm thấy sách ID ${id}`);
        }
    }

    showBooks(): void { this.books.forEach(b => console.log(b.getInfo())); }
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
