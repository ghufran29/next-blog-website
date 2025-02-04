"use client";
import React, { useState } from "react";

interface Comment {
  id: number;
  name: string;
  text: string;
}

const Comments = () => {
  const defaultComments: Comment[] = [
    { id: 1, name: "John Doe", text: "Great article! Really enjoyed it." },
    { id: 2, name: "Jane Smith", text: "This was very informative. Thanks!" },
  ];

  const [comments, setComments] = useState<Comment[]>(defaultComments);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  const handleAddComment = () => {
    if (name.trim() && text.trim()) {
      const newComment: Comment = {
        id: comments.length + 1,
        name,
        text,
      };
      setComments([...comments, newComment]);
      setName("");
      setText("");
    }
  };

  return (
    <div className="border-t pt-5">
      <h3 className="text-xl font-semibold mb-4">Comments</h3>
      <div>
        {comments.map((comment) => (
          <div key={comment.id} className="mb-4 p-3 border rounded-lg bg-gray-100">
            <p className="font-semibold">{comment.name}</p>
            <p className="text-gray-700">{comment.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-6">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full rounded-md mb-3"
        />
        <textarea
          placeholder="Write a comment..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="border p-2 w-full rounded-md mb-3"
          rows={3}
        ></textarea>
        <button
          onClick={handleAddComment}
          className="bg-black text-white px-4 py-2 border rounded-md hover:bg-white hover:text-black hover:border-black transition-all"
        >
          Add Comment
        </button>
      </div>
    </div>
  );
};

export default Comments;