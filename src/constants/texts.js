export const TEXT_EMPTY = 'Нет данных'
export const TEXT_LOADING = 'Загрузка...'
export const TEXT_RETRY = 'Повторить'
export const TEXT_LOAD_ERROR = 'Не удалось загрузить страницу'
export const TEXT_CHART_LOAD_ERROR = 'Не удалось загрузить график'
export const TEXT_ACTIONS = 'Действия'
export const TEXT_EDIT = 'Изменить'
export const TEXT_DELETE = 'Удалить'
export const TEXT_SAVE = 'Сохранить'
export const TEXT_CANCEL = 'Отмена'
export const TEXT_CREATE_RECORD = 'Добавить запись'
export const TEXT_EDIT_RECORD = 'Редактирование записи'
export const TEXT_ADD_RECORD = 'Добавление записи'
export const TEXT_FIND = 'Найти'
export const TEXT_RESET = 'Сброс'
export const TEXT_ALL = 'Все'
export const TEXT_SEARCH_ALL = 'Поиск по всем полям'
export const TEXT_SHOW_FILTERS = 'Показать все фильтры'
export const TEXT_HIDE_FILTERS = 'Скрыть фильтры'
export const TEXT_CONFIRM_TITLE = 'Подтверждение'
export const TEXT_CHECK_FORM = 'Проверьте форму'
export const TEXT_SAVED = 'Сохранено'
export const TEXT_CREATED = 'Создано'
export const TEXT_TABLE_NOT_FOUND = 'Таблица не найдена'
export const TEXT_TABLE_FALLBACK = 'Таблица'
export const TEXT_REPORT_NOT_FOUND = 'Отчёт не найден'
export const TEXT_DEFAULT_RECORD = 'Запись'
export const TEXT_CHOOSE = 'Выберите'
export const TEXT_DATE_PLACEHOLDER = 'ДД.ММ.ГГГГ'

export const TEXT_DRILL_HINT = 'Нажмите на цифру, чтобы раскрыть список записей.'
export const TEXT_REPORT_IDLE = 'Нажмите Сформировать чтобы получить отчёт.'
export const TEXT_TOTALS = 'Итоги'
export const TEXT_DRILL_TITLE = 'Детализация'
export const TEXT_METRIC = 'Показатель'
export const TEXT_COUNT = 'Количество'

export const TEXT_YEAR_PLACEHOLDER = 'ГГГГ'
export const TEXT_DAY = 'День'
export const TEXT_MONTH = 'Месяц'
export const TEXT_PERIOD_PLACEHOLDER = 'Период'

export const TEXT_PERIOD_LABEL = 'Период'
export const TEXT_CALENDAR_YEAR_LABEL = 'Календарный год'
export const TEXT_QUARTER_LABEL = 'Квартал'
export const TEXT_PERIOD_START_LABEL = 'Начало'
export const TEXT_PERIOD_RANGE_LABEL = 'Диапазон'
export const TEXT_PERIOD_FROM_LABEL = 'С'
export const TEXT_PERIOD_TO_LABEL = 'По'
export const TEXT_STUDY_YEAR_LABEL = 'Учебный год'
export const TEXT_FIVE_YEAR_PLACEHOLDER = 'ГГГГ-ГГГГ'
export const TEXT_FIVE_YEAR_LABEL = 'Пятилетка'
export const TEXT_RANGE_PERIOD_LABEL = 'Произвольный диапазон дат'
export const TEXT_DATE_PLACEHOLDER_SHORT = 'Дата'
export const TEXT_STUDY_YEAR_PLACEHOLDER = '2025/2026'
export const TEXT_LEARNER_REQUIRED =
  'Выберите обучающегося: курсанта, студента или слушателя ФПК / магистранта (ровно одного)'

export const TEXT_RESULTS_GROUP = 'Результаты'
export const TEXT_DICTS_GROUP = 'Справочники'
export const TEXT_REPORTS = 'Отчёты'
export const TEXT_QUICK_CREATE = 'Добавить'
export const TEXT_ACTIVE_FILTERS = 'Фильтры'

export const TEXT_LOGIN_TITLE = 'Вход'
export const TEXT_LOGIN = 'Логин'
export const TEXT_PASSWORD = 'Пароль'
export const TEXT_SIGN_IN = 'Войти'

export const TEXT_ADD_HINT =
  'Создать новую запись в справочнике (откроется в новой вкладке). Выбранное значение сохраняется автоматически'
export const TEXT_START_DATE = 'Дата начала'
export const TEXT_END_DATE = 'Дата окончания'
export const TEXT_FOUNDER = 'Учредитель'
export const TEXT_CITY = 'Город проведения'

export const TEXT_GENERATE = 'Сформировать'
export const TEXT_EXPORT_XLSX = 'Экспорт в Excel'
const TEXT_COURSE_WORD = 'курс'
export const TEXT_RECORD_BOOK_LABEL = 'Номер зачётной книжки'
export const TEXT_BIRTH_LABEL = 'Дата рождения'
export const TEXT_NEW_ITEM = '+ Новый'
export const TEXT_GROUP_MEMBERS_TITLE = 'Состав группы'
export const TEXT_MEMBERS_COUNT_LABEL = 'Участников'
export const TEXT_SUBDIVISION_LABEL = 'Подразделение'
export const TEXT_RANK_LABEL = 'Звание'
export const TEXT_CATEGORY_LABEL = 'Категория'
export const TEXT_CIRCLE_LABEL = 'Кружок'
export const TEXT_SPECIALITY_LABEL = 'Специальность'
export const TEXT_COURSE_LABEL = 'Курс'
export const TEXT_WORKPLACE_LABEL = 'Место работы и должность'
export const TEXT_POSITION_LABEL = 'Должность'
export const TEXT_FULL_NAME_LABEL = 'Полное название'
const TEXT_MORE_PREFIX = '+ ещё '

export function formatCourseLabel(course) {
  const isNum = /^\d+$/.test(String(course))
  return isNum ? course + ' ' + TEXT_COURSE_WORD : String(course)
}

export function formatMoreCount(count) {
  return TEXT_MORE_PREFIX + count
}

export const TEXT_APP_TITLE = 'База данных учёта научно-исследовательской работы обучающихся'
export const TEXT_MENU = 'Меню'
export const TEXT_HOME = 'Главная'
export const TEXT_LOGOUT = 'Выйти'
export const TEXT_COLLAPSE_MENU = 'Свернуть меню'
export const TEXT_SHOW_MENU = 'Показать меню'
export const TEXT_RESIZE_HINT = 'Потяните, чтобы изменить ширину (двойной клик - сбросить)'

export const TEXT_YES = 'Да'
export const TEXT_NO = 'Нет'

export function formatRowFallback(idx) {
  return 'Строка ' + (idx + 1)
}

export function formatDeleteConfirm(label) {
  return TEXT_DELETE + ' ' + label + '?'
}

export function formatBulkDeleteConfirm(count) {
  return 'Удалить выбранные записи (' + count + ' шт.)?'
}

export const TEXT_DELETE_SELECTED = 'Удалить выбранные'
export const TEXT_DELETED_COUNT = 'Удалено записей: '
export const TEXT_NOT_DELETED_COUNT = 'Не удалено записей: '
export const TEXT_TABLE_PUBLICATIONS = 'Публикации'
export const TEXT_TABLE_CONFERENCES = 'Конференции'
export const TEXT_TABLE_CONTESTS = 'Конкурсы'
export const TEXT_TABLE_ACTS = 'Акты о внедрении'
export const TEXT_TABLE_EXHIBITIONS = 'Кафедральные выставки'
export const TEXT_TABLE_GIFTED = 'Одарённая молодёжь'
export const TEXT_TABLE_CIRCLE_REPORTS = 'Доклады научного сообщества (кружка)'
export const TEXT_TABLE_SCIENCE_CIRCLES = 'Научные сообщества (кружки)'
export const TEXT_TABLE_PROBLEM_GROUPS = 'Проблемные группы (секции)'
export const TEXT_TABLE_FOUNDERS = 'Учредители конкурсов и конференций'

export const TEXT_ORG_PLACEHOLDER = 'Название организации'
export const TEXT_CIRCLE_PLACEHOLDER = 'Название научного сообщества (кружка)'
export const TEXT_GROUP_PLACEHOLDER = 'Название группы'
export const TEXT_YEAR_OR_STUDY_YEAR_PLACEHOLDER = 'ГГГГ или ГГГГ/ГГГГ, напр. 2025 или 2025/2026'

export const TEXT_MONTH_DAY_HINT = 'Можно указать точную дату или только месяц'

export const TEXT_ADD_FOUNDER = 'Добавить учредителя'
export const TEXT_ADD_ORGANIZATION = 'Добавить организацию'
export const TEXT_ADD_CONFERENCE = 'Добавить конференцию'
export const TEXT_ADD_CONTEST = 'Добавить конкурс'

export const TEXT_MSG_COURSE_REQUIRED = 'Выберите курс на момент участия'
export const TEXT_MSG_SUPERVISOR_REQUIRED = 'Выберите научного руководителя (ППС кафедры)'
export const TEXT_MSG_RESPONSIBLE_REQUIRED = 'Выберите ответственного (ППС кафедры)'
export const TEXT_MSG_DEPARTMENT_REQUIRED = 'Выберите кафедру'
export const TEXT_MSG_START_DATE_REQUIRED = 'Укажите дату начала'
export const TEXT_MSG_END_DATE_REQUIRED = 'Укажите дату окончания'
export const TEXT_MSG_DATE_RANGE = 'Дата окончания не может быть раньше даты начала'
export const TEXT_MSG_FOUNDER_REQUIRED = 'Выберите учредителя'
export const TEXT_MSG_ORGANIZATION_REQUIRED = 'Выберите организацию'
export const TEXT_MSG_CITY_REQUIRED = 'Укажите город проведения'
export const TEXT_MSG_CIRCLE_REQUIRED = 'Выберите научное сообщество (кружок)'
export const TEXT_MSG_WORK_TITLE_REQUIRED = 'Укажите название работы'
export const TEXT_MSG_CALENDAR_YEAR_REQUIRED = 'Укажите год (календарный)'
export const TEXT_MSG_REPORTS_COUNT_REQUIRED = 'Укажите количество докладов'
export const TEXT_MSG_YEAR_REQUIRED = 'Укажите год'
export const TEXT_MSG_ACADEMIC_YEAR_REQUIRED = 'Укажите учебный год'
export const TEXT_MSG_CONFERENCE_LEVEL_REQUIRED = 'Выберите уровень конференции'
export const TEXT_MSG_CONTEST_LEVEL_REQUIRED = 'Выберите уровень конкурса'
export const TEXT_MSG_CONFERENCE_REQUIRED = 'Выберите конференцию'
export const TEXT_MSG_REPORT_TITLE_REQUIRED = 'Укажите тему доклада'
export const TEXT_MSG_WORK_TYPE_REQUIRED = 'Выберите вид работы'
export const TEXT_MSG_CONTEST_REQUIRED = 'Выберите конкурс'
export const TEXT_MSG_RESULT_DATE_REQUIRED = 'Укажите дату получения результата'
export const TEXT_MSG_DATE_REQUIRED = 'Укажите дату'
export const TEXT_MSG_RESULT_REQUIRED = 'Выберите результат'
export const TEXT_MSG_ACTIVITY_TYPE_REQUIRED = 'Выберите вид деятельности'
export const TEXT_MSG_ACT_DATE_REQUIRED = 'Укажите дату акта'
export const TEXT_MSG_PUB_TYPE_REQUIRED = 'Выберите вид публикации'

export function requiredTitleMsg(entity) {
  return 'Укажите название ' + entity
}

export const TEXT_MSG_INTEGER = 'Введите целое число от '

export const TEXT_YEAR_CALENDAR = 'Год (календарный)'

export const TEXT_SELECT_LEARNER_FIRST = 'Сначала выберите обучающегося'
export const TEXT_SELECT_LEARNER_HINT =
  'Укажите курсанта, студента или слушателя ФПК / магистранта, чтобы увидеть доступные варианты'
export const TEXT_NO_LEARNER_CONFERENCES = 'У обучающегося нет участий в конференциях'
export const TEXT_NO_LEARNER_CONFERENCES_HINT =
  'У выбранного обучающегося пока нет зарегистрированных докладов на конференциях'
export const TEXT_NO_LEARNER_GROUPS = 'Обучающийся не состоит в проблемных группах'
export const TEXT_NO_LEARNER_GROUPS_HINT =
  'Выбранный обучающийся не включён ни в одну проблемную группу (секцию)'
export const TEXT_NO_SEARCH_RESULTS = 'Ничего не найдено'
export const TEXT_NO_SEARCH_RESULTS_HINT = 'Попробуйте изменить поисковый запрос'
export const TEXT_MULTI_SEARCH_PLACEHOLDER = 'Поиск и добавление (ФИО, группа, зачётка, факультет)...'
export const TEXT_SELECTED_COUNT = 'Выбрано'
export const TEXT_FOUND_COUNT = 'Найдено'
export const TEXT_ADD_FOUND = 'Добавить найденных'
export const TEXT_CLEAR_ALL = 'Очистить все'

export const TEXT_EXPORT_SETTINGS_TITLE = 'Настройки экспорта в Excel'
export const TEXT_EXPORT_DOWNLOAD = 'Скачать Excel'
export const TEXT_EXPORT_DETAILS_MODE = 'Раскрытие цифр (детализация)'
export const TEXT_EXPORT_DETAIL_METRICS = 'Какие показатели раскрывать'
export const TEXT_EXPORT_COLUMNS = 'Колонки для выгрузки'
export const TEXT_EXPORT_SUMMARY_METRICS = 'Показатели сводной таблицы'
export const TEXT_EXPORT_SCOPE = 'Объём выгрузки'
export const TEXT_EXPORT_OPTIONS = 'Дополнительные параметры'
export const TEXT_EXPORT_INCLUDE_TOTALS = 'Включать строку ИТОГО'
export const TEXT_EXPORT_HIDE_ZERO_ROWS = 'Скрывать строки с нулевыми показателями'
export const TEXT_EXPORT_EXPAND_GROUPS = 'Развернуть группы [+]/[-] при открытии файла'
export const TEXT_EXPORT_SELECT_DEFAULT = 'Как в таблице'
export const TEXT_EXPORT_SCOPE_ALL = 'Все записи по фильтрам'
export const TEXT_EXPORT_SCOPE_PAGE = 'Только текущая страница'
export const TEXT_EXPORT_SCOPE_SELECTED = 'Только выбранные в таблице'
export const TEXT_EXPORT_MODE_NONE = 'Без раскрытия (только таблица)'
export const TEXT_EXPORT_MODE_NONE_HINT = 'Выгружаются только сводные цифры отчёта'
export const TEXT_EXPORT_MODE_SHEETS = 'Отдельные вкладки в Excel'
export const TEXT_EXPORT_MODE_SHEETS_HINT = 'Каждый показатель раскрывается на отдельном листе книги'
export const TEXT_EXPORT_MODE_INLINE = 'Группировка [+]/[-] внутри листа'
export const TEXT_EXPORT_MODE_INLINE_HINT = 'Сворачиваемые строки расшифровки прямо под строками отчёта'
export const TEXT_EXPORT_MODE_BOTH = 'Группировка [+]/[-] + вкладки'
export const TEXT_EXPORT_MODE_BOTH_HINT = 'И сворачиваемые строки на первом листе, и отдельные вкладки'
