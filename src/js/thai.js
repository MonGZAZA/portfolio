const labels = {
  'Portrait of Kirati Pothidang': 'ภาพถ่ายของกีรติ โพธิแดง',
  Home: 'หน้าแรก', About: 'เกี่ยวกับผม', Work: 'ผลงาน', Journey: 'เส้นทางของผม',
  Skills: 'ทักษะ',
  Menu: 'เมนู', Primary: 'เมนูหลัก', Mobile: 'เมนูมือถือ', 'Toggle navigation': 'เปิดหรือปิดเมนู',
  'Kirati home': 'หน้าแรกของกีรติ', 'Related pages': 'หน้าที่เกี่ยวข้อง',
  'Skip to content': 'ข้ามไปยังเนื้อหา', 'Explore my work': 'ดูผลงาน', Email: 'อีเมล',
  'Presenting a project with my team.': 'ตอนนำเสนอโปรเจกต์กับทีม',
  'A student team presenting their engineering project': 'ทีมนักเรียนกำลังนำเสนอโปรเจกต์วิศวกรรม',
  "Kirati Pothidang": "กีรติ โพธิแดง",
  "I study computer engineering at Chulalongkorn University.": "ผมเรียนวิศวกรรมคอมพิวเตอร์ที่จุฬาลงกรณ์มหาวิทยาลัย",
  "I work on computer vision.": "ผมทำโปรเจกต์ด้านคอมพิวเตอร์วิทัศน์",
  "See two projects": "ดูสองโปรเจกต์",
  "Selected projects": "โปรเจกต์ที่เลือกมา",
  "I used color from rice photos to estimate moisture and checked the results against oven-dried samples.": "ผมใช้สีจากภาพถ่ายข้าวเพื่อประเมินความชื้น แล้วเทียบผลกับค่าที่วัดจากตัวอย่างที่อบแห้ง",
  "I worked on the Flutter app for eye-tracking exercises and the portal clinicians use to review progress.": "ผมทำแอป Flutter สำหรับฝึกสายตาด้วยการติดตามการมอง และทำเว็บให้ผู้เชี่ยวชาญตรวจดูความคืบหน้า",
  "About me": "เกี่ยวกับผม",
  "I’m Kirati Pothidang. I study computer engineering at Chulalongkorn University. I started programming and doing research at Princess Chulabhorn Science High School Phetchaburi.": "ผมชื่อกีรติ โพธิแดง เรียนวิศวกรรมคอมพิวเตอร์ที่จุฬาลงกรณ์มหาวิทยาลัย ผมเริ่มเขียนโปรแกรมและทำวิจัยที่โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี",
  "For MoistureMate, I worked on estimating rice moisture from photos. I compared those estimates with measurements from oven drying, and the research became an IEEE ISAI-NLP paper and a Flutter app.": "สำหรับ MoistureMate ผมทำเรื่องประเมินความชื้นข้าวจากภาพถ่าย แล้วเทียบค่าที่ประเมินกับค่าที่วัดด้วยการอบแห้ง งานนี้ต่อยอดเป็นบทความ IEEE ISAI-NLP และแอป Flutter",
  "I also worked on VisionAlign, an app that tracks where someone is looking during vision therapy exercises. During my internship at NECTEC, I compared ways to read text and classify frames from TV broadcasts.": "ผมยังทำ VisionAlign แอปที่ติดตามว่าผู้ใช้มองไปทางไหนขณะฝึกสายตา ตอนฝึกงานที่เนคเทค ผมเปรียบเทียบวิธีอ่านข้อความและจำแนกภาพจากรายการโทรทัศน์",
  "I also joined engineering and exchange programs in Japan and the UK. My timeline has the dates, photos, and projects from those years.": "ผมได้เข้าร่วมโครงการด้านวิศวกรรมและโครงการแลกเปลี่ยนที่ญี่ปุ่นและสหราชอาณาจักร ผมรวมวันที่ รูปถ่าย และโปรเจกต์ช่วงนั้นไว้ในหน้าเส้นทางของผม",
  'Follow the journey': 'ดูเส้นทางของผม', 'SELECTED WORK · 2024–2026': 'ผลงานที่คัดมา · 2024–2026',
  'Things I’ve worked on.': 'โปรเจกต์ที่ผมทำ', 'From a research question': 'จากคำถามวิจัย', 'to a working application.': 'สู่แอปที่ใช้งานได้',
  'View project': 'ดูรายละเอียดโปรเจกต์', 'All projects': 'ผลงานทั้งหมด', 'What I did': 'สิ่งที่ผมทำ',
  Results: 'ผลลัพธ์', 'Photos and documents': 'ภาพและเอกสาร', 'Related timeline entry': 'ดูเหตุการณ์ที่เกี่ยวข้อง',
  'Key results': 'ผลลัพธ์สำคัญ',
  'Model fit (R²)': 'ความสอดคล้องของแบบจำลอง (R²)',
  'Mean absolute error': 'ค่าคลาดเคลื่อนสัมบูรณ์เฉลี่ย',
  'Mean absolute percentage error': 'ร้อยละความคลาดเคลื่อนสัมบูรณ์เฉลี่ย',
  'BERT accuracy': 'ความแม่นยำของ BERT', 'YOLOv11 precision': 'ค่า precision ของ YOLOv11',
  'Gold medal': 'เหรียญทอง', 'Thailand I-New Gen Award · Health and Medicine': 'Thailand I-New Gen Award · สุขภาพและการแพทย์',
  'Winner': 'ชนะเลิศ', 'Top 20': '20 ทีมสุดท้าย', 'Finalist': 'เข้ารอบสุดท้าย',
  'THE JOURNEY SO FAR': 'เส้นทางที่ผ่านมา', 'A few chapters': 'เรื่องราวระหว่างทาง', 'along the way.': '',
  'School, research, and the places': 'ทั้งการเรียน การทำวิจัย', 'they’ve taken me.': 'และสถานที่ที่ได้ไป',
  'Jump to a year': 'ข้ามไปยังปี', All: 'ทั้งหมด', 'Photos & documents': 'ภาพและเอกสาร',
  RECOGNITION: 'รางวัล', 'Some proud moments.': 'รางวัลและการแข่งขัน', 'More awards & competitions': 'ดูรางวัลและการแข่งขันเพิ่มเติม',
  'WHAT I WORK WITH': 'เครื่องมือและทักษะ', 'AI & Research': 'AI และงานวิจัย', Engineering: 'วิศวกรรม', 'Tools & Languages': 'เครื่องมือและภาษา',
  'Bangkok, Thailand': 'กรุงเทพฯ ประเทศไทย', 'Back to top': 'กลับขึ้นด้านบน',
  'View NRCT gold certificate (PDF)': 'ดูเกียรติบัตรเหรียญทองจาก วช. (PDF)',
  'Read camera-ready paper (PDF)': 'อ่านบทความวิจัยฉบับเต็ม (PDF)',
  'VisionAlign certificate': 'เกียรติบัตร VisionAlign', 'MoistureMate certificate': 'เกียรติบัตร MoistureMate',
  'Computer Vision · HealthTech': 'คอมพิวเตอร์วิทัศน์ · เทคโนโลยีสุขภาพ',
  'Research · AgriTech AI': 'งานวิจัย · AI เพื่อการเกษตร',
  'Multimodal AI · NECTEC': 'AI หลายรูปแบบ · เนคเทค', 'Rapid Prototyping': 'การทำต้นแบบอย่างรวดเร็ว',
  Origin: 'จุดเริ่มต้น', Research: 'งานวิจัย', International: 'ต่างประเทศ', 'Flagship Build': 'โปรเจกต์หลัก',
  Internship: 'ฝึกงาน', Awards: 'รางวัล', Graduation: 'จบมัธยม', Exchange: 'แลกเปลี่ยน', 'Next Chapter': 'เข้ามหาวิทยาลัย',
};

const projectThai = [
  [
    'แอปมือถือที่ใช้ AI ประเมินทิศทางสายตาเพื่อช่วยคัดกรองภาวะตาเขและฝึกการมองเห็น พร้อมเว็บสำหรับบุคลากรทางการแพทย์',
    'ผมทำแอป Flutter ที่ประเมินทิศทางสายตาสำหรับการคัดกรองและแบบฝึก รวมถึงเว็บบน Firebase ให้บุคลากรทางการแพทย์ติดตามความคืบหน้า',
    'VisionAlign ได้รับเหรียญทองสาขาสุขภาพและการแพทย์จาก Thailand I-New Gen Award 2026',
  ],
  [
    'งานประเมินความชื้นของข้าวเปลือกจากภาพถ่ายโดยไม่ทำลายตัวอย่าง เปรียบเทียบกับการอบแห้ง และตีพิมพ์ใน IEEE ISAI-NLP 2025',
    'ผมใช้ค่าสีจากภาพข้าวเปลือกเพื่อประเมินความชื้น แล้วเปรียบเทียบกับค่าที่วัดจากการอบแห้ง งานวิจัยนี้ยังต่อยอดเป็นแอป Flutter',
    'บทความใช้ข้าวเปลือก 296 ตัวอย่าง และตัวแปรสี 38 ตัว แบ่งข้อมูลฝึก 85% และทดสอบ 15% ผลทดสอบคือ R² = 0.840, RMSE = 2.270, MAE = 1.703 และ MAPE = 9.75%',
    'ตัวเลขนี้เป็นผลของแบบจำลองในบทความภายใต้สภาพถ่ายภาพที่ควบคุมไว้ ความแม่นยำของแอปยังต้องประเมินแยกกัน บทความระบุด้วยว่าตัวแปรบางตัวสัมพันธ์กันสูงและควรทดสอบในสภาพแวดล้อมที่หลากหลายขึ้น',
  ],
  [
    'ระบบจำแนกเนื้อหารายการโทรทัศน์โดยใช้ EasyOCR, BERT, CLIP และ YOLOv11',
    'ตอนฝึกงานที่เนคเทค ผมเปรียบเทียบวิธีอ่านข้อความและจำแนกภาพจากรายการโทรทัศน์ และฝึก YOLOv11 ด้วยภาพมากกว่า 500 เฟรม',
    'EasyOCR ได้ IoU 0.91, BERT ที่ปรับเพิ่มได้ความแม่นยำ 88.5% และ YOLOv11 ได้ precision 93% ตัวเลขแต่ละค่ามาจากการวัดคนละส่วนของระบบ',
  ],
  [
    'ต้นแบบแฟลชการ์ดที่ใช้ AI (FlashEXPress) และผลงานในการแข่งขัน Samsung Solve for Tomorrow, KMITL AI Mystery Box และ micro:bit',
    'ผมทำต้นแบบแฟลชการ์ดที่ใช้ AI ชื่อ FlashEXPress และร่วมแข่งขัน KMITL AI Mystery Box Hackathon',
    'ทีมผมชนะ KMITL AI Mystery Box Hackathon นอกจากนี้ผลงานยังติด 20 ทีมสุดท้ายของ Samsung Solve for Tomorrow และเข้ารอบสุดท้ายของ micro:bit',
  ],
];

const journeyThai = [
  ['โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย', 'จ.เพชรบุรี ประเทศไทย', 'ผมเข้าเรียนในโรงเรียนประจำสายวิทยาศาสตร์ และเริ่มปูพื้นฐานด้านคณิตศาสตร์ การเขียนโปรแกรม และการทำวิจัย'],
  ['แบบจำลองทำนายความชื้นข้าวเปลือก', 'บทความ IEEE · AI เพื่อการเกษตร', 'ผมใช้ค่าสีจากภาพทำนายความชื้นของข้าว เทียบกับการอบแห้งในห้องปฏิบัติการ ตีพิมพ์ใน IEEE ISAI-NLP 2025 และพัฒนาแอป Flutter'],
  ['KOSEN Global Camp 2024', 'วิทยาลัยเทคโนโลยีแห่งชาติอิบารากิ ประเทศญี่ปุ่น', 'ผมเป็นตัวแทนโรงเรียนไปเข้าค่ายด้านวิศวกรรมและความยั่งยืนที่ญี่ปุ่น และเยี่ยมชมหน่วยงานวิจัยอย่าง JAMSTEC'],
  ['ระบบติดตามสายตาและฝึกการมองเห็น', 'แอปมือถือและเว็บสำหรับบุคลากรทางการแพทย์', 'ผมพัฒนาแอป Flutter ที่ใช้ AI ประเมินทิศทางสายตา และเชื่อมข้อมูลกับเว็บติดตามผลบน Firebase'],
  ['นักศึกษาฝึกงานวิจัยที่เนคเทค', 'ระบบจำแนกเนื้อหารายการโทรทัศน์ของ กสทช.', 'ผมทดสอบ Tesseract และ EasyOCR ปรับ BERT ทดสอบ CLIP แบบ zero-shot และฝึก YOLOv11 จากภาพกว่า 500 เฟรม ผลประเมินการฝึกงานอยู่ในระดับดีเด่น'],
  ['การแข่งขันในประเทศและต่างประเทศ', 'IYSA · INNOPA · KMITL · Taiwan Innotech', 'ผมได้รับเหรียญทองจากการแข่งขันในอินโดนีเซียและไทย ชนะ KMITL AI Mystery Box Hackathon และได้เหรียญทองแดงจาก Taiwan Innotech Expo'],
  ['รางวัล I-New Gen 2026 และจบมัธยม', 'สำนักงานการวิจัยแห่งชาติ · จภ.เพชรบุรี', 'ผมได้รับสองเหรียญทองจาก Thailand I-New Gen Award 2026 และจบมัธยมปลายด้วยเกรดเฉลี่ย 3.99'],
  ['ODOS Summer Camp ที่ University of Surrey', 'Surrey Business School · รัฐบาลไทยและ British Council', 'ผมได้รับทุนไปเรียนเรื่องการเป็นผู้ประกอบการและธุรกิจที่สหราชอาณาจักร และได้เยี่ยมชมสำนักงาน Google ในลอนดอนกับศูนย์จัดการสินค้าของ Amazon'],
  ['วิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล', 'จุฬาลงกรณ์มหาวิทยาลัย กรุงเทพฯ', 'ผมเริ่มเรียนที่จุฬาฯ และสนใจทำงานต่อด้านคอมพิวเตอร์วิทัศน์ AI หลายรูปแบบ และการพัฒนาซอฟต์แวร์ทั้งส่วนหน้าและส่วนหลัง'],
];

const awardsThai = [
  '2 เหรียญทอง · Thailand I-New Gen Award 2026', 'เหรียญทอง · World Youth Invention & Innovation Award 2025',
  'เหรียญทอง · Indonesia Inventors Day 2025', 'เหรียญทอง · งานประชุมวิชาการ จภ. ครั้งที่ 5 ปี 2025',
  'เหรียญทอง · การประกวดโครงงานนวัตกรรม AI', 'เหรียญทอง · ตอบปัญหาวิทยาศาสตร์ งานศิลปหัตถกรรมนักเรียนครั้งที่ 71',
  'ชนะเลิศ · AI Mystery Box Hackathon', 'เหรียญทองแดง · Taiwan Innotech Expo 2025',
  '20 ทีมสุดท้าย · Samsung Solve for Tomorrow 2025', 'อันดับ 31 จากกว่า 500 ทีม · Thailand Cyber Top Talent 2025',
];

export function localizeThai(data) {
  const restore = [];
  const dictionary = new Map(Object.entries(labels));
  const add = (source, translation) => { if (source) dictionary.set(source, translation); };
  data.projects.forEach((project, index) => {
    const [description, contribution, outcome, note] = projectThai[index];
    add(project.description, description);
    add(project.contribution, contribution);
    add(project.research?.text || project.outcome, outcome);
    add(project.research?.note, note);
    const title = project.displayName || project.title;
    add('View project: ' + title, 'ดูโปรเจกต์ ' + title);
    add(project.category + ' · ' + project.year, (labels[project.category] || project.category) + ' · ' + project.year);
  });
  data.journey.forEach((entry, index) => {
    const [title, organization, summary] = journeyThai[index];
    add(entry.title, title);
    add(entry.org, organization);
    add(entry.summary, summary);
    add(entry.period + ' · ' + entry.category, entry.period + ' · ' + labels[entry.category]);
  });
  data.awards.forEach((award, index) => add(award.title, awardsThai[index]));

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.nodeValue.trim();
    if (dictionary.has(text)) {
      const original = node.nodeValue;
      restore.push(() => { node.nodeValue = original; });
      node.nodeValue = original.replace(text, dictionary.get(text));
    }
  }
  document.querySelectorAll('[aria-label], [alt]').forEach(element => {
    for (const attribute of ['aria-label', 'alt']) {
      const value = element.getAttribute(attribute);
      if (dictionary.has(value)) {
        restore.push(() => element.setAttribute(attribute, value));
        element.setAttribute(attribute, dictionary.get(value));
      }
    }
  });
  return () => restore.forEach(reset => reset());
}
