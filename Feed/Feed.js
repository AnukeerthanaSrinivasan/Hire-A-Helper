document.addEventListener('DOMContentLoaded', function() {
  const requestBtns = document.querySelectorAll('.request-btn');
  requestBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const taskTitle = this.closest('.task-card').querySelector('.task-title').textContent;
      alert(`Request sent for: ${taskTitle}`);
      this.textContent = 'Requested';
      this.style.backgroundColor = '#4caf50';
      this.disabled = true;
    });
  });

  const searchInput = document.querySelector('.search-bar input');
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const taskCards = document.querySelectorAll('.task-card');
    
    taskCards.forEach(card => {
      const title = card.querySelector('.task-title').textContent.toLowerCase();
      const description = card.querySelector('.task-description').textContent.toLowerCase();
      
      if (title.includes(searchTerm) || description.includes(searchTerm)) {
        card.style.display = 'block';
      } else {
        card.style.display = searchTerm === '' ? 'block' : 'none';
      }
    });
  });
});
