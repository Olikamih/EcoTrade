import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard'; // Mantemos a proteção de login

@Controller('transactions')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  // 1. Rota para injetar dados simulados de Open Finance (App de trabalho, banco, etc)
  // Descomente a linha abaixo se quiser obrigar o login para criar transações
  // @UseGuards(JwtAuthGuard) 
  @Post()
  create(@Body() createTransactionDto: CreateTransactionDto) {
    return this.transactionsService.create(createTransactionDto);
  }

  // 2. Rota para o Dashboard (Carteira) puxar o extrato financeiro
  // @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return this.transactionsService.findAll();
  }
}