// ============================================================================
//  ALL PERSONAL CONTENT LIVES HERE.
//  Everything in [square brackets] is a placeholder for you to replace.
//  Photos go in  public/images/   and the song goes in  public/music/
//  Paths below are relative to the public/ folder (no leading slash).
// ============================================================================

export const content = {
  // Text shown in the browser tab
  siteTitle: 'A little something, made just for you',

  // ---- Her -----------------------------------------------------------------
  recipientName: 'JINAL',

  // ---- 1. Envelope (opening screen) ----------------------------------------
  envelope: {
    tagline: 'A little something, made just for you.',
    buttonLabel: 'Open your letter',
  },

  // ---- 2. Birthday introduction --------------------------------------------
  intro: {
    eyebrow: 'a letter, a little late and a lot of love',
    heading: 'Happy Birthday,',
    line: 'To my dearest BabyGirl, I hope this little surprise brings a smile to your face .',
    scrollHint: 'scroll gently',
  },

  // ---- 3. Memory scrapbook -------------------------------------------------
  gallery: {
    eyebrow: 'the scrapbook',
    title: 'Little Moments, Big Memories',
    subtitle: 'Few of the magical moments and memories that were captured .',
    // Add / remove / reorder photos freely. Each entry:
    //   src:     file inside public/ (e.g. images/photo-1.jpg)
    //   caption: handwritten caption under the photo
    //   date:    small date or label (optional, can be '')
    //   note:    longer note shown when the photo is opened (optional)
    //   rotate:  tilt in degrees (optional; auto-assigned if omitted)
    photos: [
      { src: 'images/photo-1.jpg', caption: '[Most Fav pic ]', note: '[Optional longer note for photo 1.]' },
      { src: 'images/photo-2.jpg', caption: '[One of the best days we had]', note: '[Optional longer note for photo 2.]' },
      { src: 'images/photo-3.jpg', caption: '[I am the bitch ]', note: '[Optional longer note for photo 3.]' },
      { src: 'images/photo-4.jpg', caption: '[Khaaudri!!]', note: '[Optional longer note for photo 4.]' },
      { src: 'images/photo-5.jpg', caption: '[So cuteee!!]', note: '[Optional longer note for photo 5.]' },
      { src: 'images/photo-6.jpg', caption: '[Ofc That smile :)]', note: '[Optional longer note for photo 6.]' },
    ],
  },

  // ---- 4. THE LETTER (write this yourself) ---------------------------------
  letter: {
    date: '15.12.2026',
    greeting: 'Dear Jinal,',
    // One string per paragraph. Use \n inside a string for a line break.
    paragraphs: [
      'Wishing you a happiest birthdayy i hope you have a wonderful birthday . I love you the most and you are the closest person to me . See tbh if i had to write about you toh puri book bhi kam pad jaaye kyuki i had grown up with you tune bohat kuch sikhaya hai tere saath bohat masti ki hai bohat saare ache moments share kiye hai , so it is difficult to express your importance in short.  ',
      'I know ab bade ho gye hai apan and now things are changing . Somethings are changing as we wanted and some are changing in a way we never thought, but trust me whaterver the scenario is whatever our bond is i will be there if something goes wrong . I guess i have proved you that and i hope aage tujhe ese scenarios hi na aaye but i will be there . You are the most important part in my life , you have been a friend , sister , girlfriend all of them for me , tune sab roles play kiye hai meri life me and thank you so much for that .\nWhatever the situation is just keep that colgate smile on your face always !!',
    ],
    closing: 'With all my love,',
    signature: 'Ben 10',
    postscript: '', // optional P.S. — leave '' to hide
  },

  // ---- 5. Hidden notes (visitor clicks to reveal) --------------------------
  secrets: {
    eyebrow: 'tucked away',
    title: 'A few little secrets',
    hint: 'Tap a folded note to open it.',
    notes: [
      { label: 'Open when you need a smile', text: 'You look gorgeous jinal , uk this is not a lie coz teri esi koi dost nhi hogi jiske boyfriend ne tere saath flirt na kiya ho so that means you are P-H-A-T' },
      { label: 'Read this on a hard day', text: 'I am there with you , just a call away. IK  isse zyaada kuch bhi logical likhuga toh tere muh se gaali niklegi , so ig on a hard day the only thing i can do is just be there so i will be there ' },
      { label: 'Something I never said', text: 'You are the purest soul and vaise toh mai tere se kuch chupata nhi hu so there is almost nothing that i have not said yet but uk i feel that people have really adored us and our story and that was mainly because of you.' },
      { label: 'One more thing', text: 'Pyaar me Junoon hai , Dosti me sukoon hai!😂😂😂' },
    ],
  },

  // ---- 6. Music ------------------------------------------------------------
  music: {
    title: 'Tum Se hi ',
    artist: 'Who cares !',
    src: 'music/song.mp3', // put your MP3 at public/music/song.mp3
  },

  // ---- 7. Final surprise ---------------------------------------------------
  finale: {
    eyebrow: 'and finally',
    title: '...dosti ka ek usool hai madam: no sorry, no thank you—sirf cake aur party! Happy Birthday!',
    paragraphs: ['Always remember life mein kabhi bhi koi tension ho, toh bas Aao Milo Chalo—I have  always got your back.'],
    buttonLabel: 'One last thing',
    finalLine: 'Lots of love and Toodlesss!',
  },
};
