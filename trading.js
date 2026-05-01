let stockPrice = 100;

export function updateMarket() {
  const volatility = 2;
  stockPrice += Math.random() * volatility - volatility/2;
}

export function buyStock() {
  console.log("Compraste acción a precio:", stockPrice.toFixed(2));
}