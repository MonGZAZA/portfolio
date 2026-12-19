const labels = {
  'The Secondary Educational Service Area Office Phetchaburi': 'สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาเพชรบุรี',
  'Mahidol Wittayanusorn School': 'โรงเรียนมหิดลวิทยานุสรณ์',
  'Silpakorn University': 'มหาวิทยาลัยศิลปากร',
  'University of the Thai Chamber of Commerce': 'มหาวิทยาลัยหอการค้าไทย',
  'National Science and Technology Development Agency': 'สำนักงานพัฒนาวิทยาศาสตร์และเทคโนโลยีแห่งชาติ',
  'Artificial Intelligence Association of Thailand': 'สมาคมปัญญาประดิษฐ์ประเทศไทย',
  'Princess Chulabhorn Science High School Pathum Thani': 'โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย ปทุมธานี',
  'Samsung Electronics': 'ซัมซุง อิเลคโทรนิคส์',
  'National Research Council of Thailand': 'สำนักงานการวิจัยแห่งชาติ',
  'Indonesian Young Scientist Association': 'สมาคมนักวิทยาศาสตร์รุ่นเยาว์แห่งอินโดนีเซีย',
  'Indonesian Invention and Innovation Promotion Association': 'สมาคมส่งเสริมสิ่งประดิษฐ์และนวัตกรรมแห่งอินโดนีเซีย',
  'Nakhon Sawan Rajabhat University': 'มหาวิทยาลัยราชภัฏนครสวรรค์',
  "King Mongkut’s Institute of Technology Ladkrabang": 'สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง',
  "King Mongkut’s Institute of Technology Ladkrabang · 2024": 'สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง · 2024',
  'Taiwan External Trade Development Council': 'สภาส่งเสริมการค้าต่างประเทศไต้หวัน',
  'National Cyber Security Agency': 'สำนักงานคณะกรรมการการรักษาความมั่นคงปลอดภัยไซเบอร์แห่งชาติ',
  'Phetchaburi student arts and crafts event · 2024': 'งานศิลปหัตถกรรมนักเรียน จังหวัดเพชรบุรี · 2024',
  'Mathematics oral presentation · MoistureMate': 'การนำเสนอปากเปล่าสาขาคณิตศาสตร์ · MoistureMate',
  'Medical Track · VisionAlign': 'สาขาการแพทย์ · VisionAlign',
  'Community reforestation model': 'แบบจำลองการปลูกป่าชุมชน',
  'Applied mathematics · MoistureMate': 'คณิตศาสตร์ประยุกต์ · MoistureMate',
  'Kasetsart University Kamphaeng Saen': 'มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน',
  'Thailand I-New Gen Award 2026': 'การประกวดสิ่งประดิษฐ์และนวัตกรรมเยาวชน Thailand I-New Gen Award 2026',
  'World Youth Invention & Innovation Award 2025': 'การประกวดสิ่งประดิษฐ์และนวัตกรรมเยาวชนโลก 2025',
  'Indonesia Inventors Day 2025': 'งานวันนักประดิษฐ์อินโดนีเซีย 2025',
  'The 5th PCSHS Science Symposium 2025': 'การประชุมวิชาการวิทยาศาสตร์โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย ครั้งที่ 5',
  'AI Innovation Project Competition': 'การประกวดโครงงานนวัตกรรมปัญญาประดิษฐ์',
  'Science Academic Competition': 'การแข่งขันอัจฉริยภาพทางวิทยาศาสตร์',
  'AI for [Mystery Box] Hackathon': 'แฮกกาธอน AI for [Mystery Box]',
  'Taiwan Innotech Expo 2025': 'งานแสดงนวัตกรรมและเทคโนโลยีไต้หวัน 2025',
  'Samsung Solve for Tomorrow 2025': 'การประกวดนวัตกรรม Samsung Solve for Tomorrow 2025',
  'Thailand Cyber Top Talent 2025': 'การแข่งขันทักษะไซเบอร์ Thailand Cyber Top Talent 2025',
  'The 14th BGU–PCSHS Phetchaburi Projects Fair': 'งานนำเสนอโครงงานร่วมระหว่างโรงเรียนมัธยมปลายหญิงมหาวิทยาลัยบุงเกียวกาคุอินและโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี ครั้งที่ 14',
  'CEDT Innovation Summit 2025 Hackathon': 'แฮกกาธอน CEDT Innovation Summit 2025',
  'Mathematical Modeling Challenge 2025': 'การแข่งขันการสร้างแบบจำลองทางคณิตศาสตร์ 2025',
  'CHANGE Innovation Awards 2025': 'การประกวดนวัตกรรม CHANGE Innovation Awards 2025',
  'KMITL Future Innovator 2025': 'การประกวดนวัตกรแห่งอนาคต สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง 2025',
  'Future Invention of Next Gen Entrepreneur (FINE 2025)': 'การประกวดสิ่งประดิษฐ์ของผู้ประกอบการรุ่นใหม่ (FINE 2025)',
  'Young Scientist Competition (YSC 2025)': 'การประกวดโครงงานของนักวิทยาศาสตร์รุ่นเยาว์ (YSC 2025)',
  '20th International Joint Symposium on Artificial Intelligence and Natural Language Processing (iSAI-NLP 2025)': 'การประชุมวิชาการนานาชาติด้านปัญญาประดิษฐ์และการประมวลผลภาษาธรรมชาติ ครั้งที่ 20 (iSAI-NLP 2025)',
  'Mega Food Competition 2024': 'การแข่งขันตอบปัญหาวิชาการ Mega Food 2024',
  'Gold & wins': 'เหรียญทองและชนะเลิศ',
  'Silver & first runner-up': 'เหรียญเงินและรองชนะเลิศอันดับ 1',
  'Bronze & third place': 'เหรียญทองแดงและอันดับ 3',
  'Each result counts in its highest tier. Silver includes one qualifying-round medal. Gold-medal-level honorable mention counts as an honorable mention.': 'แต่ละผลการแข่งขันนับในระดับสูงสุดที่ได้รับ กลุ่มเหรียญเงินรวมเหรียญจากรอบคัดเลือกหนึ่งเหรียญ ส่วนรางวัลชมเชยระดับเหรียญทองนับเป็นรางวัลชมเชย',
  'micro:bit Innovation Competition': 'การประกวดนวัตกรรม micro:bit',
  'Kirati Pothidang in Chulalongkorn University uniform': 'กิรติ โพธิแดงในชุดนิสิตจุฬาลงกรณ์มหาวิทยาลัย',
  'Recognition for my projects, research, and competitions.': 'รางวัลจากโครงงาน งานวิจัย และการแข่งขันของผม',
  'Project highlights': 'โครงงานเด่น', 'First runner-up at FINE 2025': 'รองชนะเลิศอันดับ 1 ในงาน FINE 2025',
  'Gold at the PCSHS Science Symposium': 'เหรียญทองจากงาน PCSHS Science Symposium', 'Explore the project': 'ดูโครงงาน',
  'Projects, competitions, and the moments shared along the way.': 'โครงงาน การแข่งขัน และช่วงเวลาดี ๆ ที่ได้แบ่งปันร่วมกัน',
  'Results from research, invention and competitions.': 'ผลงานจากการวิจัย สิ่งประดิษฐ์ และการแข่งขัน',
  'Projects that advanced to the next stage.': 'โครงงานที่ผ่านเข้าสู่รอบถัดไป',
  'More experiences from my journey.': 'ประสบการณ์อื่น ๆ ระหว่างทาง',
  '01 / Recognition': '01 / ผลงานและรางวัล', '02 / Competitions': '02 / การแข่งขัน', '03 / Beyond awards': '03 / ประสบการณ์อื่น ๆ',
  'Explore activities': 'ดูกิจกรรมเพิ่มเติม',
  'Awards & recognition': 'รางวัลและผลงานที่ได้รับการยอมรับ',
  'Competition progress': 'ความคืบหน้าในการแข่งขัน',
  '2× Gold Medals': 'เหรียญทอง 2 รางวัล', 'Gold Medal': 'เหรียญทอง',
  'Gold Medal and Second Runner-up': 'เหรียญทองและรองชนะเลิศอันดับ 2',
  'Gold Medal and First Runner-up': 'เหรียญทองและรองชนะเลิศอันดับ 1',
  'Honorable Mention (Gold Medal Level)': 'รางวัลชมเชย ระดับเหรียญทอง',
  'Winner': 'ชนะเลิศ', 'Bronze Medal': 'เหรียญทองแดง', 'Top 20 Teams': '20 ทีมสุดท้าย',
  '31st / 500+ Teams': 'อันดับ 31 จากกว่า 500 ทีม', 'First Runner-up': 'รองชนะเลิศอันดับ 1',
  'Second Runner-up': 'รองชนะเลิศอันดับ 2', 'Third Runner-up': 'รองชนะเลิศอันดับ 3',
  'Third Place': 'อันดับ 3', 'Consolation Prize': 'รางวัลชมเชย', 'Honorable Mention': 'รางวัลชมเชย',
  'Qualifying-round Silver and CEIN Standard Certification': 'เหรียญเงินรอบคัดเลือกและการรับรองมาตรฐาน CEIN',
  'Western Region Proposal Review Passed': 'ผ่านการพิจารณาข้อเสนอโครงงานภาคตะวันตก',
  'Advanced in Competition': 'ผ่านเข้ารอบการแข่งขัน', 'Research Presentation': 'นำเสนอผลงานวิจัย', 'Poster Presentation': 'นำเสนอผลงานแบบโปสเตอร์',
  'The camp brought programming and drone technology together through practical activities. I had the chance to work with a drone controller and explore how coding can be applied to operating drones.': 'กิจกรรมฝึกปฏิบัติในค่ายเชื่อมการเขียนโปรแกรมเข้ากับเทคโนโลยีโดรน ผมได้ลองใช้อุปกรณ์ควบคุมโดรนด้วยตัวเอง และเรียนรู้ว่าคำสั่งที่เขียนขึ้นสามารถนำไปใช้ควบคุมการทำงานของโดรนได้อย่างไร',
  'The camp introduced space technology and its applications through hands-on activities, including work with IoT and computing. GISTDA specialists guided students as they explored how these technologies can be used in everyday life.': 'ค่ายแนะนำเทคโนโลยีอวกาศและการประยุกต์ใช้ผ่านกิจกรรมลงมือปฏิบัติ รวมถึง IoT และคอมพิวเตอร์ โดยมีผู้เชี่ยวชาญจาก GISTDA คอยแนะนำการนำเทคโนโลยีเหล่านี้ไปใช้ในชีวิตประจำวัน',
  'The program introduced students to creative thinking and the process of developing ideas into innovations. It formed part of the young innovator activities for the Princess Chulabhorn Science High School network.': 'โครงการแนะนำการคิดสร้างสรรค์และกระบวนการพัฒนาไอเดียสู่นวัตกรรม เป็นส่วนหนึ่งของกิจกรรมนักคิดนักประดิษฐ์สำหรับเครือข่ายโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย',
  'The competition was a food-engineering quiz. I took part with my school team, and we received the second runner-up award.': 'การแข่งขันเป็นการตอบปัญหาด้านวิศวกรรมอาหาร ผมเข้าร่วมกับทีมจากโรงเรียนและได้รับรางวัลรองชนะเลิศอันดับ 2',
  'The project addressed concerns about water quality in the school dormitory. We designed and 3D-printed a faucet attachment, connected pH and total dissolved solids (TDS) sensors to a circuit, and tested the prototype’s fit and leaks. The poster describes the aim of monitoring water quality and controlling the use of a water filter.': 'โครงงานนี้เริ่มจากความกังวลเรื่องคุณภาพน้ำในหอพักของโรงเรียน เราออกแบบและพิมพ์สามมิติชิ้นส่วนสำหรับติดก๊อกน้ำ แล้วต่อเซนเซอร์วัดค่า pH และเซนเซอร์วัดปริมาณของแข็งละลายน้ำทั้งหมด (TDS) เข้ากับวงจร จากนั้นทดสอบว่าชิ้นส่วนติดตั้งได้พอดีและมีน้ำรั่วซึมหรือไม่ ส่วนโปสเตอร์อธิบายเป้าหมายด้านการตรวจสอบคุณภาพน้ำและการควบคุมการใช้งานเครื่องกรองน้ำ',
  'The camp brought our student volunteer group to Ban Tha Lao School for activities with the children there.': 'ในค่ายครั้งนี้ กลุ่มนักเรียนอาสาของเราได้ไปที่โรงเรียนบ้านท่าลาวและใช้เวลาทำกิจกรรมร่วมกับน้อง ๆ นักเรียนที่นั่น',
  'Hack Hed Dee invited teams to propose technology and prototypes that could help people with disabilities participate in the workplace. The program connected innovation with the practical needs of people with disabilities and employers.': 'Hack Hed Dee เปิดให้ทีมเสนอเทคโนโลยีและต้นแบบเพื่อสนับสนุนการทำงานของคนพิการ โดยเชื่อมโยงนวัตกรรมกับความต้องการใช้งานจริงของคนพิการและสถานประกอบการ',
  'The talk was an opportunity to share my experience of working on math projects with students at my school.': 'การบรรยายครั้งนี้เป็นโอกาสให้ผมแบ่งปันประสบการณ์ทำโครงงานคณิตศาสตร์กับนักเรียนในโรงเรียน',
  'VisionAlign patient app flow · Demo data': 'ขั้นตอนการใช้งานแอป VisionAlign · ข้อมูลตัวอย่าง',
  'VisionAlign therapy exercises · Demo data': 'แบบฝึกการมองเห็นใน VisionAlign · ข้อมูลตัวอย่าง',
  'Rice samples from the regression research dataset': 'ตัวอย่างข้าวเปลือกจากชุดข้อมูลงานวิจัยแบบจำลองถดถอย',
  'Computer Vision & Image Processing': 'คอมพิวเตอร์วิทัศน์และการประมวลผลภาพ',
  'We designed a micro:bit-based device to detect a fall at home and alert other household members, so they can respond and help an older person. Our poster presents the project’s objective, circuit, code and flowchart.': 'เราออกแบบอุปกรณ์ที่ใช้ micro:bit เพื่อตรวจจับการหกล้มภายในบ้านและแจ้งเตือนคนในครอบครัวให้เข้ามาช่วยเหลือผู้สูงอายุ โปสเตอร์แสดงวัตถุประสงค์ วงจร โค้ด และผังการทำงานของโครงงาน',
  'Fall-alert device project poster': 'โปสเตอร์โครงงานอุปกรณ์แจ้งเตือนการหกล้ม',
  'Fall-alert project poster': 'โปสเตอร์โครงงานแจ้งเตือนการหกล้ม',
  'CEDT Innovation Summit Medical Track consolation prize certificate': 'เกียรติบัตรรางวัลชมเชยสาย Medical Track ในงาน CEDT Innovation Summit',
  'Consolation prize certificate': 'เกียรติบัตรรางวัลชมเชย',
  'Portrait of Kirati Pothidang': 'ภาพถ่ายของกิรติ โพธิแดง',
  Home: 'หน้าแรก', About: 'เกี่ยวกับผม', Journey: 'เส้นทาง',
  Skills: 'ทักษะ',
  Education: 'การศึกษา',
  'Sa-nguan Ying School': 'โรงเรียนสงวนหญิง',
  'Lower secondary · Special Science–Mathematics Program': 'มัธยมศึกษาตอนต้น · ห้องเรียนพิเศษวิทยาศาสตร์–คณิตศาสตร์',
  'Upper secondary · Science–Mathematics': 'มัธยมศึกษาตอนปลาย · แผนการเรียนวิทยาศาสตร์–คณิตศาสตร์',
  'Chulalongkorn University': 'จุฬาลงกรณ์มหาวิทยาลัย',
  'Princess Chulabhorn Science High School Phetchaburi': 'โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี',
  Menu: 'เมนู', Primary: 'เมนูหลัก', Mobile: 'เมนูมือถือ', 'Toggle navigation': 'เปิดหรือปิดเมนู',
  'Kirati home': 'หน้าแรกของกิรติ', 'Related pages': 'หน้าที่เกี่ยวข้อง',
  'Skip to content': 'ข้ามไปยังเนื้อหา', 'Explore my work': 'ดูผลงาน', Email: 'อีเมล',
  'Working through an idea together.': 'ช่วยกันคิดและแลกเปลี่ยนไอเดีย',
  'Students sitting together and discussing ideas at a workshop': 'นักเรียนนั่งแลกเปลี่ยนไอเดียกันในเวิร์กช็อป',
  "Kirati Pothidang": "กิรติ โพธิแดง",
  "I study computer engineering at Chulalongkorn University.": "ผมเรียนวิศวกรรมคอมพิวเตอร์ที่จุฬาลงกรณ์มหาวิทยาลัย",
  "I like building things to solve everyday problems.": "ผมชอบสร้างสิ่งต่าง ๆ เพื่อแก้ปัญหาในชีวิตประจำวัน",
  "See two projects": "ดูสองโปรเจกต์",
  "Projects": "โปรเจกต์",
  "I developed a regression model to estimate rice paddy moisture from photo color features, then built a mobile app to estimate moisture from a photo.": "ผมพัฒนาแบบจำลองถดถอยเพื่อประเมินความชื้นข้าวเปลือกจากคุณลักษณะสีในภาพถ่าย แล้วสร้างแอปมือถือสำหรับประเมินความชื้นจากภาพถ่าย",
  "I worked on the Flutter app for eye-tracking exercises and the portal clinicians use to review progress.": "ผมทำแอป Flutter สำหรับฝึกสายตาด้วยการติดตามการมอง และทำเว็บให้ผู้เชี่ยวชาญตรวจดูความคืบหน้า",
  "About me": "เกี่ยวกับผม",
  "I’m Kirati Pothidang. I study computer engineering at Chulalongkorn University. I started programming and doing research at Princess Chulabhorn Science High School Phetchaburi.": "ผมชื่อกิรติ โพธิแดง เรียนวิศวกรรมคอมพิวเตอร์ที่จุฬาลงกรณ์มหาวิทยาลัย ผมเริ่มเขียนโปรแกรมและทำวิจัยที่โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี",
  "For MoistureMate, I used photos to estimate rice paddy moisture and checked the model against readings from a moisture tester. The work became an IEEE ISAI-NLP paper and a Flutter app.": "สำหรับ MoistureMate ผมใช้ภาพถ่ายประเมินความชื้นข้าวเปลือก แล้วตรวจสอบผลของแบบจำลองกับค่าจากเครื่องวัดความชื้น งานนี้ต่อยอดเป็นบทความ IEEE ISAI-NLP และแอป Flutter",
  "I also worked on VisionAlign, an app that tracks where someone is looking during vision therapy exercises. During my internship at NECTEC, I compared ways to read text and classify frames from TV broadcasts.": "ผมยังทำ VisionAlign แอปที่ติดตามว่าผู้ใช้มองไปทางไหนขณะฝึกสายตา ตอนฝึกงานที่เนคเทค ผมเปรียบเทียบวิธีอ่านข้อความและจำแนกภาพจากรายการโทรทัศน์",
  "I also joined engineering and exchange programs in Japan and the UK. My timeline has the dates, photos, and projects from those years.": "ผมได้เข้าร่วมโครงการด้านวิศวกรรมและโครงการแลกเปลี่ยนที่ญี่ปุ่นและสหราชอาณาจักร ผมรวมวันที่ รูปถ่าย และโปรเจกต์ช่วงนั้นไว้ในหน้าเส้นทางของผม",
  'Follow the journey': 'ดูเส้นทางของผม', 'SELECTED WORK · 2024–2026': 'ผลงานที่คัดมา · 2024–2026',
  'Research, apps, and prototypes.': 'งานวิจัย แอป และต้นแบบ',
  'Honorable mention at MMC 2025': 'รางวัลชมเชยจาก MMC 2025',
  'Top 20 at Samsung Solve for Tomorrow 2025': '20 ทีมสุดท้ายจาก Samsung Solve for Tomorrow 2025',
  'More projects': 'โครงงานอื่น ๆ',
  'Mathematical modeling': 'การสร้างแบบจำลองทางคณิตศาสตร์',
  'IoT · Sustainability': 'IoT · ความยั่งยืน',
  'A 20-year model of carbon uptake for community reforestation in northern Thailand.': 'แบบจำลองการดูดซับคาร์บอนระยะ 20 ปีสำหรับการฟื้นฟูป่าชุมชนในภาคเหนือ',
  'A school food-waste prototype that combines black soldier fly larvae with IoT monitoring.': 'ต้นแบบจัดการเศษอาหารในโรงเรียนด้วยตัวอ่อนแมลงวันลายและระบบติดตาม IoT',
  'We modeled growth and carbon uptake for seven land plants and three aquatic plants, factoring in slope, light, temperature, water availability, and seasonal changes.': 'เราจำลองการเติบโตและการดูดซับคาร์บอนของพืชบก 7 ชนิดและพืชน้ำ 3 ชนิด โดยพิจารณาความลาดชัน แสง อุณหภูมิ ปริมาณน้ำ และฤดูกาล',
  'We compared planting mixes across four slope bands and identified the strongest modeled mix over 20 years. The team earned an honorable mention at the 2025 Mathematical Modeling Challenge.': 'เราเปรียบเทียบชุดพืชสำหรับพื้นที่ความลาดชัน 4 ช่วง เพื่อหาชุดที่แบบจำลองประเมินว่าดูดซับคาร์บอนได้มากที่สุดใน 20 ปี ทีมได้รับรางวัลชมเชยจากการแข่งขัน MMC 2025',
  'The prototype explored turning topics or study materials into flashcards. The proposed review schedule starts after 20 minutes and extends over several weeks, with earlier retries after mistakes.': 'ต้นแบบทดลองสร้างแฟลชการ์ดจากหัวข้อหรือสื่อการเรียน โดยเสนอให้เริ่มทบทวนหลัง 20 นาที แล้วเว้นช่วงนานขึ้นตลอดหลายสัปดาห์ หากตอบผิดจะได้ทบทวนเร็วขึ้น',
  'We designed a three-tier bin and instrumented it with an ESP8266, a temperature and humidity sensor, and a camera. The tiers use the larvae’s movement to help separate them for collection.': 'เราออกแบบถังสามชั้น ติดตั้ง ESP8266 เซ็นเซอร์วัดอุณหภูมิและความชื้น และกล้อง แต่ละชั้นใช้การเคลื่อนที่ของตัวอ่อนช่วยแยกตัวอ่อนออกมาเก็บ',
  'The team demonstrated the prototype on school food scraps and placed in the Top 20 of Samsung Solve for Tomorrow 2025.': 'ทีมสาธิตต้นแบบด้วยเศษอาหารจากโรงเรียน และเข้ารอบ 20 ทีมสุดท้ายของ Samsung Solve for Tomorrow 2025',
  'MMC 2025 model heatmap': 'แผนที่ความร้อนจากแบบจำลอง MMC 2025',
  'Color-coded heatmap from the MMC 2025 reforestation model': 'แผนที่ความร้อนแสดงผลจากแบบจำลองการฟื้นฟูป่า MMC 2025',
  'FlashEXPress on GitHub': 'FlashEXPress บน GitHub',
  'micro:bit Fall-alert Project': 'โครงงาน micro:bit แจ้งเตือนการหกล้ม',
  'A fall-alert device for older adults at home, developed for KMITL’s micro:bit competition.': 'อุปกรณ์แจ้งเตือนการหกล้มสำหรับผู้สูงอายุที่บ้าน พัฒนาสำหรับการแข่งขัน micro:bit ของ สจล.',
  'Advanced in KMITL’s micro:bit competition': 'ผ่านเข้ารอบการแข่งขัน micro:bit ของ สจล.',
  'View on Journey': 'ดูในเส้นทาง',
  'View project poster (PDF)': 'ดูโปสเตอร์โครงงาน (PDF)',
  'View project poster': 'ดูโปสเตอร์โครงงาน',
  'I took part in the school open house as a member of the PCSHS Phetchaburi astronomy team.': 'ผมเข้าร่วมงานเปิดบ้านวิชาการในฐานะสมาชิกทีมดาราศาสตร์ของโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี',
  'In an online session, we explored how changes in energy, transport, and other policies affect projected emissions and warming using the En-ROADS climate simulator.': 'ในกิจกรรมออนไลน์ เราใช้แบบจำลองสภาพภูมิอากาศ En-ROADS เพื่อสำรวจว่าการเปลี่ยนแปลงนโยบายด้านพลังงาน การขนส่ง และด้านอื่น ๆ ส่งผลต่อการปล่อยก๊าซเรือนกระจกและอุณหภูมิที่คาดการณ์อย่างไร',
  'En-ROADS online session': 'กิจกรรมออนไลน์ En-ROADS',
  'En-ROADS climate simulator during an online session': 'แบบจำลองสภาพภูมิอากาศ En-ROADS ระหว่างกิจกรรมออนไลน์',
  'Volunteer camp at Ban Tha Lao School': 'ค่ายอาสาที่โรงเรียนบ้านท่าลาว',
  'I joined a volunteer camp at Ban Tha Lao School with fellow PCSHS Phetchaburi students.': 'ผมเดินทางไปเข้าร่วมค่ายอาสาที่โรงเรียนบ้านท่าลาวกับเพื่อนนักเรียนจากโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี',
  '1 Aug 2025 · Service': '1 ส.ค. 2025 · กิจกรรมเพื่อส่วนรวม',
  'Mega Food competition': 'การแข่งขันเมกะฟู้ดส์',
  'Our team received second runner-up in the Mega Food competition at Kasetsart University Kamphaeng Saen.': 'ทีมของผมได้รับรางวัลรองชนะเลิศอันดับ 2 ในการแข่งขันเมกะฟู้ดส์ที่มหาวิทยาลัยเกษตรศาสตร์ วิทยาเขตกำแพงแสน',
  '6 Dec 2024 · Competitions': '6 ธ.ค. 2024 · การแข่งขัน',
  'Water-quality Monitoring Prototype': 'ต้นแบบระบบติดตามคุณภาพน้ำ',
  'A faucet-mounted prototype using pH and TDS sensors to monitor water quality at a school dormitory.': 'ต้นแบบติดตั้งกับก๊อกน้ำ ใช้เซนเซอร์ pH และ TDS เพื่อตรวจสอบคุณภาพน้ำในหอพักโรงเรียน',
  'Poster for the water-quality monitoring prototype': 'โปสเตอร์โครงงานต้นแบบระบบติดตามคุณภาพน้ำ',
  'The fall-alert project team at the micro:bit competition': 'ทีมโครงงานแจ้งเตือนการหกล้มในการแข่งขัน micro:bit',
  'FlashEXPress logo': 'โลโก้ FlashEXPress',
  'FlashEXPress logo with stacked flashcards and a yellow lightning bolt': 'โลโก้ FlashEXPress รูปแฟลชการ์ดซ้อนกันและสายฟ้าสีเหลือง',
  'BioForm prototype': 'ต้นแบบ BioForm',
  'Three-tier BioForm bin with illustrations of food scraps and larvae': 'ถัง BioForm สามชั้นพร้อมภาพประกอบเศษอาหารและตัวอ่อน',
  Projects: 'โปรเจกต์',
  'Open Resume (PDF)': 'เปิดประวัติการศึกษาและผลงาน (PDF)',
  'View project': 'ดูรายละเอียดโปรเจกต์', 'All projects': 'ผลงานทั้งหมด', 'What I did': 'สิ่งที่ผมทำ',
  Results: 'ผลลัพธ์', 'Photos and documents': 'ภาพและเอกสาร', 'Related timeline entry': 'ดูในหน้าเส้นทาง',
  'Key results': 'ผลลัพธ์สำคัญ',
  'Events and awards': 'กิจกรรมและรางวัล',
  'Presentations and Recognition': 'การนำเสนอผลงานและรางวัล',
  'Tools used in MoistureMate': 'เครื่องมือที่ใช้พัฒนา MoistureMate',
  'Project photos': 'ภาพโครงงาน',
  'View media': 'ดูภาพ',
  'View event media': 'ดูภาพของกิจกรรม',
  Certificate: 'เกียรติบัตร',
  'Phetchaburi student arts and crafts event · 2024': 'งานศิลปหัตถกรรมนักเรียน เพชรบุรี · 2024',
  'KMITL · 2024': 'สจล. · 2024',
  "Why measure rice paddy moisture?": "ทำไมต้องวัดความชื้นข้าวเปลือก?",
  "Before storing rice paddy, you need to know whether it still needs drying. A moisture tester gives you a reading, but you might not have one at hand. I wanted to find out how much a photo could tell us.": "ก่อนเก็บข้าวเปลือก ต้องรู้ก่อนว่ายังต้องลดความชื้นลงอีกหรือไม่ เครื่องวัดความชื้นช่วยตอบได้ แต่บางครั้งก็ไม่มีเครื่องอยู่ใกล้มือ ผมเลยอยากรู้ว่าภาพถ่ายจะช่วยประเมินความชื้นได้แค่ไหน",
  "What happens between visits?": "ติดตามการฝึกระหว่างนัดอย่างไร?",
  "A clinician can watch how a patient follows a target during an appointment. Once the patient starts practising at home, the clinician has less to go on. We built VisionAlign to guide those exercises and give clinicians a record of each attempt to review.": "ระหว่างการตรวจ ผู้เชี่ยวชาญดูได้ว่าผู้ป่วยมองตามเป้าอย่างไร แต่พอกลับไปฝึกที่บ้าน ก็ยากจะรู้ว่าฝึกได้แค่ไหน เราจึงทำ VisionAlign เพื่อแนะนำวิธีฝึกและบันทึกผลแต่ละครั้งให้ผู้เชี่ยวชาญกลับมาดูได้",
  'Eye-tracking exercises on the phone, with a web portal for clinicians to review progress.': 'แบบฝึกสายตาด้วยการติดตามการมองบนมือถือ พร้อมเว็บให้ผู้เชี่ยวชาญดูความคืบหน้า',
  'Patient app': 'แอปสำหรับผู้ใช้',
  'VisionAlign patient home screen with exercises, statistics, and calibration': 'หน้าแรกของ VisionAlign พร้อมแบบฝึก สถิติ และการปรับเทียบสายตา',
  'VisionAlign clinician dashboard with session history, progress chart, and notes': 'แดชบอร์ด VisionAlign สำหรับผู้เชี่ยวชาญ แสดงประวัติการฝึก กราฟความคืบหน้า และข้อความ',
  'VisionAlign patient progress screen with a session history chart': 'หน้าความคืบหน้าในแอป VisionAlign พร้อมกราฟประวัติการฝึก',
  'Clinician portal · Demo data': 'เว็บสำหรับผู้เชี่ยวชาญ · ข้อมูลสาธิต',
  'Patient progress · Demo data': 'ความคืบหน้าของผู้ใช้ · ข้อมูลสาธิต',
  'Flutter · Computer vision · React · Firebase': 'Flutter · คอมพิวเตอร์วิทัศน์ · React · Firebase',
  'From a session to follow-up': 'จากการฝึกสู่การติดตามผล',
  Calibrate: 'ปรับเทียบ',
  'The app calibrates gaze tracking before a session.': 'แอปปรับเทียบการติดตามสายตาก่อนเริ่มฝึก',
  Practice: 'ฝึกสายตา',
  'Patients follow on-screen targets in exercises such as pencil push-ups and saccades.': 'ผู้ใช้มองตามเป้าหมายบนหน้าจอในแบบฝึก เช่น การมองตามดินสอและการเปลี่ยนจุดมองอย่างรวดเร็ว',
  Review: 'ติดตามผล',
  'Patients see their progress in the app. Clinicians can review session history and send notes through the portal.': 'ผู้ใช้ดูความคืบหน้าในแอปได้ ผู้เชี่ยวชาญดูประวัติการฝึกและส่งข้อความผ่านเว็บได้',
  'Silver medal (qualifying round)': 'เหรียญเงิน (รอบคัดเลือก)',
  'Bronze medal': 'เหรียญทองแดง',
  'First runner-up': 'รองชนะเลิศอันดับ 1',
  'Gold medal · Health and Medicine': 'เหรียญทอง · สาขาสุขภาพและการแพทย์',
  '15 Aug 2025': '15 ส.ค. 2025',
  '11–14 Sep 2025': '11–14 ก.ย. 2025',
  '18 Oct 2025': '18 ต.ค. 2025',
  '12 Nov 2025': '12 พ.ย. 2025',
  'Jakarta, Indonesia': 'จาการ์ตา ประเทศอินโดนีเซีย',
  'Taipei, Taiwan': 'ไทเป ไต้หวัน',
  'University of the Thai Chamber of Commerce': 'มหาวิทยาลัยหอการค้าไทย',
  'VisionAlign presentation at FINE 2025': 'การนำเสนอ VisionAlign ที่งาน FINE 2025',
  'The VisionAlign team presenting the app at UTCC': 'ทีม VisionAlign กำลังนำเสนอแอปที่มหาวิทยาลัยหอการค้าไทย',
  'Taiwan Innotech Expo awards ceremony': 'พิธีมอบรางวัล Taiwan Innotech Expo',
  'The VisionAlign team with their award at Taiwan Innotech Expo': 'ทีม VisionAlign รับรางวัลที่งาน Taiwan Innotech Expo',
  'Project materials': 'สื่อประกอบโครงงาน',
  'Tools used to build VisionAlign': 'เครื่องมือที่ใช้พัฒนา VisionAlign',
  'VisionAlign on GitHub (private repository)': 'ซอร์สโค้ด VisionAlign บน GitHub (ต้องมีสิทธิ์เข้าถึง)',
  'A nine-point EyeDID calibration maps gaze coordinates to the screen before an exercise.': 'ก่อนเริ่มฝึก EyeDID ใช้การปรับเทียบ 9 จุดเพื่อแปลงตำแหน่งที่มองเป็นพิกัดบนหน้าจอ',
  'Patients follow moving or jumping targets in pencil push-ups, smooth pursuit, and saccade drills. The app records gaze accuracy and keeps a local attempt history.': 'ผู้ใช้ฝึกมองตามเป้าหมายในแบบฝึกเพ่งระยะใกล้ มองตามวัตถุ และกลอกตาระหว่างจุด แอปบันทึกความแม่นยำในการมองและเก็บประวัติการฝึกไว้บนเครื่อง',
  'Firestore syncs exercise history to the React portal. Clinicians can check daily goals and accuracy trends, review individual attempts, and send notes back to the app.': 'Firestore ซิงก์ประวัติการฝึกไปยังเว็บ React ผู้เชี่ยวชาญดูเป้าหมายรายวัน แนวโน้มความแม่นยำ และผลการฝึกแต่ละครั้ง พร้อมส่งข้อความกลับไปยังแอปได้',
  'We also built a front-camera screening prototype based on the Hirschberg test. It was designed to explore screening with a phone camera.': 'เรายังทำต้นแบบคัดกรองด้วยกล้องหน้าตามแนวทางการทดสอบ Hirschberg เพื่อศึกษาการคัดกรองด้วยกล้องมือถือ',
  'Gaze calibration and guided exercises': 'การปรับเทียบสายตาและแบบฝึก',
  'Presentation slide showing the gaze tracker and exercise screens': 'สไลด์แสดงระบบติดตามสายตาและหน้าจอแบบฝึก',
  'Clinician dashboard and messaging': 'แดชบอร์ดและการส่งข้อความสำหรับผู้เชี่ยวชาญ',
  'Presentation slide showing the clinician dashboard and patient notes': 'สไลด์แสดงแดชบอร์ดและข้อความถึงผู้ใช้',
  'Silver medal (qualifying round) and CEIN Standard certification': 'เหรียญเงิน (รอบคัดเลือก) และการรับรอง CEIN Standard',
  '11 May 2025': '11 พ.ค. 2025',
  'Consolation prize · Medical track': 'รางวัลชมเชย · สาขาการแพทย์',
  'CEIN Standard certificate': 'หนังสือรับรอง CEIN Standard',
  'Patient app and clinician portal overview': 'ภาพรวมแอปผู้ใช้และเว็บสำหรับผู้เชี่ยวชาญ',
  'Presentation slide comparing the patient app and clinician portal': 'สไลด์เปรียบเทียบแอปผู้ใช้กับเว็บสำหรับผู้เชี่ยวชาญ',
  'CEDT Medical Track award announcement': 'ประกาศรางวัลสาขาการแพทย์จาก CEDT',
  'Medical Track consolation prize announcement with the VisionAlign team': 'ประกาศรางวัลชมเชยสาขาการแพทย์พร้อมภาพทีม VisionAlign',
  'VisionAlign pitch at CEDT': 'การนำเสนอ VisionAlign ที่งาน CEDT',
  'The team presenting the VisionAlign business model on stage': 'ทีมกำลังนำเสนอรูปแบบธุรกิจของ VisionAlign บนเวที',
  'FINE 2025 first runner-up award': 'รางวัลรองชนะเลิศอันดับ 1 จาก FINE 2025',
  'The VisionAlign team holding the first runner-up award at UTCC': 'ทีม VisionAlign ถือป้ายรางวัลรองชนะเลิศอันดับ 1 ที่มหาวิทยาลัยหอการค้าไทย',
  'Taiwan Innotech Expo bronze medal': 'เหรียญทองแดงจาก Taiwan Innotech Expo',
  'The VisionAlign team holding the bronze medal and certificate': 'ทีม VisionAlign ถือเหรียญทองแดงและเกียรติบัตร',
  'VisionAlign demonstration at Taiwan Innotech Expo': 'การสาธิต VisionAlign ที่งาน Taiwan Innotech Expo',
  'The team demonstrating the app and clinician portal to visitors': 'ทีมสาธิตแอปและเว็บสำหรับผู้เชี่ยวชาญให้ผู้เข้าชม',
  'VisionAlign booth at Taiwan Innotech Expo': 'บูธ VisionAlign ที่งาน Taiwan Innotech Expo',
  'The team at the exhibition booth with the app, portal, poster, and brochure': 'ทีมที่บูธจัดแสดงพร้อมแอป เว็บ โปสเตอร์ และแผ่นพับ',
  'VisionAlign team at Thailand I-New Gen Award': 'ทีม VisionAlign ที่งาน Thailand I-New Gen Award',
  'Three VisionAlign team members in front of their exhibition poster': 'สมาชิกทีม VisionAlign สามคนยืนอยู่หน้าโปสเตอร์จัดแสดง',
  'VisionAlign brochure': 'แผ่นพับ VisionAlign',
  'VisionAlign brochure · Overview and telehealth': 'แผ่นพับ VisionAlign · ภาพรวมและการดูแลทางไกล',
  'VisionAlign brochure · App features': 'แผ่นพับ VisionAlign · ฟีเจอร์ของแอป',
  'VisionAlign project poster showing the mobile application and clinician platform': 'โปสเตอร์โครงงาน VisionAlign แสดงแอปมือถือและเว็บสำหรับผู้เชี่ยวชาญ',
  'VisionAlign · project poster': 'VisionAlign · โปสเตอร์โครงงาน',
  Events: 'กิจกรรม',
  'View certificate': 'ดูเกียรติบัตร',
  'MoistureMate brochure': 'แผ่นพับ MoistureMate',
  'Click to show reverse side': 'ดูด้านหลัง',
  'Click to show front side': 'ดูด้านหน้า',
  'MoistureMate brochure · Front and workflow': 'แผ่นพับ MoistureMate · หน้าปกและขั้นตอนการทำงาน',
  'MoistureMate brochure · App screens and features': 'แผ่นพับ MoistureMate · หน้าจอแอปและฟีเจอร์',
  'Rice-moisture poster session': 'การนำเสนอโปสเตอร์โครงงานความชื้นข้าวเปลือก',
  'Kirati beside the rice-moisture research poster': 'กิรติยืนข้างโปสเตอร์โครงงานความชื้นข้าวเปลือก',
  'PCSHS Science Symposium awards ceremony': 'พิธีมอบรางวัล PCSHS Science Symposium',
  'BGU–PCSHS Projects Fair awards': 'พิธีมอบรางวัล BGU–PCSHS Projects Fair',
  'Kirati and his teammate holding their BGU–PCSHS project fair certificates': 'กิรติและเพื่อนร่วมทีมถือเกียรติบัตรจากงาน BGU–PCSHS Projects Fair',
  'Silpakorn University Science Week awards': 'พิธีมอบรางวัลสัปดาห์วิทยาศาสตร์ มหาวิทยาลัยศิลปากร',
  'The team holding green certificate folders at Silpakorn University Science Week': 'ทีมโครงงานถือแฟ้มเกียรติบัตรสีเขียวในงานสัปดาห์วิทยาศาสตร์ มหาวิทยาลัยศิลปากร',
  'Lightbox diagram': 'แผนภาพกล่องควบคุมแสง',
  'Diagram of the camera, lights, and rice tray inside the 20 cm lightbox': 'แผนภาพตำแหน่งกล้อง แหล่งกำเนิดแสง และถาดข้าวเปลือกภายในกล่องควบคุมแสงขนาด 20 ซม.',
  'MoistureMate screen overview': 'ภาพรวมหน้าจอ MoistureMate',
  'Five MoistureMate screens showing the flow from home to measurement history': 'ห้าหน้าจอของ MoistureMate ตั้งแต่หน้าแรกจนถึงประวัติการวัด',
  'Camera and lightbox setup': 'ชุดกล้องและกล่องควบคุมแสง',
  'A camera on a tripod aimed into the lightbox used to photograph rice samples': 'กล้องบนขาตั้งเล็งเข้าไปในกล่องควบคุมแสงที่ใช้ถ่ายภาพตัวอย่างข้าว',
  'Kirati receiving the second runner-up award on the PCSHS Science Symposium stage': 'กิรติรับรางวัลรองชนะเลิศอันดับ 2 บนเวที PCSHS Science Symposium',
  '26 Sep 2024': '26 ก.ย. 2024',
  '26 Jan 2025': '26 ม.ค. 2025',
  '8 Aug 2025': '8 ส.ค. 2025',
  '27 Aug 2025': '27 ส.ค. 2025',
  '1 Oct 2025': '1 ต.ค. 2025',
  '7–10 Oct 2025': '7–10 ต.ค. 2025',
  '12–14 Nov 2025': '12–14 พ.ย. 2025',
  '16–20 Dec 2025': '16–20 ธ.ค. 2025',
  '9 Jan 2026': '9 ม.ค. 2026',
  '27th Young Scientist Competition (YSC 2025)': 'การประกวดโครงงานของนักวิทยาศาสตร์รุ่นเยาว์ ครั้งที่ 27 (YSC 2025)',
  'Passed proposal review': 'ผ่านการพิจารณาข้อเสนอโครงงาน',
  'The Artificial Intelligence Innovation Project Competition': 'การประกวดโครงงานนวัตกรรมปัญญาประดิษฐ์ ระดับมัธยมศึกษาตอนปลาย',
  'Honorable mention (gold medal level)': 'รางวัลชมเชย (ระดับเหรียญทอง)',
  'Silpakorn University Science Week': 'งานสัปดาห์วิทยาศาสตร์ พ.ศ. 2568 คณะวิทยาศาสตร์ มหาวิทยาลัยศิลปากร',
  'Third place': 'อันดับ 3',
  'Sample photos for segmentation': 'ภาพตัวอย่างสำหรับฝึกแยกข้าวออกจากพื้นหลัง',
  'Eight rice paddy photos taken against different backgrounds': 'ภาพข้าวเปลือกแปดภาพบนพื้นหลังที่แตกต่างกัน',
  'MoistureMate presentation · Data collection': 'งานนำเสนอ MoistureMate · การเก็บข้อมูล',
  'Slide showing the lightbox, reference moisture meter, and a photographed rice paddy sample': 'สไลด์แสดงกล่องไฟ เครื่องวัดความชื้นอ้างอิง และภาพถ่ายตัวอย่างข้าวเปลือก',
  'MoistureMate presentation · App workflow': 'งานนำเสนอ MoistureMate · ขั้นตอนการใช้แอป',
  'Slide showing the app from image capture to moisture reading and saved history': 'สไลด์แสดงการใช้งานแอปตั้งแต่ถ่ายภาพ อ่านค่าความชื้น ไปจนถึงดูประวัติที่บันทึกไว้',
  'Nakhon Sawan Rajabhat University presentation': 'การนำเสนอโครงงานที่มหาวิทยาลัยราชภัฏนครสวรรค์',
  'Three students presenting on stage with microphones': 'นักเรียนสามคนถือไมโครโฟนนำเสนอโครงงานบนเวที',
  'PCSHS Science Symposium oral presentation': 'การนำเสนอโครงงานแบบบรรยายในงาน PCSHS Science Symposium',
  'Kirati presenting MoistureMate to a judging panel': 'กิรตินำเสนอ MoistureMate ต่อคณะกรรมการ',
  'Thailand–Japan Student Science Fair poster session': 'การนำเสนอโปสเตอร์ในงานมหกรรมวิทยาศาสตร์นักเรียนไทย–ญี่ปุ่น',
  'Kirati discussing the research beside the project poster': 'กิรติอธิบายงานวิจัยข้างโปสเตอร์โครงงาน',
  'Thailand I-New Gen Award gold medal': 'เหรียญทอง Thailand I-New Gen Award',
  'The MoistureMate team holding their medal and certificates at the exhibition booth': 'ทีม MoistureMate ถือเหรียญรางวัลและเกียรติบัตรที่บูธจัดแสดง',
  'Gold medal and second runner-up': 'เหรียญทองและรองชนะเลิศอันดับ 2',
  'Presented': 'นำเสนอ',
  'Thailand–Japan Student Science Fair 2025': 'งานมหกรรมวิทยาศาสตร์นักเรียนไทย–ญี่ปุ่น 2025',
  'Participated': 'เข้าร่วม',
  'MoistureMate source code on GitHub': 'ซอร์สโค้ด MoistureMate บน GitHub',
  'Home and history': 'หน้าแรกและประวัติการวัด',
  'Moisture reading': 'ผลการวัดความชื้น',
  'Certificate preview': 'ตัวอย่างเกียรติบัตร',
  'Open original certificate': 'เปิดไฟล์เกียรติบัตรต้นฉบับ',
  Close: 'ปิด',
  'MoistureMate home screen with measurement controls and history': 'หน้าแรกของ MoistureMate พร้อมปุ่มเริ่มวัดและประวัติการวัด',
  'MoistureMate result screen with a rice photo and moisture gauge': 'หน้าผลการวัดของ MoistureMate พร้อมภาพข้าวเปลือกและมาตรวัดความชื้น',
  'MoistureMate poster': 'โปสเตอร์ MoistureMate',
  'I used readings from a rice paddy moisture tester as the reference, then tested how closely the model could estimate those readings from photos.': 'ผมใช้ค่าจากเครื่องวัดความชื้นข้าวเปลือกเป็นค่าอ้างอิง แล้วทดสอบว่าแบบจำลองประเมินค่าจากภาพถ่ายได้ใกล้เคียงแค่ไหน',
  'Our single-channel DeepLabV3 model runs on the phone and finds the rice in the frame. MoistureMate estimates moisture from the color of those pixels.': 'โมเดล DeepLabV3 แบบช่องสัญญาณเดียวของเราทำงานบนมือถือเพื่อแยกข้าวออกจากพื้นหลัง จากนั้น MoistureMate ใช้สีของพิกเซลที่เป็นข้าวเพื่อประเมินความชื้น',
  'Input photo': 'ภาพต้นฉบับ',
  'Rice mask': 'หน้ากากแยกข้าว',
  'Rice grains and background in a phone photo': 'เมล็ดข้าวและพื้นหลังในภาพถ่ายจากมือถือ',
  'Black-and-white mask isolating the rice': 'ภาพหน้ากากขาวดำที่แยกข้าวออกจากพื้นหลัง',
  'For segmentation, we collected 74 photos and 17 videos and extracted 703 frames. The images have no pixel-level labels.': 'สำหรับงานแยกส่วนภาพ เราเก็บภาพถ่าย 74 ภาพและวิดีโอ 17 คลิป แล้วดึงออกมา 703 เฟรม ชุดภาพนี้ยังไม่มีป้ายกำกับระดับพิกเซล',
  'The Flutter app shows the moisture estimate and an indicative price, and keeps photo readings in an offline history.': 'แอป Flutter แสดงค่าความชื้นโดยประมาณและราคาอ้างอิง พร้อมบันทึกประวัติการวัดจากภาพถ่ายไว้ดูแบบออฟไลน์',
  'Model fit (R²)': 'ความสอดคล้องของแบบจำลอง (R²)',
  'Mean absolute error': 'ค่าคลาดเคลื่อนสัมบูรณ์เฉลี่ย',
  'Mean absolute percentage error': 'ร้อยละความคลาดเคลื่อนสัมบูรณ์เฉลี่ย',
  'Root mean squared error': 'รากของค่าคลาดเคลื่อนกำลังสองเฉลี่ย',
  'Held-out test results': 'ผลการทดสอบกับข้อมูลที่กันไว้',
  'Rice paddy sample': 'ตัวอย่างข้าวเปลือก',
  'Estimating Rice Paddy Moisture from Color': 'การประเมินความชื้นของข้าวเปลือกจากสี',
  'First author and conference presenter': 'ผู้เขียนลำดับแรกและผู้นำเสนอในงานประชุม',
  'iSAI-NLP · 12–14 November 2025': 'iSAI-NLP · 12–14 พฤศจิกายน 2025',
  'measured moisture': 'ความชื้นที่วัดได้',
  'Photographed 296 rice paddy samples under controlled lighting and camera settings.': 'ถ่ายภาพข้าวเปลือก 296 ตัวอย่างโดยควบคุมแสงและการตั้งค่ากล้อง',
  'Selected 38 color features for a multiple linear regression model.': 'คัดเลือกตัวแปรสี 38 ตัวสำหรับแบบจำลองถดถอยเชิงเส้นพหุคูณ',
  'Trained on 85% of the samples and tested on the remaining 15%.': 'ใช้ข้อมูล 85% เพื่อฝึกแบบจำลอง และอีก 15% เพื่อทดสอบ',
  'Scatter plot of measured and predicted rice paddy moisture': 'กราฟกระจายเปรียบเทียบความชื้นข้าวเปลือกที่วัดได้กับค่าที่แบบจำลองทำนาย',
  'Measured vs. predicted moisture': 'ความชื้นที่วัดได้เทียบกับค่าที่ทำนาย',
  'BERT accuracy': 'ความแม่นยำของ BERT', 'YOLOv11 precision': 'ค่า precision ของ YOLOv11',
  'Gold medal': 'เหรียญทอง', 'Thailand I-New Gen Award · Health and Medicine': 'Thailand I-New Gen Award · สุขภาพและการแพทย์',
  'Winner': 'ชนะเลิศ', 'Top 20': '20 ทีมสุดท้าย', 'Finalist': 'เข้ารอบสุดท้าย',
  'PCSHS graduation ceremony': 'พิธีจบการศึกษาที่ จภ. เพชรบุรี',
  'Kirati receiving a framed certificate on stage at PCSHS Phetchaburi': 'กิรติรับเกียรติบัตรบนเวทีที่ จภ. เพชรบุรี',
  'AI Mystery Box Hackathon winners': 'ทีมชนะเลิศ AI Mystery Box Hackathon',
  'The winning team holding the AI Mystery Box Hackathon award at KMITL': 'ทีมชนะเลิศถือรางวัล AI Mystery Box Hackathon ที่ สจล.',
  'BioForm presentation slide showing the food-waste bin and sensors': 'สไลด์ BioForm แสดงถังจัดการเศษอาหารและเซ็นเซอร์',
  'The VisionAlign team at their exhibition booth': 'ทีม VisionAlign ที่บูธจัดแสดง',
  'MoistureMate team at Thailand I-New Gen Award': 'ทีม MoistureMate ที่งาน Thailand I-New Gen Award',
  'The MoistureMate team holding their medal and certificates': 'ทีม MoistureMate ถือเหรียญและเกียรติบัตร',
  'KOSEN Global Camp group photo': 'ภาพหมู่ KOSEN Global Camp',
  'KOSEN workshop': 'เวิร์กช็อป KOSEN',
  'NECTEC internship group photo': 'ภาพหมู่ระหว่างฝึกงานที่เนคเทค',
  'ODOS closing ceremony': 'พิธีปิดค่าย ODOS',
  'ODOS group photo at Surrey': 'ภาพหมู่ค่าย ODOS ที่ Surrey',
  'VisionAlign exhibition booth': 'บูธจัดแสดง VisionAlign',
  'MoistureMate passed the Western Region proposal review.': 'MoistureMate ผ่านการประเมินข้อเสนอโครงงานภาคตะวันตก',
  'MoistureMate placed first runner-up in the mathematics oral presentation.': 'MoistureMate ได้รองชนะเลิศอันดับ 1 ในการนำเสนอแบบบรรยายสาขาคณิตศาสตร์',
  'VisionAlign received a consolation prize in the Medical Track.': 'VisionAlign ได้รับรางวัลชมเชยสาขาการแพทย์',
  'Our community reforestation model received an honorable mention.': 'แบบจำลองการฟื้นฟูป่าชุมชนของทีมได้รับรางวัลชมเชย',
  'MoistureMate received an honorable mention at Gold Medal Level.': 'MoistureMate ได้รับรางวัลชมเชยระดับเหรียญทอง',
  'VisionAlign received silver in the qualifying round and CEIN Standard certification.': 'VisionAlign ได้เหรียญเงินในรอบคัดเลือกและได้รับการรับรอง CEIN Standard',
  'MoistureMate placed third in applied mathematics.': 'MoistureMate ได้อันดับ 3 ในสาขาคณิตศาสตร์ประยุกต์',
  'VisionAlign earned gold.': 'VisionAlign ได้เหรียญทอง',
  'MoistureMate earned gold and second runner-up.': 'MoistureMate ได้เหรียญทองและรองชนะเลิศอันดับ 2',
  'MoistureMate earned gold in Technology.': 'MoistureMate ได้เหรียญทองสาขาเทคโนโลยี',
  'VisionAlign earned bronze.': 'VisionAlign ได้เหรียญทองแดง',
  'VisionAlign placed first runner-up.': 'VisionAlign ได้รองชนะเลิศอันดับ 1',
  'I presented the MoistureMate research at the conference.': 'ผมนำเสนองานวิจัย MoistureMate ในงานประชุม',
  'I participated with the rice-moisture project.': 'ผมเข้าร่วมงานด้วยโครงงานประเมินความชื้นข้าวเปลือก',
  "Emblem of Princess Chulabhorn Science High School Phetchaburi": "ตราโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี",
  "A sample image of rice paddy used in the moisture project": "ภาพตัวอย่างข้าวเปลือกที่ใช้ในโครงงานวัดความชื้น",
  "Emblem of Chulalongkorn University": "ตราจุฬาลงกรณ์มหาวิทยาลัย",
  "YSC regional certificate": "เกียรติบัตร YSC รอบภูมิภาค",
  "Certificate from the YSC Western Region proposal round": "เกียรติบัตรโครงการ YSC รอบพิจารณาข้อเสนอภาคตะวันตก",
  "The team holding their BGU–PCSHS project fair certificates": "ทีมถือเกียรติบัตรจากงาน BGU–PCSHS Projects Fair",
  "CEDT Medical Track pitch": "การนำเสนอในสายการแพทย์ของ CEDT",
  "The VisionAlign team presenting on stage at the CEDT hackathon": "ทีม VisionAlign นำเสนอบนเวทีแฮกกาธอน CEDT",
  'MMC 2025 honorable mention certificate': 'เกียรติบัตรรางวัลชมเชย MMC 2025',
  'Honorable mention certificate from Mahidol Wittayanusorn School for MMC 2025': 'เกียรติบัตรรางวัลชมเชย MMC 2025 จากโรงเรียนมหิดลวิทยานุสรณ์',
  "Three students presenting on stage at NSRU": "นักเรียนสามคนนำเสนอบนเวทีที่มหาวิทยาลัยราชภัฏนครสวรรค์",
  "CEIN Standard certificate for VisionAlign": "เกียรติบัตรมาตรฐาน CEIN ของ VisionAlign",
  "The team holding their certificate folders at Silpakorn University": "ทีมถือแฟ้มเกียรติบัตรที่มหาวิทยาลัยศิลปากร",
  "Indonesia Inventors Day gold certificate": "เกียรติบัตรเหรียญทอง Indonesia Inventors Day",
  "Gold medal certificate for VisionAlign at Indonesia Inventors Day": "เกียรติบัตรเหรียญทองของ VisionAlign จาก Indonesia Inventors Day",
  "The award presentation at the PCSHS Science Symposium": "การมอบรางวัลในงานประชุมวิชาการ จภ.",
  "MoistureMate presentation at WYIIA": "การนำเสนอ MoistureMate ที่ WYIIA",
  "Online WYIIA presentation showing the MoistureMate introduction slide": "การนำเสนอออนไลน์ที่ WYIIA พร้อมสไลด์แนะนำ MoistureMate",
  "Taiwan Innotech Expo medal photo": "ภาพถ่ายรับเหรียญจาก Taiwan Innotech Expo",
  "The VisionAlign team holding the first runner-up prize at FINE": "ทีม VisionAlign ถือป้ายรางวัลรองชนะเลิศอันดับ 1 ที่งาน FINE",
  "iSAI-NLP presentation certificate": "เกียรติบัตรการนำเสนอที่ iSAI-NLP",
  "Certificate from the iSAI-NLP conference": "เกียรติบัตรจากงานประชุม iSAI-NLP",
  "KMITL Future Innovator awards": "พิธีมอบรางวัล KMITL Future Innovator",
  "Three students receiving their award on stage at KMITL Future Innovator": "นักเรียนสามคนรับรางวัลบนเวที KMITL Future Innovator",
  "Agricultural innovation pitch": "การนำเสนอแนวคิดนวัตกรรมการเกษตร",
  "The team presenting on stage at KMITL Future Innovator": "ทีมนำเสนอบนเวที KMITL Future Innovator",
  "Future Innovator group photo": "ภาพหมู่ที่งาน Future Innovator",
  "Group photo of participants and organizers with their award boards": "ภาพหมู่ผู้เข้าร่วมและผู้จัดงานพร้อมป้ายรางวัล",
  "KMITL third runner-up certificate": "เกียรติบัตรรองชนะเลิศอันดับ 3 จาก สจล.",
  "Certificate for third runner-up in the agricultural innovation pitch": "เกียรติบัตรรองชนะเลิศอันดับ 3 การนำเสนอแนวคิดนวัตกรรมการเกษตร",
  "21–22 Aug 2025": "21–22 ส.ค. 2025",
  "Our team placed third runner-up in the agricultural innovation pitch for upper-secondary and vocational students.": "ทีมของเราได้รับรางวัลรองชนะเลิศอันดับ 3 ในการแข่งขันนำเสนอแนวคิดนวัตกรรมการเกษตร ระดับมัธยมศึกษาตอนปลายและประกาศนียบัตรวิชาชีพ",
  "29 Nov 2025": "29 พ.ย. 2025",
  "Discussing BioForm at Samsung Solve for Tomorrow": "พูดคุยเรื่อง BioForm ที่งาน Samsung Solve for Tomorrow",
  "BioForm team members discussing the project at the event": "สมาชิกทีม BioForm พูดคุยเกี่ยวกับโครงงานในงาน",
  "Samsung workshop discussion": "การพูดคุยในเวิร์กช็อป Samsung",
  "The team in a workshop group discussion": "ทีมร่วมพูดคุยเป็นกลุ่มในเวิร์กช็อป",
  "I used readings from a rice paddy moisture tester as the reference for checking the model's predictions.": "ผมใช้ค่าที่อ่านได้จากเครื่องวัดความชื้นข้าวเปลือกเป็นค่าอ้างอิงเพื่อตรวจสอบผลทำนายของแบบจำลอง",
  "The camp gave me a chance to work through engineering activities with students from other countries. The visit to JAMSTEC also showed me what research looked like outside a school lab.": "ในค่ายนี้ผมมีโอกาสทำกิจกรรมด้านวิศวกรรมร่วมกับนักเรียนจากหลายประเทศ ส่วนการเยี่ยมชมหน่วยงานวิจัย JAMSTEC ช่วยให้ผมได้เห็นว่าการทำงานในหน่วยงานวิจัยนอกห้องปฏิบัติการของโรงเรียนเป็นอย่างไร",
  "The two sides of the project had to work together. The app recorded each exercise attempt, and the portal let clinicians check the session history and follow up between visits.": "แอปและเว็บไซต์ต้องทำงานร่วมกัน แอปจะบันทึกข้อมูลทุกครั้งที่ผู้ใช้ทำแบบฝึกสายตา ส่วนเว็บไซต์ช่วยให้ผู้เชี่ยวชาญย้อนดูประวัติการฝึกแต่ละครั้งและติดตามผลได้ในช่วงระหว่างการนัดหมาย",
  "The visits put the business classes in context. At Surrey, I could connect what we covered about entrepreneurship to how organizations work in practice.": "การไปดูงานช่วยให้ผมเห็นภาพของสิ่งที่เรียนในชั้นธุรกิจ ที่ Surrey ผมได้เชื่อมโยงบทเรียนด้านผู้ประกอบการเข้ากับการทำงานจริงขององค์กร",
  "The proposal explained how we would compare color features from rice paddy photos with readings from a moisture tester.": "ข้อเสนอโครงงานอธิบายวิธีเปรียบเทียบข้อมูลสีจากภาพข้าวเปลือกกับค่าที่อ่านได้จากเครื่องวัดความชื้น",
  "In the oral presentation, we walked through the model from the measurements it used to the way we checked its predictions against lab results.": "ในการนำเสนอแบบปากเปล่า เราอธิบายตั้งแต่ข้อมูลที่ใช้ในแบบจำลองไปจนถึงวิธีตรวจสอบค่าทำนายกับผลการวัดในห้องปฏิบัติการ",
  "Our pitch covered how a patient could practice eye exercises at home and how a clinician could use the session history to follow up.": "เรานำเสนอว่าผู้ป่วยจะฝึกบริหารสายตาที่บ้านได้อย่างไร และผู้ดูแลจะใช้ประวัติการฝึกเพื่อติดตามผลได้อย่างไร",
  "We compared planting mixes across four slope bands to see which combinations could capture the most carbon over 20 years.": "เราเปรียบเทียบชุดพืชในพื้นที่ความลาดชันสี่ช่วง เพื่อดูว่าชุดใดมีแนวโน้มกักเก็บคาร์บอนได้มากที่สุดในช่วง 20 ปี",
  "We showed how the app estimates moisture from a photo and how we checked the model's estimates against readings from a rice paddy moisture tester.": "เราแสดงให้เห็นว่าแอปประเมินความชื้นจากภาพถ่ายอย่างไร และตรวจสอบผลของแบบจำลองด้วยค่าที่อ่านได้จากเครื่องวัดความชื้นข้าวเปลือกอย่างไร",
  "The project brought camera-based gaze tracking together with guided exercises and a portal for reviewing progress.": "โครงงานรวมการติดตามสายตาผ่านกล้อง แบบฝึกที่มีคำแนะนำ และพอร์ทัลสำหรับตรวจสอบความคืบหน้า",
  "We pitched a way to use cellulose from leftover sugarcane bagasse to make PLA filament for 3D printing. The idea gave an agricultural by-product a specific use.": "เราเสนอวิธีนำเซลลูโลสจากชานอ้อยเหลือทิ้งมาทำเป็นเส้น PLA สำหรับการพิมพ์สามมิติ เพื่อใช้ประโยชน์จากวัสดุเหลือทางการเกษตร",
  "We presented MoistureMate as an applied mathematics project, with the regression model linking image color to the measured moisture values.": "เรานำเสนอ MoistureMate ในฐานะโครงงานคณิตศาสตร์ประยุกต์ โดยใช้แบบจำลองถดถอยเชื่อมโยงสีในภาพกับค่าความชื้นที่วัดได้",
  "VisionAlign combined a mobile app for eye exercises with a clinician portal that made the exercise history available for follow-up.": "VisionAlign รวมแอปมือถือสำหรับฝึกบริหารสายตากับพอร์ทัลที่ให้ผู้ดูแลเปิดดูประวัติการฝึกเพื่อติดตามผลได้",
  "The presentation connected the lab measurements to the app, from taking a photo of the rice to estimating its moisture.": "การนำเสนอเชื่อมผลการวัดในห้องปฏิบัติการเข้ากับแอป ตั้งแต่การถ่ายภาพข้าวจนถึงการประมาณค่าความชื้น",
  "In the online presentation, we walked through the data collection and demonstrated how the app turns a rice photo into a moisture reading.": "ในการนำเสนอออนไลน์ เราอธิบายการเก็บข้อมูลและสาธิตว่าแอปใช้ภาพถ่ายข้าวเพื่อประมาณค่าความชื้นอย่างไร",
  "At the booth, visitors could see the phone app and clinician dashboard side by side. That made it easier to show where the exercise data went after each attempt.": "ที่บูธ ผู้เข้าชมได้เห็นแอปมือถือและแดชบอร์ดผู้ดูแลพร้อมกัน ทำให้เราอธิบายได้ง่ายขึ้นว่าข้อมูลการฝึกแต่ละครั้งถูกส่งไปที่ไหน",
  "This pitch focused on how VisionAlign could fit into care outside the clinic, with exercises at home and a portal for follow-up.": "การนำเสนอครั้งนี้เน้นว่า VisionAlign จะช่วยดูแลผู้ป่วยนอกคลินิกได้อย่างไร ผ่านแบบฝึกที่บ้านและพอร์ทัลติดตามผล",
  "The paper describes how we extracted color features from rice paddy photos and compared the model’s estimates with readings from a moisture tester.": "บทความอธิบายวิธีดึงข้อมูลสีจากภาพข้าวเปลือกและเปรียบเทียบผลทำนายกับค่าที่อ่านได้จากเครื่องวัดความชื้น",
  "What stands out to me about the mystery-box format is having to agree on what to build before every detail is clear. A small idea the whole team can test and explain is a good place to start.": "สิ่งที่ผมชอบในโจทย์แบบ Mystery Box คือทีมต้องตกลงกันว่าจะทำอะไรทั้งที่ยังไม่รู้รายละเอียดครบ การเริ่มจากไอเดียเล็ก ๆ ที่ทุกคนช่วยกันทดสอบและอธิบายได้เป็นจุดเริ่มต้นที่ดี",
  "At the poster session, I explained the setup for photographing rice samples and how we used their measured moisture to evaluate the model.": "ในช่วงนำเสนอโปสเตอร์ ผมอธิบายการจัดชุดถ่ายภาพตัวอย่างข้าวและวิธีใช้ค่าความชื้นที่วัดได้เพื่อตรวจสอบแบบจำลอง",
  "We built BioForm around food scraps from our school. Black soldier fly larvae processed the scraps, and sensors helped us monitor the bin. I also took part in workshops on design thinking and entrepreneurship.": "เราพัฒนา BioForm โดยเริ่มจากเศษอาหารในโรงเรียน ใช้ตัวอ่อนแมลงวันลายจัดการเศษอาหาร และใช้เซนเซอร์ช่วยติดตามสภาพในถัง ผมยังได้เข้าร่วมเวิร์กช็อปการคิดเชิงออกแบบและการเป็นผู้ประกอบการ",
  "The two projects used computer vision in different ways. VisionAlign tracked gaze during exercises, while MoistureMate used photos to estimate the moisture in rice.": "สองโครงงานนี้ใช้คอมพิวเตอร์วิทัศน์คนละแบบ VisionAlign ใช้ติดตามสายตาระหว่างฝึก ส่วน MoistureMate ใช้ภาพถ่ายเพื่อประมาณค่าความชื้นในข้าว",
  'I won the AI Mystery Box Hackathon at KMITL.': 'ผมชนะการแข่งขัน AI Mystery Box Hackathon ที่ สจล.',
  'BioForm placed in the Top 20.': 'BioForm เข้ารอบ 20 ทีมสุดท้าย',
  'VisionAlign earned gold in Health and Medicine, and MoistureMate earned gold in Agriculture.': 'VisionAlign ได้เหรียญทองสาขาสุขภาพและการแพทย์ ส่วน MoistureMate ได้เหรียญทองสาขาเกษตร',
  Experience: 'ประสบการณ์',
  'Mar — May 2025': 'มี.ค. — พ.ค. 2025',
  'NSTDA Summer Research Experience Program · Mar — May 2025': 'โครงการฝึกทักษะวิจัยภาคฤดูร้อน สวทช. · มี.ค. — พ.ค. 2025',
  'I’m working on human detection, tracking, and recognition for a humanoid greeter and booth guide.': 'ผมกำลังพัฒนาระบบตรวจจับ ติดตาม และจดจำบุคคลสำหรับหุ่นยนต์ต้อนรับและแนะนำบูธ',
  'I tested ways to detect on-screen text and classify TV programs from broadcast frames.': 'ผมทดลองวิธีตรวจจับข้อความบนหน้าจอและจำแนกประเภทรายการโทรทัศน์จากภาพออกอากาศ',
  School: 'มัธยมศึกษา',
  'Engineering camp': 'ค่ายวิศวกรรม', 'Mar 2025': 'มี.ค. 2025',
  'App development': 'การพัฒนาแอป',
  Competitions: 'การแข่งขัน',
  Conference: 'การประชุมวิชาการ',
  Volunteer: 'จิตอาสา',
  University: 'มหาวิทยาลัย',
  'School, research, and the projects that took me from Phetchaburi to Chulalongkorn.': 'จากเพชรบุรีถึงจุฬาลงกรณ์มหาวิทยาลัย ผ่านการเรียน งานวิจัย และโครงงานที่ผมได้ลงมือทำ',
  'THE JOURNEY SO FAR': 'เส้นทางที่ผ่านมา', 'A few chapters along the way.': 'เรื่องราวระหว่างทาง',
  'School, research, and the places': 'ทั้งการเรียน การทำวิจัย', 'they’ve taken me.': 'และสถานที่ที่ได้ไป',
  'Jump to a year': 'ข้ามไปยังปี', All: 'ทั้งหมด', 'Photos & documents': 'ภาพและเอกสาร',
  RECOGNITION: 'รางวัล', 'Some proud moments.': 'รางวัลและการแข่งขัน', 'More awards & competitions': 'ดูรางวัลและการแข่งขันเพิ่มเติม',
  'At a glance': 'สรุปรางวัล', 'Gold medals': 'เหรียญทอง', 'Silver medals': 'เหรียญเงิน', 'Bronze medals': 'เหรียญทองแดง',
  'Honorable mentions & consolation': 'รางวัลชมเชย', 'Activities & presentations': 'กิจกรรมและการนำเสนอผลงาน',
  'Gold-medal-level honorable mention is counted as an honorable mention. The silver medal was awarded in a qualifying round.': 'รางวัลชมเชยระดับเหรียญทองนับเป็นรางวัลชมเชย ส่วนเหรียญเงินได้รับในรอบคัดเลือก',
  'WHAT I WORK WITH': 'เครื่องมือและทักษะ', 'Technical Skills': 'ทักษะทางเทคนิค', 'Technical Expertise': 'ความเชี่ยวชาญทางเทคนิค', 'Research & Development': 'การวิจัยและพัฒนา', 'AI & Research': 'AI และงานวิจัย', 'AI & Data': 'AI และข้อมูล', Engineering: 'วิศวกรรม', 'Programming & Development': 'การเขียนโปรแกรมและพัฒนา', 'Tools & Languages': 'เครื่องมือและภาษา', 'Tools & Spoken Languages': 'เครื่องมือและภาษาที่ใช้สื่อสาร',
  'Bangkok, Thailand': 'กรุงเทพฯ ประเทศไทย', 'Back to top': 'กลับขึ้นด้านบน',
  'View NRCT gold certificate (PDF)': 'ดูเกียรติบัตรเหรียญทองจาก วช. (PDF)',
  'Read camera-ready paper (PDF)': 'อ่านบทความวิจัยฉบับเต็ม (PDF)',
  'VisionAlign certificate': 'เกียรติบัตร VisionAlign', 'MoistureMate certificate': 'เกียรติบัตร MoistureMate',
  'Computer Vision · HealthTech': 'คอมพิวเตอร์วิทัศน์ · เทคโนโลยีสุขภาพ',
  'Innovation · HealthTech': 'นวัตกรรม · เทคโนโลยีสุขภาพ',
  'Research · AgriTech AI': 'งานวิจัย · AI เพื่อการเกษตร',
  'Research · AgriTech': 'งานวิจัย · เทคโนโลยีการเกษตร',
  'A strabismus screening and interactive vision therapy app with gaze estimation and a Firebase clinician portal.': 'แอปคัดกรองภาวะตาเหล่และฝึกการมองเห็นแบบโต้ตอบ พร้อมระบบประเมินทิศทางการมองและพอร์ทัล Firebase สำหรับผู้เชี่ยวชาญ',
  'Multimodal AI · NECTEC': 'AI หลายรูปแบบ · เนคเทค', 'Rapid Prototyping': 'การทำต้นแบบอย่างรวดเร็ว',
  'TV Program Classification at NECTEC': 'การจำแนกประเภทรายการโทรทัศน์ที่เนคเทค',
  'Learning app concept': 'แนวคิดแอปเพื่อการเรียนรู้',
  Origin: 'จุดเริ่มต้น', Research: 'งานวิจัย', International: 'ต่างประเทศ', 'Flagship Build': 'โปรเจกต์หลัก',
  Internship: 'ฝึกงาน', Awards: 'รางวัล', Graduation: 'จบมัธยม', Exchange: 'แลกเปลี่ยน', 'Next Chapter': 'เข้ามหาวิทยาลัย',
};

Object.assign(labels, {
  "Extracurricular activity": "กิจกรรมนอกหลักสูตร",
  "Learning": "การเรียนรู้",
  "Projects": "โครงงาน",
  "Certificate": "เกียรติบัตร",
  "Certificate for this activity": "เกียรติบัตรกิจกรรมนี้",
  "Aug 2023": "ส.ค. 2023",
  "Dec 2023": "ธ.ค. 2023",
  "Jan 2024": "ม.ค. 2024",
  "27–28 Jan 2024": "27–28 ม.ค. 2024",
  "26–28 Apr 2024": "26–28 เม.ย. 2024",
  "1–3 May 2024": "1–3 พ.ค. 2024",
  "15 May 2024": "15 พ.ค. 2024",
  "May–Sep 2024": "พ.ค.–ก.ย. 2024",
  "12–15 Jun 2024": "12–15 มิ.ย. 2024",
  "2–3 Aug 2024": "2–3 ส.ค. 2024",
  "3–4 Aug 2024": "3–4 ส.ค. 2024",
  "10 Mar 2025": "10 มี.ค. 2025",
  "14 Mar 2025": "14 มี.ค. 2025",
  "Jul 2025": "ก.ค. 2025",
  "30 Aug 2025": "30 ส.ค. 2025",
  "31 Aug 2025": "31 ส.ค. 2025",
  "School open house": "งานเปิดบ้านวิชาการโรงเรียน",
  "I helped organize the PCSHS Phetchaburi academic open house.": "ผมช่วยจัดงานเปิดบ้านวิชาการของโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี",
  "Arduino tractor-control competition": "การแข่งขันควบคุมรถแทรกเตอร์ด้วย Arduino",
  "I participated in an Arduino-controlled tractor simulation competition at Kasetsart University Kamphaeng Saen.": "ผมเข้าร่วมแข่งขันควบคุมรถแทรกเตอร์จำลองด้วย Arduino ที่มหาวิทยาลัยเกษตรศาสตร์ กำแพงแสน",
  "Chemistry entrance-exam tutoring": "ติวเคมีเตรียมสอบเข้ามัธยมปลาย",
  "I helped run chemistry preparation activities for students applying to upper secondary school.": "ผมช่วยจัดกิจกรรมเตรียมความพร้อมด้านวิชาเคมีให้กับน้อง ๆ ที่กำลังเตรียมตัวสอบเข้าเรียนต่อในระดับมัธยมศึกษาตอนปลาย",
  "Science academic competition": "การแข่งขันอัจฉริยภาพทางวิทยาศาสตร์",
  "I received a gold medal and first runner-up in the upper-secondary science competition at the Phetchaburi student arts and crafts event.": "ผมได้รับเหรียญทองและรางวัลรองชนะเลิศอันดับ 1 ในการแข่งขันอัจฉริยภาพทางวิทยาศาสตร์ระดับมัธยมปลาย งานศิลปหัตถกรรมนักเรียนระดับเขตพื้นที่เพชรบุรี",
  "NARIT Astronomical Society online camp": "ค่ายดาราศาสตร์ออนไลน์ NARIT",
  "I completed the online astronomy camp for school astronomy clubs organized by NARIT.": "ผมเข้าร่วมค่ายดาราศาสตร์ออนไลน์สำหรับชุมนุมดาราศาสตร์ในโรงเรียน จัดโดยสถาบันวิจัยดาราศาสตร์แห่งชาติ",
  "Game Academy at Chiang Mai University": "Game Academy มหาวิทยาลัยเชียงใหม่",
  "I joined a game-development workshop using Unreal Engine 5 at Chiang Mai University.": "ผมเข้าร่วมเวิร์กช็อปด้านการพัฒนาเกมที่มหาวิทยาลัยเชียงใหม่ โดยได้เรียนรู้การใช้ Unreal Engine 5 เป็นเครื่องมือในการพัฒนาเกม",
  "DO CODE DRONE CAMP": "DO CODE DRONE CAMP",
  "I joined NSTDA’s hands-on drone coding camp for secondary-school students.": "ผมเข้าค่ายฝึกเขียนโปรแกรมโดรนของ สวทช. สำหรับนักเรียนมัธยม",
  "GISTDA Space Camp 2024": "Space Camp 2024 ของ GISTDA",
  "I participated in the eighth Space Camp, “Space Innovator Camp,” organized by GISTDA.": "ผมเข้าร่วมค่าย Space Camp รุ่นที่ 8 ภายใต้ชื่อ “Space Innovator Camp” จัดโดยสำนักงานพัฒนาเทคโนโลยีอวกาศและภูมิสารสนเทศ (GISTDA)",
  "Young Innovators Development Program": "โครงการพัฒนานักคิดนักประดิษฐ์",
  "I joined Arkki International’s young innovator activities for PCSHS students.": "ผมร่วมกิจกรรมพัฒนานักนวัตกรรุ่นเยาว์ของ Arkki International สำหรับนักเรียน จภ.",
  "NARIT astronomy camp in Songkhla": "ค่ายดาราศาสตร์ NARIT ที่สงขลา",
  "I attended NARIT’s in-person astronomy camp for school astronomy clubs in Songkhla.": "ผมเข้าร่วมค่ายดาราศาสตร์สำหรับชุมนุมดาราศาสตร์ในโรงเรียน จัดโดย NARIT ที่จังหวัดสงขลา",
  "micro:bit fall-alert competition": "การแข่งขัน micro:bit ระบบแจ้งเตือนการหกล้ม",
  "Our project, a fall-alert device for older adults at home, advanced in KMITL’s micro:bit competition.": "โครงงานเครื่องแจ้งเตือนการหกล้มสำหรับผู้สูงอายุในบ้านของทีมผมผ่านเข้ารอบการแข่งขัน micro:bit ของ สจล.",
  "Microcontroller fundamentals workshop": "อบรมพื้นฐานไมโครคอนโทรลเลอร์",
  "I attended a workshop on microcontroller fundamentals and applications at PCSHS Phetchaburi.": "ผมเข้าร่วมอบรมพื้นฐานและการประยุกต์ใช้ไมโครคอนโทรลเลอร์ที่โรงเรียน",
  "SUT ASTRO Coding Challenge": "SUT ASTRO Coding Challenge",
  "I completed an online coding activity introducing computational astrophysics.": "ผมเข้าร่วมกิจกรรมเขียนโปรแกรมออนไลน์เพื่อเรียนรู้พื้นฐานดาราศาสตร์เชิงคำนวณ",
  "Water-quality monitoring prototype": "ต้นแบบระบบติดตามคุณภาพน้ำ",
  "I developed a water-quality monitoring and alert system using pH and TDS sensors; it was recognized for its application at the PCSHS young innovators forum.": "ผมพัฒนาระบบตรวจสอบและแจ้งเตือนคุณภาพน้ำด้วยเซนเซอร์ pH และ TDS ซึ่งได้รับการยกย่องด้านการประยุกต์ใช้งานในเวทีนักคิดนักประดิษฐ์",
  "Carbon Literacy Project": "โครงการ Carbon Literacy",
  "I earned Carbon Literate status through the Carbon Literacy Project with Pagoda Projects and Manchester Metropolitan University.": "ผมได้รับสถานะ Carbon Literate จากโครงการ Carbon Literacy ของ Pagoda Projects และ Manchester Metropolitan University",
  "Thailand Cyber Talent 2025": "Thailand Cyber Talent 2025",
  "I participated in Thailand Cyber Talent 2025 as a member of team happycat12.": "ผมเข้าร่วม Thailand Cyber Talent 2025 ในทีม happycat12",
  "Hack Hed Dee hackathon": "แฮกกาธอน Hack Hed Dee",
  "I joined a KMUTT hackathon focused on innovation and technology to support disability organizations.": "ผมเข้าร่วมแฮกกาธอนของ มจธ. เพื่อสร้างแนวคิดนวัตกรรมและเทคโนโลยีสนับสนุนองค์กรสำหรับคนพิการ"
});

Object.assign(labels, {
  "Meteor-impact mini research project": "โครงงานศึกษาการตกของอุกกาบาต",
  "Our team studied simulated meteor impacts by comparing crater dimensions in sand across different objects, drop heights, and impact angles.": "ทีมผมจำลองการตกของอุกกาบาตและเปรียบเทียบขนาดหลุมในทราย โดยเปลี่ยนวัตถุ ความสูง และมุมตกกระทบ",
  "The study appeared in the 2023 SINOS Mini Projects Journal at PCSHS Phetchaburi.": "โครงงานนี้เผยแพร่ใน SINOS Mini Projects Journal ปี 2023 ของโรงเรียน",
  "Our team developed a water-monitoring and alert prototype using pH and TDS sensors for the school dormitory.": "ทีมผมพัฒนาต้นแบบระบบตรวจวัดและแจ้งเตือนคุณภาพน้ำสำหรับหอพักโรงเรียนด้วยเซนเซอร์ pH และ TDS",
  "We designed a faucet attachment, built a circuit with an ESP32, and revised the prototype after testing its fit and leaks.": "เราออกแบบชิ้นส่วนต่อกับก๊อกน้ำ สร้างวงจรด้วย ESP32 และปรับต้นแบบหลังทดสอบขนาดและการรั่วซึม"
});

Object.assign(labels, {
  "Game Academy at Chiang Mai University": "Game Academy มหาวิทยาลัยเชียงใหม่",
  "Fall-alert project team": "ทีมโครงงานเครื่องแจ้งเตือนการหกล้ม",
  "Nov 2025": "พ.ย. 2025",
  "Sharing math project experience": "แบ่งปันประสบการณ์ทำโครงงานคณิตศาสตร์",
  "I spoke with younger students at PCSHS Phetchaburi about developing mathematics projects.": "ผมได้พูดคุยกับรุ่นน้องที่โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี และเล่าประสบการณ์การพัฒนาโครงงานคณิตศาสตร์",
  "Speaking to students about mathematics projects": "พูดคุยกับนักเรียนเกี่ยวกับโครงงานคณิตศาสตร์",
  "Math project talk": "บรรยายเรื่องโครงงานคณิตศาสตร์"
});

Object.assign(labels, {
  "Sep 2026 — Present": "ก.ย. 2026 — ปัจจุบัน",
  "Computer vision at True Innovation Center": "งานคอมพิวเตอร์วิทัศน์ที่ True Innovation Center",
  "I work on human detection, tracking, and recognition for a humanoid robot that greets visitors and guides them to booths.": "ผมทำงานด้านการตรวจจับ ติดตาม และจดจำบุคคลสำหรับหุ่นยนต์ฮิวแมนนอยด์ที่ต้อนรับผู้เข้าชมและแนะนำบูธ",
  "The work is part of True Alpha Co-Build and connects the vision module with the robot’s wider interaction system.": "งานนี้เป็นส่วนหนึ่งของ True Alpha Co-Build โดยเชื่อมโมดูลวิชันเข้ากับระบบโต้ตอบของหุ่นยนต์"
});

Object.assign(labels, {"I earned Carbon Literate status through the Carbon Literacy Project via Pagoda Projects.": "ผมได้รับการรับรองด้านความรู้ความเข้าใจเรื่องคาร์บอน (Carbon Literate) จากโครงการ Carbon Literacy Project ผ่าน Pagoda Projects"});

Object.assign(labels, {
  'May 2023': 'พ.ค. 2023',
  'Mar 2024 — Feb 2026': 'มี.ค. 2024 — ก.พ. 2026',
  'Dec 2024 — Jan 2026': 'ธ.ค. 2024 — ม.ค. 2026',
  'Mar 2025': 'มี.ค. 2025',
  'Mar 2026': 'มี.ค. 2026',
  'Apr — May 2026': 'เม.ย. — พ.ค. 2026',
  'Aug 2026 — 2030': 'ส.ค. 2026 — 2030',
  '2 Aug 2025': '2 ส.ค. 2025',
  'PCSHS astronomy team at the school open house': 'ทีมดาราศาสตร์ จภ. เพชรบุรี ในงานเปิดบ้านวิชาการ',
  'Astronomy team at the school open house': 'ทีมดาราศาสตร์ในงานเปิดบ้านวิชาการ',
  'Students at the tractor-control competition': 'นักเรียนในการแข่งขันควบคุมรถแทรกเตอร์',
  'Tractor competition team': 'ทีมแข่งขันควบคุมรถแทรกเตอร์',
  'Student operating a controller during the drone camp': 'นักเรียนใช้เครื่องควบคุมในค่ายโดรน',
  'Drone camp activity': 'กิจกรรมค่ายโดรน',
  'Students working at computers during Space Camp': 'นักเรียนทำกิจกรรมที่คอมพิวเตอร์ใน Space Camp',
  'Space Camp activity': 'กิจกรรม Space Camp',
  'Students and an instructor examining a telescope at astronomy camp': 'นักเรียนและผู้สอนศึกษากล้องโทรทรรศน์ในค่ายดาราศาสตร์',
  'Astronomy camp telescope activity': 'กิจกรรมกล้องโทรทรรศน์ในค่ายดาราศาสตร์',
  'Student volunteers at Ban Tha Lao School': 'นักเรียนอาสาที่โรงเรียนบ้านท่าลาว',
  'Volunteer camp group at Ban Tha Lao School': 'ภาพหมู่ค่ายอาสาที่โรงเรียนบ้านท่าลาว',
  'Team receiving their second runner-up award': 'ทีมรับรางวัลรองชนะเลิศอันดับ 2',
  'Mega Food competition award': 'รางวัลการแข่งขันเมกะฟู้ดส์',
  'Poster describing the water-quality prototype': 'โปสเตอร์อธิบายต้นแบบระบบตรวจสอบคุณภาพน้ำ',
  'Water-quality prototype poster': 'โปสเตอร์ต้นแบบระบบตรวจสอบคุณภาพน้ำ',
});

const projectThai = {
  'strabismus-platform': [
    'แอปมือถือที่ใช้ AI ประเมินทิศทางสายตาเพื่อช่วยคัดกรองภาวะตาเขและฝึกการมองเห็น พร้อมเว็บสำหรับบุคลากรทางการแพทย์',
    'ผมทำแอป Flutter ที่ประเมินทิศทางสายตาสำหรับการคัดกรองและแบบฝึก รวมถึงเว็บบน Firebase ให้บุคลากรทางการแพทย์ติดตามความคืบหน้า',
    'VisionAlign ได้รับเหรียญทองสาขาสุขภาพและการแพทย์จาก Thailand I-New Gen Award 2026',
  ],
  'rice-moisture-ieee': [
    'การประเมินความชื้นข้าวเปลือกจากภาพถ่ายโดยเทียบกับค่าที่อ่านได้จากเครื่องวัดความชื้น ตีพิมพ์ใน IEEE ISAI-NLP 2025',
    'ผมประเมินความชื้นจากสีของข้าวเปลือกในภาพ แล้วเทียบผลกับค่าที่อ่านได้จากเครื่องวัดความชื้นข้าวเปลือก งานวิจัยนี้ยังต่อยอดเป็นแอป Flutter',
    'บทความใช้ข้าวเปลือก 296 ตัวอย่าง และตัวแปรสี 38 ตัว แบ่งข้อมูลฝึก 85% และทดสอบ 15% ผลทดสอบคือ R² = 0.840, RMSE = 2.270, MAE = 1.703 และ MAPE = 9.75%',
    'ตัวเลขนี้เป็นผลของแบบจำลองในบทความภายใต้สภาพถ่ายภาพที่ควบคุมไว้ ความแม่นยำของแอปยังต้องประเมินแยกกัน บทความระบุด้วยว่าตัวแปรบางตัวสัมพันธ์กันสูงและควรทดสอบในสภาพแวดล้อมที่หลากหลายขึ้น',
  ],
  'more-innovations': [
    'แอป Flutter สำหรับสร้างแฟลชการ์ดด้วย AI และทบทวนแบบเว้นระยะ',
    'ผมศึกษาวิธีสร้างแฟลชการ์ดจากหัวข้อหรือสื่อการเรียน และจัดรอบทบทวนตามคำตอบของผู้เรียน',
  ],
};

const journeyThai = [
  [
    "เริ่มเรียนที่ จภ. เพชรบุรี",
    "โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี",
    "ผมเข้าเรียนในโรงเรียนประจำสายวิทยาศาสตร์เมื่อเดือนพฤษภาคม 2023 การเรียนคณิตศาสตร์และการเขียนโปรแกรมที่นี่เป็นพื้นฐานให้ผมเริ่มทำโครงงานวิจัยของตัวเอง"
  ],
  [
    "MoistureMate",
    "งานวิจัยความชื้นข้าวเปลือกและแอป Flutter",
    "ผมทดสอบว่าสีของข้าวเปลือกในภาพถ่ายใช้ทำนายค่าที่อ่านได้จากเครื่องวัดความชื้นหรือไม่ งานนี้ต่อยอดเป็นบทความ iSAI-NLP 2025 และแอป Flutter ที่แยกข้าวเปลือกออกจากพื้นหลังของภาพ"
  ],
  [
    "KOSEN Global Camp",
    "วิทยาลัยเทคโนโลยีแห่งชาติอิบารากิ ประเทศญี่ปุ่น",
    "ผมเป็นตัวแทนโรงเรียนเข้าร่วมเวิร์กช็อปด้านวิศวกรรมและความยั่งยืนที่อิบารากิ และเยี่ยมชมหน่วยงานวิจัยทางทะเลและโลกของญี่ปุ่น (JAMSTEC)"
  ],
  [
    "VisionAlign",
    "การติดตามสายตาและติดตามผลการฝึก",
    "ผมพัฒนาแอปติดตามสายตาระหว่างทำแบบฝึกและเว็บที่ใช้ Firebase เพื่อให้ผู้เชี่ยวชาญดูผลการฝึกแต่ละครั้ง ติดตามความคืบหน้า และส่งข้อความได้"
  ],
  [
    "ฝึกงานวิจัยที่เนคเทค",
    "ห้องปฏิบัติการวิจัยการประมวลผลและเข้าใจภาพ",
    "ผมเปรียบเทียบวิธีค้นหาข้อความบนจอและจำแนกรายการโทรทัศน์จากภาพออกอากาศ โดยทดสอบเครื่องมือ OCR กับภาพที่มีป้ายกำกับและเปรียบเทียบแบบจำลองจากข้อความและภาพ"
  ],
  [
    "นำโครงงานไปแข่งขัน",
    "Indonesia Inventors Day, Taiwan Innotech Expo และ สจล.",
    "VisionAlign ได้เหรียญทองจาก Indonesia Inventors Day และเหรียญทองแดงจาก Taiwan Innotech Expo ส่วน MoistureMate ได้เหรียญทองจาก WYIIA ผมยังชนะการแข่งขัน AI Mystery Box Hackathon ที่ สจล."
  ],
  [
    "จบมัธยมปลาย",
    "โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี",
    "ผมจบมัธยมปลายจาก จภ. เพชรบุรี ด้วย GPAX 3.99 / 4.00"
  ],
  [
    "ODOS Summer Camp ที่ Surrey",
    "Surrey Business School, University of Surrey",
    "ผมได้รับทุนเต็มจำนวนไปเรียนเรื่องการเป็นผู้ประกอบการและธุรกิจระหว่างประเทศที่สหราชอาณาจักร รวมถึงเยี่ยมชม Google ในลอนดอนและศูนย์จัดการสินค้าของ Amazon"
  ],
  [
    "วิศวกรรมคอมพิวเตอร์ที่จุฬาฯ",
    "วิศวกรรมคอมพิวเตอร์และเทคโนโลยีดิจิทัล",
    "ผมเริ่มเรียนหลักสูตร CEDT ในเดือนสิงหาคม 2026 และยังทำงานด้านคอมพิวเตอร์วิทัศน์ควบคู่กับการเรียนรู้วิธีพัฒนาต้นแบบงานวิจัยเป็นแอปพลิเคชัน"
  ]
];

const awardsThai = [
  '2 เหรียญทอง · Thailand I-New Gen Award 2026', 'เหรียญทอง · World Youth Invention & Innovation Award 2025',
  'เหรียญทอง · Indonesia Inventors Day 2025', 'เหรียญทองและรองชนะเลิศอันดับ 2 · งานประชุมวิชาการ จภ. ครั้งที่ 5 ปี 2025',
  'รางวัลชมเชยระดับเหรียญทอง · การประกวดโครงงานนวัตกรรม AI', 'เหรียญทองและรองชนะเลิศอันดับ 1 · การแข่งขันอัจฉริยภาพทางวิทยาศาสตร์',
  'ชนะเลิศ · AI Mystery Box Hackathon', 'เหรียญทองแดง · Taiwan Innotech Expo 2025',
  '20 ทีมสุดท้าย · Samsung Solve for Tomorrow 2025', 'อันดับ 31 จากกว่า 500 ทีม · Thailand Cyber Top Talent 2025',
  'รองชนะเลิศอันดับ 1 · BGU–PCSHS Phetchaburi Projects Fair ครั้งที่ 14',
  'รางวัลชมเชย · CEDT Innovation Summit 2025 Hackathon',
  'รางวัลชมเชย · Mathematical Modeling Challenge 2025',
  'เหรียญเงินรอบคัดเลือกและการรับรองมาตรฐาน CEIN · CHANGE Innovation Awards 2025',
  'รองชนะเลิศอันดับ 3 · KMITL Future Innovator 2025',
  'อันดับ 3 · สัปดาห์วิทยาศาสตร์ มหาวิทยาลัยศิลปากร',
  'รองชนะเลิศอันดับ 1 · Future Invention of Next Gen Entrepreneur (FINE 2025)',
  'ผ่านการพิจารณาข้อเสนอโครงงานภาคตะวันตก · YSC 2025',
  'นำเสนองานวิจัย · iSAI-NLP 2025',
  'นำเสนอโปสเตอร์ · งานมหกรรมวิทยาศาสตร์นักเรียนไทย–ญี่ปุ่น 2025',
  'ผ่านเข้ารอบ · การแข่งขัน micro:bit ระบบแจ้งเตือนการหกล้ม',
  'รองชนะเลิศอันดับ 2 · การแข่งขันเมกะฟู้ดส์ 2024',
];

const englishRecognitionTitles = new Set([
  'KMITL Future Innovator 2025',
  'Indonesia Inventors Day 2025',
  'The 5th PCSHS Science Symposium 2025',
  '20th International Joint Symposium on Artificial Intelligence and Natural Language Processing (iSAI-NLP 2025)',
  'World Youth Invention & Innovation Award 2025',
  'Thailand–Japan Student Science Fair 2025',
  'Thailand I-New Gen Award 2026',
  'The 14th BGU–PCSHS Phetchaburi Projects Fair',
  'CEDT Innovation Summit 2025 Hackathon',
  'CHANGE Innovation Awards 2025',
  'Taiwan Innotech Expo 2025',
  'Future Invention of Next Gen Entrepreneur (FINE 2025)',
]);

const shortRecognitionTranslations = new Map([
  ['Silpakorn University Science Week', 'งานสัปดาห์วิทยาศาสตร์ มหาวิทยาลัยศิลปากร'],
  ['The Artificial Intelligence Innovation Project Competition', 'การประกวดโครงงานนวัตกรรมปัญญาประดิษฐ์'],
]);

export function createLanguageUpdater(data) {
  const dictionary = new Map(Object.entries(labels));
  const add = (source, translation) => { if (source && translation) dictionary.set(source, translation); };
  data.projects.forEach(project => {
    const [description, contribution, outcome, note] = projectThai[project.id] || [];
    add(project.description, description);
    add(project.contribution, contribution);
    add(project.research?.text || project.outcome, outcome);
    add(project.research?.note, note);
    const title = project.displayName || project.title;
    add('View project: ' + title, 'ดูโปรเจกต์ ' + title);
    if (project.year) add(project.category + ' · ' + project.year, (labels[project.category] || project.category) + ' · ' + project.year);
  });
  for (const event of data.journeyEvents || []) {
    const combined = event.period + ' · ' + event.category;
    add(combined, labels[combined] || (labels[event.period] || event.period) + ' · ' + (labels[event.category] || event.category));
  }
  data.journey.forEach((entry, index) => {
    const [title, organization, summary] = journeyThai[index];
    add(entry.title, title);
    add(entry.org, organization);
    add(entry.summary, summary);
    add(entry.period + ' · ' + entry.category, (labels[entry.period] || entry.period) + ' · ' + (labels[entry.category] || entry.category));
  });
  data.awards.forEach((award, index) => add(award.title, awardsThai[index]));

  const copy = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement?.closest('[translate="no"]')) continue;
    const en = node.nodeValue.trim();
    const isRecognitionTitle = node.parentElement?.matches('.recognition-entry h3, .rice-event-summary h3');
    if (isRecognitionTitle && englishRecognitionTitles.has(en)) {
      node.parentElement.lang = 'en';
      continue;
    }
    const th = (isRecognitionTitle && shortRecognitionTranslations.get(en)) || dictionary.get(en);
    if (typeof th === 'string' && th !== en) copy.push({ node, en, th });
  }
  for (const entry of copy) {
    const wrapper = document.createElement('span');
    wrapper.className = 'localized-copy';
    const parent = entry.node.parentElement;
    if (parent.matches('h1, h2, h3, p, figcaption') && [...parent.childNodes].every(
      node => node === entry.node || (node.nodeType === Node.TEXT_NODE && !node.nodeValue.trim())
    )) wrapper.classList.add('localized-block');
    for (const lang of ['en', 'th']) {
      const sizer = document.createElement('span');
      sizer.lang = lang;
      sizer.dataset.copySize = entry[lang];
      sizer.setAttribute('aria-hidden', 'true');
      wrapper.append(sizer);
    }
    entry.visible = document.createElement('span');
    entry.visible.textContent = entry.en;
    wrapper.append(entry.visible);
    entry.node.replaceWith(wrapper);
  }

  // Reserve space for the longer translation as a group so its lines stay together.
  for (const group of document.querySelectorAll('[data-localized-group]')) {
    const content = group.firstElementChild;
    for (const lang of ['en', 'th']) {
      const sizer = content.cloneNode(true);
      sizer.setAttribute('aria-hidden', 'true');
      sizer.setAttribute('data-reveal-static', '');
      sizer.classList.add('localized-group-sizer');
      sizer.lang = lang;
      for (const node of sizer.querySelectorAll('[id]')) node.removeAttribute('id');
      for (const phrase of sizer.querySelectorAll('.localized-copy')) {
        phrase.replaceWith(phrase.querySelector(`[data-copy-size][lang="${lang}"]`).dataset.copySize);
      }
      group.append(sizer);
    }
  }

  const attributes = [];
  document.querySelectorAll('[aria-label], [alt]').forEach(element => {
    for (const attribute of ['aria-label', 'alt']) {
      const value = element.getAttribute(attribute);
      if (dictionary.has(value)) attributes.push({ element, attribute, en: value, th: dictionary.get(value) });
    }
  });
  return lang => {
    for (const entry of copy) {
      entry.visible.lang = lang;
      entry.visible.textContent = entry[lang];
    }
    for (const entry of attributes) entry.element.setAttribute(entry.attribute, entry[lang]);
  };
}
