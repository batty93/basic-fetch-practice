const USER_DATA_URL = 'https://dan-collins-dev.github.io/dummy-data-fetching-repo/data/users.json';


export async function fetchUsers() {
    console.log('Fetching user data...');
    try {
        const response = await fetch(USER_DATA_URL);

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        if (Array.isArray(data)) return data;
        return data.users || [];

    } catch (error) {
        console.error("Error fetching or parsing user data:", error);
        return [];
    }
}

function createUserCard(user) {
    const card = document.createElement('div');
    card.className = 'user-card';
    card.innerHTML = `
        <h3>${user.firstName || ''} ${user.lastName || ''}</h3>
        <p><strong>Email:</strong> ${user.email || 'N/A'}</p>
        <p><strong>Company:</strong> ${user.companyName || 'N/A'}</p>
        <p><strong>Role:</strong> ${user.title ?? 'N/A'}</p>
        <p><strong>Years Employed:</strong> ${user.yearsEmployed ?? 'Unknown'}</p>
    `;
    return card;
}

export function clearCards() {
    const CARD_CONTAINER = document.getElementById('cardContainer');
    if (CARD_CONTAINER) {
        CARD_CONTAINER.innerHTML = '';
    }
}


export function renderUsers(users) {
    const CARD_CONTAINER = document.getElementById('cardContainer');

    if (!CARD_CONTAINER) {
        console.error("Card container element not found (ID: cardContainer).");
        return;
    }

    clearCards();

    if (!users || users.length === 0) {
        const msg = document.createElement('p');
        msg.textContent = 'No users to display.';
        msg.style.textAlign = 'center';
        msg.style.gridColumn = '1 / -1';
        CARD_CONTAINER.appendChild(msg);
        console.log('No users to render.');
        return;
    }

    users.forEach(user => {
        const card = createUserCard(user);
        CARD_CONTAINER.appendChild(card);
    });
    console.log(`Successfully rendered ${users.length} user cards.`);
}

export async function fetchAndFilterUsers() {
    const allUsers = await fetchUsers();
    return allUsers.filter(user => user.yearsEmployed < 10);
}