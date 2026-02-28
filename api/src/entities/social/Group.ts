import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable, CreateDateColumn } from 'typeorm';
import { User } from '../user/User';
import { Question } from './Question';

@Entity('Groups')
export class Group {
    @PrimaryGeneratedColumn('uuid')
    GroupID!: string;

    @Column({ type: 'varchar', length: 255 })
    Name!: string;

    @ManyToMany(() => User, user => user.Groups)
    @JoinTable({ name: 'GroupMembers' })
    Members!: User[];

    @ManyToMany(() => Question, question => question.Groups)
    @JoinTable({ name: 'GroupQuestions' })
    Questions!: Question[];

    @CreateDateColumn({ type: 'timestamp' })
    CreatedAt!: Date;
}
