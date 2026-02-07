const http = require('http');

// This variable stores ONLY the latest message
let storeMess = '';

const myserver = http.createServer((req, res) => {
  const url = req.url;

  // We handle everything only on '/'
  if (url === '/') {

    // when user click "ADD" button
    if (req.method === 'POST') {

      // This variable will collect data sent by the form
      let body = '';

      // 'data' event runs when form data starts coming
      req.on('data', data => {
        // Add incoming data to body
        body = body + data;
      });

      // 'end' event runs when ALL data is received
      req.on('end', () => {
        // body looks like: username=hello
        // split by '=' and take value part
        storeMess = body.split('=')[1];

        // Send HTML response back to browser
        res.setHeader('Content-Type', 'text/html');
        res.end(`
          <p>${storeMess}</p>
          <form action="/" method="POST">
            <input type="text" name="username">
            <button>Add</button>
          </form>
        `);
      });

    } 
    // WHEN PAGE LOADS NORMALLY (GET)
    else {
      res.setHeader('Content-Type', 'text/html');
      res.end(`
        ${storeMess ? `<p>${storeMess}</p>` : ''}
        <form action="/" method="POST">
          <input type="text" name="username">
          <button>Add</button>
        </form>
      `);
    }

  } 
  // ANY OTHER URL (NOT '/')
  else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/html');
    res.end('<h1>Page not found</h1>');
  }
});

// Start server on port 3000
myserver.listen(3000, () => {
  console.log('Server is running on port 3000');
});
