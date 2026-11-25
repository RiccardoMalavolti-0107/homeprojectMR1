import connectionPool from "../config/db.js";

const accountStore = {
  async listAccounts() {
    const [accountRows] = await connectionPool.query('SELECT id, name, email, role, created_at FROM users');
    return accountRows;
  },

  async findAccountById(accountId) {
    const [accountRows] = await connectionPool.query('SELECT id, name, email, role, created_at FROM users WHERE id = ?', [accountId]);
    return accountRows[0];
  },

  async findAccountByEmail(emailAddress) {
    const [accountRows] = await connectionPool.query('SELECT * FROM users WHERE email = ?', [emailAddress]);
    return accountRows[0];
  },

  async insertAccount(accountDetails) {
    const { name, email, password, role = 'user' } = accountDetails;
    const [insertResult] = await connectionPool.query(
      'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, password, role]
    );
    return { id: insertResult.insertId, name, email, role };
  },

  async saveRefreshToken(accountId, renewalToken) {
    const [updateResult] = await connectionPool.query(
      'UPDATE users SET refresh_token = ? WHERE id = ?',
      [renewalToken, accountId]
    );
    return updateResult.affectedRows > 0;
  },

  async findAccountByRefreshToken(renewalToken) {
    const [accountRows] = await connectionPool.query(
      'SELECT * FROM users WHERE refresh_token = ?',
      [renewalToken]
    );
    return accountRows[0];
  }
};

export default accountStore;
