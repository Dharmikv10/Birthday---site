import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { content } from './data/content';
import { useMusic } from './utils/useMusic';
import FloatingDecorations from './components/FloatingDecorations';
import Envelope from './components/Envelope';
import BirthdayIntro from './components/BirthdayIntro';
import MemoryGallery from './components/MemoryGallery';
import LetterSection from './components/LetterSection';
import HiddenNotes from './components/HiddenNotes';
import FinalSurprise from './components/FinalSurprise';
import MusicPlayer from './components/MusicPlayer';
import SectionNav from './components/SectionNav';

export default function App() {
  const [opened, setOpened] = useState(false);
  const player = useMusic(content.music.src);

  useEffect(() => {
    document.title = content.siteTitle;
  }, []);

  // Keep the page still while the envelope is showing.
  useEffect(() => {
    document.documentElement.style.overflow = opened ? '' : 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [opened]);

  const handleDone = () => {
    window.scrollTo(0, 0);
    setOpened(true);
  };

  return (
    <>
      <FloatingDecorations />

      {!opened ? (
        <Envelope
          name={content.recipientName}
          tagline={content.envelope.tagline}
          buttonLabel={content.envelope.buttonLabel}
          onStart={player.play}
          onDone={handleDone}
        />
      ) : (
        <>
          <motion.main
            className="experience"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4 }}
          >
            <BirthdayIntro intro={content.intro} name={content.recipientName} />
            <MemoryGallery gallery={content.gallery} />
            <LetterSection letter={content.letter} />
            <HiddenNotes secrets={content.secrets} />
            <FinalSurprise finale={content.finale} />
          </motion.main>
          <SectionNav />
          <MusicPlayer music={content.music} player={player} />
        </>
      )}
    </>
  );
}
