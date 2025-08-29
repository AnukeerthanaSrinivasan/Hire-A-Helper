document.addEventListener('DOMContentLoaded', function() {
  const saveBtn = document.querySelector('.btn-primary');
  const cancelBtn = document.querySelector('.btn-secondary');
  
  saveBtn.addEventListener('click', function() {
    this.textContent = 'Saving...';
    setTimeout(() => {
      this.textContent = 'Saved!';
      setTimeout(() => {
        this.textContent = 'Save Changes';
      }, 2000);
    }, 1000);
  });
  
  cancelBtn.addEventListener('click', function() {
    if (confirm('Are you sure you want to cancel? All unsaved changes will be lost.')) {
      location.reload();
    }
  });
});
