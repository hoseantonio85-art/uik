# AccordionPanel v1.0 — draft reference

Новый компонент, единый для ОРМ и Норм. Существующие Accordion / AccordionItem не изменять. Island — статическая композиционная основа, не отдельный Section.

## Анатомия
Header (обязательные title и toggle; опциональные counter, metadata, actions, step, description, leading icon) + Content. Локальные действия внутри Content, отдельного Footer нет.

## Параметры
- Regular / Compact: предварительно 24 / 16 px padding, 20 / 16 px title, 24 / 20 px indicator.
- Surface / Outlined / Subtle; нейтральные поверхности по теме.
- Leading по умолчанию, Trailing при обоснованной композиции. Circle по умолчанию, Plain для плотного контента. Down в collapsed, Up в expanded независимо от позиции.
- Divider optional; обычно не нужен при собственных границах вложенных карточек.
- Standalone, Stacked, Separated, Nested — композиции, не отдельные компоненты.
- Multiple expanded по умолчанию; single только при обоснованном сценарии.

## Правила агента
Не скрывать ключевые KPI и статусы; небольшие важные секции оставлять раскрытыми. Если скрывать нечего — Island. Переход к объекту — навигация, не AccordionPanel. В группе единое оформление. Не создавать отдельные варианты для каждого типа контента. Использовать существующие карточки, виджеты, формы и метаданные Magic/AI. Вложенность только при смысловой необходимости. Состояние формы не должно теряться при сворачивании.

## Accessibility
Нативная кнопка раскрытия, aria-expanded, aria-controls, видимый focus, Enter/Space. Действия Header независимы от toggle. Учитывать reduced motion. Проверить семантику заголовков и контраст при production реализации.

## API gap
В архиве ui-kit-0.283.0 существующий Accordion оборачивает @v-uik/accordion, имеет variant view/edit и fullWidth; AccordionItem управляет expanded и передаёт onChange. Новый AccordionPanel не является заменой. Параметры выше — концептуальная модель, не подтверждённый React API. Токены, темы, точные размеры и интеграцию проверить в локальном корпоративном репозитории. HTML — нейтральный интерактивный референс, не production код. Исходные скриншоты и корпоративные данные не публиковать.
