const {body} = require('express-validator')


const createTaskValidation = [

  body('title')
  .isLength({min:3})
  .withMessage('Title must be at least 3 character'),

  body('priority')
  .isIn(["low","medium","high"])
  .withMessage('Priority must be low, medium, or high'),

  body('status')
  .optional()
  .isIn(["pending","in-progress","complete"])
  .withMessage('Invalid status')



]

const updateTaskValidation = [
  body('title')
  .optional()
  .isLength({min:3})
  .withMessage('Title must be at least 3 character'),

  body('priority')
  .optional()
  .isIn(["low","medium","high"])
  .withMessage('Priority must be low, medium, or high'),

  body('status')
  .optional()
  .isIn(["pending","in-progress","complete"])
  .withMessage('Invalid status')
]

module.exports = {createTaskValidation, updateTaskValidation}