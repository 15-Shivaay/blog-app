const form = document.getElementById("postForm");
const postsContainer = document.getElementById("postsContainer");

// Load posts
async function loadPosts() {
  const res = await fetch("/api/posts");
  const posts = await res.json();
  postsContainer.innerHTML = posts.map(post => `
    <div class="post">
      <h2>${post.title}</h2>
      <p>${post.content}</p>
      <button onclick="deletePost('${post._id}')">Delete</button>
    </div>
  `).join("");
}

// Add post
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  
  await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });

  form.reset();
  loadPosts();
});

// Delete post
async function deletePost(id) {
  await fetch(`/api/posts/${id}`, { method: "DELETE" });
  loadPosts();
}

// Initial load
loadPosts();
