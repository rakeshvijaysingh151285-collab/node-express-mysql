const myMiddleware = (req, res, next) => {
    console.log('Middleware is running');
    next();
  };
  
  router.use(myMiddleware); // Correct: myMiddleware is a function.
  