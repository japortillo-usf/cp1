document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('feedback-form');
  const pageWrap = document.getElementById('page-wrap');
  const comments = document.getElementById('comments');
  const commentsCounter = document.getElementById('comments-counter');
  const tooltip = document.getElementById('tooltip');
  const display = document.getElementById('feedback-display');

  const NAME_MIN = 2, COMMENT_MIN = 10, COMMENT_MAX = 250;
  const msgFor = id => form.querySelector(`.msg[data-for="${id}"]`);

  function updateCommentCount(){
    const len = comments.value.length;
    if(len>COMMENT_MAX) comments.value = comments.value.slice(0,COMMENT_MAX);
    commentsCounter.textContent = `${comments.value.length}/${COMMENT_MAX}`;
  }
  updateCommentCount();
   