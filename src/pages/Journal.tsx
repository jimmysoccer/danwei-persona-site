import { Link, useMatch } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../i18n/LanguageContext';
import './Journal.css';
import story from '../data/cuowei.txt?raw';

export default function Journal() {
  const { language } = useLanguage();
  const zh = language === 'zh';
  const reading = useMatch('/journal/cuowei');

  return (
    <div className="site-shell journal-page">
      <a className="skip-link" href="#main">{zh ? '跳至正文' : 'Skip to content'}</a>
      <Header />
      <main id="main" className="journal">
        {reading ? <>
          <Link className="journal-back" to="/journal">{zh ? '← 返回目录' : '← Back to contents'}</Link>
          <article className="journal-story" lang="zh-CN">
            <header className="journal-masthead">
              <p>短篇小说</p>
              <h1>错位</h1>
            </header>
            <div className="journal-prose">
              {story.trim().split('\n\n').map((paragraph, index) =>
                paragraph === '· · ·'
                  ? <div className="journal-break" role="separator" key={index}>· · ·</div>
                  : <p key={index}>{paragraph}</p>
              )}
            </div>
          </article>
          <Link className="journal-back" to="/journal">{zh ? '← 返回目录' : '← Back to contents'}</Link>
        </> : <>
        <header className="journal-masthead">
          <h1>{zh ? '写作' : 'Writing'}</h1>
          <p>{zh
            ? '闲暇时，我喜欢写短篇小说，也喜欢写写生活和身边的世界，大多用中文。这里收录了我选出来的一些作品。'
            : 'In my free time, I enjoy writing short stories and reflecting on life and the world around me (mostly in Chinese). This is a collection of selected writings.'}</p>
        </header>
        <section className="journal-contents">
          <h2>{zh ? '目录' : 'Contents'}</h2>
          <Link className="journal-entry" to="/journal/cuowei/">
            <span lang="zh-CN">错位</span>
            <small>{zh ? '短篇小说' : 'Short fiction · Chinese'}</small>
          </Link>
        </section>
        </>}
      </main>
      <Footer />
    </div>
  );
}
