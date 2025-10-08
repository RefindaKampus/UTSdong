class FruitBasket {
    constructor() {
        this.fruitsBasket = [];
    }

    addItem(fruit) {
        this.fruitsBasket.push(fruit);
        return `${fruit} telah ditambahkan ke keranjang.`;
    }

    removeLastItem() {
        const removedFruit = this.fruitsBasket.pop();
        if (removedFruit) {
            return `${removedFruit} telah dihapus dari keranjang.`;
        } else {
            return `keranjang sudah kosong.`;
        }
    }

    getInformation() {
        if (this.fruitsBasket.length === 0) {
            return `Keranjang kosong.`;
        }
        return `Isi keranjang: ${this.fruitsBasket.join(", ")}`;
    }
}

const basket = new FruitBasket();

console.log(basket.addItem("Apel"));
console.log(basket.addItem("Jeruk"));
console.log(basket.addItem("Pisang"));

console.log(basket.getInformation());
console.log(basket.removeLastItem());
console.log(basket.getInformation());