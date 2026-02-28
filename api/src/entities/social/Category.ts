import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Question } from './Question';

@Entity('Categories')
export class Category {
    @PrimaryGeneratedColumn('uuid')
    CategoryID!: string;

    @Column({ type: 'varchar', length: 100, unique: true })
    Name!: string;

    @OneToMany(() => Question, question => question.Category)
    Questions!: Question[];
}
