# @mukeshmovaliya/api-response-formatter

A lightweight, TypeScript-first API response formatter for Node.js applications.

Create consistent success, error, and pagination responses across REST APIs.

## ✨ Features

- ✅ TypeScript support
- ✅ Generic type-safe responses
- ✅ Standard success responses
- ✅ Standard error responses
- ✅ Validation error support
- ✅ Pagination metadata
- ✅ Custom HTTP status codes
- ✅ Zero runtime dependencies
- ✅ Works with Node.js, Express, NestJS, and other frameworks
- ✅ Lightweight and easy to use

---

## 📦 Installation

### npm

```bash
npm install @mukeshmovaliya/api-response-formatter
```

### yarn

```bash
yarn add @mukeshmovaliya/api-response-formatter
```

### pnpm

```bash
pnpm add @mukeshmovaliya/api-response-formatter
```

---

# 🚀 Quick Start

## Success Response

```typescript
import { ApiResponse } from '@mukeshmovaliya/api-response-formatter';

const response = ApiResponse.success(
  {
    id: 1,
    name: 'Mukesh'
  },
  'User fetched successfully'
);

console.log(response);
```

Output:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "User fetched successfully",
  "data": {
    "id": 1,
    "name": "Mukesh"
  }
}
```

---

# ❌ Error Response

```typescript
import { ApiResponse } from '@mukeshmovaliya/api-response-formatter';

const response = ApiResponse.error(
  'User not found',
  404,
  'USER_NOT_FOUND'
);

console.log(response);
```

Output:

```json
{
  "success": false,
  "statusCode": 404,
  "message": "User not found",
  "error": "USER_NOT_FOUND"
}
```

---

# 🔍 Validation Error

You can pass validation errors using the `errors` parameter.

```typescript
import { ApiResponse } from '@mukeshmovaliya/api-response-formatter';

const response = ApiResponse.error(
  'Validation failed',
  400,
  'VALIDATION_ERROR',
  [
    {
      field: 'email',
      message: 'Invalid email address'
    },
    {
      field: 'name',
      message: 'Name is required'
    }
  ]
);

console.log(response);
```

Output:

```json
{
  "success": false,
  "statusCode": 400,
  "message": "Validation failed",
  "error": "VALIDATION_ERROR",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email address"
    },
    {
      "field": "name",
      "message": "Name is required"
    }
  ]
}
```

---

# 📄 Pagination

Create consistent pagination metadata with `createPagination()`.

```typescript
import { createPagination } from '@mukeshmovaliya/api-response-formatter';

const pagination = createPagination({
  page: 1,
  limit: 10,
  total: 95
});

console.log(pagination);
```

Output:

```json
{
  "page": 1,
  "limit": 10,
  "total": 95,
  "totalPages": 10,
  "hasNextPage": true,
  "hasPreviousPage": false
}
```

---

# 📦 Pagination with API Response

Combine pagination metadata with a success response.

```typescript
import {
  ApiResponse,
  createPagination
} from '@mukeshmovaliya/api-response-formatter';

const users = [
  {
    id: 1,
    name: 'Mukesh'
  },
  {
    id: 2,
    name: 'John'
  }
];

const pagination = createPagination({
  page: 1,
  limit: 10,
  total: 95
});

const response = ApiResponse.success(
  users,
  'Users fetched successfully',
  200,
  pagination
);

console.log(response);
```

Output:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Users fetched successfully",
  "data": [
    {
      "id": 1,
      "name": "Mukesh"
    },
    {
      "id": 2,
      "name": "John"
    }
  ],
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 95,
    "totalPages": 10,
    "hasNextPage": true,
    "hasPreviousPage": false
  }
}
```

---

# 🟢 Custom Status Code

You can provide a custom HTTP status code.

```typescript
const response = ApiResponse.success(
  {
    id: 1
  },
  'User created successfully',
  201
);
```

Output:

```json
{
  "success": true,
  "statusCode": 201,
  "message": "User created successfully",
  "data": {
    "id": 1
  }
}
```

---

# 🔐 TypeScript Generics

The package supports TypeScript generics for type-safe responses.

```typescript
import { ApiResponse } from '@mukeshmovaliya/api-response-formatter';

interface User {
  id: number;
  name: string;
  email: string;
}

const response = ApiResponse.success<User>(
  {
    id: 1,
    name: 'Mukesh',
    email: 'mukesh@example.com'
  },
  'User fetched successfully'
);
```

---

# 🚀 NestJS Example

The package can be used directly inside NestJS controllers.

```typescript
import {
  Controller,
  Get,
  Param
} from '@nestjs/common';

import { ApiResponse } from '@mukeshmovaliya/api-response-formatter';

@Controller('users')
export class UsersController {

  @Get(':id')
  getUser(@Param('id') id: string) {

    const user = {
      id,
      name: 'Mukesh'
    };

    return ApiResponse.success(
      user,
      'User fetched successfully'
    );
  }
}
```

API response:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "User fetched successfully",
  "data": {
    "id": "1",
    "name": "Mukesh"
  }
}
```

---

# 🌐 Express Example

```typescript
import express from 'express';
import { ApiResponse } from '@mukeshmovaliya/api-response-formatter';

const app = express();

app.get('/users/:id', (req, res) => {
  const user = {
    id: req.params.id,
    name: 'Mukesh'
  };

  return res.status(200).json(
    ApiResponse.success(
      user,
      'User fetched successfully'
    )
  );
});

app.listen(3000);
```

---

# 📚 API Reference

## `ApiResponse.success()`

```typescript
ApiResponse.success<T>(
  data: T,
  message?: string,
  statusCode?: number,
  meta?: Record<string, unknown>
)
```

### Parameters

| Parameter | Type | Required | Default |
|---|---|---|---|
| `data` | `T` | Yes | - |
| `message` | `string` | No | `Success` |
| `statusCode` | `number` | No | `200` |
| `meta` | `Record<string, unknown>` | No | - |

---

## `ApiResponse.error()`

```typescript
ApiResponse.error(
  message?: string,
  statusCode?: number,
  error?: string,
  errors?: unknown
)
```

### Parameters

| Parameter | Type | Required | Default |
|---|---|---|---|
| `message` | `string` | No | `Something went wrong` |
| `statusCode` | `number` | No | `500` |
| `error` | `string` | No | - |
| `errors` | `unknown` | No | - |

---

## `createPagination()`

```typescript
createPagination({
  page,
  limit,
  total
});
```

### Parameters

| Parameter | Type | Required |
|---|---|---|
| `page` | `number` | Yes |
| `limit` | `number` | Yes |
| `total` | `number` | Yes |

### Return value

```typescript
interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
```

---

# 📁 Recommended Project Structure

```text
api-response-formatter/
│
├── src/
│   ├── index.ts
│   ├── response.ts
│   ├── pagination.ts
│   └── types.ts
│
├── dist/
│
├── package.json
├── tsconfig.json
├── README.md
├── .gitignore
└── LICENSE
```

---

# 🛠️ Development

Clone the repository:

```bash
git clone <your-repository-url>
cd api-response-formatter
```

Install dependencies:

```bash
npm install
```

Build the package:

```bash
npm run build
```

---

# 🧪 Test the Package Locally

Build the package:

```bash
npm run build
```

Create an npm package archive:

```bash
npm pack
```

This creates a `.tgz` file similar to:

```text
mukeshmovaliya-api-response-formatter-1.0.0.tgz
```

Create a separate test project:

```bash
mkdir ../api-response-test
cd ../api-response-test
npm init -y
```

Install the local package:

```bash
npm install ../api-response-formatter/mukeshmovaliya-api-response-formatter-1.0.0.tgz
```

Then test:

```typescript
import { ApiResponse } from '@mukeshmovaliya/api-response-formatter';

console.log(
  ApiResponse.success(
    { id: 1, name: 'Mukesh' },
    'User found'
  )
);
```

---

# 📦 Publishing to npm

Before publishing, build the package:

```bash
npm run build
```

Check which files will be included:

```bash
npm pack --dry-run
```

Login to npm:

```bash
npm login
```

Verify your account:

```bash
npm whoami
```

Publish the scoped package publicly:

```bash
npm publish --access=public
```

---

# 🔄 Version Management

Patch release:

```bash
npm version patch
```

Minor release:

```bash
npm version minor
```

Major release:

```bash
npm version major
```

Then publish:

```bash
npm publish --access=public
```

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Make your changes.
4. Add tests where appropriate.
5. Run the build.
6. Submit a pull request.

---

# 🐛 Issues

If you find a bug or have a feature request, please create an issue in the GitHub repository.

---

# 📄 License

MIT License

Copyright (c) 2026 Mukesh Movaliya

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

---

# 👨‍💻 Author

**Mukesh Movaliya**

Built for developers who want simple and consistent API responses.

---

# ⭐ Support

If this package is useful to you, please consider giving the project a ⭐ on GitHub.

Issues, suggestions, and pull requests are welcome.
