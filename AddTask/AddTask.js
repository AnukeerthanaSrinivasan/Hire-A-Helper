document.addEventListener('DOMContentLoaded', function() {
  const postTaskBtn = document.querySelector('.btn-primary');
  const cancelBtn = document.querySelector('.btn-secondary');

  postTaskBtn.addEventListener('click', function() {
    const taskTitle = document.querySelector('input[placeholder*="Help moving"]').value;
    const description = document.querySelector('textarea').value;
    const location = document.querySelector('input[placeholder*="123 Main St"]').value;

    if (!taskTitle.trim()) {
      alert('Please enter a task title');
      return;
    }

    alert('Task posted successfully!');
  });

  cancelBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to cancel? All data will be lost.')) {
      document.querySelector('input[placeholder*="Help moving"]').value = '';
      document.querySelector('textarea').value = '';
      document.querySelector('input[placeholder*="123 Main St"]').value = '';
    }
  });

  const today = new Date();
  const formattedDate = today.toISOString().split('T')[0];
  document.querySelectorAll('.date-input')[0].value = formattedDate;

  const endDate = new Date();
  endDate.setDate(today.getDate() + 3);
  const formattedEndDate = endDate.toISOString().split('T')[0];
  document.querySelectorAll('.date-input')[1].value = formattedEndDate;
});
