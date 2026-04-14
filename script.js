let manager = new MoneyManager();

function addTransaction() {
    let obj = {
        id: document.getElementById("transId").value,
        desc: document.getElementById("desc").value,
        amount: parseFloat(document.getElementById("amount").value),
        type: document.getElementById("type").value,
        date: document.getElementById("date").value,
        category: document.getElementById("category").value
    };

    manager.add(obj);
    display(manager.getAll());
}

function display(list) {
    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    list.forEach(t => {
        table.innerHTML += `
        <tr>
            <td>${t.id}</td>
            <td>${t.desc}</td>
            <td>${t.amount}</td>
            <td>${t.type}</td>
            <td>${t.date}</td>
            <td>${t.category}</td>
        </tr>`;
    });
}

function deleteTransaction() {
    let id = document.getElementById("transId").value;
    manager.delete(id);
    display(manager.getAll());
}

function searchTransaction() {
    let key = document.getElementById("desc").value;
    let result = manager.search(key);
    display(result);
}

function sortTransactions() {
    manager.sort();
    display(manager.getAll());
}