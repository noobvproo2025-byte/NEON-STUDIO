async function getImageUrl() {
  try {
    const url = process.argv[2];
    const res = await fetch(url);
    const text = await res.text();
    const match = text.match(/<meta property="og:image" content="([^"]+)"/);
    if (match) {
      console.log(match[1]);
    } else {
      console.log('No image found');
    }
  } catch (e) {
    console.error(e);
  }
}
getImageUrl();
