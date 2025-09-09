const btn     = document.getElementById('fetchBtn');
const spinner = document.getElementById('spinner');
const table   = document.getElementById('userTable');
const tbody   = table.querySelector('tbody');

btn.addEventListener('click', () => {
  // hide old table and show spinner
  table.classList.add('d-none');
  spinner.classList.remove('d-none');
  tbody.innerHTML = '';

  fetch('https://jsonplaceholder.typicode.com/users')
    .then(response => response.json())
    .then(users => {
      users.forEach(u => {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${u.id}</td>
          <td>${u.username}</td>
          <td>${u.address.city}</td>
          <td>${u.phone}</td>
          <td>${u.company.name}</td>
        `;
        tbody.appendChild(row);
      });
    })
    .catch(err => {
      console.error(err);
      alert('Failed to fetch data');
    })
    .finally(() => {
      spinner.classList.add('d-none');
      table.classList.remove('d-none');
    });
});
