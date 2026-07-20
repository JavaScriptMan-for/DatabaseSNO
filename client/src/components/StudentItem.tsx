import { FC } from "react";
import { Student, Achievements } from "../../types/students.type";

interface Props {
    data: Student
}

interface CategoryItemProps {
    field: string,
    value: string | number
}

const CategoryItem: FC<CategoryItemProps> = ({ field, value }) => {
    return (
        <div className="info-block">
            <span className="field">{field}:</span>
            <span className="value">{value}</span>
        </div>
    )
}

interface AchievementsProps {
    achievements: Achievements | null
}

type StrNull = string | null

interface OneAchievementsProps {
    field: string,
    value: StrNull[] | null
}

const OneAchievementsItem: FC<OneAchievementsProps> = ({ field, value }) => {
    return (
        <div key={Date.now()} className="achievements-one-item">
            <span className="field">{field}:</span>
            {
                value && value.length > 0 ? value.map((item, index) =>
                    <div key={index} className="achievement">
                        <span className="achievement-text">{index + 1}) {item}</span>
                    </div>
                )
                : <div key={Date.now()} className="achievement"><span className="achievement-text">Отсутствует</span></div>
            }
        </div>
    )
    
}

const AchievementsItem: FC<AchievementsProps> = ({ achievements }) => {
    return (
        <details className="achievements-list">
            <summary>Достижения</summary>
            { achievements ?
            <>
                <span className="punkt">#1</span>
                <OneAchievementsItem field="победитель (лауреат) международного конкурсного мероприятия" value={achievements[1].winner_international_event}/>
                <OneAchievementsItem field="победитель (лауреат) всероссийского конкурсного мероприятия" value={achievements[1].winner_allrussian_event}/>
                <OneAchievementsItem field="победитель (лауреат) регионального конкурсного мероприятия" value={achievements[1].winner_regional_event}/>
                <OneAchievementsItem field="призер международного конкурсного мероприятия" value={achievements[1].priser_international_event}/>
                <OneAchievementsItem field="призер всероссийского конкурсного мероприятия" value={achievements[1].priser_allrussian_event}/>
                <OneAchievementsItem field="призер регионального конкурсного мероприятия" value={achievements[1].priser_regional_event}/>
                <span className="punkt">#2</span>
                <OneAchievementsItem field="Опыт участия в выполнении научно-исследовательских, опытно-конструкторских работ или реализация инновационных проектов (название, выходные данные)" value={achievements[2].experience_participation_and_dev}/>
                <span className="punkt">#3 Наличие публикации в рецензируемых научных (учебно-научных, учебно-методических) изданиях и журналах, материалах  конференций, сборниках (указать все выходные данные: Название журнала (либо название конференции), № журнала, год и месяц выпуска выпуска (либо дата проведения конференции), организатор конференции, название статьи, авторы, страницы, количество печатных листов)</span>
                <OneAchievementsItem field="индексируемых в «Белом списке»" value={achievements[3].index_white_list}/>
                <span className="pp">входящих в перечень рецензируемых научных изданий, в которых должны быть опубликованы основные научные результаты диссертаций на соискание ученой степени кандидата наук, на соискание ученой степени доктора наук, которым Высшей аттестационной комиссией при Министерстве науки и высшего образования Российской Федерации установлена</span>
                <ul>
                    <li><OneAchievementsItem field="первая (K1) категория" value={achievements[3].includes_list_scientific_publications[1]}/></li>
                    <li><OneAchievementsItem field="вторая (K2) категория" value={achievements[3].includes_list_scientific_publications[2]}/></li>
                    <li><OneAchievementsItem field="третья (K3) категория" value={achievements[3].includes_list_scientific_publications[3]}/></li>
                </ul>
                <OneAchievementsItem field="издаваемых федеральными государственными образовательными организациями высшего образования и научными организациями или федеральными органами исполнительной власти" value={achievements[3].published_federal_state}/>
                <span className="punkt">#4</span>
                <OneAchievementsItem field="Наличие полученных результатов интеллектуальной деятельности, подтвержденных патентом, свидетельством (все выходные данные)" value={achievements[4].has_results_patent}/>
                <span className="pp">Наличие международной, всероссийской или региональной награды (приза) за результаты научной, образовательной, культурно-творческой или спортивной деятельности (указать название мероприятия, сроки проведения с... по... (дд.мм.гггг), организатор мероприятия, указать: место проведения или онлайн)</span>
                <ul>
                    <li><OneAchievementsItem field="международная награда (приз)" value={achievements[4].has_rewards.international}/></li>
                    <li><OneAchievementsItem field="всероссийская награда (приз)" value={achievements[4].has_rewards.allrussian}/></li>
                    <li><OneAchievementsItem field="региональная награда (приз)" value={achievements[4].has_rewards.regional}/></li>
                </ul>
                <OneAchievementsItem field="Опыт педагогической деятельности (где, когда)" value={achievements[4].teaching_experience}/>
            </>
            : <div className="value">Отсутствуют</div>
            }
        </details>
    )
}

const StudentItem: FC<Props> = ({ data }) => {
    return (
        <div key={data.id} className="item">
            <CategoryItem field="ФИО" value={data.fullname}/>
            <CategoryItem field="Институт" value={data.university}/>
            <CategoryItem field="Справка об отсутсвии задолженностей" value={data.isDept}/>
            <CategoryItem field="Код специальности" value={data.codeSpecialization}/>
            <CategoryItem field="Курс обучения" value={data.course_of_study}/>
            <CategoryItem field="Уровень" value={data.level}/>
            <AchievementsItem achievements={data.achievements}/>
        </div>
    )
}

export default StudentItem