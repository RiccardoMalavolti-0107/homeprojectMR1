import accountStore from "../models/userModel.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const accountActions = {
  async createAccount(request, response, forwardError) {
    const { name, email, password } = request.body;

    if (!name || !email || !password) {
      return response.status(400).json({ message: 'Hiányos adatok' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return response.status(400).json({ message: 'Rossz email formátum' });
    }

    if (password.length < 8) {
      return response.status(400).json({ message: 'A jelszónak legalább 8 karakter hosszúnak kell lennie' });
    }

    try {
      const matchingAccount = await accountStore.findAccountByEmail(email.trim().toLowerCase());

      if (matchingAccount) {
        return response.status(409).json({ message: 'Ez az email cím már foglalt' });
      }

      const passwordDigest = await bcrypt.hash(password, 10);

      const createdAccount = await accountStore.insertAccount({
        name,
        email: email.trim().toLowerCase(),
        password: passwordDigest
      });

      response.status(201).json(createdAccount);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        return response.status(409).json({ message: 'Ez az email cím már létezik' });
      }
      forwardError(error);
    }
  },

  async startSession(request, response, forwardError) {
    const { email, password } = request.body;

    if (!email || !password) {
      return response.status(400).json({ message: 'Hiányzó email vagy jelszó' });
    }

    try {
      const account = await accountStore.findAccountByEmail(email.trim().toLowerCase());

      if (!account) {
        return response.status(401).json({ message: 'Hibás email vagy jelszó' });
      }

      const passwordMatches = await bcrypt.compare(password, account.password);

      if (!passwordMatches) {
        return response.status(401).json({ message: 'Hibás email vagy jelszó' });
      }

      const sessionToken = jwt.sign(
        { id: account.id, email: account.email, role: account.role },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRES }
      );

      const renewalToken = jwt.sign(
        { id: account.id, email: account.email, role: account.role },
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: process.env.REFRESH_TOKEN_EXPIRES }
      );

      await accountStore.saveRefreshToken(account.id, renewalToken);

      const useSecureCookie = process.env.NODE_ENV === 'production';
      response.cookie('refreshToken', renewalToken, {
        httpOnly: true,
        secure: useSecureCookie,
        sameSite: 'Strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      response.status(200).json({
        accessToken: sessionToken,
        user: {
          id: account.id,
          name: account.name,
          email: account.email
        }
      });
    } catch (error) {
      forwardError(error);
    }
  },

  async renewAccessToken(request, response, forwardError) {
    const renewalToken = request.cookies?.refreshToken;

    if (!renewalToken) {
      return response.status(401).json({ message: 'Hiányzó refresh token' });
    }

    try {
      const tokenClaims = jwt.verify(renewalToken, process.env.REFRESH_TOKEN_SECRET);
      const account = await accountStore.findAccountByRefreshToken(renewalToken);

      if (!account || account.id !== tokenClaims.id) {
        return response.status(403).json({ message: 'Érvénytelen refresh token' });
      }

      const renewedAccessToken = jwt.sign(
        { id: account.id, email: account.email, role: account.role },
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: process.env.ACCESS_TOKEN_EXPIRES }
      );

      response.status(200).json({ accessToken: renewedAccessToken });
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError || error instanceof jwt.JsonWebTokenError) {
        return response.status(401).json({ message: 'Lejárt vagy érvénytelen refresh token' });
      }
      forwardError(error);
    }
  },

  async endSession(request, response, forwardError) {
    const renewalToken = request.cookies?.refreshToken;

    try {
      if (renewalToken) {
        const account = await accountStore.findAccountByRefreshToken(renewalToken);
        if (account) {
          await accountStore.saveRefreshToken(account.id, null);
        }
      }

      const clearingCookieOptions = {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'Strict'
      };

      response.clearCookie('refreshToken', clearingCookieOptions);
      response.status(200).json({ message: 'Sikeres kijelentkezés' });
    } catch (error) {
      forwardError(error);
    }
  },

  async readProfile(request, response, forwardError) {
    try {
      const account = await accountStore.findAccountById(request.user.id);

      if (!account) {
        return response.status(404).json({ message: 'Felhasználó nem található' });
      }

      response.status(200).json(account);
    } catch (error) {
      forwardError(error);
    }
  }

};

export default accountActions;
