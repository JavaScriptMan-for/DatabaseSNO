import { Request, Response } from "express";
import fs from "fs"

import Students from "../models/Students.model";
import { StudentsNames } from "../services/names.array";
import SplitChunks from "../services/split_chunks";
import { addAchivements } from "../services/add_achievements.services";
import { Achievements } from "../types/achievements.types";

interface StudentType {
    id: number,
    fullname: string,
    university: string,
    isDept: string,
    codeSpecialization: string,
    level: String,
    course_of_study: number,
    achievements: Achievements | null
}

class StudentsController {
    public async insert_students(req: Request, res: Response): Promise<any> {

    const sheet_datas = StudentsNames.sheet_data;

    const students: StudentType[] = []

    const dir: string[] = fs.readdirSync('xlsx');

    sheet_datas.forEach(sheet_data => {
        const surname = sheet_data['ФИО'].split(" ")[0]
        const name = sheet_data['ФИО'].split(" ")[1]
        const patronymic = sheet_data['ФИО'].split(" ")[2]


        let filename = dir.filter((item) => item.toLowerCase().includes(surname.toLowerCase()))

        //Против однофамильцев
        if(filename.length > 1) filename = filename.filter((item) => item.toLowerCase().includes(name.toLowerCase()))
        if(filename.length > 1) filename = filename.filter((item) => item.toLowerCase().includes(patronymic.toLowerCase()))
        
        const achievements = addAchivements(filename[0])

        const data: StudentType = {
            id: sheet_data['№'],
            fullname: sheet_data["ФИО"],
            university: sheet_data['Институт'],
            isDept: sheet_data['Справка об отсутсвии задолженностей'],
            codeSpecialization: sheet_data['Код специальности'],
            level: sheet_data['Уровень'],
            course_of_study: sheet_data['Курс обучения'],
            achievements: achievements ? achievements : null  
    }
        students.push(data)
    })
    
    const studentIds = students.map(s => s.id);
        const existingStudents = await Students.find(
            { id: { $in: studentIds } },
            { id: 1 } // Возвращаем только поле id
        ).lean();

        // 3. Создаем Set с существующими ID для быстрого поиска
        const existingIds = new Set(existingStudents.map(s => s.id));

        // 4. Фильтруем только новых студентов (которых нет в БД)
        const newStudents = students.filter(s => !existingIds.has(s.id));

        // 5. Вставляем только новых студентов
        if (newStudents.length > 0) {
            const result = await Students.insertMany(newStudents);
        }

    return res.status(200).json({message: "Пользователи успешно добавлены"})
    }
    public async get_students(req: Request, res: Response): Promise<any> {
        try {
            let page = parseInt(req.params.page);
            if(isNaN(page)) page = 1

            const students = await Students.find();
            
            const count = students.length
            if(count < 1) return res.status(404).json({message: "Студенты не найдены"})

            const students_chunks = SplitChunks(students)

            if(page > students_chunks.length) page = students_chunks.length - 1

            if(!page) {
                return res.status(200).json({message: "Студенты успешно получены", chunks: students, pages: students_chunks.length})
            }
            
            return res.status(200).json({message: "Студенты успешно получены", chunks: students_chunks[page - 1],  pages: students_chunks.length})

        } catch (error) {
            console.error(error)
            res.status(500).json({message: "Server Error"})
        }
    }
}

export default StudentsController