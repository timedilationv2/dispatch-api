# Run Dispatch locally

Use the [browser simulator](./start.mdx) to try requests without installing anything. To automate a test or inspect the implementation, run the same function in Node.js.

## Prepare your environment

Install Git and Node.js 22 with npm. In a terminal, run the following commands.

```sh
git clone https://github.com/timedilationv2/dispatch-api.git
cd dispatch-api
npm test
```

Look for zero failed tests. The model uses Node’s built-in modules and needs no credentials or package installation.

## Replay a request

Save the following as `example.mjs` beside `model.mjs`.

```js
import {send} from './model.mjs'

const records = new Map()
const key = 'pack-4821-a'
const order = '4821'

for (let attempt = 1; attempt <= 2; attempt++) {
  const [status, label] = send(records, key, order)
  console.log(status, label.label_id, records.size)
}
```

Run `node example.mjs`. You should see two responses but a single record.

```text
201 Created lbl_001 1
200 OK lbl_001 1
```

Keep the same Map between calls. Creating it inside the loop discards the first request and makes both attempts return 201. Ending the process also clears the records.

## Preview the documentation

Run `npm install` and then `npm start` from the repository root. Open the local address printed by Docusaurus under `/dispatch-api/`. Press Ctrl+C to stop it. Run `npm run build` to check the site before publishing.

The local development server serves documentation only. Calling the example hostname with curl will not create a label.