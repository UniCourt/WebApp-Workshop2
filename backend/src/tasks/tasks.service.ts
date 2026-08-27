import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  findAll() {
    return this.taskRepository.find();
  }

  findOne(id: number) {
    return this.taskRepository.findOneBy({ id });
  }

  create(task: Partial<Task>) {
    const newTask = this.taskRepository.create(task);
    return this.taskRepository.save(newTask);
  }

  async update(id: number, body: Partial<Task>) {
    await this.taskRepository.update(id, body);
    return this.findOne(id);
  }

  async remove(id: number) {
    await this.taskRepository.delete(id);

    return {
      message: 'Task deleted successfully',
    };
  }
}
