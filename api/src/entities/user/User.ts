import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany, ManyToMany, JoinTable } from 'typeorm';
import { Question } from '../social/Question';
import { Comment } from '../social/Comment';
import { Group } from '../social/Group';

@Entity('Users')
export class User {
    @PrimaryGeneratedColumn('uuid')
    UserID!: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    UserName!: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    Email!: string;

    @Column({ type: 'varchar', length: 255 })
    PasswordHash!: string;

    @CreateDateColumn({ type: 'timestamp' })
    CreatedAt!: Date;

    @OneToMany(() => Question, question => question.Author)
    Questions!: Question[];

    @OneToMany(() => Comment, comment => comment.User)
    Comments!: Comment[];

    @ManyToMany(() => Question)
    @JoinTable({ name: 'UserLibraries' })
    Library!: Question[];

    @ManyToMany(() => Group, group => group.Members)
    Groups!: Group[];
}
