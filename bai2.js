"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Định nghĩa lớp Student
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
// Khai báo mảng chứa các sinh viên
let students = [];
// Tạo thực thể sinh viên và lưu vào mảng
students.push(new Student(1, 20, "student1@example.com"));
students.push(new Student(2, 21, "student2@example.com"));
students.push(new Student(3, 22, "student3@example.com"));
// Duyệt mảng và in ra thông tin sinh viên
for (let student of students) {
    console.log(`ID: ${student.id}, Tuổi: ${student.age}, Email: ${student.email}`);
}
//# sourceMappingURL=bai2.js.map