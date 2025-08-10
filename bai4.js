"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    id;
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    printInfo() {
        console.log(`ID: ${this.id}, Tên: ${this.name}, Năm: ${this.year}, Hãng: ${this.company}`);
    }
}
// Tạo thực thể và in thông tin
const v = new Vehicle(1, "Model X", 2024, "Tesla");
v.printInfo();
//# sourceMappingURL=bai4.js.map