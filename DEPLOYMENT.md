# Deployment-Plan: n8n Custom Node auf VPS installieren

> [!NOTE]
> Wir verwenden die erstellte Datei `n8n-nodes-dummyjsonrecipes-0.1.0.tgz`. Das ist dein fertiges "Paket", das wir nur auf den Server schieben und dort installieren müssen.

---

## 🛠️ Vorbereitung

Stelle sicher, dass du folgende Daten für deinen VPS hast:
- **IP-Adresse** (z.B. `123.45.67.89`)
- **Benutzername** (meistens `root` oder dein eigener User)
- **Passwort** oder **SSH-Key**

---

## Schritt 1: Datei auf den Server hochladen

Du hast zwei Möglichkeiten. Wähle die, die dir einfacher erscheint.

### Variante A: Mit einem Programm (Empfohlen für Anfänger)
Lade dir **WinSCP** (Windows) oder **Cyberduck** (Mac/Windows) herunter.
1. Öffne das Programm.
2. Verbinde dich mit deinem VPS (IP, User, Passwort).
3. Ziehe die Datei `n8n-nodes-dummyjsonrecipes-0.1.0.tgz` von deinem Computer auf den Server (am besten in das Verzeichnis `/root/` oder `/home/dein-user/`).

### Variante B: Über die Kommandozeile (PowerShell)
Führe diesen Befehl auf deinem PC aus (ersetze die Platzhalter):
```powershell
scp "C:\Users\aaas\OneDrive\2. Privat\Bilder\Dokumente\Desktop\n8n node teil2\n8n-nodes-dummyjsonrecipes\n8n-nodes-dummyjsonrecipes-0.1.0.tgz" root@DEINE_VPS_IP:/root/
```

---

## Schritt 2: Auf dem VPS installieren

Verbinde dich jetzt per SSH mit deinem Server (z.B. mit Putty oder PowerShell: `ssh root@DEINE_VPS_IP`).

### Szenario 1: Du nutzt Docker (Am häufigsten)
Wenn dein n8n in einem Docker-Container läuft, müssen wir das Paket dort hineinbekommen.

**1. Herausfinden, wie der Container heißt:**
```bash
docker ps
```
Suche in der Liste nach n8n. Meistens heißt er `n8n` oder `n8n_1`.

**2. Datei in den Container kopieren:**
```bash
docker cp n8n-nodes-dummyjsonrecipes-0.1.0.tgz n8n:/home/node/
```
*(Ersetze `n8n` durch den Namen deines Containers, falls er anders heißt)*

**3. In den Container gehen und installieren:**
```bash
docker exec -it n8n /bin/sh
cd /home/node/.n8n
mkdir -p custom  # Falls es nicht existiert
cd custom
npm install /home/node/n8n-nodes-dummyjsonrecipes-0.1.0.tgz
exit
```

**4. n8n neu starten:**
```bash
docker restart n8n
```

---

### Szenario 2: Du hast n8n direkt installiert (npm/pm2)
Wenn du n8n ohne Docker betreibst:

1. Gehe in den n8n-Ordner:
   ```bash
   cd ~/.n8n
   mkdir -p custom
   cd custom
   ```

2. Installiere das Paket (Pfad zur Datei anpassen):
   ```bash
   npm install /root/n8n-nodes-dummyjsonrecipes-0.1.0.tgz
   ```

3. Starte n8n neu:
   ```bash
   pm2 restart n8n
   # ODER wenn du kein pm2 nutzt:
   # n8n stop
   # n8n start
   ```

---

## Schritt 3: Prüfen

1. Öffne dein n8n im Browser.
2. Erstelle einen neuen Workflow.
3. Suche im "+"-Menü nach **"DummyJSON Recipes"**.
4. 🎉 Fertig!

---

## Hilfe, es klappt nicht?
Falls Fehler auftreten, prüfe:
- Sind die Rechte korrekt? (`ls -la ~/.n8n/custom`)
- Nutzt du vllt. `docker-compose`? Dann musst du eventuell Volumes beachten (wir haben es oben direkt in den Container installiert, das ist am einfachsten, aber beim Löschen des Containers ist es weg. Für den Dauerbetrieb sollten wir es in ein Volume mounten).

Aber für den Anfang: **Mach Szenario 1!**
