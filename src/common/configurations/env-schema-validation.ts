import * as joi from 'joi';

export const envShcema: joi.ObjectSchema<any> = joi.object({
  PORT: joi.number().integer().required(),
  NODE_ENV: joi.string().required(),
  FULLBACK_LANGUAGE: joi.string().required().default('ar'),
  MONGO_URI: joi.string().required(),
});
