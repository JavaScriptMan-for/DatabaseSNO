type StrNull = string | null
export interface Achievements {
    1: {
        winner_international_event: StrNull[] | null,
        winner_allrussian_event: StrNull[] | null,
        winner_regional_event: StrNull[] | null,

        priser_international_event: StrNull[] | null,
        priser_allrussian_event: StrNull[] | null,
        priser_regional_event: StrNull[] | null,
    },
    2: {
        experience_participation_and_dev: StrNull[] | null
    },
    3: {
        index_white_list: StrNull[] | null,
        includes_list_scientific_publications: {
            1: StrNull[] | null,
            2: StrNull[] | null,
            3: StrNull[]| null
        },
        published_federal_state: StrNull[] | null
    },
    4: {
        has_results_patent: StrNull[] | null,
        has_rewards: {
            international: StrNull[] | null,
            allrussian: StrNull[] | null,
            regional: StrNull[] | null
        },
        teaching_experience: StrNull[] | null
    }
}

export interface Student {
    id: number,
    fullname: string,
    university: string,
    isDept: string,
    codeSpecialization: string,
    level: string,
    course_of_study: string,
    achievements: Achievements | null
}
