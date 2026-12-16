const { parseProduct } = require('../src/utils/validation');
describe('product validation', () => {
  test('accepts a valid product', () => expect(parseProduct({name:'Keyboard',sku:'KB-01',category:'Electronics',quantity:12,price:799}).quantity).toBe(12));
  test('rejects a negative quantity', () => expect(() => parseProduct({name:'Keyboard',sku:'KB-01',category:'Electronics',quantity:-1,price:799})).toThrow());
});
