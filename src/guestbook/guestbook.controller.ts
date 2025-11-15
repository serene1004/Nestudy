import { Body, Controller, Get, Post } from '@nestjs/common';
import { GuestbookService } from './guestbook.service';
import { CreateGuestbookDto } from './dto/create-guestbook.dto';
import { Guestbook } from './entities/guestbook.entity';

@Controller('guestbook')
export class GuestbookController {
  constructor(private readonly guestbookService: GuestbookService) {}

  @Get()
  async findAll(): Promise<Guestbook[]> {
    return this.guestbookService.findAll();
  }

  @Post()
  async create(@Body() dto: CreateGuestbookDto): Promise<Guestbook> {
    return this.guestbookService.create(dto);
  }
}
