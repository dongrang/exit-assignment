const list_ = document.getElementById("list");
const search_ = document.getElementById("search");
const form_ = document.getElementById("form");
const error_ = document.getElementById("error");

let snacks = [];

function render(items) {
  list_.innerHTML = "";
  items.forEach((snack) => {
    const li = document.createElement("li");
    li.textContent = `${snack.name} --- ${snack.category} --- ${snack.calories}`;
    li.dataset.id = snack.id;
    if (snack.eaten) li.classList.add("eaten");
    list_.appendChild(li);
  });
}

function getFiltered() {
  const q = search_.value.trim().toLowerCase();
  if (!q) return snacks;
  return snacks.filter((s) => s.name.toLowerCase().includes(q));
}

async function loadSnacks() {
  try {
    const response = await fetch(`./data.json`);
    if (!response.ok) throw new Error(`Data fetch error`);
    const data = await response.json();
    snacks = data.snacks;
    render(getFiltered());
  } catch (err) {
    error_.textContent = `Failed to load snacks.` + err.message;
  }
}
loadSnacks();

search_.addEventListener(`input`, () => {
  render(getFiltered());
});

// adding snacks
form_.addEventListener(`submit`, (e) => {
  e.preventDefault();

  const nameVal = form_.elements[`name`].value.trim();
  const categoryVal = form_.elements[`category`].value.trim();
  const caloriesVal = form_.elements[`calories`].value.trim();
  const caloriesNum = Number(caloriesVal);

  if (!nameVal ||
    !categoryVal ||
    !caloriesVal ||
    isNaN(caloriesNum) ||
    caloriesNum <= 0
  ) {
    error_.textContent = "Fields are wrong";
    return;
  }

  const newId = snacks.length ? Math.max(...snacks.map(s => s.id)) + 1 : 1;

  snacks.push({
    id: newId,
    name: nameVal,
    category: categoryVal,
    calories: caloriesNum,
  });

  form_.reset();
  error_.textContent = ``;
  render(getFiltered());
});

list_.addEventListener(`click`, (e) => {
  const li = e.target.closest(`li`);
  if (!li) return;

  const id = Number(li.dataset.id);
  const snack = snacks.find((s) => s.id === id);
  if (snack) snack.eaten = !snack.eaten;

  li.classList.toggle(`eaten`);
});
