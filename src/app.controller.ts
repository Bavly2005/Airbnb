import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { NotFoundException } from './common/error-handeling/custom-exceptions/not-found.exception';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    throw new NotFoundException('Not found Hello');
    return this.appService.getHello();
  }

  // @Post()
  // createHello(): string {
  //   return this.appService.createHello();
  // }
}
