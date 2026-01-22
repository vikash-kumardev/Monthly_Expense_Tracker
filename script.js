let records = JSON.parse(localStorage.getItem("records")) || [];
let editIndex = -1;

function addRecord() {
  let person = personInput.value;
  let title = titleInput.value;
  let amount = +amountInput.value;
  let date = dateInput.value;
  let type = typeSelect.value;

  if (!person || !title || amount <= 0 || !date) {
    alert("Fill all fields");
    return;
  }

  let data = { person, title, amount, date, type };

  if (editIndex >= 0) {
    records[editIndex] = data;
    editIndex = -1;
  } else {
    records.push(data);
  }

  localStorage.setItem("records", JSON.stringify(records));
  clearInputs();
  render();
}

function render() {
  creditHistory.innerHTML = "";
  expenseHistory.innerHTML = "";

  let income = 0;
  let expense = 0;

  let month = monthFilter.value;
  let search = searchInput.value.toLowerCase();

  records.forEach((r, i) => {
    if (month && !r.date.startsWith(month)) return;

    // 🔍 search by person OR title
    if (
      !r.title.toLowerCase().includes(search) &&
      !r.person.toLowerCase().includes(search)
    ) return;

    let li = document.createElement("li");

    // 🔽 UPDATED STRUCTURE (for side small buttons)
    li.innerHTML = `
      <span class="text">
        ${r.date} | ${r.person} | ${r.title} | ₹${r.amount}
      </span>
      <div class="actions">
        <button class="edit-btn" onclick="edit(${i})">✏️</button>
        <button class="del-btn" onclick="del(${i})">❌</button>
      </div>
    `;

    if (r.type === "credit") {
      income += r.amount;
      li.style.color = "green";
      creditHistory.appendChild(li);
    } else {
      expense += r.amount;
      li.style.color = "red";
      expenseHistory.appendChild(li);
    }
  });

  // ✅ totals separate (NO balance)
  incomeSpan.innerText = income;
  expenseSpan.innerText = expense;

  // 📊 simple charts
  incomeBar.style.width = income + "px";
  expenseBar.style.width = expense + "px";
}

function del(i) {
  records.splice(i, 1);
  localStorage.setItem("records", JSON.stringify(records));
  render();
}

function edit(i) {
  let r = records[i];
  personInput.value = r.person;
  titleInput.value = r.title;
  amountInput.value = r.amount;
  dateInput.value = r.date;
  typeSelect.value = r.type;
  editIndex = i;
}

function clearInputs() {
  personInput.value = "";
  titleInput.value = "";
  amountInput.value = "";
  dateInput.value = "";
}

function exportExcel() {
  let csv = "Date,Person,Title,Amount,Type\n";
  records.forEach(r => {
    csv += `${r.date},${r.person},${r.title},${r.amount},${r.type}\n`;
  });

  let blob = new Blob([csv], { type: "text/csv" });
  let link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "monthly_tracker.csv";
  link.click();
}

/* ===== ELEMENTS ===== */
const personInput = document.getElementById("person");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const dateInput = document.getElementById("date");
const typeSelect = document.getElementById("type");

const creditHistory = document.getElementById("creditHistory");
const expenseHistory = document.getElementById("expenseHistory");

const incomeSpan = document.getElementById("income");
const expenseSpan = document.getElementById("expense");

const monthFilter = document.getElementById("monthFilter");
const searchInput = document.getElementById("search");

const incomeBar = document.getElementById("incomeBar");
const expenseBar = document.getElementById("expenseBar");

render();
