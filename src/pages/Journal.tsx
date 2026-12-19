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
          <h1>{zh ? '手记' : 'Journal'}</h1>
          <p>{zh
            ? '闲下来就写几句。有时是日记，有时是用中文写的短篇小说。'
            : 'I write a little in my spare time. Sometimes it’s a journal entry, sometimes it’s a short story in Chinese.'}</p>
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
