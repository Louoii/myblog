export { renderers } from '../../renderers.mjs';

const prerender = false; // 禁止静态化，启用 SSR

async function POST({ request }) {
  try {
    const { message } = await request.json(); // 获取前端输入
    console.log(" 收到消息:", message);

    // 调用 DeepSeek API
    const response = await fetch("https://api.modelarts-maas.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer QGud1gSFEAES1uljMD_cTOFrrZI0JVhk5mnvlcwsZD13hpDX5fjJsLS-xn6gp8V7jrqW673YwyrKd_UVIdVI-g`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "deepseek-v3.1",
        messages: [
          { role: "system", content: "You are a helpful assistant" },
          { role: "user", content: message }
        ]
      })
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("❌ DeepSeek API错误:", response.status, text);
      throw new Error(`API请求失败: ${response.status}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content || "（未返回内容）";

    return new Response(JSON.stringify({
      content,
      success: true
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    console.error(" API调用错误:", error);
    return new Response(JSON.stringify({
      error: error.message,
      success: false
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  POST,
  prerender
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
