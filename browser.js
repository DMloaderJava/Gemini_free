// Импортируем SDK из CDN. Это специальная версия для браузера.
import { GoogleGenerativeAI } from "https://esm.run/@google/generative-ai";

// ВАЖНО: Этот ключ будет виден всем посетителям сайта.
// В реальных приложениях используйте бэкенд для защиты ключа.
const apiKey = "AIzaSyBQoT-7iYh4BxuDBEr7tvidBQ8axOE8nvI";

const genAI = new GoogleGenerativeAI(apiKey);
const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

const generateButton = document.getElementById("generateButton");
const resultDiv = document.getElementById("result");
const loadingIndicator = document.getElementById("loading");

generateButton.addEventListener("click", async () => {
  resultDiv.textContent = "";
  loadingIndicator.style.display = "block";
  generateButton.disabled = true;

  try {
    const prompt = "Напиши короткое стихотворение о программировании.";
    const result = await model.generateContentStream(prompt);

    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      resultDiv.textContent += chunkText;
    }

  } catch (error) {
    resultDiv.textContent = `Произошла ошибка: ${error.message}`;
    console.error(error);
  } finally {
    loadingIndicator.style.display = "none";
    generateButton.disabled = false;
  }
});
