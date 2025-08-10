"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    // Getter
    getWidth() { return this.width; }
    getHeight() { return this.height; }
    // Setter
    setWidth(width) { this.width = width; }
    setHeight(height) { this.height = height; }
    // Tính diện tích
    area() { return this.width * this.height; }
    // Tính chu vi
    perimeter() { return 2 * (this.width + this.height); }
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
//# sourceMappingURL=bai5.js.map