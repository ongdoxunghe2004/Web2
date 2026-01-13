import { ExperienceItem, ProjectItem, CertCategory, SkillCategory } from './types';
import { 
  Award, 
  BookOpen, 
  Briefcase, 
  CheckCircle, 
  Cloud, 
  Cpu, 
  Globe, 
  Layers, 
  Layout, 
  Lock, 
  Server, 
  Shield, 
  Wifi 
} from 'lucide-react';

export const PROFILE = {
  name: "Nguyễn Bá Hoàng",
  title: "Senior IT Trainer & Consultant",
  tagline: "20 năm kinh nghiệm giảng dạy và triển khai giải pháp CNTT & An ninh mạng",
  phone: "0948668716",
  email: "hoangnb@example.com", // Placeholder based on prompt info
  location: "Việt Nam",
  education: {
    degree: "Thạc sỹ Khoa học Máy tính (Master of Computer Science)",
    school: "Đại Học Khoa học và Nghệ thuật khai phóng Atlanta - Georgia, Hoa Kỳ"
  }
};

export const CORE_COMPETENCIES = [
  "Quản trị Mạng & Hệ thống",
  "Bảo mật (Security) & An ninh mạng",
  "Quản lý dự án CNTT",
  "Điện toán đám mây (Cloud Computing)",
  "Đào tạo & Sư phạm CNTT chuẩn quốc tế"
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "2022 - 2025",
    role: "Giảng viên CNTT",
    organization: "Đại Học Kinh Tế & Đại Học Nghệ An",
    description: "Giảng dạy các môn chuyên ngành: Computer Architecture, OS, Networking, Security, Cloud Computing, Virtualization..."
  },
  {
    period: "2014 - 2021",
    role: "Giảng viên Ủy quyền Microsoft",
    organization: "Hệ thống đào tạo Microsoft",
    description: "Chuyên giảng dạy các chương trình đào tạo công nghệ thông tin chuẩn quốc tế của hãng Microsoft."
  },
  {
    period: "2006 - 2013",
    role: "Giảng viên Quốc tế",
    organization: "Aptech Worldwide",
    description: "Chuyên giảng dạy các chương trình đào tạo công nghệ thông tin thuộc hệ thống đào tạo CNTT quốc tế Aptech."
  }
];

export const TEACHING_SUBJECTS = [
  { name: "Computer Architecture", icon: Cpu },
  { name: "Operating Systems", icon: Layers },
  { name: "Computer Networks", icon: Globe },
  { name: "Network Administration", icon: Server },
  { name: "Information Security", icon: Lock },
  { name: "Cybersecurity", icon: Shield },
  { name: "Virtualization", icon: Layout },
  { name: "Cloud Computing", icon: Cloud },
  { name: "Firewall Administration", icon: Wifi },
];

export const PROJECTS: ProjectItem[] = [
  {
    name: "Hệ thống An ninh mạng Cấp độ 1",
    year: "2018",
    description: "Triển khai giải pháp an ninh mạng toàn diện cho hệ thống mạng nội bộ và dữ liệu.",
    role: "Tư vấn & Triển khai",
  },
  {
    name: "Tự động hóa & Hạ tầng CNTT Tổng kho Xăng dầu DKC",
    year: "2018",
    description: "Triển khai giải pháp tự động hóa, hạ tầng mạng và hệ thống máy chủ chịu lỗi cao.",
    role: "Quản lý dự án",
  },
  {
    name: "Core Network & Wifi Bệnh viện TP Vinh",
    year: "2017",
    description: "Thiết kế và triển khai giải pháp Core Network và hệ thống Wifi quy mô lớn phục vụ bệnh viện.",
    role: "Kiến trúc sư hệ thống",
  }
];

export const CERTIFICATIONS: CertCategory[] = [
  {
    vendor: "Sư Phạm Quốc Tế",
    logo: "Edu",
    certs: [
      "Microsoft Certified Trainer (MCT)",
      "Aptech Certified Trainer"
    ]
  },
  {
    vendor: "Microsoft",
    logo: "MS",
    certs: [
      "MCSE: Security",
      "MCITP (SA/EA/EMA)",
      "MCSA",
      "MCTS",
      "MCP"
    ]
  },
  {
    vendor: "Google",
    logo: "Google",
    certs: [
      "Google Cybersecurity Professional",
      "Google IT Support Professional",
      "Google Business Intelligence",
      "Google Digital Marketing & E-commerce",
      "Google AI Essentials",
      "Google Project Management Professional",
      "Google Data Analytics Professional",
      "Google Advanced Data Analytics Professional",
      "Google UX Design Professional",
      "Google Gemini Certified Educator",
      "Google Certified Educator LV1 & LV2"
    ]
  },
  {
    vendor: "Cisco & Networking",
    logo: "Net",
    certs: [
      "Cisco CCNA",
      "Cisco CCNP",
      "Ruijie RCNA-Wireless Local Area Network",
      "Ruijie RCNA-Routing & Switching"
    ]
  },
  {
    vendor: "Bảo mật & Khác",
    logo: "Sec",
    certs: [
      "Brainbench Network Security",
      "Brainbench Firewall Administrator",
      "Vmware Cloud & Datacenter",
      "Certified Cybersecurity Educator Professional (CCEP)",
      "OPSWAT ICIP (Critical Infrastructure Protection)",
      "Certiport IC3 GS6 (LV1, LV2, LV3, Master)",
      "Prometric Testing Center Administrator"
    ]
  }
];