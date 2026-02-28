import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { User } from '../user/User';
import { Category } from './Category';
import { ExamType } from './ExamType';
import { Comment } from './Comment';
import { PostLike } from './PostLike';
import { Group } from './Group';
import { Hashtag } from './Hashtag';

@Entity('Questions')
export class Question {
    @PrimaryGeneratedColumn('uuid')
    QuestionID!: string;

    @Column({ type: 'text' })
    Content!: string;

    @Column({ type: 'varchar', length: 600, nullable: true })
    ImageUrl!: string | null;

    @ManyToOne(() => User, user => user.Questions)
    @JoinColumn({ name: 'AuthorID' })
    Author!: User;

    @ManyToOne(() => Category, category => category.Questions)
    @JoinColumn({ name: 'CategoryID' })
    Category!: Category;

    @ManyToOne(() => ExamType, examType => examType.Questions)
    @JoinColumn({ name: 'ExamTypeID' })
    ExamType!: ExamType;

    @CreateDateColumn({ type: 'timestamp' })
    CreatedAt!: Date;

    @OneToMany(() => Comment, comment => comment.Question)
    Comments!: Comment[];

    @OneToMany(() => PostLike, like => like.Question)
    Likes!: PostLike[];

    @ManyToMany(() => Group, group => group.Questions)
    Groups!: Group[];

    @ManyToMany(() => Hashtag, hashtag => hashtag.Questions)
    @JoinTable({ name: 'QuestionHashtags' })
    Hashtags!: Hashtag[];
}
