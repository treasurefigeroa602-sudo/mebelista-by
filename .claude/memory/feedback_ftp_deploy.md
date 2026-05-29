---
name: feedback-ftp-deploy
description: "Правило деплоя на hoster.by через FTP — использовать постоянное соединение (FTPSession), а не открывать новое на каждый файл"
metadata: 
  node_type: memory
  type: feedback
  originSessionId: c782a97e-f1d4-48da-a391-fc6d91d922db
---

Использовать класс `FTPSession` с постоянным соединением вместо открытия нового FTP-соединения на каждый файл.

**Why:** Сервер hoster.by блокирует IP при большом числе TCP-соединений. 600 файлов × 1 соединение = блокировка в середине деплоя. Одно постоянное соединение решает проблему полностью.

**How to apply:** При любом FTP-деплое использовать паттерн:
```python
class FTPSession:
    def __init__(self): self.ftp = None; self.cwd = None
    def connect(self):
        self.ftp = ftplib.FTP(timeout=60)
        self.ftp.connect(HOST, 21); self.ftp.login(USER, PASS)
    def ensure_cwd(self, path):
        if self.cwd != path: self.ftp.cwd(path); self.cwd = path
    def upload(self, local_path, remote_dir, remote_name, retries=3):
        for attempt in range(retries):
            try:
                if self.ftp is None: self.connect()
                self.ensure_cwd(remote_dir)
                with open(local_path, 'rb') as f:
                    self.ftp.storbinary(f'STOR {remote_name}', f)
                return True
            except Exception as e:
                try: self.ftp.quit()
                except: pass
                self.ftp = None; self.cwd = None
                if attempt < retries - 1: time.sleep(5)
        return False
    def close(self):
        if self.ftp:
            try: self.ftp.quit()
            except: pass
```
Пауза между файлами: **2 сек** (вместо 7 — при постоянном соединении сервер не блокирует).

**ВАЖНО: не закрывать соединение явно.** Не вызывать `s.close()` / `ftp.quit()` в конце скрипта. Пусть hoster.by сам разрывает соединение по таймауту. Явный `quit()` в скрипте — нарушение этого правила.

Связано: [[deployment_plan]]
