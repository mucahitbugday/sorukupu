import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Question } from './Question';

@Entity('ExamTypes')
export class ExamType {
    @PrimaryGeneratedColumn('uuid')
    ExamTypeID!: string;

    @Column({ type: 'varchar', length: 100, unique: true })
    Name!: string;

    @OneToMany(() => Question, question => question.ExamType)
    Questions!: Question[];
}
