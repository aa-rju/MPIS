/**
 * src/app.js
 *
 * THE MIDDLEWARE PIPELINE
 * -----------------------
 * Express processes requests through middlewares in ORDER.
 * The order here matters:
 *
 * 1. requestId        → tag every request with unique ID (first, so all logs have it)
 * 2. cors             → handle CORS before anything else touches the request
 * 3. express.json()   → parse body (must come before routes)
 * 4. routes           → business logic
 * 5. 404 handler      → catch requests that matched no route
 * 6. errorHandler     → catch all errors thrown in routes/services (MUST be last)
 *
 * WHY REGISTER errorHandler LAST?
 * Express identifies error-handling middleware by having 4 parameters (err, req, res, next).F
 * It must be registered AFTER all routes, otherwise errors from routes won't reach it.
 */

const express = require("express");
const cors = require("cors");

const requestId = require("./middlewares/requestId");
const errorHandler = require("./middlewares/errorHandler");

const authRoutes = require("./modules/auth/auth.routes");
const userRoutes = require("./modules/users/users.routes");
const sheetRoutes = require("./modules/sheets/sheets.routes");
const permissionRoutes = require("./modules/permissions/permissions.routes");

// ── Phase 2 Modules ──────────────────────────────────────────────────────────
const assetRoutes = require("./modules/assets/assets.routes");
const inventoryRoutes = require("./modules/sheets/inventory.routes");
const rateRoutes = require("./modules/sheets/rate_table.routes");
const rawMatRoutes = require("./modules/sheets/raw_material.routes");
const ordersRoutes = require("./modules/sheets/orders.routes");
const maintRoutes = require("./modules/sheets/maintenance.routes");
const plantRoutes      = require("./modules/sheets/plant_report.routes");


const app = express();

// ─── Global Middlewares ───────────────────────────────
app.use(requestId);

app.use(
  cors({
    origin: "https://demo.bluedogtreats.com",
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" })); // limit body size — prevent large payload attacks

// ─── Health Check ─────────────────────────────────────
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// ─── Routes ───────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/sheets", sheetRoutes);
app.use("/api/permissions", permissionRoutes);

// Phase 2 routes
app.use("/api/assets", assetRoutes);
app.use("/api/inventory", inventoryRoutes);
app.use("/api/rates", rateRoutes);
app.use("/api/rawmaterial", rawMatRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/maintenance", maintRoutes);
app.use("/api/plantreport", plantRoutes);

// ─── 404 Handler ──────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: `Route ${req.method} ${req.url} not found`,
  });
});

// ─── Centralized Error Handler (MUST be last) ─────────
app.use(errorHandler);

module.exports = app;

