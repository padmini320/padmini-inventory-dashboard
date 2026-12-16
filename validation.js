const { z } = require('zod');
const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  sku: z.string().trim().min(2).max(40),
  category: z.string().trim().min(2).max(80),
  quantity: z.coerce.number().int().min(0).max(1000000),
  price: z.coerce.number().min(0).max(10000000)
});
function parseProduct(body) { return productSchema.parse(body); }
module.exports = { parseProduct, productSchema };
