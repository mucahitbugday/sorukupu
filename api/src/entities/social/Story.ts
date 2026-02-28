import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../user/User';

@Entity('Stories')
export class Story {
    @PrimaryGeneratedColumn('uuid')
    StoryID!: string;

    @Column({ type: 'text' })
    Content!: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'UserID' })
    User!: User;

    @CreateDateColumn({ type: 'timestamp' })
    CreatedAt!: Date;

    @Column({ type: 'timestamp', nullable: true })
    ExpireAt!: Date | null;
}
