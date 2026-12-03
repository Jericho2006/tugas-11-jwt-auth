import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator';

export class CreateStudentDto {
  @IsString({ message: 'Nama harus berupa teks (string)' })
  @IsNotEmpty({ message: 'Nama tidak boleh kosong' })
  @MinLength(3, { message: 'Nama minimal harus 3 huruf' })
  name: string;

  @IsEmail({}, { message: 'Format email tidak valid' })
  @IsNotEmpty({ message: 'Email tidak boleh kosong' })
  email: string;

  @IsString({ message: 'Jurusan (major) harus berupa teks (string)' })
  @IsNotEmpty({ message: 'Jurusan (major) tidak boleh kosong' })
  major: string;
}