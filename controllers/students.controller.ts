import { Request, Response } from "express";
import fs from "fs"

import Students from "../models/Students.model";
import { StudentsNames } from "../services/names.array";
import SplitChanks from "../services/split_chunks";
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
        const filename = dir.filter((item) => item.toLowerCase().includes(surname.toLowerCase()))[0]
        
        const achievements = addAchivements(filename)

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
    await Students.insertMany(students);

    return res.status(200).json({message: "Пользоатели успешно добавлены"})
    }
    public async get_students(req: Request, res: Response): Promise<any> {
        try {
            const students = await Students.find();
            
            const count = students.length
            if(count < 1) return res.status(404).json({message: "Студенты не найдены"})

            const students_chanks = SplitChanks(students)

            return res.status(200).json({message: "Студенты успешно получены", chanks: students_chanks})

        } catch (error) {
            console.error(error)
            res.status(500).json({message: "Server Error"})
        }
    }
}

export default StudentsController