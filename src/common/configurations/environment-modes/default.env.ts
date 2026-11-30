import { EnvironmentInterface } from '../environment.interface';

export const defaultEnv = (): EnvironmentInterface => ({
  port: Number(process.env.PORT),
  fullbackLanguage: process.env.FULLBACK_LANGUAGE as string,
});
