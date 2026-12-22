# HelpDesk

Домашнее задание по теме «Работа с HTTP».

Сделал приложение для работы с заявками. Можно добавлять новые заявки, редактировать их, удалять и отмечать выполненными. При нажатии на заявку открывается её описание.

## Запустить

Сначала установить зависимости:

```bash
cd frontend
npm install
```

Запустить приложение:

```bash
npm start
```

После запуска открыть http://localhost:8080/.

## Сервер

Backend взят из задания.

Размещён на VPS B и доступен по адресу для проверки задания:

https://helpdesk-api.nas07.ru/

Получение списка заявок:

https://helpdesk-api.nas07.ru/?method=allTickets

Адрес сервера указан в файле `frontend/src/js/config.js`.

## Проверка

```bash
cd frontend
npm run lint
npm run build
```

## Ссылки

GitHub Pages: https://zloboglaz.github.io/ahj-http/

[![Build status](https://github.com/Zloboglaz/ahj-http/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/Zloboglaz/ahj-http/actions/workflows/deploy.yml)
