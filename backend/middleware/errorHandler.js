export const errorHandler = (applicationError, request, response, continueRequest) => {
  const responseCode = applicationError.statusCode || 500;
  const errorMessage = applicationError.message || 'Szerveroldali hiba történt';

  response.status(responseCode).json({ message: errorMessage });
};
