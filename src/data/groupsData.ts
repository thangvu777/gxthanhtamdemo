import donAnTangPdf from "@/resources/forms/Đơn - CHƯƠNG TRÌNH LỄ AN TÁNG.pdf";
import donDoiDiaChiPdf from "@/resources/forms/dondoidiachi.pdf";
import donGiaNhapGxPdf from "@/resources/forms/DonGiaNhapGiaoXu.pdf";
import donRuaToiTreEmPdf from "@/resources/forms/Don Xin Rua Toi Tre Em.pdf";
import phieuLmttPdf from "@/resources/forms/Phieu Gia Nhap Lien Minh Thanh Tam.pdf";
import amThanhImg from "@/resources/images/parish/amthanh.jpg";
import baMeCgImg from "@/resources/images/parish/BaMeCG.jpg";
import cccImg from "@/resources/images/parish/BAn GAy Quy.jpg";
import bo1Img from "@/resources/images/parish/BO1.jpg";
import bo2Img from "@/resources/images/parish/BO2.jpg";
import btcImg from "@/resources/images/parish/BTC.gif";
import fiatImg from "@/resources/images/parish/fiat.jpg";
import hdmvImg from "@/resources/images/parish/HDMV.gif";
import lmttImg from "@/resources/images/parish/LMTT.jpg";
import mattaImg from "@/resources/images/parish/matta.jpg";
import nhaBepImg from "@/resources/images/parish/nhabep.jpg";
import nqLctxImg from "@/resources/images/parish/NQ_LCTX.jpg";
import taiChanhImg from "@/resources/images/parish/TaiChanh.jpg";
import xd1Img from "@/resources/images/parish/XD1.jpg";
import xd2Img from "@/resources/images/parish/XD2.jpg";
import type { ContactPerson, GroupPhoto, LocalizedText, NestedGroupItem } from "@/types/parish";

function banNganh(
  slug: string,
  vi: string,
  en: string,
  contacts?: ContactPerson[],
  images?: GroupPhoto[],
  note?: LocalizedText
): NestedGroupItem {
  return {
    slug,
    category: "ban-nganh",
    name: { vi, en },
    contacts,
    images,
    note,
  };
}

const LMTT_DETAILS: Pick<NestedGroupItem, "images" | "documentTitle" | "documentSections"> = {
  images: [{ src: lmttImg }],
  documentTitle: {
    title: {
      vi: "PHONG TRÀO LIÊN MINH THÁNH TÂM",
      en: "SACRED HEART LEAGUE MOVEMENT",
    },
  },
  documentSections: [
    {
      heading: { vi: "Nguồn gốc:", en: "Origin:" },
      paragraphs: [
        {
          vi: "Phong trào Liên Minh Thánh Tâm, dành riêng cho nam giới, được cha Edward Hamon, dòng Tên, sáng lập năm 1883 tại Canada, lấy tinh thần cầu nguyện và sự nhiệt thành của hội Tông Đồ Cầu Nguyện làm nền tảng cho phong trào.",
          en: "The Sacred Heart League Movement, dedicated specifically to men, was founded in 1883 in Canada by Fr. Edward Hamon, S.J., taking the spirit of prayer and zeal of the Apostleship of Prayer as the foundation of the movement.",
        },
        {
          vi: "Tại Việt Nam, năm 1950 Phong Trào Liên Minh Thánh Tâm được cha Gerard Gagnon, tức cha Nhân (tên Việt Nam) Dòng Chúa Cứu Thế, thành lập tại xứ Thái Hà Ấp, Nam Đồng, Hà Nội. Hai năm sau ngày thành lập, Ngài trao lại trách nhiệm điều hành Phong Trào cho cha Giacôbê Đào Hữu Thọ.",
          en: "In Vietnam, in 1950 the Sacred Heart League Movement was established by Fr. Gerard Gagnon, known as Fr. Nhân (his Vietnamese name), C.Ss.R., at Thái Hà Ấp Parish, Nam Đồng, Hanoi. Two years after its founding, he entrusted the leadership of the Movement to Fr. Giacôbê Đào Hữu Thọ.",
        },
        {
          vi: "Biến cố “30/04/1975” khiến hàng triệu người Việt Nam phải bỏ quê hương ra sinh sống tại các nước ngoài. Phong Trào LMTT tại quê nhà phải biến hình để tiếp tục hoạt động và tại Hải Ngoại phong trào tiếp tục phát triển tại các Giáo xứ có người Việt sinh hoạt.",
          en: "The events of April 30, 1975 led millions of Vietnamese people to leave their homeland and settle abroad. In the homeland, the Sacred Heart League adapted its form to continue operating, while overseas the movement continued to grow in parishes with Vietnamese Catholic communities.",
        },
      ],
    },
    {
      heading: { vi: "Tôn Chỉ", en: "Guiding Principle" },
      paragraphs: [
        {
          vi: "Phong Trào Liên Minh Thánh Tâm là một tổ chức Công Giáo Tiến Hành dành cho nam giới, chuyên việc cầu nguyện và hoạt động tông đồ hợp nhất với Thánh Tâm Chúa Giêsu. Phong Trào lấy việc tôn sùng Thánh Tâm Chúa làm nền tảng cho mọi hoạt động.",
          en: "The Sacred Heart League Movement is a Catholic Action organization for men devoted to prayer and apostolic work in union with the Sacred Heart of Jesus. The Movement takes devotion to the Sacred Heart of the Lord as the foundation for all its activities.",
        },
        {
          vi: "Việc tôn sùng Thánh Tâm Chúa được thực hiện qua các hoạt động đạo đức của cá nhân và đoàn thể như: dâng ngày, tham dự thánh lễ, rước lễ đền tạ, tham dự các phép bí tích, tôn vương gia đình, tham dự giờ thánh đền tạ, các buổi tĩnh tâm, tĩnh huấn, các buổi họp hàng tháng.",
          en: "Devotion to the Sacred Heart is practiced through personal and communal pious exercises such as: daily offering, attending Holy Mass, Communion of reparation, receiving the sacraments, family enthronement, Holy Hours of reparation, retreats, spiritual formation sessions, and monthly meetings.",
        },
      ],
    },
    {
      heading: { vi: "Mục đích", en: "Purpose" },
      paragraphs: [
        {
          vi: "Phong Trào hướng mọi hoạt động vào mục đích cổ động và duy trì tinh thần Kitô Giáo trong gia đình và ngoài xã hội, để làm sáng danh Thiên Chúa và thực hiện ý nguyện của Thánh Tâm Chúa là cứu rỗi các linh hồn.",
          en: "The Movement directs all its activities toward promoting and sustaining the Christian spirit in the family and in society, for the greater glory of God and to fulfill the desire of the Sacred Heart for the salvation of souls.",
        },
        {
          vi: "Để thực hiện mục đích trên, Phong Trào luôn luôn:",
          en: "To fulfill this purpose, the Movement always strives to:",
        },
      ],
      bullets: [
        {
          vi: "Thu hút đoàn viên, tổ chức cho họ thành đoàn ngũ với tham vọng mở rộng Nước Thánh Tâm Chúa,",
          en: "Attract members and organize them into chapters with the zeal to expand the Kingdom of the Sacred Heart,",
        },
        {
          vi: "Tán trợ những tổ chức từ thiện, đem tinh thần Kitô giáo vào các môi trường xã hội, kinh tế, văn hóa, chính trị ...",
          en: "Support charitable organizations and bring the Christian spirit into social, economic, cultural, and civic life,",
        },
        {
          vi: "Tìm mọi phương thế bài trừ các tệ đoan xã hội, những đam mê bất chính,",
          en: "Seek every means to combat social ills and disordered passions,",
        },
        {
          vi: "Ngăn ngừa các tín hữu, nhất là đoàn viên LMTT tham gia vào các hội đảng Giáo hội cấm,",
          en: "Protect the faithful, especially League members, from joining associations forbidden by the Church,",
        },
        {
          vi: "Thực hiện công tác bác ái cũng như đề cao công tác văn hóa đạo đức và dân tộc.",
          en: "Carry out works of charity as well as uphold moral, cultural, and heritage values.",
        },
      ],
    },
    {
      heading: { vi: "Khẩu Hiệu", en: "Motto" },
      quote: {
        vi: "“NƯỚC CHÚA TRỊ ĐẾN”",
        en: "“THY KINGDOM COME”",
      },
      paragraphs: [
        {
          vi: "“NƯỚC CHÚA TRỊ ĐẾN” là khẩu hiệu được dùng như kim chỉ nam cho mọi hoạt động của Phong Trào.",
          en: "“THY KINGDOM COME” is the motto serving as the guiding compass for all activities of the Movement.",
        },
      ],
    },
    {
      heading: { vi: "Bổn Phận", en: "Duties" },
      orderedItems: [
        {
          vi: "Dâng mình mỗi ngày cho Thánh Tâm Chúa bằng cách đọc kinh Dâng Ngày và năng dâng mình lại trong ngày.",
          en: "Consecrate oneself each day to the Sacred Heart by praying the Morning Offering and renewing this offering throughout the day.",
        },
        {
          vi: "Mỗi ngày đọc một Kinh Lạy Cha, mười Kinh Kính Mừng và một Kinh Sáng Danh theo ý chỉ của phong trào.",
          en: "Pray one Our Father, ten Hail Marys, and one Glory Be daily for the intentions of the Movement.",
        },
        {
          vi: "Tham dự Thánh Lễ và Rước Lễ có ý đền tạ Thánh Tâm Chúa ít nhất mỗi tháng một lần.",
          en: "Attend Holy Mass and receive Holy Communion in reparation to the Sacred Heart at least once a month.",
        },
        {
          vi: "Tham dự các phiên họp của Toán hay của Đoàn khi được thông báo.",
          en: "Attend cell or chapter meetings when notified.",
        },
        {
          vi: "Tham dự Tĩnh Tâm hàng năm.",
          en: "Attend the annual retreat.",
        },
        {
          vi: "Dâng gia đình cho Thánh Tâm Chúa.",
          en: "Consecrate one's family to the Sacred Heart.",
        },
        {
          vi: "Tham dự các giờ thánh Đền Tạ Thánh Tâm Chúa.",
          en: "Participate in Holy Hours of Reparation to the Sacred Heart.",
        },
        {
          vi: "Làm việc Tông Đồ xã hội theo chương trình kế hoạch của Đoàn hay Toán.",
          en: "Carry out social apostolic works according to the plan of the chapter or cell.",
        },
        {
          vi: "Phát huy đời sống đạo đức gương mẫu, đóng góp khả năng tinh thần và vật chất để phát triển Phong Trào Liên Minh Thánh Tâm.",
          en: "Cultivate an exemplary moral life and contribute spiritual and material support to advance the Sacred Heart League Movement.",
        },
      ],
    },
    {
      heading: { vi: "Quyền Lợi", en: "Benefits" },
      paragraphs: [
        {
          vi: "Các đoàn viên LMTT trung tín với các hoạt động của Phong Trào được:",
          en: "League members who are faithful to the activities of the Movement receive:",
        },
      ],
      orderedItems: [
        {
          vi: "Thánh Tâm Chúa chúc lành và ban nhiều hồng ân cho mình, cho gia đình, qua lời cầu bầu của Đức Mẹ, của Giáo Hội, và của Đại Hội Tông Đồ Cầu Nguyện mà Phong Trào LMTT là thành phần.",
          en: "Blessings and abundant graces from the Sacred Heart for themselves and their families, through the intercession of Our Lady, the Church, and the Apostleship of Prayer of which the League is part.",
        },
        {
          vi: "Trở nên bạn nghĩa thiết của Thánh Tâm Chúa.",
          en: "To become an intimate friend of the Sacred Heart.",
        },
        {
          vi: "Thánh Tâm Chúa thánh hoá bản thân và ban cho việc cứu rỗi các linh hồn có hiệu quả tốt đẹp hơn nhờ vào các việc làm, các hy sinh của đoàn viên đã được kết hợp với Thánh Tâm Chúa.",
          en: "Personal sanctification by the Sacred Heart and greater fruitfulness for the salvation of souls through works and sacrifices united with the Sacred Heart.",
        },
      ],
      subsections: [
        {
          heading: {
            vi: "4. Mười Hai Lời Hứa của Thánh Tâm Chúa Giêsu",
            en: "4. The Twelve Promises of the Sacred Heart of Jesus",
          },
          paragraphs: [
            {
              vi: "Đoàn viên được hưởng 12 lời hứa sau đây của Thánh Tâm Chúa khi Người phán với Thánh nữ Margarita Maria:",
              en: "Members share in the following 12 promises of the Sacred Heart revealed to St. Margaret Mary Alacoque:",
            },
          ],
          orderedItems: [
            {
              vi: "Ta sẽ ban mọi ơn cần thiết cho đời họ.",
              en: "I will give them all the graces necessary in their state of life.",
            },
            {
              vi: "Ta sẽ ban sự bình an cho gia đình họ.",
              en: "I will establish peace in their houses.",
            },
            {
              vi: "Ta sẽ yên ủi họ trong lúc đau khổ.",
              en: "I will comfort them in all their afflictions.",
            },
            {
              vi: "Ta sẽ nên nơi trú ẩn chắc chắn cho họ suốt đời, nhất là trong giờ lâm chung.",
              en: "I will be their secure refuge during life, and above all, in death.",
            },
            {
              vi: "Ta sẽ ban mọi phúc lành cho công việc họ làm.",
              en: "I will bestow abundant blessings upon all their undertakings.",
            },
            {
              vi: "Những kẻ tội lỗi sẽ gặp ở Trái Tim Ta một nguồn tình yêu vô hạn.",
              en: "Sinners will find in My Heart the source and infinite ocean of mercy.",
            },
            {
              vi: "Những tâm hồn sốt sắng chóng nên trọn lành.",
              en: "Fervent souls will quickly mount to high perfection.",
            },
            {
              vi: "Ta sẽ chúc lành cho gia đình nào tôn thờ Thánh Tâm Ta.",
              en: "I will bless every place in which an image of My Heart is exposed and honored.",
            },
            {
              vi: "Những tâm hồn nguội lạnh sẽ chóng trở nên sốt sắng.",
              en: "Lukewarm souls will become fervent.",
            },
            {
              vi: "Ta sẽ ban cho linh mục được những ơn riêng để cảm hoá lòng người cứng cỏi.",
              en: "I will give to priests the gift of touching the most hardened hearts.",
            },
            {
              vi: "Ta sẽ ghi vào Thánh Tâm Ta muôn đời những ai cổ động cho việc tôn thờ Thánh Tâm Ta.",
              en: "Those who promote this devotion will have their names written in My Heart.",
            },
            {
              vi: "Vì lòng ta thương xót vô biên của Thánh Tâm Ta, Ta hứa sẽ ban cho những ai rước lễ liên tiếp chín ngày thứ sáu đầu tháng ơn thống hối trong giờ lâm chung và không phải chết khi linh hồn đang mất ơn nghĩa thánh vì chưa chịu các phép bí tích cần thiết.",
              en: "In the excessive mercy of My Heart, I promise that My all-powerful love will grant to all those who receive Communion on the First Fridays in nine consecutive months the grace of final perseverance; they shall not die in My disgrace, nor without receiving their sacraments.",
            },
          ],
        },
        {
          heading: { vi: "Các quyền lợi khác:", en: "Other Benefits:" },
          orderedItems: [
            {
              vi: "Khi lập gia đình, Đoàn sẽ tham dự thánh lễ hôn phối, nếu được mời.",
              en: "Upon marriage, the League will attend the wedding Mass, if invited.",
            },
            {
              vi: "Khi qua đời Đoàn sẽ xin một Thánh Lễ tiễn chân, tham dự giờ cầu nguyện tại nhà quàn, tham dự Thánh lễ an táng. Mỗi đoàn viên sẽ tham dự một Thánh lễ, đọc 10 kinh Mân Côi cầu cho đoàn viên quá cố. Việc phúng điếu vòng hoa hay tài chánh sẽ tùy theo nội quy từng đoàn ấn định.",
              en: "Upon passing, the League will offer a farewell Mass and attend the wake prayers and funeral Mass. Each member will attend one Mass and pray one decade of the Rosary for the deceased member. Floral tributes or financial offerings follow each chapter's bylaws.",
            },
            {
              vi: "Hằng năm trong tháng các linh hồn, Đoàn xin một lễ chung cầu cho linh hồn đoàn viên qua đời.",
              en: "Every year during the Month of All Souls, the League offers a communal Mass for the souls of deceased members.",
            },
            {
              vi: "Khi gia đình đoàn viên hữu sự (chẳng hạn người phối ngẫu, các con còn sống chung trong gia đình qua đời), nếu được thông báo, Đoàn sẽ thăm viếng, an ủi và tham gia giờ cầu nguyện và thánh lễ an táng. Khi con cái lập gia đình, nếu được thông báo, Đoàn sẽ tham dự thánh lễ hôn phối.",
              en: "When a member's immediate family experiences bereavement (such as a spouse or children living at home), upon notification the League will visit, console, and attend the wake prayers and funeral Mass. When a member's children marry, upon notification the League will attend the wedding Mass.",
            },
          ],
        },
      ],
    },
    {
      heading: {
        vi: "Sinh Hoạt của Đoàn LMTT GXTT CARROLLTON:",
        en: "Activities of the Sacred Heart League – Sacred Heart Parish Carrollton:",
      },
      bullets: [
        {
          vi: "Chầu Thánh Thể và Thánh Lễ Đền Tạ Thánh Tâm: Thứ Sáu Đầu Tháng, 6:00 PM",
          en: "Eucharistic Adoration and Mass of Reparation to the Sacred Heart: First Friday, 6:00 PM",
        },
        {
          vi: "Buổi Họp Hàng Tháng: Thứ Bảy sau Thứ Sáu Đầu Tháng, lúc 8:45 AM",
          en: "Monthly Meeting: Saturday after the First Friday at 8:45 AM",
        },
        {
          vi: "Giờ Tôn Vương Thánh Tâm: Chúa Nhật sau Thứ Sáu Đầu Tháng, lúc 3:00 PM",
          en: "Sacred Heart Enthronement Prayer Hour: Sunday after the First Friday at 3:00 PM",
        },
        {
          vi: "Mừng kính trọng thể Lễ Thánh Tâm Chúa Giêsu, Lễ Chúa Kitô Vua, Quan Thầy của Đoàn. Tham dự tĩnh tâm năm",
          en: "Solemn celebration of the Feast of the Sacred Heart of Jesus and the Feast of Christ the King, Patron of the League, and annual retreat",
        },
        {
          vi: "Tham gia các sinh hoạt chung của Giáo xứ",
          en: "Participate in general parish activities",
        },
        {
          vi: "Cầu nguyện và thăm viếng Đoàn viên đau ốm và gặp sự khó.",
          en: "Pray for and visit members who are ill or facing hardship.",
        },
      ],
    },
    {
      heading: { vi: "Ban Trị Sự:", en: "Executive Board:" },
      contacts: [
        {
          name: {
            vi: "Đoàn Trưởng: Ông Antôn Nguyễn Lý Minh",
            en: "President: Mr. Antôn Nguyễn Lý Minh",
          },
          phone: "972-567-6207",
          email: "minhn5212@gmail.com",
        },
        {
          name: {
            vi: "Đoàn Phó Nội Vụ Kiêm Thư Ký: Ô. Giuse Nguyễn Duy Thịnh",
            en: "Internal Vice President & Secretary: Mr. Giuse Nguyễn Duy Thịnh",
          },
          phone: "585-319-2226",
          email: "thinhdnguyen70@gmail.com",
        },
        {
          name: {
            vi: "Đoàn Phó Ngoại Vụ Kiêm Thủ Quỹ: Ông Phaolô Vũ Quang Ngọc",
            en: "External Vice President & Treasurer: Mr. Phaolô Vũ Quang Ngọc",
          },
          phone: "214-714-3978",
          email: "paulvu1958@gmail.com",
        },
      ],
    },
    {
      heading: {
        vi: "Các Cựu Đoàn Trưởng (còn sinh hoạt thường xuyên với Đoàn):",
        en: "Former Presidents (continuing active participation with the League):",
      },
      bullets: [
        { vi: "Ông Gioan Nguyễn Huy Khâm", en: "Mr. Gioan Nguyễn Huy Khâm" },
        { vi: "Ông Vincent Hoàng Viết Điều", en: "Mr. Vincent Hoàng Viết Điều" },
      ],
    },
  ],
};

export const HOI_DOAN_ITEMS: NestedGroupItem[] = [
  {
    slug: "doan-lien-minh-thanh-tam",
    category: "hoi-doan",
    name: { vi: "Đoàn Liên Minh Thánh Tâm", en: "Sacred Heart League" },
    ...LMTT_DETAILS,
  },
  {
    slug: "hoi-cac-ba-me-cong-giao",
    category: "hoi-doan",
    name: { vi: "Hội Các Bà Mẹ Công Giáo", en: "Catholic Mothers Association" },
    contacts: [{ name: { vi: "Cô Tuyết", en: "Mrs. Tuyết" }, phone: "(214) 616-9365" }],
    images: [{ src: baMeCgImg }],
  },
  {
    slug: "pt-cursillo",
    category: "hoi-doan",
    name: { vi: "PT Cursillo", en: "Cursillo Movement" },
    contacts: [{ name: { vi: "Chị Tố Hà", en: "Ms. Tố Hà" }, phone: "(214) 206-7320" }],
  },
  {
    slug: "hoi-legio-mariae",
    category: "hoi-doan",
    name: { vi: "Hội Legio Mariae", en: "Legion of Mary" },
    contacts: [{ name: { vi: "Chị Phượng Liên", en: "Ms. Phượng Liên" }, phone: "(214) 458-2302" }],
  },
  {
    slug: "hoi-long-chua-thuong-xot",
    category: "hoi-doan",
    name: { vi: "Hội Lòng Chúa Thương Xót", en: "Divine Mercy Association" },
    contacts: [{ name: { vi: "Ông Điều", en: "Mr. Điều" }, phone: "(832) 269-4588" }],
    images: [{ src: nqLctxImg }],
    documentTitle: {
      title: { vi: "NỘI QUY", en: "BYLAWS" },
      subtitle: {
        vi: "Hội Lòng Chúa Thương Xót – Giáo Xứ Thánh Tâm Chúa Giêsu, Giáo Phận Dallas",
        en: "Divine Mercy Association – Sacred Heart of Jesus Christ Parish, Diocese of Dallas",
      },
    },
    documentSections: [
      {
        paragraphs: [
          {
            vi: "Hội Lòng Chúa Thương Xót, Giáo Xứ Thánh Tâm Chúa Giêsu, Giáo Phận Dallas, được thành lập trong tinh thần đáp lại lời mời gọi của THÁNH TÂM CHÚA GIÊSU ĐÃ HIỆN RA VÀ BÀY TỎ VIỆC SÙNG KÍNH LÒNG CHÚA THƯƠNG XÓT CHO THÁNH NỮ MARIA FAUSTINA KOWALSKA, BA LAN (1905 - 1938)",
            en: "The Divine Mercy Association of Sacred Heart of Jesus Christ Parish, Diocese of Dallas, was established in response to the call of the Sacred Heart of Jesus who appeared and revealed the devotion to Divine Mercy to Saint Maria Faustina Kowalska of Poland (1905 - 1938).",
          },
        ],
      },
      {
        heading: { vi: "I. Tôn Chỉ:", en: "I. Guiding Principle:" },
        paragraphs: [
          {
            vi: "Hội Lòng Chúa Thương Xót là một Hội Đoàn thuộc Giáo Xứ Thánh Tâm, Giáo Phận Dallas, dành cho các giáo dân thuộc mọi lứa tuổi, mọi tình trạng sống, đặt việc tôn sùng Lòng Chúa Thương Xót làm nền tảng hầu canh tân đời sống, trong cầu nguyện, hiền lành, khiêm nhường, thương xót và hoạt động tông đồ theo tinh thần của Lòng Chúa Thương Xót.",
            en: "The Divine Mercy Association is a parish association of Sacred Heart Parish, Diocese of Dallas, open to parishioners of all ages and walks of life, placing devotion to Divine Mercy as the foundation for renewing life through prayer, gentleness, humility, mercy, and apostolic service in the spirit of Divine Mercy.",
          },
        ],
      },
      {
        heading: { vi: "II. Mục Đích:", en: "II. Purpose:" },
        paragraphs: [
          {
            vi: "Hội Lòng Chúa Thương Xót hướng việc tôn sùng Lòng Chúa Thương Xót vào mục đích tôn vinh và bày tỏ lòng biết ơn đối với tình yêu thương xót vô bờ của Chúa, cũng như cầu xin sự tha thứ và chữa lành cho chính mình và người khác, thể hiện cụ thể qua việc:",
            en: "The Divine Mercy Association directs devotion to Divine Mercy toward glorifying and expressing gratitude for God's boundless merciful love, as well as praying for forgiveness and healing for ourselves and others, expressed specifically through:",
          },
        ],
        orderedItems: [
          { vi: "Thỉnh cầu Lòng Chúa Thương Xót.", en: "Imploring Divine Mercy." },
          { vi: "Thực hành Lòng Chúa Thương Xót.", en: "Practicing Divine Mercy." },
          { vi: "Tín thác Lòng Chúa Thương Xót.", en: "Trusting in Divine Mercy." },
          { vi: "Cổ võ Lòng Chúa Thương Xót.", en: "Promoting Divine Mercy." },
        ],
      },
      {
        heading: { vi: "III. Hồng Ân và Trách Nhiệm:", en: "III. Graces and Responsibilities:" },
        subsections: [
          {
            heading: {
              vi: "1. Thỉnh cầu Lòng Chúa Thương Xót:",
              en: "1. Imploring Divine Mercy:",
            },
            bullets: [
              {
                vi: "Dâng chuỗi Thương Xót mỗi ngày, tốt nhất là đọc vào lúc 3 giờ chiều.",
                en: "Pray the Chaplet of Divine Mercy daily, preferably at 3:00 PM.",
              },
              {
                vi: "Tham dự giờ lần chuỗi Thương Xót và Thánh Lễ tôn sùng Lòng Chúa Thương Xót vào Thứ Sáu tuần thứ Ba mỗi tháng lúc 6:00 PM",
                en: "Attend the Divine Mercy Chaplet and Mass honoring Divine Mercy on the third Friday of each month at 6:00 PM.",
              },
              {
                vi: "Tham dự Giờ Suy Tôn Lòng Chúa Thương Xót vào mỗi Chúa Nhật thứ Ba lúc 3:00 PM.",
                en: "Attend the Hour of Divine Mercy Adoration on the third Sunday of each month at 3:00 PM.",
              },
              {
                vi: "Thực hiện Tuần Cửu Nhật Lòng Chúa Thương Xót trước ngày Lễ Kính LCTX.",
                en: "Pray the Divine Mercy Novena leading up to Divine Mercy Sunday.",
              },
              {
                vi: "Tham dự ngày Tĩnh Tâm, ngày Bổn Mạng, ngày Tuyên Hứa và Đại Lễ LCTX.",
                en: "Participate in the annual retreat, Patronal Feast Day, Commitment Day, and the Feast of Divine Mercy.",
              },
            ],
          },
          {
            heading: {
              vi: "2. Thực hành Lòng Chúa Thương Xót:",
              en: "2. Practicing Divine Mercy:",
            },
            bullets: [
              {
                vi: "Sống tinh thần bác ái trong: cầu nguyện – lời nói – việc làm",
                en: "Live the spirit of charity in prayer, words, and deeds.",
              },
              {
                vi: "Thăm viếng các hội viên hoặc tất cả những ai cần đến sự bác ái (người già neo đơn, đau yếu, đói khổ ...)",
                en: "Visit members and anyone in need of charity (the elderly, lonely, sick, or needy).",
              },
              {
                vi: "Tham gia các hoạt động tông đồ giáo dân khi Giáo Xứ cần.",
                en: "Participate in lay apostolic activities whenever needed by the parish.",
              },
              {
                vi: "Viếng xác và cầu nguyện cho các linh hồn mới qua đời.",
                en: "Pay respects and pray for the recently deceased.",
              },
              {
                vi: "50% quỹ sinh hoạt sẽ dùng vào việc Từ Thiện Bác Ái",
                en: "50% of the operating fund is dedicated to charitable works.",
              },
            ],
          },
          {
            heading: {
              vi: "3. Tín Thác Lòng Chúa Thương Xót:",
              en: "3. Trusting in Divine Mercy:",
            },
            bullets: [
              {
                vi: "Sống phương châm: cố gắng và tín thác",
                en: "Live the motto: persevere and trust.",
              },
              {
                vi: "Năng cầu nguyện câu: “Lạy Chúa Giêsu, con tín thác vào Chúa”.",
                en: "Frequently pray: “Jesus, I trust in You.”",
              },
            ],
          },
          {
            heading: {
              vi: "4. Cổ võ Lòng Chúa Thương Xót",
              en: "4. Promoting Divine Mercy",
            },
            bullets: [
              {
                vi: "Tích cực mời gọi mọi người lần chuỗi Thương Xót và đến tham dự những giờ Tôn Sùng Lòng Chúa Thương Xót của Hội.",
                en: "Actively invite others to pray the Divine Mercy Chaplet and attend the Association's Divine Mercy devotions.",
              },
              {
                vi: "Truyền bá việc tôn sùng Lòng Chúa Thương Xót qua việc phổ biến tài liệu, kinh nguyện, tặng ảnh Lòng Chúa Thương Xót …",
                en: "Spread devotion to Divine Mercy by sharing literature, prayers, and Divine Mercy images.",
              },
              {
                vi: "Nếu điều kiện cho phép, tổ chức những buổi cầu nguyện, học hỏi về Lòng Chúa Thương Xót.",
                en: "When possible, organize prayer gatherings and study sessions on Divine Mercy.",
              },
            ],
          },
        ],
      },
      {
        heading: { vi: "III. Bổn Mạng:", en: "III. Patron Saints:" },
        paragraphs: [
          {
            vi: "Hội mừng Đại Lễ Lòng Chúa Thương Xót, tức Chúa Nhật II Phục Sinh và chọn Thánh Nữ Faustina, Bổn Mạng thứ nhất và Thánh Gioan Phaolô II, Bổn Mạng thứ hai. Lễ kính sẽ là ngày 05/10 & 22/10.",
            en: "The Association celebrates the Feast of Divine Mercy on the Second Sunday of Easter and chooses Saint Faustina as primary patroness and Saint John Paul II as secondary patron. Their feast days are October 5 and October 22.",
          },
        ],
      },
      {
        heading: { vi: "IV. Ân Huệ Thiêng Liêng:", en: "IV. Spiritual Graces:" },
        bullets: [
          {
            vi: "“Các linh hồn nào kêu gọi đến Lòng Thương Xót của Ta đều làm cho Ta vui thích. Ta sẽ ban cho các linh hồn ấy còn nhiều hơn cả điều họ xin”",
            en: "“Souls who appeal to My mercy delight Me. To such souls I grant even more graces than they ask.”",
          },
          {
            vi: "“Linh hồn nào đọc chuỗi kinh này sẽ được Lòng Thương Xót Cha ấp ủ trong suốt cuộc sống, và nhất là trong giờ chết” (NK 754).",
            en: "“Whoever will recite it will receive great mercy at the hour of death” (Diary 754).",
          },
          {
            vi: "“Cho dù tội nhân nào hết sức chai đá cứng lòng, nếu kẻ ấy chịu đọc chuỗi này chỉ một lần thôi, thì sẽ nhận được ân huệ từ Lòng Thương xót vô biên của Ta” (NK 687).",
            en: "“Even if there were a sinner most hardened, if he were to recite this chaplet only once, he would receive grace from My infinite mercy” (Diary 687).",
          },
          {
            vi: "“Vào lúc ba giờ chiều, linh hồn nào nhân vì cuộc thương khó của Cha mà kêu xin, Cha sẽ không khước từ họ bất cứ điều gì” (NK 1572).",
            en: "“In this hour I will refuse nothing to the soul that makes a request of Me in virtue of My Passion” (Diary 1572).",
          },
          {
            vi: "“Nhờ chuỗi kinh, con sẽ có được mọi sự, nếu những điều con xin phù hợp với thánh ý Cha” (NK 1731).",
            en: "“Through the chaplet you will obtain everything, if what you ask for is compatible with My will” (Diary 1731).",
          },
          {
            vi: "“Cha hứa rằng linh hồn nào tôn kính bức hình (Lòng Chúa Thương Xót) này sẽ không bị hư mất” (NK 48).",
            en: "“I promise that the soul that will venerate this image will not perish” (Diary 48).",
          },
          {
            vi: "“Linh hồn nào tín thác nhiều sẽ nhận được nhiều. Những linh hồn nào tín thác vô hạn là niềm an ủi lớn lao cho Cha vì Cha đổ tất cả kho tàng ân sủng Cha trên họ” (NK 1578).",
            en: "“The more a soul trusts, the more it will receive. Souls that trust boundlessly are a great comfort to Me, because I pour all the treasures of My graces into them” (Diary 1578).",
          },
          {
            vi: "“Những linh hồn phổ biến việc tôn sùng Lòng Thương Xót Ta thì Ta sẽ che chở họ suốt đời như một người mẹ hiền che chở con thơ, và đến giờ chết, Ta sẽ không đối xử với họ như một vị Thẩm Phán, mà là Đấng Cứu Tinh đầy Lòng Thương Xót” (NK 1075).",
            en: "“Souls who spread the honor of My mercy I shield through their entire life as a tender mother her infant, and at the hour of death I will not be a Judge for them, but the Merciful Savior” (Diary 1075).",
          },
        ],
      },
      {
        heading: { vi: "V. Ban Điều Hành Hội", en: "V. Executive Board" },
        paragraphs: [
          {
            vi: "Ban điều hành sẽ được hội viên bầu chọn với chấp thuận của cha phụ trách. Mỗi nhiệm kỳ là ba năm.",
            en: "The Executive Board is elected by members with the approval of the spiritual director. Each term is three years.",
          },
        ],
        bullets: [
          { vi: "Hội Trưởng", en: "President" },
          { vi: "Hội Phó", en: "Vice President" },
          { vi: "Thư Ký", en: "Secretary" },
          { vi: "Thủ Quỹ", en: "Treasurer" },
          { vi: "Bác Ái Xã Hội", en: "Social Charity Coordinator" },
        ],
      },
      {
        paragraphs: [
          {
            vi: "Hợp thỉnh ngày 13 tháng 6 năm 2025 • Lễ Thánh Antôn Padua • Cha Anthony Nguyễn Quốc Dũng, Chánh Xứ",
            en: "Submitted June 13, 2025 • Feast of Saint Anthony of Padua • Fr. Anthony Nguyễn Quốc Dũng, Pastor",
          },
        ],
      },
    ],
    externalLinks: [
      {
        label: {
          vi: "Phiếu Gia Nhập Hội Lòng Chúa Thương Xót",
          en: "Divine Mercy Association Membership Form",
        },
        url: "http://thanhtam.dmhcg.org/data/Sites/1/Docs/UploadFiles/images/PGD_LCTX%20.jpg",
      },
    ],
  },
];

export const BAN_NGANH_ITEMS: NestedGroupItem[] = [
  banNganh(
    "ban-am-thanh-anh-sang",
    "Ban Âm Thanh và Ánh Sáng",
    "Audio & Lighting Ministry",
    [
      { name: { vi: "Anh Tiến", en: "Mr. Tiến" }, phone: "(214) 402-8975" },
      { name: { vi: "Anh Hùng", en: "Mr. Hùng" }, phone: "(214) 392-0922" },
    ],
    [{ src: amThanhImg }]
  ),
  banNganh("ban-bao-tri", "Ban Bảo Trì", "Maintenance Ministry", [
    { name: { vi: "Anh Xếp", en: "Mr. Xếp" }, phone: "(214) 763-5554" },
    { name: { vi: "Anh Khiêm", en: "Mr. Khiêm" }, phone: "(214) 693-6435" },
  ]),
  banNganh("ban-don-dep-hoi-truong", "Ban Dọn Dẹp Hội Trường", "Hall Cleaning Ministry", [
    { name: { vi: "Anh Phi", en: "Mr. Phi" }, phone: "(469) 463-4912" },
  ]),
  banNganh("ban-don-dep-nha-tho", "Ban Dọn Dẹp Nhà Thờ", "Church Cleaning Ministry", [
    { name: { vi: "Anh Trọng Nghĩa", en: "Mr. Trọng Nghĩa" }, phone: "(206) 953-4343" },
    { name: { vi: "Chị Thủy", en: "Mrs. Thủy" }, phone: "(469) 348-6975" },
  ]),
  banNganh("ban-layout-to-hiep-thong", "Ban Layout tờ Hiệp Thông", "Bulletin Layout Ministry", [
    { name: { vi: "Anh Tuấn", en: "Mr. Tuấn" }, phone: "(214) 534-2126" },
  ]),
  banNganh("ban-livestream", "Ban LiveStream", "Livestream Ministry", [
    { name: { vi: "Anh Huy", en: "Mr. Huy" }, phone: "(469) 422-9566" },
    { name: { vi: "Anh Sỹ", en: "Mr. Sỹ" }, phone: "(214) 317-5920" },
  ]),
  banNganh("ban-muc-vu-gia-dinh", "Ban Mục Vụ Gia Đình", "Family Ministry", [
    {
      name: {
        vi: "Phụ trách Tiêu Hôn: Thầy Minh",
        en: "Annulment Coordinator: Deacon Minh",
      },
      phone: "(972) 814-1046",
    },
  ]),
  banNganh("ban-muc-vu-gioi-tre", "Ban Mục Vụ Giới Trẻ", "Youth Ministry", [
    { name: { vi: "Chị Mỹ Hương", en: "Ms. Mỹ Hương" }, phone: "(315) 935-6282" },
  ]),
  banNganh(
    "ban-nha-bep",
    "Ban Nhà Bếp",
    "Kitchen Ministry",
    [
      { name: { vi: "Chị Liên", en: "Mrs. Liên" }, phone: "(253) 203-5003" },
      { name: { vi: "Chị Mai Le", en: "Mrs. Mai Le" }, phone: "(469) 212-6165" },
    ],
    [{ src: nhaBepImg }]
  ),
  banNganh("ban-nhac-angel-heart", "Ban Nhạc Angel Heart", "Angel Heart Band", [
    { name: { vi: "Anh Khanh", en: "Mr. Khanh" }, phone: "(469) 371-3988" },
  ]),
  banNganh("ban-on-goi", "Ban Ơn Gọi", "Vocations Ministry", [
    { name: { vi: "Anh Trung", en: "Mr. Trung" }, phone: "(214) 713-7809" },
  ]),
  banNganh("ban-phat-trien-giao-xu", "Ban Phát Triển Giáo Xứ", "Parish Development Ministry", [
    { name: { vi: "Anh Hùng", en: "Mr. Hùng" }, phone: "(214) 926-9443" },
    { name: { vi: "Anh Peter", en: "Mr. Peter" }, phone: "(214) 797-5617" },
  ]),
  banNganh("ban-phim-anh", "Ban Phim Ảnh", "Media & Photography Ministry", [
    { name: { vi: "Anh Hùng", en: "Mr. Hùng" }, phone: "(214) 392-0922" },
  ]),
  banNganh(
    "ban-quang-cao-to-hiep-thong",
    "Ban Quảng Cáo tờ Hiệp Thông",
    "Bulletin Advertising Ministry",
    [{ name: { vi: "Chị Annie", en: "Ms. Annie" }, phone: "(214) 470-3509" }]
  ),
  banNganh("ban-thue-muon-hoi-truong", "Ban Thuê Mướn Hội Trường", "Hall Rental Ministry", [
    { name: { vi: "Chị Thu Thủy", en: "Mrs. Thu Thủy" }, phone: "(214) 403-7560" },
    { name: { vi: "Chị Bạch Phương", en: "Mrs. Bạch Phương" }, phone: "(469) 363-3650" },
    { name: { vi: "Chị Annie", en: "Ms. Annie" }, phone: "(214) 470-3509" },
  ]),
  banNganh("ban-trat-tu", "Ban Trật Tự", "Security Ministry", [
    { name: { vi: "Anh Hoàng", en: "Mr. Hoàng" }, phone: "(972) 948-3288" },
    { name: { vi: "Anh An", en: "Mr. An" }, phone: "(214) 404-0635" },
  ]),
  banNganh(
    "ban-xay-dung",
    "Ban Xây Dựng",
    "Building Committee",
    [{ name: { vi: "Anh Tuấn", en: "Mr. Tuấn" }, phone: "(214) 534-2126" }],
    [
      { src: xd1Img },
      {
        src: xd2Img,
        caption: {
          vi: "Anh Tuấn (trưởng ban) và Cha Dũng",
          en: "Mr. Tuấn (Chair) and Fr. Dũng",
        },
      },
    ],
    {
      vi: "Ban Xây Dựng, gồm các anh: anh Tuấn (trưởng ban), anh Thomas Thành, anh Xếp, anh Trung, anh Danh, anh Tiến, anh Đoan, đã miệt mài trong những năm qua để chuẩn bị cho công trình xây dựng.",
      en: "The Building Committee—Mr. Tuấn (Chair), Mr. Thomas Thành, Mr. Xếp, Mr. Trung, Mr. Danh, Mr. Tiến, and Mr. Đoan—has worked tirelessly over the years preparing for our parish construction.",
    }
  ),
  banNganh(
    "gia-dinh-chi-em-matta",
    "Gia Đình Chị Em Matta",
    "St. Martha Sisters",
    [{ name: { vi: "Chị Thuỷ", en: "Mrs. Thuỷ" }, phone: "(940) 395-9033" }],
    [{ src: mattaImg }]
  ),
  banNganh(
    "nhom-fiat",
    "Nhóm Fiat",
    "Fiat Group",
    [
      { name: { vi: "Chị Hiền", en: "Mrs. Hiền" }, phone: "(214) 536-7705" },
      { name: { vi: "Chị Mẫn", en: "Mrs. Mẫn" }, phone: "(469) 684-4683" },
    ],
    [{ src: fiatImg }]
  ),
  banNganh("nhom-thanh-giuse-tho", "Nhóm Thánh Giuse Thợ", "St. Joseph the Worker Group", [
    { name: { vi: "Anh Nam", en: "Mr. Nam" }, phone: "(214) 991-6863" },
  ]),
];

export const PARISH_COUNCIL_ITEMS: NestedGroupItem[] = [
  {
    slug: "ban-business-operations",
    category: "parish-council",
    name: { vi: "Ban Business Operations (BO)", en: "Business Operations (BO)" },
    contacts: [
      {
        name: {
          vi: "Chủ tịch: Chị Cecilia Dung (Business Manager)",
          en: "Chair: Ms. Cecilia Dung (Business Manager)",
        },
        phone: "(972) 822-9062",
      },
    ],
    images: [{ src: bo1Img }, { src: bo2Img }],
    closingNote: {
      vi: "Ban Business Operations Committee luôn thể hiện tinh thần đoàn kết và phục vụ",
      en: "The Business Operations Committee always demonstrates a spirit of unity and service.",
    },
  },
  {
    slug: "capital-campaign-committee",
    category: "parish-council",
    name: { vi: "Ban Vận Động Xây Dựng", en: "Capital Campaign Committee (CCC)" },
    contacts: [
      {
        name: { vi: "Chủ tịch: Anh Long", en: "Chair: Mr. Long" },
        phone: "469-682-7611",
      },
      {
        name: { vi: "Phó: Chị Dung", en: "Vice Chair: Ms. Dung" },
        phone: "972-822-9062",
      },
    ],
    images: [{ src: cccImg }],
    closingNote: {
      vi: "Cha Dũng và Ban Capital Campaign Committee (CCC) tổ chức các chương trình để gây quỹ cho giáo xứ.",
      en: "Fr. Dũng and the Capital Campaign Committee (CCC) organize programs to raise funds for the parish.",
    },
  },
  {
    slug: "hoi-dong-muc-vu",
    category: "parish-council",
    name: { vi: "Hội Đồng Mục Vụ", en: "Pastoral Council" },
    contacts: [
      {
        name: { vi: "Chủ tịch: Anh Phạm Anh Minh Alan", en: "Chair: Mr. Phạm Anh Minh Alan" },
        phone: "214-537-2521",
      },
      {
        name: { vi: "Phó: Anh Trần Tế Long", en: "Vice Chair: Mr. Trần Tế Long" },
        phone: "469-682-7611",
      },
      {
        name: { vi: "Phó: Chị Nguyễn Thị Thu Nga", en: "Vice Chair: Mrs. Nguyễn Thị Thu Nga" },
        phone: "214-223-2034",
      },
    ],
    members: [
      { vi: "Anh Nguyễn Xuân Hùng", en: "Mr. Nguyễn Xuân Hùng" },
      { vi: "Anh Vũ Huy Khanh", en: "Mr. Vũ Huy Khanh" },
      { vi: "Anh Peter Nguyen", en: "Mr. Peter Nguyen" },
      { vi: "Anh Phạm Quỳnh Thái", en: "Mr. Phạm Quỳnh Thái" },
      { vi: "Anh Nguyễn Duy Thịnh", en: "Mr. Nguyễn Duy Thịnh" },
      { vi: "Chị Têrêsa Trần Thu Thuỷ", en: "Mrs. Teresa Trần Thu Thuỷ" },
    ],
    images: [
      {
        src: hdmvImg,
        caption: {
          vi: "Hội đồng Mục vụ và Cha Dũng",
          en: "Pastoral Council and Fr. Dũng",
        },
      },
    ],
  },
  {
    slug: "hoi-dong-tai-chanh",
    category: "parish-council",
    name: { vi: "Hội Đồng Tài Chánh", en: "Finance Council" },
    showMembersLabel: false,
    members: [
      { vi: "Anh Phạm Hữu Tuấn, Chủ tịch", en: "Mr. Phạm Hữu Tuấn, Chair" },
      { vi: "Anh Trường Nguyễn, Phó Chủ tịch", en: "Mr. Trường Nguyễn, Vice Chair" },
      { vi: "Chị Vy Đăng, Thành Viên", en: "Ms. Vy Đăng, Member" },
      { vi: "Chị Nguyễn Thị Thu Nga, Thành Viên", en: "Mrs. Nguyễn Thị Thu Nga, Member" },
    ],
    images: [
      {
        src: taiChanhImg,
        caption: {
          vi: "Anh Tuấn, Anh Trường, Cha Dũng, Chị Nga và Chị Vy (từ trái qua) năm 2026",
          en: "Mr. Tuấn, Mr. Trường, Fr. Dũng, Mrs. Nga, and Ms. Vy (from left to right), 2026",
        },
      },
      {
        src: btcImg,
        caption: {
          vi: "Anh Paul, Chị Vy, Anh Tuấn và Anh Vương (từ trái qua) năm 2025",
          en: "Mr. Paul, Ms. Vy, Mr. Tuấn, and Mr. Vương (from left to right), 2025",
        },
      },
    ],
  },
  {
    slug: "hoi-dong-thuong-vu",
    category: "parish-council",
    name: { vi: "Hội Đồng Thường Vụ", en: "Executive Board" },
    contacts: [
      {
        name: { vi: "Anh Trần Tế Long", en: "Mr. Trần Tế Long" },
        phone: "469-682-7611",
      },
    ],
  },
];

export const CAC_KHOI_ITEMS: NestedGroupItem[] = [
  {
    slug: "khoi-phung-vu",
    category: "cac-khoi",
    name: { vi: "Khối Phụng Vụ", en: "Liturgy Division" },
    contacts: [
      {
        name: { vi: "Ban Cắm Hoa: Chị Nga", en: "Flower Ministry: Mrs. Nga" },
        phone: "(214) 223-2034",
      },
      {
        name: { vi: "Ban Dâng Hoa: Sơ Sương", en: "Flower Offering Ministry: Sr. Sương" },
        phone: "(512) 630-8694",
      },
      {
        name: { vi: "Ban Lễ Sinh: Chị Huyền", en: "Altar Servers Ministry: Mrs. Huyền" },
        phone: "(972) 974-0606",
        coContacts: [
          { name: { vi: "Sơ Sương", en: "Sr. Sương" }, phone: "(512) 630-8694" },
        ],
      },
      {
        name: {
          vi: "Ban Thừa Tác Viên TTNT: Anh Duy",
          en: "Extraordinary Ministers of Holy Communion: Mr. Duy",
        },
        phone: "(972) 369-4378",
      },
      {
        name: { vi: "Ban Usher: Chú Năng", en: "Usher Ministry: Mr. Năng" },
        phone: "(214) 673-8671",
      },
      {
        name: { vi: "Khối Phụng Vụ: Sơ Hà", en: "Liturgy Division: Sr. Hà" },
        phone: "(206) 643-1520",
      },
    ],
  },
  {
    slug: "khoi-giao-duc",
    category: "cac-khoi",
    name: { vi: "Khối Giáo Dục", en: "Education Division" },
    contacts: [
      {
        name: {
          vi: "Cha Tuyên Uý: Cha Thomas Hoàng Tô Kha",
          en: "Chaplain: Fr. Thomas Hoàng Tô Kha",
        },
        phone: "(469) 347-2856",
      },
      {
        name: { vi: "Ban Trợ Tá: Chị Phượng Vi", en: "Assistants Ministry: Ms. Phượng Vi" },
        phone: "(214) 402-0473",
      },
      {
        name: {
          vi: "Đoàn Thiếu Nhi Thánh Thể: Trưởng Quỳnh Anh",
          en: "Vietnamese Eucharistic Youth Movement: Leader Quỳnh Anh",
        },
        phone: "(469) 332-2633",
      },
      {
        name: {
          vi: "Giáo Lý Dự Tòng & Hôn Nhân: Thầy Minh",
          en: "RCIA & Marriage Preparation: Deacon Minh",
        },
        phone: "(972) 814-1046",
        coContacts: [
          {
            name: { vi: "Cô Lệ Hiền", en: "Mrs. Lệ Hiền" },
            phone: "(972) 740-6597",
            separator: { vi: "và", en: "and" },
          },
        ],
      },
      {
        name: { vi: "Giáo lý: Cô Bạch Phương", en: "Catechism: Mrs. Bạch Phương" },
        phone: "(469) 363-3650",
      },
      {
        name: { vi: "PCL: Thầy Trần Trung", en: "PCL: Mr. Trần Trung" },
        phone: "(214) 713-7809",
      },
      {
        name: { vi: "PTA: Anh Chị Patrick - Yến", en: "PTA: Mr. & Mrs. Patrick - Yến" },
        phone: "(214) 529-8128",
      },
      {
        name: { vi: "Việt Ngữ: Thầy Duy", en: "Vietnamese Language School: Mr. Duy" },
        phone: "(469) 543-7780",
      },
    ],
  },
  {
    slug: "doan-thanh-nien",
    category: "cac-khoi",
    name: { vi: "Đoàn Thanh Niên", en: "Youth Division" },
    documentTitle: {
      title: {
        vi: "NỘI QUY ĐOÀN THANH NIÊN THÁNH TÂM",
        en: "BYLAWS OF THE SACRED HEART YOUTH GROUP",
      },
      subtitle: {
        vi: "GIÁO XỨ THÁNH TÂM CHÚA GIÊSU",
        en: "SACRED HEART OF JESUS CHRIST PARISH",
      },
    },
    documentSections: [
      {
        heading: {
          vi: "I. DANH XƯNG & LINH ĐẠO",
          en: "I. NAME & SPIRITUALITY",
        },
        paragraphs: [
          {
            vi: "Đoàn Thanh Niên Thánh Tâm Chúa Giêsu (gọi tắt là Đoàn Thanh Niên Thánh Tâm) nhận Thánh Tâm Chúa Giêsu làm trung tâm đời sống thiêng liêng và mọi hoạt động của đoàn. Linh đạo của Đoàn là sống kết hiệp với Thánh Tâm Chúa Giêsu, kín múc nơi tình yêu và lòng thương xót của Người, noi gương Đức Maria trong đời sống khiêm nhường, vâng phục và tín thác, để lớn lên trong ơn thánh và trở nên chứng nhân của Tin Mừng.",
            en: "The Sacred Heart of Jesus Christ Youth Group (abbreviated as the Sacred Heart Youth Group) places the Sacred Heart of Jesus at the center of its spiritual life and all group activities. The spirituality of the Group is to live in union with the Sacred Heart of Jesus, drawing from His love and mercy, and imitating the Virgin Mary in humility, obedience, and trust, so as to grow in grace and become witnesses of the Gospel.",
          },
        ],
      },
      {
        heading: {
          vi: "II. MỤC ĐÍCH",
          en: "II. PURPOSE",
        },
        paragraphs: [
          {
            vi: "Đoàn quy tụ thanh niên Công giáo gốc Việt tại Hoa Kỳ nhằm:",
            en: "The Group gathers Vietnamese-American Catholic young adults in the United States in order to:",
          },
        ],
        bullets: [
          {
            vi: "Đào luyện đời sống đức tin, nhân bản và thiêng liêng.",
            en: "Form members in faith, human maturity, and spiritual life.",
          },
          {
            vi: "Xây dựng tình hiệp thông và nâng đỡ nhau trong đời sống Kitô hữu.",
            en: "Build communion and support one another in Christian living.",
          },
          {
            vi: "Gìn giữ và phát huy đức tin cùng truyền thống Công giáo Việt Nam.",
            en: "Preserve and promote the Catholic faith and Vietnamese Catholic traditions.",
          },
          {
            vi: "Đào tạo những người trẻ dấn thân phục vụ Giáo Hội, Gia Đình và Xã Hội.",
            en: "Form young people committed to serving the Church, Family, and Society.",
          },
        ],
      },
      {
        heading: {
          vi: "III. TÔN CHỈ",
          en: "III. GUIDING PRINCIPLES",
        },
        bullets: [
          {
            vi: "Sống Đức Tin theo giáo huấn của Hội Thánh.",
            en: "Live Faith according to the teachings of the Church.",
          },
          {
            vi: "Sống Đức Ái theo gương Thánh Tâm Chúa Giêsu.",
            en: "Live Charity after the example of the Sacred Heart of Jesus.",
          },
          {
            vi: "Sống Phục Vụ với tinh thần quảng đại và trách nhiệm.",
            en: "Live Service with generosity and responsibility.",
          },
          {
            vi: "Sống Hiệp Thông trong gia đình, giáo xứ và cộng đồng.",
            en: "Live Communion within the family, parish, and community.",
          },
        ],
      },
      {
        heading: {
          vi: "IV. ĐIỀU KIỆN GIA NHẬP",
          en: "IV. MEMBERSHIP REQUIREMENTS",
        },
        bullets: [
          {
            vi: "Là thanh niên từ 18 tuổi trở lên.",
            en: "Be a young adult aged 18 or older.",
          },
          {
            vi: "Tôn trọng đức tin Công giáo, tôn chỉ và nội quy của Đoàn.",
            en: "Respect the Catholic faith, guiding principles, and bylaws of the Group.",
          },
          {
            vi: "Sẵn sàng tham gia các sinh hoạt, chương trình đào tạo và hoạt động của Đoàn.",
            en: "Be willing to participate in the Group's gatherings, formation programs, and activities.",
          },
          {
            vi: "Có thiện chí học hỏi, rèn luyện bản thân và xây dựng tinh thần hiệp nhất.",
            en: "Have goodwill to learn, grow personally, and foster a spirit of unity.",
          },
        ],
      },
      {
        heading: {
          vi: "V. BỔN MẠNG",
          en: "V. PATRON",
        },
        paragraphs: [
          {
            vi: "Đoàn nhận Thánh Tâm Chúa Giêsu làm Thánh Hiệu và chọn thánh … làm bổn mạng",
            en: "The Group takes the Sacred Heart of Jesus as its title and chooses Saint … as its patron.",
          },
        ],
      },
      {
        heading: {
          vi: "VI. QUYỀN LỢI - TRÁCH NHIỆM - KỶ LUẬT",
          en: "VI. RIGHTS - RESPONSIBILITIES - DISCIPLINE",
        },
        subsections: [
          {
            heading: { vi: "1. Quyền lợi", en: "1. Rights" },
            bullets: [
              {
                vi: "Tham gia mọi sinh hoạt của Đoàn.",
                en: "Participate in all activities of the Group.",
              },
              {
                vi: "Được đào luyện về đời sống đức tin, nhân bản và kỹ năng.",
                en: "Receive formation in faith, human development, and practical skills.",
              },
              {
                vi: "Được đồng hành, nâng đỡ và phát triển trong cộng đoàn.",
                en: "Be accompanied, supported, and nurtured within the community.",
              },
            ],
          },
          {
            heading: { vi: "2. Trách nhiệm", en: "2. Responsibilities" },
            bullets: [
              {
                vi: "Sống theo tôn chỉ và linh đạo của Đoàn.",
                en: "Live according to the guiding principles and spirituality of the Group.",
              },
              {
                vi: "Tham gia tích cực các sinh hoạt và hoạt động phục vụ.",
                en: "Actively participate in gatherings and service activities.",
              },
              {
                vi: "Góp phần xây dựng tinh thần hiệp nhất và yêu thương.",
                en: "Contribute to building a spirit of unity and love.",
              },
            ],
          },
          {
            heading: { vi: "3. Kỷ luật", en: "3. Discipline" },
            bullets: [
              {
                vi: "Tôn trọng nội quy và quyết định của Ban Điều hành.",
                en: "Respect the bylaws and decisions of the Executive Committee.",
              },
              {
                vi: "Giữ gìn sự hiệp nhất, tránh mọi hành vi gây chia rẽ hoặc làm ảnh hưởng đến uy tín của Đoàn.",
                en: "Preserve unity and avoid any actions that cause division or harm the reputation of the Group.",
              },
              {
                vi: "Trường hợp vi phạm sẽ được nhắc nhở; nếu tái phạm hoặc vi phạm nghiêm trọng, Ban Điều hành sẽ xem xét và có biện pháp xử lý thích hợp.",
                en: "In cases of violation, a reminder will be given; if repeated or serious, the Executive Committee will review the matter and take appropriate action.",
              },
            ],
          },
        ],
      },
      {
        heading: {
          vi: "VII. HOẠT ĐỘNG",
          en: "VII. ACTIVITIES",
        },
        bullets: [
          {
            vi: "Học hỏi Kinh Thánh, giáo lý và giáo huấn của Hội Thánh.",
            en: "Study Sacred Scripture, catechism, and the teachings of the Church.",
          },
          {
            vi: "Tổ chức các chương trình đào tạo nhân bản, kỹ năng sống và kỹ năng lãnh đạo.",
            en: "Organize human formation, life skills, and leadership training programs.",
          },
          {
            vi: "Thực hiện các công tác bác ái, từ thiện và phục vụ cộng đồng.",
            en: "Carry out works of charity, outreach, and community service.",
          },
          {
            vi: "Cộng tác và hỗ trợ các sinh hoạt mục vụ của giáo xứ.",
            en: "Collaborate with and support the pastoral activities of the parish.",
          },
          {
            vi: "Tổ chức sinh hoạt văn nghệ, thể thao, dã ngoại và giao lưu.",
            en: "Organize cultural, sports, outdoor, and fellowship activities.",
          },
          {
            vi: "Đồng hành, thăm hỏi và nâng đỡ các thành viên khi gặp khó khăn.",
            en: "Accompany, visit, and support members in times of difficulty.",
          },
          {
            vi: "Gìn giữ tiếng Việt, văn hóa và truyền thống Công giáo Việt Nam.",
            en: "Preserve the Vietnamese language, culture, and Catholic traditions.",
          },
          {
            vi: "Tổ chức các hoạt động truyền giáo và mời gọi thanh niên tham gia đời sống Giáo Hội.",
            en: "Organize evangelization activities and invite young adults to participate in the life of the Church.",
          },
        ],
      },
      {
        heading: {
          vi: "VIII. TỔ CHỨC VÀ SINH HOẠT",
          en: "VIII. ORGANIZATION AND GATHERINGS",
        },
        subsections: [
          {
            heading: { vi: "1. Sinh hoạt", en: "1. Gatherings" },
            bullets: [
              {
                vi: "Họp mặt định kỳ mỗi tháng một lần.",
                en: "Regular monthly meetings.",
              },
              {
                vi: "Cầu nguyện chung, tham dự Thánh lễ và chầu Thánh Thể.",
                en: "Communal prayer, participation in Mass, and Eucharistic Adoration.",
              },
              {
                vi: "Tĩnh tâm hằng năm, đặc biệt trước lễ bổn mạng.",
                en: "Annual retreats, especially before the patronal feast.",
              },
              {
                vi: "Các chương trình đặc biệt được tổ chức theo kế hoạch hằng năm hoặc theo nhu cầu mục vụ của giáo xứ.",
                en: "Special programs organized according to the annual plan or the pastoral needs of the parish.",
              },
            ],
          },
          {
            heading: { vi: "2. Cơ cấu tổ chức", en: "2. Organizational Structure" },
            bullets: [
              {
                vi: "Linh hướng: Linh mục Quản nhiệm hoặc Linh mục được bổ nhiệm.",
                en: "Spiritual Director: The Pastor or an appointed priest.",
              },
              {
                vi: "Ban Điều hành gồm: Đoàn trưởng, Phó Đoàn trưởng, Thư ký và Thủ quỹ.",
                en: "Executive Committee: President, Vice President, Secretary, and Treasurer.",
              },
              {
                vi: "Khi cần thiết, Ban Điều hành có thể thành lập các ban chuyên trách để phục vụ các hoạt động của Đoàn.",
                en: "When needed, the Executive Committee may establish specialized subcommittees to serve the Group's activities.",
              },
            ],
          },
        ],
      },
      {
        heading: {
          vi: "IX. KHẨU HIỆU ĐOÀN",
          en: "IX. GROUP MOTTO",
        },
        quote: {
          vi: "“SỐNG TRONG TÌNH YÊU – PHỤC VỤ TRONG HIỆP NHẤT”",
          en: "“LIVE IN LOVE – SERVE IN UNITY”",
        },
      },
    ],
  },
  {
    slug: "doan-lien-minh-thanh-tam",
    category: "cac-khoi",
    name: { vi: "Đoàn Liên Minh Thánh Tâm", en: "Sacred Heart League" },
    ...LMTT_DETAILS,
  },
];

export const CA_DOAN_ITEMS: NestedGroupItem[] = [
  {
    slug: "ca-doan-phuc-sinh",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Phục Sinh", en: "Resurrection Choir" },
    contacts: [{ name: { vi: "Anh Hiệp", en: "Mr. Hiệp" }, phone: "(214) 636-6575" }],
  },
  {
    slug: "ca-doan-ngoi-loi",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Ngôi Lời", en: "The Word Choir" },
    contacts: [{ name: { vi: "Anh Khanh", en: "Mr. Khanh" }, phone: "(469) 371-3988" }],
  },
  {
    slug: "ca-doan-chua-ba-ngoi",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Chúa Ba Ngôi", en: "Holy Trinity Choir" },
    contacts: [{ name: { vi: "Anh Phước", en: "Mr. Phước" }, phone: "(214) 402-0614" }],
  },
  {
    slug: "ca-doan-seraphim",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Seraphim", en: "Seraphim Choir" },
    contacts: [{ name: { vi: "Sơ Hiền", en: "Sr. Hiền" } }],
  },
  {
    slug: "ca-doan-thuong-xot",
    category: "ca-doan",
    name: { vi: "Ca Đoàn Thương Xót", en: "Divine Mercy Choir" },
    contacts: [{ name: { vi: "Anh Cư", en: "Mr. Cư" }, phone: "(469) 733-0533" }],
  },
];

export const MAU_DON_ITEMS: NestedGroupItem[] = [
  {
    slug: "don-gia-nhap-giao-xu",
    category: "mau-don",
    name: { vi: "Đơn Gia Nhập Giáo Xứ", en: "Parish Registration Form" },
    pdfUrl: donGiaNhapGxPdf,
  },
  {
    slug: "don-xin-rua-toi-tre-em",
    category: "mau-don",
    name: { vi: "Đơn Xin Rửa Tội Trẻ Em", en: "Infant Baptism Form" },
    pdfUrl: donRuaToiTreEmPdf,
  },
  {
    slug: "don-chuong-trinh-le-an-tang",
    category: "mau-don",
    name: { vi: "Đơn - Chương Trình Lễ An Táng", en: "Funeral Mass Program Form" },
    pdfUrl: donAnTangPdf,
  },
  {
    slug: "phieu-gia-nhap-lien-minh-thanh-tam",
    category: "mau-don",
    name: {
      vi: "Phiếu Gia Nhập Đoàn Liên Minh Thánh Tâm",
      en: "Sacred Heart League Membership Form",
    },
    pdfUrl: phieuLmttPdf,
  },
  {
    slug: "doi-dia-chi",
    category: "mau-don",
    name: {
      vi: "Đổi Địa Chỉ",
      en: "Change of Address",
    },
    pdfUrl: donDoiDiaChiPdf,
  },
];
