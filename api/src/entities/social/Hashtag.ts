import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Question } from './Question';

@Entity('Hashtags')
export class Hashtag {
    @PrimaryGeneratedColumn('uuid')
    HashtagID!: string;

    @Column({ type: 'varchar', length: 100, unique: true })
    Name!: string;

    @ManyToMany(() => Question, question => question.Hashtags)
    Questions!: Question[];
}
