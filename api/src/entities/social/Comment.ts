import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../user/User';
import { Question } from './Question';

@Entity('Comments')
export class Comment {
    @PrimaryGeneratedColumn('uuid')
    CommentID!: string;

    @Column({ type: 'text' })
    Content!: string;

    @ManyToOne(() => User, user => user.Comments)
    @JoinColumn({ name: 'UserID' })
    User!: User;

    @ManyToOne(() => Question, question => question.Comments)
    @JoinColumn({ name: 'QuestionID' })
    Question!: Question;

    @CreateDateColumn({ type: 'timestamp' })
    CreatedAt!: Date;
}
