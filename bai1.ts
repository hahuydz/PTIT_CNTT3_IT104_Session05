// Định nghĩa lớp Vehicle
class Vehicle {
    name: string;   // Tên phương tiện
    year: number;   // Năm sản xuất
    company: string; // Hãng xe

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}

// Tạo hai đối tượng từ lớp Vehicle
let vehicle1 = new Vehicle("Camry", 2020, "Toyota");
let vehicle2 = new Vehicle("Model S", 2023, "Tesla");

// Hàm in thông tin phương tiện
function printVehicleInfo(vehicle: Vehicle) {
    console.log(`Tên: ${vehicle.name}`);
    console.log(`Năm sản xuất: ${vehicle.year}`);
    console.log(`Hãng xe: ${vehicle.company}`);
}

// In thông tin của hai đối tượng
console.log("Thông tin phương tiện 1:");
printVehicleInfo(vehicle1);

console.log("\nThông tin phương tiện 2:");
printVehicleInfo(vehicle2);
