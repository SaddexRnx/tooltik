/**
 * Russian UI strings. Type-checked against `en.ts`, so a missing or extra
 * translation key is a build error.
 */

import type { Dictionary } from "./en";

export const ru: Dictionary = {
  // header / chrome
  "meta.title": "ToolTik | Подготовка видео для TikTok, 100% в вашем браузере",
  "meta.description":
    "Преобразуйте, очистите и проверьте видео для TikTok полностью в браузере. Без загрузок, без серверов, без слежки.",
  "brand.name": "ToolTik",
  "nav.theme": "Тема",
  "nav.theme.light": "Светлая",
  "nav.theme.dark": "Тёмная",
  "nav.theme.tint": "Тёмная цветная",
  "nav.language": "Сменить язык",
  "nav.devMode": "Подробности для разработчика",
  "nav.devMode.show": "Показать подробности для разработчика",
  "nav.devMode.hide": "Скрыть подробности для разработчика",

  "simple.videoSafe": "Пиксели вашего видео остаются точно такими же.",
  "simple.checksDone": "Автоматически проверено перед скачиванием.",

  // honesty banner
  "honesty.body":
    "TikTok сжимает каждое видео после загрузки. ToolTik даёт ему чистый совместимый файл, но ни один инструмент не может обещать, каким будет результат.",

  // dropzone
  "drop.formats": "MP4, MOV, WebM или MKV, до 4 ГБ",
  "drop.selectAria": "Выберите видеофайл для подготовки",

  // errors
  "error.retry": "Выбрать другой файл",
  "error.not-video": "Такой тип видео не принимается. Выберите файл MP4, MOV, WebM или MKV.",
  "error.no-moov": "Не удалось прочитать видео. Файл может быть повреждён или в неподдерживаемом формате.",
  "error.no-mdat": "Этот файл выглядит неполным или повреждённым.",
  "error.no-video": "В этом файле не найдена видеодорожка.",
  "error.unsupported-codec":
    "Этот файл использует {codec}, который здесь не поддерживается. Экспортируйте его в H.264/MP4 и попробуйте снова.",
  "error.unsupported-boxes": "Такой тип видео не принимается.",
  "error.fragmented":
    "Это видео сохранено в потоковом формате, который нельзя обработать здесь. Сначала преобразуйте его в обычный файл MP4 и попробуйте снова.",
  "error.too-large": "Файлы больше 4 ГБ пока не поддерживаются.",
  "error.corrupt": "Файл выглядит повреждённым или усечённым.",
  "error.timescale-indivisible":
    "Тайминг кадров этого файла нельзя точно разделить, поэтому этот метод не применим.",
  "error.already-has-edit-list":
    "Этот файл уже содержит список монтажа, поэтому этот метод не применим.",
  "error.unknown": "Что-то пошло не так. Ваш исходный файл не был изменён.",

  // file info
  "info.resolution": "Разрешение",
  "info.fps": "Частота кадров",
  "info.duration": "Длительность",
  "info.size": "Размер файла",
  "info.videoCodec": "Видеокодек",
  "info.audioCodec": "Аудиокодек",
  "info.audioNone": "Без звука",
  "info.fastStart": "Структура для загрузки",
  "info.fastStart.yes": "Оптимизировано для загрузки",
  "info.fastStart.no": "Будет оптимизировано",
  "info.alreadyPatched": "Это видео уже обработано. Обработайте ваш исходный файл.",
  "info.decoded": "Декодированные кадры",
  "info.decoded.unavailable": "Недоступно",
  "info.decoded.errors": "ошибок",
  "info.decodeMode.full": "Полное декодирование",
  "info.decodeMode.sampled": "Выборочное декодирование",
  "info.rotation": "Поворот",
  "info.crosscheck.agree": "Независимый парсер согласен с нашим чтением этого файла",
  "info.crosscheck.conflict": "КОНФЛИКТ: два парсера расходятся в чтении этого файла",
  "info.crosscheck.notrun": "Проверка независимым парсером недоступна для этого файла",

  // decoded-content analysis
  "quality.black": "Чёрные кадры",
  "quality.duplicates": "Дубликаты кадров",
  "quality.clipped": "Полностью белые кадры",
  "quality.sharpness": "Средняя резкость",

  // conversion + default method
  "method.clean.name": "Чистая копия",
  "method.clean.desc": "Переносит индекс в начало и удаляет даты, геоданные и лишние теги. Картинка и звук копируются без изменений.",
  "method.experimental": "Экспериментальные методы переписывают тайминг или таблицы кадров. Пользователи сообщают о размытых, закрытых или скрытых видео после них. Чистая копия безопаснее.",
  "convert.body": "В нём используется {found}, такие файлы часто не загружаются или не воспроизводятся. ToolTik может преобразовать его в H.264 со звуком AAC прямо на этом устройстве.",
  "convert.keepOpen": "Для длинных видео это может занять несколько минут. Не закрывайте страницу.",
  "convert.action": "Преобразовать видео",
  "convert.done": "Преобразовано в H.264 и AAC на этом устройстве.",
  "convert.shrink": "Это видео больше 1080p или быстрее 60 FPS. Версия 1080p быстрее загрузится и легче воспроизводится.",
  "error.convert-failed": "Преобразовать не удалось. Исходный файл не изменён.",
  "error.convert-unavailable": "Этот браузер не может преобразовать это видео. Попробуйте свежий Chrome или Edge либо экспортируйте его в H.264 MP4.",

  // method chooser
  "method.title": "Метод",
  "method.containerOnly": "Перезапись только контейнера",
  "method.reencode": "Перекодирует медиа",
  "method.videoUntouched": "Видео не тронуто",
  "method.audioUntouched": "Аудио не тронуто",
  "method.reencodesVideo": "Видео перекодируется",
  "method.reencodesAudio": "Аудио перекодируется",
  "method.videoLabel": "Видео",
  "method.audioLabel": "Аудио",
  "method.evidence": "Свидетельство: результат {outcome}, механизм {mechanism}",
  "flag.yes": "Да",
  "flag.no": "Нет",
  "flag.failed": "Не удалось",

  // method eligibility + classification
  "method.eligible": "Применимо к этому файлу",
  "method.notEligible": "Не применимо к этому файлу",
  "method.cannotRun": "Этот метод не применим к этому файлу",
  "method.runAll": "Запустить все методы",
  "method.changesTiming": "Меняет тайминг кадров",
  "method.changesMetadata": "Меняет метаданные",
  "method.reason.codec-not-avc": "Требуется видео H.264/AVC",
  "method.reason.fps-unsupported": "Требуется видео 60 или 120 кадров/с",
  "method.reason.timescale-indivisible": "Тайминг кадров этого файла нельзя точно разделить",
  "method.reason.already-has-edit-list": "В этом файле уже есть список монтажа",
  "method.reason.unsupported": "Не поддерживается для этого файла",
  "method.reason.eligibility-error": "Не удалось проверить этот метод для этого файла",
  "method.reason.cancelled": "Остановлено до запуска этого метода",
  "info.fragmentedNormalized":
    "Источник был записан фрагментами и перед анализом нормализован в обычный MP4.",

  // method comparison
  "compare.title": "Сравнение методов",
  "compare.desc":
    "Каждый метод запускался независимо от вашего исходного файла. Результаты - только локальная проверка.",
  "compare.running": "Выполняются методы…",
  "compare.cancel": "Отмена",
  "compare.stage.queued": "В очереди",
  "compare.stage.patching": "Подготовка…",
  "compare.stage.structural": "Проверка структуры…",
  "compare.stage.payload": "Проверка данных…",
  "compare.stage.audio": "Проверка звука…",
  "compare.stage.decoded": "Декодирование кадров…",
  "compare.stage.done": "Завершено",
  "compare.status.passed": "Пройдено",
  "compare.status.failed": "Провалено",
  "compare.status.unsupported": "Не применимо",
  "compare.status.skipped": "Пропущено",
  "compare.col.status": "Статус",
  "compare.col.patch": "Время обработки",
  "compare.col.structural": "Структура",
  "compare.col.payload": "Данные",
  "compare.col.frames": "Кадры",
  "compare.col.audio": "Звук",
  "compare.col.overall": "Итог",
  "compare.use": "Использовать этот результат",
  "compare.selectHint": "Выберите результат, чтобы просмотреть и скачать его.",
  "compare.noOutput": "Нет результата для просмотра",
  "result.timingWarning":
    "Этот метод меняет заявленный тайминг кадров; локальные плееры могут показывать видео иначе, чем источник.",
  "result.localOnly": "Только локальная проверка. Тест на TikTok не проводился.",
  "action.exportReport": "Скачать отчёт (JSON)",

  // quality report
  "report.title": "Проверка качества",
  "report.chip.video": "Видео {value}",
  "report.chip.audio": "Аудио {value}",
  "report.finding.ok": "Замечаний нет",
  "report.finding.vfr": "Обнаружен неравномерный тайминг кадров",
  "report.finding.metadata": "Найдены даты записи или лишние теги; будут удалены при подготовке",
  "report.finding.bitrate-high": "Очень высокий битрейт ({value}); TikTok в любом случае сожмёт его",
  "report.finding.bitrate-low": "Низкий битрейт ({value}) для этого разрешения",
  "report.finding.resolution": "Выше 1080p; TikTok уменьшит его",
  "report.finding.bitdepth": "{value} цвет; на TikTok конвертируется в 8 бит",
  "report.finding.audio-low": "Низкий битрейт аудио ({value})",
  "report.finding.gop": "Ключевые кадры далеко друг от друга (каждые {value} кадров)",

  // prepare options
  "options.title": "Параметры",
  "option.scrub": "Удалить даты и лишние теги",
  "option.scrub.desc": "Даты записи и случайные метаданные удаляются из подготовленного файла.",
  "option.flatten": "Использовать постоянный тайминг кадров",
  "option.flatten.desc": "Рекомендуется при неравномерном тайминге; воспроизведение после загрузки будет плавным.",

  // buttons
  "action.patch": "Подготовить моё видео",
  "action.download": "Скачать моё видео",
  "action.downloadHint": "Сохранено как {name}",
  "action.reset": "Начать заново",
  "action.another": "Обработать другое видео",

  // results
  "result.title": "Ваше видео готово",
  "result.subtitle": "Чистая копия, проверена и готова к загрузке.",
  "result.stats": "Сводка",
  "result.stat.input": "Исходный размер",
  "result.stat.output": "Размер после обработки",
  "result.stat.delta": "Разница",
  "result.stat.duration": "Длительность",
  "result.highlights": "Что вы получаете",
  "result.highlight.ready": "Исходная частота кадров сохранена",
  "result.highlight.quality": "Качество сохранено, без перекодирования",
  "result.highlight.fast": "Оптимизировано для быстрой загрузки",
  "result.highlight.private": "Обработано только на вашем устройстве",
  "result.integrity.verified": "Исходный файл проверен",
  "result.integrity.failed": "Проверка не пройдена: исходный файл изменился. Скачивание отключено.",
  "result.integrity.unverified": "Не удалось проверить исходный файл. Скачивание отключено.",
  "result.section.source": "Источник",
  "result.section.method": "Метод",
  "result.section.validation": "Проверка",
  "result.source.resolution": "Разрешение",
  "result.source.duration": "Длительность",
  "result.source.codec": "Видеокодек",
  "result.source.audio": "Звук",
  "result.source.container": "Контейнер",
  "result.source.size": "Размер файла",
  "result.gate.structural": "Структурно корректно",
  "result.gate.payload": "Медиа сохранено",
  "result.gate.decoded": "Декодированные кадры проверены",
  "result.gate.audio": "Звук сохранён",
  "result.validation.total": "Проверено за {ms} мс",
  "result.status.verified": "ПРОВЕРЕНО ЛОКАЛЬНО",
  "result.status.failed": "ПРОВЕРКА ПРОВАЛЕНА",
  "result.tiktok.notTested":
    "Не проверялось на TikTok. Локальные проверки не могут доказать, как любая платформа обработает этот файл.",

  // footer
  "footer.privacy":
    "Приватность: видео обрабатываются полностью в вашем браузере. Нет серверов, загрузок, аналитики и cookie.",
  "footer.disclaimer": "Не аффилировано с TikTok или ByteDance. Используйте на свой риск.",
  "footer.noCopyright":
    "ToolTik не изменяет отпечатки, перцептивные хэши и что-либо, связанное с определением авторских прав.",

  // states

  // Peek: the cat's own words and the main flow
  "peek.title": "Накорми меня видео.",
  "peek.sub": "Ты получишь чистую копию, которую TikTok сможет открыть. Видео не покидает твоё устройство.",
  "peek.choose": "Выбрать видео",
  "peek.drag": "Да, отпускай!",
  "peek.look": "Дай посмотрю.",
  "peek.found": "Это надо прожевать.",
  "peek.capped": "Готовая копия будет в 1080p.",
  "peek.keep": "Оставить как есть",
  "peek.big": "Ого, большое.",
  "peek.big.body": "Твоё видео: {size}, {fps} кадров/с. Оставь его таким или сделай копию 1080p, она загрузится быстрее.",
  "peek.big.keep": "Оставить размер",
  "peek.big.shrink": "Сделать копию 1080p",
  "peek.work.convert": "Преобразую картинку и звук",
  "peek.work.clean": "Делаю чистую копию",
  "peek.work.check": "Сверяю с твоим видео",
  "peek.done": "Держи.",
  "peek.done.same": "Картинка и звук точно такие же, как были.",
  "peek.done.converted": "Преобразовано для TikTok: {size}, {fps} кадров/с.",
  "peek.saved": "Сохранено",
  "peek.again": "Ещё одно",
  "peek.error": "Это я есть не могу.",
  "peek.unsafe": "Копия не прошла проверку, поэтому скачать её нельзя. Исходный файл не изменён.",
  "peek.dev": "Готов, когда скажешь.",
  "peek.changed": "Что изменилось",
  "peek.before": "До",
  "peek.after": "После",
  "peek.picture": "Картинка",
  "peek.sound": "Звук",
  "peek.tags": "Даты и метки",
  "peek.index": "Индекс",
  "peek.same": "Без изменений",
  "peek.now": "Было {from}, стало {to}",
  "peek.tags.removed": "Удалены",
  "peek.tags.none": "Не найдены",
  "peek.index.moved": "Перенесён в начало",
  "peek.index.ok": "Уже был в начале",
  "peek.checked": "Проверка",
  "peek.checks": "Все проверки пройдены: {n}",
  "peek.upload": "Потом загрузи так",
  "peek.upload.1": "Открой tiktok.com на компьютере.",
  "peek.upload.2": "Включи загрузку в высоком качестве, если есть такая опция.",
  "peek.upload.3": "Не добавляй музыку, текст, фильтры и обрезку в самом TikTok.",
};
