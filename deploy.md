# Деплой Shop-impuls на VPS (Beget, Ubuntu + Docker)

Пошаговая инструкция по развёртыванию интернет-магазина **Shop-impuls** (`Next.js 15` + `Prisma` + `PostgreSQL 16` в Docker) на чистый VPS Beget с ОС Ubuntu (22.04 / 24.04).

---

## 1. Подготовка сервера (Ubuntu)

Подключитесь к VPS по SSH и обновите систему:

```bash
ssh root@<IP_СЕРВЕРА>
apt update && apt upgrade -y
apt install -y git curl ca-certificates gnupg ufw nginx certbot python3-certbot-nginx
```

### Установка Docker и Docker Compose (v2)

Если на тарифе Beget Docker ещё не установлен (или используйте готовый образ Ubuntu + Docker при создании VPS):

```bash
curl -fsSL https://get.docker.com | sh
systemctl enable --now docker
docker --version
docker compose version
```

### Установка Node.js 20 LTS

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt install -y nodejs
node -v
npm -v
```

### Настройка фаервола (UFW)

Открываем только SSH, HTTP и HTTPS. Порт PostgreSQL (`5434`) наружу **не открываем** — БД должна быть доступна только локально на сервере:

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
ufw status
```

---

## 2. Клонирование проекта

Разместим проект в `/var/www/shop-impuls`:

```bash
mkdir -p /var/www
git clone https://github.com/NikDemik/Shop-impuls.git /var/www/shop-impuls
cd /var/www/shop-impuls
```

---

## 3. Настройка переменных окружения (`.env`)

Создайте файл `/var/www/shop-impuls/.env`:

```bash
nano /var/www/shop-impuls/.env
```

Пример содержимого для продакшена:

```env
# База данных PostgreSQL (контейнер docker-compose.yml, порт 5434)
DATABASE_URL="postgresql://impuls:impuls_secret@127.0.0.1:5434/impuls_shop?schema=public"

# Секрет для JWT-сессий (сгенерируйте: openssl rand -hex 32)
AUTH_SECRET="ЗАМЕНИТЕ_НА_СЛУЧАЙНУЮ_СТРОКУ_ИЗ_64_HEX_СИМВОЛОВ"

# Публичный URL сайта (для canonical, sitemap и метатегов)
NEXT_PUBLIC_SITE_URL="https://ваш-домен.ru"

# Доступ к API каталога base.sstmk.ru
BASE_API_URL="https://base.sstmk.ru/api/"
BASE_API_LOGIN="ВАШ_ЛОГИН"
BASE_API_PASS="ВАШ_ПАРОЛЬ"

# Сброс кэша витрины сразу после ночного cron-синка
SYNC_REVALIDATE_URL="http://127.0.0.1:3000/api/cron/revalidate"
REVALIDATE_TOKEN="ЗАМЕНИТЕ_НА_СЛУЧАЙНЫЙ_ТОКЕН"

# Опционально: отчёты синхронизации и алерты в Telegram
# TELEGRAM_BOT_TOKEN="123456789:ABC..."
# TELEGRAM_CHAT_ID="-1001234567890"
```

Сгенерировать случайные токены можно командой:

```bash
openssl rand -hex 32
```

> **Рекомендация по безопасности:** на продакшене желательно поменять пароль `impuls_secret` в `docker-compose.yml` (`POSTGRES_PASSWORD`) и в `DATABASE_URL` до первого запуска контейнера, а также ограничить доступ к `.env`: `chmod 600 /var/www/shop-impuls/.env`.

---

## 4. Запуск PostgreSQL в Docker и инициализация БД

Поднимите контейнер базы данных (`impuls-shop-db`, `postgres:16-alpine`, порт `127.0.0.1:5434` или `5434` из `docker-compose.yml`):

```bash
cd /var/www/shop-impuls
docker compose up -d
docker ps
```

Убедитесь, что статус контейнера `healthy`.

### Вариант А: Развёртывание с нуля (синхронизация через API)

```bash
npm ci
npx prisma generate
npx prisma db push
npm run sync
npm run seed:admin
```

После `npm run seed:admin` будет создан администратор по умолчанию (`admin@impuls-ups.ru` / `admin123`) — **обязательно смените пароль** после входа в `/admin` или в БД.

### Вариант Б: Восстановление из готового дампа (`pg_dump -Fc`)

Если вы переносите готовую базу из дампа (например, `impuls_roles_*.sql` и `impuls_impuls_shop_*.dump`):

```bash
# 1. Скопируйте файлы дампа на VPS, например в /tmp/

# 2. Восстановите роли (предупреждения "role already exists" — нормальны)
docker exec -i impuls-shop-db psql -U impuls -d postgres -v ON_ERROR_STOP=0 < /tmp/impuls_roles_2026-11-29.sql

# 3. Восстановите схему и данные
docker cp /tmp/impuls_impuls_shop_2026-11-29.dump impuls-shop-db:/tmp/restore.dump
docker exec impuls-shop-db pg_restore -U impuls -d impuls_shop --clean --if-exists /tmp/restore.dump
docker exec impuls-shop-db rm /tmp/restore.dump

# 4. Проверьте таблицы
docker exec impuls-shop-db psql -U impuls -d impuls_shop -c "\dt"
```

Затем установите зависимости и сгенерируйте Prisma Client:

```bash
cd /var/www/shop-impuls
npm ci
npx prisma generate
```

---

## 5. Сборка Next.js и настройка автозапуска (`systemd`)

Соберите продакшен-билд:

```bash
cd /var/www/shop-impuls
npm run build
```

Создайте systemd-юнит `/etc/systemd/system/shop-impuls.service`, чтобы сайт запускался автоматически и перезапускался при сбоях или перезагрузке VPS:

```bash
cat <<'EOF' > /etc/systemd/system/shop-impuls.service
[Unit]
Description=Shop-impuls Next.js App
After=network.target docker.service
Requires=docker.service

[Service]
Type=simple
WorkingDirectory=/var/www/shop-impuls
EnvironmentFile=/var/www/shop-impuls/.env
Environment=NODE_ENV=production
Environment=PORT=3000
Environment=HOSTNAME=127.0.0.1
ExecStart=/usr/bin/npm run start
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF
```

Запустите сервис и проверьте его статус:

```bash
systemctl daemon-reload
systemctl enable --now shop-impuls
systemctl status shop-impuls
```

Проверка локально на сервере:

```bash
curl -I http://127.0.0.1:3000
```

---

## 6. Настройка Nginx и SSL (Let's Encrypt)

Предварительно в панели DNS (Beget / регистратор) направьте A-запись вашего домена (`ваш-домен.ru` и `www.ваш-домен.ru`) на IP-адрес VPS.

Создайте конфиг Nginx `/etc/nginx/sites-available/shop-impuls`:

```bash
cat <<'EOF' > /etc/nginx/sites-available/shop-impuls
server {
    listen 80;
    server_name ваш-домен.ru www.ваш-домен.ru;

    client_max_body_size 20M;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF
```

Включите сайт, проверьте конфиг и выпустите SSL-сертификат:

```bash
ln -s /etc/nginx/sites-available/shop-impuls /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

certbot --nginx -d ваш-домен.ru -d www.ваш-домен.ru
```

Certbot автоматически настроит HTTPS, редирект с HTTP на HTTPS и автопродление сертификата.

---

## 7. Настройка ежедневной синхронизации (Cron)

Скрипт `scripts/sync-api.ts` сам подхватывает `.env` из текущей рабочей директории (`cd /var/www/shop-impuls`).

Откройте crontab:

```bash
crontab -e
```

Добавьте задачу (ежедневный запуск в `04:00` по времени сервера — после обновления курса ЦБ РФ):

```cron
0 4 * * * cd /var/www/shop-impuls && mkdir -p logs && /usr/bin/npm run sync >> logs/sync.log 2>&1
```

Проверить работу вручную можно в любой момент:

```bash
cd /var/www/shop-impuls
npm run sync
```

---

## 8. Обновление проекта (повторный деплой)

Когда в репозитории появились новые коммиты:

```bash
cd /var/www/shop-impuls
git pull origin main
npm ci
npx prisma generate
npx prisma db push
npm run build
systemctl restart shop-impuls
```

---

## 9. Полезные команды обслуживания

- **Логи приложения (Next.js):**
  ```bash
  journalctl -u shop-impuls -f -n 100
  ```
- **Логи синхронизации (cron):**
  ```bash
  tail -n 100 -f /var/www/shop-impuls/logs/sync.log
  ```
- **Статус и логи Docker-контейнера БД:**
  ```bash
  docker ps
  docker logs -f impuls-shop-db
  ```
- **Ручной бэкап БД на VPS:**
  ```bash
  docker exec impuls-shop-db pg_dump -U impuls -Fc impuls_shop > /root/impuls_shop_$(date +%F).dump
  ```
