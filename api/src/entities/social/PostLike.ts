import { Entity, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn, Index } from 'typeorm';
import { User } from '../user/User';
import { Question } from './Question';

@Entity('PostLikes')
@Index(['User', 'Question'], { unique: true })
export class PostLike {
    @PrimaryGeneratedColumn('uuid')
    LikeID!: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'UserID' })
    User!: User;

    @ManyToOne(() => Question, question => question.Likes)
    @JoinColumn({ name: 'QuestionID' })
    Question!: Question;

    @CreateDateColumn({ type: 'timestamp' })
    CreatedAt!: Date;
}
