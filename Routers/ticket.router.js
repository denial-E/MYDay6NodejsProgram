import express from "express";
import {authMiddleware } from "../middleware/authmiddleware.js";

import { createTicket, getUserTickets } from "../Controllers/ticket.controller.js";

const router = express.Router();

router.post("/ticket-create",authMiddleware, createTicket);//http://localhost:3000/api/Ticket/ticket-create
router.get("/get-tickets",authMiddleware,getUserTickets);


export default router;
