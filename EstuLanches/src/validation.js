function isValidProductInput(name, price) {
  return typeof name === 'string' && name.trim().length > 0 &&
    Number.isFinite(Number(price)) && Number(price) >= 0;
}

function isValidOrderInput(studentName, productId, quantity) {
  return typeof studentName === 'string' && studentName.trim().length > 0 &&
    Number.isInteger(Number(productId)) &&
    Number.isInteger(Number(quantity)) && Number(quantity) > 0;
}

module.exports = { isValidProductInput, isValidOrderInput };
