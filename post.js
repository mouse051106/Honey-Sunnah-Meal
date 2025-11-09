const currentUser = localStorage.getItem('currentUser') || 'Guest';
let posts = JSON.parse(localStorage.getItem('posts')) || [];

const titleInput = document.getElementById('postTitle');
const reviewInput = document.getElementById('postReview');
const addPostBtn = document.getElementById('addPostBtn');
const postsContainer = document.getElementById('postsContainer');
const noPostsMsg = document.getElementById('noPostsMsg');


const draftPost = JSON.parse(localStorage.getItem('draftPost'));
if (draftPost && titleInput) {
  titleInput.value = draftPost.title || '';
  reviewInput.value = draftPost.review || '';
  localStorage.removeItem('draftPost'); 
}


let editIndex = null;


function displayAllPosts() {
  if (!postsContainer) return;

  postsContainer.innerHTML = '';

  if (posts.length === 0) {
    if (noPostsMsg) noPostsMsg.style.display = 'block';
    return;
  } else {
    if (noPostsMsg) noPostsMsg.style.display = 'none';
  }

  posts.forEach((post, index) => {
    const div = document.createElement('div');
    div.classList.add('post-box');
    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.review}</p>
      <p><em>Posted by: ${post.author}</em></p>
      ${post.author === currentUser ? `
        <button onclick="editPost(${index})">Edit</button>
        <button onclick="deletePost(${index})">Delete</button>
      ` : ''}
    `;
    postsContainer.appendChild(div);
  });
}

if (addPostBtn) {
  addPostBtn.addEventListener('click', () => {
    const title = titleInput.value.trim();
    const review = reviewInput.value.trim();

    if (!title || !review) return alert('Please fill in both fields.');

    if (editIndex !== null) {
      posts[editIndex].title = title;
      posts[editIndex].review = review;
      editIndex = null;
      addPostBtn.textContent = 'Add Post';
    } else {

      posts.unshift({ title, review, author: currentUser });
    }

    localStorage.setItem('posts', JSON.stringify(posts));
    titleInput.value = '';
    reviewInput.value = '';
    displayAllPosts();
  });
}

window.editPost = function(index) {
  const post = posts[index];
  if (post.author !== currentUser) return;

  titleInput.value = post.title;
  reviewInput.value = post.review;
  editIndex = index;
  addPostBtn.textContent = 'Update Post';
  titleInput.focus();
}

window.deletePost = function(index) {
  const post = posts[index];
  if (post.author !== currentUser) return;

  if (confirm('Are you sure you want to delete this post?')) {
    posts.splice(index, 1);
    localStorage.setItem('posts', JSON.stringify(posts));

    if (editIndex === index) {
      editIndex = null;
      titleInput.value = '';
      reviewInput.value = '';
      addPostBtn.textContent = 'Add Post';
    }

    displayAllPosts();
  }
}

displayAllPosts();
