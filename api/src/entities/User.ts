import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('Users')
export class User {
    @PrimaryGeneratedColumn()
    UserID!: number;

    @PrimaryGeneratedColumn()
    MemberID!: number;

    @Column({ type: 'varchar', length: 255, unique: true })
    UserName!: string;

    @Column({ type: 'varchar', length: 255, unique: true })
    Email!: string;

    @Column({ type: 'varchar', length: 255 })
    PasswordHash!: string;

    @CreateDateColumn({ type: 'timestamp' })
    CreatedAt!: Date;
}
