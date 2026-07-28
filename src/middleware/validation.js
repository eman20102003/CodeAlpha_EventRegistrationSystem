import { body } from "express-validator";

export const registerValidation = [
    body("name")
        .notEmpty()
        .withMessage("Name is required"),
    body("email")
        .isEmail()
        .withMessage("Valid email required"),
    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),

];

export const loginValidation = [
    body("email")
        .isEmail(),
    body("password")
        .notEmpty(),

];



export const eventValidation = [
  body("title")
    .notEmpty()
    .withMessage("Title is required"),
  body("description")
    .notEmpty()
    .withMessage("Description is required"),
  body("location")
    .notEmpty()
    .withMessage("Location is required"),
  body("date")
    .isISO8601()
    .withMessage("Invalid date"),
  body("capacity")
    .isInt({ min: 1 })
    .withMessage("Capacity must be greater than zero"),

];