export const articleSchema = {
  title: 'article schema',
  version: 0,
  description: 'Describes an article',
  type: 'object',
  primaryKey: 'id',
  properties: {
    id: {
      type: 'string',
      maxLength: 100
    },
    name: {
      type: 'string',
      maxLength: 255
    },
    qty: {
      type: 'number'
    },
    selling_price: {
      type: 'number'
    },
    business_id: {
      type: 'string',
      maxLength: 100
    }
  },
  required: ['id', 'name', 'qty', 'selling_price', 'business_id']
};
