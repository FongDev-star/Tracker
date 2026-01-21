const balanceEl = document.getElementById("balance");
const incomeEl = document.getElementById("income-amount");
const expenseEl = document.getElementById("expense-amount");
const transactionList = document.getElementById("transaction-list");
const transactionForm = document.getElementById("form-control");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");
const screenAdd = document.querySelector(".add-screen");
const formScreen = document.querySelector(".form-screen");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// init
updateTransactionToList();
updateSummary();

screenAdd.addEventListener("click", gotoForm);
transactionForm.addEventListener("submit", addTransaction);

function gotoForm() {
  screenAdd.classList.remove("active");
  formScreen.classList.add("active");
}

function addTransaction(e) {
  e.preventDefault();

  const description = descriptionEl.value.trim();
  const amount = parseFloat(amountEl.value.trim());

  transactions.push({
    id: Date.now(),
    description,
    amount,
  });

  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionToList();
  updateSummary();

  transactionForm.reset();
}

function updateTransactionToList() {
  transactionList.innerHTML = ``;
  const sortedTransaction = [...transactions].reverse();

  sortedTransaction.forEach((transaction) => {
    const transactionEl = createElementTransaction(transaction);

    transactionList.appendChild(transactionEl);
  });
}

function createElementTransaction(transaction) {
  const li = document.createElement("li");

  li.classList.add("transaction-item");
  li.classList.add(transaction.amount > 0 ? "income" : "expense");

  li.innerHTML = `
  <span>${transaction.description}</span>
  <div class="amount">
    <div>${transaction.amount > 0 ? "+" : "-"}$${Math.abs(transaction.amount)}</div>
    <button class="delete-btn">
      <i class="bx bx-trash"></i>
    </button>
  </div>
`;
  li.querySelector(".delete-btn").addEventListener("click", () => {
    removeTransaction(transaction.id);
  });

  return li;
}

function removeTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);

  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionToList();
  updateSummary();
}
function updateSummary() {
  const amounts = transactions.map((t) => t.amount);

  const total = amounts.reduce((acc, val) => acc + val, 0);
  const income = amounts
    .filter((val) => val > 0)
    .reduce((acc, val) => acc + val, 0);
  const expense = amounts
    .filter((val) => val < 0)
    .reduce((acc, val) => acc + val, 0);

  balanceEl.innerText = `$${total.toFixed(2)}`;
  incomeEl.innerText = `$${income.toFixed(2)}`;
  expenseEl.innerText = `$${Math.abs(expense).toFixed(2)}`;
}
