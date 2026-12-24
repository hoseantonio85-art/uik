# Object Card v1.0 — draft reference

Общий композиционный компонент NORM / ORM для работы с объектом в реестре. Не заменяет автоматически существующие Card или ListCardLayout. HTML — исходный нейтральный эталон от 7 декабря 2026, не production API.

## Назначение
Одна карточка на объект, одна основная цель открытия. Для тематической группы без единой цели перехода использовать Island; для сравнения одинаковых показателей рассмотреть таблицу. Не создавать отдельную карточку для каждого значения.

## Анатомия
```text
Object Card (vertical, padding 16 / 24)
├─ Body (horizontal)
│  ├─ Primary (required, fill)
│  │  ├─ Header (Title, Tag Group, Metadata, Header Meta/Actions)
│  │  └─ Content (Metrics Group, Description, Details, Local Actions)
│  └─ Secondary (optional, independent column)
└─ Additional Content (optional, full width)
```
Header целиком внутри Primary. Статус справа от Title не является Secondary. Теги сверху или справа — предложенная настройка Header. При отсутствии Secondary Primary занимает всю ширину. Additional нужен для содержимого под обеими колонками; в Single обычно достаточно Primary. Обязательного Footer нет.

## Концептуальные свойства
Padding 16/24, Show Secondary, Show Additional, Secondary Content и Additional Content (instance swap). Single/Split — производные композиции. Возможности Pixso и фактический API проверять отдельно. Радиус, ширина, соотношение колонок и прочие настройки HTML — исследовательские, не утверждённые токены.

## Наполнение
Переиспользовать Metadata, Description, Metrics Group, Metric, Tag Group, Actions, Expander. Inline/stacked, plain/filled, число метрик, динамика, прогресс и редактирование принадлежат вложенному содержимому. Не перемножать варианты поверхности.

## Поведение и проверка
Основная поверхность открывает объект. Вложенные действия, поля и экспандеры независимы. Проверять клавиатуру, видимый фокус, длинные заголовки, отсутствие пустот при скрытии зон, доступность действий, сохранение контекста при раскрытии. Hover/focus/selected, ошибки, загрузка, responsive и обе темы требуют отдельной проверки в целевом приложении; эталон не подтверждает их production-реализацию.

## Галерея
31 техническая сборка: 4 core compositions, 4 Header, 5 Primary, 4 Secondary, 5 Additional, 7 Metric, 2 Padding. Chart и смешанный Secondary — перспективные сборки, не обязательные варианты. Compact Card Group — отдельный паттерн, не включён в исходный HTML.

## Источники
- [Согласованная архитектура и история](https://github.com/hoseantonio85-art/product-hub/blob/main/notes/ui-kit-design-system.md)
- [Исходный конфигуратор](object-card-minimal-v1.html)
- [Декабрьские правила карточек](https://github.com/hoseantonio85-art/ui-kit-ai-ready/blob/documentation/descriptions/design-system/patterns/entity-cards.md)
- [Выбор смысловой группы](https://github.com/hoseantonio85-art/ui-kit-ai-ready/blob/documentation/descriptions/design-system/patterns/content-groups.md)

## Статус
Концептуальная архитектура согласована 4 декабря; HTML сохранён 7 декабря. Публикация эталона не означает утверждение production API, токенов или завершение проверки NORM/ORM. Не включать закрытые скриншоты, данные и код.
