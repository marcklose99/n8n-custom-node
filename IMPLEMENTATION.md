# n8n Custom Node: DummyJSON Recipes – Implementationsplan

> [!NOTE]
> Dieser Plan baut auf deinem bestehenden NASA-Pics-Plan auf, ersetzt aber die NASA API durch die **DummyJSON Recipes API** (`https://dummyjson.com/recipes`). Die DummyJSON API braucht **keine Authentifizierung** – das vereinfacht einiges!

---

## API-Übersicht: DummyJSON Recipes

Alle verfügbaren Endpunkte, die wir in der Node abbilden:

| # | Operation | Methode | Endpoint | Beschreibung |
|---|-----------|---------|----------|-------------|
| 1 | Get All | `GET` | `/recipes` | Alle Rezepte abrufen (default 30) |
| 2 | Get Single | `GET` | `/recipes/{id}` | Einzelnes Rezept per ID |
| 3 | Search | `GET` | `/recipes/search?q={query}` | Rezepte durchsuchen |
| 4 | Get Tags | `GET` | `/recipes/tags` | Alle verfügbaren Tags |
| 5 | Get by Tag | `GET` | `/recipes/tag/{tag}` | Rezepte nach Tag filtern |
| 6 | Get by Meal Type | `GET` | `/recipes/meal-type/{type}` | Rezepte nach Mahlzeit-Typ |
| 7 | Add | `POST` | `/recipes/add` | Neues Rezept erstellen (simuliert) |
| 8 | Update | `PUT` | `/recipes/{id}` | Rezept aktualisieren (simuliert) |
| 9 | Delete | `DELETE` | `/recipes/{id}` | Rezept löschen (simuliert) |

**Pagination-Parameter** (für Get All, Search, Get by Tag, Get by Meal Type):
- `limit` – Anzahl Ergebnisse (0 = alle)
- `skip` – Ergebnisse überspringen
- `select` – Nur bestimmte Felder zurückgeben (kommasepariert)

**Sortierung** (für Get All):
- `sortBy` – Feldname zum Sortieren
- `order` – `asc` oder `desc`

---

## Schritt 1: Projekt einrichten

*(Bleibt gleich wie im bestehenden Plan)*

### 1.1 Repository erstellen und klonen
```bash
# Template: https://github.com/n8n-io/n8n-nodes-starter/generate
git clone https://github.com/<your-org>/<your-repo>.git n8n-nodes-dummyjsonrecipes
cd n8n-nodes-dummyjsonrecipes
```

### 1.2 Beispieldateien löschen
- `nodes/ExampleNode/`
- `nodes/HTTPBin/`
- `credentials/ExampleCredentials.credentials.ts`
- `credentials/HttpBinApi.credentials.ts`

### 1.3 Neue Dateien erstellen

| Datei | Pfad |
|-------|------|
| Node-Code | `nodes/DummyJsonRecipes/DummyJsonRecipes.node.ts` |
| Node-Metadaten | `nodes/DummyJsonRecipes/DummyJsonRecipes.node.json` |
| Icon | `nodes/DummyJsonRecipes/dummyjsonrecipes.svg` |

> [!IMPORTANT]
> **Keine Credentials-Datei nötig!** Die DummyJSON API ist öffentlich und braucht keinen API-Key.

### 1.4 Dependencies installieren
```bash
npm i
```

---

## Schritt 2: Icon hinzufügen

- SVG bevorzugt, alternativ PNG 60×60px
- Dateiname: `dummyjsonrecipes.svg` in `nodes/DummyJsonRecipes/`

---

## Schritt 3: Node erstellen

### 3.1 Imports

```typescript
import { INodeType, INodeTypeDescription } from 'n8n-workflow';
```

### 3.2 Hauptklasse

> [!WARNING]
> Klassenname = Dateiname! → `DummyJsonRecipes` → `DummyJsonRecipes.node.ts`

```typescript
export class DummyJsonRecipes implements INodeType {
    description: INodeTypeDescription = {
        // Details + Properties
    };
}
```

### 3.3 Node-Details

```typescript
displayName: 'DummyJSON Recipes',
name: 'dummyJsonRecipes',
icon: 'file:dummyjsonrecipes.svg',
group: ['transform'],
version: 1,
subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
description: 'Interact with the DummyJSON Recipes API',
defaults: {
    name: 'DummyJSON Recipes',
},
inputs: ['main'],
outputs: ['main'],
// KEINE credentials nötig!
requestDefaults: {
    baseURL: 'https://dummyjson.com',
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
},
```

### 3.4 Ressource: Recipes

Da wir nur **eine Ressource** haben (Recipes), definieren wir sie trotzdem als Resource-Dropdown – das ist Best Practice und macht die Node erweiterbar:

```typescript
{
    displayName: 'Resource',
    name: 'resource',
    type: 'options',
    noDataExpression: true,
    options: [
        {
            name: 'Recipe',
            value: 'recipe',
        },
    ],
    default: 'recipe',
},
```

### 3.5 Operationen

Hier kommen **alle 9 Operationen**:

```typescript
{
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: {
        show: { resource: ['recipe'] },
    },
    options: [
        {
            name: 'Get All',
            value: 'getAll',
            action: 'Get all recipes',
            description: 'Retrieve all recipes',
            routing: {
                request: { method: 'GET', url: '/recipes' },
            },
        },
        {
            name: 'Get',
            value: 'get',
            action: 'Get a recipe',
            description: 'Retrieve a single recipe by ID',
            routing: {
                request: { method: 'GET', url: '=/recipes/{{$parameter["recipeId"]}}' },
            },
        },
        {
            name: 'Search',
            value: 'search',
            action: 'Search recipes',
            description: 'Search recipes by keyword',
            routing: {
                request: { method: 'GET', url: '/recipes/search' },
            },
        },
        {
            name: 'Get Tags',
            value: 'getTags',
            action: 'Get all tags',
            description: 'Retrieve all available recipe tags',
            routing: {
                request: { method: 'GET', url: '/recipes/tags' },
            },
        },
        {
            name: 'Get by Tag',
            value: 'getByTag',
            action: 'Get recipes by tag',
            description: 'Retrieve recipes filtered by a specific tag',
            routing: {
                request: { method: 'GET', url: '=/recipes/tag/{{$parameter["tag"]}}' },
            },
        },
        {
            name: 'Get by Meal Type',
            value: 'getByMealType',
            action: 'Get recipes by meal type',
            description: 'Retrieve recipes filtered by meal type',
            routing: {
                request: { method: 'GET', url: '=/recipes/meal-type/{{$parameter["mealType"]}}' },
            },
        },
        {
            name: 'Create',
            value: 'create',
            action: 'Create a recipe',
            description: 'Add a new recipe (simulated)',
            routing: {
                request: { method: 'POST', url: '/recipes/add' },
            },
        },
        {
            name: 'Update',
            value: 'update',
            action: 'Update a recipe',
            description: 'Update an existing recipe (simulated)',
            routing: {
                request: { method: 'PUT', url: '=/recipes/{{$parameter["recipeId"]}}' },
            },
        },
        {
            name: 'Delete',
            value: 'delete',
            action: 'Delete a recipe',
            description: 'Delete a recipe (simulated)',
            routing: {
                request: { method: 'DELETE', url: '=/recipes/{{$parameter["recipeId"]}}' },
            },
        },
    ],
    default: 'getAll',
},
```

### 3.6 Operationsspezifische Felder

**Recipe ID** (für Get, Update, Delete):
```typescript
{
    displayName: 'Recipe ID',
    name: 'recipeId',
    type: 'number',
    required: true,
    default: 1,
    description: 'The ID of the recipe',
    displayOptions: {
        show: { operation: ['get', 'update', 'delete'] },
    },
},
```

**Suchbegriff** (für Search):
```typescript
{
    displayName: 'Search Query',
    name: 'searchQuery',
    type: 'string',
    required: true,
    default: '',
    description: 'Keyword to search for in recipes',
    displayOptions: {
        show: { operation: ['search'] },
    },
    routing: {
        request: { qs: { q: '={{$value}}' } },
    },
},
```

**Tag** (für Get by Tag):
```typescript
{
    displayName: 'Tag',
    name: 'tag',
    type: 'string',
    required: true,
    default: '',
    description: 'Tag to filter recipes (e.g. "Pakistani", "Italian", "Pizza")',
    displayOptions: {
        show: { operation: ['getByTag'] },
    },
},
```

**Meal Type** (für Get by Meal Type):
```typescript
{
    displayName: 'Meal Type',
    name: 'mealType',
    type: 'string',
    required: true,
    default: '',
    description: 'Meal type to filter (e.g. "Snack", "Dinner", "Breakfast")',
    displayOptions: {
        show: { operation: ['getByMealType'] },
    },
},
```

**Recipe-Daten** (für Create & Update):
```typescript
{
    displayName: 'Recipe Name',
    name: 'recipeName',
    type: 'string',
    required: true,
    default: '',
    description: 'Name of the recipe',
    displayOptions: {
        show: { operation: ['create', 'update'] },
    },
    routing: {
        send: {
            type: 'body',
            property: 'name',
        },
    },
},
```

### 3.7 Additional Fields (Pagination & Sortierung)

Für **Get All, Search, Get by Tag, Get by Meal Type**:

```typescript
{
    displayName: 'Additional Fields',
    name: 'additionalFields',
    type: 'collection',
    default: {},
    placeholder: 'Add Field',
    displayOptions: {
        show: { operation: ['getAll', 'search', 'getByTag', 'getByMealType'] },
    },
    options: [
        {
            displayName: 'Limit',
            name: 'limit',
            type: 'number',
            default: 30,
            description: 'Max number of results (0 = all)',
            routing: {
                request: { qs: { limit: '={{$value}}' } },
            },
        },
        {
            displayName: 'Skip',
            name: 'skip',
            type: 'number',
            default: 0,
            description: 'Number of results to skip',
            routing: {
                request: { qs: { skip: '={{$value}}' } },
            },
        },
        {
            displayName: 'Select Fields',
            name: 'select',
            type: 'string',
            default: '',
            description: 'Comma-separated fields to return (e.g. "name,image")',
            routing: {
                request: { qs: { select: '={{$value}}' } },
            },
        },
        {
            displayName: 'Sort By',
            name: 'sortBy',
            type: 'string',
            default: '',
            description: 'Field name to sort by (e.g. "name")',
            routing: {
                request: { qs: { sortBy: '={{$value}}' } },
            },
        },
        {
            displayName: 'Order',
            name: 'order',
            type: 'options',
            options: [
                { name: 'Ascending', value: 'asc' },
                { name: 'Descending', value: 'desc' },
            ],
            default: 'asc',
            description: 'Sort order',
            routing: {
                request: { qs: { order: '={{$value}}' } },
            },
        },
    ],
},
```

---

## Schritt 4: Authentifizierung

> [!TIP]
> **Entfällt komplett!** Die DummyJSON API ist öffentlich. Kein API-Key nötig. Wir brauchen keine `credentials`-Datei und kein `credentials`-Array in den Node-Details.

---

## Schritt 5: Node-Metadaten

**Datei:** `nodes/DummyJsonRecipes/DummyJsonRecipes.node.json`

```json
{
    "node": "n8n-nodes-base.DummyJsonRecipes",
    "nodeVersion": "1.0",
    "codexVersion": "1.0",
    "categories": ["Miscellaneous"],
    "resources": {
        "primaryDocumentation": [
            { "url": "https://dummyjson.com/docs/recipes" }
        ]
    }
}
```

---

## Schritt 6: npm Paket konfigurieren

**Datei:** `package.json`

```json
{
    "name": "n8n-nodes-dummyjsonrecipes",
    "version": "0.1.0",
    "description": "n8n node for the DummyJSON Recipes API",
    "keywords": ["n8n-community-node-package"],
    "license": "MIT",
    "author": {
        "name": "Babu-Pumukel"
    },
    "main": "index.js",
    "files": ["dist"],
    "n8n": {
        "n8nNodesApiVersion": 1,
        "nodes": [
            "dist/nodes/DummyJsonRecipes/DummyJsonRecipes.node.js"
        ]
    }
}
```

> [!IMPORTANT]
> - Paketname **MUSS** mit `n8n-nodes-` beginnen
> - Keyword `n8n-community-node-package` ist Pflicht
> - **Kein `credentials`-Array** nötig (keine Authentifizierung)

---

## Testen

```bash
# 1. n8n global installieren
npm install n8n -g

# 2. Node bauen und verlinken
npm run build
npm link

# 3. In n8n custom-Verzeichnis verlinken
cd ~/.n8n/custom/
npm link n8n-nodes-dummyjsonrecipes

# 4. n8n starten
n8n start
```

### Manuelle Test-Schritte in n8n

1. Im n8n-Editor nach "DummyJSON Recipes" suchen und Node hinzufügen
2. **Get All** testen → Sollte 30 Rezepte zurückgeben
3. **Get** mit ID `1` → Sollte "Classic Margherita Pizza" zurückgeben
4. **Search** mit Query `"Margherita"` → Sollte 1 Ergebnis zurückgeben
5. **Get Tags** → Sollte Tag-Array zurückgeben
6. **Get by Tag** mit `"Pakistani"` → Sollte pakistanische Rezepte zeigen
7. **Get by Meal Type** mit `"Snack"` → Sollte Snack-Rezepte zeigen
8. **Create** mit Name `"Tasty Pizza"` → Sollte Rezept mit neuer ID zurückgeben
9. **Update** mit ID `1` und Name `"Updated Pizza"` → Sollte aktualisiertes Rezept zeigen
10. **Delete** mit ID `1` → Sollte `isDeleted: true` zurückgeben

---

## Checkliste

- [ ] Repository geklont
- [ ] Beispieldateien gelöscht
- [ ] `DummyJsonRecipes.node.ts` erstellt mit allen 9 Operationen
- [ ] `DummyJsonRecipes.node.json` erstellt
- [ ] Icon-Datei hinzugefügt
- [ ] `package.json` konfiguriert (ohne credentials)
- [ ] `npm run build` erfolgreich
- [ ] `npm link` ausgeführt
- [ ] Alle 9 Operationen in n8n getestet
