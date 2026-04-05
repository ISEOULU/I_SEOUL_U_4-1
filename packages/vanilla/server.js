import express from "express";
import fs from "fs";
import { render } from "./src/main-server.js";

// const prod = process.env.NODE_ENV === "production";
const port = process.env.PORT || 5173;
// const base = process.env.BASE || (prod ? "/front_7th_chapter4-1/vanilla/" : "/");

const app = express();

app.get("*all", async (req, res) => {
  const template = fs.readFileSync("./index.html", "utf-8");

  const rendered = await render(req.url);

  const html = template.replace("<!--app-head-->", rendered.head).replace("<!--app-html-->", rendered.html);

  res.send(html);
});

// Start http server
app.listen(port, () => {
  console.log(`React Server started at http://localhost:${port}`);
});
