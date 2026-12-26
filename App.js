import React from "react";
import { HashRouter } from "react-router";
import App from "./src/hands-on/App.jsx";
import "./src/index.css";
import "./src/App.css";

export default function Root() {
  return React.createElement(HashRouter, null, React.createElement(App));
}
