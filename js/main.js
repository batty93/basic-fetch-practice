import { fetchUsers, fetchAndFilterUsers, renderUsers, clearCards } from './modules/user-utils.js';

document.addEventListener('DOMContentLoaded', () => {

    const fetchAllBtn = document.getElementById('fetchAllBtn');
    const filterBtn = document.getElementById('filterBtn');
    const clearBtn = document.getElementById('clearBtn');

    if (fetchAllBtn) {
        fetchAllBtn.addEventListener('click', async () => {
            const allUsers = await fetchUsers();
            renderUsers(allUsers);
        });
    }

    if (filterBtn) {
        filterBtn.addEventListener('click', async () => {
            const filteredUsers = await fetchAndFilterUsers();
            renderUsers(filteredUsers);
        });
    }

    if (clearBtn) {
        clearBtn.addEventListener('click', clearCards);
    }
});