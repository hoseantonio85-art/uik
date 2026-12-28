# Документация UIK

Источник структуры и содержимого выдержек — [catalog.json](../catalog.json). Индивидуальные Markdown-файлы формируются из него командой `node scripts/export-docs.mjs` из корня репозитория. Проверка синхронности — `node scripts/export-docs.mjs --check`.

| Раздел | Содержание |
| --- | --- |
| [Foundations](foundations/) | 2 материала |
| [Components](components/) | 47 описаний; отдельно [AccordionPanel](../accordion-panel-v1.md) и [Object Card](../object-card-minimal-v1.md) |
| [Compositions](compositions/) | 8 описаний составных блоков и экранов |
| [Patterns](patterns/) | 11 описаний повторяемых взаимодействий |
| [Scenarios](scenarios/README.md) | Полные сценарии пока не опубликованы |
| [Guidelines](guidelines/) | 4 руководства |

Существующие прямые ссылки в [UIK Pages](https://hoseantonio85-art.github.io/uik/) используют идентификаторы из каталога. Публикация галереи или выдержки не подтверждает наличие production-реализации.
