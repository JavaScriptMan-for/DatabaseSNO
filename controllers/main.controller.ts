import { Request, Response } from "express";

class MainController {
    async getMain (req: Request, res: Response) {
        try {
            res.status(200).json({message: "Успешно"})
        } catch (error) {
            res.status(500).json({message: "Ошибка сервера"})
        }
    }
}
export const {getMain} = new MainController();