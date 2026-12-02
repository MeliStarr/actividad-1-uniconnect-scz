import { 
    Controller,
    Get,
    Param,
    ParseIntPipe, 

} from '@nestjs/common';
import{StudentsService} from './students.service.js';
@Controller('students')
export class StudentsController {
    constructor(
        private readonly studentsService: StudentsService,
    ) {}
    @Get()
    findAll() {
        return this.studentsService.findAll();
    }
    @Get('active')
    findActive() {
        return this.studentsService.FindByActive();//FindActive
    }
    @Get('document/:documento')
    findByDocument(
        @Param('documento') documento: string,
    ) {
        return this.studentsService.FindByDocument(documento);
    }
    @Get('validate/:matricula')
    validateEnrollment(
        @Param('matricula') matricula: string
    ) {
        return this.studentsService.validateEnrollment(matricula);
    }
    //Buscar estudiantes por semestre
    @Get('semester/:semestre')
    findBySemester(
        @Param('semestre', ParseIntPipe) semestre: number,
    ) {
        return this.studentsService.FindBySemester(semestre);
    }
    //Buscar estudiantes por carrera
    @Get('career/:carrera')
    findByCareer(
        @Param('carrera') carrera: string,
    ) {
        return this.studentsService.FindByCareer(carrera);
    }
    //Listar estudiantes graduados
    @Get('graduated')
    findGraduated() {
        return this.studentsService.FindGraduated();
    }
    //Consultar estudiantes por promedio
    @Get('average/:promedio')
    findByAverage(
        @Param('promedio', ParseIntPipe) promedio: number,
    ) {
        return this.studentsService.FindByAverage(promedio);
    }
    //Generar estadistica academica
    @Get('statistics')
    getAcademicStatistics() {
        return this.studentsService.GetAcademicStatistics();
    }
//lo del inge
    @Get(':id')
    findOne(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.studentsService.FindOne(id);
    }
}
