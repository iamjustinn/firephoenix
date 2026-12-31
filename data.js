const SHEET_MEMBERS = [
  { name: "Trình Nguyễn Tuấn Thành", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Thị Mỹ Huyền", title: "Gold Producer", slogan: "Biến không thành có, biến khó thành dễ Biến cái không thể thành cái có thể", portrait: "picture/avt/01-Trình-Nguyễn-Tuấn-Thành.jpg" },
  { name: "Nguyễn Hoàng Hiệp", birthday: "", gender: "Nam", ada: "", sponsor: "Trình Nguyễn Tuấn Thành", title: "Gold Producer", slogan: "", portrait: "picture/avt/02-Nguyễn-Hoàng-Hiệp.jpg" },
  { name: "Nguyễn Lưu Hoàng Bảo", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Hoàng Hiệp", title: "Bronze 18%", slogan: "", portrait: "picture/avt/03-Nguyễn-Lưu-Hoàng-Bảo.jpg" },
  { name: "Nguyễn Hoàng Triết", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Hoàng Hiệp", title: "Leader 6%", slogan: "", portrait: "picture/avt/04-Nguyễn-Hoàng-Triết.jpg" },
  { name: "Hồ Xuân Hồng Hạnh", birthday: "", gender: "Nữ", ada: "", sponsor: "Nguyễn Lưu Hoàng Bảo", title: "Leader 12%", slogan: "", portrait: "picture/avt/05-Hồ-Xuân-Hồng-Hạnh.jpg" },
  { name: "Lâm Hải My", birthday: "", gender: "Nữ", ada: "", sponsor: "Hồ Xuân Hồng Hạnh", title: "Leader 9%", slogan: "", portrait: "picture/avt/06-Lâm-Hải-My.avif" },
  { name: "Nguyễn Phú Nhuận", birthday: "", gender: "Nam", ada: "", sponsor: "Lâm Hải My", title: "Leader 9%", slogan: "", portrait: "picture/avt/07-Nguyễn-Phú-Nhuận.jpg" },
  { name: "Châu Trần Quốc Khang", birthday: "", gender: "Nam", ada: "", sponsor: "Lâm Hải My", title: "Leader 6%", slogan: "", portrait: "picture/avt/08-Châu-Trần-Quốc-Khang.avif" },
  { name: "Ngô Minh Khánh", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Phú Nhuận", title: "Leader 6%", slogan: "", portrait: "picture/avt/09-Ngô-Minh-Khánh.jpg" },
  { name: "Nguyễn Huỳnh Bích Trâm", birthday: "", gender: "Nữ", ada: "", sponsor: "Ngô Minh Khánh", title: "Leader 6%", slogan: "", portrait: "picture/avt/10-Nguyễn-Huỳnh-Bích-Trâm.jpg" },
  { name: "Hà Ngọc Xuyến", birthday: "", gender: "Nữ", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", slogan: "", portrait: "" },
  { name: "Lê Minh Thắng", birthday: "", gender: "Nam", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", slogan: "", portrait: "" },
  { name: "Nguyễn Ngọc Hảo", birthday: "", gender: "Nam", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", slogan: "", portrait: "" },
  { name: "Nguyễn Đình Tiến Đạt", birthday: "", gender: "Nam", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", slogan: "", portrait: "" },
  { name: "Tiền Thị Nhựt Linh", birthday: "", gender: "Nữ", ada: "", sponsor: "Châu Trần Quốc Khang", title: "ABO", slogan: "", portrait: "" },
  { name: "Vũ Châu Giang", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Lưu Hoàng Bảo", title: "Bronze", slogan: "", portrait: "" },
  { name: "Mai Anh Khoa", birthday: "", gender: "Nam", ada: "", sponsor: "Vũ Châu Giang", title: "Leader 12%", slogan: "", portrait: "" },
  { name: "Lý Kim Bảo", birthday: "", gender: "Nam", ada: "", sponsor: "Vũ Châu Giang", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Vũ Võ Châu Nương", birthday: "", gender: "Nữ", ada: "", sponsor: "Vũ Châu Giang", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Bùi Hoàng Gia Phúc", birthday: "", gender: "Nam", ada: "", sponsor: "Vũ Võ Châu Nương", title: "ABO", slogan: "", portrait: "" },
  { name: "Mai Anh Tuấn", birthday: "", gender: "Nam", ada: "", sponsor: "Mai Anh Khoa", title: "Leader 12%", slogan: "", portrait: "" },
  { name: "Nguyễn Văn Long", birthday: "", gender: "Nam", ada: "", sponsor: "Mai Anh Tuấn", title: "Leader 9%", slogan: "", portrait: "" },
  { name: "Phạm Gia Khánh", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Văn Long", title: "ABO", slogan: "", portrait: "" },
  { name: "Nguyễn Trung Tín", birthday: "", gender: "Nam", ada: "", sponsor: "Phạm Gia Khánh", title: "ABO", slogan: "", portrait: "" },
  { name: "Nguyễn Thành Nam", birthday: "", gender: "Nam", ada: "", sponsor: "Mai Anh Tuấn", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Nguyễn Khắc Tiến", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Thành Nam", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Trà Thị Mỹ Duyên", birthday: "", gender: "Nữ", ada: "", sponsor: "Trình Nguyễn Tuấn Thành", title: "Leader 12%", slogan: "", portrait: "" },
  { name: "Nguyễn Thị Anh Thơ", birthday: "", gender: "Nữ", ada: "", sponsor: "Trà Thị Mỹ Duyên", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Phạm Đan Huy", birthday: "", gender: "Nam", ada: "", sponsor: "Trà Thị Mỹ Duyên", title: "Leader %", slogan: "", portrait: "" },
  { name: "Mạc Anh Hào", birthday: "", gender: "Nam", ada: "", sponsor: "Trình Nguyễn Tuấn Thành", title: "Leader 9%", slogan: "", portrait: "" },
  { name: "Đinh Khánh Toàn", birthday: "", gender: "Nam", ada: "", sponsor: "Mạc Anh Hào", title: "Leader 9%", slogan: "", portrait: "" },
  { name: "Phạm Minh Thuận", birthday: "", gender: "Nam", ada: "", sponsor: "Đinh Khánh Toàn", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Hồ Hồng Phúc", birthday: "", gender: "Nam", ada: "", sponsor: "Đinh Khánh Toàn", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Võ Hàn Bách", birthday: "", gender: "Nam", ada: "", sponsor: "Đinh Khánh Toàn", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Nguyễn Phạm Kim Thư", birthday: "", gender: "Nữ", ada: "", sponsor: "Mạc Anh Hào", title: "ABO", slogan: "", portrait: "" },
  { name: "Huỳnh Hữu Hoài", birthday: "", gender: "Nam", ada: "", sponsor: "Mạc Anh Hào", title: "ABO", slogan: "", portrait: "" },
  { name: "Nguyễn Văn Quốc", birthday: "", gender: "Nam", ada: "", sponsor: "Trình Nguyễn Tuấn Thành", title: "Bronze", slogan: "", portrait: "" },
  { name: "Nguyễn Minh Hiếu", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Văn Quốc", title: "Leader 9%", slogan: "", portrait: "" },
  { name: "Hà Tấn Đạt", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Minh Hiếu", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Nguyễn Thanh Quang Nhật", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Văn Quốc", title: "Leader 12%", slogan: "", portrait: "" },
  { name: "Phạm Lý Thành Văn", birthday: "", gender: "Nữ", ada: "", sponsor: "Nguyễn Thanh Quang Nhật", title: "Leader 12%", slogan: "", portrait: "" },
  { name: "Nguyễn Hoàng Huy", birthday: "", gender: "Nam", ada: "", sponsor: "Phạm Lý Thành Văn", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Nguyễn Duy Khang", birthday: "", gender: "Nam", ada: "", sponsor: "Phạm Lý Thành Văn", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Phan Hoàng Gia Bảo", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Duy Khang", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Thành Thanh Phong", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Hoàng Triết", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Nguyễn Anh Quân", birthday: "", gender: "Nam", ada: "", sponsor: "Nguyễn Phú Nhuận", title: "Leader 6%", slogan: "", portrait: "" },
  { name: "Lê Phúc Tiến", birthday: "", gender: "Nam", ada: "", sponsor: "Thành Thanh Phong", title: "ABO", slogan: "", portrait: "" },
];

const GOOGLE_SHEET_ID = "1TUcZ_NhzNWUM-p31BsulAOP0rm770tieNWwCPWhfACs";
const GOOGLE_SHEET_QUERY = "select A,B,C,D,E,F,G,H";
const SHEET_SYNC_INTERVAL = 5 * 60 * 1000;

const FIRE_PHOENIX_DATA = {
  organization: {
    name: "Fire Phoenix",
    shortName: "FP",
    slogan: "Đoàn Kết - Tự Chủ - Bá Chủ",
    mission:
      "Xây dựng một cộng đồng kinh doanh bền vững, nơi mỗi thành viên được hỗ trợ để phát triển năng lực, tạo giá trị và lan tỏa cuộc sống tốt đẹp hơn.",
    vision:
      "Xây dựng đội nhóm kinh doanh hiệu quả",
    founded: "Tháng 4/2025",
    memberCount: String(SHEET_MEMBERS.length),
  },

  leaders: SHEET_MEMBERS.slice(0, 2).map((member) => ({
    ...member,
    role: "Đồng sáng lập & Lãnh đạo",
  })),

  members: SHEET_MEMBERS.slice(2).map((member, index) => ({
    ...member,
    role: "Thành viên Fire Phoenix",
    number: index + 1,
  })),

  timeline: [
    {
      date: "4/2025",
      title: "Fire Phoenix chính thức được thành lập",
      description:
        "Doanh nghiệp được khởi tạo bởi hai lãnh đạo Trình Nguyễn Tuấn Thành và Nguyễn Hoàng Hiệp, với định hướng xây dựng một cộng đồng kinh doanh mạng chuyên nghiệp và bền vững.",
    },
    {
      date: "8/2026",
      title: "Thay đổi lớn",
      description:
        "Từ tầm nhìn chiến lược của các Lãnh Đạo, Fire Phoenix đã có những sự chuyển đổi nhằm phát triển lớn mạnh hơn nữa",
    },
    {
      date: "12/2026",
      title: "Cộng đồng có hơn 60 thành viên",
      description:
        "Đến tháng 12/2026, Fire Phoenix đã phát triển với hơn 60 thành viên và tiếp tục mở rộng mạng lưới.",
    },
    {
      date: "27/12/2026",
      title: "Team Building Thủy Châu",
      description:
        "Các thành viên Fire Phoenix cùng tham gia hoạt động Team Building tại Thủy Châu.",
      images: [
        {
          src: "picture/IMG_20261228_103739 (1).jpg",
          alt: "Các thành viên Fire Phoenix trong buổi gặp mặt",
          caption: "Year End Party",
        },
        {
          src: "picture/IMG_20261228_104011.jpg",
          alt: "Tập thể Fire Phoenix tại Thủy Châu",
          caption: "Cùng nhau khám phá Thủy Châu",
        },
        {
          src: "picture/IMG_20261228_104022.jpg",
          alt: "Các thành viên Fire Phoenix chụp ảnh trên cầu",
          caption: "Lưu giữ kỷ niệm bên nhau",
        },
        {
          src: "picture/IMG_20261228_104043.jpg",
          alt: "Hoạt động ngoài trời của Fire Phoenix",
          caption: "Một ngày tràn đầy năng lượng",
        },
      ],
    },
  ],

  documents: [
    {
      title: "KIM TỨ ĐỒ",
      description: "Tài liệu kinh doanh trong thư mục tailieu.",
      file: "tailieu/KIM TỨ ĐỒ_1.pptx",
      type: "PPTX",
    },
    {
      title: "OPP BỘI TĂNG",
      description: "Tài liệu kinh doanh trong thư mục tailieu.",
      file: "tailieu/OPP BỘI TĂNG.pptx",
      type: "PPTX",
    },
    {
      title: "OPP WW 2026 - FINAL",
      description: "Tài liệu kinh doanh trong thư mục tailieu.",
      file: "tailieu/OPP_WW_2026-FINAL.pptx",
      type: "PPTX",
    },
  ],

  historyImages: [
    {
      src: "picture/lichsu/487942513_1119425933200824_4781564355743134693_n.jpg",
      alt: "Hình ảnh hoạt động cộng đồng Fire Phoenix",
      caption: "Khoảnh khắc hoạt động cộng đồng",
    },
    {
      src:
        "picture/lichsu/1782962746945_7714240653536249770_g8861747819954545503_8ca9ebb9a4c54ce11d6b8b339f134105.jpg",
      alt: "Hình ảnh sự kiện Fire Phoenix",
      caption: "Hành trình cùng nhau phát triển",
    },
  ],

  contact: {
    firePhoenix: {
      address: "",
      phone: "",
      email: "",
      facebook: "",
      zalo: "",
    },
    amwayVietnam: {
      name: "Công ty TNHH Amway Việt Nam",
      address:
        "410B-C-D Nguyễn Thị Minh Khai, Phường Bàn Cờ, TP. Hồ Chí Minh, Việt Nam",
      phone: "1800-1700",
      email: "vnhelpdesk@amway.com.vn",
      website: "https://www.amway.com.vn/",
      amwayNow: "https://amwaynow.com.vn/",
    },
  },
};

function normalizeSheetRows(rows) {
  return rows
    .map((row) => {
      const getValue = (index) => {
        const cell = row.c && row.c[index];
        return cell && cell.v !== undefined && cell.v !== null
          ? String(cell.v).trim()
          : "";
      };
      return {
        name: getValue(0),
        birthday: getValue(1),
        gender: getValue(2),
        ada: getValue(3),
        sponsor: getValue(4),
        title: getValue(5),
        portrait: getValue(6),
        slogan: getValue(7),
      };
    })
    .filter(
      (person) =>
        person.name && person.name !== "Họ Tên" && person.name !== "Fire Phoenix"
    );
}

function applySheetMembers(rows) {
  const normalized = normalizeSheetRows(rows);
  if (!normalized.length) return false;

  FIRE_PHOENIX_DATA.leaders = normalized.slice(0, 2).map((member) => ({
    ...member,
    role: "Đồng sáng lập & Lãnh đạo",
  }));

  FIRE_PHOENIX_DATA.members = normalized.slice(2).map((member, index) => ({
    ...member,
    role: "Thành viên Fire Phoenix",
    number: index + 1,
  }));

  FIRE_PHOENIX_DATA.organization.memberCount = String(normalized.length);
  return true;
}

function parseSheetResponse(response) {
  if (!response || !response.table || !Array.isArray(response.table.rows)) {
    throw new Error("Google Sheet response is invalid.");
  }
  return normalizeSheetRows(response.table.rows);
}

function syncSheetMembers() {
  return new Promise((resolve) => {
    const callbackName = `__firePhoenixSheetCallback_${Date.now()}`;
    const script = document.createElement("script");
    const timeout = window.setTimeout(() => {
      cleanup();
      resolve(false);
    }, 12000);

    function cleanup() {
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
    }

    window[callbackName] = (response) => {
      try {
        const rows = parseSheetResponse(response);
        const updated = applySheetMembers(rows);
        cleanup();
        resolve(updated);
      } catch (error) {
        cleanup();
        resolve(false);
      }
    };

    script.onerror = () => {
      cleanup();
      resolve(false);
    };
    script.src =
      `https://docs.google.com/spreadsheets/d/${GOOGLE_SHEET_ID}/gviz/tq` +
      `?tqx=out:json;responseHandler:${callbackName}` +
      `&tq=${encodeURIComponent(GOOGLE_SHEET_QUERY)}`;
    document.head.appendChild(script);
  });
}

function startSheetSync(onUpdate) {
  onUpdate();
  syncSheetMembers().then(onUpdate);
  window.setInterval(() => {
    syncSheetMembers().then(onUpdate);
  }, SHEET_SYNC_INTERVAL);
}

function updateMemberCount() {
  const target = document.querySelector("[data-member-count]");
  if (target) {
    target.textContent = FIRE_PHOENIX_DATA.organization.memberCount;
  }
}

function getInitials(name) {
  if (!name) return "FP";
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function portraitMarkup(person, className = "") {
  if (person.portrait) {
    return `<img class="${className} portrait-image" src="${encodeURI(person.portrait)}" alt="Chân dung ${person.name}" referrerpolicy="no-referrer" onerror="this.onerror=null;this.src='picture/logo doanh nghiep.jpg'">`;
  }
  return `<div class="${className} avatar" aria-hidden="true">${getInitials(person.name)}</div>`;
}

function renderDetail(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;

  const params = new URLSearchParams(window.location.search);
  const type = params.get("type");
  const id = params.get("id");
  let person;
  let backHref;
  let backLabel;

  if (type === "leader") {
    person = FIRE_PHOENIX_DATA.leaders[Number(id)];
    backHref = "trangchu.html";
    backLabel = "Về trang chủ";
  } else if (type === "member") {
    const memberNumber = Number(id);
    if (
      Number.isInteger(memberNumber) &&
      memberNumber >= 1 &&
      memberNumber <= FIRE_PHOENIX_DATA.members.length
    ) {
      const member = FIRE_PHOENIX_DATA.members[memberNumber - 1];
      person = {
        ...member,
        name: member.name || `Thành viên ${String(memberNumber).padStart(2, "0")}`,
      };
      backHref = "thanhvien.html";
      backLabel = "Về danh sách thành viên";
    }
  }

  if (!person) {
    target.innerHTML = `
      <article class="content-card">
        <h2>Không tìm thấy thông tin</h2>
        <p>Liên kết chi tiết không hợp lệ hoặc dữ liệu chưa được cập nhật.</p>
        <a class="back-link" href="trangchu.html">← Về trang chủ</a>
      </article>
    `;
    return;
  }

  target.innerHTML = `
    <div class="detail-layout reveal">
      <aside class="detail-profile">
        ${portraitMarkup(person, "detail-profile-avatar")}
        <span class="role">${person.role}</span>
        <h2>${person.name}</h2>
        <p>${valueOrEmpty(person.slogan)}</p>
      </aside>
      <article class="detail-info">
        <p class="eyebrow">Hồ sơ thành viên</p>
        <h2>Thông tin chi tiết</h2>
        <p>Thông tin được tập trung tại dữ liệu của website. Các mục chưa cập nhật sẽ được điền khi bạn bổ sung dữ liệu.</p>
        <div class="detail-grid">
          <div class="detail-item"><span>Họ và tên</span><strong>${person.name}</strong></div>
          <div class="detail-item"><span>Vai trò</span><strong>${person.role}</strong></div>
          <div class="detail-item"><span>Giới tính</span><strong>${valueOrEmpty(person.gender)}</strong></div>
          <div class="detail-item"><span>Ngày sinh</span><strong>${valueOrEmpty(person.birthday)}</strong></div>
          <div class="detail-item"><span>Mã ADA</span><strong>${valueOrEmpty(person.ada)}</strong></div>
          <div class="detail-item"><span>Bảo trợ</span><strong>${valueOrEmpty(person.sponsor)}</strong></div>
          <div class="detail-item"><span>Danh hiệu</span><strong>${valueOrEmpty(person.title)}</strong></div>
        </div>
        <a class="back-link" href="${backHref}">← ${backLabel}</a>
      </article>
    </div>
  `;
}

function valueOrEmpty(value) {
  return value ? value : '<span class="empty-value">Chưa cập nhật</span>';
}

function buildNav(activePage) {
  const pages = [
    ["trangchu", "Trang chủ", "trangchu.html"],
    ["lichsu", "Lịch sử", "lichsu.html"],
    ["thanhvien", "Thành viên", "thanhvien.html"],
    ["dulieu", "Dữ liệu", "dulieu.html"],
    ["lienhe", "Liên hệ", "lienhe.html"],
  ];

  return `
    <div class="container nav">
      <a class="brand" href="trangchu.html" aria-label="Fire Phoenix - Trang chủ">
        <img src="picture/logo doanh nghiep.jpg" alt="Logo Fire Phoenix">
        <span class="brand-text">Fire Phoenix</span>
      </a>
      <button class="menu-button" type="button" aria-label="Mở menu" aria-expanded="false">☰</button>
      <ul class="nav-links">
        ${pages
          .map(
            ([key, label, href]) =>
              `<li><a href="${href}" class="${activePage === key ? "active" : ""}">${label}</a></li>`
          )
          .join("")}
      </ul>
    </div>
  `;
}

function buildFooter() {
  return `
    <div class="container footer-grid">
      <p>© ${new Date().getFullYear()} Fire Phoenix. Cùng phát triển bền vững.</p>
      <div class="footer-links">
        <a href="trangchu.html">Trang chủ</a>
        <a href="lienhe.html">Liên hệ</a>
        <a href="https://www.amway.com.vn/" target="_blank" rel="noopener">Amway Việt Nam</a>
      </div>
    </div>
  `;
}

function initializeShell(activePage) {
  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");
  if (header) {
    header.innerHTML = buildNav(activePage);
    const menuButton = header.querySelector(".menu-button");
    const navLinks = header.querySelector(".nav-links");
    let pageNavigationStarted = false;

    menuButton.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          link.target
        ) {
          return;
        }

        if (pageNavigationStarted) {
          event.preventDefault();
          return;
        }

        const destination = new URL(link.href, window.location.href);
        if (destination.origin !== window.location.origin) return;

        event.preventDefault();
        pageNavigationStarted = true;
        document.body.classList.remove("page-entering");

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          window.location.assign(destination.href);
          return;
        }

        document.body.classList.add("page-leaving");
        window.setTimeout(() => window.location.assign(destination.href), 280);
      });
    });
  }
  if (footer) footer.innerHTML = buildFooter();

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("page-leaving");
  });

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.body.classList.add("page-entering");
    window.setTimeout(() => document.body.classList.remove("page-entering"), 500);
  }

  document.querySelectorAll(".hero, .page-hero, .detail-hero").forEach((hero) => {
    if (hero.querySelector(".phoenix-watermark")) return;
    const watermark = document.createElement("img");
    watermark.className = "phoenix-watermark";
    watermark.src = "picture/logo doanh nghiep.jpg";
    watermark.alt = "";
    watermark.setAttribute("aria-hidden", "true");
    hero.appendChild(watermark);
  });
}

function renderLeaders(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = FIRE_PHOENIX_DATA.leaders
    .map(
      (leader, index) => `
        <article class="leader-card home-leader-card reveal">
          <div class="home-leader-portrait">${portraitMarkup(leader, "leader-avatar")}</div>
          <div class="home-leader-copy">
            <h3>${leader.name}</h3>
            <span class="role">${leader.role}</span>
            ${leader.title ? `<p class="home-leader-title">${leader.title}</p>` : ""}
            ${leader.slogan ? `<p class="home-leader-slogan">“${leader.slogan}”</p>` : ""}
            <a class="detail-link" href="chitiet.html?type=leader&id=${index}">Xem thông tin chi tiết</a>
          </div>
        </article>
      `
    )
    .join("");
}

function renderTimeline(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = FIRE_PHOENIX_DATA.timeline
    .map(
      (item) => `
        <article class="timeline-item reveal">
          <div class="timeline-date">${valueOrEmpty(item.date)}</div>
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-card">
            <h3>${valueOrEmpty(item.title)}</h3>
            <p>${valueOrEmpty(item.description)}</p>
            ${
              item.images && item.images.length
                ? `<details class="timeline-moment">
                    <summary>Xem ${item.images.length} hình ảnh</summary>
                    <div class="timeline-photo-grid">
                      ${item.images
                        .map(
                          (image) => `
                            <figure class="timeline-photo">
                              <img src="${encodeURI(image.src)}" alt="${image.alt}" loading="lazy">
                              <figcaption>${image.caption}</figcaption>
                            </figure>
                          `
                        )
                        .join("")}
                    </div>
                  </details>`
                : ""
            }
          </div>
        </article>
      `
    )
    .join("");
}

function renderMembers(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const previousQuery = target.querySelector("#member-search")?.value || "";
  const leaderCards = FIRE_PHOENIX_DATA.leaders
    .map(
      (member, index) => `
        <article class="member-card reveal">
          <div class="portrait-frame">${portraitMarkup(member, "member-avatar")}</div>
          <div class="member-card-body">
            <span class="role">${member.role}</span>
            <h3>${member.name}</h3>
            ${member.slogan ? `<p>${member.slogan}</p>` : ""}
            ${memberMetaMarkup(member)}
            <a class="detail-link" href="chitiet.html?type=leader&id=${index}">Xem thông tin chi tiết</a>
          </div>
        </article>
      `
    )
    .join("");

  const memberCards = FIRE_PHOENIX_DATA.members.map((member, index) => {
    return `
      <article class="member-card member-directory-card reveal">
        <div class="portrait-frame">${portraitMarkup(member, "member-avatar")}</div>
        <div class="member-card-body">
          <span class="role">${member.role}</span>
          <h3>${member.name}</h3>
          ${member.slogan ? `<p>${member.slogan}</p>` : ""}
          ${memberMetaMarkup(member)}
          <a class="detail-link" href="chitiet.html?type=member&id=${index + 1}">Xem thông tin chi tiết</a>
        </div>
      </article>
    `;
  }).join("");

  target.innerHTML = `
    <div class="member-grid">${leaderCards}</div>
    <div class="section-heading member-section-heading">
      <p class="eyebrow">Danh sách cộng đồng</p>
      <h2>Thông tin thành viên</h2>
      <p>Khám phá chân dung và thông tin của các thành viên Fire Phoenix.</p>
    </div>
    <div class="member-search">
      <label for="member-search">Tìm theo tên hoặc mã ADA</label>
      <input id="member-search" type="search" placeholder="Nhập tên thành viên hoặc mã ADA..." autocomplete="off">
      <p class="member-search-status" role="status" aria-live="polite"></p>
    </div>
    <div class="member-grid">${memberCards}</div>
  `;

  const searchInput = target.querySelector("#member-search");
  const status = target.querySelector(".member-search-status");
  const cards = [...target.querySelectorAll(".member-directory-card")];
  const searchableMembers = FIRE_PHOENIX_DATA.members;

  function normalizeSearchValue(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .toLocaleLowerCase("vi")
      .trim();
  }

  function filterMembers() {
    const query = normalizeSearchValue(searchInput.value);
    let visibleCount = 0;
    cards.forEach((card, index) => {
      const member = searchableMembers[index];
      const searchableText = normalizeSearchValue(
        `${member.name} ${member.ada}`
      );
      const matches = !query || searchableText.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    status.textContent = query
      ? `${visibleCount} / ${cards.length} thành viên phù hợp`
      : `${cards.length} thành viên`;
  }

  searchInput.value = previousQuery;
  searchInput.addEventListener("input", filterMembers);
  filterMembers();
}

function memberMetaMarkup(member) {
  const fields = [
    ["Ngày sinh", member.birthday],
    ["Mã ADA", member.ada],
    ["Bảo trợ", member.sponsor],
    ["Danh hiệu", member.title],
  ].filter(([, value]) => value);

  if (!fields.length) return "";
  return `<div class="member-meta">${fields
    .map(([label, value]) => `<span><b>${label}</b>${value}</span>`)
    .join("")}</div>`;
}

function renderHistoryGallery(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = FIRE_PHOENIX_DATA.historyImages
    .map(
      (image) => `
        <figure class="history-photo reveal">
          <img src="${encodeURI(image.src)}" alt="${image.alt}" loading="lazy">
          <figcaption>${image.caption}</figcaption>
        </figure>
      `
    )
    .join("");
}

function renderDocuments(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  target.innerHTML = FIRE_PHOENIX_DATA.documents
    .map(
      (document) => `
        <article class="document-card reveal">
          <div class="document-icon">${document.type}</div>
          <h3>${document.title}</h3>
          <p>${document.description}</p>
          <a href="${encodeURI(document.file)}" download>Tải tài liệu ↓</a>
        </article>
      `
    )
    .join("");
}

function renderContact(targetId) {
  const target = document.getElementById(targetId);
  if (!target) return;
  const fire = FIRE_PHOENIX_DATA.contact.firePhoenix;
  const amway = FIRE_PHOENIX_DATA.contact.amwayVietnam;
  target.innerHTML = `
    <article class="contact-card reveal">
      <p class="eyebrow">Fire Phoenix</p>
      <h3>Thông tin hợp tác</h3>
      <address>
        <strong>Địa chỉ:</strong> ${valueOrEmpty(fire.address)}<br>
        <strong>Điện thoại:</strong> ${valueOrEmpty(fire.phone)}<br>
        <strong>Email:</strong> ${valueOrEmpty(fire.email)}
      </address>
      <ul>
        <li><strong>Facebook:</strong> ${valueOrEmpty(fire.facebook)}</li>
        <li><strong>Zalo:</strong> ${valueOrEmpty(fire.zalo)}</li>
      </ul>
    </article>
    <article class="contact-card reveal">
      <p class="eyebrow">Amway Việt Nam</p>
      <h3>${amway.name}</h3>
      <address><strong>Trụ sở chính:</strong><br>${amway.address}</address>
      <ul>
        <li><strong>Tổng đài:</strong> <a href="tel:${amway.phone}">${amway.phone}</a></li>
        <li><strong>Email:</strong> <a href="mailto:${amway.email}">${amway.email}</a></li>
        <li><a href="${amway.website}" target="_blank" rel="noopener">Trang chính thức Amway Việt Nam ↗</a></li>
        <li><a href="${amway.amwayNow}" target="_blank" rel="noopener">AmwayNow - Cổng thông tin nhà phân phối ↗</a></li>
      </ul>
    </article>
  `;
}
