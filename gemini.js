const { GoogleGenerativeAI } = require("@google/generative-ai");

const apiKey = "AIzaSyBQoT-7iYh4BxuDBEr7tvidBQ8axOE8nvI";
const genAI = new GoogleGenerativeAI(apiKey);

async function run() {
  // Используем модель, указанную пользователем.
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });

  const prompt = "Напиши короткое стихотворение о программировании.";

  try {
    const result = await model.generateContentStream(prompt);

    console.log("--- Ответ от Gemini ---");
    for await (const chunk of result.stream) {
      const chunkText = chunk.text();
      process.stdout.write(chunkText);
    }
    console.log("\n--------------------");
  } catch (error) {
    console.error("Произошла ошибка при генерации контента:", error.message);
  }
}

run();
