import express from "express";
const express = require("express");
app = express();
app.path("/products", () => "products");
app.listen(3000, () => "app runs");
