const { createApi } = require('unsplash-js');
const fs = require('fs');
const path = require('path');

// 自动尝试从 /root/clawd/.env 加载环境变量
const envPath = '/root/clawd/.env';
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf8');
  envConfig.split('\n').forEach(line => {
    const [key, ...valueParts] = line.split('=');
    if (key && valueParts.length > 0) {
      process.env[key.trim()] = valueParts.join('=').trim().replace(/^['"]|['"]$/g, '');
    }
  });
}

const accessKey = process.env.UNSPLASH_ACCESS_KEY;

if (!accessKey) {
  console.error('Error: UNSPLASH_ACCESS_KEY environment variable is not set.');
  process.exit(1);
}

const unsplash = createApi({
  accessKey: accessKey,
  fetch: fetch,
});

const query = process.argv[2];
const perPage = process.argv[3] || 5;
const color = process.argv[4];
const orientation = process.argv[5];
const orderBy = process.argv[6] || 'relevant';

if (!query) {
  console.error('Usage: node search.js <query> [perPage] [color] [orientation] [orderBy]');
  process.exit(1);
}

unsplash.search.getPhotos({
  query: query,
  perPage: parseInt(perPage),
  color: color,
  orientation: orientation,
  orderBy: orderBy,
})
.then(result => {
  if (result.type === 'success') {
    const photos = result.response.results;
    console.log(JSON.stringify(photos, null, 2));
  } else {
    console.error('Error occurred:', result.errors[0]);
    process.exit(1);
  }
})
.catch(err => {
  console.error('Fetch error:', err);
  process.exit(1);
});
