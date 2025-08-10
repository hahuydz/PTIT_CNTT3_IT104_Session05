class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    // Getter
    getWidth() { return this.width; }
    getHeight() { return this.height; }

    // Setter
    setWidth(width: number) { this.width = width; }
    setHeight(height: number) { this.height = height; }

    // Tính diện tích
    area(): number { return this.width * this.height; }

    // Tính chu vi
    perimeter(): number { return 2 * (this.width + this.height); }
}

// Khởi tạo đối tượng
let rect = new Rectangle(5, 10);

// In thông tin ban đầu
console.log(`Chiều rộng: ${rect.getWidth()}, Chiều dài: ${rect.getHeight()}`);
console.log(`Chu vi: ${rect.perimeter()}, Diện tích: ${rect.area()}`);

// Cập nhật kích thước
rect.setWidth(8);
rect.setHeight(12);

// In thông tin sau cập nhật
console.log(`\nSau cập nhật -> Chiều rộng: ${rect.getWidth()}, Chiều dài: ${rect.getHeight()}`);
console.log(`Chu vi: ${rect.perimeter()}, Diện tích: ${rect.area()}`);
