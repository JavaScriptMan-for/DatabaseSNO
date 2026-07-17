import { Achievements } from "../types/achievements.types";
import XLSX from 'xlsx'
/**
 * 
 * @param path_str Path to .xlsx file. Into this file has information about achievements
 * @returns Returned array with typeof Achievements
 */

function getColumn(index: number, data: any[]) {
    const column = data.map((row: any) => row[index] || '').filter((item: any) => item !== '')
    return column
}

export function addAchivements(path_str: string): Achievements | null {
    if(!path_str) return null

    const workbook = XLSX.readFile(`./xlsx/${path_str}`);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    
    // Преобразуем в массив массивов
    const data: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    const achievements: Achievements = {
        1: {
        winner_international_event: null,
        winner_allrussian_event: null,
        winner_regional_event: null,

        priser_international_event: null,
        priser_allrussian_event: null,
        priser_regional_event: null,
    },
    2: {
        experience_participation_and_dev: null
    },
    3: {
        index_white_list: null,
        includes_list_scientific_publications: {
            1: null,
            2: null,
            3: null
        },
        published_federal_state: null
    },
    4: {
        has_results_patent: null,
        has_rewards: {
            international: null,
            allrussian: null,
            regional: null
        },
        teaching_experience: null
    }
    }

    //Заполнение достижений
    const import_data = data.slice(11)

    //I
    achievements[1].winner_international_event = getColumn(0, import_data)
    achievements[1].winner_allrussian_event = getColumn(1, import_data)
    achievements[1].winner_regional_event = getColumn(2, import_data)

    achievements[1].priser_international_event = getColumn(3, import_data)
    achievements[1].priser_allrussian_event = getColumn(4, import_data)
    achievements[1].priser_regional_event = getColumn(5, import_data)

    //II
    achievements[2].experience_participation_and_dev = getColumn(6, data.slice(10))
    
    //III
    achievements[3].index_white_list = getColumn(7, import_data)

    achievements[3].includes_list_scientific_publications[1] = getColumn(8, data.slice(12))
    achievements[3].includes_list_scientific_publications[2] = getColumn(9, data.slice(12))
    achievements[3].includes_list_scientific_publications[3] = getColumn(10, data.slice(12))
    
    achievements[3].published_federal_state = getColumn(11, import_data)

    //IV
    achievements[4].has_results_patent = getColumn(12, import_data)
    
    achievements[4].has_rewards.international = getColumn(13, data.slice(12))
    achievements[4].has_rewards.allrussian = getColumn(14, data.slice(12))
    achievements[4].has_rewards.regional = getColumn(15, data.slice(12))

    achievements[4].teaching_experience = getColumn(16, import_data)

    console.log(achievements[4].has_rewards)
    return achievements
  
}
addAchivements('Александровская Анастасия Сергеевна_Forma.xlsx')