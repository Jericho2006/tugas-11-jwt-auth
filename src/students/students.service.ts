import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';
import { Student } from './entities/student.entity.js';

@Injectable()
export class StudentsService {
  private students: Student[] = [
    {
      id: 1,
      name: 'Budi Santoso',
      email: 'budi.santoso@example.com',
      major: 'Rekayasa Perangkat Lunak',
    },
  ];
  private nextId = 2;

  create(createStudentDto: CreateStudentDto): Student {
    const newStudent: Student = {
      id: this.nextId++,
      ...createStudentDto,
    };
    this.students.push(newStudent);
    return newStudent;
  }

  findAll(): Student[] {
    return this.students;
  }

  findOne(id: number): Student {
    const student = this.students.find((item) => item.id === id);
    if (!student) {
      throw new NotFoundException(`Student dengan ID ${id} tidak ditemukan`);
    }
    return student;
  }

  update(id: number, updateStudentDto: UpdateStudentDto): Student {
    const index = this.students.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Student dengan ID ${id} tidak ditemukan`);
    }

    this.students[index] = {
      ...this.students[index],
      ...updateStudentDto,
    };

    return this.students[index];
  }


  remove(id: number): { message: string; deletedData: Student } {
    const index = this.students.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Student dengan ID ${id} tidak ditemukan`);
    }

    const deletedData = this.students.splice(index, 1)[0];
    return {
      message: `Student dengan ID ${id} berhasil dihapus`,
      deletedData,
    };
  }
}