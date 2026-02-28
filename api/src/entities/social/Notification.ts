import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { User } from '../user/User';

@Entity('Notifications')
export class Notification {
    @PrimaryGeneratedColumn('uuid')
    NotificationID!: string;

    @ManyToOne(() => User)
    @JoinColumn({ name: 'UserID' })
    User!: User;

    @Column({ type: 'varchar', length: 255 })
    Type!: string;

    @Column({ type: 'text', nullable: true })
    Content!: string | null;

    @Column({ type: 'boolean', default: false })
    IsRead!: boolean;

    @CreateDateColumn({ type: 'timestamp' })
    CreatedAt!: Date;
}
