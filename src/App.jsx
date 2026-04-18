import React, { useState } from "react";
import "./App.css";

function App() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [comments, setComments] = useState({});
  const [input, setInput] = useState("");

  const posts = [
    { id: 1, title: "What is React?", content: "Explain React basics." },
    { id: 2, title: "CSS Flexbox confusion", content: "How does flex-grow work?" },
    { id: 3, title: "JavaScript closures", content: "Need simple explanation." }
  ];

  const addComment = (postId) => {
    if (!input.trim()) return;

    const postComments = comments[postId] || [];
    setComments({
      ...comments,
      [postId]: [...postComments, input]
    });

    setInput("");
  };

  return (
    <div className="app">
      <div className="container">
        {!selectedPost ? (
          <>
            <header className="page-header">
              <h1 className="title">Doubt Discussion Forum</h1>
            </header>

            <section className="post-section">
              <div className="post-list">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="post-card"
                  onClick={() => setSelectedPost(post)}
                >
                  <h3>{post.title}</h3>
                  <p>{post.content}</p>
                </div>
              ))}
              </div>
            </section>
          </>
        ) : (
          <>
            <button
              className="back-btn"
              onClick={() => setSelectedPost(null)}
            >
              ⬅ Back
            </button>

            <div className="post-details">
              <h2>{selectedPost.title}</h2>
              <p>{selectedPost.content}</p>
            </div>

            <div className="comments">
              <h3>Discussion</h3>

              <div className="comment-input">
                <input
                  type="text"
                  placeholder="Write a comment..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button onClick={() => addComment(selectedPost.id)}>
                  Post
                </button>
              </div>

              <div>
                {(comments[selectedPost.id] || []).map((c, i) => (
                  <div key={i} className="comment">
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;