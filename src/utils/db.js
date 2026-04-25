const DB_KEY = 'smartrt_db';

const defaultDB = {
  users: [
    { id: 1, name: 'Ketua RT 04', nik: 'admin', password: 'admin', role: 'admin', blok: 'Pos RT' },
    { id: 2, name: 'Bapak Budi', nik: '123456', password: 'warga', role: 'warga', blok: 'A-12', tagihan: 150000, lunas: false }
  ],
  kas: 12500000
};

// Initialize DB
export const initDB = () => {
  const existing = localStorage.getItem(DB_KEY);
  if (!existing) {
    localStorage.setItem(DB_KEY, JSON.stringify(defaultDB));
  }
};

// Get all users
export const getUsers = () => {
  const db = JSON.parse(localStorage.getItem(DB_KEY));
  return db.users;
};

// Attempt Login
export const loginUser = (nik, password) => {
  const users = getUsers();
  const user = users.find(u => u.nik === nik && u.password === password);
  return user || null;
};

// Delete user by ID
export const deleteUser = (id) => {
  const db = JSON.parse(localStorage.getItem(DB_KEY));
  db.users = db.users.filter(u => u.id !== id);
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};

// Add new user
export const addUser = (newUser) => {
  const db = JSON.parse(localStorage.getItem(DB_KEY));
  const newId = db.users.length > 0 ? Math.max(...db.users.map(u => u.id)) + 1 : 1;
  const userToInsert = { 
    ...newUser, 
    id: newId, 
    role: 'warga', 
    tagihan: 150000, 
    lunas: false 
  };
  db.users.push(userToInsert);
  localStorage.setItem(DB_KEY, JSON.stringify(db));
};

// Pay tagihan
export const payTagihan = (userId) => {
  const db = JSON.parse(localStorage.getItem(DB_KEY));
  const userIndex = db.users.findIndex(u => u.id === userId);
  if (userIndex !== -1) {
    db.users[userIndex].lunas = true;
    db.kas += db.users[userIndex].tagihan; // Add to global RT kas
    localStorage.setItem(DB_KEY, JSON.stringify(db));
  }
};

// Get Kas Info
export const getKasInfo = () => {
  const db = JSON.parse(localStorage.getItem(DB_KEY));
  return db.kas;
};
