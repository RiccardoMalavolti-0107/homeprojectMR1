import jwt from 'jsonwebtoken';

export const verifyToken = (request, response, continueRequest) => {
  const authorizationHeader = request.headers['authorization'];
  const headerToken = authorizationHeader && authorizationHeader.startsWith('Bearer ')
    ? authorizationHeader.slice(7).trim()
    : null;

  const sessionToken = headerToken || request.cookies?.accessToken;

  if (!sessionToken) {
    return response.status(401).json({ message: 'Hiányzó access token' });
  }

  jwt.verify(sessionToken, process.env.ACCESS_TOKEN_SECRET, (verificationError, tokenClaims) => {
    if (verificationError) {
      return response.status(401).json({ message: 'Érvénytelen vagy lejárt access token' });
    }

    request.user = tokenClaims;

    continueRequest();
  });
};