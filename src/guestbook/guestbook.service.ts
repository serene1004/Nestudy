// src/guestbook/guestbook.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Guestbook } from './entities/guestbook.entity';
import { CreateGuestbookDto } from './dto/create-guestbook.dto';

@Injectable()
export class GuestbookService {
  constructor(
    @InjectRepository(Guestbook)
    private readonly guestbookRepo: Repository<Guestbook>,
  ) {}

  async create(dto: CreateGuestbookDto): Promise<Guestbook> {
    const entity = this.guestbookRepo.create({
      name: dto.name,
      content: dto.content,
    });
    return this.guestbookRepo.save(entity);
  }

  async findAll(): Promise<Guestbook[]> {
    return this.guestbookRepo.find({
      order: { id: 'DESC' }, // 최신순
    });
  }
}
