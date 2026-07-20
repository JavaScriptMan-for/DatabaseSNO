import XLSX from 'xlsx'
import path from 'path'

interface SheetDataType {
    "№": number,
    "ФИО": string,
    'Институт': string,
    'Справка об отсутсвии задолженностей': string,
    'Код специальности': string,
    'Уровень': string,
    'Курс обучения': number,
}

export namespace StudentsNames {
    const workbook = XLSX.readFile(path.resolve(__dirname, '../table.xlsx'))

    const sheet_name = workbook.SheetNames[0]

    const sheet = workbook.Sheets[sheet_name]

    export const sheet_data: SheetDataType[] = XLSX.utils.sheet_to_json(sheet)
}