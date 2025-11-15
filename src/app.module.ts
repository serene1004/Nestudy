import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { GuestbookModule } from './guestbook/guestbook.module';
import { Guestbook } from './guestbook/entities/guestbook.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        entities: [Guestbook],
        synchronize: config.get<string>('DB_SYNC') === 'true',
        charset: 'utf8mb4_unicode_ci',
      }),
    }),

    GuestbookModule,
  ],
})
export class AppModule {}
