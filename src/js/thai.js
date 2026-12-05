const labels = {
  'Portrait of Kirati Pothidang': 'ภาพถ่ายของกีรติ โพธิแดง',
  Home: 'หน้าแรก', About: 'เกี่ยวกับผม', Work: 'ผลงาน', Journey: 'เส้นทางของผม',
  Skills: 'ทักษะ',
  Menu: 'เมนู', Primary: 'เมนูหลัก', Mobile: 'เมนูมือถือ', 'Toggle navigation': 'เปิดหรือปิดเมนู',
  'Kirati home': 'หน้าแรกของกีรติ', 'Related pages': 'หน้าที่เกี่ยวข้อง',
  'Skip to content': 'ข้ามไปยังเนื้อหา', 'Hi, I’m Kirati.': 'สวัสดีครับ ผมกีรติ',
  'KIRATI POTHIDANG · BANGKOK, THAILAND': 'กีรติ โพธิแดง · กรุงเทพฯ ประเทศไทย',
  'I study computer engineering at Chulalongkorn University. I work on computer vision projects, including an eye-tracking app and a project that uses photos to estimate how much moisture is in rice.': 'ผมเรียนวิศวกรรมคอมพิวเตอร์ที่จุฬาลงกรณ์มหาวิทยาลัย งานที่ผมทำเกี่ยวกับคอมพิวเตอร์วิทัศน์ เช่น แอปติดตามสายตา และการใช้ภาพถ่ายประเมินความชื้นของข้าวเปลือก',
  'Explore my work': 'ดูผลงาน', Email: 'อีเมล',
  'Presenting a project with my team.': 'ตอนนำเสนอโปรเจกต์กับทีม',
  'A student team presenting their engineering project': 'ทีมนักเรียนกำลังนำเสนอโปรเจกต์วิศวกรรม',
  'A LITTLE ABOUT ME': 'รู้จักผมสักนิด', 'It started with': 'จุดเริ่มต้นของผม', 'a curious question.': 'มาจากความอยากรู้',
  'I started exploring programming and research at Princess Chulabhorn Science High School Phetchaburi. That led me to rice moisture research, an eye-tracking app, and a research internship at NECTEC.': 'ผมเริ่มเขียนโปรแกรมและทำวิจัยที่โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี จากนั้นก็ได้ทำวิจัยเรื่องความชื้นข้าว ทำแอปติดตามสายตา และฝึกงานด้านวิจัยที่เนคเทค',
  'My work brings together image processing and software people can use. Along the way, I’ve shared projects at competitions, published at IEEE ISAI-NLP, and joined engineering and exchange programs in Japan and the UK.': 'ผมสนใจเอาการประมวลผลภาพมาทำเป็นซอฟต์แวร์ที่คนใช้ได้จริง ระหว่างทางได้ส่งผลงานเข้าประกวด ตีพิมพ์งานใน IEEE ISAI-NLP และเข้าร่วมค่ายที่ญี่ปุ่นกับโครงการแลกเปลี่ยนที่สหราชอาณาจักร',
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
