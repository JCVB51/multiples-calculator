const input = document.getElementById("userInput");
const output = document.getElementById("multiples");

const MULTIPLES_COUNT = 12;

let t = null;
const debounce = (fn, delay = 150) => (...args) => {
  clearTimeout(t);
  t = setTimeout(() => fn(...args), delay);
};

// Render function
function renderMultiples(value) {
  // Sanitise: allow digits only
  const cleaned = String(value).trim().replace(/[^\d]/g, "");
  if (cleaned !== value) {
    // If user pasted odd characters, normalise the field gently
    input.value = cleaned;
  }

  output.innerHTML = "";

  if (!cleaned) {
    output.innerHTML = `<div class="item" style="opacity:.85">Enter a whole number above to see its first ${MULTIPLES_COUNT} multiples.</div>`;
    return;
  }

  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) {
    output.innerHTML = `<div class="item">Please enter a non-negative whole number.</div>`;
    return;
  }

  const frag = document.createDocumentFragment();
  for (let i = 1; i <= MULTIPLES_COUNT; i++) {
    const el = document.createElement("div");
    el.className = `item ${i % 2 === 0 ? "b" : "a"}`;
    el.textContent = `${n} × ${i} = ${n * i}`;
    frag.appendChild(el);
  }
  output.appendChild(frag);
}

// Hook up input
input.addEventListener(
  "input",
  debounce((e) => renderMultiples(e.target.value))
);

// Initial message
renderMultiples("");
