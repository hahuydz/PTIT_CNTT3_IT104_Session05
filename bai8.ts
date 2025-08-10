class Book {
    constructor(
        private id: number,
        private title: string,
        private author: string
    ) {}

    getTitle(): string { return this.title; }
    getInfo(): string {
        return `ID: ${this.id}, Title: ${this.title}, Author: ${this.author}`;
    }
}

class Library {
    private books: Book[] = [];

    addBook(book: Book): void { this.books.push(book); }

    // Tìm kiếm sách theo tên
    findBooksByTitle(title: string): void {
        const results = this.books.filter(
            b => b.getTitle().toLowerCase().includes(title.toLowerCase())
        );
        if (results.length > 0) {
            console.log(`Tìm thấy ${results.length} quyển sách:`);
            results.forEach(b => console.log(b.getInfo()));
        } else {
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
