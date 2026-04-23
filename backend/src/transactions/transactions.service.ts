import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FinancialRecord } from './transaction.entity'; 
import { User } from '../users/user.entity';
import { CreateTransactionDto } from './dto/create-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectRepository(FinancialRecord)
    private financialRecordRepository: Repository<FinancialRecord>,
    
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(createTransactionDto: CreateTransactionDto) {
    const { userId } = createTransactionDto;

    // 1. Verifica se o usuário autônomo existe
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('Usuário não encontrado!');
    }

    // 2. Cria o novo registro financeiro (Simulação Open Finance)
    const newRecord = this.financialRecordRepository.create({
      ...createTransactionDto,
      user: user, // Faz a ligação com o dono da conta
    });

    // 3. Salva no banco de dados
    return this.financialRecordRepository.save(newRecord);
  }

  async findAll() {
    // Retorna o extrato de todas as transações
    return this.financialRecordRepository.find({ relations: ['user'] });
  }
}