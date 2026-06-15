import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";


 export enum UserStatus {
    ACTIVE = 'active',
    INACTIVE = 'inactive',
    PENDING = 'pending',
    SUSPENDED = 'suspended',
    DELETED = 'deleted',
  }



@Entity("users")
export class User {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({type : "varchar", name : "username", nullable : false,  unique : true})
    username : string;
    
    @Column({type : "varchar", name : "email", nullable : false, unique : true})
    email : string;
        
    @Column({type : "text", name : "address", nullable : true})
    address : string;
    
    @Column({type : "text", name : "password", nullable : false})
    password : string;

    @Column({type : "text", name : "email_verification_token", nullable : true, default : null})
    email_token : string;
    
    @Column({type : "text", name : "password_reset_token", nullable : true, default : null})
    password_reset_token : string;
    
    @Column({name : "status", nullable : false, default : UserStatus.PENDING, type : "enum", enum : UserStatus})
    status : UserStatus;

    @CreateDateColumn({ name: 'created_at', type : "timestamp", nullable : true })
    created_at: Date;
  
    @UpdateDateColumn({ name: 'updated_at', type : "timestamp", nullable : true })
    updated_at: Date;
  
    @DeleteDateColumn({ name: 'deleted_at', type: 'timestamp', nullable: true })
    deleted_at: Date;
  
}