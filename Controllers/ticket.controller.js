import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
import Ticket from "../Models/Ticket.schema.js";

dotenv.config();
export const createTicket = async (req, res) => {
  try {
    const { subject, description } = req.body;
    const newTicket = new Ticket({
      user: req.user.id,
      subject,
      description,
    });

    await newTicket.save();
    res.status(201).json(newTicket);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};
// Get all tickets of a user
export const getUserTickets = async (req, res) => {
  try {
    const tickets = await Ticket.find({ user: req.user.id });
    res.status(200).json(tickets);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
};
