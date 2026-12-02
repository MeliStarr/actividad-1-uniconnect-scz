import { 
    Injectable,
    NotFoundException,
    BadRequestException,//edit m
} 
from '@nestjs/common';

import { Student } from './interfaces/student.interface.js';
import { STUDENTS } from './data/students.data.js';
@Injectable()
export class StudentsService {
    private readonly students: Student[] = STUDENTS;

    findAll(): Student[] {
        return this.students;
    }
    FindOne(id: number): Student {
        const student = this.students.find((item) => item.id === id);
        if (!student) {
            throw new NotFoundException('Estudiante no encontrado');
        }
        return student;
    }
    FindByDocument(documento: string): Student[] {
        return this.students.filter(
            (item) => item.documento === documento,
        );
    }
    FindByActive(): Student[] {
        return this.students.filter(
            (item) => item.estado === 'ACTIVO ',
        );
    }
    validateEnrollment(matricula: string) {
        const student = this.students.find(
            (item) => item.matricula === matricula,
        );
        if (!student) {
            throw new NotFoundException(
                'Matricula no encontrada',
            );
        }
        return{
            matricula: student.matricula,
            
        }
    }

    //Buscar estudiantes por semestre
    FindBySemester(semestre: number): Student[] {
        if (semestre < 1) {
            throw new BadRequestException('Semestre no valido');
        }

        return this.students.filter(
            (item) => item.semestre === semestre,
        );
    }//Buscar estudiantes por carrera
    FindByCareer(carrera: string): Student[] {
        if (!carrera.trim()) {
            throw new BadRequestException('Debe ingresar una carrera');
        }

        return this.students.filter(
            (item) => item.carrera.toLowerCase() === carrera.trim().toLowerCase(),
        );
    }//Listar estudiantes graduados
    FindGraduated(): Student[] {
        return this.students.filter(
            (item) => item.estado.trim() === 'GRADUADO',
        );
    }//Consultar estudiantes por promedio igual o superior al solicitado
    FindByAverage(promedio: number): Student[] {
        if (promedio < 0 || promedio > 100) {
            throw new BadRequestException('El promedio debe estar entre 0 y 100');
        }

        return this.students.filter(
            (item) => item.promedio >= promedio,
        );
    }//Generar estadistica academica
    GetAcademicStatistics() {
        const total = this.students.length;
        const graduados = this.students.filter(
            (item) => item.estado.trim() === 'GRADUADO',
        ).length;

        const activos = this.students.filter(
            (item) => item.estado.trim() === 'ACTIVO',
        ).length;

        const inactivos = this.students.filter(
            (item) => item.estado.trim() === 'INACTIVO',
        ).length;

        const retirados = this.students.filter(
            (item) => item.estado.trim() === 'RETIRADO',
        ).length;

        const promedioGeneral = total > 0
            ? this.students.reduce((suma, item) => suma + item.promedio, 0) / total
            : 0;

        return {
            totalEstudiantes: total,
            estudiantesActivos: activos,
            estudiantesInactivos: inactivos,
            estudiantesGraduados: graduados,
            estudiantesRetirados: retirados,
            promedioGeneral: Number(promedioGeneral.toFixed(2)),
        };
    }

}
