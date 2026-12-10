// 👈 Import project images
import invpos from "../assets/images/projects/hardware-invpos.png";
import payroll from "../assets/images/projects/payrollms.png";
import vet from "../assets/images/projects/wvappss.png";
import nailsbms from "../assets/images/projects/nailsbms.png";

// ✅ Type definitions
export interface ProjectImage {
    src: string;
    alt: string;
}

export interface Role {
    name: string;
}

export interface TechStack {
    name: string;
}

export interface Project {
    id: number;
    name: string;
    description: string;
    roles: Role[];
    techStack: TechStack[];
    images: ProjectImage[];
    link: string;
}


// ✅ Projects Data
export const projects: Project[] = [
    {
        id: 1,
        name: "Payroll Management System",
        description: "A system that allows a company to import data from biometric attendance devices and automate excel sheets converting it to generate payrolls to each employees. Managing employee payrolls, deductions, and incentives and can print payroll reports.",
        roles: [{ name: "Front-End Developer" }],
        techStack: [
            { name: "Laravel" },
            { name: "React" },
            { name: "TailwindCSS" },
        ],
        images: [
            { src: payroll, alt: "Project 1 - Image 1" },
        ],
        link: ""
    },
    {
        id: 2,
        name: "Web-Based Veterinary Appointments & Pet Product Shopping System",
        description: "A Capstone Project System that allows users to book veterinary appointments and shop for pet products. This capstone project also published internationally by the ijcsmc in May 2026.",
        roles: [{ name: "System Analyst" }, { name: "Front-End Developer" }],
        techStack: [
            { name: "Laravel" },
            { name: "Livewire" },
            { name: "Vue" },
        ],
        images: [
            { src: vet, alt: "Project 2 - Veterinary App" },
            { src: "/projects/capsproj.PNG", alt: "Project 2 - Image 2" },
        ],
        link: ""
    },
    {
        id: 3,
        name: "Nails Studio Booking Management System",
        description: "Personal Project",
        roles: [{ name: "Full-Stack Developer" }],
        techStack: [
            { name: "HTML" },
            { name: "CSS" },
        ],
        images: [
            { src: nailsbms, alt: "Project 3 - Nails App" },
            { src: "/projects/capsproj.PNG", alt: "Project 3 - Image 2" },
        ],
        link: ""
    },
    {
        id: 4,
        name: "Hardware Inventory & Point of Sales System",
        description: "System designed for the small business owners customized in hardware business that can generate sales, tracks sales and inventories and real-time.",
        roles: [{ name: "Full-Stack Developer" }],
        techStack: [
            { name: "Laravel" },
            { name: "TailwindCSS" },
            { name: "HTML" },
            { name: "React" },
            { name: "Inertia" },
            { name: "TypeScript" },
        ],
        images: [
            { src: invpos, alt: "Project 4 - Hardware POS" },
            { src: "/projects/capsproj.PNG", alt: "Project 4 - Image 2" },
        ],
        link: ""
    },
];