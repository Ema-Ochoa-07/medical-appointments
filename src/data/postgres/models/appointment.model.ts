import { BaseEntity, Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { User } from "./user.model";
import { Patient } from "./patient.model";

enum Estado{
    Programada = 'Programada',
    Atendida = 'Atendida',
    Cancelada = 'Cancelada',
    No_asistio = 'No_asistio'
}

enum Estado_fact{
    Pendiente = 'Pendiente',
    Llamado = 'Llamado',
    Facturado = 'Facturado',
    No_asistio = 'No_asistio'
}



enum Estado_turno{
    No_habilitado = 'No_habilitado',
    Llamado = 'Llamado',
    Facturado = 'Facturado',
    Atendido = 'Atendido',
}

@Entity()

export class Appointment extends BaseEntity{
    @PrimaryGeneratedColumn()
    id: number


 
     @Column({
        nullable:false,
        length:100,
        type:"varchar" 
    })
    especialidad: string

    

     @Column({
        nullable:false,
        length:100,
        type:"varchar" 
    })
    especialista: string



    @Column({
        nullable: false,
        enum: Estado,
        default: Estado.Programada,
        type: 'enum'
    })
    estado: Estado
   
    
        
    @Column({
        nullable:false,
        type:"timestamp"   
    })
    fecha_cita: Date

    

    @Column({
       nullable:true,
       length:100,
       type:"varchar"
    })
    observacion?: string | undefined;



    @Column({
        nullable: false,
        length:50,
        type: "varchar"
    })
    codigo_turno: string 



    @Column({
        nullable: false,
        length:50,
        type: "varchar"
    })
    codigo_fact: string 


    @Column({
        nullable: false,
        enum: Estado_fact,
        default: Estado_fact.Pendiente,
        type: 'enum'
    })
    estado_fact: Estado_fact


    @Column({
        nullable: false,
        enum: Estado_turno,
        default: Estado_turno.No_habilitado,
        type: 'enum'
    })
    estado_turno: Estado_turno


    
    @ManyToOne(() => User, (user) => user.appointmets)
    user:User

    @ManyToOne(() => Patient, (patient) => patient.appointmets)
    patient:Patient


    @CreateDateColumn()
    created_at: Date

    @UpdateDateColumn()
    updated_at: Date    

    
}