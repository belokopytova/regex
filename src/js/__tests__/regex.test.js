import Validator from "../regex.js";

describe("Validator.validateUsername", () => {
  test("правильные имена", () => {
    const validNames = [
      "John",      
      "Anna-1s",   
      "Bella_12t",    
      "A1B2C3s"     
    ];

    validNames.forEach(name => {
      const result = new Validator(name).validateUsername();
      console.log(name, result);
      expect(new Validator(name).validateUsername()).toBe(true);
    });
  });

  test("недопустимые символы", () => {
    const invalidNames = [
      "John!",      
      "Аня123",    
      "Bob@home",
      "Anna-",   
      "Tom BBB"    
    ];

    invalidNames.forEach(name => {
      expect(new Validator(name).validateUsername()).toBe(false);
    });
  });

  test("имя начинается или заканчивается цифрой, _ или - : неправильны", () => {
    const invalidNames = [
      "1John",  
      "-Anna", 
      "_Bob",   
      "Anna1",  
      "Alina-", 
      "Bobbb_"    
    ];

    invalidNames.forEach(name => {
      expect(new Validator(name).validateUsername()).toBe(false);
    });
  });

  test("более трёх цифр подряд", () => {
    const invalidNames = [
      "John1234",
      "Ivan-5678",
      "Tom_0000"
    ];

    invalidNames.forEach(name => {
      expect(new Validator(name).validateUsername()).toBe(false);
    });
  });

    test("имена с более чем 3 цифрами подряд неправильно", () => {
    const invalidNames = [
      "Anna1234",    
      "Alice-5678",  
      "Bob_0000000",    
      "q12345Y898"   
    ];

    invalidNames.forEach(name => {
      expect(new Validator(name).validateUsername()).toBe(false);
    });
  });

  test("имена с 3 или менее цифрами подряд - правильно", () => {
    const validNames = [
      "Anna123anna",   
      "A1B2C3v",    
      "Alex_12s",   
      "Tom-1p"     
    ];

    validNames.forEach(name => {
      expect(new Validator(name).validateUsername()).toBe(true);
    });
  });

});