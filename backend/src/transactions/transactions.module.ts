import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TransactionsService } from './transactions.service';
import { TransactionsController } from './transactions.controller';
import { FinancialRecord } from './transaction.entity'; // <-- Nome atualizado!
import { User } from '../users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([FinancialRecord, User]), // <-- Atualizado aqui também!
  ],
  providers: [TransactionsService],
  controllers: [TransactionsController],
})
export class TransactionsModule {}