const API_URL = 'http://127.0.0.1:8000';
let token = localStorage.getItem('token');
let currentPage = 1;
const limit = 5;
let currentFilter = 'all';

const authSection = document.getElementById('auth-section');
const taskSection = document.getElementById('task-section');
const authMsg = document.getElementById('auth-msg');

document.addEventListener('DOMContentLoaded', () => {
    if (token) {
        showTasks();
    }
});

document.getElementById('register-btn').addEventListener('click', async () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    try {
        const res = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({username, password})
        });
        const data = await res.json();
        if (res.ok) {
            authMsg.style.color = 'green';
            authMsg.innerText = 'Registration successful! Please login.';
        } else {
            authMsg.style.color = 'red';
            authMsg.innerText = data.detail || 'Registration failed';
        }
    } catch (e) {
        console.error(e);
    }
});

document.getElementById('auth-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    const formData = new URLSearchParams();
    formData.append('username', username);
    formData.append('password', password);

    try {
        const res = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {'Content-Type': 'application/x-www-form-urlencoded'},
            body: formData
        });
        const data = await res.json();
        if (res.ok) {
            token = data.access_token;
            localStorage.setItem('token', token);
            showTasks();
        } else {
            authMsg.style.color = 'red';
            authMsg.innerText = data.detail || 'Login failed';
        }
    } catch (e) {
        console.error(e);
    }
});

document.getElementById('logout-btn').addEventListener('click', () => {
    token = null;
    localStorage.removeItem('token');
    authSection.style.display = 'block';
    taskSection.style.display = 'none';
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    authMsg.innerText = '';
});

async function fetchTasks() {
    let url = `${API_URL}/tasks?skip=${(currentPage - 1) * limit}&limit=${limit}`;
    if (currentFilter === 'completed') url += '&completed=true';
    if (currentFilter === 'active') url += '&completed=false';

    try {
        const res = await fetch(url, {
            headers: {'Authorization': `Bearer ${token}`}
        });
        if (res.status === 401) {
            document.getElementById('logout-btn').click();
            return;
        }
        const tasks = await res.json();
        renderTasks(tasks);
        document.getElementById('page-info').innerText = `Page ${currentPage}`;
    } catch (e) {
        console.error(e);
    }
}

function showTasks() {
    authSection.style.display = 'none';
    taskSection.style.display = 'block';
    fetchTasks();
}

function renderTasks(tasks) {
    const list = document.getElementById('task-list');
    list.innerHTML = '';
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="task-content ${task.completed ? 'completed' : ''}">
                <strong>${task.title}</strong><br>
                <small>${task.description || ''}</small>
            </div>
            <div class="task-actions">
                <button onclick="toggleTask(${task.id}, ${!task.completed})">${task.completed ? 'Undo' : 'Done'}</button>
                <button onclick="deleteTask(${task.id})" style="background:#dc3545;">Del</button>
            </div>
        `;
        list.appendChild(li);
    });
}

document.getElementById('task-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-desc').value;

    try {
        await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({title, description})
        });
        document.getElementById('task-title').value = '';
        document.getElementById('task-desc').value = '';
        fetchTasks();
    } catch (e) {
        console.error(e);
    }
});

window.toggleTask = async (id, completed) => {
    try {
        await fetch(`${API_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({completed})
        });
        fetchTasks();
    } catch (e) {
        console.error(e);
    }
};

window.deleteTask = async (id) => {
    try {
        await fetch(`${API_URL}/tasks/${id}`, {
            method: 'DELETE',
            headers: {'Authorization': `Bearer ${token}`}
        });
        fetchTasks();
    } catch (e) {
        console.error(e);
    }
};

document.querySelectorAll('input[name="filter"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        currentFilter = e.target.value;
        currentPage = 1;
        fetchTasks();
    });
});

document.getElementById('prev-btn').addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        fetchTasks();
    }
});

document.getElementById('next-btn').addEventListener('click', () => {
    currentPage++;
    fetchTasks();
});
