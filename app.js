document.getElementById("enhanceBtn").addEventListener("click", async () => {
  const prompt = document.getElementById("prompt").value;
  const resultEl = document.getElementById("result");

  resultEl.textContent = "⏳ Processing...";

  try {
    const response = await fetch("/enhance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    const data = await response.json();
    resultEl.textContent = JSON.stringify(data, null, 2);
  } catch (err) {
    resultEl.textContent = "❌ Error: " + err.message;
  }
});
