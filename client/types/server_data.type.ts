import { Student } from "./students.type"
interface OnlyMessage {
    message: string
}
export interface IGetStudents extends OnlyMessage {
    chunks: Student[],
    pages: number
}