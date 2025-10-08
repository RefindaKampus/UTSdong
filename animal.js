class Animal {
    constructor(name, type) {
        this.name = name;
        this.type = type;
        this.sound = sound;
    }

    makeSound() {
        return `nama hewan ini ${this.name}, dengan type ${this.type}, suaranya ${this.sound}`;
    }
}

const kucing = new Animal("Kucing", "Karnivora", "Meong!");

console.log(kucing.makeSound());