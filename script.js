// Seleciona o input de display
const display = document.getElementById("display");

// Adiciona caracteres ao display
function appendCharacter(char) {
  display.value += char;
}

// Limpa o display
function clearDisplay() {
  display.value = "";
}

// Deleta o último caractere
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calcula o resultado
function calculate() {
  try {
    // Eval interpreta a string como operação matemática
    display.value = eval(display.value);
  } catch {
    display.value = "Erro"; // exibe erro se expressão inválida
  }
}

// Captura teclas do teclado para digitar na calculadora
document.addEventListener("keydown", e => {
  if (!isNaN(e.key) || "+-*/.".includes(e.key)) appendCharacter(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") deleteLast();
  if (e.key.toLowerCase() === "c") clearDisplay();
});

