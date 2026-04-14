class MoneyManager {
    constructor() {
        this.transactions = [];
    }

    add(obj) {
        this.transactions.push(obj);
    }

    delete(id) {
        this.transactions = this.transactions.filter(t => t.id != id);
    }

    getAll() {
        return this.transactions;
    }

    search(key) {
        return this.transactions.filter(t =>
            t.desc.toLowerCase().includes(key.toLowerCase())
        );
    }

    sort() {
        this.transactions.sort((a, b) => a.amount - b.amount);
    }
}