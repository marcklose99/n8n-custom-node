import { INodeType, INodeTypeDescription } from 'n8n-workflow';

export class DummyJsonRecipes implements INodeType {
    description: INodeTypeDescription = {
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
        requestDefaults: {
            baseURL: 'https://dummyjson.com',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
            },
        },

        properties: [
            // ──────────────────────────────────────
            // Resource
            // ──────────────────────────────────────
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

            // ──────────────────────────────────────
            // Operations
            // ──────────────────────────────────────
            {
                displayName: 'Operation',
                name: 'operation',
                type: 'options',
                noDataExpression: true,
                displayOptions: {
                    show: {
                        resource: ['recipe'],
                    },
                },
                options: [
                    {
                        name: 'Create',
                        value: 'create',
                        action: 'Create a recipe',
                        description: 'Add a new recipe (simulated)',
                        routing: {
                            request: {
                                method: 'POST',
                                url: '/recipes/add',
                            },
                        },
                    },
                    {
                        name: 'Delete',
                        value: 'delete',
                        action: 'Delete a recipe',
                        description: 'Delete a recipe (simulated)',
                        routing: {
                            request: {
                                method: 'DELETE',
                                url: '=/recipes/{{$parameter["recipeId"]}}',
                            },
                        },
                    },
                    {
                        name: 'Get',
                        value: 'get',
                        action: 'Get a recipe',
                        description: 'Retrieve a single recipe by ID',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '=/recipes/{{$parameter["recipeId"]}}',
                            },
                        },
                    },
                    {
                        name: 'Get All',
                        value: 'getAll',
                        action: 'Get all recipes',
                        description: 'Retrieve all recipes',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/recipes',
                            },
                        },
                    },
                    {
                        name: 'Get by Meal Type',
                        value: 'getByMealType',
                        action: 'Get recipes by meal type',
                        description: 'Retrieve recipes filtered by meal type',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '=/recipes/meal-type/{{$parameter["mealType"]}}',
                            },
                        },
                    },
                    {
                        name: 'Get by Tag',
                        value: 'getByTag',
                        action: 'Get recipes by tag',
                        description: 'Retrieve recipes filtered by a specific tag',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '=/recipes/tag/{{$parameter["tag"]}}',
                            },
                        },
                    },
                    {
                        name: 'Get Tags',
                        value: 'getTags',
                        action: 'Get all tags',
                        description: 'Retrieve all available recipe tags',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/recipes/tags',
                            },
                        },
                    },
                    {
                        name: 'Search',
                        value: 'search',
                        action: 'Search recipes',
                        description: 'Search recipes by keyword',
                        routing: {
                            request: {
                                method: 'GET',
                                url: '/recipes/search',
                            },
                        },
                    },
                    {
                        name: 'Update',
                        value: 'update',
                        action: 'Update a recipe',
                        description: 'Update an existing recipe (simulated)',
                        routing: {
                            request: {
                                method: 'PUT',
                                url: '=/recipes/{{$parameter["recipeId"]}}',
                            },
                        },
                    },
                ],
                default: 'getAll',
            },

            // ──────────────────────────────────────
            // Fields for specific operations
            // ──────────────────────────────────────

            // Recipe ID (Get, Update, Delete)
            {
                displayName: 'Recipe ID',
                name: 'recipeId',
                type: 'number',
                required: true,
                default: 1,
                description: 'The ID of the recipe',
                displayOptions: {
                    show: {
                        operation: ['get', 'update', 'delete'],
                    },
                },
            },

            // Search Query (Search)
            {
                displayName: 'Search Query',
                name: 'searchQuery',
                type: 'string',
                required: true,
                default: '',
                description: 'Keyword to search for in recipes',
                displayOptions: {
                    show: {
                        operation: ['search'],
                    },
                },
                routing: {
                    request: {
                        qs: {
                            q: '={{$value}}',
                        },
                    },
                },
            },

            // Tag (Get by Tag)
            {
                displayName: 'Tag',
                name: 'tag',
                type: 'string',
                required: true,
                default: '',
                description: 'Tag to filter recipes (e.g. "Pakistani", "Italian", "Pizza")',
                displayOptions: {
                    show: {
                        operation: ['getByTag'],
                    },
                },
            },

            // Meal Type (Get by Meal Type)
            {
                displayName: 'Meal Type',
                name: 'mealType',
                type: 'string',
                required: true,
                default: '',
                description: 'Meal type to filter (e.g. "Snack", "Dinner", "Breakfast")',
                displayOptions: {
                    show: {
                        operation: ['getByMealType'],
                    },
                },
            },

            // Recipe Name (Create & Update)
            {
                displayName: 'Recipe Name',
                name: 'recipeName',
                type: 'string',
                required: true,
                default: '',
                description: 'Name of the recipe',
                displayOptions: {
                    show: {
                        operation: ['create', 'update'],
                    },
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'name',
                    },
                },
            },

            // ──────────────────────────────────────
            // Additional Fields (Pagination & Sorting)
            // ──────────────────────────────────────
            {
                displayName: 'Additional Fields',
                name: 'additionalFields',
                type: 'collection',
                default: {},
                placeholder: 'Add Field',
                displayOptions: {
                    show: {
                        operation: ['getAll', 'search', 'getByTag', 'getByMealType'],
                    },
                },
                options: [
                    {
                        displayName: 'Limit',
                        name: 'limit',
                        type: 'number',
                        default: 30,
                        description: 'Max number of results to return (0 = all)',
                        routing: {
                            request: {
                                qs: {
                                    limit: '={{$value}}',
                                },
                            },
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
                        description: 'Sort order (use together with Sort By)',
                        routing: {
                            request: {
                                qs: {
                                    order: '={{$value}}',
                                },
                            },
                        },
                    },
                    {
                        displayName: 'Select Fields',
                        name: 'select',
                        type: 'string',
                        default: '',
                        description: 'Comma-separated fields to return (e.g. "name,image")',
                        routing: {
                            request: {
                                qs: {
                                    select: '={{$value}}',
                                },
                            },
                        },
                    },
                    {
                        displayName: 'Skip',
                        name: 'skip',
                        type: 'number',
                        default: 0,
                        description: 'Number of results to skip for pagination',
                        routing: {
                            request: {
                                qs: {
                                    skip: '={{$value}}',
                                },
                            },
                        },
                    },
                    {
                        displayName: 'Sort By',
                        name: 'sortBy',
                        type: 'string',
                        default: '',
                        description: 'Field name to sort by (e.g. "name")',
                        routing: {
                            request: {
                                qs: {
                                    sortBy: '={{$value}}',
                                },
                            },
                        },
                    },
                ],
            },
        ],
    };
}
