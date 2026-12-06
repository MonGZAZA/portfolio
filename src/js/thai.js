const labels = {
  'Portrait of Kirati Pothidang': 'ภาพถ่ายของกิรติ โพธิแดง',
  Home: 'หน้าแรก', About: 'เกี่ยวกับผม', Work: 'ผลงาน', Journey: 'เส้นทาง',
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
  "I work on computer vision.": "ผมทำโปรเจกต์ด้านคอมพิวเตอร์วิทัศน์",
  "See two projects": "ดูสองโปรเจกต์",
  "Projects": "โปรเจกต์",
  "I used color from rice photos to estimate moisture and checked the results against oven-dried samples.": "ผมใช้สีจากภาพถ่ายข้าวเพื่อประเมินความชื้น แล้วเทียบผลกับค่าที่วัดจากตัวอย่างที่อบแห้ง",
  "I worked on the Flutter app for eye-tracking exercises and the portal clinicians use to review progress.": "ผมทำแอป Flutter สำหรับฝึกสายตาด้วยการติดตามการมอง และทำเว็บให้ผู้เชี่ยวชาญตรวจดูความคืบหน้า",
  "About me": "เกี่ยวกับผม",
  "I’m Kirati Pothidang. I study computer engineering at Chulalongkorn University. I started programming and doing research at Princess Chulabhorn Science High School Phetchaburi.": "ผมชื่อกิรติ โพธิแดง เรียนวิศวกรรมคอมพิวเตอร์ที่จุฬาลงกรณ์มหาวิทยาลัย ผมเริ่มเขียนโปรแกรมและทำวิจัยที่โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย เพชรบุรี",
  "For MoistureMate, I worked on estimating rice moisture from photos. I compared those estimates with measurements from oven drying, and the research became an IEEE ISAI-NLP paper and a Flutter app.": "สำหรับ MoistureMate ผมทำเรื่องประเมินความชื้นข้าวจากภาพถ่าย แล้วเทียบค่าที่ประเมินกับค่าที่วัดด้วยการอบแห้ง งานนี้ต่อยอดเป็นบทความ IEEE ISAI-NLP และแอป Flutter",
  "I also worked on VisionAlign, an app that tracks where someone is looking during vision therapy exercises. During my internship at NECTEC, I compared ways to read text and classify frames from TV broadcasts.": "ผมยังทำ VisionAlign แอปที่ติดตามว่าผู้ใช้มองไปทางไหนขณะฝึกสายตา ตอนฝึกงานที่เนคเทค ผมเปรียบเทียบวิธีอ่านข้อความและจำแนกภาพจากรายการโทรทัศน์",
  "I also joined engineering and exchange programs in Japan and the UK. My timeline has the dates, photos, and projects from those years.": "ผมได้เข้าร่วมโครงการด้านวิศวกรรมและโครงการแลกเปลี่ยนที่ญี่ปุ่นและสหราชอาณาจักร ผมรวมวันที่ รูปถ่าย และโปรเจกต์ช่วงนั้นไว้ในหน้าเส้นทางของผม",
  'Follow the journey': 'ดูเส้นทางของผม', 'SELECTED WORK · 2024–2026': 'ผลงานที่คัดมา · 2024–2026',
  'Computer vision research and the apps I built from it.': 'งานวิจัยด้านคอมพิวเตอร์วิทัศน์และแอปที่ผมพัฒนาต่อยอด',
  Projects: 'โปรเจกต์',
  'Open CV (PDF)': 'เปิดประวัติการศึกษาและผลงาน (PDF)',
  'View project': 'ดูรายละเอียดโปรเจกต์', 'All projects': 'ผลงานทั้งหมด', 'What I did': 'สิ่งที่ผมทำ',
  Results: 'ผลลัพธ์', 'Photos and documents': 'ภาพและเอกสาร', 'Related timeline entry': 'ดูเหตุการณ์ที่เกี่ยวข้อง',
  'Key results': 'ผลลัพธ์สำคัญ',
  'Events and awards': 'กิจกรรมและรางวัล',
  'Presentations and Recognition': 'การนำเสนอผลงานและรางวัล',
  'Tools used in MoistureMate': 'เครื่องมือที่ใช้พัฒนา MoistureMate',
  'Project photos': 'ภาพโครงงาน',
  'View media': 'ดูสื่อ',
  'View event media': 'ดูสื่อของกิจกรรม',
  Certificate: 'เกียรติบัตร',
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
  'VisionAlign brochure': 'แผ่นพับ VisionAlign',
  'VisionAlign brochure · Overview and telehealth': 'แผ่นพับ VisionAlign · ภาพรวมและการดูแลทางไกล',
  'VisionAlign brochure · App features': 'แผ่นพับ VisionAlign · ฟีเจอร์ของแอป',
  'VisionAlign project poster showing the mobile application and clinician platform': 'โปสเตอร์โครงงาน VisionAlign แสดงแอปมือถือและเว็บสำหรับผู้เชี่ยวชาญ',
  'VisionAlign · project poster': 'VisionAlign · โปสเตอร์โครงงาน',
  Events: 'กิจกรรม',
  'View certificate': 'ดูเกียรติบัตร',
  'MoistureMate brochure': 'แผ่นพับ MoistureMate',
  'Show reverse side': 'ดูด้านหลัง',
  'Show front side': 'ดูด้านหน้า',
  'MoistureMate brochure · Front and workflow': 'แผ่นพับ MoistureMate · หน้าปกและขั้นตอนการทำงาน',
  'MoistureMate brochure · App screens and features': 'แผ่นพับ MoistureMate · หน้าจอแอปและฟีเจอร์',
  'Rice-moisture poster session': 'การนำเสนอโปสเตอร์โครงงานความชื้นข้าวเปลือก',
  'Kirati beside the rice-moisture research poster': 'กิรติยืนข้างโปสเตอร์โครงงานความชื้นข้าวเปลือก',
  'PCSHS Science Symposium awards ceremony': 'พิธีมอบรางวัล PCSHS Science Symposium',
  'BGU–PCSHS Projects Fair awards': 'พิธีมอบรางวัล BGU–PCSHS Projects Fair',
  'Kirati and his teammate holding their BGU–PCSHS project fair certificates': 'กิรติและเพื่อนร่วมทีมถือเกียรติบัตรจากงาน BGU–PCSHS Projects Fair',
  'Silpakorn University Science Week awards': 'พิธีมอบรางวัลสัปดาห์วิทยาศาสตร์ มหาวิทยาลัยศิลปากร',
  'The team holding green certificate folders at Silpakorn University Science Week': 'ทีมโครงงานถือแฟ้มเกียรติบัตรสีเขียวในงานสัปดาห์วิทยาศาสตร์ มหาวิทยาลัยศิลปากร',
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
  'The 14th BGU–PCSHS Phetchaburi Projects Fair': 'งานนำเสนอโครงงาน BGU–PCSHS เพชรบุรี ครั้งที่ 14',
  'AI Innovation Project Competition': 'การประกวดโครงงานนวัตกรรมปัญญาประดิษฐ์',
  'Honorable mention (gold medal level)': 'รางวัลชมเชย (ระดับเหรียญทอง)',
  'Silpakorn University Science Week': 'สัปดาห์วิทยาศาสตร์ มหาวิทยาลัยศิลปากร',
  'Third place': 'อันดับ 3',
  'The 5th PCSHS Science Symposium': 'การนำเสนอโครงงานนักเรียนกลุ่มโรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย ครั้งที่ 5',
  'Sample photos for segmentation': 'ภาพตัวอย่างสำหรับฝึกแยกข้าวออกจากพื้นหลัง',
  'Eight rice paddy photos taken against different backgrounds': 'ภาพข้าวเปลือกแปดภาพบนพื้นหลังที่แตกต่างกัน',
  'MoistureMate presentation · Data collection': 'งานนำเสนอ MoistureMate · การเก็บข้อมูล',
  'Slide showing the lightbox, reference moisture meter, and a photographed rice paddy sample': 'สไลด์แสดงกล่องไฟ เครื่องวัดความชื้นอ้างอิง และภาพถ่ายตัวอย่างข้าวเปลือก',
  'MoistureMate presentation · App workflow': 'งานนำเสนอ MoistureMate · ขั้นตอนการใช้แอป',
  'Slide showing the app from image capture to moisture reading and saved history': 'สไลด์แสดงการใช้งานแอปตั้งแต่ถ่ายภาพ อ่านค่าความชื้น ไปจนถึงดูประวัติที่บันทึกไว้',
  'From the paper · Separating green and brown pixels': 'ภาพจากบทความ · การแยกพิกเซลสีเขียวและสีน้ำตาล',
  'Figure from the paper showing the green and brown portions of a rice paddy image': 'ภาพจากบทความแสดงส่วนสีเขียวและสีน้ำตาลของภาพข้าวเปลือก',
  'Thailand–Japan fair poster · Methodology': 'โปสเตอร์งานวิทยาศาสตร์ไทย–ญี่ปุ่น · วิธีดำเนินงาน',
  'Close-up of the fair poster showing sample capture, segmentation, color analysis, and model development': 'ภาพขยายโปสเตอร์แสดงการถ่ายภาพตัวอย่าง การแบ่งส่วนภาพ การวิเคราะห์สี และการพัฒนาแบบจำลอง',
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
  'I used color from rice paddy photos to estimate moisture and compared the estimates with oven-drying measurements.': 'ผมใช้สีจากภาพข้าวเปลือกเพื่อประเมินความชื้น แล้วเทียบผลกับค่าที่วัดด้วยการอบแห้ง',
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
  'TV Program Classification at NECTEC': 'การจำแนกประเภทรายการโทรทัศน์ที่เนคเทค',
  'Learning app concept': 'แนวคิดแอปเพื่อการเรียนรู้',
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
    'งานวิจัยระหว่างฝึกงานเรื่องการตรวจจับข้อความบนจอและจำแนกประเภทรายการโทรทัศน์จากภาพออกอากาศ',
    'ผมเปรียบเทียบวิธีหาตำแหน่งข้อความบนจอและจำแนกประเภทรายการโทรทัศน์จากภาพออกอากาศ',
    'ผมเปรียบเทียบ Tesseract และ EasyOCR กับกรอบข้อความที่กำกับด้วยมือ ใช้ YOLOv11 ตรวจจับข้อความ และทดลองจำแนกรายการด้วย BERT จากข้อความ OCR และด้วย CLIP จากภาพ',
  ],
  [
    'แนวคิดแอปสร้างแฟลชการ์ดด้วย AI และทบทวนแบบเว้นระยะ',
    'ผมศึกษาวิธีสร้างแฟลชการ์ดจากหัวข้อหรือสื่อการเรียน และจัดรอบทบทวนตามคำตอบของผู้เรียน',
    'แนวคิดคือให้ทบทวนคำถามที่ตอบผิดหรือตอบช้าเร็วขึ้น และเว้นระยะให้นานขึ้นเมื่อตอบได้เร็วและถูกต้อง',
  ],
];

const journeyThai = [
  ['โรงเรียนวิทยาศาสตร์จุฬาภรณราชวิทยาลัย', 'จ.เพชรบุรี ประเทศไทย', 'ผมเข้าเรียนในโรงเรียนประจำสายวิทยาศาสตร์ และเริ่มปูพื้นฐานด้านคณิตศาสตร์ การเขียนโปรแกรม และการทำวิจัย'],
  ['แบบจำลองทำนายความชื้นข้าวเปลือก', 'บทความ IEEE · AI เพื่อการเกษตร', 'ผมใช้ค่าสีจากภาพทำนายความชื้นของข้าว เทียบกับการอบแห้งในห้องปฏิบัติการ ตีพิมพ์ใน IEEE ISAI-NLP 2025 และพัฒนาแอป Flutter'],
  ['KOSEN Global Camp 2024', 'วิทยาลัยเทคโนโลยีแห่งชาติอิบารากิ ประเทศญี่ปุ่น', 'ผมเป็นตัวแทนโรงเรียนไปเข้าค่ายด้านวิศวกรรมและความยั่งยืนที่ญี่ปุ่น และเยี่ยมชมหน่วยงานวิจัยอย่าง JAMSTEC'],
  ['ระบบติดตามสายตาและฝึกการมองเห็น', 'แอปมือถือและเว็บสำหรับบุคลากรทางการแพทย์', 'ผมพัฒนาแอป Flutter ที่ใช้ AI ประเมินทิศทางสายตา และเชื่อมข้อมูลกับเว็บติดตามผลบน Firebase'],
  ['นักศึกษาฝึกงานวิจัยที่เนคเทค', 'เนคเทค · ทีมวิจัยประมวลผลและเข้าใจภาพ', 'ระหว่างฝึกงานที่เนคเทค ผมทดลองหาตำแหน่งข้อความบนจอและจำแนกประเภทรายการโทรทัศน์จากภาพออกอากาศ'],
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

export function createLanguageUpdater(data) {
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
    if (project.year) add(project.category + ' · ' + project.year, (labels[project.category] || project.category) + ' · ' + project.year);
  });
  data.journey.forEach((entry, index) => {
    const [title, organization, summary] = journeyThai[index];
    add(entry.title, title);
    add(entry.org, organization);
    add(entry.summary, summary);
    add(entry.period + ' · ' + entry.category, entry.period + ' · ' + labels[entry.category]);
  });
  data.awards.forEach((award, index) => add(award.title, awardsThai[index]));

  const copy = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const en = node.nodeValue.trim();
    const th = dictionary.get(en);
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
