import { useState, useEffect } from "react";

function App() {
  const [name, setName] = useState("");   // ← 名前
  const [text, setText] = useState("");
  const [posts, setPosts] = useState([]);

  // 投稿一覧を読み込む
  useEffect(() => {
    fetch("http://192.168.0.6:3001/posts")

      .then((res) => res.json())
      .then((data) => setPosts(data));
  }, []);

  // 投稿を送信
  const sendPost = () => {
    if (!text.trim() || !name.trim()) return;

    fetch("http://192.168.0.6:3001/posts", {

      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, text }),
    })
      .then((res) => res.json())
      .then((newPost) => {
        setPosts([newPost, ...posts]);
        setText("");
      });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>Mini SNS</h1>

      {/* 名前入力欄 */}
      <input
        type="text"
        placeholder="ハンドルネーム"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
        }}
      />

      {/* 投稿フォーム */}
      <textarea
        rows="3"
        placeholder="いまどうしてる？"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ width: "100%", padding: "10px" }}
      ></textarea>

      <button
        onClick={sendPost}
        style={{ marginTop: "10px", padding: "8px 16px" }}
      >
        投稿
      </button>

      {/* 投稿一覧 */}
      <div style={{ marginTop: "30px" }}>
        <h2>みんなの投稿</h2>
        {posts.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              marginTop: "10px",
            }}
          >
            <strong>{p.name}</strong>
            <div>{p.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
