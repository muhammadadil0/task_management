const {body} = require('express-validator')

const registerValidation = [

body('username')
  .isLength({min:3})
  .withMessage('Name must be at least 3 chars'),

  body('email')
  .isEmail()
  .withMessage('Invalid Email'),

  body('password')
  .isLength({min:6})
  .withMessage('Password must be at least 6 chars')

];

const loginValidation = [
  body('email')
  .isEmail()
  .withMessage('Invalid Email'),

  body('password')
  .notEmpty()
  .withMessage('Password is required')
];

module.exports = {registerValidation, loginValidation};