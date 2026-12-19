import Header from '../components/Header';
import Footer from '../components/Footer';
import { useLanguage } from '../i18n/LanguageContext';
import './Journal.css';

export default function Journal() {
  const { language } = useLanguage();
  const zh = language === 'zh';

  return (
    <div className="site-shell journal-page">
      <a className="skip-link" href="#main">{zh ? '跳至正文' : 'Skip to content'}</a>
      <Header />
      <main id="main" className="journal">
        <header className="journal-masthead">
          <h1>{zh ? '写作' : 'Writing'}</h1>
          <p>{zh
            ? '闲暇时，我喜欢写短篇小说，也喜欢写写生活和身边的世界，大多用中文。这里收录了我选出来的一些作品。'
            : 'In my free time, I enjoy writing short stories and reflecting on life and the world around me (mostly in Chinese). This is a collection of selected writings.'}</p>
        </header>
        <section className="journal-contents">
          <h2>{zh ? '目录' : 'Contents'}</h2>
          <p>{zh ? '第一篇还在路上。' : 'The first piece is on its way.'}</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
