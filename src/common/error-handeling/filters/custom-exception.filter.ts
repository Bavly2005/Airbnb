import { ArgumentsHost, Catch, ExceptionFilter, Logger } from '@nestjs/common';
import { Response } from 'express';
import { BaseCustomException } from '../custom-exceptions/base-custom.exception';
import { I18nContext, I18nService, I18nValidationException } from 'nestjs-i18n';
import { formatInputValidationErrors } from '../input-validation/format-input-validation-errors';

@Catch()
export class CustomExceptionFilter implements ExceptionFilter {
  // private readonly logger = new Logger(CustomExceptionFilter.name);
  constructor(private readonly i18nService: I18nService) {}

  catch(exception: any, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    // Handle custom exceptions that inherit from BaseCustomException
    if (exception instanceof BaseCustomException) {
      return response.status(exception.status).send({
        errors: exception.formateError(),
      });
    }

    // Handle input validation exception (from class-validator)
    if (exception instanceof I18nValidationException) {
      const formatedErrors = formatInputValidationErrors(
        exception.errors,
        this.i18nService,
        host,
      );
      return response.status(400).send({ errors: formatedErrors });
    }

    // unkonw exceptions
    Logger.error(exception?.message ?? exception, exception?.stack);
    response.status(500).json({
      errors: [{ message: 'Internal Server Error' }],
    });
  }
}
