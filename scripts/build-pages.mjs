import { mkdir, readFile, writeFile, copyFile } from 'node:fs/promises';
// Give each route an HTML entry point for direct visits and refreshes.
await Promise.all([
  mkdir('dist/photography', { recursive: true }),
  mkdir('dist/about', { recursive: true }),
  mkdir('dist/journal/cuowei', { recursive: true }),
]);
const html = await readFile('dist/index.html', 'utf8');
await writeFile('dist/photography/index.html', html.replaceAll('Danwei Yao | AI for Life Science', 'Where the Light Found Me | Danwei Yao').replaceAll('Danwei Yao develops multimodal foundation models connecting human genetics, electronic health records, and biomedical data, alongside agentic AI for science.', 'The photography portfolio of Danwei Yao: selected street photography and observations from everyday life.'));
await writeFile('dist/about/index.html', html.replaceAll('Danwei Yao | AI for Life Science', 'About | Danwei Yao').replaceAll('Danwei Yao develops multimodal foundation models connecting human genetics, electronic health records, and biomedical data, alongside agentic AI for science.', 'About Danwei Yao, her path to AI and human genetics, and her work across science and health.'));
await copyFile('dist/index.html', 'dist/404.html');
await writeFile(
  'dist/journal/index.html',
  html.replaceAll('Danwei Yao | AI for Life Science', 'Writing | Danwei Yao')
    .replaceAll(
      'Danwei Yao develops multimodal foundation models connecting human genetics, electronic health records, and biomedical data, alongside agentic AI for science.',
      'Selected writings by Danwei Yao, including short stories and personal reflections, mostly in Chinese.',
    ),
);
const writingHtml = await readFile('dist/journal/index.html', 'utf8');
await writeFile(
  'dist/journal/cuowei/index.html',
  writingHtml.replace('<html lang="en">', '<html lang="zh-CN">')
    .replaceAll('Writing | Danwei Yao', '错位 | Danwei Yao')
    .replaceAll('Selected writings by Danwei Yao, including short stories and personal reflections, mostly in Chinese.', '《错位》，Danwei Yao 的中文短篇小说。'),
);
