class Car {
  private engine: string;
  protected wheels: number = 4;
  readonly brand: string;

  constructor(brand: string, engine: string) {
    this.brand = brand;
    this.engine = engine;
  }
  
  drive(): void {
    console.log(`Wrooom! ${this.wheels} are spinning.`);
  }
}

const myCar = new Car('Nissan', 'V6');
myCar.drive();