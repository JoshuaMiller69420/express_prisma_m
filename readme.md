MVC - Model View Controller - architecture pattern
- Model: represents the data and business logic
- View: responsible for formatting output - in this case, it will just be returning our json data (we're making a rest api) (routes)
- Controller: handles the logic of processing requests and orchestrating data flow



Connect to prisma: Prisma is a way 
It uses ORM - Object Relational Mapping - so instead 

intialize a node project
`npm init -y`

install Prisma:
`npm install prisma@6 @prisma/client@6` the @6 eans we are using v6 - there's a v7, but there's some hiccups in connecting with mysql ight now.

then initialize prisma in the project:
`npx prisma init`

in

```

generator client {
  provider = "prisma-client-js"
  output   = "../generated/prisma"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

```

in `.env` change the connection string to use your db connection. Eg.
`DATABASE_URL="mysql://root:password@localhost:3306/igdb"`

have
`npx prisma db pull`

generate
`npx prsisma generate`

in our config, create a db.js file hat exports the prisma 
```
const { PrismaClient } = require("../generated/prisma/client");
const prisma = new PrismaClient();

module.exports = prisma;

```

