export default class Validator {
  constructor(name) {
    this.name = name;
  }

  validateUsername() {
    const name = this.name;


    if (!/^[a-zA-Z0-9_-]+$/.test(name)) return false;
    const firstChar = name[0];
    if (firstChar.match(/[\d_-]/)) return false;
    const lastChar = name[name.length - 1];
    if (lastChar.match(/[\d_-]/)) return false;
    if (/\d{4,}/.test(name)) return false;

    return true;
  }
}