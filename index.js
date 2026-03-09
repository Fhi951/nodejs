import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send(`
  <html>
  <head>
  <title>Home</title>
  <style>
  body{
      font-family: Arial;
      background: #f2f2f2;
      text-align:center;
      padding:50px;
  }
  .card{
      background:white;
      padding:30px;
      border-radius:10px;
      box-shadow:0 0 10px rgba(0,0,0,0.1);
      display:inline-block;
  }
  h1{
      color:#2c3e50;
  }
  a{
      text-decoration:none;
      color:white;
      background:#3498db;
      padding:10px 20px;
      border-radius:5px;
  }
  </style>
  </head>

  <body>
      <div class="card">
          <h1>Welcome 👋</h1>
          <p>Ini tugas pertama perograman web 2</p>
          <br>
          <a href="/AboutMe">About Me</a>
      </div>
  </body>
  </html>
  `);
});

app.get("/AboutMe", (req, res) => {
  res.send(`
  <html>
  <head>
  <title>About Me</title>
  </head>

  <body style="font-family:Arial;text-align:center;background:#f2f2f2;padding:50px;">
      <h1>About Me</h1>
      <p>Nama: Lutfhi Febrian Noor</p>
      <p>Jurusan: Teknik Informatika</p>
      <p>Belajar: Node.js</p>
      <br>
      <a href="/">Home</a>
  </body>
  </html>
  `);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});