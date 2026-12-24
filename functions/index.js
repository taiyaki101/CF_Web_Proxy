export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const targetUrl = url.searchParams.get("url");

    // "url" パラメータがない場合は、トップページのHTMLを表示する
    if (!targetUrl) {
      return new Response(`
        <html>
          <head>
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>Web Proxy</title>
            <style>
              body { 
                font-family: 'Roboto', sans-serif; 
                display: flex; 
                flex-direction: column; 
                justify-content: flex-start; 
                align-items: center; 
                height: 100vh; 
                margin: 0; 
                background-color: #ffecd2; 
                background-image: linear-gradient(to right, #ffecd2, #fcb69f);
              }
              .about {
                margin: 20px 0;
                padding: 20px;
                background-color: white;
                border-radius: 16px;
                box-shadow: 0 0 20px rgba(0,0,0,0.2);
                text-align: center;
                width: 80%;
              }
              form { 
                background-color: white; 
                padding: 20px; 
                border-radius: 16px; 
                box-shadow: 0 0 20px rgba(0,0,0,0.2); 
                display: flex; 
                align-items: center;
                margin-top: 20px; 
              }
              input[type="text"] { 
                width: 300px; 
                padding: 10px; 
                margin-right: 10px; 
                border: 1px solid #ddd; 
                border-radius: 8px; 
              }
              button { 
                padding: 10px 20px; 
                background-color: #007bff; 
                color: white; 
                border: none; 
                border-radius: 8px; 
                cursor: pointer; 
              }
            </style>
          </head>
          <body>
            <div class="about">
              <h2>About</h2>
              <p>This website helps you encode and secure your download links</p>
            </div>
            <form action="" method="get">
              <input type="text" name="url" placeholder="Enter URL" required>
              <button type="submit">Go</button>
            </form>
          </body>
        </html>
      `, { headers: { 'Content-Type': 'text/html;charset=UTF-8' } });
    }

    // URLが指定されている場合はプロキシとして転送する処理
    try {
      const upstreamResponse = await fetch(targetUrl, {
        headers: {
          "User-Agent": request.headers.get("User-Agent") || "Mozilla/5.0"
        },
        redirect: "follow"
      });

      return new Response(upstreamResponse.body, {
        status: upstreamResponse.status,
        headers: upstreamResponse.headers
      });
    } catch (e) {
      return new Response("Proxy error: " + e.message, { status: 500 });
    }
  }
};
