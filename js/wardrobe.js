function calculateWardrobePrice() {
    const width = parseFloat(document.getElementById('calcWidth').value) || 0;
    const height = parseFloat(document.getElementById('calcHeight').value) || 0;
    const depth = parseFloat(document.getElementById('calcDepth').value) || 0;

    const doors = parseInt(document.getElementById('calcDoors').value) || 2;
    const doorMaterialMultiplier = parseFloat(document.getElementById('calcDoorMaterial').value) || 1.0;

    const hasDrawers = document.getElementById('calcDrawers').checked;
    const hasLighting = document.getElementById('calcLighting').checked;

    // Базовая цена за квадратный метр фасада
    const basePricePerSqm = 600; 

    const area = (width / 100) * (height / 100);
    
    let price = area * basePricePerSqm;

    // Корректировка на глубину
    price *= (1 + (depth - 60) / 100);

    // Корректировка на материал дверей
    price *= doorMaterialMultiplier;

    // Корректировка на кол-во дверей (больше дверей = больше профиля)
    price += (doors - 2) * 150;

    // Доп. опции
    if (hasDrawers) price += 250;
    if (hasLighting) price += 150;

    // Округляем до 50
    const finalPrice = Math.round(price / 50) * 50;

    document.getElementById('calcPrice').textContent = `${finalPrice.toLocaleString('ru-RU')} BYN`;
}

// Первичный расчет при загрузке
document.addEventListener('DOMContentLoaded', calculateWardrobePrice);