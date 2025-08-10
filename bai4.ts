class Vehicle {
    public name: string;
    protected year: number;
    private company: string;
    public readonly id: number;

    constructor(id: number, name: string, year: number, company: string) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }

    printInfo(): void {
        console.log(`ID: ${this.id}, Tên: ${this.name}, Năm: ${this.year}, Hãng: ${this.company}`);
    }
}

// Tạo thực thể và in thông tin
const v = new Vehicle(1, "Model X", 2024, "Tesla");
v.printInfo();
